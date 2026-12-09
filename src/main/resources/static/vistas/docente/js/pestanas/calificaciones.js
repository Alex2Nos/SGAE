/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Docente: calificaciones. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/docente/js/pestanas/calificaciones.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: calcular, plazoCerrado, renderCalificaciones, guardarFinal.
 */

/* SGCC V20.30.6 | Hallazgos: E03, F01 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */


/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/pestanas/calificaciones.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE calificaciones.js
 * Archivo: src/main/resources/static/vistas/docente/js/pestanas/calificaciones.js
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
 * SGCC - calificaciones.js | Vista maestros.
 * Depende de: ./comun.js.
 * Backend: endpoints SGCC bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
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

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderCalificaciones()
 * ARCHIVO REAL: src/main/resources/static/vistas/docente/js/pestanas/calificaciones.js
 * MENÚ: docente -> «Calificaciones» (clave calificaciones). tabla, notas y guardarFinal.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Docentes > DOCENCIA > Calificaciones [calificaciones] | renderCalificaciones
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
export function renderCalificaciones(){
 const filas=estado.alumnos.map(a=>{const nota=calcular(a.id_inscripcion);const vigente=calificacion(a.id_inscripcion);const conflicto=calificacionEnRevision(a.id_inscripcion)||asistenciaEnRevision(a.id_inscripcion);
  return SGCCVistaHTML.render("vistas/docente/pestanas/calificaciones#fragmento-1", [`${esc(a.numero_control)}`, `${esc(a.nombre)}`, `${asistenciaEnRevision(a.id_inscripcion)?'En revisión':asistenciaPct(a.id_inscripcion)??'Sin sesiones'}`, `${asistenciaPct(a.id_inscripcion)===null?'':'%'}`, `${nota===null?`<span class="pill warn">${conflicto?'En revisión':'Pendiente'}</span>`:`<span class="pill ${nota>=70?'good':'warn'}">${nota}</span>`}`, `${calificacionEnRevision(a.id_inscripcion)?'En revisión':vigente===null?'—':esc(vigente)}`, `${conflicto?'<span class="pill warn">Requiere revisión</span>':a.estado_inscripcion==='Acreditado'?'<span class="muted">Validada por Secretaría</span>':nota===null?'<span class="muted">Faltan criterios o notas</span>':SGCCVistaHTML.render("vistas/docente/pestanas/calificaciones#fragmento-2", [`${Number(a.id_inscripcion)}`])}`]);
 }).join('');
 dibujar(SGCCVistaHTML.render("vistas/docente/pestanas/calificaciones#renderCalificaciones-1", [`${titulo('Calificaciones finales','Resultado ponderado de la rúbrica y el registro de asistencia.')}`, `${estado.grupo?.fecha_limite_calificaciones?`<p><strong>Fecha límite de calificaciones: ${esc(window.SGCCFormularios.fecha(estado.grupo.fecha_limite_calificaciones))}</strong>${plazoCerrado()?' · El plazo terminó: solicita a Jefatura cualquier corrección.':''}</p>`:''}`, `${filas||'<tr><td colspan="6">Sin estudiantes inscritos.</td></tr>'}`]));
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
