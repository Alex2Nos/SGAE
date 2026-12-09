/*
 * GUÍA SGCC UI13.39 | Prepara el formulario genérico de altas y modificaciones a partir de metadatos, referencias y valores del registro. Coordina campos especiales (horarios, nombres y teléfonos) con sus módulos auxiliares.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/catalogos-comunes/08-open-form.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: normalizarTelefonos, atributosCampo, openForm, limiteHorario, actualizarNombres.
 * Segmentos API: /api/jefe/datos/${key}/${id}, /api/jefe/inventario/opciones, /api/jefe/lugares/por-ambito, /api/jefe/carreras, /api/jefe/generos.
 */




'use strict';

/** Teléfono: solo dígitos mientras se escribe (las letras no entran) y tope de 10. */
document.addEventListener('input',e=>{
 const t=e.target;if(!t.matches?.('[data-solo-digitos]'))return;
 const limpio=t.value.replace(/\D/g,'').slice(0,Number(t.dataset.soloDigitos)||10);
 if(limpio!==t.value)t.value=limpio;
});
/** Teléfonos capturados antes con espacios, guiones o +52 se muestran como 10 dígitos. */

// GUÍA: Auxiliar de normalizar telefonos: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: [data-solo-digitos].
// Entradas: raiz.
function normalizarTelefonos(raiz){
 raiz?.querySelectorAll('[data-solo-digitos]').forEach(i=>{let d=i.value.replace(/\D/g,'');if(d.length===12&&d.startsWith('52'))d=d.slice(2);i.value=d.slice(0,10);});
}

// GUÍA: Auxiliar de atributos campo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: f.
function atributosCampo(f){
 const out=[];
 if (CAMPO_MAX[f.name] && f.name!=='telefono_internacional') out.push(`maxlength="${CAMPO_MAX[f.name]}"`);
 if (f.name==='numero_control') out.push('pattern="[0-9]{8}" inputmode="numeric" title="La matrícula debe contener 8 dígitos"');
 if (f.name==='usuario_login') out.push('pattern="[A-Za-z0-9._-]{3,80}" title="Letras, números, puntos, guiones y guiones bajos" autocomplete="username"');
 // SGCC V20.28.2 | Prefijo mundial + número nacional, E.164 al guardar.
 // SGCC V20.28.2: el prefijo se elige a la izquierda; aquí se escribe el número nacional.
 // El servidor seguirá recibiendo +prefijo+número en el campo telefono_internacional.
 if (f.name==='telefono_internacional') out.push('pattern="[0-9 ()-]{4,20}" inputmode="tel" placeholder="Número, con código de área" title="Elige el país a la izquierda y escribe solo el número nacional; también puedes pegar +prefijo y número" maxlength="20"');
 else if (f.name.toLowerCase().includes('telefono')) out.push('pattern="[0-9]{10}" inputmode="numeric" data-solo-digitos="10" title="10 dígitos, solo números"');
 if (f.name.toLowerCase().includes('correo')) out.push('autocomplete="email"');
 if (NUMERO_RANGOS[f.name]) out.push(`min="${NUMERO_RANGOS[f.name][0]}" max="${NUMERO_RANGOS[f.name][1]}"`);
 return out.join(' ');
}


/* SGCC V20.24 | PUNTO EXACTO PARA EDITAR: FORMULARIO MODAL: aquí se generan inputs, labels y selects según metadatos de JefeDepartamentoCatalogo.java. Cambiar etiqueta en catálogo; no alterar name/ID sin actualizar guardado. */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Actividades [actividades] | openForm
 * Jefe de Departamento > OFERTA > Grupos y cupos [grupos] | openForm
 * Jefe de Departamento > OFERTA > Periodos escolares [periodos] | openForm
 * Jefe de Departamento > OFERTA > Horarios y lugares [horarios-lugares] | openForm
 * Jefe de Departamento > OFERTA > Turnos [turnos] | openForm
 * Jefe de Departamento > OFERTA > Categorías [categorias] | openForm
 * Jefe de Departamento > OFERTA > Lugares internos [lugares] | openForm
 * Jefe de Departamento > OFERTA > Lugares externos [planteles] | openForm
 * Jefe de Departamento > OFERTA > Eventos [eventos] | openForm
 * Jefe de Departamento > INVENTARIO > Inventario / Artículos [inventario] | openForm
 * Jefe de Departamento > ESTUDIANTES > Estudiantes [alumnos] | openForm
 * Jefe de Departamento > PERSONAL > Docentes y empleados [docentes] | openForm
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | NUEVO / EDITAR: abre #edit-overlay de index.html y rellena #edit-fields. Para actividades y grupos usa las plantillas formulario.html; los controles se crean según f.name y metadatos de Java. Para Lugares internos busca edit-map-buttons y mapa-lugar-form; para cupos, edit-cupo_liberado; para título profesional, edit-titulo. No cambies los nombres técnicos. */
// GUÍA: Prepara o abre un formulario; inspecciona los parámetros para distinguir registro y edición y conservar el identificador si corresponde.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: key, id=null, preset={}.
async function openForm(key,id=null,preset={}){
 const m=findMeta(key);if(!m||!m.editable)return;
 const externo=key==='lugares'&&state.page==='planteles';const ruta=externo?(id===null?'lugar-registrar':'lugar-editar'):preset.soloCupos?'cupos':id===null?'registrar':'editar';
 const params={};if(id!==null)params.id=String(id);for(const k of ['id_grupo','ambito_espacio','tipo_plantel','nombre_lugar','entidad_federativa','municipio','localidad','institucion','id_plantel_destino','nombre_plantel','id_estudiante','id_actividad'])if(preset[k]!=null)params[k]=String(preset[k]);
 if(window.SGCCPaginas?.abrir('jefatura',externo?'planteles':key,ruta,params))return;
 // Grupos y cupos presenta una proyección resumida sin IDs de periodo/turno/docente.
 // Consultar por ID el registro persistido evita editar campos vacíos o guardar NULL accidentales.
 let existing=id!==null&&!externo?state.rows.find(x=>Number(x.id)===id):null;
 if(id!==null && (key==='grupos'||(!existing&&window.SGCCPaginas?.sub('jefatura')?.action==='form'))){
  try{existing=await api(`/api/jefe/datos/${key}/${id}`);}
  catch(error){notify('No se pudo cargar el grupo completo: '+error.message,true);return;}
 }
 if(id!==null&&!existing){notify('No se encontró el registro. Actualiza la tabla.',true);return;}
 state.editing=id;state.formResource=key;state.formMeta=m;
 el('editor-title').textContent=id===null?`Registrar · ${m.title}`:`Modificar · ${m.title}`;
 el('edit-fields').innerHTML='<div class="loading">Cargando catálogos…</div>';
 el('form-message').className='error hidden';el('edit-overlay').classList.remove('hidden');
 try{
  if(key==='inscripciones'){
   el('editor-title').textContent=id===null?'Inscribir estudiante a grupo':'Editar inscripción';
   await renderInscripcionForm(m,id,preset,existing);
   return;
  }
  if(key==='grupos'&&preset.soloCupos===true&&id!==null){
   // UI4: formulario exclusivo; saveForm no enviará otros campos ni horario.
   el('editor-title').textContent='Administrar cupos · '+(existing.nombre_grupo||'Grupo');
   el('edit-fields').innerHTML=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-1", [`${Number(existing.cupo_maximo)}`, `${Number(existing.cupo_maximo)}`, `${escapeH(existing.cupo_liberado??'')}`]);
   return;
  }
  const fields=m.fields.filter(f=>!f.readonly && !(id!==null && f.name==='contrasenaNueva')
   && !(id!==null && key==='inventario' && f.name==='existencia_inicial')
   && !(key==='grupos' && f.name==='cupo_liberado')); // UI4: cupos en acción independiente.
  let lugaresGrupo=[];
  // UI13.16: Actividades y Grupos ya tienen su propio formulario HTML.
  // El servidor conserva la definición de campos y JS genera controles con sus restricciones.
  const plantillaLocal=['actividades','grupos'].includes(key), controles={};
  let html=key==='alumnos' && id===null?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-2", []):'';
  // Inventario: opciones base + las escritas por usuarios (quedan disponibles para todos).
  const invOpc=key==='inventario'?await api('/api/jefe/inventario/opciones').catch(()=>null):null;
  for(const f of fields){
   let val=existing?.[f.name]??preset[f.name]??'';
   // UI13.14: valores sugeridos únicamente al crear; editar respeta el dato guardado.
   if(key==='actividades'&&id===null&&val===''){
    if(f.name==='creditos')val='0.50';
    if(f.name==='estado_publicacion')val='Borrador';
   }
   if(key==='inventario'&&f.name==='tipo_conjunto'&&val==='Unisex')val='Genérico';
   if(id===null && key==='inventario' && f.name==='unidad')val='pieza';
   if(id===null && key==='lugares' && f.name==='ambito_espacio')val=preset.ambito_espacio||'Interno';
   if(id===null && key==='planteles' && f.name==='tipo_plantel')val=preset.tipo_plantel||'Otro destino';
   if(id!==null && key==='inventario' && f.name==='tipo_articulo' && !val)val='Otro';
   if(id===null && key==='inventario' && ['existencia_inicial','punto_reorden'].includes(f.name))val=0;
   if(key==='lugares'&&f.name==='nombre_lugar'&&typeof stripLocationTag==='function')val=stripLocationTag(val);
   let control='';
   if(f.type==='ref'){
    const items=key==='grupos'&&f.name==='id_lugar'?await api('/api/jefe/lugares/por-ambito?ambito=Interno'):await loadReference(f.ref);const refMeta=findMeta(f.ref);
    if(key==='grupos'&&f.name==='id_lugar')lugaresGrupo=items;
    // Solo se asignan docentes activos; una selección histórica inactiva se conserva para revisión.
    const opciones=key==='grupos'&&f.name==='id_empleado'
      ?items.filter(x=>String(x.EstadoEmpleado||'').toLowerCase()==='activo'||String(x.id)===String(val))
      :key==='grupos'&&f.name==='id_lugar'?items.filter(x=>x.lugar_activo===true||x.lugar_activo===1||String(x.id)===String(val)):items;
    const encontrado=opciones.some(x=>String(x.id)===String(val));
    control=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-3", [`${f.name}`, `${f.name}`, `${f.required?'required':''}`])+
      opciones.map(x=>`<option value="${x.id}" ${String(x.id)===String(val)?'selected':''}>${escapeH(optionLabel(x,refMeta))}</option>`).join('')+
      (val!==''&&val!==null&&!encontrado?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-4", [`${escapeH(val)}`, `${escapeH(val)}`]):'')+'</select>';
   }else if(key==='grupos'&&f.name==='nombre_grupo'){
    // UI13.25: solo lectura; el servidor asigna el nombre definitivo al guardar.
    control=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-5", [`${escapeH(val||'AUTO')}`]);
   }else if(key==='grupos'&&f.name==='horario_texto'){
    const horario=HorarioGrupo.html('edit-horario_texto',val);
    controles[f.name]=horario;
    continue;
   }else if(f.type==='carrera'){
    const items=await api('/api/jefe/carreras');
    const visible=items.filter(x=>x.activo===true||x.activo===1||String(x.codigo)===String(val));
    control=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-6", [`${f.name}`, `${f.name}`, `${f.required?'required':''}`])+
      visible.map(x=>`<option value="${escapeH(x.codigo)}" ${String(x.codigo)===String(val)?'selected':''}>${escapeH(x.nombre)}</option>`).join('')+'</select>';
    if(val&&!visible.some(x=>String(x.codigo)===String(val)))control=control.replace('</select>',SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-7", [`${escapeH(val)}`, `${escapeH(val)}`]));
   }else if(f.type==='pais'){
    // SGCC V20.28 | Sólo las claves ISO viajan al servidor; nunca un nombre escrito libremente.
    // El listado está en compartido/datos/paises-iso3166.json. No se consulta un servicio externo.
    const respuesta=await fetch('/compartido/datos/paises-iso3166.json',{credentials:'same-origin'});
    if(!respuesta.ok)throw Error('No se pudo cargar el catálogo de países (ISO 3166).');
    const paises=await respuesta.json();
    const actual=String(val||'').toUpperCase();
    control=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-8", [`${f.name}`, `${f.name}`])+
      paises.map(x=>`<option value="${escapeH(x.codigo)}" ${String(x.codigo)===actual?'selected':''}>${escapeH(x.nombre)} (${escapeH(x.codigo)})</option>`).join('')+
      (actual&&!paises.some(x=>x.codigo===actual)?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-9", [`${escapeH(actual)}`, `${escapeH(actual)}`]):'')+'</select>';
   }else if(f.type==='genero'){
    const items=await api('/api/jefe/generos');
    const visible=items.filter(x=>x.activo===true||x.activo===1||String(x.codigo)===String(val));
    control=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-10", [`${f.name}`, `${f.name}`, `${f.required?'required':''}`])+
      visible.map(x=>`<option value="${escapeH(x.codigo)}" ${String(x.codigo)===String(val)?'selected':''}>${escapeH(x.nombre)}${x.activo===false||x.activo===0?' (inactivo)':''}</option>`).join('')+'</select>';
   }else if(f.name==='titulo'&&window.SGCCIconos){
    // V20.7: solo títulos oficiales. En la lista se ve completo; se guarda y se muestra la abreviatura.
    const lista=SGCCIconos.TITULOS,valido=lista.some(([a])=>a===val);
    control=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-11", [`${val&&!valido?`— Valor anterior «${escapeH(val)}»: elige un título oficial —`:'— Sin título —'}`])+
      lista.map(([a,c])=>`<option value="${escapeH(a)}" ${a===val?'selected':''}>${escapeH(c)} (${escapeH(a)})</option>`).join('')+'</select>';
   }else if(key==='eventos'&&f.name==='estado_evento'){
    control=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-12", [`${f.name}`, `${f.name}`, `${escapeH(val)}`]);

   }else if(f.type==='enum'){
    let options=String(f.ref||'').split('|');
    if(invOpc?.[f.name]){options=[...invOpc[f.name]];if(f.name!=='tipo_conjunto'&&!options.includes('Otro'))options.push('Otro');}
    const unidadLegada=key==='inventario' && f.name==='unidad' && val && !options.includes(String(val));
    // Una unidad antigua como "20" no debe volver a guardarse como tipo de medida.
    // UI9: no presentar un tipo antiguo como opción válida: el servidor solo admite Extraescolar/Selectivo.
    const tipoLegado=key==='grupos'&&f.name==='tipo_grupo'&&val&&!options.includes(String(val));
    if(val && !options.includes(String(val)) && !unidadLegada&&!tipoLegado)options=[String(val),...options];
    const aviso=tipoLegado?`— Tipo anterior ${escapeH(val)}: selecciona tipo válido —`:unidadLegada?`— Valor anterior ${escapeH(val)}: selecciona una unidad válida —`:'— Seleccionar —';
    control=`<select name="${f.name}" id="edit-${f.name}" ${f.required||tipoLegado?'required':''}><option value="" ${unidadLegada||tipoLegado?'selected':''}>${aviso}</option>`+
      options.map(x=>`<option value="${escapeH(x)}" ${String(x)===String(val)?'selected':''}>${escapeH(x)}</option>`).join('')+'</select>';
   }else if(key==='grupos'&&f.name==='sesion_conjunta'){
    // UI13.24: autorización explícita; un grupo nuevo siempre comienza sin autorización.
    control=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-13", [`${val===true||val===1?'checked':''}`]);
   }else if(f.type==='bool'){
    // UI13.24: las sesiones conjuntas nunca se autorizan de forma predeterminada.
    const valorBool=id===null?(!['periodo_actual','sesion_conjunta'].includes(f.name)):val;
    control=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-14", [`${f.name}`, `${f.name}`, `${valorBool===false||valorBool===0||valorBool==='false'||valorBool==='0'?'':'checked'}`]);
    }else if(key==='alumnos'&&f.name==='idioma_comunicacion'){
    control=window.SGCCFormularios.idiomaHTML(val,atributosCampo(f),escapeH);
   }else if(key==='alumnos'&&f.name==='semestre_actual'&&id===null){
    control=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-15", [`${f.name}`, `${f.name}`, `${Array.from({length:11},(_,i)=>i+2).map(n=>`<option value="${n}" ${String(n)===String(val)?'selected':''}>${n}</option>`).join('')}`]);
   }else if(f.type==='textarea'){
    control=`<textarea name="${f.name}" id="edit-${f.name}" ${atributosCampo(f)} ${f.required?'required':''}>${escapeH(val)}</textarea>`;
   }else{
    let type={int:'number',decimal:'number',date:'date',datetime:'datetime-local',time:'time',password:'password'}[f.type]||'text';
    if(f.name.toLowerCase().includes('correo')) type='email';
    // UI13.14: el campo de créditos admite centésimas; los enteros siguen con paso 1.
    const step=type==='number'?(key==='actividades'&&f.name==='creditos'?'0.01':'1'):'';
    const value=type==='datetime-local'&&val?String(val).replace(' ','T').slice(0,16)
      :type==='date'?fechaSoloDia(val):type==='time'&&val?String(val).slice(0,5):val;
    // V20.28.8: REG- no es una matrícula de 8 dígitos; mostrarla completa y bloquear edición.
    const provisional=key==='alumnos'&&id!==null&&f.name==='numero_control'&&String(value).startsWith('REG-');
    // UI13.3: solo Inicio del periodo admite una nueva fecha anterior a hoy.
    // Los otros plazos se validan también al editar; se conserva un valor histórico intacto.
    const fechaPeriodo=key==='periodos'&&type==='date'&&f.name==='fecha_inicio';
    const plazoPeriodo=key==='periodos'&&type==='date'&&['fecha_fin','fecha_limite_cambios','fecha_cierre_inscripcion','fecha_limite_calificaciones'].includes(f.name);
    const marcaPlazo=plazoPeriodo?`data-sgcc-periodo-plazo="true" data-sgcc-fecha-original="${id!==null?escapeH(fechaSoloDia(existing?.[f.name]??'')):''}"`:'';
    control=`<input ${fechaPeriodo?'data-sgcc-historico="true"':''} ${marcaPlazo} id="edit-${f.name}" name="${f.name}" type="${type}" value="${escapeH(value)}" ${provisional?'disabled title="Se vincula mediante NoControl"':atributosCampo(f)} ${step?'step="'+step+'"':''} ${f.required?'required':''} ${type==='password'?'autocomplete="new-password" minlength="8"':''}>`;
    // SGCC V20.28.2 | Se integra sin cambiar el id/name del campo SQL.
    // El prefijo del país es solo una ayuda visual y NO se guarda aparte.
    if(key==='alumnos'&&f.name==='telefono_internacional'&&window.SGCCPrefijos)
     control=SGCCPrefijos.renderControl(control);
    if(key==='inventario'&&f.name==='tipo_otro'){
     control=control.replace('<input ','<input list="dl-tipo-otro" maxlength="60" placeholder="Ej. Balones, Instrumentos" ')+
      SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-16", [`${(invOpc?.tipo_otro||[]).map(x=>`<option value="${escapeH(x)}">`).join('')}`]);
    }
   }
   /* Los campos del formulario NO están escritos en el HTML estático.
    * Su etiqueta y tipo provienen de JefeDepartamentoCatalogo.java, mediante /api/jefe/meta.
    * Al inspeccionar verás data-sgcc-campo para hallar el 'Campo' exacto en spec(key).
    * Para validar longitudes/tipos, revisar JefeDepartamentoService y ValidacionesEntrada.
    */
   // V20.28.3: la cuenta excepcional exige ambos canales para enviar códigos.
   if(key==='alumnos' && id===null && ['correoEstudiante','telefono_internacional'].includes(f.name))
     control=control.replace(/(<input\b[^>]*)(>)/, '$1 required$2');
   // UI13.14: explicar que el valor nominal no equivale a un crédito ya otorgado.
   if(key==='actividades'&&f.name==='creditos')control+=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-17", []);
   if(plantillaLocal){controles[f.name]=control;continue;}
   html+=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-18", [`${f.type==='textarea'?'full':''}`, `${escapeH(f.name)}`, `${escapeH(key)}`, `${escapeH(f.name)}`, `${f.name}`, `${escapeH(['Estado','Situación'].includes(f.label)?'Estatus':f.label)}`, `${f.required||(key==='alumnos'&&id===null&&['correoEstudiante','telefono_internacional'].includes(f.name))?' *':''}`, `${control}`]);
   // SGCC V20.28.2: la ayuda sobre teléfono se genera DENTRO del selector compacto.
   if(key==='eventos'&&f.name==='id_lugar')html+=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-19", []);
   if(key==='inventario'&&['tipo_baile','estilo_vestuario','tipo_tablero'].includes(f.name))
    html+=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-20", [`${f.name}`, `${f.name}`, `${escapeH(f.label.toLowerCase())}`, `${f.name}`]);
  }
  // El periodo también se puede crear desde el selector del formulario de grupo.
  // UI13.16: la ayuda y el botón de creación de periodo están en pestanas/grupos/formulario.html.
  if(key==='lugares'&&typeof mapPointOptionsHTML==='function'){
   const current=existing?.nombre_lugar||'';
   // UI13.11: primero la sede, después el punto. Al editar se recupera el mapa del código guardado.
   const point=mapPointValueFor(current), mapType=point.split(':')[0];
   html+=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-21", [`${mapType==='campus'}`, `${mapType==='unidad'}`, `${mapType==='campus'?'selected':''}`, `${mapType==='unidad'?'selected':''}`, `${mapType?'':'disabled'}`, `${mapPointOptionsHTML(point,mapType)}`]);
  }
  if(key==='inventario')html+=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-22", []);
  if(key==='movimientos')html+=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-23", []);
  // UI13.16: si la plantilla no incluye un campo nuevo, se informa el error en lugar de ocultarlo.
  if(plantillaLocal)html=await SGCCPlantillas.render(key+'/formulario',controles);
  el('edit-fields').innerHTML=html;
  if(key==='alumnos'){window.SGCCFormularios.organizarEstudiante(el('edit-fields'));window.SGCCFormularios.montarIdioma(el('edit-fields'));}
  if(key==='eventos')window.SGCCFormularios.organizarEvento(el('edit-fields'),existing?.estado_evento==='Cancelado');
  normalizarTelefonos(el('edit-fields'));
  // SGCC V20.28.2 | Reconoce el prefijo de números anteriores sin alterar SQL.
  if(key==='alumnos')window.SGCCPrefijos?.montar(el('edit-fields'));
  // V20.7: ver en el mapa dónde está el lugar elegido y la ruta desde la entrada.
  if(window.SGCCMapa&&(key==='grupos'||key==='eventos')){
   SGCCMapa.vincular(el('edit-id_lugar'),el('mapa-lugar-form'),x=>{
    const lugar=(key==='grupos'?lugaresGrupo:(state.refCache.lugares||[])).find(l=>String(l.id)===x.value);
    return lugar||'';
   });
  }
  if(window.SGCCMapa&&key==='lugares'&&el('edit-map-point')){
   el('edit-map-point').closest('.field').insertAdjacentHTML('afterend',SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-24", []));
   // UI13.9: elegir directamente en el plano o en el directorio, sin crear registros por adelantado.
   SGCCMapa.vincularSelectorLugar(el('edit-map-point'),el('mapa-lugar-form'),el('edit-nombre_lugar'),el('edit-ambito_espacio'),el('edit-map-type'));
   // UI13.13: botones de texto; el selector oculto conserva el contrato de guardado.
   SGCCMapa.vincularBotonesSede(el('edit-map-type'),el('edit-map-buttons'));
  }
  if(key==='constancias'&&id===null)await limitarConstanciasElegibles(preset);
  if(key==='grupos'){
   HorarioGrupo.montar(el('edit-fields'));
   const tipoHorario=el('edit-tipo_grupo');const limiteHorario=()=>HorarioGrupo.tipoGrupo(el('edit-fields'),tipoHorario?.value);tipoHorario?.addEventListener('change',limiteHorario);limiteHorario();
   // UI13.25: recalcular también al cambiar tipo; descartar respuestas antiguas.
   const nombre=el('edit-nombre_grupo'), actividad=el('edit-id_actividad'), periodo=el('edit-id_periodo'), ayuda=el('grupo-nombre-ayuda');
   let revision=0;
   // GUÍA: Operación de actualizar nombres. Revisar sus entradas y las comprobaciones que preceden a la operación.
   // Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/grupos/nombres-disponibles.
   async function actualizarNombres(){
    const turno=++revision;
    if(!nombre||!ayuda)return;
    nombre.value='AUTO';
    if(!actividad?.value||!periodo?.value||!tipoHorario?.value){ayuda.textContent='Selecciona actividad, periodo y tipo.';return;}
    ayuda.textContent='Consultando nombre automático…';
    try{
     const params=new URLSearchParams({actividad:actividad.value,periodo:periodo.value,tipo:tipoHorario.value});
     if(id!==null)params.set('excluir',String(id));
     const respuesta=await api('/api/jefe/grupos/nombres-disponibles?'+params.toString());
     if(turno!==revision||!nombre.isConnected)return;
     nombre.value=respuesta.automatico||'AUTO';
     ayuda.textContent=respuesta.automatico?'Asignación automática para '+tipoHorario.value+'. El servidor confirma al guardar.':'No quedan nombres disponibles para este tipo.';
    }catch(error){if(turno===revision&&nombre.isConnected)ayuda.textContent='No se pudo consultar; el servidor asignará al guardar.';}
   }
   actividad?.addEventListener('change',actualizarNombres);periodo?.addEventListener('change',actualizarNombres);tipoHorario?.addEventListener('change',actualizarNombres);
   actualizarNombres();
   if(id!==null && !existing.id_empleado && existing.docente_texto){
    const campo=el('edit-id_empleado');
    const nota=document.createElement('p');nota.className='hint';
    nota.textContent='Docente histórico: '+existing.docente_texto+'. Selecciona un empleado activo para vincularlo, o déjalo sin cambios.';
    campo?.closest('.field')?.appendChild(nota);
   }
  }
  el('crear-periodo-desde-grupo')?.addEventListener('click',async()=>{
   if(!confirm('Se cerrará el formulario de grupo para crear el periodo escolar. Los datos del grupo que no guardaste se perderán. ¿Continuar?'))return;
   if(window.SGCCPaginas?.abrir('jefatura','periodos','registrar'))return;closeForm();if(window.SGCCPaginas?.cambio('jefatura','periodos',{nuevo:'1'}))return;await navigate('periodos');await openForm('periodos');
  });
  if(key==='inventario')configurarCamposVestuario();
  if(key==='lugares'){
   configurarLugarInternoExterno();
   if(state.page==='lugares'){
    // SGCC V20.26: el formulario de Lugares internos no puede registrar viajes.
    const ambito=el('edit-ambito_espacio');
    if(ambito){ambito.value='Interno';ambito.dispatchEvent(new Event('change'));
     ambito.disabled=true;ambito.closest('.field')?.classList.add('hidden');}
   }
  }
  if(key==='lugares'||key==='planteles')configurarMunicipiosINEGI();
 }catch(e){el('edit-fields').innerHTML='';el('form-message').textContent=e.message;el('form-message').className='error';notify('No se pudo abrir el formulario: '+e.message,true);}
}