/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de jefatura: 12 render maestros modales. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/jefatura/pestanas/plantillas/docentes/12-render-maestros-modales.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderMaestrosModales, cerrarModalMaestro, submitNuevoMaestro, abrirAsignarGrupo, cerrarModalGrupo, renderAccesosDocentes
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   maestro-modal, maestro-submit-btn, maestro-form-msg, maestro-form
 *   grupo-assign-desc, grupo-assign-msg, grupo-assign-select, grupo-assign-modal
 *   grupo-assign-btn
 */




'use strict';


// GUÍA: Prepara la presentación de maestros modales. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderMaestrosModales(){
 const existing=document.getElementById('maestro-modal');if(existing)return;
 const wrap=document.createElement('div');
 wrap.innerHTML=SGAEVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#renderMaestrosModales-1", []);
 document.body.appendChild(wrap);
}

// GUÍA: Control de acceso a la interfaz o flujo: cerrar modal maestro. Conservar el contexto y los identificadores utilizados.
// Busca elementos: maestro-modal.
function cerrarModalMaestro(){document.getElementById('maestro-modal').classList.add('hidden');}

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

// GUÍA: Control de acceso a la interfaz o flujo: abrir asignar grupo. Conservar el contexto y los identificadores utilizados.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: id, nombre.
async function abrirAsignarGrupo(id,nombre){
 if(window.SGAEPaginas?.abrir('jefatura','maestros','asignar-grupo',{id:String(id)}))return;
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
 sel.innerHTML=SGAEVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#abrirAsignarGrupo-1", [])+
  grupos.filter(g=>!g.estado_grupo||g.estado_grupo==='Activo')
        .map(g=>{const actual=g.id_empleado==null?'sin docente':String(g.id_empleado)===String(id)?'ya asignado':'actual: '+(docPorId.get(String(g.id_empleado))||'otro docente');
          return SGAEVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#html-local-1", [`${g.id}`, `${escapeH((actPorId.get(String(g.id_actividad))||'Actividad')+' · Grupo '+(g.nombre_grupo||g.id))}`, `${escapeH(actual)}`]);}).join('');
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
function cerrarModalGrupo(){if(window.SGAEPaginas?.sub('jefatura')?.action==='asignar-grupo'&&window.SGAEPaginas.volver('jefatura'))return;document.getElementById('grupo-assign-modal').classList.add('hidden');}

/* La inicialización se invoca al final del último script de la vista. */

/* UI13.15: retirado el editor duplicado del catálogo Actividades.
 * Para editar horario y lugar, usar Grupos y cupos o la vista Horarios y lugares.
 * No se modifican los endpoints ni los datos existentes. */

/** V17: listado de docentes activos y cuenta vinculada. No duplica empleados. */

// GUÍA: Prepara la presentación de accesos docentes. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderAccesosDocentes(){
 const personas=await api('/api/jefe/docentes/accesos');
 const cont=document.createElement('section');cont.className='panel';cont.id='docentes-accesos';
 cont.innerHTML=SGAEVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#renderAccesosDocentes-1", [`${personas.map(x=>{const activo=x.estado==='Activo';const tiene=x.id_usuario!=null;
 return SGAEVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#html-local-2", [`${escapeH([x.nombres,x.primerApellido,x.segundoApellido].filter(Boolean).join(' '))}`, `${escapeH(x.estado)}`, `${escapeH(x.usuario_login||'Sin cuenta')}`, `${activo&&!tiene?'Pendiente: la cuenta la crea Administración':
  (tiene?'Cuenta vinculada':'Activar empleado primero')}`]);}).join('')}`]);
 el('page-body').appendChild(cont);
 cont.addEventListener('click',e=>{const boton=e.target.closest('[data-habilitar-docente]');if(boton){
     const persona=personas.find(x=>Number(x.id_empleado)===Number(boton.dataset.habilitarDocente));
     if(persona)abrirAccesoDocente(persona);
 }});
}