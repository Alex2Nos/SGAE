/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de docente: evaluables. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/evaluables.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderEvaluables, crear, desactivar, dibujarCalificacion, guardarNotas
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   form-tarea, [data-grade], [data-off], criterio-tarea
 *   nombre-tarea, panel-calificar, cerrar-calificaciones, guardar-notas-tarea
 *   [data-tarea-alumno]
 */



/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/pestanas/evaluables.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE evaluables.js
 * Archivo: src/main/resources/static/vistas/docente/js/pestanas/evaluables.js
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
 * SGAE - evaluables.js | Vista maestros.
 * Depende de: ./comun.js.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/** Altas, baja lógica y calificación de actividades evaluables del grupo. */
import {estado,api,aviso,esc,dibujar,grupoId,titulo,entero} from '../comun.js?v=ui13.38';
let tareaActiva=null;

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderEvaluables()
 * ARCHIVO REAL: src/main/resources/static/vistas/docente/js/pestanas/evaluables.js
 * MENÚ: docente -> «Actividades evaluables» (clave evaluables). tareas, formulario crear y guardarNotas.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

export function renderEvaluables(){
 const criterios=estado.rubrica.filter(r=>r.tipo_criterio!=='asistencia');
 const opciones=criterios.map(r=>SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#html-local-1", [`${Number(r.id_rubrica)}`, `${esc(r.nombre_criterio)}`])).join('');
 const rows=estado.evaluables.map(t=>SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#fragmento-1", [`${esc(t.nombre_evaluable)}`, `${esc(estado.rubrica.find(r=>Number(r.id_rubrica)===Number(t.id_rubrica))?.nombre_criterio||'—')}`, `${esc(t.fecha_entrega||'—')}`, `${window.SGAEIconos.boton('calificar','Calificar',`data-grade="${Number(t.id_evaluable)}"`,'primario')}`, `${window.SGAEIconos.boton('eliminar','Eliminar',`data-off="${Number(t.id_evaluable)}"`,'peligro')}`])).join('');
 dibujar(SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#renderEvaluables-1", [`${titulo('Actividades evaluables','Registra actividades del grupo y asigna calificaciones de 0 a 100, sin subir archivos.')}`, `${opciones||'<option value="">Primero crea tu rúbrica</option>'}`, `${!opciones?'disabled':''}`, `${estado.evaluables.length}`, `${rows||SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#renderEvaluables-2", [])}`]));
 document.getElementById('form-tarea').onsubmit=crear;
 document.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{tareaActiva=estado.evaluables.find(t=>Number(t.id_evaluable)===Number(b.dataset.grade));dibujarCalificacion();});
 document.querySelectorAll('[data-off]').forEach(b=>b.onclick=()=>desactivar(Number(b.dataset.off)));
 if(tareaActiva){tareaActiva=estado.evaluables.find(t=>Number(t.id_evaluable)===Number(tareaActiva.id_evaluable))||null;if(tareaActiva)dibujarCalificacion();}
}

// GUÍA: Operación de crear. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Busca elementos: nombre-tarea, criterio-tarea.
// Entradas: e.
async function crear(e){e.preventDefault();const nombre=document.getElementById('nombre-tarea').value.trim();const id=Number(document.getElementById('criterio-tarea').value);
 if(!nombre||!id)return aviso('Indica nombre y criterio válido.',true);
 const idGrupo=grupoId();try{await api(`/maestro/grupos/${idGrupo}/evaluables`,{method:'POST',body:JSON.stringify({nombre_evaluable:nombre,id_rubrica:id})});const datos=await api(`/maestro/grupos/${idGrupo}/evaluables`);if(grupoId()===idGrupo){estado.evaluables=datos;if(estado.seccion==='evaluables')renderEvaluables();}if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso('Actividad evaluable registrada.');}catch(e){if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso(e.message,true);}
}

// GUÍA: Auxiliar de desactivar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await.
// Entradas: id.
async function desactivar(id){if(!confirm('¿Eliminar esta actividad evaluable? Ya no aparecerá en la lista; las calificaciones capturadas se conservan en el historial.'))return;
 const idGrupo=grupoId();try{await api(`/maestro/evaluables/${id}`,{method:'DELETE'});const datos=await api(`/maestro/grupos/${idGrupo}/evaluables`);if(grupoId()===idGrupo){estado.evaluables=datos;if(Number(tareaActiva?.id_evaluable)===id)tareaActiva=null;if(estado.seccion==='evaluables')renderEvaluables();}if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso('Actividad evaluable eliminada.');}catch(e){if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso(e.message,true);}
}

// GUÍA: Prepara la presentación de calificacion. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function dibujarCalificacion(){
 const t=tareaActiva;if(!t)return;
 document.getElementById('panel-calificar').innerHTML=SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#dibujarCalificacion-1", [`${esc(t.nombre_evaluable)}`, `${estado.alumnos.map(a=>{
 const v=estado.notas.find(n=>Number(n.id_evaluable)===Number(t.id_evaluable)&&Number(n.id_inscripcion)===Number(a.id_inscripcion))?.calificacion;
 return SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#fragmento-2", [`${esc(a.numero_control)}`, `${esc(a.nombre)}`, `${v??''}`, `${estado.calificaciones.some(c=>Number(c.id_inscripcion)===Number(a.id_inscripcion))||a.estado_inscripcion==='Acreditado'?'disabled title="Resultado final registrado"':''}`, `${v??''}`, `${Number(a.id_inscripcion)}`]);
 }).join('')||'<tr><td colspan="3">Sin estudiantes inscritos.</td></tr>'}`]);
 document.getElementById('cerrar-calificaciones').onclick=()=>{tareaActiva=null;document.getElementById('panel-calificar').innerHTML='';};
 document.getElementById('guardar-notas-tarea').onclick=guardarNotas;
}

// GUÍA: Operación de guardar notas. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Busca elementos: [data-tarea-alumno].
async function guardarNotas(){const regs=[...document.querySelectorAll('[data-tarea-alumno]')].filter(i=>!i.disabled&&i.value.trim()!==''&&i.value!==i.dataset.notaOriginal);
 if(!regs.length)return aviso('No hay nuevas calificaciones o cambios para guardar. Un campo vacío significa pendiente.',true);
 if(regs.some(i=>!entero(i.value)))return aviso('Todas las notas deben ser enteros entre 0 y 100.',true);
 if(!tareaActiva)return;const idGrupo=grupoId(),idTarea=Number(tareaActiva.id_evaluable);
 try{await api(`/maestro/evaluables/${idTarea}/calificaciones`,{method:'POST',body:JSON.stringify(regs.map(i=>({id_inscripcion:Number(i.dataset.tareaAlumno),calificacion:Number(i.value)})))});const datos=await api(`/maestro/grupos/${idGrupo}/calificaciones-tarea`);if(grupoId()===idGrupo){estado.notas=datos;if(estado.seccion==='evaluables'&&Number(tareaActiva?.id_evaluable)===idTarea)dibujarCalificacion();}if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso('Calificaciones de la actividad guardadas.');}catch(e){if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso(e.message,true);}
}
