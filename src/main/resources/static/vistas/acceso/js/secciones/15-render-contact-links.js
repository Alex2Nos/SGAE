// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/15-render-contact-links.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const CONTACT_ICONS = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v6h4v-6h3l1-4h-4V8z"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    instagram: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r="0.9"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    tiktok: '<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 4c.5 2.6 2.2 4 4.8 4.2"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    youtube: '<rect x="3" y="6" width="18" height="12" rx="3.5"/><path d="M10.5 9.5v5l4.3-2.5z"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    whatsapp: '<path d="M4.5 19.5l1.2-3.6A7.8 7.8 0 1 1 8.6 18.5z"/><path d="M9.3 9.2c.3 2.2 2.2 4.4 4.9 5.2l.9-1.2-1.6-.9-.7.6c-.9-.4-1.7-1.2-2.1-2.1l.6-.7-.8-1.6z"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    email: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>'
};


// [BÁSICO] Función/método renderContactLinks: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderContactLinks(containerId) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const container = document.getElementById(containerId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!container) return;

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const links = CONTACT_LINKS.map(link => {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const icon = SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#fragmento-1", [`${CONTACT_ICONS[link.key]}`]);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const body = `${icon}<span><strong>${link.label}</strong><small>${escapeHTML(link.text)}</small></span>`;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return link.url
            ? `<a class="contact-link" href="${escapeHTML(link.url)}" ${link.url.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${body}</a>`
            : SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#fragmento-2", [`${body}`]);
    }).join('');

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    container.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#renderContactLinks-1", [`${links}`]);
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ROLE_SHORT_LABELS = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    administrador: 'Admin.',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    departamento: 'Depto.',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    secretaria: 'Secretaria',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    maestro: 'Docente',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    alumno: 'Estudiante'
};


// [BÁSICO] Función/método renderPermissionsMatrix: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderPermissionsMatrix(containerId, highlightRole) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const container = document.getElementById(containerId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!container) return;

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const cards = ROLE_ORDER.map(role => SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#fragmento-3", [`${role === highlightRole ? 'is-current' : ''}`, `${ROLE_LABELS[role]}`, `${role === highlightRole ? ' · Tu rol' : ''}`, `${ROLE_DESCRIPTIONS[role]}`, `${ROLE_PERMISSIONS[role].length}`])).join('');

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const head = `<tr><th>Función</th>${ROLE_ORDER.map(role =>
        `<th class="role-col ${role === highlightRole ? 'is-current' : ''}">${ROLE_SHORT_LABELS[role]}</th>`).join('')}</tr>`;

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const body = PERMISSION_CATALOG.map(group => SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#fragmento-4", [`${ROLE_ORDER.length + 1}`, `${group.module}`, `${group.items.map(item => SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#fragmento-5", [`${item.label}`, `${ROLE_ORDER.map(role => {
                    const allowed = ROLE_PERMISSIONS[role].includes(item.key);
                    return `<td class="role-col ${role === highlightRole ? 'is-current' : ''}">${allowed
                        ? '<span class="mark-yes" aria-label="Permitido">✓</span>'
                        : '<span class="mark-no" aria-label="No permitido">—</span>'}</td>`;
                }).join('')}`])).join('')}`])).join('');

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    container.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#renderPermissionsMatrix-1", [`${cards}`, `${head}`, `${body}`]);
}




// [BÁSICO] Función/método isEnrollmentWindowOpen: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function isEnrollmentWindowOpen() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const today = todayISO();
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return today >= periodCalendar.enrollmentStart && today <= periodCalendar.enrollmentEnd;
}


// [BÁSICO] Función/método isGradeCaptureOpen: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function isGradeCaptureOpen() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const today = todayISO();
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return today >= periodCalendar.gradesStart && today <= periodCalendar.gradesEnd;
}


// [BÁSICO] Función/método requireCaptureOpen: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function requireCaptureOpen() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (isGradeCaptureOpen()) return true;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (hasPermission('calificaciones.autorizar')) return true;  
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(`⛔ La captura de calificaciones está cerrada (periodo del ${formatDate(periodCalendar.gradesStart)} al ${formatDate(periodCalendar.gradesEnd)}).`);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return false;
}


// [BÁSICO] Función/método renderCalendarForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderCalendarForm() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('cal-enroll-start').value = periodCalendar.enrollmentStart;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('cal-enroll-end').value = periodCalendar.enrollmentEnd;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('cal-grades-start').value = periodCalendar.gradesStart;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('cal-grades-end').value = periodCalendar.gradesEnd;
}


// [BÁSICO] Función/método savePeriodCalendar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function savePeriodCalendar(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('calendario.gestionar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
v = id => document.getElementById(id).value;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const okEnroll = setFieldError('cal-enroll-end',
        v('cal-enroll-start') && v('cal-enroll-end') && v('cal-enroll-end') >= v('cal-enroll-start') ? '' : 'El cierre debe ser igual o posterior al inicio.');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const okGrades = setFieldError('cal-grades-end',
        v('cal-grades-start') && v('cal-grades-end') && v('cal-grades-end') >= v('cal-grades-start') ? '' : 'El cierre debe ser igual o posterior al inicio.');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!okEnroll || !okGrades) return;

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    periodCalendar = {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        enrollmentStart: v('cal-enroll-start'),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        enrollmentEnd: v('cal-enroll-end'),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        gradesStart: v('cal-grades-start'),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        gradesEnd: v('cal-grades-end')
    };
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Calendario', `Inscripciones ${formatDate(periodCalendar.enrollmentStart)}-${formatDate(periodCalendar.enrollmentEnd)} · Captura ${formatDate(periodCalendar.gradesStart)}-${formatDate(periodCalendar.gradesEnd)}`);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('✅ Calendario del periodo actualizado.');
}



// [BÁSICO] Función/método parseSchedule: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function parseSchedule(text) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const m = /^(\S+)\s+(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/.exec(String(text));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!m) return null;
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return { day: m[1], start: +m[2] * 60 + +m[3], end: +m[4] * 60 + +m[5], time: `${m[2]}:${m[3]}–${m[4]}:${m[5]}` };
}


// [BÁSICO] Función/método schedulesOverlap: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function schedulesOverlap(a, b) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const x = parseSchedule(a), y = parseSchedule(b);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return Boolean(x && y && x.day === y.day && x.start < y.end && y.start < x.end);
}


// [BÁSICO] Función/método getStudentActiveEnrollments: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getStudentActiveEnrollments(nc, exceptId) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return enrollmentsState.filter(e => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (e.nc !== nc || e.id === exceptId) return false;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!['Pendiente', 'Inscrito'].includes(e.status)) return false;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const mismoPerido = (SYSTEM_CONFIG.currentPeriodoId && e.periodoId)
            ? e.periodoId === SYSTEM_CONFIG.currentPeriodoId
            : e.period === SYSTEM_CONFIG.currentPeriod;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return mismoPerido;
    });
}


// [BÁSICO] Función/método getEnrollmentBlock: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getEnrollmentBlock(nc, act, exceptId) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const today = todayISO();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const active = getStudentActiveEnrollments(nc, exceptId);
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const semester = enrollmentsState.filter(e => e.nc === nc && e.id !== exceptId &&
        e.period === SYSTEM_CONFIG.currentPeriod && ['Pendiente', 'Inscrito', 'Acreditado', 'No acreditado'].includes(e.status));
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const credits = enrollmentsState.filter(e => e.nc === nc && e.status === 'Acreditado').length;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!isEnrollmentWindowOpen() || act.status !== 'Activo' || act.closeDate < today) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return { short: 'Cerrado', long: 'El periodo de inscripción de este grupo está cerrado.' };
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!exceptId && credits >= SYSTEM_CONFIG.requiredCredits) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return { short: 'Créditos completos', long: `Ya liberaste tus ${SYSTEM_CONFIG.requiredCredits} créditos complementarios.` };
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const newType = act.type || GROUP_TYPES.EXTRAESCOLAR;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const sameActivity = semester.find(e => e.activityName === act.name && (e.groupType || GROUP_TYPES.EXTRAESCOLAR) === newType);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!exceptId && sameActivity) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return { short: 'Ya inscrito', long: `Ya estás inscrito en ${act.name}. Si quieres otro horario usa "Cambiar de grupo" en Mi historial.` };
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!exceptId && semester.length >= SYSTEM_CONFIG.maxActivitiesPerPeriod) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const current = semester[0];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const currentType = current.groupType || GROUP_TYPES.EXTRAESCOLAR;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const where = `${current.activityName}, grupo ${current.group}${current.status === 'Pendiente' ? ' (solicitud en revisión)' : ''}`;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (currentType !== newType) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                short: currentType === GROUP_TYPES.SELECTIVO ? 'Ya tienes selectivo' : 'Ya tienes extraescolar',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                long: `No puedes tener un selectivo y una extraescolar en el mismo semestre: solo una es válida. Ya estás en ${currentType === GROUP_TYPES.SELECTIVO ? 'el selectivo de ' : ''}${where}.`
            };
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            short: 'Ya tienes actividad',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            long: `Solo puedes cursar ${SYSTEM_CONFIG.maxActivitiesPerPeriod === 1 ? (newType === GROUP_TYPES.SELECTIVO ? 'un selectivo' : 'una actividad extraescolar') : `${SYSTEM_CONFIG.maxActivitiesPerPeriod} actividades`} por semestre. Ya estás en ${where}.`
        };
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (act.taken >= act.capacity) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return { short: 'Cupo lleno', long: 'El grupo ya no tiene lugares disponibles.' };
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const clash = active.find(e => schedulesOverlap(e.schedule, act.schedule));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (clash) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return { short: 'Choca con tu horario', long: `El horario choca con ${clash.activityName}, grupo ${clash.group} (${clash.schedule}).` };
    }
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return null;
}


// [BÁSICO] Función/método getActiveEnrollment: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getActiveEnrollment(nc, activityId) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = findActivity(activityId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!act) return null;
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return enrollmentsState.find(e => e.nc === nc && e.activityName === act.name &&
        e.period === SYSTEM_CONFIG.currentPeriod && ['Pendiente', 'Inscrito', 'Acreditado'].includes(e.status));
}


// [BÁSICO] Función/método buildScheduleChip: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildScheduleChip(schedule, large) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const s = parseSchedule(schedule);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!s) return `<span class="group-time">${escapeHTML(schedule)}</span>`;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("vistas/acceso/secciones/15-render-contact-links#buildScheduleChip-1", [`${large ? 'is-large' : ''}`, `${escapeHTML(s.day)}`, `${s.time}`]);
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let pendingEnrollActivityId = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let lastEnrollmentId = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let enrollmentSequence = 1;