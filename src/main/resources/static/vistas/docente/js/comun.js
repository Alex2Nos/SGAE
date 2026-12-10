/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/docente/js/comun.js
 * PARA QUÉ SIRVE: Acciones de docente: comun. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L60 | Función esc | Comprueba una condición que otras funciones utilizan. | Entradas: v | llamadas: String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll, String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll, String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll, String(v??'').replaceAll('&','&amp;').replaceAll, String(v??'').replaceAll, String | controles/rutas:
 * L62 | Función num | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: v | llamadas: Number | controles/rutas:
 * L64 | Función entero | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: v, min, max | llamadas: Number.isInteger, Number | controles/rutas:
 * L66 | Función fechaHoy | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: d | llamadas: new Intl.DateTimeFormat('en-CA',{timeZone:'America/Cancun',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts, p.find, v | controles/rutas:
 * L66 | Función v | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: k | llamadas: p.find | controles/rutas:
 * L68 | Función titulo | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: t, sub | llamadas: SGAEVistaHTML.render, esc | controles/rutas: vistas/docente/comun#titulo-1 | Buscar también: src/main/resources/static/vistas/docente/pestanas/plantillas/comun.html:17 (Plantilla)
 * L70 | Control notice | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/inventario.html:100 (HTML); src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/inventario.html:123 (HTML); src/main/resources/static/vistas/docente/alumnos.html:123 (Control)
 * L70 | Función aviso | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: mensaje, error | llamadas: document.getElementById | controles/rutas: notice | Buscar también: src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/inventario.html:100 (HTML); src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/inventario.html:123 (HTML); src/main/resources/static/vistas/docente/alumnos.html:123 (Control)
 * L72–75 | Función api | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: path, opts | llamadas: fetch, r.json().catch, r.json, Error | controles/rutas:
 * L77 | Función grupoId | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: Number | controles/rutas:
 * L80 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/docente/alumnos.html:131 (Control); src/main/resources/static/vistas/docente/alumnos.html:131 (HTML); src/main/resources/static/vistas/docente/calificaciones.html:131 (Control)
 * L80 | Función dibujar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: html | llamadas: document.getElementById | controles/rutas: page-body | Buscar también: src/main/resources/static/vistas/docente/alumnos.html:131 (Control); src/main/resources/static/vistas/docente/alumnos.html:131 (HTML); src/main/resources/static/vistas/docente/calificaciones.html:131 (Control)
 * L82–83 | Función csv | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: nombre, headers, rows | llamadas: String, /^[\x00-\x20]*[=+@-]/.test, t.replaceAll, [headers,...rows].map(r=>r.map(fmt).join(',')).join, [headers,...rows].map, r.map(fmt).join, r.map, URL.createObjectURL, document.createElement, a.click, setTimeout, URL.revokeObjectURL | controles/rutas:
 * L83 | Función fmt | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: v | llamadas: String, /^[\x00-\x20]*[=+@-]/.test, t.replaceAll | controles/rutas:
 * L87–95 | Función asistenciaEnRevision | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: estado.asistencias.filter, Number, String(a.fecha_clase||'').slice, String, estados.has, estados.get, estados.set | controles/rutas:
 * L96–104 | Función asistenciaPct | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: asistenciaEnRevision, estado.asistencias.map(a=>String(a.fecha_clase||'').slice(0,10)).filter, estado.asistencias.map, String(a.fecha_clase||'').slice, String, estado.asistencias.filter(a=>Number(a.id_inscripcion)===Number(id) && a.estado_asistencia==='Presente').map(a=>String(a.fecha_clase||'').slice(0,10)).filter, estado.asistencias.filter(a=>Number(a.id_inscripcion)===Number(id) && a.estado_asistencia==='Presente').map, estado.asistencias.filter, Number, Math.round | controles/rutas:
 * L106 | Función calificacionEnRevision | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: estado.calificaciones.filter, Number | controles/rutas:
 * L107 | Función calificacion | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: estado.calificaciones.filter, Number | controles/rutas:
 */



/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/comun.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE comun.js
 * Archivo: src/main/resources/static/vistas/docente/js/comun.js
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
 * SGAE - comun.js | Vista maestros.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/** Contrato compartido entre las cinco secciones del portal Docente. */
export const estado={usuario:null,grupos:[],grupo:null,seccion:'alumnos',alumnos:[],asistencias:[],rubrica:[],evaluables:[],notas:[],calificaciones:[],inventario:[],errores:[]};

export function esc(v){return String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');}

export function num(v){return Number(v);}

export function entero(v,min=0,max=100){return v!==''&&v!==null&&Number.isInteger(Number(v))&&Number(v)>=min&&Number(v)<=max;}

export function fechaHoy(d=new Date()){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Cancun',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d);const v=k=>p.find(x=>x.type===k).value;return `${v('year')}-${v('month')}-${v('day')}`;}

export function titulo(t,sub=''){return SGAEVistaHTML.render("vistas/docente/comun#titulo-1", [`${esc(t)}`, `${esc(sub)}`]);}

export function aviso(mensaje,error=false){let el=document.getElementById('notice');el.textContent=mensaje||'';el.className='notice'+(error?' error':'')+(mensaje?'':' hidden');}

export async function api(path,opts={}){
 const r=await fetch('/api'+path,{credentials:'same-origin',...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});
 const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.mensaje||`HTTP ${r.status}`);return d;
}

export function grupoId(){return Number(estado.grupo?.id_grupo||0);}

/* SGAE V20.24 | PUNTO EXACTO PARA EDITAR: CONTENEDOR de todas las pestañas docentes: inserta el HTML dinámico; títulos y tablas se editan en cada archivo js/pestanas/*.js. */
export function dibujar(html){document.getElementById('page-body').innerHTML=html;}

export function csv(nombre,headers,rows){const  
fmt=v=>{let t=String(v??'');if(/^[\x00-\x20]*[=+@-]/.test(t))t="'"+t;return '"'+t.replaceAll('"','""')+'"';};const blob=new Blob(['\ufeff'+[headers,...rows].map(r=>r.map(fmt).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=nombre;a.click();setTimeout(()=>URL.revokeObjectURL(url),500);}
/** Porcentaje por sesiones del GRUPO, no por filas aisladas del estudiante.
 * Una asistencia histórica ausente se cuenta como no presente, nunca como 100%. */

export function asistenciaEnRevision(id){
 const estados=new Map();
 for(const a of estado.asistencias.filter(a=>Number(a.id_inscripcion)===Number(id))){
  const fecha=String(a.fecha_clase||'').slice(0,10);if(!fecha)continue;
  if(estados.has(fecha)&&estados.get(fecha)!==a.estado_asistencia)return true;
  estados.set(fecha,a.estado_asistencia);
 }
 return false;
}
export function asistenciaPct(id){
 if(asistenciaEnRevision(id))return null;
 const fechas=new Set(estado.asistencias.map(a=>String(a.fecha_clase||'').slice(0,10)).filter(Boolean));
 if(!fechas.size)return null;
 // V20.30: contar días distintos también en el numerador, igual que Secretaría.
 const presentes=new Set(estado.asistencias.filter(a=>Number(a.id_inscripcion)===Number(id)
     && a.estado_asistencia==='Presente').map(a=>String(a.fecha_clase||'').slice(0,10)).filter(Boolean)).size;
 return Math.round(100*presentes/fechas.size);
}

export function calificacionEnRevision(id){return estado.calificaciones.filter(c=>Number(c.id_inscripcion)===Number(id)).length>1;}
export function calificacion(id){const filas=estado.calificaciones.filter(c=>Number(c.id_inscripcion)===Number(id));return filas.length===1?filas[0].calificacion??null:null;}
