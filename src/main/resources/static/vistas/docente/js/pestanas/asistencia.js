/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de docente: asistencia. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/asistencia.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderAsistencia, guardar
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   fecha-asistencia, guardar-asistencia, btn-imprimir-asistencia, btn-exportar-asistencia
 *   [data-asistencia]
 */

/* SGAE V20.30.6 | Hallazgos: E08, F01 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */


/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/pestanas/asistencia.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE asistencia.js
 * Archivo: src/main/resources/static/vistas/docente/js/pestanas/asistencia.js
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
 * SGAE - asistencia.js | Vista maestros.
 * Depende de: ./comun.js.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/** CRUD docente de asistencia: una fila por día e inscripción. La Secretaría calcula el porcentaje de esas sesiones. */
import {estado,api,aviso,esc,dibujar,grupoId,titulo,fechaHoy,asistenciaPct,asistenciaEnRevision,csv} from '../comun.js?v=ui13.38';
let fecha=fechaHoy();

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderAsistencia()
 * ARCHIVO REAL: src/main/resources/static/vistas/docente/js/pestanas/asistencia.js
 * MENÚ: docente -> «Mis estudiantes y asistencia» (clave alumnos). listado y marcas de asistencia; guardado guardar() del módulo.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

export function renderAsistencia(){
 const g=estado.grupo;
 if(!g)return dibujar('<div class="empty">Selecciona un grupo.</div>');
 const filas=estado.alumnos.map(a=>{
  const regs=estado.asistencias.filter(x=>Number(x.id_inscripcion)===Number(a.id_inscripcion));
  const delDia=regs.filter(x=>String(x.fecha_clase||'').slice(0,10)===fecha);const reg=new Set(delDia.map(x=>x.estado_asistencia)).size===1?delDia[0]:null;
  const pct=asistenciaPct(a.id_inscripcion);
  return SGAEVistaHTML.render("vistas/docente/pestanas/asistencia#fragmento-1", [`${esc(a.numero_control)}`, `${esc(a.nombre)}`, `${esc(a.carrera)}`, `${asistenciaEnRevision(a.id_inscripcion)?'<span class="pill warn">En revisión</span>':pct===null?'<span class="pill warn">Sin captura</span>':SGAEVistaHTML.render("vistas/docente/pestanas/asistencia#fragmento-2", [`${pct}`, `${new Set(estado.asistencias.map(r=>String(r.fecha_clase||'').slice(0,10)).filter(Boolean)).size}`, `${new Set(regs.map(r=>String(r.fecha_clase||'').slice(0,10)).filter(Boolean)).size}`])}`, `${Number(a.id_inscripcion)}`, `${esc(a.nombre)}`, `${['Presente','Ausente','Justificada'].map(e=>SGAEVistaHTML.render("vistas/docente/pestanas/asistencia#html-local-1", [`${e}`, `${reg?.estado_asistencia===e?'selected':''}`, `${e}`])).join('')}`]);
 }).join('');
 dibujar(SGAEVistaHTML.render("vistas/docente/pestanas/asistencia#renderAsistencia-1", [`${titulo('Mis estudiantes y asistencia',`${g.nombre_actividad} · ${g.nombre_grupo} · ${g.horario_texto||'Horario por definir'} · ${g.nombre_lugar||'Lugar por definir'}`)}`, `${fecha}`, `${fechaHoy()}`, `${filas||SGAEVistaHTML.render("vistas/docente/pestanas/asistencia#renderAsistencia-2", [])}`]));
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
