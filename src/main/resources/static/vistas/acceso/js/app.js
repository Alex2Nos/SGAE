// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/app.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ROLE_ORDER = ['administrador', 'departamento', 'secretaria', 'maestro', 'alumno'];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ROLE_LABELS = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    administrador: 'Administrador del Sistema',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    departamento: 'Jefe de Departamento',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    secretaria: 'Secretaria',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    maestro: 'Docente',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    alumno: 'Estudiante',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    invitado: 'Invitado'
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ROLE_DESCRIPTIONS = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    administrador: 'Soporte técnico: cuentas, seguridad, bitácora y respaldos. No consulta información académica.',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    departamento: 'Cliente del sistema. Tiene todos los permisos funcionales y supervisa todo el proceso.',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    secretaria: 'Constancias, padrón, validación, listas y reportes para imprimir.',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    maestro: 'Imprime listas, captura asistencia y calificaciones con su rúbrica.',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    alumno: 'Se inscribe a una actividad por semestre y consulta su avance y constancia.'
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ROLE_PERMISSIONS = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    administrador: ['usuarios.gestionar', 'bitacora.consultar', 'sistema.respaldo', 'cuenta.propia', 'permisos.consultar'],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    departamento: [
        'actividades.gestionar', 'calendario.gestionar', 'inscripciones.validar', 'eventos.gestionar',
        'asistencia.registrar', 'calificaciones.registrar', 'rubrica.gestionar', 'calificaciones.autorizar', 'listas.descargar',
        'constancias.generar', 'datos.cargar', 'datos.validar', 'historial.exportar',
        'inventario.gestionar', 'reportes.generar', 'bitacora.consultar', 'usuarios.gestionar',
        'cuenta.propia', 'permisos.consultar'
    ],
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    secretaria: ['constancias.generar', 'datos.cargar', 'datos.validar', 'historial.exportar', 'listas.descargar', 'reportes.generar', 'cuenta.propia', 'permisos.consultar'],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    maestro: ['asistencia.registrar', 'calificaciones.registrar', 'rubrica.gestionar', 'inventario.consultarDisciplina', 'listas.descargar', 'cuenta.propia', 'permisos.consultar'],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    alumno: ['actividades.consultar', 'inscripcion.registrar', 'progreso.consultar', 'constancia.consultar', 'eventos.consultar', 'cuenta.propia', 'permisos.consultar'],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    invitado: ['catalogo.consultar', 'eventos.consultar']
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const PERMISSION_CATALOG = [
    {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        module: 'Cuentas de usuario', items: [
            { key: 'usuarios.gestionar', label: 'Registrar, consultar, modificar y cancelar usuarios' },
            { key: 'bitacora.consultar', label: 'Consultar la bitácora (quién hizo qué y cuándo)' },
            { key: 'sistema.respaldo', label: 'Descargar respaldos y revisar el estado del sistema' },
            { key: 'cuenta.propia', label: 'Consultar, modificar y cancelar su propia cuenta' },
            { key: 'permisos.consultar', label: 'Consultar los roles y permisos' }
        ]
    },
    {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        module: 'Actividades e inscripciones', items: [
            { key: 'actividades.gestionar', label: 'Crear y eliminar actividades y grupos' },
            { key: 'inscripciones.validar', label: 'Cambiar estados, grupos y bajas; aceptar estudiantes en selectivos' },
            { key: 'calendario.gestionar', label: 'Definir fechas de inscripción y de captura de calificaciones' },
            { key: 'actividades.consultar', label: 'Consultar la oferta con cupos y fechas' },
            { key: 'inscripcion.registrar', label: 'Inscribirse a una actividad por semestre (selectivo o extraescolar)' }
        ]
    },
    {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        module: 'Seguimiento del estudiante', items: [
            { key: 'asistencia.registrar', label: 'Capturar el % de asistencia (tomado de la lista impresa)' },
            { key: 'rubrica.gestionar', label: 'Definir su propia rúbrica de evaluación' },
            { key: 'calificaciones.registrar', label: 'Registrar actividades evaluables y calificaciones' },
            { key: 'calificaciones.autorizar', label: 'Corregir calificaciones después del cierre de captura' },
            { key: 'listas.descargar', label: 'Imprimir y descargar listas de estudiantes' },
            { key: 'progreso.consultar', label: 'Consultar su historial y calificaciones' }
        ]
    },
    {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        module: 'Constancias y datos', items: [
            { key: 'datos.cargar', label: 'Cargar estudiantes al padrón' },
            { key: 'datos.validar', label: 'Validar calificaciones y asistencia' },
            { key: 'constancias.generar', label: 'Generar constancias y enviar copia a Servicios Escolares' },
            { key: 'historial.exportar', label: 'Exportar historial y constancias a Excel' },
            { key: 'constancia.consultar', label: 'Consultar e imprimir su constancia' }
        ]
    },
    {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        module: 'Inventario, eventos y reportes', items: [
            { key: 'inventario.gestionar', label: 'Administrar el inventario completo' },
            { key: 'inventario.consultarDisciplina', label: 'Ver solo el material de su disciplina' },
            { key: 'eventos.gestionar', label: 'Registrar y eliminar eventos' },
            { key: 'eventos.consultar', label: 'Consultar eventos futuros, presentes y pasados' },
            { key: 'reportes.generar', label: 'Consultar reportes en tablas y descargarlos en Excel o PDF' }
        ]
    }
];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const HELP_MENU = { title: 'Ayuda', items: [{ page: 'page-permissions', label: 'Roles y permisos' }] };

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ACCOUNT_MENU = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    title: 'Mi cuenta', items: [
        { page: 'page-account-info', label: 'Mis datos' },
        { page: 'page-account-edit', label: 'Editar mis datos' },
        { page: 'page-account-cancel', label: 'Cancelar cuenta' }
    ]
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ROLE_MENUS = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    administrador: [
        {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            title: 'Sistema', items: [
                { page: 'page-admin-users', label: 'Usuarios y accesos' },
                { page: 'page-log', label: 'Bitácora' },
                { page: 'page-backup', label: 'Respaldo y estado' }
            ]
        },
        ACCOUNT_MENU, HELP_MENU
    ],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    departamento: [
        {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            title: 'Supervisión', items: [
                { page: 'page-dept-home', label: 'Inicio' },
                { page: 'page-dept-reports', label: 'Reportes' },
                { page: 'page-log', label: 'Bitácora' }
            ]
        },
        {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            title: 'Oferta', items: [
                { page: 'page-dept-activities', label: 'Actividades' },
                { page: 'page-dept-catalogos', label: 'Periodos y turnos' },
                { page: 'page-dept-events', label: 'Eventos' },
                { page: 'page-dept-inventory', label: 'Inventario' }
            ]
        },
        {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            title: 'Estudiantes', items: [
                { page: 'page-dept-requests', label: 'Inscripciones' },
                { page: 'page-sec-lists', label: 'Listas de estudiantes' },
                { page: 'page-sec-students', label: 'Padrón de estudiantes' }
            ]
        },
        {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            title: 'Grupos y calificaciones', items: [
                { page: 'page-teacher-attendance', label: 'Estudiantes por grupo' },
                { page: 'page-teacher-rubric', label: 'Rúbricas' },
                { page: 'page-teacher-tasks', label: 'Actividades evaluables' },
                { page: 'page-teacher-grades', label: 'Calificaciones' }
            ]
        },
        {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            title: 'Constancias', items: [
                { page: 'page-sec-validation', label: 'Validación' },
                { page: 'page-sec-certificates', label: 'Constancias' },
                { page: 'page-sec-export', label: 'Exportar a Excel' }
            ]
        },
        { title: 'Usuarios', items: [{ page: 'page-admin-users', label: 'Usuarios' }] },
        ACCOUNT_MENU, HELP_MENU
    ],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    secretaria: [
        {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            title: 'Secretaría', items: [
                { page: 'page-sec-certificates', label: 'Constancias' },
                { page: 'page-sec-lists', label: 'Listas de estudiantes' },
                { page: 'page-sec-validation', label: 'Validación' },
                { page: 'page-sec-students', label: 'Padrón de estudiantes' },
                { page: 'page-dept-reports', label: 'Reportes' },
                { page: 'page-sec-export', label: 'Exportar a Excel' }
            ]
        },
        ACCOUNT_MENU, HELP_MENU
    ],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    maestro: [
        {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            title: 'Mi grupo', items: [
                { page: 'page-teacher-attendance', label: 'Mis estudiantes' },
                { page: 'page-teacher-rubric', label: 'Mi rúbrica' },
                { page: 'page-teacher-tasks', label: 'Actividades evaluables' },
                { page: 'page-teacher-grades', label: 'Calificaciones' },
                { page: 'page-teacher-inventory', label: 'Mi inventario' }
            ]
        },
        ACCOUNT_MENU, HELP_MENU
    ],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    alumno: [
        {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            title: 'Actividades', items: [
                { page: 'page-student-offer', label: 'Oferta de actividades' },
                { page: 'page-student-events', label: 'Eventos' },
                { page: 'page-student-history', label: 'Mi historial' },
                { page: 'page-student-certificate', label: 'Mi constancia' },
                { page: 'page-map', label: 'Cómo llegar' }
            ]
        },
        ACCOUNT_MENU, HELP_MENU
    ],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    invitado: [
        {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            title: 'Consulta', items: [
                { page: 'page-guest-events', label: 'Eventos' },
                { page: 'page-guest-catalog', label: 'Catálogo de actividades' },
                { page: 'page-map', label: 'Cómo llegar' }
            ]
        }
    ]
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let currentRole = 'invitado';


// [BÁSICO] Función/método hasPermission: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function hasPermission(permission) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return (ROLE_PERMISSIONS[currentRole] || []).includes(permission);
}


// [BÁSICO] Función/método requirePermission: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function requirePermission(permission) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (hasPermission(permission)) return true;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    notify(`⛔ Acceso restringido. El rol "${ROLE_LABELS[currentRole]}" no tiene permiso para esta acción.`);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return false;
}


// [BÁSICO] Función/método getAllowedPages: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getAllowedPages(role) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return (ROLE_MENUS[role] || []).flatMap(group => group.items.map(item => item.page))
        .filter(page => currentUser?.inventarioHabilitado===true || !['page-dept-inventory','page-teacher-inventory'].includes(page));
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const MONTHS_SHORT = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const MONTHS_LONG = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];


// [BÁSICO] Función/método escapeHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function escapeHTML(value) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
}


// [BÁSICO] Función/método toISODate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function toISODate(date) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const y = date.getFullYear();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const m = String(date.getMonth() + 1).padStart(2, '0');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const d = String(date.getDate()).padStart(2, '0');
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return `${y}-${m}-${d}`;
}