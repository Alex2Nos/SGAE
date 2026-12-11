// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/datos.js.md






// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let activitiesState = [];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let activityMediaState = {};


// [BÁSICO] Función/método getActivityMedia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getActivityMedia(name) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!activityMediaState[name]) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const folder = `img/actividades/${slugify(name)}`;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const gallery = ACTIVITY_GALLERIES[slugify(name)] || {};
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        activityMediaState[name] = {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            logo: `${folder}/logo.png`,
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            cover: `${folder}/portada.jpg`,
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            photos: (gallery.fotos || []).map(f => ({ src: `${folder}/galeria/${f.archivo}`, caption: f.pie || '' })),
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            albumUrl: gallery.album || ''
        };
    }
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return activityMediaState[name];
}


// [BÁSICO] Función/método slugify: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function slugify(text) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let inventoryState = [];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let inventoryMovements = [];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let studentsState = [];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const STATUS_TRANSITIONS = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Pendiente': ['Inscrito', 'Rechazado'],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Inscrito': ['Acreditado', 'No acreditado', 'Baja'],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Acreditado': [],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'No acreditado': [],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Rechazado': [],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Baja': []
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ROSTER_STATUSES = ['Inscrito', 'Acreditado', 'No acreditado'];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const STATUS_BADGES = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Pendiente': 'badge-warning',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Inscrito': 'badge-info',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Acreditado': 'badge-success',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'No acreditado': 'badge-danger',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Rechazado': 'badge-danger',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Baja': 'badge-neutral'
};


// [BÁSICO] Función/método createEnrollmentRecord: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function createEnrollmentRecord(data) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = activitiesState.find(a => a.id === data.activityId) || {};
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        id: data.id,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        nc: data.nc,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        activityId: data.activityId,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        activityName: act.name,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        group: act.group,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        schedule: act.schedule,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        category: act.category,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        groupType: act.type || GROUP_TYPES.EXTRAESCOLAR,    
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        period: data.period || SYSTEM_CONFIG.currentPeriod,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        requestDate: data.requestDate,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        status: data.status,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        history: data.history || [{ status: data.status, date: data.requestDate }],
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        attendancePct: data.attendancePct ?? null,    
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        dropReason: data.dropReason || null,         
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        dropNote: data.dropNote || '',
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        finalGrade: data.finalGrade ?? null,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        validated: data.validated || false,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        constancia: data.constancia || null
    };
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let enrollmentsState = [];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let certificateSequence = 9922;

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let rubricsState = {};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let tasksState = {};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let eventsState = [];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let usersState = [];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const  
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
findUser = id => usersState.find(u => u.id === id);

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const  
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
findActivity = id => activitiesState.find(a => a.id === id);
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const  
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
findStudent = nc => studentsState.find(s => s.nc === nc);
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const  
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
findEnrollment = id => enrollmentsState.find(e => e.id === id);


// [BÁSICO] Función/método getAttendancePct: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getAttendancePct(enr) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return typeof enr.attendancePct === 'number' ? enr.attendancePct : null;
}


// [BÁSICO] Función/método getGroupRoster: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getGroupRoster(activityId) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return enrollmentsState
        .filter(e => e.activityId === activityId && e.period === SYSTEM_CONFIG.currentPeriod && ROSTER_STATUSES.includes(e.status))
        .sort((a, b) => (findStudent(a.nc)?.name || '').localeCompare(findStudent(b.nc)?.name || ''));
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let activityLog = [];
