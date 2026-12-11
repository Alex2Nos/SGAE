// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/02-show-screen.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método todayISO: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function todayISO() {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return toISODate(new Date());
}


// [BÁSICO] Función/método parseISODate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function parseISODate(iso) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const [y, m, d] = iso.split('-').map(Number);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return new Date(y, m - 1, d);
}


// [BÁSICO] Función/método formatDate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function formatDate(iso) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!iso) return '—';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const match = String(iso).match(/^(\d{4}-\d{2}-\d{2})/);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return match ? match[1] : '—';
}


// [BÁSICO] Función/método formatLongDate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function formatLongDate(iso) { return formatDate(iso); }


// [BÁSICO] Función/método daysBetween: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function daysBetween(fromIso, toIso) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return Math.round((parseISODate(toIso) - parseISODate(fromIso)) / 86400000);
}


// [BÁSICO] Función/método generateNextId: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function generateNextId(list, prefix, width) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const max = list.reduce((acc, item) => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const n = parseInt(String(item.id).replace(/\D/g, ''), 10);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return isNaN(n) ? acc : Math.max(acc, n);
    }, 0);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return `${prefix}${String(max + 1).padStart(width, '0')}`;
}


// [BÁSICO] Función/método downloadBlob: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function downloadBlob(blob, filename) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const url = URL.createObjectURL(blob);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const link = document.createElement('a');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    link.href = url;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    link.download = filename;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.body.appendChild(link);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    link.click();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    link.remove();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}


// [BÁSICO] Función/método downloadExcel: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function downloadExcel(filename, headers, rows, title) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!rows.length) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⚠️ No hay datos para exportar.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return false;
    }
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const sheetRows = [], styles = [];
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (title) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            sheetRows.push([title], [`${MAP_CONFIG.institution} · Periodo ${formatPeriod(SYSTEM_CONFIG.currentPeriod)} · ${formatDate(todayISO())}`], []);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            styles.push('title', 'subtitle', undefined);
        }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        sheetRows.push(headers); styles.push('header');
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        rows.forEach(r => { sheetRows.push(r); styles.push(undefined); });
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const widths = headers.map((h, c) => Math.min(50, Math.max(10, ...[h, ...rows.map(r => r[c])].map(v => String(v ?? '').length + 2))));
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        downloadBlob(createXLSX([{ name: title || 'Datos', rows: sheetRows, styles, widths }]), filename.replace(/\.csv$/i, '.xlsx'));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return true;
    } catch (error) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`❌ Ocurrió un error al generar el archivo: ${error.message}`);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return false;
    }
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let toastTimer = null;


// [BÁSICO] Función/método notify: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
function notify(message) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const toast = document.getElementById('toast');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const isError = /^(❌|⛔|⚠)/u.test(message);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    toast.textContent = message.replace(/^\p{Extended_Pictographic}️?\s*/u, '');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    toast.classList.toggle('toast-error', isError);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    toast.classList.remove('hidden');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    clearTimeout(toastTimer);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    toastTimer = setTimeout(() => toast.classList.add('hidden'), isError ? 6000 : 3500);
}


// [BÁSICO] Función/método formatDateTime: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function formatDateTime(isoDateTime) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return isoDateTime ? formatDate(isoDateTime) : 'Nunca';
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let currentUser = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let currentPage = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let loginFailedAttempts = 0;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let loginLockedUntil = 0;

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
SGAEVistaHTML.alListo(() => {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    cargarOpcionesPublicas();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    ['login-footer', 'register-footer', 'app-footer'].forEach(renderContactLinks);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(window.SGAEPaginas?.actual('acceso'))void loginAsGuest();else showScreen('login');

    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.addEventListener('keydown', event => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (event.key === 'Escape') {
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => m.classList.add('hidden'));
        }
    });
});


// [BÁSICO] Función/método getCurrentStudentNc: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getCurrentStudentNc() {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return currentUser && currentUser.role === 'alumno' ? currentUser.nc : null;
}


// [BÁSICO] Función/método getCurrentTeacherName: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getCurrentTeacherName() {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return currentUser && currentUser.role === 'maestro' ? currentUser.teacherName : null;
}


// [BÁSICO] Función/método showScreen: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function showScreen(name) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    ['login', 'register', 'app'].forEach(screen => {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById(`screen-${screen}`).classList.toggle('hidden', screen !== name);
    });
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (name === 'register') resetRegisterForm();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.scrollTo(0, 0);
}


// [BÁSICO] Función/método showLoginAlert: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function showLoginAlert(message) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const box = document.getElementById('login-alert');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    box.textContent = message;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    box.classList.remove('hidden');
}


// [BÁSICO] Función/método handleLogin: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function handleLogin(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('login-alert').classList.add('hidden');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const identifier = document.getElementById('login-user').value.trim();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const password = document.getElementById('login-password').value;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (!identifier || !password) { showLoginAlert('Escribe usuario y contraseña.'); return; }
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const res = await fetch('/api/auth/login', {method:'POST', headers:{'Content-Type':'application/json'},
            // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            credentials:'same-origin', body:JSON.stringify({usuario:identifier, contrasena:password})});
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const data = await res.json();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!res.ok) { showLoginAlert(data.mensaje || 'Acceso denegado.'); return; }
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const user = {id:String(data.id), username:data.username, role:data.role,
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            name:data.username, email:'', status:'Activo', createdAt:new Date().toISOString(), inventarioHabilitado:data.inventarioHabilitado===true};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (data.nc) user.nc = data.nc;  
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (data.role === 'departamento') { window.location.assign('/jefe.html'); return; }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (data.role === 'alumno') { window.location.assign('/alumno.html'); return; }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (data.role === 'secretaria') { window.location.assign('/secretaria.html'); return; }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (data.role === 'maestro') { window.location.assign('/maestro.html'); return; }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (data.role === 'administrador') { window.location.assign('/admin.html'); return; }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        startSession(user);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (data.role === 'alumno') {
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try {
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                await cargarPeriodoActualSQL();
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                await cargarActividadesSQL();
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                await cargarInscripcionesSQL();
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                renderAll();
            } catch(err) {
                // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
                notify('⚠️ No se pudieron cargar datos del servidor: ' + err.message);
            }
        }
    } catch(e) { showLoginAlert('Error de conexión: ' + e.message); }
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let editingStudentId = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let editingActivityId = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let periodosSQL = [];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let turnosSQL = [];

// [BÁSICO] Función/método peticionSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function peticionSQL(url, options = {}) {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const res = await fetch(url, {...options, credentials: 'same-origin'});
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const data = await res.json().catch(() => ({}));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (!res.ok) throw new Error(data.mensaje || `Error HTTP ${res.status} en ${url}`);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return data;
}
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const peticionAlumnos = peticionSQL;

// [BÁSICO] Función/método cargarAlumnosSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarAlumnosSQL() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows = await peticionSQL('/api/estudiantes');
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    studentsState = rows.map(a => ({...a, nc:a.nc, name:a.name,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        career:a.career || '', gender:a.gender || '', estado:a.estado}));
}

// [BÁSICO] Función/método cargarActividadesSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarActividadesSQL() {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    activitiesState = await peticionSQL('/api/actividades');
}


// [BÁSICO] Función/método normalizarInscripcionSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function normalizarInscripcionSQL(row) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const mapaEstado = { 'Cancelada': 'Baja', 'Rechazada': 'Rechazado' };
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const status = mapaEstado[row.estado] || row.estado || 'Pendiente';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = activitiesState.find(a => Number(a.idSql) === Number(row.idGrupo));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const motivoBaja = row.motivoBaja
        ? String(row.motivoBaja).replace(/^Baja:\s*/i, '') : null;
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        idSql:        Number(row.id),
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        id:           'ENR-' + String(row.id).padStart(3, '0'),
        // [BÁSICO] Prepara un valor llamado nc; se reutiliza en las instrucciones siguientes.
        nc:           String(row.matricula || ''),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        activityId:   act ? act.id : null,
        // [BÁSICO] Prepara un valor llamado activityName; se reutiliza en las instrucciones siguientes.
        activityName: String(row.actividad || ''),
        // [BÁSICO] Prepara un valor llamado group; se reutiliza en las instrucciones siguientes.
        group:        String(row.grupo || ''),
        // [BÁSICO] Prepara un valor llamado schedule; se reutiliza en las instrucciones siguientes.
        schedule:     String(row.horario || ''),
        // [BÁSICO] Prepara un valor llamado period; se reutiliza en las instrucciones siguientes.
        period:       String(row.periodo || ''),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        periodoId:    Number(row.periodoId) || null,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        groupType:    row.tipoGrupo === 'Selectivo' ? GROUP_TYPES.SELECTIVO : GROUP_TYPES.EXTRAESCOLAR,
        status,
        // [BÁSICO] Prepara un valor llamado requestDate; se reutiliza en las instrucciones siguientes.
        requestDate:  String(row.fechaInscripcion || ''),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        dropReason:   motivoBaja,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        history:      [],
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        receipt:      null
    };
}


// [BÁSICO] Función/método cargarInscripcionesSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarInscripcionesSQL() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows = await peticionSQL('/api/mis-inscripciones');
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    enrollmentsState = rows.map(normalizarInscripcionSQL);
}


// [BÁSICO] Función/método cargarPeriodoActualSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarPeriodoActualSQL() {
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const data = await peticionSQL('/api/periodo-actual');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (data && data.nombre) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            SYSTEM_CONFIG.currentPeriod = data.nombre;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            SYSTEM_CONFIG.currentPeriodoId = Number(data.id) || null;
        }
    } catch (_) {   }
}

// [BÁSICO] Función/método cargarCatalogosSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarCatalogosSQL() {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    [periodosSQL, turnosSQL] = await Promise.all([
        peticionSQL('/api/catalogos/periodos'),peticionSQL('/api/catalogos/turnos')
    ]);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    fillCatalogoSelects();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderCatalogosSQL();
}