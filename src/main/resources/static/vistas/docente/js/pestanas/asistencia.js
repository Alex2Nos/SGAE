/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Docente: asistencia. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/docente/js/pestanas/asistencia.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderAsistencia, guardar.
 */

/* SGCC V20.30.6 | Hallazgos: E08, F01 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */


/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/pestanas/asistencia.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE asistencia.js
 * Archivo: src/main/resources/static/vistas/docente/js/pestanas/asistencia.js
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
 * SGCC - asistencia.js | Vista maestros.
 * Depende de: ./comun.js.
 * Backend: endpoints SGCC bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/** CRUD docente de asistencia: una fila por día e inscripción. La Secretaría calcula el porcentaje de esas sesiones. */
import {estado,api,aviso,esc,dibujar,grupoId,titulo,fechaHoy,asistenciaPct,asistenciaEnRevision,csv} from '../comun.js?v=ui13.38';
let fecha=fechaHoy();

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderAsistencia()
 * ARCHIVO REAL: src/main/resources/static/vistas/docente/js/pestanas/asistencia.js
 * MENÚ: docente -> «Mis estudiantes y asistencia» (clave alumnos). listado y marcas de asistencia; guardado guardar() del módulo.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Docentes > DOCENCIA > Mis estudiantes y asistencia [alumnos] | renderAsistencia
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
export function renderAsistencia(){
 const g=estado.grupo;
 if(!g)return dibujar('<div class="empty">Selecciona un grupo.</div>');
 const filas=estado.alumnos.map(a=>{
  const regs=estado.asistencias.filter(x=>Number(x.id_inscripcion)===Number(a.id_inscripcion));
  const delDia=regs.filter(x=>String(x.fecha_clase||'').slice(0,10)===fecha);const reg=new Set(delDia.map(x=>x.estado_asistencia)).size===1?delDia[0]:null;
  const pct=asistenciaPct(a.id_inscripcion);
  return SGCCVistaHTML.render("vistas/docente/pestanas/asistencia#fragmento-1", [`${esc(a.numero_control)}`, `${esc(a.nombre)}`, `${esc(a.carrera)}`, `${asistenciaEnRevision(a.id_inscripcion)?'<span class="pill warn">En revisión</span>':pct===null?'<span class="pill warn">Sin captura</span>':SGCCVistaHTML.render("vistas/docente/pestanas/asistencia#fragmento-2", [`${pct}`, `${new Set(estado.asistencias.map(r=>String(r.fecha_clase||'').slice(0,10)).filter(Boolean)).size}`, `${new Set(regs.map(r=>String(r.fecha_clase||'').slice(0,10)).filter(Boolean)).size}`])}`, `${Number(a.id_inscripcion)}`, `${esc(a.nombre)}`, `${['Presente','Ausente','Justificada'].map(e=>`<option value="${e}" ${reg?.estado_asistencia===e?'selected':''}>${e}</option>`).join('')}`]);
 }).join('');
 dibujar(SGCCVistaHTML.render("vistas/docente/pestanas/asistencia#renderAsistencia-1", [`${titulo('Mis estudiantes y asistencia',`${g.nombre_actividad} · ${g.nombre_grupo} · ${g.horario_texto||'Horario por definir'} · ${g.nombre_lugar||'Lugar por definir'}`)}`, `${fecha}`, `${fechaHoy()}`, `${filas||SGCCVistaHTML.render("vistas/docente/pestanas/asistencia#renderAsistencia-2", [])}`]));
 document.getElementById('fecha-asistencia').onchange=e=>{fecha=e.target.value;renderAsistencia();};
 document.getElementById('guardar-asistencia').onclick=guardar;
 document.getElementById('btn-imprimir-asistencia').onclick=()=>print();
 document.getElementById('btn-exportar-asistencia').onclick=()=>csv(`asistencia_grupo_${grupoId()}.csv`,['Matrícula','Estudiante','Carrera','Asistencia acumulada'],estado.alumnos.map(a=>[a.numero_control,a.nombre,a.carrera,asistenciaEnRevision(a.id_inscripcion)?'En revisión':asistenciaPct(a.id_inscripcion)??'Sin sesiones']));
}

// GUÍA: Operación de guardar. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Busca elementos: [data-asistencia], guardar-asistencia.
async function guardar(){
 const controles=[...document.querySelectorAll('[data-asistencia]')];
 if(!controles.length)return aviso('No hay estudiantes inscritos para pasar lista.',true);
 if(controles.some(el=>!el.value))return aviso('Selecciona asistencia para todos los estudiantes del grupo en esta fecha.',true);
 const regs=controles.map(el=>({id_inscripcion:Number(el.dataset.asistencia),estado:el.value}));
 const idGrupo=grupoId(),boton=document.getElementById('guardar-asistencia');boton.disabled=true;
 try{await api(`/maestro/grupos/${idGrupo}/asistencias`,{method:'POST',body:JSON.stringify({fecha,registros:regs})});const datos=await api(`/maestro/grupos/${idGrupo}/asistencias`);if(grupoId()===idGrupo){estado.asistencias=datos;if(estado.seccion==='alumnos')renderAsistencia();}if(grupoId()===idGrupo&&estado.seccion==='alumnos')aviso('Asistencia registrada correctamente.');}
 catch(e){if(grupoId()===idGrupo&&estado.seccion==='alumnos')aviso(e.message,true);}finally{if(boton.isConnected)boton.disabled=false;}
}
