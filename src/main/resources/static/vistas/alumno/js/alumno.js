/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/alumno/js/alumno.js
 * PARA QUÉ SIRVE: Acciones de alumno: alumno. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L95–104 | Función api | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: path, opts | llamadas: fetch, r.json().catch, r.json | controles/rutas:
 * L111–114 | Función logout | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: fetch('/api/auth/logout', {method: 'POST', credentials: 'same-origin'}).catch, fetch, window.location.replace | controles/rutas: /api/auth/logout
 * L112 | Ruta /api/auth/logout | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AuthController.java:45 (Ruta Java Post)
 * L121–138 | Función init | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: fetch, iniciarConsultaMatriculaLocal, window.location.replace, r.json, document.getElementById, window.SGAEPaginas?.inicio, showSection, cargarDatos, window.SGAEMiCuenta?.avisar | controles/rutas: /api/auth/me, identity | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:125 (HTML); src/main/resources/static/vistas/alumno/avisos.html:125 (Control); src/main/resources/static/vistas/alumno/constancias.html:125 (Control)
 * L123 | Ruta /api/auth/me | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AuthController.java:59 (Ruta Java Get)
 * L131 | Control identity | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:125 (HTML); src/main/resources/static/vistas/alumno/avisos.html:125 (Control); src/main/resources/static/vistas/alumno/constancias.html:125 (Control)
 * L143–182 | Función iniciarConsultaMatriculaLocal | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: fetch, r.json, Number.isFinite, Date.now, document.getElementById, document.querySelectorAll('#alumno-nav [data-section]').forEach, document.querySelectorAll, ['oferta','eventos','inscripciones','avisos'].includes, Promise.allSettled, api, Array.isArray, window.SGAEPaginas?.inicio | controles/rutas: /api/acceso-matricula/perfil, identity, #alumno-nav [data-section], /oferta-publica, /periodo-actual, /eventos-publicos, /acceso-matricula/inscripciones, /acceso-matricula/avisos, avisos-count, periodo-label, page-body, pagehide | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:125 (HTML); src/main/resources/static/vistas/alumno/avisos.html:125 (Control); src/main/resources/static/vistas/alumno/avisos.html:132 (Control)
 * L144 | Ruta /api/acceso-matricula/perfil | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AccesoMatriculaLocalController.java:163 (Ruta Java Get)
 * L155 | Control identity | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:125 (HTML); src/main/resources/static/vistas/alumno/avisos.html:125 (Control); src/main/resources/static/vistas/alumno/constancias.html:125 (Control)
 * L156 | Control #alumno-nav [data-section] | Localiza este elemento en el documento HTML.
 * L161 | Control avisos-count | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/js/navegacion/menu.js:156 (Uso en JS); src/main/resources/static/vistas/alumno/js/secciones/02-render-oferta.js:195 (Control); src/main/resources/static/vistas/alumno/js/secciones/02-render-oferta.js:195 (Uso en JS)
 * L167 | Control periodo-label | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:132 (HTML); src/main/resources/static/vistas/alumno/avisos.html:132 (Control); src/main/resources/static/vistas/alumno/constancias.html:132 (Control)
 * L173 | Función verificar | Comprueba condiciones; no quite una condición sin revisar los casos rechazados. | Entradas: | llamadas: fetch, terminar | controles/rutas: /api/acceso-matricula/perfil
 * L173 | Ruta /api/acceso-matricula/perfil | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AccesoMatriculaLocalController.java:163 (Ruta Java Get)
 * L176 | Control identity | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:125 (HTML); src/main/resources/static/vistas/alumno/avisos.html:125 (Control); src/main/resources/static/vistas/alumno/constancias.html:125 (Control)
 * L176 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/js/creditos.js:22 (Control); src/main/resources/static/vistas/alumno/js/creditos.js:22 (Uso en JS); src/main/resources/static/vistas/alumno/js/expediente.js:69 (Control)
 * L176 | Función terminar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: document.getElementById, logout | controles/rutas: page-body, identity | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:125 (HTML); src/main/resources/static/vistas/alumno/avisos.html:125 (Control); src/main/resources/static/vistas/alumno/constancias.html:125 (Control)
 * L191–221 | Función cargarDatos | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: Promise.all, api, Array.isArray, Promise.allSettled, errores.push, avisosAlumno.filter, document.getElementById, showNotice, errores.join | controles/rutas: /acceso-matricula/perfil, /acceso-matricula/inscripciones, /oferta-publica, /mis-inscripciones, /periodo-actual, /alumnos/notificaciones, /alumno/expediente, /eventos-publicos, /altas/estado, avisos-count, periodo-label | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:132 (HTML); src/main/resources/static/vistas/alumno/avisos.html:132 (Control); src/main/resources/static/vistas/alumno/constancias.html:132 (Control)
 * L217 | Control avisos-count | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/js/navegacion/menu.js:156 (Uso en JS); src/main/resources/static/vistas/alumno/js/secciones/02-render-oferta.js:195 (Control); src/main/resources/static/vistas/alumno/js/secciones/02-render-oferta.js:195 (Uso en JS)
 * L219 | Control periodo-label | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:132 (HTML); src/main/resources/static/vistas/alumno/avisos.html:132 (Control); src/main/resources/static/vistas/alumno/constancias.html:132 (Control)
 * L238–249 | Función renderSection | Prepara o actualiza lo que se muestra en pantalla. | Entradas: sec | llamadas: ['oferta','eventos','inscripciones','avisos'].includes, renderOferta, renderAvisos, renderHistorial, renderCreditos, renderConstancias, nav?.sub, nav.id, mostrarConstancia, renderEventos, renderMisDatos, window.SGAEMiCuenta?.render | controles/rutas: page-body | Buscar también: src/main/resources/static/vistas/alumno/js/creditos.js:22 (Control); src/main/resources/static/vistas/alumno/js/creditos.js:22 (Uso en JS); src/main/resources/static/vistas/alumno/js/expediente.js:69 (Control)
 * L247 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/js/creditos.js:22 (Control); src/main/resources/static/vistas/alumno/js/creditos.js:22 (Uso en JS); src/main/resources/static/vistas/alumno/js/expediente.js:69 (Control)
 * L255–260 | Función tieneInscripcionActiva | Comprueba una condición que otras funciones utilizan. | Entradas: | llamadas: inscripciones.some, (i.estado || '').toLowerCase, esDelPeriodoActual, ['cancelada','rechazada','baja'].includes | controles/rutas:
 * L265–267 | Función esDelPeriodoActual | Comprueba una condición que otras funciones utilizan. | Entradas: i | llamadas: Number | controles/rutas:
 * L272–278 | Función yaInscritoEnGrupo | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: idGrupo | llamadas: inscripciones.some, (i.estado || '').toLowerCase, esDelPeriodoActual, Number, ['cancelada','rechazada','baja'].includes | controles/rutas:
 */




'use strict';
/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/alumno/js/alumno.js
 * Vista(s): alumno
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, InscripcionController.java, NotificacionController.java, OfertaGestionController.java, PortalAlumnoController.java, RecuperacionController.java
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE alumno.js
 * Archivo: src/main/resources/static/vistas/alumno/js/alumno.js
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
 * SGAE - alumno.js | Vista alumnos.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE V8 | alumno.js
 * Vista(s): alumno.html
 * Relacionado con: InscripcionController / InscripcionService
 * Recorrido y líneas de inicio-fin: comentarios junto al código relacionado
 */
/* Portal del Estudiante — alumno.js v3 */

let me = null;
// V20.30.12: consulta no autenticada, aislada del portal con cuenta.
let consultaMatriculaLocal=false;
let inscripciones = [];
let actividades = [];
let periodo = null;
let ventanaInscripcion=null,datosInscripcionListos=false;
let vistaActual = 'oferta';
let bajaId = null;
let avisosAlumno=[];
let expediente=null;
let eventosPublicos=[];
let filtroBusqueda='';
let filtroCategoria='Todas';
let filtroEventos='futuros';

// ── API ──────────────────────────────────────────────────────────────────────


// GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: path, opts = {}.
async function api(path, opts = {}) {
    const r = await fetch('/api' + path, {
        ...opts,
        credentials: 'same-origin',
        headers: {'Content-Type': 'application/json', ...(opts.headers || {})}
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.mensaje || `Error ${r.status}`);
    return d;
}

// ── Init ─────────────────────────────────────────────────────────────────────


// GUÍA: Auxiliar de logout: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
async function logout() {
    await fetch('/api/auth/logout', {method: 'POST', credentials: 'same-origin'}).catch(() => {});
    window.location.replace('/');
}

window.logout = logout;


// GUÍA: Prepara el módulo al comenzar: revisar el orden de carga y las dependencias que se inicializan aquí.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
async function init() {
    try {
        const r = await fetch('/api/auth/me', {credentials: 'same-origin'});
        if (r.status===401) { if(await iniciarConsultaMatriculaLocal())return; window.location.replace('/'); return; }
        if (!r.ok) { window.location.replace('/'); return; }
        me = await r.json();
        if (me.role !== 'alumno') { window.location.replace('/'); return; }
    } catch (e) { window.location.replace('/'); return; }

    document.body.style.visibility = 'visible';
    document.getElementById('identity').textContent = `${me.nc || me.username} · Estudiante`;

    const pagina=window.SGAEPaginas?.inicio('alumno',me.requiereCambioContrasena?'cuenta':null);if(window.SGAEPaginas&&!pagina)return;
    if(me.requiereCambioContrasena){showSection('cuenta');return;}
    await cargarDatos();
    showSection(pagina||vistaActual);
    window.SGAEMiCuenta?.avisar(me,()=>showSection('cuenta'));
}

// Acceso provisional: el backend entrega únicamente el perfil básico de la sesión local.
// GUÍA: Auxiliar de iniciar consulta matricula local: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
async function iniciarConsultaMatriculaLocal(){
    const r=await fetch('/api/acceso-matricula/perfil',{credentials:'same-origin',cache:'no-store'});
    if(!r.ok)return false;
    const d=await r.json();
    if(!d.perfil||!Number.isFinite(d.segundosRestantes)||d.segundosRestantes<1)return false;
    consultaMatriculaLocal=true;
    const caduca=Date.now()+d.segundosRestantes*1000;
    me={nc:d.perfil.matricula,username:d.perfil.matricula};
    expediente={perfil:d.perfil};
    datosInscripcionListos=false;
    ventanaInscripcion={abierta:true};
    document.body.style.visibility='visible';
    document.getElementById('identity').textContent=`${me.nc} · Nuevo ingreso`;
    document.querySelectorAll('#alumno-nav [data-section]').forEach(el=>{
        if(!['oferta','eventos','inscripciones','avisos'].includes(el.dataset.section))el.style.display='none';
    });
    // UI5: solamente avisos de horario del propio grupo por la ruta provisional; no consultar expedientes privados.
    const [oferta,per,ev,ins,avisos]=await Promise.allSettled([api('/oferta-publica'),api('/periodo-actual'),api('/eventos-publicos'),api('/acceso-matricula/inscripciones'),api('/acceso-matricula/avisos')]);
    avisosAlumno=avisos.status==='fulfilled'&&Array.isArray(avisos.value)?avisos.value:[];const contadorLocal=document.getElementById('avisos-count');if(contadorLocal)contadorLocal.textContent=avisosAlumno.length?'('+avisosAlumno.length+')':'';
    inscripciones=ins.status==='fulfilled'&&Array.isArray(ins.value)?ins.value:[];
    datosInscripcionListos=ins.status==='fulfilled'&&Array.isArray(ins.value)&&per.status==='fulfilled'&&!!per.value?.id;
    actividades=oferta.status==='fulfilled'&&Array.isArray(oferta.value)?oferta.value:[];
    periodo=per.status==='fulfilled'?per.value:null;
    eventosPublicos=ev.status==='fulfilled'&&Array.isArray(ev.value)?ev.value:[];
    document.getElementById('periodo-label').textContent=periodo?.nombre?`Periodo: ${periodo.nombre}`:'Sin periodo activo';
    const pagina=window.SGAEPaginas?.inicio('alumno',null,['oferta','eventos','inscripciones','avisos']);if(window.SGAEPaginas&&!pagina)return true;
    showSection(pagina||'oferta');
    showNotice('','Bienvenido, Orgullo Mapache. Selecciona tu actividad y verifica que no interfiera con tu horario académico.');
    // GUÍA: Auxiliar de verificar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
    const verificar=async()=>{try{const r=await fetch('/api/acceso-matricula/perfil',{credentials:'same-origin',cache:'no-store'});if(!r.ok)terminar();}catch{terminar();}};
    // GUÍA: Auxiliar de terminar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: page-body, identity.
    const terminar=()=>{expediente=null;me=null;document.getElementById('page-body').textContent='Consulta terminada.';document.getElementById('identity').textContent='Consulta terminada';logout();};
    setTimeout(terminar,Math.max(0,caduca-Date.now()));
    const vigilar=setInterval(verificar,15000);window.addEventListener('pagehide',()=>clearInterval(vigilar),{once:true});
    window.addEventListener('pageshow',e=>{if(e.persisted)window.location.reload();});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()>=caduca)terminar();});
    return true;
}

/* SGAE V20.22 | LOCALIZADOR DE FUNCIÓN cargarDatos()
 * EDITAR AQUÍ: vistas/alumno/js/alumno.js :: cargarDatos.
 * DETALLES del cuerpo: IDs/selectores consultados: avisos-count, periodo-label.
 * SI LA CAMBIAS: mantener nombres de IDs, firmas y controles; comprobar vista consumidora.
 */
// GUÍA: Solicita o prepara los datos de la vista y actualiza el estado que consumen los renderizadores.
// Es async: puede esperar operaciones mediante await. Busca elementos: avisos-count, periodo-label.
async function cargarDatos() {
    if(consultaMatriculaLocal){
        const [perfil,ins,oferta]=await Promise.all([api('/acceso-matricula/perfil'),api('/acceso-matricula/inscripciones'),api('/oferta-publica')]);
        expediente={perfil:perfil.perfil};inscripciones=Array.isArray(ins)?ins:[];actividades=Array.isArray(oferta)?oferta:[];datosInscripcionListos=true;return;
    }
    // Un fallo al consultar inscripciones no debe ocultar el catálogo público.
    const [acts, inscs, per, avisos, exp, ev, ventana] = await Promise.allSettled([
        api('/oferta-publica'), api('/mis-inscripciones'),
        api('/periodo-actual'), api('/alumnos/notificaciones'),
        api('/alumno/expediente'), api('/eventos-publicos'), api('/altas/estado')
    ]);
    const errores=[];
    ventanaInscripcion=ventana.status==='fulfilled'?ventana.value:null;
    datosInscripcionListos=inscs.status==='fulfilled'&&Array.isArray(inscs.value)&&per.status==='fulfilled'&&!!per.value?.id&&exp.status==='fulfilled'&&!!exp.value?.avanceCreditos&&!exp.value.avanceCreditos.revisionRequerida&&ventana.status==='fulfilled';
    if(ventana.status!=='fulfilled')errores.push('Periodo de inscripciones: '+ventana.reason.message);
    if(acts.status==='fulfilled')actividades=Array.isArray(acts.value)?acts.value:[];
    else {actividades=[];errores.push('Oferta: '+acts.reason.message);}
    if(inscs.status==='fulfilled')inscripciones=Array.isArray(inscs.value)?inscs.value:[];
    else {inscripciones=[];errores.push('Inscripciones: '+inscs.reason.message);}
    if(per.status==='fulfilled')periodo=per.value;
    else {periodo=null;errores.push('Periodo: '+per.reason.message);}
    if(avisos.status==='fulfilled')avisosAlumno=Array.isArray(avisos.value)?avisos.value:[];
    else {avisosAlumno=[];errores.push('Avisos: '+avisos.reason.message);}
    if(exp.status==='fulfilled')expediente=exp.value;else{expediente=null;errores.push('Expediente: '+exp.reason.message);}
    if(ev.status==='fulfilled')eventosPublicos=Array.isArray(ev.value)?ev.value:[];else{eventosPublicos=[];errores.push('Eventos: '+ev.reason.message);}
    const pendientes=avisosAlumno.filter(x=>!(x.leida===1||x.leida===true)).length;
    const contador=document.getElementById('avisos-count');
    if(contador)contador.textContent=pendientes?'('+pendientes+')':'';
    document.getElementById('periodo-label').textContent=periodo&&periodo.nombre?`Periodo: ${periodo.nombre}`:'Sin periodo activo';
    if(errores.length)showNotice('error','Consulta parcial: '+errores.join(' | '));
}

// ── Navegación ───────────────────────────────────────────────────────────────

window.showSection = function(sec) {
    if(consultaMatriculaLocal&&!(['oferta','eventos','inscripciones','avisos'].includes(sec)))return;
    if(window.SGAEPaginas?.cambio('alumno',sec))return;
    vistaActual = sec;
    window.SGAEAlumnoMenu.seleccionar(sec); // Menu: /vistas/alumno/js/navegacion/menu.js
    renderSection(sec);
};


/* UI13.20 | ESTUDIANTE: esta función selecciona la pantalla que se dibuja dentro de #page-body. Oferta, expediente, créditos, avisos y datos tienen módulos propios; consultar las fichas del alumno. Cambiar la etiqueta del menú no modifica reglas de inscripción. */
// GUÍA: Prepara la presentación de section. Los cambios visuales deben respetar identificadores y datos recibidos.
// Busca elementos: page-body.
// Entradas: sec.
function renderSection(sec) {
    if(consultaMatriculaLocal&&!(['oferta','eventos','inscripciones','avisos'].includes(sec)))return;
    if (sec === 'oferta') renderOferta();
    else if(sec==='avisos')renderAvisos();
    else if(sec==='historial')renderHistorial();
    else if(sec==='creditos')renderCreditos();
    else if(sec==='constancias'){renderConstancias();const nav=window.SGAEPaginas;if(nav?.sub('alumno')?.action==='constancia'&&nav.id())mostrarConstancia(nav.id());}
    else if(sec==='eventos')renderEventos();
    else if(sec==='mis-datos')renderMisDatos();
    else if(sec==='cuenta')window.SGAEMiCuenta?.render(document.getElementById('page-body'),me);
    else renderInscripciones();
}

// ── Oferta de actividades ────────────────────────────────────────────────────


// GUÍA: Comprobación de tiene inscripcion activa. Revisar qué condición permite o impide continuar antes de modificarla.
function tieneInscripcionActiva() {
    return inscripciones.some(i => {
        const e = (i.estado || '').toLowerCase();
        return esDelPeriodoActual(i) && !['cancelada','rechazada','baja'].includes(e);
    });
}


// GUÍA: Comprobación de es del periodo actual. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: i.
function esDelPeriodoActual(i) {
    return periodo && periodo.id != null && Number(i.periodoId) === Number(periodo.id);
}


// GUÍA: Auxiliar de ya inscrito en grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: idGrupo.
function yaInscritoEnGrupo(idGrupo) {
    return inscripciones.some(i => {
        const estado = (i.estado || '').toLowerCase();
        return esDelPeriodoActual(i) && Number(i.idGrupo) === Number(idGrupo) &&
               !['cancelada','rechazada','baja'].includes(estado);
    });
}