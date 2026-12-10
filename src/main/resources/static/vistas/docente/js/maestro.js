/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de docente: maestro. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/docente/pestanas/plantillas/maestro.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   cuenta, cargarGrupo, mostrarAjustesDocente, pintar, navegar, refrescar
 *   iniciar
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   page-body, grupo-resumen, ajustes-docente-ui5, .sidebar
 *   identity, selector-grupo, refresh-teacher, btn-exit
 */



/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/maestro.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE maestro.js
 * Archivo: src/main/resources/static/vistas/docente/js/maestro.js
 * HTML: src/main/resources/static/vistas/docente/index.html
 * Controller: src/main/java/sgae/modulos/eventos/EventoAsistenciaController.java
 * Controller: src/main/java/sgae/modulos/inventario/SolicitudPrestamoDocenteController.java
 * Controller: src/main/java/sgae/modulos/maestros/MaestroController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/docente/css/estilos-locales.css
 * CSS: /vistas/docente/css/portal.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - maestro.js | Vista maestros.
 * Depende de: ./comun.js, ./asistencia.js, ./rubrica.js, ./evaluables.js, ./calificaciones.js, ./inventario.js, ./eventos.js.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/** Orquestador: sesión, grupos, navegación y recarga segura por grupo. */
import {estado,api,aviso,esc,dibujar,grupoId} from './comun.js?v=ui13.38';
import {renderAsistencia} from './pestanas/asistencia.js?v=ui13.38';
import {renderRubrica} from './pestanas/rubrica.js?v=ui13.38';
import {renderEvaluables} from './pestanas/evaluables.js?v=ui13.38';
import {renderCalificaciones} from './pestanas/calificaciones.js?v=ui13.38';
import {renderInventario} from './pestanas/inventario.js?v=ui13.38';
import {renderEventos} from './pestanas/eventos.js?v=ui13.38';
const secciones={alumnos:renderAsistencia,rubrica:renderRubrica,evaluables:renderEvaluables,calificaciones:renderCalificaciones,eventos:renderEventos,inventario:renderInventario,
 // Mi cuenta no depende del grupo seleccionado.
   
cuenta:()=>window.SGAEMiCuenta?.render(document.getElementById('page-body'),estado.usuario)};

// V20.30: no aplicar respuestas de un grupo que dejó de estar seleccionado.
let versionCargaGrupo=0, cargandoGrupo=false;
const vistasDeGrupo=new Set(['alumnos','rubrica','evaluables','calificaciones']);
// GUÍA: Consulta o preparación de cargar grupo. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Busca elementos: grupo-resumen.
async function cargarGrupo(){
 const version=++versionCargaGrupo,id=grupoId();
 for(const k of ['alumnos','asistencias','rubrica','evaluables','notas','calificaciones','inventario','errores'])estado[k]=[];
 cargandoGrupo=!!id;
 if(!id){document.getElementById('grupo-resumen').textContent='Sin grupo asignado';pintar();return;}
 document.getElementById('grupo-resumen').textContent=`${estado.grupo.nombre_actividad} · ${estado.grupo.nombre_grupo} · Cargando…`;
 if(vistasDeGrupo.has(estado.seccion)||estado.seccion==='inventario')pintar();
 const tareas=[['alumnos',`/maestro/grupos/${id}/alumnos`],['asistencias',`/maestro/grupos/${id}/asistencias`],['rubrica',`/maestro/grupos/${id}/rubrica`],['evaluables',`/maestro/grupos/${id}/evaluables`],['notas',`/maestro/grupos/${id}/calificaciones-tarea`],['calificaciones',`/maestro/grupos/${id}/calificaciones`],['inventario',`/maestro/grupos/${id}/inventario`]];
 // UI13.21 | No consultar inventario al cambiar de grupo si el módulo está desactivado.
 if(estado.usuario?.inventarioHabilitado!==true)tareas.pop();
 const resultados=await Promise.allSettled(tareas.map(t=>api(t[1])));
 if(version!==versionCargaGrupo||grupoId()!==id)return;
 cargandoGrupo=false;
 estado.errores=[];
 resultados.forEach((r,i)=>{const key=tareas[i][0];if(r.status==='fulfilled')estado[key]=Array.isArray(r.value)?r.value:[];else{estado[key]=[];estado.errores.push(`${key}: ${r.reason.message}`);}});
 if(estado.errores.length)aviso('Algunas consultas no pudieron completarse: '+estado.errores.join(' · '),true);else aviso('');
 document.getElementById('grupo-resumen').textContent=`${estado.grupo.nombre_actividad} · ${estado.grupo.nombre_grupo} · ${estado.grupo.horario_texto||'Horario pendiente'}`;
 mostrarAjustesDocente();
 if(vistasDeGrupo.has(estado.seccion)||estado.seccion==='inventario')pintar();
}
// UI5: avisos de todos los grupos asignados, accesibles desde cualquier pestaña.
// GUÍA: Prepara la presentación de ajustes docente. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Busca elementos: ajustes-docente-ui5.
// Entradas: grupos=estado.grupos.
function mostrarAjustesDocente(grupos=estado.grupos){
 const host=document.getElementById('ajustes-docente-ui5');if(!host)return;
 const lista=(grupos||[]).flatMap(g=>(g.ajustes||[]).map(a=>({g,a})));
 const avisos=(grupos||[]).flatMap(g=>(g.avisosHorario||[]).map(a=>({g,a}))).sort((a,b)=>String(b.a.fecha_creacion).localeCompare(String(a.a.fecha_creacion)));
 if(!lista.length&&!avisos.length){host.hidden=true;host.textContent='';return;}
 const abierto=host.querySelector?.('details')?.open;host.hidden=false;
 host.innerHTML=SGAEVistaHTML.render("vistas/docente/maestro#html-local-1", [`${abierto?'open':''}`, `${lista.length}`, `${avisos.length}`, `${lista.length?'<h4>Próximas sesiones modificadas</h4>':''}`, `${lista.map(({g,a})=>SGAEVistaHTML.render("vistas/docente/maestro#html-local-2", [`${esc(g.nombre_actividad)}`, `${esc(g.nombre_grupo)}`, `${esc(a.fecha)}`, `${esc(a.tipo==='SUSPENDIDA'?'Suspendida':a.inicio+'–'+a.fin)}`, `${esc(a.nombre_lugar||'')}`, `${esc(a.motivo||'')}`])).join('')}`, `${avisos.length?'<h4>Notificaciones recibidas</h4>':''}`, `${avisos.map(({a})=>SGAEVistaHTML.render("vistas/docente/maestro#html-local-3", [`${esc(a.mensaje)}`, `${esc(a.fecha_creacion)}`])).join('')}`]);
}

/* UI13.20 | DOCENTE: la sección activa y el grupo seleccionado determinan el contenido. La tabla de funciones secciones enlaza con js/pestanas/asistencia.js, rubrica.js, evaluables.js, calificaciones.js, eventos.js e inventario.js; conserva los permisos del servidor y el contexto de grupo. */
// GUÍA: Prepara la presentación de pintar. Los cambios visuales deben respetar identificadores y datos recibidos.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
function pintar(){
 if(vistasDeGrupo.has(estado.seccion)||estado.seccion==='inventario'){
  if(cargandoGrupo){dibujar(SGAEVistaHTML.render("vistas/docente/maestro#pintar-1", []));return;}
  const requisitos={alumnos:['alumnos','asistencias'],rubrica:['rubrica'],evaluables:['alumnos','rubrica','evaluables','notas'],calificaciones:['alumnos','asistencias','rubrica','evaluables','notas','calificaciones']};
  if((requisitos[estado.seccion]||[]).some(k=>estado.errores.some(e=>e.startsWith(k+':')))){dibujar(SGAEVistaHTML.render("vistas/docente/maestro#pintar-2", []));return;}
  if(!grupoId()&&estado.seccion!=='inventario'){dibujar(SGAEVistaHTML.render("vistas/docente/maestro#pintar-3", []));return;}
 }
 secciones[estado.seccion]?.();
}

// GUÍA: Control de acceso a la interfaz o flujo: navegar. Conservar el contexto y los identificadores utilizados.
// Llama a: seleccionar. Busca elementos: .sidebar.
// Entradas: sec.
function navegar(sec){if(sec==='inventario'&&estado.usuario?.inventarioHabilitado!==true)return;if(window.SGAEPaginas?.cambio('docente',sec))return;estado.seccion=sec;window.SGAEDocenteMenu.seleccionar(sec);pintar();if(innerWidth<=900)document.querySelector('.sidebar').classList.remove('show');}

export async function refrescar(){if(grupoId()){const gs=await api('/maestro/mis-grupos');if(Array.isArray(gs)){estado.grupos=gs;estado.grupo=gs.find(g=>String(g.id_grupo)===String(grupoId()))||null;}await cargarGrupo();}}

// GUÍA: Prepara el módulo al comenzar: revisar el orden de carga y las dependencias que se inicializan aquí.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function iniciar(){
 try{
  const usuario=await api('/auth/me');if(usuario.role!=='maestro'){location.replace('/');return;}estado.usuario=usuario;
  // UI13.21 | El menú se monta una sola vez tras consultar la sesión.
  window.SGAEDocenteMenu.iniciar(navegar,usuario.inventarioHabilitado===true);
  document.getElementById('identity').textContent=`${usuario.username} · Docente`;
  const permitidos=window.SGAEDocenteMenu.ids.filter(id=>id!=='inventario'||usuario.inventarioHabilitado===true);
  const pagina=window.SGAEPaginas?.inicio('docente',usuario.requiereCambioContrasena?'cuenta':null,permitidos);if(window.SGAEPaginas&&!pagina)return;
  if(usuario.requiereCambioContrasena){document.body.style.visibility='visible';navegar('cuenta');return;}
  estado.seccion=pagina||'alumnos';window.SGAEDocenteMenu.seleccionar(estado.seccion);
  const grupos=await api('/maestro/mis-grupos');estado.grupos=Array.isArray(grupos)?grupos:[];
  const sel=document.getElementById('selector-grupo');sel.innerHTML=estado.grupos.length?estado.grupos.map(g=>SGAEVistaHTML.render("vistas/docente/maestro#html-local-4", [`${Number(g.id_grupo)}`, `${esc(g.nombre_actividad)}`, `${esc(g.nombre_grupo)}`])).join(''):'<option value="">Sin grupos asignados</option>';
  let elegido=null;try{elegido=sessionStorage.getItem('sgae.docente.grupo');}catch(_){}
  estado.grupo=estado.grupos.find(g=>String(g.id_grupo)===elegido)||estado.grupos[0]||null;
  if(estado.grupo)sel.value=String(estado.grupo.id_grupo);
  document.body.style.visibility='visible';await cargarGrupo();if(!vistasDeGrupo.has(estado.seccion)&&estado.seccion!=='inventario')pintar();
  window.SGAEMiCuenta?.avisar(usuario,()=>navegar('cuenta'));
 }catch(err){document.body.style.visibility='visible';aviso('No se pudo cargar la sesión: '+err.message,true);dibujar(SGAEVistaHTML.render("vistas/docente/maestro#iniciar-1", []));}
}
SGAEVistaHTML.alListo(()=>{
 // Renderizado, clics y control de la barra lateral están en js/navegacion/menu.js.
 document.getElementById('selector-grupo').addEventListener('change',e=>{estado.grupo=estado.grupos.find(g=>String(g.id_grupo)===e.target.value)||null;try{sessionStorage.setItem('sgae.docente.grupo',e.target.value);}catch(_){}cargarGrupo();});
 document.getElementById('refresh-teacher').addEventListener('click',refrescar);
 document.getElementById('btn-exit').addEventListener('click',async()=>{await fetch('/api/auth/logout',{method:'POST',credentials:'same-origin'}).catch(()=>{});location.replace('/');});
 iniciar();
 // Consultar avisos sin interrumpir una captura de asistencia o de calificaciones.
 setInterval(async()=>{if(document.hidden||!estado.usuario||estado.usuario.requiereCambioContrasena)return;try{const g=await api('/maestro/mis-grupos');if(Array.isArray(g))mostrarAjustesDocente(g);}catch(e){/* La pantalla conserva los avisos previos si falla la consulta. */}},60000);
});
