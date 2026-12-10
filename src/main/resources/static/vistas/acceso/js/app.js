/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/acceso/js/app.js
 * PARA QUÉ SIRVE: Acciones de acceso: app. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L319–321 | Función hasPermission | Comprueba una condición que otras funciones utilizan. | Entradas: permission | llamadas: (ROLE_PERMISSIONS[currentRole] || []).includes | controles/rutas:
 * L331–335 | Función requirePermission | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: permission | llamadas: hasPermission, notify | controles/rutas:
 * L341–344 | Función getAllowedPages | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: role | llamadas: (ROLE_MENUS[role] || []).flatMap(group => group.items.map(item => item.page)) .filter, (ROLE_MENUS[role] || []).flatMap, group.items.map, ['page-dept-inventory','page-teacher-inventory'].includes | controles/rutas:
 * L361–365 | Función escapeHTML | Comprueba una condición que otras funciones utilizan. | Entradas: value | llamadas: String(value ?? '').replace, String | controles/rutas:
 * L375–380 | Función toISODate | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: date | llamadas: date.getFullYear, String(date.getMonth() + 1).padStart, String, date.getMonth, String(date.getDate()).padStart, date.getDate | controles/rutas:
 */




'use strict';

/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE app.js
 * Archivo: src/main/resources/static/vistas/acceso/js/app.js
 * HTML: src/main/resources/static/vistas/acceso/index.html
 * Controller: src/main/java/sgae/modulos/actividades/ActividadController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AuthController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AutorregistroController.java
 * Controller: src/main/java/sgae/modulos/catalogos/CatalogoController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * CSS: /vistas/acceso/css/style.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - app.js | Vista autenticacion.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE V8 | app.js
 * Vista(s): index.html
 * Relacionado con: AuthController / CatalogoController / EstudianteController / ActividadController
 * Recorrido y líneas de inicio-fin: comentarios junto al código relacionado
 */
/**
 * @file js/app.js
 * @description Lógica del Sistema de Gestión de Actividades Extraescolares (SGAE).
 *
 * Flujo general:
 *   Inicio de sesión → se identifica al usuario → se arma el menú de su rol →
 *   solo puede abrir las páginas y ejecutar las acciones que su rol permite.
 *
 * Organización del archivo:
 *   1. Configuración → js/config.js
 *   2. Roles (5 actores), permisos y menús
 *   3. Utilidades (fechas, escape de HTML, IDs, Excel, avisos)
 *   4. Datos de prueba → js/datos.js
 *   5. Sesión: inicio de sesión, invitado, cierre de sesión y navegación
 *   6. Módulo de Eventos (futuros, presentes, pasados)
 *   7. Vista Jefe de Departamento
 *   8. Vista Secretaria
 *   9. Vista Estudiante
 *  10. Vista Docente
 *  11. Vista Invitado
 *  12. Constancias (plantilla imprimible)
 *  13. Modales
 *  14. Reportes en tablas (ver 23.9)
 *  15. Validación de formularios
 *  16. Registro de usuarios (alumnos) y recuperación de contraseña
 *  17. Mi cuenta: consulta, modificación y cancelación
 *  18. Administración de usuarios (registro, consulta, modificación, cancelación)
 *  19. Catálogo: tarjetas por actividad, logo y galería de eventos
 *  20. Cómo llegar (mapa)
 *  21. Contacto y redes sociales (pie de página)
 *  22. Roles y permisos (cada usuario ve su rol resaltado)
 *  23. Ajustes de la reunión con el cliente: reglas de inscripción, confirmación,
 *      cambio de grupo, bajas con causa, calendario, impresión e inventario
 *  24. Diseño responsivo (menú desplegable y tablas en tarjetas)
 *  25. Supervisión del Jefe de Departamento, bitácora y respaldo
 *
 * IMPORTANTE V20.11: parte del código de este archivo es una interfaz heredada
 * de consulta/demostración, cuyos arreglos en memoria NO son persistencia real.
 * Los portales por rol usan endpoints Java/Spring y la base configurada (SGCC_BD por defecto). El autorregistro
 * público está deshabilitado hasta contar con validación institucional.
 * No confundir estado en memoria con una cuenta creada en SQL Server.
 *
 * Las referencias a casos de uso (UC-01 ... UC-12) se mantienen en comentarios
 * para conservar la trazabilidad con el documento de Requisitos Funcionales.
 */

/* ==========================================================================
   2. ROLES, PERMISOS Y MENÚS
   - PERMISSION_CATALOG: nombre legible de cada permiso (para que cada
     usuario vea su rol y lo que puede hacer).
   El sistema tiene 5 roles (Tabla de Definición de los actores):
   Estudiante, Docente, Jefe de Departamento, Secretaria y Administrador.
   Además existe el acceso PÚBLICO "invitado": no es un rol ni tiene cuenta,
   solo permite consultar información pública.
   - ROLE_PERMISSIONS: qué acciones puede ejecutar cada rol.
   - ROLE_MENUS: qué páginas ve cada rol en su menú.
   Todas las acciones llaman a requirePermission() y navigate() rechaza
   cualquier página que no esté en el menú del rol.
   ========================================================================== */
const ROLE_ORDER = ['administrador', 'departamento', 'secretaria', 'maestro', 'alumno'];

const ROLE_LABELS = {
    administrador: 'Administrador del Sistema',
    departamento: 'Jefe de Departamento',
    secretaria: 'Secretaria',
    maestro: 'Docente',
    alumno: 'Estudiante',
    invitado: 'Invitado'
};

/** Descripción de cada actor (Tabla de Definición de los actores). */
const ROLE_DESCRIPTIONS = {
    administrador: 'Soporte técnico: cuentas, seguridad, bitácora y respaldos. No consulta información académica.',
    departamento: 'Cliente del sistema. Tiene todos los permisos funcionales y supervisa todo el proceso.',
    secretaria: 'Constancias, padrón, validación, listas y reportes para imprimir.',
    maestro: 'Imprime listas, captura asistencia y calificaciones con su rúbrica.',
    alumno: 'Se inscribe a una actividad por semestre y consulta su avance y constancia.'
};

const ROLE_PERMISSIONS = {
    // ACT-05: encargado técnico. Configuración, mantenimiento, seguridad y soporte.
    // No trabaja con la información académica.
    administrador: ['usuarios.gestionar', 'bitacora.consultar', 'sistema.respaldo', 'cuenta.propia', 'permisos.consultar'],
    // ACT-03: cliente del sistema. Todos los permisos funcionales y supervisión.
    departamento: [
        'actividades.gestionar', 'calendario.gestionar', 'inscripciones.validar', 'eventos.gestionar',
        'asistencia.registrar', 'calificaciones.registrar', 'rubrica.gestionar', 'calificaciones.autorizar', 'listas.descargar',
        'constancias.generar', 'datos.cargar', 'datos.validar', 'historial.exportar',
        'inventario.gestionar', 'reportes.generar', 'bitacora.consultar', 'usuarios.gestionar',
        'cuenta.propia', 'permisos.consultar'
    ],
    // ACT-04: constancias, carga y validación de datos; visualiza e imprime
    secretaria: ['constancias.generar', 'datos.cargar', 'datos.validar', 'historial.exportar', 'listas.descargar', 'reportes.generar', 'cuenta.propia', 'permisos.consultar'],
    // ACT-02: listas, asistencia y calificaciones de SUS grupos
    maestro: ['asistencia.registrar', 'calificaciones.registrar', 'rubrica.gestionar', 'inventario.consultarDisciplina', 'listas.descargar', 'cuenta.propia', 'permisos.consultar'],
    // ACT-01: inscripción y consulta de su propia información
    alumno: ['actividades.consultar', 'inscripcion.registrar', 'progreso.consultar', 'constancia.consultar', 'eventos.consultar', 'cuenta.propia', 'permisos.consultar'],
    // Acceso público sin cuenta (no es un rol): solo consulta
    invitado: ['catalogo.consultar', 'eventos.consultar']
};

/** Nombre legible de cada permiso, agrupado por módulo. */
const PERMISSION_CATALOG = [
    {
        module: 'Cuentas de usuario', items: [
            { key: 'usuarios.gestionar', label: 'Registrar, consultar, modificar y cancelar usuarios' },
            { key: 'bitacora.consultar', label: 'Consultar la bitácora (quién hizo qué y cuándo)' },
            { key: 'sistema.respaldo', label: 'Descargar respaldos y revisar el estado del sistema' },
            { key: 'cuenta.propia', label: 'Consultar, modificar y cancelar su propia cuenta' },
            { key: 'permisos.consultar', label: 'Consultar los roles y permisos' }
        ]
    },
    {
        module: 'Actividades e inscripciones', items: [
            { key: 'actividades.gestionar', label: 'Crear y eliminar actividades y grupos' },
            { key: 'inscripciones.validar', label: 'Cambiar estados, grupos y bajas; aceptar estudiantes en selectivos' },
            { key: 'calendario.gestionar', label: 'Definir fechas de inscripción y de captura de calificaciones' },
            { key: 'actividades.consultar', label: 'Consultar la oferta con cupos y fechas' },
            { key: 'inscripcion.registrar', label: 'Inscribirse a una actividad por semestre (selectivo o extraescolar)' }
        ]
    },
    {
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
        module: 'Constancias y datos', items: [
            { key: 'datos.cargar', label: 'Cargar estudiantes al padrón' },
            { key: 'datos.validar', label: 'Validar calificaciones y asistencia' },
            { key: 'constancias.generar', label: 'Generar constancias y enviar copia a Servicios Escolares' },
            { key: 'historial.exportar', label: 'Exportar historial y constancias a Excel' },
            { key: 'constancia.consultar', label: 'Consultar e imprimir su constancia' }
        ]
    },
    {
        module: 'Inventario, eventos y reportes', items: [
            { key: 'inventario.gestionar', label: 'Administrar el inventario completo' },
            { key: 'inventario.consultarDisciplina', label: 'Ver solo el material de su disciplina' },
            { key: 'eventos.gestionar', label: 'Registrar y eliminar eventos' },
            { key: 'eventos.consultar', label: 'Consultar eventos futuros, presentes y pasados' },
            { key: 'reportes.generar', label: 'Consultar reportes en tablas y descargarlos en Excel o PDF' }
        ]
    }
];

/** Grupos de menú comunes. */
const HELP_MENU = { title: 'Ayuda', items: [{ page: 'page-permissions', label: 'Roles y permisos' }] };

const ACCOUNT_MENU = {
    title: 'Mi cuenta', items: [
        { page: 'page-account-info', label: 'Mis datos' },
        { page: 'page-account-edit', label: 'Editar mis datos' },
        { page: 'page-account-cancel', label: 'Cancelar cuenta' }
    ]
};

/** Menú lateral de cada rol. La primera página es la de inicio. */
const ROLE_MENUS = {
    administrador: [
        {
            title: 'Sistema', items: [
                { page: 'page-admin-users', label: 'Usuarios y accesos' },
                { page: 'page-log', label: 'Bitácora' },
                { page: 'page-backup', label: 'Respaldo y estado' }
            ]
        },
        ACCOUNT_MENU, HELP_MENU
    ],
    // El Jefe de Departamento ve todo el sistema (es el cliente)
    departamento: [
        {
            title: 'Supervisión', items: [
                { page: 'page-dept-home', label: 'Inicio' },
                { page: 'page-dept-reports', label: 'Reportes' },
                { page: 'page-log', label: 'Bitácora' }
            ]
        },
        {
            title: 'Oferta', items: [
                { page: 'page-dept-activities', label: 'Actividades' },
                { page: 'page-dept-catalogos', label: 'Periodos y turnos' },
                { page: 'page-dept-events', label: 'Eventos' },
                { page: 'page-dept-inventory', label: 'Inventario' }
            ]
        },
        {
            title: 'Estudiantes', items: [
                { page: 'page-dept-requests', label: 'Inscripciones' },
                { page: 'page-sec-lists', label: 'Listas de estudiantes' },
                { page: 'page-sec-students', label: 'Padrón de estudiantes' }
            ]
        },
        {
            title: 'Grupos y calificaciones', items: [
                { page: 'page-teacher-attendance', label: 'Estudiantes por grupo' },
                { page: 'page-teacher-rubric', label: 'Rúbricas' },
                { page: 'page-teacher-tasks', label: 'Actividades evaluables' },
                { page: 'page-teacher-grades', label: 'Calificaciones' }
            ]
        },
        {
            title: 'Constancias', items: [
                { page: 'page-sec-validation', label: 'Validación' },
                { page: 'page-sec-certificates', label: 'Constancias' },
                { page: 'page-sec-export', label: 'Exportar a Excel' }
            ]
        },
        { title: 'Usuarios', items: [{ page: 'page-admin-users', label: 'Usuarios' }] },
        ACCOUNT_MENU, HELP_MENU
    ],
    secretaria: [
        {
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
    maestro: [
        {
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
    alumno: [
        {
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
    invitado: [
        {
            title: 'Consulta', items: [
                { page: 'page-guest-events', label: 'Eventos' },
                { page: 'page-guest-catalog', label: 'Catálogo de actividades' },
                { page: 'page-map', label: 'Cómo llegar' }
            ]
        }
    ]
};

/** Rol activo (se asigna al iniciar sesión). */
let currentRole = 'invitado';

/**
 * Indica si el rol activo tiene un permiso.
 * @param {string} permission - Clave del permiso (ej. 'constancias.generar')
 * @returns {boolean}
 */

// GUÍA: Comprobación de comprobar si tiene permiso. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: permission.
function hasPermission(permission) {
    return (ROLE_PERMISSIONS[currentRole] || []).includes(permission);
}

/**
 * Verifica un permiso y, si no se tiene, avisa al usuario y detiene la acción.
 * @param {string} permission - Clave del permiso requerido
 * @returns {boolean} true si la acción puede continuar
 */

// GUÍA: Auxiliar de require permiso: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: permission.
function requirePermission(permission) {
    if (hasPermission(permission)) return true;
    notify(`⛔ Acceso restringido. El rol "${ROLE_LABELS[currentRole]}" no tiene permiso para esta acción.`);
    return false;
}

/** @returns {string[]} Páginas que puede abrir el rol activo. */

// GUÍA: Consulta o preparación de obtener permitido pages. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: role.
function getAllowedPages(role) {
    return (ROLE_MENUS[role] || []).flatMap(group => group.items.map(item => item.page))
        .filter(page => currentUser?.inventarioHabilitado===true || !['page-dept-inventory','page-teacher-inventory'].includes(page));
}

/* ==========================================================================
   3. UTILIDADES
   ========================================================================== */
const MONTHS_SHORT = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const MONTHS_LONG = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

/**
 * Escapa texto antes de insertarlo con innerHTML (evita inyección de HTML
 * con datos capturados en formularios).
 * @param {*} value
 * @returns {string}
 */

// GUÍA: Escapa caracteres especiales para que el texto se represente sin confundirse con marcado.
// Entradas: value.
function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
}

/**
 * Convierte un Date a 'AAAA-MM-DD' usando la hora local (no UTC).
 * @param {Date} date
 * @returns {string}
 */

// GUÍA: Auxiliar de to iso fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: date.
function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}