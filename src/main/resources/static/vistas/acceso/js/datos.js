/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/acceso/js/datos.js
 * PARA QUÉ SIRVE: Acciones de acceso: datos. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L73–86 | Función getActivityMedia | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: name | llamadas: slugify, (gallery.fotos || []).map | controles/rutas:
 * L95–98 | Función slugify | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: text | llamadas: String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '') .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace, String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '') .toLowerCase().replace, String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '') .toLowerCase, String(text).normalize('NFD').replace, String(text).normalize, String | controles/rutas:
 * L149–171 | Función createEnrollmentRecord | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: data | llamadas: activitiesState.find | controles/rutas:
 * L219 | Función findUser | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: usersState.find | controles/rutas:
 * L225 | Función findActivity | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: activitiesState.find | controles/rutas:
 * L229 | Función findStudent | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: nc | llamadas: studentsState.find | controles/rutas:
 * L233 | Función findEnrollment | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: enrollmentsState.find | controles/rutas:
 * L243–245 | Función getAttendancePct | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: enr | llamadas: | controles/rutas:
 * L255–259 | Función getGroupRoster | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: activityId | llamadas: enrollmentsState .filter(e => e.activityId === activityId && e.period === SYSTEM_CONFIG.currentPeriod && ROSTER_STATUSES.includes(e.status)) .sort, enrollmentsState .filter, ROSTER_STATUSES.includes, (findStudent(a.nc)?.name || '').localeCompare, findStudent | controles/rutas:
 */




/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE datos.js
 * Archivo: src/main/resources/static/vistas/acceso/js/datos.js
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
 * SGAE - datos.js | Vista autenticacion.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE V8 | datos.js
 * Vista(s): index.html
 * Relacionado con: Datos heredados en memoria; no sustituyen SQL Server
 * Recorrido y líneas de inicio-fin: comentarios junto al código relacionado
 */
/**
 * @file js/datos.js
 * @description Estado de Acceso e Invitados, inicialmente vacío.
 * Los portales autenticados consultan las API Java. No contiene registros de demostración.
 */

// Estado inicial vacío: la oferta y los eventos se cargan exclusivamente desde las API públicas.
let activitiesState = [];

/**
 * Logo oficial y galería de eventos de cada actividad (por nombre).
 * Por defecto toma las imágenes de img/actividades/<carpeta>/ (ver
 * ACTIVITY_GALLERIES en config.js). Si un archivo no existe se muestra el
 * espacio reservado.
 * - cover: imagen representativa que se muestra arriba de la tarjeta.
 * - logo: logo que diseña la escuela.
 *   Mientras sea null se muestra un espacio reservado con las iniciales.
 * - photos: fotos de eventos [{ src: '/assets/img/eventos/torneo-voley-1.jpg', caption: 'Torneo regional' }].
 * - albumUrl: enlace a un álbum externo (Facebook, Google Drive, etc.).
 * Ejemplo: activityMediaState['Vóleibol Femenino'] = { logo: '/assets/img/actividades/voleibol.png', photos: [], albumUrl: '' };
 */
let activityMediaState = {};

/** @returns {{logo: string|null, photos: object[], albumUrl: string}} */

// GUÍA: Consulta o preparación de obtener actividad media. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: name.
function getActivityMedia(name) {
    if (!activityMediaState[name]) {
        // Rutas por convención: img/actividades/<carpeta>/logo.png y portada.jpg
        const folder = `img/actividades/${slugify(name)}`;
        const gallery = ACTIVITY_GALLERIES[slugify(name)] || {};
        activityMediaState[name] = {
            logo: `${folder}/logo.png`,
            cover: `${folder}/portada.jpg`,
            photos: (gallery.fotos || []).map(f => ({ src: `${folder}/galeria/${f.archivo}`, caption: f.pie || '' })),
            albumUrl: gallery.album || ''
        };
    }
    return activityMediaState[name];
}

/**
 * Nombre de carpeta a partir del nombre de la actividad.
 * 'Karate / Defensa Personal' → 'karate-defensa-personal'
 */

// GUÍA: Auxiliar de slugify: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: text.
function slugify(text) {
    return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/**
 * Inventario del almacén. "discipline" indica a qué disciplina pertenece el
 * material; el docente solo ve el material de la disciplina de su grupo.
 * 'General' = material de uso común (solo lo ve el Departamento).
 */
let inventoryState = [];

/** Historial de movimientos del inventario. */
let inventoryMovements = [];

/** Padrón de estudiantes (carga de datos de la Secretaria). gender: 'M' (masculino) | 'F' (femenino), igual que la BD. */
let studentsState = [];

/**
 * Estados de inscripción y transiciones permitidas (UC-04 p6:
 * "el actor registra el nuevo estado permitido por el proceso").
 */
const STATUS_TRANSITIONS = {
    'Pendiente': ['Inscrito', 'Rechazado'],
    'Inscrito': ['Acreditado', 'No acreditado', 'Baja'],
    'Acreditado': [],
    'No acreditado': [],
    'Rechazado': [],
    'Baja': []
};

/** Estados con los que un estudiante aparece en la lista del docente. */
const ROSTER_STATUSES = ['Inscrito', 'Acreditado', 'No acreditado'];

/** Clase de badge para cada estado de inscripción. */
const STATUS_BADGES = {
    'Pendiente': 'badge-warning',
    'Inscrito': 'badge-info',
    'Acreditado': 'badge-success',
    'No acreditado': 'badge-danger',
    'Rechazado': 'badge-danger',
    'Baja': 'badge-neutral'
};

/**
 * Crea un registro de inscripción guardando una "foto" de los datos de la
 * actividad (nombre, grupo, horario). Así el historial del estudiante se conserva
 * aunque la actividad se modifique o elimine después (UC-01 p17, UC-09).
 * @param {object} data - Datos mínimos: id, nc, activityId, period, status, requestDate
 * @returns {object} Registro de inscripción completo
 */

// GUÍA: Operación de crear inscripción record. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Entradas: data.
function createEnrollmentRecord(data) {
    const act = activitiesState.find(a => a.id === data.activityId) || {};
    return {
        id: data.id,
        nc: data.nc,
        activityId: data.activityId,
        activityName: act.name,
        group: act.group,
        schedule: act.schedule,
        category: act.category,
        groupType: act.type || GROUP_TYPES.EXTRAESCOLAR,   // 'Extraescolar' | 'Selectivo'
        period: data.period || SYSTEM_CONFIG.currentPeriod,
        requestDate: data.requestDate,
        status: data.status,
        history: data.history || [{ status: data.status, date: data.requestDate }],
        attendancePct: data.attendancePct ?? null,   // % de asistencia final (de la lista impresa)
        dropReason: data.dropReason || null,        // causa de la baja (reporte de abandono)
        dropNote: data.dropNote || '',
        finalGrade: data.finalGrade ?? null,
        validated: data.validated || false,
        constancia: data.constancia || null
    };
}

/**
 * Inscripciones: fuente única de verdad para solicitudes (Departamento),
 * listas (Docente), validación y constancias (Secretaria) e historial (Estudiante).
 */
let enrollmentsState = [];

/** Consecutivo para los folios de constancias nuevas. */
let certificateSequence = 9922;

/**
 * Rúbricas por grupo. Cada docente define sus propios criterios y porcentajes.
 * type:
 *   - 'asistencia'  → se calcula solo con el % de asistencia acumulada.
 *   - 'actividades' → promedio de las actividades evaluables de ese criterio.
 */
let rubricsState = {};

/**
 * Actividades evaluables por grupo. No se suben archivos: solo nombre,
 * criterio al que pertenece y la calificación de cada inscripción (0-100).
 * grades: { [idInscripción]: calificación }
 */
let tasksState = {};

/**
 * Eventos del Departamento. NO guardan un estado fijo: si son futuros,
 * presentes o pasados se calcula en tiempo real con getEventTemporalStatus()
 * comparando sus fechas con la fecha de hoy. Así nunca quedan desactualizados.
 * audience: 'Público' (lo ven invitados y estudiantes) | 'Estudiantes' (solo estudiantes).
 */
let eventsState = [];

/**
 * Cuentas de usuario.
 * TEMPORAL: sustituir por la tabla "usuarios" de la base de datos. En la base
 * real la contraseña NUNCA se guarda en texto plano: se guarda su hash
 * (por ejemplo, con bcrypt) y se compara el hash al iniciar sesión.
 * - nc: matrícula, solo para estudiantes (enlaza con el padrón).
 * - teacherName: solo para docentes; es el nombre que aparece en las
 *   actividades y con el que se le asignan sus grupos.
 * - status: 'Activo' | 'Cancelado'
 */
let usersState = [];

/** Busca un usuario por su ID. */
const  
findUser = id => usersState.find(u => u.id === id);

/** Búsquedas rápidas por ID. */
// GUÍA: Consulta o preparación de buscar actividad. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: id.
const  
findActivity = id => activitiesState.find(a => a.id === id);
// GUÍA: Consulta o preparación de buscar estudiante. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: nc.
const  
findStudent = nc => studentsState.find(s => s.nc === nc);
// GUÍA: Consulta o preparación de buscar inscripción. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: id.
const  
findEnrollment = id => enrollmentsState.find(e => e.id === id);

/**
 * % de asistencia final de una inscripción. El docente lo captura a partir
 * de la lista impresa (el pase de lista no se hace en el sistema).
 * @returns {number|null} null si aún no se captura
 */

// GUÍA: Consulta o preparación de obtener asistencia pct. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: enr.
function getAttendancePct(enr) {
    return typeof enr.attendancePct === 'number' ? enr.attendancePct : null;
}

/**
 * Estudiantes de un grupo en el periodo vigente.
 * @param {string} activityId
 * @returns {object[]} inscripciones ordenadas por nombre
 */

// GUÍA: Consulta o preparación de obtener grupo roster. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: activityId.
function getGroupRoster(activityId) {
    return enrollmentsState
        .filter(e => e.activityId === activityId && e.period === SYSTEM_CONFIG.currentPeriod && ROSTER_STATUSES.includes(e.status))
        .sort((a, b) => (findStudent(a.nc)?.name || '').localeCompare(findStudent(b.nc)?.name || ''));
}

/**
 * Bitácora: quién hizo qué y cuándo (la consultan el Jefe de Departamento y
 * el Administrador). Ejemplos del periodo.
 */
let activityLog = [];
