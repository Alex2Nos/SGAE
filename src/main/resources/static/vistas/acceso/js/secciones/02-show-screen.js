/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/acceso/js/secciones/02-show-screen.js
 * PARA QUÉ SIRVE: Acciones de acceso: 02 show screen. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L56–58 | Función todayISO | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: toISODate | controles/rutas:
 * L68–71 | Función parseISODate | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: iso | llamadas: iso.split('-').map, iso.split | controles/rutas:
 * L77–81 | Función formatDate | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: iso | llamadas: String(iso).match, String | controles/rutas:
 * L85 | Función formatLongDate | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: iso | llamadas: formatDate | controles/rutas:
 * L94–96 | Función daysBetween | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: fromIso, toIso | llamadas: Math.round, parseISODate | controles/rutas:
 * L110–116 | Función generateNextId | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: list, prefix, width | llamadas: list.reduce, parseInt, String(item.id).replace, String, isNaN, Math.max, String(max + 1).padStart | controles/rutas:
 * L126–135 | Función downloadBlob | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: blob, filename | llamadas: URL.createObjectURL, document.createElement, document.body.appendChild, link.click, link.remove, setTimeout, URL.revokeObjectURL | controles/rutas:
 * L150–171 | Función downloadExcel | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: filename, headers, rows, title | llamadas: notify, sheetRows.push, formatPeriod, formatDate, todayISO, styles.push, rows.forEach, headers.map, Math.min, Math.max, [h, ...rows.map(r => r[c])].map, rows.map | controles/rutas:
 * L186–194 | Función notify | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: message | llamadas: document.getElementById, /^(❌|⛔|⚠)/u.test, message.replace, toast.classList.toggle, toast.classList.remove, clearTimeout, setTimeout, toast.classList.add | controles/rutas: toast | Buscar también: src/main/resources/static/vistas/acceso/index.html:2629 (Control); src/main/resources/static/vistas/acceso/index.html:2629 (HTML); src/main/resources/static/vistas/acceso/js/secciones/04-render-topbar.js:61 (Control)
 * L187 | Control toast | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2629 (Control); src/main/resources/static/vistas/acceso/index.html:2629 (HTML); src/main/resources/static/vistas/acceso/js/secciones/04-render-topbar.js:61 (Control)
 * L203–205 | Función formatDateTime | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: isoDateTime | llamadas: formatDate | controles/rutas:
 * L228 | Control .modal-overlay:not(.hidden) | Localiza este elemento en el documento HTML.
 * L236–238 | Función getCurrentStudentNc | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: | controles/rutas:
 * L243–245 | Función getCurrentTeacherName | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: | controles/rutas:
 * L254–260 | Función showScreen | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: name | llamadas: ['login', 'register', 'app'].forEach, document.getElementById(`screen-${screen}`).classList.toggle, document.getElementById, resetRegisterForm, window.scrollTo | controles/rutas: hidden, screen-${screen} | Buscar también: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/13-handle-user-form-submit.html:76 (HTML); src/main/resources/static/vistas/acceso/index.html:740 (HTML); src/main/resources/static/vistas/acceso/index.html:752 (HTML)
 * L267–271 | Función showLoginAlert | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: message | llamadas: document.getElementById, box.classList.remove | controles/rutas: login-alert | Buscar también: src/main/resources/static/vistas/acceso/index.html:740 (HTML); src/main/resources/static/vistas/acceso/index.html:740 (Control); src/main/resources/static/vistas/acceso/js/autoregistro.js:52 (Uso en JS)
 * L268 | Control login-alert | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:740 (HTML); src/main/resources/static/vistas/acceso/index.html:740 (Control); src/main/resources/static/vistas/acceso/js/autoregistro.js:52 (Uso en JS)
 * L283–315 | Función handleLogin | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: event | llamadas: event.preventDefault, document.getElementById('login-alert').classList.add, document.getElementById, document.getElementById('login-user').value.trim, showLoginAlert, fetch, JSON.stringify, res.json, String, new Date().toISOString, window.location.assign, startSession | controles/rutas: hidden, login-alert, login-user, login-password, /api/auth/login | Buscar también: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/13-handle-user-form-submit.html:76 (HTML); src/main/resources/static/vistas/acceso/index.html:720 (Campo); src/main/resources/static/vistas/acceso/index.html:720 (HTML)
 * L285 | Control login-alert | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:740 (HTML); src/main/resources/static/vistas/acceso/index.html:740 (Control); src/main/resources/static/vistas/acceso/js/autoregistro.js:52 (Uso en JS)
 * L286 | Control login-user | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:720 (HTML); src/main/resources/static/vistas/acceso/index.html:720 (Campo); src/main/resources/static/vistas/acceso/js/acceso-matricula-local.js:53 (Control)
 * L287 | Control login-password | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:728 (HTML); src/main/resources/static/vistas/acceso/index.html:728 (Campo); src/main/resources/static/vistas/acceso/js/acceso-matricula-local.js:80 (Control)
 * L290 | Ruta /api/auth/login | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AuthController.java:88 (Ruta Java Post)
 * L326–331 | Función peticionSQL | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: url, options | llamadas: fetch, res.json().catch, res.json | controles/rutas:
 * L336–340 | Función cargarAlumnosSQL | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: peticionSQL, rows.map | controles/rutas: /api/estudiantes
 * L337 | Ruta /api/estudiantes | Solicitud al servidor; mantenga los nombres y datos acordados.
 * L344–346 | Función cargarActividadesSQL | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: peticionSQL | controles/rutas: /api/actividades
 * L345 | Ruta /api/actividades | Solicitud al servidor; mantenga los nombres y datos acordados.
 * L352–375 | Función normalizarInscripcionSQL | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: row | llamadas: activitiesState.find, Number, String(row.motivoBaja).replace, String, String(row.id).padStart | controles/rutas:
 * L381–384 | Función cargarInscripcionesSQL | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: peticionSQL, rows.map | controles/rutas: /api/mis-inscripciones
 * L382 | Ruta /api/mis-inscripciones | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/inscripciones/InscripcionController.java:62 (Ruta Java Get); src/main/java/sgae/modulos/inscripciones/InscripcionController.java:76 (Ruta Java Post)
 * L390–398 | Función cargarPeriodoActualSQL | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: peticionSQL, Number | controles/rutas: /api/periodo-actual
 * L392 | Ruta /api/periodo-actual | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/inscripciones/InscripcionController.java:48 (Ruta Java Get)
 * L402–408 | Función cargarCatalogosSQL | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: Promise.all, peticionSQL, fillCatalogoSelects, renderCatalogosSQL | controles/rutas: /api/catalogos/periodos, /api/catalogos/turnos
 * L404 | Ruta /api/catalogos/periodos | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/catalogos/CatalogoController.java:75 (Ruta Java Get); src/main/java/sgae/modulos/catalogos/CatalogoController.java:89 (Ruta Java Post)
 * L404 | Ruta /api/catalogos/turnos | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/catalogos/CatalogoController.java:128 (Ruta Java Get); src/main/java/sgae/modulos/catalogos/CatalogoController.java:142 (Ruta Java Post)
 */




'use strict';


/** @returns {string} Fecha de hoy en formato 'AAAA-MM-DD'. */

// GUÍA: Auxiliar de today iso: revisar la transformación de entradas y el resultado utilizado por el módulo.
function todayISO() {
    return toISODate(new Date());
}

/**
 * Convierte 'AAAA-MM-DD' a Date local (a medianoche).
 * @param {string} iso
 * @returns {Date}
 */

// GUÍA: Auxiliar de parse iso fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: iso.
function parseISODate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
}

/** Fecha visible AAAA-MM-DD; se conserva el valor completo en los datos. */

// GUÍA: Auxiliar de formatear fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: iso.
function formatDate(iso) {
    if (!iso) return '—';
    const match = String(iso).match(/^(\d{4}-\d{2}-\d{2})/);
    return match ? match[1] : '—';
}

/** Fecha larga uniforme, sin mes textual. */

function formatLongDate(iso) { return formatDate(iso); }

/**
 * Días completos entre dos fechas ISO (positivo si toIso es posterior).
 * @returns {number}
 */

// GUÍA: Auxiliar de days between: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: fromIso, toIso.
function daysBetween(fromIso, toIso) {
    return Math.round((parseISODate(toIso) - parseISODate(fromIso)) / 86400000);
}

/**
 * Genera el siguiente ID consecutivo tomando el número más alto existente.
 * Evita IDs duplicados cuando se eliminan registros (el método anterior
 * usaba length + 1 y podía repetir IDs).
 * @param {Array<{id:string}>} list
 * @param {string} prefix - Ej. 'ACT', 'MAT-'
 * @param {number} width - Dígitos con ceros a la izquierda
 * @returns {string}
 */

// GUÍA: Auxiliar de generate next identificador: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: list, prefix, width.
function generateNextId(list, prefix, width) {
    const max = list.reduce((acc, item) => {
        const n = parseInt(String(item.id).replace(/\D/g, ''), 10);
        return isNaN(n) ? acc : Math.max(acc, n);
    }, 0);
    return `${prefix}${String(max + 1).padStart(width, '0')}`;
}

/**
 * Descarga un archivo (Blob) con el nombre indicado.
 * @param {Blob} blob
 * @param {string} filename
 */

// GUÍA: Auxiliar de descargar blob: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: blob, filename.
function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Descarga una tabla simple como Excel (.xlsx) con encabezado institucional
 * (ver js/excel.js). Maneja las excepciones de UC-10/UC-12: sin datos o
 * error al generar.
 * @param {string} filename - ej. 'padron.xlsx'
 * @param {string[]} headers
 * @param {Array<Array<*>>} rows
 * @param {string} [title] - Título que aparece arriba de la tabla
 * @returns {boolean} true si el archivo se generó
 */

// GUÍA: Auxiliar de descargar excel: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: filename, headers, rows, title.
function downloadExcel(filename, headers, rows, title) {
    if (!rows.length) {
        notify('⚠️ No hay datos para exportar.');
        return false;
    }
    try {
        const sheetRows = [], styles = [];
        if (title) {
            sheetRows.push([title], [`${MAP_CONFIG.institution} · Periodo ${formatPeriod(SYSTEM_CONFIG.currentPeriod)} · ${formatDate(todayISO())}`], []);
            styles.push('title', 'subtitle', undefined);
        }
        sheetRows.push(headers); styles.push('header');
        rows.forEach(r => { sheetRows.push(r); styles.push(undefined); });
        // Ancho de cada columna según el texto más largo (entre 10 y 50 caracteres)
        const widths = headers.map((h, c) => Math.min(50, Math.max(10, ...[h, ...rows.map(r => r[c])].map(v => String(v ?? '').length + 2))));
        downloadBlob(createXLSX([{ name: title || 'Datos', rows: sheetRows, styles, widths }]), filename.replace(/\.csv$/i, '.xlsx'));
        return true;
    } catch (error) {
        notify(`❌ Ocurrió un error al generar el archivo: ${error.message}`);
        return false;
    }
}

/** Temporizador del aviso en pantalla. */
let toastTimer = null;

/**
 * Muestra un aviso breve en la esquina inferior (reemplaza a notify()).
 * Si el mensaje empieza con ❌, ⛔ o ⚠️ se muestra como error y dura más.
 * El emoji inicial se quita para mantener un diseño limpio.
 * @param {string} message
 */

// GUÍA: Presenta un mensaje al usuario; no confirma por sí mismo que una operación haya sido guardada.
// Busca elementos: toast.
// Entradas: message.
function notify(message) {
    const toast = document.getElementById('toast');
    const isError = /^(❌|⛔|⚠)/u.test(message);
    toast.textContent = message.replace(/^\p{Extended_Pictographic}️?\s*/u, '');
    toast.classList.toggle('toast-error', isError);
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), isError ? 6000 : 3500);
}

/**
 * Fecha y hora legibles, ej. '05/Oct/2026 14:32'.
 * @param {string|null} isoDateTime
 */

// GUÍA: Auxiliar de formatear fecha hora: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: isoDateTime.
function formatDateTime(isoDateTime) {
    return isoDateTime ? formatDate(isoDateTime) : 'Nunca';
}

/* ==========================================================================
   5. SESIÓN Y NAVEGACIÓN
   ========================================================================== */

/** Usuario con sesión iniciada (null = invitado o sin sesión). */
let currentUser = null;
/** Página abierta actualmente. */
let currentPage = null;
/** Control de intentos fallidos de inicio de sesión. */
let loginFailedAttempts = 0;
let loginLockedUntil = 0;

SGAEVistaHTML.alListo(() => {
    cargarOpcionesPublicas();
    // Contacto y redes en el inicio de sesión, el registro y todas las secciones
    ['login-footer', 'register-footer', 'app-footer'].forEach(renderContactLinks);
    if(window.SGAEPaginas?.actual('acceso'))void loginAsGuest();else showScreen('login');

    // La tecla Escape cierra cualquier ventana emergente abierta
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => m.classList.add('hidden'));
        }
    });
});

/** @returns {string|null} Matrícula del estudiante con sesión iniciada. */

// GUÍA: Consulta o preparación de obtener actual estudiante nc. Revisar los criterios de selección y el resultado que usa la función llamadora.
function getCurrentStudentNc() {
    return currentUser && currentUser.role === 'alumno' ? currentUser.nc : null;
}

/** @returns {string|null} Nombre con el que el docente aparece en sus actividades. */

// GUÍA: Consulta o preparación de obtener actual docente nombre. Revisar los criterios de selección y el resultado que usa la función llamadora.
function getCurrentTeacherName() {
    return currentUser && currentUser.role === 'maestro' ? currentUser.teacherName : null;
}

/**
 * Muestra una de las tres pantallas: 'login', 'register' o 'app'.
 * @param {'login'|'register'|'app'} name
 */

// GUÍA: Auxiliar de mostrar pantalla: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: name.
function showScreen(name) {
    ['login', 'register', 'app'].forEach(screen => {
        document.getElementById(`screen-${screen}`).classList.toggle('hidden', screen !== name);
    });
    if (name === 'register') resetRegisterForm();
    window.scrollTo(0, 0);
}

/** Muestra un mensaje de error en la pantalla de inicio de sesión. */

// GUÍA: Auxiliar de mostrar login alert: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: login-alert.
// Entradas: message.
function showLoginAlert(message) {
    const box = document.getElementById('login-alert');
    box.textContent = message;
    box.classList.remove('hidden');
}

/**
 * Inicio de sesión.
 * Valida campos vacíos, bloquea temporalmente tras varios intentos fallidos,
 * rechaza cuentas canceladas y usa un mensaje genérico ("usuario o contraseña
 * incorrectos") para no revelar qué dato falló.
 */

// GUÍA: Auxiliar de procesar login: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: event.
async function handleLogin(event) {
    event.preventDefault();
    document.getElementById('login-alert').classList.add('hidden');
    const identifier = document.getElementById('login-user').value.trim();
    const password = document.getElementById('login-password').value;
    if (!identifier || !password) { showLoginAlert('Escribe usuario y contraseña.'); return; }
    try {
        const res = await fetch('/api/auth/login', {method:'POST', headers:{'Content-Type':'application/json'},
            credentials:'same-origin', body:JSON.stringify({usuario:identifier, contrasena:password})});
        const data = await res.json();
        if (!res.ok) { showLoginAlert(data.mensaje || 'Acceso denegado.'); return; }
        const user = {id:String(data.id), username:data.username, role:data.role,
            name:data.username, email:'', status:'Activo', createdAt:new Date().toISOString(), inventarioHabilitado:data.inventarioHabilitado===true};
        if (data.nc) user.nc = data.nc; // numero_control devuelto para estudiantes
        if (data.role === 'departamento') { window.location.assign('/jefe.html'); return; }
        if (data.role === 'alumno') { window.location.assign('/alumno.html'); return; }
        if (data.role === 'secretaria') { window.location.assign('/secretaria.html'); return; }
        if (data.role === 'maestro') { window.location.assign('/maestro.html'); return; }
        if (data.role === 'administrador') { window.location.assign('/admin.html'); return; }
        startSession(user);
        // Carga datos reales de SQL después del login
        if (data.role === 'alumno') {
            try {
                await cargarPeriodoActualSQL();
                await cargarActividadesSQL();
                await cargarInscripcionesSQL();
                renderAll();
            } catch(err) {
                notify('⚠️ No se pudieron cargar datos del servidor: ' + err.message);
            }
        }
    } catch(e) { showLoginAlert('Error de conexión: ' + e.message); }
}

/* API del Departamento: errores reales, sin confundir HTTP 404 con caída de Java. */
let editingStudentId = null;
let editingActivityId = null;
let periodosSQL = [];
let turnosSQL = [];

// GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: url, options = {}.
async function peticionSQL(url, options = {}) {
    const res = await fetch(url, {...options, credentials: 'same-origin'});
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.mensaje || `Error HTTP ${res.status} en ${url}`);
    return data;
}
const peticionAlumnos = peticionSQL;

// GUÍA: Consulta o preparación de cargar alumnos SQL. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/estudiantes.
async function cargarAlumnosSQL() {
    const rows = await peticionSQL('/api/estudiantes');
    studentsState = rows.map(a => ({...a, nc:a.nc, name:a.name,
        career:a.career || '', gender:a.gender || '', estado:a.estado}));
}

// GUÍA: Consulta o preparación de cargar actividades SQL. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/actividades.
async function cargarActividadesSQL() {
    activitiesState = await peticionSQL('/api/actividades');
}

/** Normaliza un registro de inscripción de SQL al formato in-memory. */

// GUÍA: Auxiliar de normalizar inscripcion SQL: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: row.
function normalizarInscripcionSQL(row) {
    const mapaEstado = { 'Cancelada': 'Baja', 'Rechazada': 'Rechazado' };
    const status = mapaEstado[row.estado] || row.estado || 'Pendiente';
    const act = activitiesState.find(a => Number(a.idSql) === Number(row.idGrupo));
    const motivoBaja = row.motivoBaja
        ? String(row.motivoBaja).replace(/^Baja:\s*/i, '') : null;
    return {
        idSql:        Number(row.id),
        id:           'ENR-' + String(row.id).padStart(3, '0'),
        nc:           String(row.matricula || ''),
        activityId:   act ? act.id : null,
        activityName: String(row.actividad || ''),
        group:        String(row.grupo || ''),
        schedule:     String(row.horario || ''),
        period:       String(row.periodo || ''),
        periodoId:    Number(row.periodoId) || null,
        groupType:    row.tipoGrupo === 'Selectivo' ? GROUP_TYPES.SELECTIVO : GROUP_TYPES.EXTRAESCOLAR,
        status,
        requestDate:  String(row.fechaInscripcion || ''),
        dropReason:   motivoBaja,
        history:      [],
        receipt:      null
    };
}

/** Carga las inscripciones del estudiante desde SQL Server. */

// GUÍA: Consulta o preparación de cargar inscripciones SQL. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/mis-inscripciones.
async function cargarInscripcionesSQL() {
    const rows = await peticionSQL('/api/mis-inscripciones');
    enrollmentsState = rows.map(normalizarInscripcionSQL);
}

/** Carga el periodo actual desde SQL y actualiza SYSTEM_CONFIG si difiere. */

// GUÍA: Consulta o preparación de cargar periodo actual SQL. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/periodo-actual.
async function cargarPeriodoActualSQL() {
    try {
        const data = await peticionSQL('/api/periodo-actual');
        if (data && data.nombre) {
            SYSTEM_CONFIG.currentPeriod = data.nombre;
            SYSTEM_CONFIG.currentPeriodoId = Number(data.id) || null;
        }
    } catch (_) { /* el periodo actual puede seguir siendo el de datos.js */ }
}

// GUÍA: Consulta o preparación de cargar catalogos SQL. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/catalogos/periodos, /api/catalogos/turnos.
async function cargarCatalogosSQL() {
    [periodosSQL, turnosSQL] = await Promise.all([
        peticionSQL('/api/catalogos/periodos'),peticionSQL('/api/catalogos/turnos')
    ]);
    fillCatalogoSelects();
    renderCatalogosSQL();
}