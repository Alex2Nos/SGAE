/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Docente: inventario. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/docente/js/pestanas/inventario.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderInventario, cargarSolicitudes, abrirSolicitud, mostrarError, tope, cargarDevoluciones, abrirDevolucionDocente, fallo.
 * Segmentos API: /api/maestro/grupos/{id}/inventario, /api/maestro/inventario.
 */



/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/pestanas/inventario.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE inventario.js
 * Archivo: src/main/resources/static/vistas/docente/js/pestanas/inventario.js
 * HTML: src/main/resources/static/vistas/docente/index.html
 * Controller: src/main/java/sgcc/modulos/eventos/EventoAsistenciaController.java
 * Controller: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java
 * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/docente/css/estilos-locales.css
 * CSS: /vistas/docente/css/portal.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGCC - inventario.js | Vista maestros.
 * Depende de: ./comun.js.
 * Backend: GET /api/maestro/grupos/{id}/inventario (material del grupo) y
 *          /api/maestro/inventario/* (SolicitudPrestamoDocenteController): artículos, solicitudes, cancelar.
 * El docente solicita; Jefatura autoriza o rechaza y es quien mueve las existencias.
 */
import {estado,esc,dibujar,titulo,api,aviso,fechaHoy} from '../comun.js?v=ui13.38';

const CHIP={Pendiente:'warn',Autorizada:'good',Rechazada:'',Cancelada:''};
let articulos=[];


/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderInventario()
 * ARCHIVO REAL: src/main/resources/static/vistas/docente/js/pestanas/inventario.js
 * MENÚ: docente -> «Mi inventario» (clave inventario). solicitudes, préstamos y devoluciones.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Docentes > RECURSOS > Mi inventario [inventario] | renderInventario
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
export function renderInventario(){
 const filas=estado.inventario.map(a=>SGCCVistaHTML.render("vistas/docente/pestanas/inventario#fragmento-1", [`${esc(a.nombre_articulo)}`, `${a.descripcion?`<div class="sub">${esc(a.descripcion)}</div>`:''}`, `${esc(a.existencia??0)}`, `${esc(a.unidad||'')}`, `${esc(a.cantidad_requerida??0)}`])).join('');
 dibujar(SGCCVistaHTML.render("vistas/docente/pestanas/inventario#renderInventario-1", [`${titulo('Mi inventario','Material de tu disciplina y préstamos que solicitas a Jefatura.')}`, `${filas||SGCCVistaHTML.render("vistas/docente/pestanas/inventario#renderInventario-2", [])}`]));
 document.getElementById('inv-solicitar').addEventListener('click',abrirSolicitud);
 cargarSolicitudes();
 cargarDevoluciones();
 if(window.SGCCPaginas?.sub('docente')?.action==='solicitar')abrirSolicitud();
}


// GUÍA: Consulta o preparación de cargar solicitudes. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function cargarSolicitudes(){
 const caja=document.getElementById('inv-mis-solicitudes');if(!caja)return;
 try{
  const lista=await api('/maestro/inventario/solicitudes');
  caja.innerHTML=lista.length?SGCCVistaHTML.render("vistas/docente/pestanas/inventario#cargarSolicitudes-1", [`${lista.map(s=>SGCCVistaHTML.render("vistas/docente/pestanas/inventario#fragmento-2", [`${esc(s.nombre_articulo)}`, `${esc(window.SGCCFormularios.fecha(s.fecha_solicitud))}`, `${s.fecha_prevista?' · para el '+esc(window.SGCCFormularios.fecha(s.fecha_prevista)):''}`, `${esc(s.cantidad)}`, `${CHIP[s.estado_solicitud]??''}`, `${esc(s.estado_solicitud)}`, `${s.respuesta?`<div class="sub">${esc(s.respuesta)}</div>`:''}`, `${s.estado_prestamo?`${esc(s.estado_prestamo)}${Number(s.pendiente)>0?`<div class="sub">${esc(s.pendiente)} por devolver</div>`:''}`:'—'}`, `${s.estado_solicitud==='Pendiente'?window.SGCCIconos.boton('cancelar','Cancelar solicitud',`data-cancelar="${Number(s.id)}"`,'peligro'):''}`, `${Number(s.id_prestamo)>0&&Number(s.pendiente)>0?SGCCVistaHTML.render("vistas/docente/pestanas/inventario#fragmento-3", [`${Number(s.id_prestamo)}`, `${Number(s.pendiente)}`, `${esc(s.nombre_articulo)}`]):''}`])).join('')}`])
   :SGCCVistaHTML.render("vistas/docente/pestanas/inventario#cargarSolicitudes-2", []);
  caja.querySelectorAll('[data-cancelar]').forEach(b=>b.addEventListener('click',async()=>{
   b.disabled=true;
   try{const r=await api(`/maestro/inventario/solicitudes/${b.dataset.cancelar}/cancelar`,{method:'POST'});aviso(r.mensaje);cargarSolicitudes();}
   catch(e){aviso(e.message,true);b.disabled=false;}
  }));
  caja.querySelectorAll('[data-devolver-docente]').forEach(b=>b.addEventListener('click',()=>abrirDevolucionDocente(b)));
  const nav=window.SGCCPaginas;if(nav?.sub('docente')?.action==='devolver'){const b=[...caja.querySelectorAll('[data-devolver-docente]')].find(x=>Number(x.dataset.devolverDocente)===nav.id());if(b)abrirDevolucionDocente(b);else aviso('Préstamo no disponible para devolución.',true);}
 }catch(e){caja.innerHTML=SGCCVistaHTML.render("vistas/docente/pestanas/inventario#cargarSolicitudes-3", [`${esc(e.message)}`]);}
}

/** Ventana emergente para pedir material; la cantidad no puede pasar de lo disponible. */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Docentes > RECURSOS > Mi inventario [inventario] | abrirSolicitud
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir solicitud. Conservar el contexto y los identificadores utilizados.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function abrirSolicitud(){
 if(window.SGCCPaginas?.abrir('docente','inventario','solicitar'))return;
 try{articulos=await api('/maestro/inventario/articulos');}catch(e){aviso(e.message,true);return;}
 if(!articulos.length){aviso('No hay artículos con existencias disponibles en este momento.',true);return;}
 document.getElementById('inv-dialogo')?.remove();
 const d=document.createElement('dialog');d.id='inv-dialogo';d.className='inv-dialogo';
 d.innerHTML=SGCCVistaHTML.render("vistas/docente/pestanas/inventario#abrirSolicitud-1", [`${articulos.map(a=>`<option value="${Number(a.id)}" data-max="${Number(a.existencia)}">${esc(a.nombre_articulo)} · ${esc(a.tipo)} · ${Number(a.existencia)} disponible(s)</option>`).join('')}`, `${fechaHoy()}`]);
 document.body.appendChild(d);
 const sel=d.querySelector('#inv-articulo'),cant=d.querySelector('#inv-cantidad'),max=d.querySelector('#inv-max'),err=d.querySelector('#inv-error');
 // GUÍA: Prepara la presentación de error. Los cambios visuales deben respetar identificadores y datos recibidos.
 // Entradas: m.
 const   
mostrarError=m=>{err.textContent=m;err.classList.toggle('hidden',!m);};
 // GUÍA: Auxiliar de tope: revisar la transformación de entradas y el resultado utilizado por el módulo.
 const   
tope=()=>Number(sel.selectedOptions[0]?.dataset.max||0);
 sel.addEventListener('change',()=>{const t=tope();cant.disabled=!t;cant.max=String(t||1);if(Number(cant.value)>t)cant.value=String(t);
  max.textContent=t?`Puedes pedir hasta ${t}: es lo que hay disponible.`:'Elige primero el artículo.';mostrarError('');});
 cant.addEventListener('input',()=>{const t=tope(),n=Number(cant.value);
  mostrarError(n>t?`Solo hay ${t} disponible(s); no puedes pedir ${n}.`:'');});
 d.querySelectorAll('[data-cerrar]').forEach(b=>b.addEventListener('click',()=>d.close()));
 d.addEventListener('close',()=>{d.remove();window.SGCCPaginas?.volver('docente');});
 d.querySelector('#inv-form').addEventListener('submit',async e=>{
  e.preventDefault();
  const t=tope(),n=Number(cant.value),motivo=d.querySelector('#inv-motivo').value.trim();
  if(!sel.value)return mostrarError('Elige un artículo.');
  if(!Number.isInteger(n)||n<1)return mostrarError('La cantidad debe ser un número entero desde 1.');
  if(n>t)return mostrarError(`Solo hay ${t} disponible(s); no puedes pedir ${n}.`);
  if(!motivo)return mostrarError('Escribe para qué necesitas el material.');
  const boton=d.querySelector('#inv-enviar');boton.disabled=true;
  try{
   const r=await api('/maestro/inventario/solicitudes',{method:'POST',body:JSON.stringify({id_articulo:sel.value,cantidad:n,fecha_prevista:d.querySelector('#inv-fecha').value,motivo})});
   if(window.SGCCPaginas?.sub('docente')){alert(r.mensaje||'Solicitud enviada.');window.SGCCPaginas.volver('docente');return;}d.close();aviso(r.mensaje||'Solicitud enviada.');cargarSolicitudes();
  }catch(ex){mostrarError(ex.message);boton.disabled=false;}
 });
 if(!window.SGCCPaginas?.dialogo('docente',d))d.showModal();
}

/** Solicitar devolucion parcial o total desde Docente, sin modificar existencias. */

// GUÍA: Consulta o preparación de cargar devoluciones. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function cargarDevoluciones(){
 const caja=document.getElementById('inv-mis-devoluciones');if(!caja)return;
 try{
  const filas=await api('/maestro/inventario/devoluciones');
  caja.innerHTML=filas.length?SGCCVistaHTML.render("vistas/docente/pestanas/inventario#cargarDevoluciones-1", [`${filas.map(x=>SGCCVistaHTML.render("vistas/docente/pestanas/inventario#fragmento-4", [`${esc(x.nombre_articulo)}`, `${esc(x.cantidad)}`, `${x.estado_solicitud==='Confirmada'?'good':x.estado_solicitud==='Pendiente'?'warn':''}`, `${esc(x.estado_solicitud)}`, `${esc(x.respuesta||'—')}`, `${x.cantidad_confirmada?`<div class="sub">${esc(x.cantidad_confirmada)} recibida(s)</div>`:''}`, `${x.estado_solicitud==='Pendiente'?SGCCVistaHTML.render("vistas/docente/pestanas/inventario#fragmento-5", [`${Number(x.id)}`]):'—'}`])).join('')}`]):
    SGCCVistaHTML.render("vistas/docente/pestanas/inventario#cargarDevoluciones-2", []);
  caja.querySelectorAll('[data-cancelar-devolucion]').forEach(b=>b.addEventListener('click',async()=>{
   b.disabled=true;
   try{const r=await api(`/maestro/inventario/devoluciones/${b.dataset.cancelarDevolucion}/cancelar`,{method:'POST'});aviso(r.mensaje);cargarDevoluciones();}
   catch(e){aviso(e.message,true);b.disabled=false;}
  }));
 }catch(e){caja.innerHTML=`<div class="empty">${esc(e.message)}</div>`;}
}


/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Docentes > RECURSOS > Mi inventario [inventario] | abrirDevolucionDocente
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir devolucion docente. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: b.
function abrirDevolucionDocente(b){
 if(window.SGCCPaginas?.abrir('docente','inventario','devolver',{id:String(b.dataset.devolverDocente)}))return;
 const max=Number(b.dataset.max),prestamo=Number(b.dataset.devolverDocente),nombre=b.dataset.articulo||'Artículo';
 if(!Number.isInteger(max)||max<1||!Number.isInteger(prestamo)||prestamo<1)return;
 document.getElementById('dev-docente-dialogo')?.remove();
 const d=document.createElement('dialog');d.id='dev-docente-dialogo';d.className='inv-dialogo';
 d.innerHTML=SGCCVistaHTML.render("vistas/docente/pestanas/inventario#abrirDevolucionDocente-1", [`${esc(nombre)}`, `${max}`, `${max}`, `${max}`, `${max}`]);
 document.body.appendChild(d);
 // GUÍA: Auxiliar de fallo: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: #dev-docente-error.
 // Entradas: m.
 const   
fallo=m=>{const e=d.querySelector('#dev-docente-error');e.textContent=m;e.classList.toggle('hidden',!m);};
 d.querySelectorAll('[data-cerrar]').forEach(x=>x.addEventListener('click',()=>d.close()));
 d.addEventListener('close',()=>{d.remove();window.SGCCPaginas?.volver('docente');});
 d.querySelector('form').addEventListener('submit',async e=>{
  e.preventDefault();const n=Number(d.querySelector('#dev-docente-cantidad').value);
  if(!Number.isInteger(n)||n<1||n>max)return fallo(`Escribe un número entero entre 1 y ${max}.`);
  const enviar=d.querySelector('#dev-docente-enviar');enviar.disabled=true;
  try{const r=await api('/maestro/inventario/devoluciones',{method:'POST',body:JSON.stringify({id_prestamo:prestamo,cantidad:n,observaciones:d.querySelector('#dev-docente-notas').value.trim()})});
   if(window.SGCCPaginas?.sub('docente')){alert(r.mensaje);window.SGCCPaginas.volver('docente');return;}d.close();aviso(r.mensaje);cargarDevoluciones();cargarSolicitudes();}
  catch(ex){fallo(ex.message);enviar.disabled=false;}
 });
 if(!window.SGCCPaginas?.dialogo('docente',d))d.showModal();
}
