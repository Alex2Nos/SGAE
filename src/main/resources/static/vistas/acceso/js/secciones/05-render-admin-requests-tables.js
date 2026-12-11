// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/05-render-admin-requests-tables.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método renderAdminRequestsTables: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderAdminRequestsTables() {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const current = enrollmentsState.filter(e => e.period === SYSTEM_CONFIG.currentPeriod);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.getElementById('kpi-pending-requests').innerText = current.filter(e => e.status === 'Baja').length;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
actionsFor = enr => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (enr.status === 'Pendiente') {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#actionsFor-1", [`${enr.id}`, `${enr.groupType === GROUP_TYPES.SELECTIVO ? 'Aceptar' : 'Aprobar'}`, `${enr.id}`]);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (enr.status === 'Inscrito' && enr.period === SYSTEM_CONFIG.currentPeriod) {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#actionsFor-2", [`${enr.id}`, `${enr.id}`]);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return '<span class="muted">—</span>';
    };

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const recent = [...current].sort((a, b) => b.requestDate.localeCompare(a.requestDate)).slice(0, 8);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('admin-recent-requests-tbody').innerHTML = recent.length ? recent.map(enr => SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-1", [`${escapeHTML(findStudent(enr.nc)?.name || enr.nc)}`, `${enr.nc}`, `${escapeHTML(enr.activityName)}`, `${escapeHTML(enr.group)}`, `${buildGroupTypeBadge(enr)}`, `${escapeHTML(enr.schedule)}`, `${formatDate(enr.requestDate)}`, `${STATUS_BADGES[enr.status]}`, `${enr.status}`, `${actionsFor(enr)}`])).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#renderAdminRequestsTables-1", []);

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const sorted = [...enrollmentsState].sort((a, b) => b.period.localeCompare(a.period) || b.requestDate.localeCompare(a.requestDate));
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('admin-requests-tbody').innerHTML = sorted.map(enr => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const options = (STATUS_TRANSITIONS[enr.status] || []);
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const select = options.length
            ? SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-2", [`${enr.id}`, `${options.map(o => `<option value="${o}">${getStatusActionLabel(enr, o)}</option>`).join('')}`, `${enr.status === 'Inscrito' && enr.period === SYSTEM_CONFIG.currentPeriod ? SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-3", [`${enr.id}`]) : ''}`])
            : `<span class="muted">${enr.status === 'Baja' && enr.dropReason ? `Causa: ${escapeHTML(enr.dropReason)}` : 'Estado final'}</span>`;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-4", [`${escapeHTML(findStudent(enr.nc)?.name || enr.nc)}`, `${enr.nc}`, `${escapeHTML(enr.activityName)}`, `${escapeHTML(enr.group)}`, `${buildGroupTypeBadge(enr)}`, `${formatPeriod(enr.period)}`, `${STATUS_BADGES[enr.status]}`, `${enr.status}`, `${select}`]);
    }).join('');
}


// [BÁSICO] Función/método getStatusActionLabel: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getStatusActionLabel(enr, status) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const selective = enr.groupType === GROUP_TYPES.SELECTIVO;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (status === 'Inscrito') return selective ? 'Aceptar en el selectivo' : 'Aprobar inscripción';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (status === 'Rechazado') return selective ? 'No aceptar en el selectivo' : 'Rechazar';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (status === 'Baja') return 'Dar de baja...';
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return `Marcar ${status}`;
}


// [BÁSICO] Función/método changeEnrollmentStatus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function changeEnrollmentStatus(enrollmentId, newStatus) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (!newStatus || !requirePermission('inscripciones.validar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const enr = findEnrollment(enrollmentId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!enr) return;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const allowed = STATUS_TRANSITIONS[enr.status] || [];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!allowed.includes(newStatus)) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`❌ No se permite cambiar de "${enr.status}" a "${newStatus}".`);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (newStatus === 'Baja') {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        openDropForm(enrollmentId);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = findActivity(enr.activityId);

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (newStatus === 'Inscrito') {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!act) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify('❌ La actividad ya no existe en el catálogo.');
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (act.taken >= act.capacity) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify(`❌ El grupo ${act.name} · ${act.group} ya no tiene lugares disponibles.`);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const other = enrollmentsState.find(e => e.nc === enr.nc && e.id !== enr.id && e.period === enr.period &&
            ROSTER_STATUSES.includes(e.status));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (other) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify(`❌ El estudiante ya está en ${other.activityName}, grupo ${other.group}. Solo es válida una actividad por semestre (selectivo o extraescolar).`);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        act.taken++;
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (newStatus === 'Acreditado') {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const pct = getAttendancePct(enr);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const problems = [];
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (enr.finalGrade === null) problems.push('el docente aún no registra la calificación final');
        else if (enr.finalGrade < SYSTEM_CONFIG.passingGrade) problems.push(`la calificación ${enr.finalGrade} es menor a ${SYSTEM_CONFIG.passingGrade}`);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (pct === null || pct < SYSTEM_CONFIG.minAttendancePct) problems.push(`la asistencia es menor a ${SYSTEM_CONFIG.minAttendancePct}%`);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (problems.length) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify(`❌ No se puede acreditar:\n• ${problems.join('\n• ')}`);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (newStatus === 'Rechazado' && !confirm('¿Rechazar esta solicitud de inscripción?')) return;

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    enr.status = newStatus;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    enr.history.push({ status: newStatus, date: todayISO() });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Cambio de estado', `${findStudent(enr.nc)?.name || enr.nc} · ${enr.activityName} ${enr.group} → ${newStatus}`);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(`✅ Estatus actualizado a "${newStatus}".`);
}


// [BÁSICO] Función/método approveStudentRegistration: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function approveStudentRegistration(enrollmentId) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    changeEnrollmentStatus(enrollmentId, 'Inscrito');
}


// [BÁSICO] Función/método rejectStudentRegistration: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function rejectStudentRegistration(enrollmentId) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    changeEnrollmentStatus(enrollmentId, 'Rechazado');
}


// [BÁSICO] Función/método renderInventoryTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderInventoryTable() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('inventory-tbody').innerHTML = inventoryState.map(item => SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-5", [`${item.id}`, `${escapeHTML(item.name)}`, `${escapeHTML(item.category)}`, `${escapeHTML(item.discipline)}`, `${item.qty}`, `${item.loan}`, `${item.qty - item.loan}`, `${ITEM_STATUS_BADGES[item.status] || 'badge-neutral'}`, `${escapeHTML(item.status)}`, `${item.id}`])).join('');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderInventoryMovements();
}


// [BÁSICO] Función/método renderAdminEventsTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderAdminEventsTable() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('admin-events-tbody');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const today = todayISO();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const sorted = [...eventsState].sort((a, b) => b.start.localeCompare(a.start));

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = sorted.length ? sorted.map(ev => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const status = getEventTemporalStatus(ev, today);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const meta = EVENT_STATUS_META[status];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const dateRange = ev.start === ev.end ? formatDate(ev.start) : `${formatDate(ev.start)} al ${formatDate(ev.end)}`;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-6", [`${escapeHTML(ev.title)}`, `${EVENT_CATEGORY_BADGES[ev.category] || 'badge-info'}`, `${escapeHTML(ev.category)}`, `${dateRange}`, `${escapeHTML(ev.location)}`, `${ev.audience === 'Público' ? 'Público en general' : 'Solo estudiantes'}`, `${meta.badge}`, `${meta.text}`, `${ev.id}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#renderAdminEventsTable-1", []);
}


// [BÁSICO] Función/método handleCreateEvent: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function handleCreateEvent(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('eventos.gestionar')) return;

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const start = document.getElementById('evt-start').value;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const end = document.getElementById('evt-end').value;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (end < start) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('❌ La fecha de término no puede ser anterior a la fecha de inicio.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    eventsState.push({
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        id: generateNextId(eventsState, 'EVT-', 2),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        title: document.getElementById('evt-title').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        category: document.getElementById('evt-category').value,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        audience: document.getElementById('evt-audience').value,
        start,
        end,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        time: document.getElementById('evt-time').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        location: document.getElementById('evt-location').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        description: document.getElementById('evt-description').value.trim()
    });

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    closeModal('modal-event');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.target.reset();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Evento registrado', eventsState[eventsState.length - 1].title);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('✅ Evento registrado. Se clasificará automáticamente según sus fechas.');
}


// [BÁSICO] Función/método deleteEvent: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function deleteEvent(eventId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('eventos.gestionar')) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (confirm('¿Eliminar este evento?')) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        logEvent('Evento eliminado', eventsState.find(ev => ev.id === eventId)?.title || eventId);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        eventsState = eventsState.filter(ev => ev.id !== eventId);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderAll();
    }
}


// [BÁSICO] Función/método handleCreateActivity: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function handleCreateActivity(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!event.currentTarget.reportValidity()) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('actividades.gestionar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const item=datosActividadForm();
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!item.periodoId) {notify('❌ Selecciona un periodo; créalo primero en Periodos y turnos.');return;}
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!item.capacity || item.capacity<1) {notify('❌ El cupo debe ser mayor a cero.');return;}
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const id=editingActivityId;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        await peticionSQL('/api/actividades'+(id?'/'+id:''),{
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            method:id?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(item)});
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        editingActivityId=null;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        await cargarActividadesSQL();renderAll();closeModal('modal-activity');event.target.reset();
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('✅ Actividad y grupo guardados en SQL Server.');
    } catch(e) {notify('❌ '+e.message);}
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ITEM_STATUS_BADGES = { 'Bueno': 'badge-success', 'Regular': 'badge-warning', 'Malo': 'badge-danger', 'Requiere reemplazo': 'badge-danger' };


// [BÁSICO] Función/método handleCreateInventory: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function handleCreateInventory(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('inventario.gestionar')) return;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const newItem = {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        id: generateNextId(inventoryState, 'MAT-', 2),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        name: document.getElementById('inv-name').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        category: document.getElementById('inv-category').value,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        discipline: document.getElementById('inv-discipline').value,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        qty: parseInt(document.getElementById('inv-qty').value, 10),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        loan: 0,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        status: document.getElementById('inv-status').value
    };

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    inventoryState.push(newItem);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    closeModal('modal-inventory');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.target.reset();
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('📦 Material agregado al inventario.');
}


// [BÁSICO] Función/método deleteActivity: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function deleteActivity(id) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('actividades.gestionar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act=findActivity(id);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!act || !act.idSql) {notify('❌ No se encontró el grupo registrado en SQL Server.');return;}
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!confirm('¿Desactivar este grupo? Se conservará su historial.'))return;
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        await peticionSQL('/api/actividades/'+act.idSql,{method:'DELETE'});
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        await cargarActividadesSQL();renderAll();notify('✅ Grupo desactivado en SQL Server.');
    }catch(e){notify('❌ '+e.message);}
}