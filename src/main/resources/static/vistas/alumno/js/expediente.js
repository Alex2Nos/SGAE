/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Estudiante: expediente. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/alumno/js/expediente.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderHistorial, renderConstancias, mostrarConstancia, renderEventos.
 */



/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/alumno/js/expediente.js
 * Vista(s): alumno
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, InscripcionController.java, NotificacionController.java, OfertaGestionController.java, PortalAlumnoController.java, RecuperacionController.java
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE expediente.js
 * Archivo: src/main/resources/static/vistas/alumno/js/expediente.js
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * Controller: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgcc/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/alumno/css/estilos-locales.css
 * CSS: /vistas/alumno/css/portal.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGCC - expediente.js | Vista alumnos.
 * Depende de: DOM + fetch/API SGCC.
 * Backend: endpoints SGCC bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGCC V19 — Historial, constancias y eventos del estudiante.
 * Depende de estudiante.js para el estado de la cuenta y de la función de escape HTML.
 * No crea créditos ni permite imprimir folios sin autorización institucional.
 */


/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderHistorial()
 * ARCHIVO REAL: src/main/resources/static/vistas/alumno/js/expediente.js
 * MENÚ: alumno -> «Mi historial» (clave historial). historial académico.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Estudiantes > MI PORTAL > Mi historial [historial] | renderHistorial
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de historial. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderHistorial(){
 const rows=expediente?.historial||[];
 document.getElementById('page-body').innerHTML=SGCCVistaHTML.render("vistas/alumno/expediente#renderHistorial-1", [`${rows.map(r=>SGCCVistaHTML.render("vistas/alumno/expediente#fragmento-1", [`${escHtml(r.actividad)}`, `${escHtml(r.grupo)}`, `${escHtml(r.periodo)}`, `${escHtml(r.horario)}`, `${Number(r.asistenciaEnRevision)===1?'En revisión':r.asistencia==null?'Pendiente':`${Math.round(Number(r.asistencia))}%`}`, `${Number(r.calificacionEnRevision)===1?'En revisión':r.calificacion==null?'Pendiente':escHtml(r.calificacion)}`, `${escHtml(r.estado)}`])).join('')||SGCCVistaHTML.render("vistas/alumno/expediente#renderHistorial-2", [])}`]);
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderConstancias()
 * ARCHIVO REAL: src/main/resources/static/vistas/alumno/js/expediente.js
 * MENÚ: alumno -> «Mi constancia» (clave constancias). vista de constancia y mostrarConstancia().
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Estudiantes > MI PORTAL > Constancias históricas [constancias] | renderConstancias
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de constancias. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderConstancias(){
 const cs=expediente?.constancias||[];
 document.getElementById('page-body').innerHTML=SGCCVistaHTML.render("vistas/alumno/expediente#renderConstancias-1", [`${cs.map(c=>SGCCVistaHTML.render("vistas/alumno/expediente#fragmento-2", [`${escHtml(c.actividad)}`, `${escHtml(c.folio)}`, `${escHtml(c.estado)}`, `${escHtml(c.fecha)}`, `${c.imprimible===true||c.imprimible===1?SGCCVistaHTML.render("vistas/alumno/expediente#fragmento-3", [`${Number(c.id)}`]):SGCCVistaHTML.render("vistas/alumno/expediente#fragmento-4", [])}`])).join('')||SGCCVistaHTML.render("vistas/alumno/expediente#renderConstancias-2", [])}`]);
 document.querySelectorAll('[data-constancia]').forEach(b=>b.onclick=()=>mostrarConstancia(Number(b.dataset.constancia)));
}

/* SGCC V20.24 | PUNTO EXACTO PARA EDITAR: SUBVISTA detalle/descarga de constancia: contenido visible aquí, no en alumno/index.html. */
// GUÍA: Prepara la presentación de constancia. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: id.
function mostrarConstancia(id){
 if(window.SGCCPaginas?.abrir('alumno','constancias','consultar',{id:String(id)}))return;
 const c=expediente?.constancias?.find(c=>Number(c.id)===id);
 if(!c||!(c.imprimible===true||c.imprimible===1))return showNotice('error','La constancia requiere autorización institucional.');
 const p=expediente?.perfil||{};
 const area=document.getElementById('certificado-contenido');
 area.innerHTML=SGCCVistaHTML.render("vistas/alumno/expediente#mostrarConstancia-1", [`${escHtml(p.nombre||'')}`, `${escHtml(p.matricula||'')}`, `${escHtml(c.actividad)}`, `${escHtml(c.creditos)}`, `${escHtml(c.folio)}`, `${escHtml(c.fecha)}`]);
 document.getElementById('imprimir-constancia').onclick=()=>window.print();
 area.scrollIntoView({block:'nearest',behavior:'smooth'});
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderEventos()
 * ARCHIVO REAL: src/main/resources/static/vistas/alumno/js/expediente.js
 * MENÚ: alumno -> «Eventos» (clave eventos). eventos públicos y filtros.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Estudiantes > MI PORTAL > Eventos [eventos] | renderEventos
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de eventos. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderEventos(){
 const p=window.SGCCPaginas?.sub('alumno');if(p?.action==='eventos')filtroEventos=p.id;
 // Día local: toISOString() usaría UTC y cambiaría el día en México por la noche.
 const ahora=new Date();
 const today=[ahora.getFullYear(),String(ahora.getMonth()+1).padStart(2,'0'),String(ahora.getDate()).padStart(2,'0')].join('-');
 const eventos=eventosPublicos.filter(ev=>{
  // Respetar hora de término, no solo el día: usa los timestamps de SGCC_DB.
  const inicio=ev.startAt?new Date(ev.startAt).getTime():NaN;
  const fin=ev.endAt?new Date(ev.endAt).getTime():NaN;
  const ahora=Date.now();
  const estado=['futuro','presente','pasado'].includes(ev.estadoTemporal)
     ?({futuro:'futuros',presente:'presentes',pasado:'pasados'}[ev.estadoTemporal])
     :Number.isFinite(inicio)&&Number.isFinite(fin)
       ?(ahora<inicio?'futuros':ahora>=fin?'pasados':'presentes')
       :(String(ev.start||'').slice(0,10)>today?'futuros':String(ev.end||'').slice(0,10)<today?'pasados':'presentes');
  return filtroEventos===estado;
 });
 document.getElementById('page-body').innerHTML=SGCCVistaHTML.render("vistas/alumno/expediente#renderEventos-1", [`${[['futuros','Futuros'],['presentes','Presentes'],['pasados','Pasados']].map(([k,n])=>`<button class="${filtroEventos===k?'active':''}" data-event-filter="${k}">${n}</button>`).join('')}`, `${eventos.map(e=>SGCCVistaHTML.render("vistas/alumno/expediente#fragmento-5", [`${escHtml(e.title)}`, `${escHtml(e.description)}`, `${escHtml(e.location)}`, `${escHtml(e.start)}`, `${escHtml(e.end||e.start)}`, `${escHtml(e.time||'')}`])).join('')||SGCCVistaHTML.render("vistas/alumno/expediente#renderEventos-2", [])}`]);
 document.querySelectorAll('[data-event-filter]').forEach(b=>b.onclick=()=>{if(window.SGCCPaginas?.abrir('alumno','eventos',b.dataset.eventFilter))return;filtroEventos=b.dataset.eventFilter;renderEventos();});
}
