/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 08 render teacher students table. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/08-render-teacher-students-table.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   computeFinalGrade, renderTeacherStudentsTable, renderAttendanceRecorder, renderAttendanceRows, updateAttendanceTableForDate, formatGradeBadge
 *   saveAttendanceAndGrades, saveAttendanceToAPI, resetRubricDraft
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   teacher-students-tbody, teacher-attendance-recorder, att-date-input, att-roster-tbody
 */




'use strict';


/* ---------- 10.1 Cálculo de calificación con la rúbrica ---------- */

/**
 * Calcula la calificación final de una inscripción con la rúbrica del grupo.
 * - Criterio 'asistencia': usa el % de asistencia acumulada.
 * - Criterio 'actividades': promedio de las actividades evaluables del criterio.
 * Si algún criterio no tiene datos, la final queda en null (Pendiente),
 * para no inventar un valor (UC-07 p7).
 * @param {string} groupId
 * @param {object} enr - Inscripción
 * @returns {{value: number|null, breakdown: Object<string, number|null>}}
 */

// GUÍA: Auxiliar de calcular final calificación: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: groupId, enr.
function computeFinalGrade(groupId, enr) {
    // SQL mode
    if (sqlTeacherGroups && sqlRubric[groupId] && sqlRubric[groupId].length) {
        const rubric = sqlRubric[groupId];
        const taskGradeMap = sqlTaskGrades[groupId] || {};
        const idInscripcion = enr.id_inscripcion;
        let total = 0;
        let complete = true;
        const breakdown = {};

        rubric.forEach(c => {
            let score = null;
            if ((c.tipo_criterio || 'actividades') === 'asistencia') {
                score = calcAttendancePct(groupId, idInscripcion);
            } else {
                const evForCriterion = (sqlEvaluables[groupId] || []).filter(ev => ev.id_rubrica === c.id_rubrica);
                const grades = evForCriterion
                    .map(ev => (taskGradeMap[ev.id_evaluable] || {})[idInscripcion])
                    .filter(v => v !== null && v !== undefined);
                score = grades.length ? grades.reduce((a, b) => a + Number(b), 0) / grades.length : null;
            }
            breakdown[c.id_rubrica] = score === null ? null : Math.round(score * 10) / 10;
            if (score === null) complete = false;
            else total += score * Number(c.ponderacion) / 100;
        });

        return { value: complete ? Math.round(total * 10) / 10 : null, breakdown };
    }

    // Fake data fallback
    const rubric = rubricsState[groupId] || [];
    if (!rubric.length) return { value: null, breakdown: {} };

    let total = 0;
    let complete = true;
    const breakdown = {};

    rubric.forEach(criterion => {
        let score = null;
        if (criterion.type === 'asistencia') {
            score = getAttendancePct(enr);
        } else {
            const grades = (tasksState[groupId] || [])
                .filter(t => t.criterionId === criterion.id)
                .map(t => t.grades[enr.id])
                .filter(v => typeof v === 'number');
            score = grades.length ? grades.reduce((a, b) => a + b, 0) / grades.length : null;
        }
        breakdown[criterion.id] = score === null ? null : Math.round(score * 10) / 10;
        if (score === null) complete = false;
        else total += score * criterion.weight / 100;
    });

    return { value: complete ? Math.round(total * 10) / 10 : null, breakdown };
}

/* ---------- 10.2 Lista de estudiantes y % de asistencia ---------- */

/**
 * Lista de estudiantes del grupo. Requisito 21: el pase de lista se hace en papel,
 * así que aquí solo se captura el % de asistencia final de cada estudiante.
 */

// GUÍA: Prepara la presentación de docente students tabla. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderTeacherStudentsTable() {
    const tbody = document.getElementById('teacher-students-tbody');

    // Modo SQL: usar roster de API
    if (sqlTeacherRoster[currentTeacherGroupId]) {
        const roster = sqlTeacherRoster[currentTeacherGroupId];
        if (!roster.length) {
            tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#renderTeacherStudentsTable-1", []);
            renderAttendanceRecorder([]);
            return;
        }
        tbody.innerHTML = roster.map(enr => {
            const pct = calcAttendancePct(currentTeacherGroupId, enr.id_inscripcion);
            const gradeData = sqlGrades[currentTeacherGroupId]?.[enr.id_inscripcion];
            const calificacion = gradeData?.calificacion ?? null;
            const pctBadge = pct === null
                ? '<span class="badge badge-info">Sin registros</span>'
                : SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#html-local-1", [`${pct >= SYSTEM_CONFIG.minAttendancePct ? 'badge-success' : 'badge-danger'}`, `${pct}`]);
            return SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#fragmento-1", [`${escapeHTML(enr.numero_control)}`, `${escapeHTML(enr.nombre)}`, `${escapeHTML(enr.carrera)}`, `${pctBadge}`, `${enr.id_inscripcion}`, `${calificacion !== null ? calificacion : ''}`]);
        }).join('');
        renderAttendanceRecorder(roster);
        return;
    }

    // Fallback: datos ficticios
    const roster = getGroupRoster(currentTeacherGroupId);
    if (!roster.length) {
        tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#renderTeacherStudentsTable-2", []);
        return;
    }
    tbody.innerHTML = roster.map(enr => {
        const student = findStudent(enr.nc);
        const pct = getAttendancePct(enr);
        const result = computeFinalGrade(currentTeacherGroupId, enr);
        const locked = Boolean(enr.constancia);
        return SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#fragmento-2", [`${enr.nc}`, `${escapeHTML(student?.name || enr.nc)}`, `${escapeHTML(student?.career || '—')}`, `${enr.id}`, `${pct ?? ''}`, `${locked ? 'disabled title="Con constancia emitida"' : ''}`, `${formatGradeBadge(result.value)}`, `${locked ? ' 🔒' : ''}`]);
    }).join('');
}

/** Dibuja el registrador de asistencia por fecha en el contenedor #teacher-attendance-recorder. */

// GUÍA: Prepara la presentación de asistencia recorder. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: roster.
function renderAttendanceRecorder(roster) {
    const container = document.getElementById('teacher-attendance-recorder');
    if (!container) return;
    if (!roster || !roster.length) {
        container.innerHTML = '';
        return;
    }
    const today = todayISO(); // La fecha local, no UTC, determina el día del formulario.
    container.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#renderAttendanceRecorder-1", [`${today}`, `${today}`, `${renderAttendanceRows(roster, today)}`]);
}

/** Genera las filas de la tabla de asistencia pre-populadas desde sqlAttendance para la fecha dada. */

// GUÍA: Prepara la presentación de asistencia filas. Los cambios visuales deben respetar identificadores y datos recibidos.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: roster, fecha.
function renderAttendanceRows(roster, fecha) {
    const groupId = currentTeacherGroupId;
    const records = (sqlAttendance[groupId] || []).filter(a => a.fecha_clase === fecha);
    const byEnr = {};
    records.forEach(a => { byEnr[String(a.id_inscripcion)] = a.estado_asistencia; });
    const opts = ['Presente', 'Ausente', 'Justificada'];
    return roster.map(enr => {
        const saved = byEnr[String(enr.id_inscripcion)];
        return SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#fragmento-3", [`${escapeHTML(enr.numero_control)}`, `${escapeHTML(enr.nombre)}`, `${enr.id_inscripcion}`, `${!saved ? 'selected' : ''}`, `${opts.map(o => SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#html-local-2", [`${o}`, `${saved === o ? 'selected' : ''}`, `${o}`])).join('')}`]);
    }).join('');
}

/** Actualiza las filas de asistencia al cambiar la fecha sin re-renderizar toda la tarjeta. */

// GUÍA: Operación de actualizar asistencia tabla for fecha. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Actualiza el marcado del navegador. Busca elementos: att-date-input, att-roster-tbody.
function updateAttendanceTableForDate() {
    const groupId = currentTeacherGroupId;
    const roster = sqlTeacherRoster[groupId];
    if (!roster || !roster.length) return;
    const fecha = document.getElementById('att-date-input')?.value;
    if (!fecha) return;
    const tbody = document.getElementById('att-roster-tbody');
    if (tbody) tbody.innerHTML = renderAttendanceRows(roster, fecha);
}

/** Badge de calificación: verde si aprueba, rojo si no, azul si está pendiente. */

// GUÍA: Auxiliar de formatear calificación badge: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: value.
function formatGradeBadge(value) {
    if (value === null) return '<span class="badge badge-info">Pendiente</span>';
    const cls = value >= SYSTEM_CONFIG.passingGrade ? 'badge-success' : 'badge-danger';
    return SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#html-local-3", [`${cls}`, `${value}`]);
}

/**
 * Guarda las calificaciones finales (UC-05, UC-06).
 * En modo SQL: llama PUT /api/maestro/inscripciones/{id}/calificacion por estudiante.
 * En modo fake: guarda en memoria.
 */

// GUÍA: Operación de guardar asistencia and calificaciones. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
async function saveAttendanceAndGrades() {
    if (!requirePermission('asistencia.registrar') || !requireCaptureOpen()) return;
    const groupId = currentTeacherGroupId;

    // Modo SQL
    if (sqlTeacherRoster[groupId]) {
        const roster = sqlTeacherRoster[groupId];
        if (!roster.length) { notify('⚠️ No hay estudiantes para capturar.'); return; }
        const errors = [];
        const values = [];
        roster.forEach(enr => {
            const raw = document.getElementById(`grade-sql-${enr.id_inscripcion}`)?.value?.trim();
            if (!raw) return;
            const n = Number(raw);
            if (!Number.isFinite(n) || n < 0 || n > 100) errors.push(enr.nombre);
            else values.push({ id_inscripcion: enr.id_inscripcion, calificacion: n });
        });
        if (errors.length) { notify(`❌ Calificación debe ser de 0 a 100. Revisa:\n• ${errors.join('\n• ')}`); return; }
        if (!values.length) { notify('⚠️ No hay calificaciones capturadas.'); return; }

        let ok = 0, fail = 0;
        for (const v of values) {
            try {
                const r = await fetch(`/api/maestro/inscripciones/${v.id_inscripcion}/calificacion`, {
                    method: 'PUT',
                    credentials: 'same-origin',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ calificacion: v.calificacion })
                });
                if (r.ok) ok++; else fail++;
            } catch { fail++; }
        }
        await loadTeacherGroupData(groupId);
        let msg = `Calificaciones guardadas: ${ok}`;
        if (fail) msg += `\nErrores al guardar: ${fail}`;
        notify(msg);
        return;
    }

    // Fallback: datos ficticios
    const roster = getGroupRoster(groupId);
    if (!roster.length) { notify('⚠️ No hay estudiantes para capturar.'); return; }
    const errors = [];
    const values = {};
    roster.forEach(enr => {
        if (enr.constancia) return;
        const raw = document.getElementById(`att-${enr.id}`).value.trim();
        if (raw === '') { values[enr.id] = null; return; }
        const n = Number(raw);
        if (!Number.isFinite(n) || n < 0 || n > 100) errors.push(findStudent(enr.nc)?.name || enr.nc);
        else values[enr.id] = Math.round(n);
    });
    if (errors.length) { notify(`❌ El % de asistencia debe ser de 0 a 100. Revisa:\n• ${errors.join('\n• ')}`); return; }

    let updated = 0, pending = 0, locked = 0;
    roster.forEach(enr => {
        if (enr.constancia) { locked++; return; }
        enr.attendancePct = values[enr.id];
        const result = computeFinalGrade(groupId, enr);
        if (result.value === null) { pending++; return; }
        if (enr.finalGrade !== result.value) enr.validated = false;
        enr.finalGrade = result.value;
        updated++;
    });
    renderAll();
    let message = `Asistencia y calificaciones guardadas.\n\n• Calificaciones finales actualizadas: ${updated}`;
    if (pending) message += `\n• Pendientes por falta de datos de la rúbrica: ${pending}`;
    if (locked) message += `\n• Sin cambios por tener constancia emitida: ${locked}`;
    logEvent(isGradeCaptureOpen() ? 'Calificaciones' : 'Corrección de calificaciones', `${findActivity(groupId)?.name} ${findActivity(groupId)?.group} · ${updated} actualizadas`);
    notify(message);
}

/** Guarda el pase de lista de una fecha desde el registrador de asistencia. */

// GUÍA: Operación de guardar asistencia to API. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
async function saveAttendanceToAPI() {
    const groupId = currentTeacherGroupId;
    const roster = sqlTeacherRoster[groupId];
    if (!roster || !roster.length) { notify('⚠️ No hay estudiantes para registrar.'); return; }
    const dateInput = document.getElementById('att-date-input');
    const fecha = dateInput?.value;
    if (!fecha) { notify('⚠️ Selecciona una fecha.'); return; }

    const registros = roster
        .map(enr => ({
            id_inscripcion: enr.id_inscripcion,
            estado: document.getElementById(`att-status-${enr.id_inscripcion}`)?.value || ''
        }))
        .filter(r => r.estado !== '');
    if (!registros.length) { notify('⚠️ Selecciona al menos un estado de asistencia para guardar.'); return; }

    try {
        const r = await fetch(`/api/maestro/grupos/${groupId}/asistencias`, {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fecha, registros })
        });
        const data = await r.json();
        if (r.ok) {
            notify(`Pase de lista guardado (${fecha}).\nInsertados: ${data.insertados}, Actualizados: ${data.actualizados}`);
            await loadTeacherGroupData(groupId);
        } else {
            notify(`❌ Error al guardar: ${data.mensaje || 'Error desconocido'}`);
        }
    } catch (e) {
        notify(`❌ Error de red: ${e.message}`);
    }
}

/* ---------- 10.3 Rúbrica propia del docente ---------- */

/**
 * Restaura la copia editable con la rúbrica guardada del grupo.
 * @param {boolean} [silent] - true para no volver a dibujar
 */

// GUÍA: Auxiliar de restablecer rúbrica draft: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: silent.
function resetRubricDraft(silent) {
    const groupId = currentTeacherGroupId;
    if (sqlRubric[groupId] && sqlRubric[groupId].length) {
        rubricDraft = sqlRubric[groupId].map(c => ({
            id: c.id_rubrica,
            name: c.nombre_criterio,
            type: c.tipo_criterio || 'actividades',
            weight: Number(c.ponderacion),
            description: c.descripcion || ''
        }));
    } else {
        const saved = rubricsState[groupId] || [];
        rubricDraft = saved.map(c => ({ ...c }));
    }
    if (!silent) renderTeacherRubric();
}