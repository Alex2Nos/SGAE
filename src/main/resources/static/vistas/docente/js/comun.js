/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Docente: comun. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/docente/js/comun.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: esc, num, entero, fechaHoy, v, titulo, aviso, api, grupoId.
 */



/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/comun.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE comun.js
 * Archivo: src/main/resources/static/vistas/docente/js/comun.js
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
 * SGCC - comun.js | Vista maestros.
 * Depende de: DOM + fetch/API SGCC.
 * Backend: endpoints SGCC bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/** Contrato compartido entre las cinco secciones del portal Docente. */
export const estado={usuario:null,grupos:[],grupo:null,seccion:'alumnos',alumnos:[],asistencias:[],rubrica:[],evaluables:[],notas:[],calificaciones:[],inventario:[],errores:[]};

export function esc(v){return String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');}

export function num(v){return Number(v);}

export function entero(v,min=0,max=100){return v!==''&&v!==null&&Number.isInteger(Number(v))&&Number(v)>=min&&Number(v)<=max;}

export function fechaHoy(d=new Date()){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Cancun',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d);const v=k=>p.find(x=>x.type===k).value;return `${v('year')}-${v('month')}-${v('day')}`;}

export function titulo(t,sub=''){return SGCCVistaHTML.render("vistas/docente/comun#titulo-1", [`${esc(t)}`, `${esc(sub)}`]);}

export function aviso(mensaje,error=false){let el=document.getElementById('notice');el.textContent=mensaje||'';el.className='notice'+(error?' error':'')+(mensaje?'':' hidden');}

export async function api(path,opts={}){
 const r=await fetch('/api'+path,{credentials:'same-origin',...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});
 const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.mensaje||`HTTP ${r.status}`);return d;
}

export function grupoId(){return Number(estado.grupo?.id_grupo||0);}

/* SGCC V20.24 | PUNTO EXACTO PARA EDITAR: CONTENEDOR de todas las pestañas docentes: inserta el HTML dinámico; títulos y tablas se editan en cada archivo js/pestanas/*.js. */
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
