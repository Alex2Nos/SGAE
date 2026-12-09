/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Jefatura: mostrar maestros modales. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/docentes/12-render-maestros-modales.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderMaestrosModales, cerrarModalMaestro, submitNuevoMaestro, abrirAsignarGrupo, cerrarModalGrupo, renderAccesosDocentes.
 * Segmentos API: /api/jefe/maestros, /api/jefe/datos/grupos, /api/jefe/datos/actividades, /api/jefe/maestros/${_asignarGrupoEmpleadoId}/grupo, /api/jefe/docentes/accesos.
 */




'use strict';


/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > PERSONAL > Gestión de Docentes [maestros] | renderMaestrosModales
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de maestros modales. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderMaestrosModales(){
 const existing=document.getElementById('maestro-modal');if(existing)return;
 const wrap=document.createElement('div');
 wrap.innerHTML=SGCCVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#renderMaestrosModales-1", []);
 document.body.appendChild(wrap);
}

// GUÍA: Control de acceso a la interfaz o flujo: cerrar modal maestro. Conservar el contexto y los identificadores utilizados.
// Busca elementos: maestro-modal.
function cerrarModalMaestro(){document.getElementById('maestro-modal').classList.add('hidden');}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > PERSONAL > Gestión de Docentes [maestros] | submitNuevoMaestro
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de enviar nuevo maestro: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/maestros.
// Entradas: e.
async function submitNuevoMaestro(e){
 e.preventDefault();
 const btn=document.getElementById('maestro-submit-btn');
 const msg=document.getElementById('maestro-form-msg');
 btn.disabled=true;btn.textContent='Creando…';msg.classList.add('hidden');
 const data=Object.fromEntries(new FormData(document.getElementById('maestro-form')));
 try{
  await api('/api/jefe/maestros',{method:'POST',body:JSON.stringify(data)});
  cerrarModalMaestro();
  notify('Docente creado correctamente.');
  await renderMaestros();
 }catch(err){
  msg.textContent=err.message;msg.classList.remove('hidden');
  btn.disabled=false;btn.textContent='Crear docente';
 }
}
let _asignarGrupoEmpleadoId=null;

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > PERSONAL > Gestión de Docentes [maestros] | abrirAsignarGrupo
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir asignar grupo. Conservar el contexto y los identificadores utilizados.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: id, nombre.
async function abrirAsignarGrupo(id,nombre){
 if(window.SGCCPaginas?.abrir('jefatura','maestros','asignar-grupo',{id:String(id)}))return;
 renderMaestrosModales();
 _asignarGrupoEmpleadoId=id;
 document.getElementById('grupo-assign-desc').textContent='Docente: '+nombre;
 document.getElementById('grupo-assign-msg').classList.add('hidden');
 let grupos=[],actividades=[],docentes=[];
 [grupos,actividades,docentes]=await Promise.all([api('/api/jefe/datos/grupos').catch(()=>[]),
   api('/api/jefe/datos/actividades').catch(()=>[]),api('/api/jefe/maestros').catch(()=>[])]);
 const actPorId=new Map(actividades.map(a=>[String(a.id),a.nombre_actividad]));
 const docPorId=new Map(docentes.map(d=>[String(d.id_empleado),[d.nombres,d.primerApellido].filter(Boolean).join(' ')]));
 const sel=document.getElementById('grupo-assign-select');
 // Se muestra la actividad y el docente actual para que el cambio de docente sea explícito.
 sel.innerHTML=SGCCVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#abrirAsignarGrupo-1", [])+
  grupos.filter(g=>!g.estado_grupo||g.estado_grupo==='Activo')
        .map(g=>{const actual=g.id_empleado==null?'sin docente':String(g.id_empleado)===String(id)?'ya asignado':'actual: '+(docPorId.get(String(g.id_empleado))||'otro docente');
          return `<option value="${g.id}">${escapeH((actPorId.get(String(g.id_actividad))||'Actividad')+' · Grupo '+(g.nombre_grupo||g.id))} (${escapeH(actual)})</option>`;}).join('');
 document.getElementById('grupo-assign-modal').classList.remove('hidden');
 document.getElementById('grupo-assign-btn').onclick=async()=>{
  const gid=sel.value?parseInt(sel.value):null;
  const msgEl=document.getElementById('grupo-assign-msg');
  try{
   const r=await api(`/api/jefe/maestros/${_asignarGrupoEmpleadoId}/grupo`,{method:'PUT',body:JSON.stringify({id_grupo:gid})});
   cerrarModalGrupo();
   notify(r?.mensaje||'Asignación de grupo actualizada.');
   await renderMaestros();
  }catch(err){msgEl.textContent=err.message;msgEl.classList.remove('hidden');}
 };
}

// GUÍA: Control de acceso a la interfaz o flujo: cerrar modal grupo. Conservar el contexto y los identificadores utilizados.
// Llama a: volver. Busca elementos: grupo-assign-modal.
function cerrarModalGrupo(){if(window.SGCCPaginas?.sub('jefatura')?.action==='asignar-grupo'&&window.SGCCPaginas.volver('jefatura'))return;document.getElementById('grupo-assign-modal').classList.add('hidden');}

/* La inicialización se invoca al final del último script de la vista. */

/* UI13.15: retirado el editor duplicado del catálogo Actividades.
 * Para editar horario y lugar, usar Grupos y cupos o la vista Horarios y lugares.
 * No se modifican los endpoints ni los datos existentes. */

/** V17: listado de docentes activos y cuenta vinculada. No duplica empleados. */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > PERSONAL > Docentes y empleados [docentes] | renderAccesosDocentes
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de accesos docentes. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderAccesosDocentes(){
 const personas=await api('/api/jefe/docentes/accesos');
 const cont=document.createElement('section');cont.className='panel';cont.id='docentes-accesos';
 cont.innerHTML=SGCCVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#renderAccesosDocentes-1", [`${personas.map(x=>{const activo=x.estado==='Activo';const tiene=x.id_usuario!=null;
 return `<tr><td>${escapeH([x.nombres,x.primerApellido,x.segundoApellido].filter(Boolean).join(' '))}</td>
 <td>${escapeH(x.estado)}</td><td>${escapeH(x.usuario_login||'Sin cuenta')}</td><td>
 ${activo&&!tiene?'Pendiente: la cuenta la crea Administración':
  (tiene?'Cuenta vinculada':'Activar empleado primero')}</td></tr>`;}).join('')}`]);
 el('page-body').appendChild(cont);
 cont.addEventListener('click',e=>{const boton=e.target.closest('[data-habilitar-docente]');if(boton){
     const persona=personas.find(x=>Number(x.id_empleado)===Number(boton.dataset.habilitarDocente));
     if(persona)abrirAccesoDocente(persona);
 }});
}