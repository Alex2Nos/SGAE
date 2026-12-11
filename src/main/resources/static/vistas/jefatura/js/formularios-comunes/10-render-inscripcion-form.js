// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/formularios-comunes/10-render-inscripcion-form.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método renderInscripcionForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderInscripcionForm(m,id,preset,existing){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const isNew=id===null;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let grupos=await loadReference('grupos');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const presetGrupo=String(preset.id_grupo||existing?.id_grupo||'');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(presetGrupo&&!grupos.some(g=>String(g.id)===presetGrupo))grupos=[...grupos,await api('/api/jefe/datos/grupos/'+encodeURIComponent(presetGrupo))];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const presetEst=String(preset.id_estudiante||existing?.id_estudiante||'');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const curStudent=presetEst?await api('/api/jefe/datos/alumnos/'+encodeURIComponent(presetEst)):null;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const incompatible=s=>s&&(s.identidad_inscribible===0||s.identidad_inscribible===false||(s.rol&&s.rol!== 'Estudiante'&&s.rol!=='alumno'));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let students=curStudent?[curStudent]:[],revision=0,temporizador;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const grupoMeta=findMeta('grupos');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const grupoOpts=grupos.map(g=>`<option value="${g.id}"${String(g.id)===presetGrupo?' selected':''}>${escapeH(optionLabel(g,grupoMeta))}</option>`).join('');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const curSem=String(existing?.semestre_estudiante??curStudent?.semestre_actual??'');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const curVia=isNew?'Departamento':String(existing?.via_inscripcion||'');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const curEstado=existing?.estado_inscripcion||'Inscrito';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const curAdm=existing?.estado_admision||'Pendiente';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let estadoHTML='';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!isNew){
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const eOpts=[...new Set(['Pendiente','Inscrito','Acreditado','No acreditado','Rechazada','Cancelada',curEstado])].map(x=>`<option value="${escapeH(x)}"${x===curEstado?' selected':''}>${escapeH(x)}</option>`).join('');
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const aOpts=['Pendiente','Validada','Rechazada'].map(x=>`<option value="${x}"${x===curAdm?' selected':''}>${x}</option>`).join('');
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  estadoHTML=SGAEVistaHTML.render("vistas/jefatura/formularios-comunes/10-render-inscripcion-form#renderInscripcionForm-1", [`${eOpts}`, `${aOpts}`, `${escapeH(existing?.motivo_baja||'')}`]);
 }else{
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  estadoHTML=SGAEVistaHTML.render("vistas/jefatura/formularios-comunes/10-render-inscripcion-form#renderInscripcionForm-2", []);
 }
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('edit-fields').innerHTML=SGAEVistaHTML.render("vistas/jefatura/formularios-comunes/10-render-inscripcion-form#renderInscripcionForm-3", [`${escapeH(isNew&&incompatible(curStudent)?'':presetEst)}`, `${curStudent?'':' hidden'}`, `${curStudent?studentCardHTMLFor(curStudent):''}`, `${grupoOpts}`, `${escapeH(curSem)}`, `${escapeH(curVia)}`, `${estadoHTML}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(curStudent)document.getElementById('ctrl-search').value=curStudent.numero_control||'';
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const ctrlInput=document.getElementById('ctrl-search');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const dropdown=document.getElementById('ctrl-dropdown');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const hiddenId=document.getElementById('edit-id_estudiante');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const preview=document.getElementById('student-preview');
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 ctrlInput.addEventListener('input',()=>{
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la …
  hiddenId.value='';if(isNew)el('edit-semestre_estudiante').value='';preview.innerHTML='';preview.classList.add('hidden');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  clearTimeout(temporizador);const turno=++revision;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const q=ctrlInput.value.trim().slice(0,100);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!q){students=[];dropdown.classList.add('hidden');return;}
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  dropdown.innerHTML='<div class="search-dropdown-empty">Buscando…</div>';dropdown.classList.remove('hidden');
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  temporizador=setTimeout(async()=>{
   // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   try{
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const respuesta=await api('/api/jefe/datos/alumnos/pagina?pagina=1&limite=10&buscar='+encodeURIComponent(q));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(turno!==revision||!ctrlInput.isConnected)return;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    students=(respuesta.filas||[]).filter(s=>!incompatible(s));
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    dropdown.innerHTML=students.length
     ?students.map(s=>SGAEVistaHTML.render("vistas/jefatura/formularios-comunes/10-render-inscripcion-form#fragmento-1", [`${escapeH(s.id)}`, `${escapeH(s.numero_control||'')}`, `${escapeH(s.nombreLegalEstudiante||'')}`, `${escapeH(s.primerApellidoLegalEstudiante||'')}`])).join('')
     :SGAEVistaHTML.render("vistas/jefatura/formularios-comunes/10-render-inscripcion-form#fragmento-2", [`${escapeH(q)}`]);
   }catch(error){if(turno===revision&&ctrlInput.isConnected){students=[];dropdown.innerHTML=`<div class="search-dropdown-empty">${escapeH(error.message||'No se pudo buscar.')}</div>`;}}
  },250);
 });
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 dropdown.addEventListener('pointerdown',e=>{
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const item=e.target.closest('[data-id]');if(!item)return;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  e.preventDefault();  
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const s=students.find(x=>String(x.id)===item.dataset.id);if(!s||incompatible(s))return;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  ++revision;clearTimeout(temporizador);hiddenId.value=String(s.id);ctrlInput.value=s.numero_control||'';if(isNew)el('edit-semestre_estudiante').value=s.semestre_actual??'';
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  dropdown.classList.add('hidden');preview.innerHTML=studentCardHTMLFor(s);preview.classList.remove('hidden');
 });
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 ctrlInput.addEventListener('blur',()=>setTimeout(()=>dropdown.classList.add('hidden'),150));
}

// [BÁSICO] Función/método closeForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide q…
function closeForm(){if(window.SGAEPaginas?.sub('jefatura')?.kind==='editor'&&!state.busy&&window.SGAEPaginas.volver('jefatura'))return;el('edit-overlay').classList.add('hidden');state.editing=null;state.formResource=null;el('submit-editor').textContent='Guardar';el('submit-editor').disabled=false;}

// [BÁSICO] Función/método saveForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function saveForm(e){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 e.preventDefault();if(state.busy)return;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if (!e.currentTarget.reportValidity()) return;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(state.formResource==='prestamos-especiales'){await savePrestamoForm();return;}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(state.formResource==='devolucion'){await guardarDevolucion();return;}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(state.formResource==='solicitud'){await guardarSolicitud();return;}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(state.formResource==='solicitud-devolucion'){await guardarSolicitudDevolucion();return;}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(state.formResource==='acceso-docente'){await guardarAccesoDocente();return;}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const m=state.formMeta, key=state.formResource;if(!m||!key)return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='inscripciones' && !el('edit-id_estudiante')?.value){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  el('ctrl-search')?.focus();
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  el('form-message').textContent='Selecciona un estudiante de los resultados; escribir la matrícula no equivale a elegirlo.';
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  el('form-message').className='error';
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return;
 }
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='eventos')window.SGAEFormularios.actualizarEvento(el('edit-fields'));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='grupos'&&el('edit-horario_texto')){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{el('edit-horario_texto').value=HorarioGrupo.valor(el('edit-fields'));}
  catch(error){el('form-message').textContent=error.message;el('form-message').className='error';return;}
 }
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const data={};
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 for(const f of m.fields){if(f.readonly||(state.editing!==null&&f.name==='contrasenaNueva'))continue;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const input=el('edit-'+f.name);if(!input||input.disabled)continue;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='eventos'&&state.editing!==null&&f.name==='estado_evento')continue;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='grupos'&&f.name==='sesion_conjunta'){data[f.name]=input.checked;continue;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(f.type==='bool'&&input.type==='checkbox'){data[f.name]=input.checked;continue;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(!input.value.trim()){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó…
   if(f.required){input.focus();el('form-message').textContent='Campo obligatorio: '+f.label;el('form-message').className='error';return;}
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(state.editing!==null)data[f.name]=null;
   // [BÁSICO] Instrucción continuestatement: realiza el paso que aparece en esta línea dentro del bloque.
   continue;
  }
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  data[f.name]=f.type==='bool'?input.value==='true':input.value;
 }
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='lugares' && state.page==='lugares')data.ambito_espacio='Interno';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='alumnos'&&window.SGAEPrefijos){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const selector=el('edit-fields')?.querySelector('[data-sgae-phone-picker]');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(selector){
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const tel=selector.inputNumero;
   // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   try {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const numero=selector.obtenerE164();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(numero)data.telefono_internacional=numero;
   } catch(error) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    tel.setCustomValidity(error.message);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    tel.reportValidity();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    tel.focus();
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return;
   }
  }
 }
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 if(key==='inventario')['tipo_baile','estilo_vestuario','tipo_tablero'].forEach(n=>{
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const txt=el(`edit-${n}_texto`);if(txt&&!txt.disabled&&txt.value.trim())data[`${n}_texto`]=txt.value.trim();
 });
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='lugares'&&el('edit-map-point')&&el('edit-ambito_espacio')?.value!=='Externo'&&typeof composeLocation==='function'&&data.nombre_lugar){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  data.nombre_lugar=composeLocation(data.nombre_lugar,el('edit-map-point').value);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó…
  if(data.nombre_lugar.length>100){el('form-message').textContent='El nombre del lugar con su ubicación supera 100 caracteres; acórtalo.';el('form-message').className='error';return;}
 }
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 state.busy=true;el('submit-editor').disabled=true;el('submit-editor').textContent='Guardando…';el('form-message').className='error hidden';
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const isNew=state.editing===null;
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const respuesta=await api('/api/jefe/datos/'+key+(isNew?'':'/'+state.editing),{method:isNew?'POST':'PUT',body:JSON.stringify(data)});
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(respuesta?.credencial?.contrasenaTemporal){
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   window.prompt('Entrega personalmente la credencial temporal de '+respuesta.credencial.usuario+'. Debe cambiarla al entrar.',respuesta.credencial.contrasenaTemporal);
  }
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const destinoTrasGuardar=key==='movimientos'?'inventario':
   key==='lugares'&&state.page==='planteles'?'planteles':key;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const busquedaAnterior=state.page===destinoTrasGuardar?el('search-rows')?.value:null;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  closeForm();state.refCache={};
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(window.SGAEPaginas?.sub('jefatura')?.kind==='editor'){window.alert(respuesta?.advertencia||respuesta?.invitacion?.mensaje||(isNew?'Registro guardado correctamente.':'Registro actualizado correctamente.'));window.SGAEPaginas.ir('jefatura',destinoTrasGuardar);return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(window.SGAEPaginas?.actual('jefatura')&&state.page!==destinoTrasGuardar&&window.SGAEPaginas.url('jefatura',destinoTrasGuardar)){
   // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   window.alert(respuesta?.advertencia || respuesta?.invitacion?.mensaje || (isNew?'Registro guardado correctamente.':'Registro actualizado correctamente.'));
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(window.SGAEPaginas.cambio('jefatura',destinoTrasGuardar))return;
  }
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  try{await navigate(destinoTrasGuardar);const buscador=el('search-rows');if(busquedaAnterior&&state.page===destinoTrasGuardar&&buscador){buscador.value=busquedaAnterior;buscador.dispatchEvent(new Event('input',{bubbles:true}));}}catch(error){
   // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   notify((respuesta?.invitacion?.mensaje || 'Registro guardado.')+' No se pudo actualizar el listado; pulsa Actualizar.',true);return;
  }
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  notify(respuesta?.advertencia || respuesta?.invitacion?.mensaje || (isNew?'Registro guardado correctamente.':'Registro actualizado correctamente.'));
 }catch(error){el('form-message').textContent=error.message;el('form-message').className='error';}
 finally{state.busy=false;el('submit-editor').disabled=false;el('submit-editor').textContent='Guardar';}
}

// [BÁSICO] Función/método eliminarRegistro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function eliminarRegistro(key,id){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const meta=findMeta(key);if(!meta?.deletable&&!meta?.hardDeletable)return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const row=state.rows.find(x=>Number(x.id)===Number(id));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const name=row?optionLabel(row,meta):'este registro';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!confirm(`¿Eliminar «${name}»?\n\nSi tiene registros relacionados (inscripciones, calificaciones, constancias…) no se borra: se desactiva para que ya no se use y se conserva su historial.`))return;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(state.busy)return;state.busy=true;
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(meta.hardDeletable){
   // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   try{
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r=await api('/api/jefe/datos/'+key+'/'+id+'/definitivo',{method:'DELETE',body:JSON.stringify({confirmacion:'ELIMINAR',id:String(id)})});
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    state.refCache={};await navigate(key);notify(r?.mensaje||'Registro eliminado.');return;
   }catch(e){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if(!meta.deletable || e.status !== 409 || e.codigoSQL !== 547){throw e;}
   }
  }
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
  await api('/api/jefe/datos/'+key+'/'+id,{method:'DELETE'});
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  state.refCache={};await navigate(key);
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  notify(meta.hardDeletable?'Tenía registros relacionados, así que se desactivó en lugar de borrarse. Su historial se conserva.':'Eliminado de las listas activas. Su historial se conserva.');
 }catch(e){notify(e.message,true);}
 finally{state.busy=false;}
}

// [BÁSICO] Función/método exportValue: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function exportValue(value,c){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(value===null||value===undefined||value==='')return value;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(c?.type==='ref')return refLabel(c.ref,value)??value;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(c?.type==='carrera')return state.careerLabels?.[String(value)]??value;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(c?.type==='genero')return state.genreLabels?.[String(value)]??value;
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return value;
}