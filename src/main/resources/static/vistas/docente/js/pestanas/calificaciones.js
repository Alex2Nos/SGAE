/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de docente: calificaciones. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/calificaciones.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   calcular, plazoCerrado, renderCalificaciones, guardarFinal
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   [data-final]
 */

/* SGAE V20.30.6 | Hallazgos: E03, F01 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */


/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/pestanas/calificaciones.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE calificaciones.js
 * Archivo: src/main/resources/static/vistas/docente/js/pestanas/calificaciones.js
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
 * SGAE - calificaciones.js | Vista maestros.
 * Depende de: ./comun.js.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/** Cálculo de calificación final. Ninguna nota ausente se inventa. */
import {estado,api,aviso,esc,dibujar,titulo,asistenciaPct,asistenciaEnRevision,calificacion,calificacionEnRevision,entero,fechaHoy} from '../comun.js?v=ui13.38';

// GUÍA: Auxiliar de calcular: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: id.
function calcular(id){
 if(asistenciaEnRevision(id)||!estado.rubrica.length)return null;
 let suma=0,pesoTotal=0;
 for(const crit of estado.rubrica){
  const peso=Number(crit.ponderacion);if(!Number.isFinite(peso))return null;pesoTotal+=peso;if(peso===0)continue;
  let promedio;
  if(crit.tipo_criterio==='asistencia')promedio=asistenciaPct(id);
  else{
   const tareas=estado.evaluables.filter(t=>Number(t.id_rubrica)===Number(crit.id_rubrica));
   if(!tareas.length)return null;
   // V20.30.4: no mostrar una nota arbitraria si hay calificaciones duplicadas.
   const notas=tareas.map(t=>{
     const filas=estado.notas.filter(n=>Number(n.id_evaluable)===Number(t.id_evaluable)&&Number(n.id_inscripcion)===Number(id));
     return filas.length===1?filas[0].calificacion:null;
   });
   if(notas.some(v=>v===null||v===undefined||!Number.isFinite(Number(v))||Number(v)<0||Number(v)>100))return null;
   promedio=notas.reduce((a,b)=>a+Number(b),0)/notas.length;
  }
  if(promedio===null||promedio===undefined)return null;
  suma+=promedio*peso/100;
 }
 return pesoTotal===100?Math.round(suma):null;
}
/** Fecha límite del grupo (Jefatura). Después de ella el servidor rechaza cambios del docente. */

// GUÍA: Auxiliar de plazo cerrado: revisar la transformación de entradas y el resultado utilizado por el módulo.
function plazoCerrado(){const f=String(estado.grupo?.fecha_limite_calificaciones||'').slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(f)&&f<fechaHoy();}

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderCalificaciones()
 * ARCHIVO REAL: src/main/resources/static/vistas/docente/js/pestanas/calificaciones.js
 * MENÚ: docente -> «Calificaciones» (clave calificaciones). tabla, notas y guardarFinal.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

export function renderCalificaciones(){
 const filas=estado.alumnos.map(a=>{const nota=calcular(a.id_inscripcion);const vigente=calificacion(a.id_inscripcion);const conflicto=calificacionEnRevision(a.id_inscripcion)||asistenciaEnRevision(a.id_inscripcion);
  return SGAEVistaHTML.render("vistas/docente/pestanas/calificaciones#fragmento-1", [`${esc(a.numero_control)}`, `${esc(a.nombre)}`, `${asistenciaEnRevision(a.id_inscripcion)?'En revisión':asistenciaPct(a.id_inscripcion)??'Sin sesiones'}`, `${asistenciaPct(a.id_inscripcion)===null?'':'%'}`, `${nota===null?SGAEVistaHTML.render("vistas/docente/pestanas/calificaciones#html-local-1", [`${conflicto?'En revisión':'Pendiente'}`]):SGAEVistaHTML.render("vistas/docente/pestanas/calificaciones#html-local-2", [`${nota>=70?'good':'warn'}`, `${nota}`])}`, `${calificacionEnRevision(a.id_inscripcion)?'En revisión':vigente===null?'—':esc(vigente)}`, `${conflicto?'<span class="pill warn">Requiere revisión</span>':a.estado_inscripcion==='Acreditado'?'<span class="muted">Validada por Secretaría</span>':nota===null?'<span class="muted">Faltan criterios o notas</span>':SGAEVistaHTML.render("vistas/docente/pestanas/calificaciones#fragmento-2", [`${Number(a.id_inscripcion)}`])}`]);
 }).join('');
 dibujar(SGAEVistaHTML.render("vistas/docente/pestanas/calificaciones#renderCalificaciones-1", [`${titulo('Calificaciones finales','Resultado ponderado de la rúbrica y el registro de asistencia.')}`, `${estado.grupo?.fecha_limite_calificaciones?SGAEVistaHTML.render("vistas/docente/pestanas/calificaciones#html-local-3", [`${esc(window.SGAEFormularios.fecha(estado.grupo.fecha_limite_calificaciones))}`, `${plazoCerrado()?' · El plazo terminó: solicita a Jefatura cualquier corrección.':''}`]):''}`, `${filas||'<tr><td colspan="6">Sin estudiantes inscritos.</td></tr>'}`]));
 document.querySelectorAll('[data-final]').forEach(b=>b.onclick=()=>guardarFinal(Number(b.dataset.final)));
}

// GUÍA: Operación de guardar final. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await.
// Entradas: id.
async function guardarFinal(id){if(calificacionEnRevision(id)||asistenciaEnRevision(id))return aviso('El expediente requiere revisión.',true);if(plazoCerrado())return aviso('Terminó la fecha límite de calificaciones de este grupo. Solicita a Jefatura la corrección.',true);const nota=calcular(id);if(nota===null||!entero(nota))return aviso('No hay una calificación final completa.',true);
 if(!confirm(`¿Guardar calificación final ${nota} para esta inscripción?`))return;
 const idGrupo=Number(estado.grupo?.id_grupo);
 try{await api(`/maestro/inscripciones/${id}/calificacion`,{method:'PUT',body:JSON.stringify({calificacion:nota,observaciones:'Calculada con rúbrica del grupo'})});
 const datos=await api(`/maestro/grupos/${idGrupo}/calificaciones`);if(Number(estado.grupo?.id_grupo)===idGrupo){estado.calificaciones=datos;if(estado.seccion==='calificaciones')renderCalificaciones();}aviso(`Calificación ${nota} guardada. Pendiente de validación por Secretaría.`);
 }catch(e){aviso(e.message,true);}
}
