/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de alumno: expediente. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/alumno/pestanas/plantillas/expediente.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderHistorial, renderConstancias, mostrarConstancia, renderEventos
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   page-body, [data-constancia], certificado-contenido, imprimir-constancia
 *   [data-event-filter]
 */



/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/alumno/js/expediente.js
 * Vista(s): alumno
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, InscripcionController.java, NotificacionController.java, OfertaGestionController.java, PortalAlumnoController.java, RecuperacionController.java
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE expediente.js
 * Archivo: src/main/resources/static/vistas/alumno/js/expediente.js
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * Controller: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgae/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgae/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/alumno/css/estilos-locales.css
 * CSS: /vistas/alumno/css/portal.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - expediente.js | Vista alumnos.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE V19 — Historial, constancias y eventos del estudiante.
 * Depende de estudiante.js para el estado de la cuenta y de la función de escape HTML.
 * No crea créditos ni permite imprimir folios sin autorización institucional.
 */


/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderHistorial()
 * ARCHIVO REAL: src/main/resources/static/vistas/alumno/js/expediente.js
 * MENÚ: alumno -> «Mi historial» (clave historial). historial académico.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de historial. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderHistorial(){
 const rows=expediente?.historial||[];
 document.getElementById('page-body').innerHTML=SGAEVistaHTML.render("vistas/alumno/expediente#renderHistorial-1", [`${rows.map(r=>SGAEVistaHTML.render("vistas/alumno/expediente#fragmento-1", [`${escHtml(r.actividad)}`, `${escHtml(r.grupo)}`, `${escHtml(r.periodo)}`, `${escHtml(r.horario)}`, `${Number(r.asistenciaEnRevision)===1?'En revisión':r.asistencia==null?'Pendiente':`${Math.round(Number(r.asistencia))}%`}`, `${Number(r.calificacionEnRevision)===1?'En revisión':r.calificacion==null?'Pendiente':escHtml(r.calificacion)}`, `${escHtml(r.estado)}`])).join('')||SGAEVistaHTML.render("vistas/alumno/expediente#renderHistorial-2", [])}`]);
}

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderConstancias()
 * ARCHIVO REAL: src/main/resources/static/vistas/alumno/js/expediente.js
 * MENÚ: alumno -> «Mi constancia» (clave constancias). vista de constancia y mostrarConstancia().
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de constancias. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderConstancias(){
 const cs=expediente?.constancias||[];
 document.getElementById('page-body').innerHTML=SGAEVistaHTML.render("vistas/alumno/expediente#renderConstancias-1", [`${cs.map(c=>SGAEVistaHTML.render("vistas/alumno/expediente#fragmento-2", [`${escHtml(c.actividad)}`, `${escHtml(c.folio)}`, `${escHtml(c.estado)}`, `${escHtml(c.fecha)}`, `${c.imprimible===true||c.imprimible===1?SGAEVistaHTML.render("vistas/alumno/expediente#fragmento-3", [`${Number(c.id)}`]):SGAEVistaHTML.render("vistas/alumno/expediente#fragmento-4", [])}`])).join('')||SGAEVistaHTML.render("vistas/alumno/expediente#renderConstancias-2", [])}`]);
 document.querySelectorAll('[data-constancia]').forEach(b=>b.onclick=()=>mostrarConstancia(Number(b.dataset.constancia)));
}

/* SGAE V20.24 | PUNTO EXACTO PARA EDITAR: SUBVISTA detalle/descarga de constancia: contenido visible aquí, no en alumno/index.html. */
// GUÍA: Prepara la presentación de constancia. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: id.
function mostrarConstancia(id){
 if(window.SGAEPaginas?.abrir('alumno','constancias','consultar',{id:String(id)}))return;
 const c=expediente?.constancias?.find(c=>Number(c.id)===id);
 if(!c||!(c.imprimible===true||c.imprimible===1))return showNotice('error','La constancia requiere autorización institucional.');
 const p=expediente?.perfil||{};
 const area=document.getElementById('certificado-contenido');
 area.innerHTML=SGAEVistaHTML.render("vistas/alumno/expediente#mostrarConstancia-1", [`${escHtml(p.nombre||'')}`, `${escHtml(p.matricula||'')}`, `${escHtml(c.actividad)}`, `${escHtml(c.creditos)}`, `${escHtml(c.folio)}`, `${escHtml(c.fecha)}`]);
 document.getElementById('imprimir-constancia').onclick=()=>window.print();
 area.scrollIntoView({block:'nearest',behavior:'smooth'});
}

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderEventos()
 * ARCHIVO REAL: src/main/resources/static/vistas/alumno/js/expediente.js
 * MENÚ: alumno -> «Eventos» (clave eventos). eventos públicos y filtros.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de eventos. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderEventos(){
 const p=window.SGAEPaginas?.sub('alumno');if(p?.action==='eventos')filtroEventos=p.id;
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
 document.getElementById('page-body').innerHTML=SGAEVistaHTML.render("vistas/alumno/expediente#renderEventos-1", [`${[['futuros','Futuros'],['presentes','Presentes'],['pasados','Pasados']].map(([k,n])=>SGAEVistaHTML.render("vistas/alumno/expediente#html-local-1", [`${filtroEventos===k?'active':''}`, `${k}`, `${n}`])).join('')}`, `${eventos.map(e=>SGAEVistaHTML.render("vistas/alumno/expediente#fragmento-5", [`${escHtml(e.title)}`, `${escHtml(e.description)}`, `${escHtml(e.location)}`, `${escHtml(e.start)}`, `${escHtml(e.end||e.start)}`, `${escHtml(e.time||'')}`])).join('')||SGAEVistaHTML.render("vistas/alumno/expediente#renderEventos-2", [])}`]);
 document.querySelectorAll('[data-event-filter]').forEach(b=>b.onclick=()=>{if(window.SGAEPaginas?.abrir('alumno','eventos',b.dataset.eventFilter))return;filtroEventos=b.dataset.eventFilter;renderEventos();});
}
