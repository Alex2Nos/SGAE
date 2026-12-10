/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 15 render contact links. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/15-render-contact-links.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderContactLinks, renderPermissionsMatrix, isEnrollmentWindowOpen, isGradeCaptureOpen, requireCaptureOpen, renderCalendarForm
 *   savePeriodCalendar, v, parseSchedule, schedulesOverlap, getStudentActiveEnrollments, getEnrollmentBlock
 *   getActiveEnrollment, buildScheduleChip
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   cal-enroll-start, cal-enroll-end, cal-grades-start, cal-grades-end
 */




'use strict';


/* ==========================================================================
   21. CONTACTO Y REDES SOCIALES (pie de página)
   ========================================================================== */

/** Íconos sencillos en SVG (sin archivos externos). */
const CONTACT_ICONS = {
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v6h4v-6h3l1-4h-4V8z"/>',
    instagram: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r="0.9"/>',
    tiktok: '<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 4c.5 2.6 2.2 4 4.8 4.2"/>',
    youtube: '<rect x="3" y="6" width="18" height="12" rx="3.5"/><path d="M10.5 9.5v5l4.3-2.5z"/>',
    whatsapp: '<path d="M4.5 19.5l1.2-3.6A7.8 7.8 0 1 1 8.6 18.5z"/><path d="M9.3 9.2c.3 2.2 2.2 4.4 4.9 5.2l.9-1.2-1.6-.9-.7.6c-.9-.4-1.7-1.2-2.1-2.1l.6-.7-.8-1.6z"/>',
    email: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>'
};

/**
 * Dibuja los enlaces de contacto en un contenedor.
 * @param {string} containerId
 */

// GUÍA: Prepara la presentación de contact links. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: containerId.
function renderContactLinks(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const links = CONTACT_LINKS.map(link => {
        const icon = SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#fragmento-1", [`${CONTACT_ICONS[link.key]}`]);
        const body = SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#html-local-1", [`${icon}`, `${link.label}`, `${escapeHTML(link.text)}`]);
        return link.url
            ? SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#html-local-2", [`${escapeHTML(link.url)}`, `${link.url.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}`, `${body}`])
            : SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#fragmento-2", [`${body}`]);
    }).join('');

    container.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#renderContactLinks-1", [`${links}`]);
}

/* ==========================================================================
   22. ROLES Y PERMISOS (REPRESENTACIÓN VISUAL)
   Tarjetas con cada rol y una matriz función × rol. Se genera a partir de
   ROLE_PERMISSIONS, por lo que siempre coincide con lo que el sistema permite.
   ========================================================================== */

/** Nombres cortos para las columnas de la matriz. */
const ROLE_SHORT_LABELS = {
    administrador: 'Admin.',
    departamento: 'Depto.',
    secretaria: 'Secretaria',
    maestro: 'Docente',
    alumno: 'Estudiante'
};

/**
 * Dibuja las tarjetas de roles y la matriz de permisos.
 * @param {string} containerId
 * @param {string|null} highlightRole - Rol a resaltar (el del usuario)
 */

// GUÍA: Prepara la presentación de permisos matrix. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: containerId, highlightRole.
function renderPermissionsMatrix(containerId, highlightRole) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const cards = ROLE_ORDER.map(role => SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#fragmento-3", [`${role === highlightRole ? 'is-current' : ''}`, `${ROLE_LABELS[role]}`, `${role === highlightRole ? ' · Tu rol' : ''}`, `${ROLE_DESCRIPTIONS[role]}`, `${ROLE_PERMISSIONS[role].length}`])).join('');

    const head = SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#html-local-3", [`${ROLE_ORDER.map(role =>
        SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#html-local-4", [`${role === highlightRole ? 'is-current' : ''}`, `${ROLE_SHORT_LABELS[role]}`])).join('')}`]);

    const body = PERMISSION_CATALOG.map(group => SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#fragmento-4", [`${ROLE_ORDER.length + 1}`, `${group.module}`, `${group.items.map(item => SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#fragmento-5", [`${item.label}`, `${ROLE_ORDER.map(role => {
                    const allowed = ROLE_PERMISSIONS[role].includes(item.key);
                    return SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#html-local-5", [`${role === highlightRole ? 'is-current' : ''}`, `${allowed
                        ? '<span class="mark-yes" aria-label="Permitido">✓</span>'
                        : '<span class="mark-no" aria-label="No permitido">—</span>'}`]);
                }).join('')}`])).join('')}`])).join('');

    container.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#renderPermissionsMatrix-1", [`${cards}`, `${head}`, `${body}`]);
}

/* ==========================================================================
   23. AJUSTES DE LA REUNIÓN CON EL CLIENTE (octubre 2026)
   - Reglas de inscripción: exclusividad, choque de horario y límite.
   - Pantalla de confirmación e inscripción completada (con comprobante).
   - Cambio de grupo y baja con causa de abandono.
   - Calendario del periodo: apertura y cierre de inscripciones y captura.
   - Impresión: listas de asistencia, constancias por bloque, reportes.
   - Inventario con entradas, salidas, devoluciones y bajas.
   ========================================================================== */

/* ---------- 23.1 Calendario del periodo ---------- */

/** @returns {boolean} true si hoy está dentro del periodo de inscripciones. */

// GUÍA: Comprobación de comprobar si inscripción ventana abrir. Revisar qué condición permite o impide continuar antes de modificarla.
function isEnrollmentWindowOpen() {
    const today = todayISO();
    return today >= periodCalendar.enrollmentStart && today <= periodCalendar.enrollmentEnd;
}

/** @returns {boolean} true si hoy se pueden capturar o modificar calificaciones. */

// GUÍA: Comprobación de comprobar si calificación capture abrir. Revisar qué condición permite o impide continuar antes de modificarla.
function isGradeCaptureOpen() {
    const today = todayISO();
    return today >= periodCalendar.gradesStart && today <= periodCalendar.gradesEnd;
}

/**
 * Detiene una acción de captura si el periodo está cerrado (requisito 22 y 49:
 * después del cierre ya no se pueden cambiar calificaciones).
 * @returns {boolean} true si la acción puede continuar
 */

// GUÍA: Auxiliar de require capture abrir: revisar la transformación de entradas y el resultado utilizado por el módulo.
function requireCaptureOpen() {
    if (isGradeCaptureOpen()) return true;
    if (hasPermission('calificaciones.autorizar')) return true; // corrección autorizada (Jefe de Departamento)
    notify(`⛔ La captura de calificaciones está cerrada (periodo del ${formatDate(periodCalendar.gradesStart)} al ${formatDate(periodCalendar.gradesEnd)}).`);
    return false;
}

/** Llena el formulario del calendario con las fechas actuales. */

// GUÍA: Prepara la presentación de calendar formulario. Los cambios visuales deben respetar identificadores y datos recibidos.
// Busca elementos: cal-enroll-start, cal-enroll-end, cal-grades-start, cal-grades-end.
function renderCalendarForm() {
    document.getElementById('cal-enroll-start').value = periodCalendar.enrollmentStart;
    document.getElementById('cal-enroll-end').value = periodCalendar.enrollmentEnd;
    document.getElementById('cal-grades-start').value = periodCalendar.gradesStart;
    document.getElementById('cal-grades-end').value = periodCalendar.gradesEnd;
}

/** Guarda las fechas del calendario validando que el cierre no sea anterior al inicio. */

// GUÍA: Operación de guardar periodo calendar. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Entradas: event.
function savePeriodCalendar(event) {
    event.preventDefault();
    if (!requirePermission('calendario.gestionar')) return;
    const      
v = id => document.getElementById(id).value;

    const okEnroll = setFieldError('cal-enroll-end',
        v('cal-enroll-start') && v('cal-enroll-end') && v('cal-enroll-end') >= v('cal-enroll-start') ? '' : 'El cierre debe ser igual o posterior al inicio.');
    const okGrades = setFieldError('cal-grades-end',
        v('cal-grades-start') && v('cal-grades-end') && v('cal-grades-end') >= v('cal-grades-start') ? '' : 'El cierre debe ser igual o posterior al inicio.');
    if (!okEnroll || !okGrades) return;

    periodCalendar = {
        enrollmentStart: v('cal-enroll-start'),
        enrollmentEnd: v('cal-enroll-end'),
        gradesStart: v('cal-grades-start'),
        gradesEnd: v('cal-grades-end')
    };
    renderAll();
    logEvent('Calendario', `Inscripciones ${formatDate(periodCalendar.enrollmentStart)}-${formatDate(periodCalendar.enrollmentEnd)} · Captura ${formatDate(periodCalendar.gradesStart)}-${formatDate(periodCalendar.gradesEnd)}`);
    notify('✅ Calendario del periodo actualizado.');
}

/* ---------- 23.2 Reglas de inscripción ---------- */

/**
 * Separa un horario como 'Viernes 18:00–20:00' en día y minutos.
 * @returns {{day: string, start: number, end: number, time: string}|null}
 */

// GUÍA: Auxiliar de parse schedule: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: text.
function parseSchedule(text) {
    const m = /^(\S+)\s+(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/.exec(String(text));
    if (!m) return null;
    return { day: m[1], start: +m[2] * 60 + +m[3], end: +m[4] * 60 + +m[5], time: `${m[2]}:${m[3]}–${m[4]}:${m[5]}` };
}

/** @returns {boolean} true si dos horarios caen el mismo día y se enciman. */

// GUÍA: Auxiliar de schedules overlap: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: a, b.
function schedulesOverlap(a, b) {
    const x = parseSchedule(a), y = parseSchedule(b);
    return Boolean(x && y && x.day === y.day && x.start < y.end && y.start < x.end);
}

/**
 * Inscripciones vigentes de un estudiante en el periodo actual.
 * @param {string} nc
 * @param {string} [exceptId] - Inscripción a ignorar (útil al cambiar de grupo)
 */

// GUÍA: Consulta o preparación de obtener estudiante activo inscripciones. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: nc, exceptId.
function getStudentActiveEnrollments(nc, exceptId) {
    return enrollmentsState.filter(e => {
        if (e.nc !== nc || e.id === exceptId) return false;
        if (!['Pendiente', 'Inscrito'].includes(e.status)) return false;
        // Comparar por periodoId (SQL) o por nombre de periodo (datos en memoria)
        const mismoPerido = (SYSTEM_CONFIG.currentPeriodoId && e.periodoId)
            ? e.periodoId === SYSTEM_CONFIG.currentPeriodoId
            : e.period === SYSTEM_CONFIG.currentPeriod;
        return mismoPerido;
    });
}

/**
 * Revisa si un estudiante puede inscribirse a un grupo. Regresa el motivo por el
 * que NO puede, o '' si todo está bien. Se usa para el botón de cada grupo y
 * otra vez al confirmar, por si algo cambió mientras tanto.
 * @param {string} nc
 * @param {object} act - Grupo
 * @param {string} [exceptId] - Inscripción que se está cambiando de grupo
 * @returns {{short: string, long: string}|null}
 */

// GUÍA: Consulta o preparación de obtener inscripción block. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: nc, act, exceptId.
function getEnrollmentBlock(nc, act, exceptId) {
    const today = todayISO();
    const active = getStudentActiveEnrollments(nc, exceptId);
    // Actividades del semestre, incluidas las ya calificadas
    const semester = enrollmentsState.filter(e => e.nc === nc && e.id !== exceptId &&
        e.period === SYSTEM_CONFIG.currentPeriod && ['Pendiente', 'Inscrito', 'Acreditado', 'No acreditado'].includes(e.status));
    const credits = enrollmentsState.filter(e => e.nc === nc && e.status === 'Acreditado').length;

    if (!isEnrollmentWindowOpen() || act.status !== 'Activo' || act.closeDate < today) {
        return { short: 'Cerrado', long: 'El periodo de inscripción de este grupo está cerrado.' };
    }
    if (!exceptId && credits >= SYSTEM_CONFIG.requiredCredits) {
        return { short: 'Créditos completos', long: `Ya liberaste tus ${SYSTEM_CONFIG.requiredCredits} créditos complementarios.` };
    }
    const newType = act.type || GROUP_TYPES.EXTRAESCOLAR;
    // Exclusividad: un solo grupo por actividad (mismo tipo de grupo)
    const sameActivity = semester.find(e => e.activityName === act.name && (e.groupType || GROUP_TYPES.EXTRAESCOLAR) === newType);
    if (!exceptId && sameActivity) {
        return { short: 'Ya inscrito', long: `Ya estás inscrito en ${act.name}. Si quieres otro horario usa "Cambiar de grupo" en Mi historial.` };
    }
    // Límite por semestre: SOLO UNA es válida, extraescolar O selectivo (indicado por el cliente).
    // Las solicitudes a selectivo "Pendiente" también cuentan; si la rechazan, se libera.
    if (!exceptId && semester.length >= SYSTEM_CONFIG.maxActivitiesPerPeriod) {
        const current = semester[0];
        const currentType = current.groupType || GROUP_TYPES.EXTRAESCOLAR;
        const where = `${current.activityName}, grupo ${current.group}${current.status === 'Pendiente' ? ' (solicitud en revisión)' : ''}`;
        if (currentType !== newType) {
            return {
                short: currentType === GROUP_TYPES.SELECTIVO ? 'Ya tienes selectivo' : 'Ya tienes extraescolar',
                long: `No puedes tener un selectivo y una extraescolar en el mismo semestre: solo una es válida. Ya estás en ${currentType === GROUP_TYPES.SELECTIVO ? 'el selectivo de ' : ''}${where}.`
            };
        }
        return {
            short: 'Ya tienes actividad',
            long: `Solo puedes cursar ${SYSTEM_CONFIG.maxActivitiesPerPeriod === 1 ? (newType === GROUP_TYPES.SELECTIVO ? 'un selectivo' : 'una actividad extraescolar') : `${SYSTEM_CONFIG.maxActivitiesPerPeriod} actividades`} por semestre. Ya estás en ${where}.`
        };
    }
    if (act.taken >= act.capacity) {
        return { short: 'Cupo lleno', long: 'El grupo ya no tiene lugares disponibles.' };
    }
    const clash = active.find(e => schedulesOverlap(e.schedule, act.schedule));
    if (clash) {
        return { short: 'Choca con tu horario', long: `El horario choca con ${clash.activityName}, grupo ${clash.group} (${clash.schedule}).` };
    }
    return null;
}

/**
 * Busca la inscripción vigente del estudiante en una actividad (cualquier grupo).
 * UC-03 p8: unicidad de la inscripción por actividad y periodo.
 */

// GUÍA: Consulta o preparación de obtener activo inscripción. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: nc, activityId.
function getActiveEnrollment(nc, activityId) {
    const act = findActivity(activityId);
    if (!act) return null;
    return enrollmentsState.find(e => e.nc === nc && e.activityName === act.name &&
        e.period === SYSTEM_CONFIG.currentPeriod && ['Pendiente', 'Inscrito', 'Acreditado'].includes(e.status));
}

/** Día y horario resaltados (requisitos 9-11: lo más visible es cuándo). */

// GUÍA: Auxiliar de construir schedule chip: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: schedule, large.
function buildScheduleChip(schedule, large) {
    const s = parseSchedule(schedule);
    if (!s) return SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#html-local-6", [`${escapeHTML(schedule)}`]);
    return SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#buildScheduleChip-1", [`${large ? 'is-large' : ''}`, `${escapeHTML(s.day)}`, `${s.time}`]);
}

/* ---------- 23.3 Confirmación e inscripción completada ---------- */

/** Grupo que el estudiante está por confirmar y última inscripción realizada. */
let pendingEnrollActivityId = null;
let lastEnrollmentId = null;
let enrollmentSequence = 1;