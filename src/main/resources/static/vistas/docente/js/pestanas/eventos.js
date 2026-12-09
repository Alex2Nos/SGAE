/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Docente: eventos. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/docente/js/pestanas/eventos.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: bool, formatoFecha, renderEventos, vigente.
 * Segmentos API: /api/maestro/eventos.
 */



/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/pestanas/eventos.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE eventos.js
 * Archivo: src/main/resources/static/vistas/docente/js/pestanas/eventos.js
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
 * SGCC - eventos.js | Vista maestros.
 * Depende de: ./comun.js.
 * Backend: endpoints SGCC bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/** SGCC V20.2 · Eventos y asistencia verificable (alumnos distintos, no clics).
 * Contrato: /api/maestro/eventos y /{id}/alumnos, POST /{id}/asistencia.
 * Nunca afecta la asistencia a clases o las calificaciones.
 */
import {estado,api,aviso,esc,dibujar,titulo} from '../comun.js?v=ui13.38';
let eventoElegido=0, versionEvento=0; // V20.30: evitar cruces entre eventos.
const bool=v=>v===true||v===1||v==='true';

// GUÍA: Auxiliar de formato fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: v.
function formatoFecha(v){return String(v||'').replace('T',' ');}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderEventos()
 * ARCHIVO REAL: src/main/resources/static/vistas/docente/js/pestanas/eventos.js
 * MENÚ: docente -> «Eventos y asistencia» (clave eventos). listado de eventos, fecha y asistencia.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Docentes > EVENTOS > Eventos y asistencia [eventos] | renderEventos
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
export async function renderEventos(){
 // GUÍA: Auxiliar de vigente: revisar la transformación de entradas y el resultado utilizado por el módulo.
 const version=++versionEvento,vigente=()=>version===versionEvento&&estado.seccion==='eventos';
 if(!vigente())return;
 dibujar(titulo('Eventos y asistencia','Consulta eventos y confirma únicamente a estudiantes que realmente asistieron.')+
  SGCCVistaHTML.render("vistas/docente/pestanas/eventos#renderEventos-1", []));
 try{
  const eventos=await api('/maestro/eventos');
  if(!vigente())return;
  if(!eventos.length){dibujar(titulo('Eventos y asistencia')+'<div class="empty">No hay eventos registrados.</div>');return;}
  if(!eventos.some(e=>Number(e.id)===eventoElegido))eventoElegido=Number(eventos[0].id);
  const idEvento=eventoElegido,elegido=eventos.find(e=>Number(e.id)===idEvento);
  const alumnos=await api(`/maestro/eventos/${idEvento}/alumnos`);
  if(!vigente()||eventoElegido!==idEvento)return;
  dibujar(SGCCVistaHTML.render("vistas/docente/pestanas/eventos#renderEventos-2", [`${titulo('Eventos y asistencia','Pase de lista o constatación presencial de tus propios estudiantes.')}`, `${eventos.map(e=>`<option value="${Number(e.id)}" ${Number(e.id)===eventoElegido?'selected':''}>${esc(e.nombre)} · ${esc(e.estado)}</option>`).join('')}`, `${esc(elegido.nombre)}`, `${esc(formatoFecha(elegido.inicio))}`, `${esc(formatoFecha(elegido.fin))}`, `${esc(elegido.lugar)}`, `${esc(elegido.estado)}`, `${Number(elegido.asistentesConfirmados)||0}`, `${alumnos.map(a=>SGCCVistaHTML.render("vistas/docente/pestanas/eventos#fragmento-1", [`${bool(a.asistio)?'✓':SGCCVistaHTML.render("vistas/docente/pestanas/eventos#fragmento-2", [`${Number(a.id)}`, `${esc(a.alumno)}`])}`, `${esc(a.matricula)}`, `${esc(a.alumno)}`, `${bool(a.asistio)?'Confirmada':'Sin confirmar'}`, `${bool(a.asistio)?esc(a.metodo):SGCCVistaHTML.render("vistas/docente/pestanas/eventos#fragmento-3", [`${Number(a.id)}`, `${esc(a.alumno)}`])}`, `${bool(a.asistio)?(bool(a.esMio)?SGCCVistaHTML.render("vistas/docente/pestanas/eventos#fragmento-4", [`${Number(a.id)}`]):'Registrado por otro docente'):SGCCVistaHTML.render("vistas/docente/pestanas/eventos#fragmento-5", [`${Number(a.id)}`])}`])).join('')||SGCCVistaHTML.render("vistas/docente/pestanas/eventos#renderEventos-3", [])}`]));
  document.getElementById('evento-seleccion').onchange=e=>{eventoElegido=Number(e.target.value);renderEventos();};
  document.getElementById('refrescar-eventos').onclick=renderEventos;
  document.getElementById('guardar-lista-evento').onclick=async()=>{
    const ids=[...document.querySelectorAll('[data-lista-evento]:checked')].map(x=>Number(x.dataset.listaEvento));
    if(!ids.length)return aviso('Selecciona al menos un estudiante que haya asistido al evento.',true);
    if(!confirm(`¿Confirmar pase de lista de ${ids.length} estudiante(s) presentes?`))return;
    const btn=document.getElementById('guardar-lista-evento');btn.disabled=true;
    try{const r=await api(`/maestro/eventos/${idEvento}/pase-lista`,{method:'POST',body:JSON.stringify({alumnos:ids})});if(vigente()&&eventoElegido===idEvento)await renderEventos();aviso(`Lista guardada: ${r.nuevos} nuevo(s), ${r.yaRegistrados} ya registrado(s).`);}
    catch(e){aviso(e.message,true);btn.disabled=false;}
  };
  document.querySelectorAll('[data-registrar]').forEach(b=>b.onclick=async()=>{
    const id=Number(b.dataset.registrar);const metodo=document.querySelector(`[data-metodo="${id}"]`)?.value;
    if(metodo==='OBSERVACION'&&!confirm('¿Confirmas que viste personalmente a este estudiante en el evento?'))return;
    b.disabled=true;
    try{await api(`/maestro/eventos/${idEvento}/asistencia`,{method:'POST',body:JSON.stringify({id_estudiante:id,metodo})});aviso('Asistencia confirmada.');if(vigente()&&eventoElegido===idEvento)await renderEventos();}
    catch(e){aviso(e.message,true);b.disabled=false;}
  });
  document.querySelectorAll('[data-quitar]').forEach(b=>b.onclick=async()=>{
    if(!confirm('¿Retirar tu confirmación de asistencia?'))return;
    b.disabled=true;
    try{await api(`/maestro/eventos/${idEvento}/asistencia/${Number(b.dataset.quitar)}`,{method:'DELETE'});aviso('Registro retirado.');if(vigente()&&eventoElegido===idEvento)await renderEventos();}
    catch(e){aviso(e.message,true);b.disabled=false;}
  });
 }catch(e){if(!vigente())return;aviso('No se pudieron cargar los eventos: '+e.message,true);dibujar(titulo('Eventos y asistencia')+SGCCVistaHTML.render("vistas/docente/pestanas/eventos#renderEventos-4", []));}
}
