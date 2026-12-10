/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 05 render admin requests tables. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/05-render-admin-requests-tables.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderAdminRequestsTables, actionsFor, getStatusActionLabel, changeEnrollmentStatus, approveStudentRegistration, rejectStudentRegistration
 *   renderInventoryTable, renderAdminEventsTable, handleCreateEvent, deleteEvent, handleCreateActivity, handleCreateInventory
 *   deleteActivity
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   kpi-pending-requests, admin-recent-requests-tbody, admin-requests-tbody, inventory-tbody
 *   admin-events-tbody, evt-start, evt-end, evt-title
 *   evt-category, evt-audience, evt-time, evt-location
 *   evt-description, inv-name, inv-category, inv-discipline
 *   inv-qty, inv-status
 */




'use strict';


/**
 * Dibuja las solicitudes recientes (pendientes) y la tabla completa de
 * estados de inscripción (UC-04).
 */

// GUÍA: Prepara la presentación de admin requests tables. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderAdminRequestsTables() {
    const current = enrollmentsState.filter(e => e.period === SYSTEM_CONFIG.currentPeriod);
    document.getElementById('kpi-pending-requests').innerText = current.filter(e => e.status === 'Baja').length;

    // Acciones según el estado de cada inscripción
    // GUÍA: Auxiliar de actions for: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
    // Entradas: enr.
    const      
actionsFor = enr => {
        if (enr.status === 'Pendiente') {
            return SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#actionsFor-1", [`${enr.id}`, `${enr.groupType === GROUP_TYPES.SELECTIVO ? 'Aceptar' : 'Aprobar'}`, `${enr.id}`]);
        }
        if (enr.status === 'Inscrito' && enr.period === SYSTEM_CONFIG.currentPeriod) {
            return SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#actionsFor-2", [`${enr.id}`, `${enr.id}`]);
        }
        return '<span class="muted">—</span>';
    };

    // Inscripciones recientes (Inicio)
    const recent = [...current].sort((a, b) => b.requestDate.localeCompare(a.requestDate)).slice(0, 8);
    document.getElementById('admin-recent-requests-tbody').innerHTML = recent.length ? recent.map(enr => SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-1", [`${escapeHTML(findStudent(enr.nc)?.name || enr.nc)}`, `${enr.nc}`, `${escapeHTML(enr.activityName)}`, `${escapeHTML(enr.group)}`, `${buildGroupTypeBadge(enr)}`, `${escapeHTML(enr.schedule)}`, `${formatDate(enr.requestDate)}`, `${STATUS_BADGES[enr.status]}`, `${enr.status}`, `${actionsFor(enr)}`])).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#renderAdminRequestsTables-1", []);

    // Control de estados (todas las inscripciones, más recientes primero)
    const sorted = [...enrollmentsState].sort((a, b) => b.period.localeCompare(a.period) || b.requestDate.localeCompare(a.requestDate));
    document.getElementById('admin-requests-tbody').innerHTML = sorted.map(enr => {
        const options = (STATUS_TRANSITIONS[enr.status] || []);
        const select = options.length
            ? SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-2", [`${enr.id}`, `${options.map(o => SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#html-local-1", [`${o}`, `${getStatusActionLabel(enr, o)}`])).join('')}`, `${enr.status === 'Inscrito' && enr.period === SYSTEM_CONFIG.currentPeriod ? SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-3", [`${enr.id}`]) : ''}`])
            : SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#html-local-2", [`${enr.status === 'Baja' && enr.dropReason ? `Causa: ${escapeHTML(enr.dropReason)}` : 'Estado final'}`]);
        return SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-4", [`${escapeHTML(findStudent(enr.nc)?.name || enr.nc)}`, `${enr.nc}`, `${escapeHTML(enr.activityName)}`, `${escapeHTML(enr.group)}`, `${buildGroupTypeBadge(enr)}`, `${formatPeriod(enr.period)}`, `${STATUS_BADGES[enr.status]}`, `${enr.status}`, `${select}`]);
    }).join('');
}

/**
 * Texto de cada opción del selector de estado. En los selectivos, aprobar
 * la solicitud es "Aceptar en el selectivo" (estado_admicion_selectivos = Aceptado).
 */

// GUÍA: Consulta o preparación de obtener estado action etiqueta. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: enr, status.
function getStatusActionLabel(enr, status) {
    const selective = enr.groupType === GROUP_TYPES.SELECTIVO;
    if (status === 'Inscrito') return selective ? 'Aceptar en el selectivo' : 'Aprobar inscripción';
    if (status === 'Rechazado') return selective ? 'No aceptar en el selectivo' : 'Rechazar';
    if (status === 'Baja') return 'Dar de baja...';
    return `Marcar ${status}`;
}

/**
 * Cambia el estado de una inscripción validando las reglas del proceso (UC-04).
 * - Pendiente → Inscrito: requiere cupo disponible y ocupa un lugar.
 * - Inscrito → Acreditado: requiere calificación y asistencia mínimas.
 * - Inscrito → Baja: libera el lugar.
 * Se conserva el estado anterior en enr.history (UC-04 p9).
 * @param {string} enrollmentId
 * @param {string} newStatus
 */

// GUÍA: Auxiliar de change inscripción estado: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: enrollmentId, newStatus.
function changeEnrollmentStatus(enrollmentId, newStatus) {
    if (!newStatus || !requirePermission('inscripciones.validar')) return;
    const enr = findEnrollment(enrollmentId);
    if (!enr) return;

    const allowed = STATUS_TRANSITIONS[enr.status] || [];
    if (!allowed.includes(newStatus)) {
        notify(`❌ No se permite cambiar de "${enr.status}" a "${newStatus}".`);
        return;
    }

    // La baja siempre pide la causa (reporte de abandono)
    if (newStatus === 'Baja') {
        openDropForm(enrollmentId);
        return;
    }

    const act = findActivity(enr.activityId);

    if (newStatus === 'Inscrito') {
        if (!act) {
            notify('❌ La actividad ya no existe en el catálogo.');
            return;
        }
        if (act.taken >= act.capacity) {
            notify(`❌ El grupo ${act.name} · ${act.group} ya no tiene lugares disponibles.`);
            return;
        }
        // Solo una es válida por semestre: selectivo O extraescolar
        const other = enrollmentsState.find(e => e.nc === enr.nc && e.id !== enr.id && e.period === enr.period &&
            ROSTER_STATUSES.includes(e.status));
        if (other) {
            notify(`❌ El estudiante ya está en ${other.activityName}, grupo ${other.group}. Solo es válida una actividad por semestre (selectivo o extraescolar).`);
            return;
        }
        act.taken++;
    }

    if (newStatus === 'Acreditado') {
        const pct = getAttendancePct(enr);
        const problems = [];
        if (enr.finalGrade === null) problems.push('el docente aún no registra la calificación final');
        else if (enr.finalGrade < SYSTEM_CONFIG.passingGrade) problems.push(`la calificación ${enr.finalGrade} es menor a ${SYSTEM_CONFIG.passingGrade}`);
        if (pct === null || pct < SYSTEM_CONFIG.minAttendancePct) problems.push(`la asistencia es menor a ${SYSTEM_CONFIG.minAttendancePct}%`);
        if (problems.length) {
            notify(`❌ No se puede acreditar:\n• ${problems.join('\n• ')}`);
            return;
        }
    }

    if (newStatus === 'Rechazado' && !confirm('¿Rechazar esta solicitud de inscripción?')) return;

    enr.status = newStatus;
    enr.history.push({ status: newStatus, date: todayISO() });
    renderAll();
    logEvent('Cambio de estado', `${findStudent(enr.nc)?.name || enr.nc} · ${enr.activityName} ${enr.group} → ${newStatus}`);
    notify(`✅ Estatus actualizado a "${newStatus}".`);
}

/** Aprueba una solicitud desde el resumen. */

// GUÍA: Auxiliar de approve estudiante registration: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: enrollmentId.
function approveStudentRegistration(enrollmentId) {
    changeEnrollmentStatus(enrollmentId, 'Inscrito');
}

/** Rechaza una solicitud desde el resumen. */

// GUÍA: Auxiliar de reject estudiante registration: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: enrollmentId.
function rejectStudentRegistration(enrollmentId) {
    changeEnrollmentStatus(enrollmentId, 'Rechazado');
}

/** Inventario completo del almacén (solo Departamento). */

// GUÍA: Prepara la presentación de inventario tabla. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderInventoryTable() {
    document.getElementById('inventory-tbody').innerHTML = inventoryState.map(item => SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-5", [`${item.id}`, `${escapeHTML(item.name)}`, `${escapeHTML(item.category)}`, `${escapeHTML(item.discipline)}`, `${item.qty}`, `${item.loan}`, `${item.qty - item.loan}`, `${ITEM_STATUS_BADGES[item.status] || 'badge-neutral'}`, `${escapeHTML(item.status)}`, `${item.id}`])).join('');
    renderInventoryMovements();
}

/** Tabla de eventos del Departamento, con estado calculado automáticamente. */

// GUÍA: Prepara la presentación de admin eventos tabla. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderAdminEventsTable() {
    const tbody = document.getElementById('admin-events-tbody');
    const today = todayISO();
    const sorted = [...eventsState].sort((a, b) => b.start.localeCompare(a.start));

    tbody.innerHTML = sorted.length ? sorted.map(ev => {
        const status = getEventTemporalStatus(ev, today);
        const meta = EVENT_STATUS_META[status];
        const dateRange = ev.start === ev.end ? formatDate(ev.start) : `${formatDate(ev.start)} al ${formatDate(ev.end)}`;
        return SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#fragmento-6", [`${escapeHTML(ev.title)}`, `${EVENT_CATEGORY_BADGES[ev.category] || 'badge-info'}`, `${escapeHTML(ev.category)}`, `${dateRange}`, `${escapeHTML(ev.location)}`, `${ev.audience === 'Público' ? 'Público en general' : 'Solo estudiantes'}`, `${meta.badge}`, `${meta.text}`, `${ev.id}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/05-render-admin-requests-tables#renderAdminEventsTable-1", []);
}

/** Registra un evento nuevo (valida que la fecha de término no sea anterior). */

// GUÍA: Auxiliar de procesar crear evento: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: evt-start, evt-end, evt-title, evt-category, evt-audience, evt-time, evt-location, evt-description.
// Entradas: event.
function handleCreateEvent(event) {
    event.preventDefault();
    if (!requirePermission('eventos.gestionar')) return;

    const start = document.getElementById('evt-start').value;
    const end = document.getElementById('evt-end').value;
    if (end < start) {
        notify('❌ La fecha de término no puede ser anterior a la fecha de inicio.');
        return;
    }

    eventsState.push({
        id: generateNextId(eventsState, 'EVT-', 2),
        title: document.getElementById('evt-title').value.trim(),
        category: document.getElementById('evt-category').value,
        audience: document.getElementById('evt-audience').value,
        start,
        end,
        time: document.getElementById('evt-time').value.trim(),
        location: document.getElementById('evt-location').value.trim(),
        description: document.getElementById('evt-description').value.trim()
    });

    renderAll();
    closeModal('modal-event');
    event.target.reset();
    logEvent('Evento registrado', eventsState[eventsState.length - 1].title);
    notify('✅ Evento registrado. Se clasificará automáticamente según sus fechas.');
}

/** Elimina un evento. */

// GUÍA: Operación de eliminar evento. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Entradas: eventId.
function deleteEvent(eventId) {
    if (!requirePermission('eventos.gestionar')) return;
    if (confirm('¿Eliminar este evento?')) {
        logEvent('Evento eliminado', eventsState.find(ev => ev.id === eventId)?.title || eventId);
        eventsState = eventsState.filter(ev => ev.id !== eventId);
        renderAll();
    }
}

/**
 * Registra una actividad nueva (UC-01) validando cupo y fecha de cierre.
 */

// GUÍA: Auxiliar de procesar crear actividad: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/actividades.
// Entradas: event.
async function handleCreateActivity(event) {
    event.preventDefault();
    if(!event.currentTarget.reportValidity()) return;
    if (!requirePermission('actividades.gestionar')) return;
    const item=datosActividadForm();
    if (!item.periodoId) {notify('❌ Selecciona un periodo; créalo primero en Periodos y turnos.');return;}
    if (!item.capacity || item.capacity<1) {notify('❌ El cupo debe ser mayor a cero.');return;}
    try {
        const id=editingActivityId;
        await peticionSQL('/api/actividades'+(id?'/'+id:''),{
            method:id?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(item)});
        editingActivityId=null;
        await cargarActividadesSQL();renderAll();closeModal('modal-activity');event.target.reset();
        notify('✅ Actividad y grupo guardados en SQL Server.');
    } catch(e) {notify('❌ '+e.message);}
}

/** Color del estado físico del material (catálogo estado_articulo de la BD). */
const ITEM_STATUS_BADGES = { 'Bueno': 'badge-success', 'Regular': 'badge-warning', 'Malo': 'badge-danger', 'Requiere reemplazo': 'badge-danger' };

/**
 * Registra material nuevo en el inventario.
 */

// GUÍA: Auxiliar de procesar crear inventario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: inv-name, inv-category, inv-discipline, inv-qty, inv-status.
// Entradas: event.
function handleCreateInventory(event) {
    event.preventDefault();
    if (!requirePermission('inventario.gestionar')) return;

    const newItem = {
        id: generateNextId(inventoryState, 'MAT-', 2),
        name: document.getElementById('inv-name').value.trim(),
        category: document.getElementById('inv-category').value,
        discipline: document.getElementById('inv-discipline').value,
        qty: parseInt(document.getElementById('inv-qty').value, 10),
        loan: 0,
        status: document.getElementById('inv-status').value
    };

    inventoryState.push(newItem);
    renderAll();
    closeModal('modal-inventory');
    event.target.reset();
    notify('📦 Material agregado al inventario.');
}

/**
 * Elimina una actividad del catálogo. Las inscripciones conservan su
 * "foto" de datos, por lo que el historial de los estudiantes no se pierde.
 */

// GUÍA: Operación de eliminar actividad. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/actividades.
// Entradas: id.
async function deleteActivity(id) {
    if (!requirePermission('actividades.gestionar')) return;
    const act=findActivity(id);
    if (!act || !act.idSql) {notify('❌ No se encontró el grupo registrado en SQL Server.');return;}
    if (!confirm('¿Desactivar este grupo? Se conservará su historial.'))return;
    try {
        await peticionSQL('/api/actividades/'+act.idSql,{method:'DELETE'});
        await cargarActividadesSQL();renderAll();notify('✅ Grupo desactivado en SQL Server.');
    }catch(e){notify('❌ '+e.message);}
}