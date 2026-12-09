/*
 * GUÍA SGCC UI13.39 | Presenta el formulario de inscripción y contiene las acciones de guardado y eliminación del formulario común de Jefatura. La decisión final sobre una inscripción corresponde a Java.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/formularios-comunes/10-render-inscripcion-form.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderInscripcionForm, incompatible, closeForm, saveForm, eliminarRegistro, exportValue.
 * Segmentos API: /api/jefe/datos/grupos, /api/jefe/datos/alumnos, /api/jefe/datos/alumnos/pagina, /api/jefe/datos.
 */




'use strict';


/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Grupos y cupos [grupos] | renderInscripcionForm
 * Jefe de Departamento > ESTUDIANTES > Estudiantes [alumnos] | renderInscripcionForm
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de inscripcion formulario. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: m, id, preset, existing.
async function renderInscripcionForm(m,id,preset,existing){
 const isNew=id===null;
 // V20.28.8: consultar estudiantes en SQL por búsqueda, no cargar solo los 500 más recientes.
 let grupos=await loadReference('grupos');
 const presetGrupo=String(preset.id_grupo||existing?.id_grupo||'');
 // UI9: si el listado está limitado, recuperar el grupo seleccionado por su ID exacto.
 if(presetGrupo&&!grupos.some(g=>String(g.id)===presetGrupo))grupos=[...grupos,await api('/api/jefe/datos/grupos/'+encodeURIComponent(presetGrupo))];
 const presetEst=String(preset.id_estudiante||existing?.id_estudiante||'');
 const curStudent=presetEst?await api('/api/jefe/datos/alumnos/'+encodeURIComponent(presetEst)):null;
 // U01: la API expone el indicador calculado por identidad; nunca se usa como única protección.
 // GUÍA: Auxiliar de incompatible: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: s.
 const incompatible=s=>s&&(s.identidad_inscribible===0||s.identidad_inscribible===false||(s.rol&&s.rol!== 'Estudiante'&&s.rol!=='alumno'));
 let students=curStudent?[curStudent]:[],revision=0,temporizador;
 const grupoMeta=findMeta('grupos');
 const grupoOpts=grupos.map(g=>`<option value="${g.id}"${String(g.id)===presetGrupo?' selected':''}>${escapeH(optionLabel(g,grupoMeta))}</option>`).join('');
 const curSem=String(existing?.semestre_estudiante??curStudent?.semestre_actual??'');
 const curVia=isNew?'Departamento':String(existing?.via_inscripcion||'');
 const curEstado=existing?.estado_inscripcion||'Inscrito';
 const curAdm=existing?.estado_admision||'Pendiente';
 let estadoHTML='';
 if(!isNew){
  const eOpts=[...new Set(['Pendiente','Inscrito','Acreditado','No acreditado','Rechazada','Cancelada',curEstado])].map(x=>`<option value="${escapeH(x)}"${x===curEstado?' selected':''}>${escapeH(x)}</option>`).join('');
  const aOpts=['Pendiente','Validada','Rechazada'].map(x=>`<option value="${x}"${x===curAdm?' selected':''}>${x}</option>`).join('');
  estadoHTML=SGCCVistaHTML.render("vistas/jefatura/formularios-comunes/10-render-inscripcion-form#renderInscripcionForm-1", [`${eOpts}`, `${aOpts}`, `${escapeH(existing?.motivo_baja||'')}`]);
 }else{
  estadoHTML=SGCCVistaHTML.render("vistas/jefatura/formularios-comunes/10-render-inscripcion-form#renderInscripcionForm-2", []);
 }
 el('edit-fields').innerHTML=SGCCVistaHTML.render("vistas/jefatura/formularios-comunes/10-render-inscripcion-form#renderInscripcionForm-3", [`${escapeH(isNew&&incompatible(curStudent)?'':presetEst)}`, `${curStudent?'':' hidden'}`, `${curStudent?studentCardHTMLFor(curStudent):''}`, `${grupoOpts}`, `${escapeH(curSem)}`, `${escapeH(curVia)}`, `${estadoHTML}`]);
 if(curStudent)document.getElementById('ctrl-search').value=curStudent.numero_control||'';
 const ctrlInput=document.getElementById('ctrl-search');
 const dropdown=document.getElementById('ctrl-dropdown');
 const hiddenId=document.getElementById('edit-id_estudiante');
 const preview=document.getElementById('student-preview');
 ctrlInput.addEventListener('input',()=>{
  hiddenId.value='';if(isNew)el('edit-semestre_estudiante').value='';preview.innerHTML='';preview.classList.add('hidden');
  clearTimeout(temporizador);const turno=++revision;
  const q=ctrlInput.value.trim().slice(0,100);
  if(!q){students=[];dropdown.classList.add('hidden');return;}
  dropdown.innerHTML='<div class="search-dropdown-empty">Buscando…</div>';dropdown.classList.remove('hidden');
  temporizador=setTimeout(async()=>{
   try{
    const respuesta=await api('/api/jefe/datos/alumnos/pagina?pagina=1&limite=10&buscar='+encodeURIComponent(q));
    if(turno!==revision||!ctrlInput.isConnected)return;
    students=(respuesta.filas||[]).filter(s=>!incompatible(s));
    dropdown.innerHTML=students.length
     ?students.map(s=>SGCCVistaHTML.render("vistas/jefatura/formularios-comunes/10-render-inscripcion-form#fragmento-1", [`${escapeH(s.id)}`, `${escapeH(s.numero_control||'')}`, `${escapeH(s.nombreLegalEstudiante||'')}`, `${escapeH(s.primerApellidoLegalEstudiante||'')}`])).join('')
     :SGCCVistaHTML.render("vistas/jefatura/formularios-comunes/10-render-inscripcion-form#fragmento-2", [`${escapeH(q)}`]);
   }catch(error){if(turno===revision&&ctrlInput.isConnected){students=[];dropdown.innerHTML=`<div class="search-dropdown-empty">${escapeH(error.message||'No se pudo buscar.')}</div>`;}}
  },250);
 });
 dropdown.addEventListener('pointerdown',e=>{
  const item=e.target.closest('[data-id]');if(!item)return;
  e.preventDefault(); // Evita que blur quite la selección antes de guardar.
  const s=students.find(x=>String(x.id)===item.dataset.id);if(!s||incompatible(s))return;
  ++revision;clearTimeout(temporizador);hiddenId.value=String(s.id);ctrlInput.value=s.numero_control||'';if(isNew)el('edit-semestre_estudiante').value=s.semestre_actual??'';
  dropdown.classList.add('hidden');preview.innerHTML=studentCardHTMLFor(s);preview.classList.remove('hidden');
 });
 ctrlInput.addEventListener('blur',()=>setTimeout(()=>dropdown.classList.add('hidden'),150));
}

// GUÍA: Control de acceso a la interfaz o flujo: cerrar formulario. Conservar el contexto y los identificadores utilizados.
// Llama a: volver.
function closeForm(){if(window.SGCCPaginas?.sub('jefatura')?.kind==='editor'&&!state.busy&&window.SGCCPaginas.volver('jefatura'))return;el('edit-overlay').classList.add('hidden');state.editing=null;state.formResource=null;el('submit-editor').textContent='Guardar';el('submit-editor').disabled=false;}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Actividades [actividades] | saveForm
 * Jefe de Departamento > OFERTA > Grupos y cupos [grupos] | saveForm
 * Jefe de Departamento > OFERTA > Periodos escolares [periodos] | saveForm
 * Jefe de Departamento > OFERTA > Turnos [turnos] | saveForm
 * Jefe de Departamento > OFERTA > Categorías [categorias] | saveForm
 * Jefe de Departamento > OFERTA > Lugares internos [lugares] | saveForm
 * Jefe de Departamento > OFERTA > Lugares externos [planteles] | saveForm
 * Jefe de Departamento > OFERTA > Eventos [eventos] | saveForm
 * Jefe de Departamento > ESTUDIANTES > Estudiantes [alumnos] | saveForm
 * Jefe de Departamento > PERSONAL > Docentes y empleados [docentes] | saveForm
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Recoge los datos del formulario, aplica comprobaciones de interfaz y envía la operación al servidor; no sustituye las reglas de Java.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/datos.
// Entradas: e.
async function saveForm(e){
 e.preventDefault();if(state.busy)return;
 // SGCC V20.28.2: el campo visual presenta sólo el número nacional.
 // NO debemos escribir +prefijo en el input antes de reportValidity():
 // el formulario rechazaría el '+', y un segundo intento duplicaría el código.
 // Validación HTML nativa antes de enviar solicitudes a Java / SQL Server.
 if (!e.currentTarget.reportValidity()) return;
 if(state.formResource==='prestamos-especiales'){await savePrestamoForm();return;}
 if(state.formResource==='devolucion'){await guardarDevolucion();return;}
 if(state.formResource==='solicitud'){await guardarSolicitud();return;}
 if(state.formResource==='solicitud-devolucion'){await guardarSolicitudDevolucion();return;}
 if(state.formResource==='acceso-docente'){await guardarAccesoDocente();return;}
 const m=state.formMeta, key=state.formResource;if(!m||!key)return;
 if(key==='inscripciones' && !el('edit-id_estudiante')?.value){
  el('ctrl-search')?.focus();
  el('form-message').textContent='Selecciona un estudiante de los resultados; escribir la matrícula no equivale a elegirlo.';
  el('form-message').className='error';
  return;
 }
 if(key==='eventos')window.SGCCFormularios.actualizarEvento(el('edit-fields'));
 if(key==='grupos'&&el('edit-horario_texto')){
  try{el('edit-horario_texto').value=HorarioGrupo.valor(el('edit-fields'));}
  catch(error){el('form-message').textContent=error.message;el('form-message').className='error';return;}
 }
 const data={};
 for(const f of m.fields){if(f.readonly||(state.editing!==null&&f.name==='contrasenaNueva'))continue;
  const input=el('edit-'+f.name);if(!input||input.disabled)continue;
  // UI13.29: en edición el servicio programado conserva el estatus y evita reactivar un evento cancelado en otra sesión.
  if(key==='eventos'&&state.editing!==null&&f.name==='estado_evento')continue;
  // UI13.24: enviar false explícito al desmarcar la autorización.
  if(key==='grupos'&&f.name==='sesion_conjunta'){data[f.name]=input.checked;continue;}
  if(f.type==='bool'&&input.type==='checkbox'){data[f.name]=input.checked;continue;}
  if(!input.value.trim()){
   if(f.required){input.focus();el('form-message').textContent='Campo obligatorio: '+f.label;el('form-message').className='error';return;}
   if(state.editing!==null)data[f.name]=null;
   continue;
  }
  data[f.name]=f.type==='bool'?input.value==='true':input.value;
 }
 // UI13.10: Lugares internos oculta y deshabilita el selector de ámbito.
 // El bucle anterior omite los controles deshabilitados, pero Java exige
 // ambito_espacio al crear. Enviar explícitamente Interno solo en esta vista;
 // no alterar la selección ni las validaciones de las sedes externas.
 if(key==='lugares' && state.page==='lugares')data.ambito_espacio='Interno';
 // SGCC V20.28.2 | Combinar prefijo y número JUSTO ANTES de enviar el JSON.
 // Conservamos telefono_internacional como E.164 (+ y máximo 15 dígitos) en SQL.
 // Si es opcional y está vacío, no guardamos un prefijo solo.
 if(key==='alumnos'&&window.SGCCPrefijos){
  const selector=el('edit-fields')?.querySelector('[data-sgcc-phone-picker]');
  if(selector){
   const tel=selector.inputNumero;
   try {
    const numero=selector.obtenerE164();
    if(numero)data.telefono_internacional=numero;
   } catch(error) {
    tel.setCustomValidity(error.message);
    tel.reportValidity();
    tel.focus();
    return;
   }
  }
 }
 if(key==='inventario')['tipo_baile','estilo_vestuario','tipo_tablero'].forEach(n=>{
  const txt=el(`edit-${n}_texto`);if(txt&&!txt.disabled&&txt.value.trim())data[`${n}_texto`]=txt.value.trim();
 });
 if(key==='lugares'&&el('edit-map-point')&&el('edit-ambito_espacio')?.value!=='Externo'&&typeof composeLocation==='function'&&data.nombre_lugar){
  data.nombre_lugar=composeLocation(data.nombre_lugar,el('edit-map-point').value);
  if(data.nombre_lugar.length>100){el('form-message').textContent='El nombre del lugar con su ubicación supera 100 caracteres; acórtalo.';el('form-message').className='error';return;}
 }
 state.busy=true;el('submit-editor').disabled=true;el('submit-editor').textContent='Guardando…';el('form-message').className='error hidden';
 try{
  const isNew=state.editing===null;
  const respuesta=await api('/api/jefe/datos/'+key+(isNew?'':'/'+state.editing),{method:isNew?'POST':'PUT',body:JSON.stringify(data)});
  // SGCC V20.26: al registrar o editar una sede desde 'Lugares externos',
  // volver a esa sección en lugar de mandar al usuario a 'Lugares internos'.
  if(respuesta?.credencial?.contrasenaTemporal){
   // Mostrar una sola vez. No almacenar en localStorage, bitácora ni HTML persistente.
   window.prompt('Entrega personalmente la credencial temporal de '+respuesta.credencial.usuario+'. Debe cambiarla al entrar.',respuesta.credencial.contrasenaTemporal);
  }
  const destinoTrasGuardar=key==='movimientos'?'inventario':
   key==='lugares'&&state.page==='planteles'?'planteles':key;
  const busquedaAnterior=state.page===destinoTrasGuardar?el('search-rows')?.value:null;
  closeForm();state.refCache={};
  if(window.SGCCPaginas?.sub('jefatura')?.kind==='editor'){window.alert(respuesta?.advertencia||respuesta?.invitacion?.mensaje||(isNew?'Registro guardado correctamente.':'Registro actualizado correctamente.'));window.SGCCPaginas.ir('jefatura',destinoTrasGuardar);return;}
  // Si el formulario pertenece a otro apartado, la confirmación debe verse antes de salir.
  if(window.SGCCPaginas?.actual('jefatura')&&state.page!==destinoTrasGuardar&&window.SGCCPaginas.url('jefatura',destinoTrasGuardar)){
   window.alert(respuesta?.advertencia || respuesta?.invitacion?.mensaje || (isNew?'Registro guardado correctamente.':'Registro actualizado correctamente.'));
   if(window.SGCCPaginas.cambio('jefatura',destinoTrasGuardar))return;
  }
  // Si falla la recarga, el POST ya fue aceptado. No invitar a registrar otra vez.
  try{await navigate(destinoTrasGuardar);const buscador=el('search-rows');if(busquedaAnterior&&state.page===destinoTrasGuardar&&buscador){buscador.value=busquedaAnterior;buscador.dispatchEvent(new Event('input',{bubbles:true}));}}catch(error){
   notify((respuesta?.invitacion?.mensaje || 'Registro guardado.')+' No se pudo actualizar el listado; pulsa Actualizar.',true);return;
  }
  // V20.28.7: mostrar si el expediente se guardó pero faltó entregar la invitación.
  // UI13.22: la propuesta se guardó; la advertencia no es un error de guardado.
  notify(respuesta?.advertencia || respuesta?.invitacion?.mensaje || (isNew?'Registro guardado correctamente.':'Registro actualizado correctamente.'));
 }catch(error){el('form-message').textContent=error.message;el('form-message').className='error';}
 finally{state.busy=false;el('submit-editor').disabled=false;el('submit-editor').textContent='Guardar';}
}
/**
 * Eliminar (V20.6): un solo botón en lugar de «Dar de baja» + «Eliminar».
 * Intenta borrar; si el registro tiene relaciones (inscripciones, calificaciones, constancias…)
 * el servidor no lo permite y entonces se desactiva, conservando su historial.
 */

// GUÍA: Operación de eliminar registro. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/datos.
// Entradas: key, id.
async function eliminarRegistro(key,id){
 const meta=findMeta(key);if(!meta?.deletable&&!meta?.hardDeletable)return;
 const row=state.rows.find(x=>Number(x.id)===Number(id));
 const name=row?optionLabel(row,meta):'este registro';
 if(!confirm(`¿Eliminar «${name}»?\n\nSi tiene registros relacionados (inscripciones, calificaciones, constancias…) no se borra: se desactiva para que ya no se use y se conserva su historial.`))return;
 if(state.busy)return;state.busy=true;
 try{
  if(meta.hardDeletable){
   try{
    const r=await api('/api/jefe/datos/'+key+'/'+id+'/definitivo',{method:'DELETE',body:JSON.stringify({confirmacion:'ELIMINAR',id:String(id)})});
    state.refCache={};await navigate(key);notify(r?.mensaje||'Registro eliminado.');return;
   }catch(e){
    // Solo la FK 547 justifica pasar a baja lógica, nunca errores de red/500/permisos.
    if(!meta.deletable || e.status !== 409 || e.codigoSQL !== 547){throw e;}
   }
  }
  await api('/api/jefe/datos/'+key+'/'+id,{method:'DELETE'});
  state.refCache={};await navigate(key);
  notify(meta.hardDeletable?'Tenía registros relacionados, así que se desactivó en lugar de borrarse. Su historial se conserva.':'Eliminado de las listas activas. Su historial se conserva.');
 }catch(e){notify(e.message,true);}
 finally{state.busy=false;}
}

// GUÍA: Auxiliar de exportar valor: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: value, c.
function exportValue(value,c){
 if(value===null||value===undefined||value==='')return value;
 if(c?.type==='ref')return refLabel(c.ref,value)??value;
 if(c?.type==='carrera')return state.careerLabels?.[String(value)]??value;
 if(c?.type==='genero')return state.genreLabels?.[String(value)]??value;
 return value;
}