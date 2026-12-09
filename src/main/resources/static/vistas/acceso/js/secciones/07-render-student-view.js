/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Acceso e Invitados: mostrar estudiante view. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/acceso/js/secciones/07-render-student-view.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderStudentView, renderStudentActivitiesGrid, renderStudentHistory, isGradePublished, renderStudentCertificate, resetSqlTeacherState, loadTeacherGroups, loadTeacherGroupData, calcAttendancePct.
 * Segmentos API: /api/maestro/mis-grupos, /api/maestro/grupos/${idGrupo}/alumnos, /api/maestro/grupos/${idGrupo}/asistencias, /api/maestro/grupos/${idGrupo}/calificaciones, /api/maestro/grupos/${idGrupo}/rubrica.
 */




'use strict';


/** Dibuja todas las secciones del portal del estudiante. */

// GUÍA: Prepara la presentación de estudiante view. Los cambios visuales deben respetar identificadores y datos recibidos.
// Busca elementos: student-welcome, student-subtitle, student-credits.
function renderStudentView() {
    const student = findStudent(getCurrentStudentNc());
    if (student) {
        document.getElementById('student-welcome').innerText = `Hola, ${student.name}`;
        document.getElementById('student-subtitle').innerText = `Matrícula: ${student.nc} • ${student.career}`;
    }
    const credits = enrollmentsState.filter(e => e.nc === getCurrentStudentNc() && e.status === 'Acreditado').length;
    document.getElementById('student-credits').innerText = `${Math.min(credits, SYSTEM_CONFIG.requiredCredits)} / ${SYSTEM_CONFIG.requiredCredits} Liberados`;

    renderStudentActivitiesGrid();
    renderStudentHistory();
    renderStudentCertificate();
}

/**
 * Oferta de actividades para el estudiante (UC-02, UC-03): una tarjeta por
 * actividad con el botón de inscripción en cada grupo.
 */

// GUÍA: Prepara la presentación de estudiante actividades grid. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderStudentActivitiesGrid() {
    const grid = document.getElementById('student-activities-grid');
    const families = getActivityFamilies();
    grid.innerHTML = families.length
        ? buildCatalogSections(families, 'student') + FILTER_EMPTY_HTML
        : SGCCVistaHTML.render("vistas/acceso/secciones/07-render-student-view#renderStudentActivitiesGrid-1", []);
    filterStudentCards();
}

/** Historial y calificaciones del estudiante (UC-07, UC-09). */

// GUÍA: Prepara la presentación de estudiante historial. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderStudentHistory() {
    const tbody = document.getElementById('student-history-tbody');
    const records = enrollmentsState
        .filter(e => e.nc === getCurrentStudentNc())
        .sort((a, b) => b.period.localeCompare(a.period) || a.activityName.localeCompare(b.activityName));

    tbody.innerHTML = records.length ? records.map(enr => {
        const pct = getAttendancePct(enr);
        // Requisito 32 y UC-07 p7: la calificación se muestra cuando ya es oficial,
        // sin inventar un valor mientras tanto
        let grade = '<span class="muted">Pendiente</span>';
        if (enr.finalGrade !== null) {
            grade = isGradePublished(enr)
                ? `<strong style="color: var(--primary-600);">${enr.finalGrade} / 100</strong>`
                : '<span class="muted">En revisión</span>';
        }
        const canChange = enr.status === 'Inscrito' && enr.period === SYSTEM_CONFIG.currentPeriod;
        const actions = canChange
            ? SGCCVistaHTML.render("vistas/acceso/secciones/07-render-student-view#fragmento-1", [`${isEnrollmentWindowOpen() ? SGCCVistaHTML.render("vistas/acceso/secciones/07-render-student-view#fragmento-2", [`${enr.id}`]) : ''}`, `${enr.id}`])
            : '<span class="muted">—</span>';
        return SGCCVistaHTML.render("vistas/acceso/secciones/07-render-student-view#fragmento-3", [`${escapeHTML(enr.activityName)}`, `${escapeHTML(enr.group)}`, `${buildGroupTypeBadge(enr)}`, `${formatPeriod(enr.period)}`, `${buildScheduleChip(enr.schedule)}`, `${pct === null ? '—' : `<strong style="color: var(--success-600);">${pct}%</strong>`}`, `${grade}`, `${STATUS_BADGES[enr.status]}`, `${enr.status}`, `${actions}`]);
    }).join('') : SGCCVistaHTML.render("vistas/acceso/secciones/07-render-student-view#renderStudentHistory-1", []);
}

/** La calificación es oficial cuando la Secretaría la validó o ya hay estado final. */

// GUÍA: Comprobación de comprobar si calificación published. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: enr.
function isGradePublished(enr) {
    return enr.validated || ['Acreditado', 'No acreditado'].includes(enr.status);
}

/**
 * Constancia del estudiante. Si no tiene ninguna generada, se informa sin
 * inventar una constancia (UC-09 p7).
 */

// GUÍA: Prepara la presentación de estudiante constancia. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderStudentCertificate() {
    const toolbar = document.getElementById('student-certificate-toolbar');
    const container = document.getElementById('student-certificate-container');
    const certificates = enrollmentsState
        .filter(e => e.nc === getCurrentStudentNc() && e.constancia)
        .sort((a, b) => b.constancia.date.localeCompare(a.constancia.date));

    if (!certificates.length) {
        toolbar.innerHTML = '';
        container.innerHTML = SGCCVistaHTML.render("vistas/acceso/secciones/07-render-student-view#renderStudentCertificate-1", []);
        return;
    }

    if (!certificates.some(c => c.id === selectedStudentCertificateId)) {
        selectedStudentCertificateId = certificates[0].id;
    }

    const selector = certificates.length > 1
        ? SGCCVistaHTML.render("vistas/acceso/secciones/07-render-student-view#renderStudentCertificate-2", [`${certificates.map(c => `<option value="${c.id}" ${c.id === selectedStudentCertificateId ? 'selected' : ''}>${escapeHTML(c.activityName)} · ${formatPeriod(c.period)}</option>`).join('')}`])
        : '';

    toolbar.innerHTML = SGCCVistaHTML.render("vistas/acceso/secciones/07-render-student-view#renderStudentCertificate-3", [`${selector}`]);
    container.innerHTML = buildCertificateHTML(findEnrollment(selectedStudentCertificateId));
}

/* ==========================================================================
   10. VISTA DOCENTE
   ========================================================================== */

/** Grupo que el docente tiene seleccionado. */
let currentTeacherGroupId = null;
/** Copia editable de la rúbrica; solo se aplica al presionar "Guardar Rúbrica". */
let rubricDraft = [];
/** Actividad evaluable que se está calificando. */
let selectedTaskId = null;

// --- Estado SQL del módulo docente ---
let sqlTeacherGroups = null;       // null = no cargado | [] = vacío | [...] = cargado
let sqlTeacherRoster = {};         // { idGrupo: [...alumnos] }
let sqlAttendance = {};            // { idGrupo: [...registros asistencia] }
let sqlGrades = {};                // { idGrupo: { idInscripcion: {calificacion,...} } }
let sqlRubric = {};                // { idGrupo: [{id_rubrica, nombre_criterio, ponderacion, tipo_criterio},...] }
let sqlEvaluables = {};            // { idGrupo: [{id_evaluable, nombre_evaluable, id_rubrica,...},...] }
let sqlTaskGrades = {};            // { idGrupo: { id_evaluable: { id_inscripcion: calificacion } } }

/** Resetea el estado SQL al iniciar/cerrar sesión. */

// GUÍA: Auxiliar de restablecer SQL docente state: revisar la transformación de entradas y el resultado utilizado por el módulo.
function resetSqlTeacherState() {
    sqlTeacherGroups = null;
    sqlTeacherRoster = {};
    sqlAttendance = {};
    sqlGrades = {};
    sqlRubric = {};
    sqlEvaluables = {};
    sqlTaskGrades = {};
}

/** Carga los grupos del docente desde la API. */

// GUÍA: Consulta o preparación de cargar docente groups. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
async function loadTeacherGroups() {
    try {
        const r = await fetch('/api/maestro/mis-grupos', { credentials: 'same-origin' });
        if (r.ok) sqlTeacherGroups = await r.json();
    } catch (e) { console.error('loadTeacherGroups:', e); }
}

/** Carga estudiantes, asistencias, calificaciones, rúbrica, evaluables y calificaciones de tarea. */

// GUÍA: Consulta o preparación de cargar docente grupo datos. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: idGrupo.
async function loadTeacherGroupData(idGrupo) {
    try {
        const [rA, rAtt, rG, rRub, rEval, rTG] = await Promise.all([
            fetch(`/api/maestro/grupos/${idGrupo}/alumnos`, { credentials: 'same-origin' }),
            fetch(`/api/maestro/grupos/${idGrupo}/asistencias`, { credentials: 'same-origin' }),
            fetch(`/api/maestro/grupos/${idGrupo}/calificaciones`, { credentials: 'same-origin' }),
            fetch(`/api/maestro/grupos/${idGrupo}/rubrica`, { credentials: 'same-origin' }),
            fetch(`/api/maestro/grupos/${idGrupo}/evaluables`, { credentials: 'same-origin' }),
            fetch(`/api/maestro/grupos/${idGrupo}/calificaciones-tarea`, { credentials: 'same-origin' })
        ]);
        if (rA.ok)   sqlTeacherRoster[idGrupo] = await rA.json();
        if (rAtt.ok) sqlAttendance[idGrupo] = await rAtt.json();
        if (rG.ok) {
            const grades = await rG.json();
            sqlGrades[idGrupo] = {};
            grades.forEach(g => { sqlGrades[idGrupo][g.id_inscripcion] = g; });
        }
        if (rRub.ok) {
            sqlRubric[idGrupo] = await rRub.json();
            // Sync rubricDraft immediately so renderTeacherRubric shows correct data
            if (Number(idGrupo) === Number(currentTeacherGroupId)) resetRubricDraft(true);
        }
        if (rEval.ok) sqlEvaluables[idGrupo] = await rEval.json();
        if (rTG.ok) {
            const taskGrades = await rTG.json();
            sqlTaskGrades[idGrupo] = {};
            taskGrades.forEach(tg => {
                if (!sqlTaskGrades[idGrupo][tg.id_evaluable]) sqlTaskGrades[idGrupo][tg.id_evaluable] = {};
                sqlTaskGrades[idGrupo][tg.id_evaluable][tg.id_inscripcion] = tg.calificacion;
            });
        }
        renderTeacherView();
    } catch (e) { console.error('loadTeacherGroupData:', e); }
}

/** % de asistencia calculado desde los registros SQL. */

// GUÍA: Auxiliar de calcular asistencia pct: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: idGrupo, idInscripcion.
function calcAttendancePct(idGrupo, idInscripcion) {
    const records = (sqlAttendance[idGrupo] || []).filter(a => Number(a.id_inscripcion) === Number(idInscripcion));
    if (!records.length) return null;
    const present = records.filter(a => a.estado_asistencia === 'Presente').length;
    return Math.round(present / records.length * 100);
}

/** @returns {object[]} Grupos asignados al docente con sesión iniciada. */

// GUÍA: Consulta o preparación de obtener docente groups. Revisar los criterios de selección y el resultado que usa la función llamadora.
function getTeacherGroups() {
    // El Jefe de Departamento puede revisar cualquier grupo
    if (currentRole === 'departamento') return activitiesState;
    return activitiesState.filter(a => a.teacher === getCurrentTeacherName());
}

/** Selecciona el primer grupo del docente al iniciar y dispara la carga SQL. */

// GUÍA: Auxiliar de iniciar docente grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
function initTeacherGroup() {
    resetSqlTeacherState();
    if (currentRole === 'maestro' || currentRole === 'departamento') {
        loadTeacherGroups().then(() => {
            if (sqlTeacherGroups && sqlTeacherGroups.length) {
                currentTeacherGroupId = sqlTeacherGroups[0].id_grupo;
                resetRubricDraft(true);
                selectedTaskId = null;
                loadTeacherGroupData(currentTeacherGroupId);
                return;
            }
            // Sin grupos SQL: usa datos ficticios
            const groups = getTeacherGroups();
            const withStudents = groups.find(g => getGroupRoster(g.id).length);
            currentTeacherGroupId = (withStudents || groups[0])?.id || null;
            resetRubricDraft(true);
            selectedTaskId = null;
            renderTeacherView();
        });
        return;
    }
    const groups = getTeacherGroups();
    const withStudents = groups.find(g => getGroupRoster(g.id).length);
    currentTeacherGroupId = (withStudents || groups[0])?.id || null;
    resetRubricDraft(true);
    selectedTaskId = null;
}

/** Cambia el grupo seleccionado y recarga datos SQL. */

// GUÍA: Auxiliar de cambiar docente grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: groupId.
function switchTeacherGroup(groupId) {
    currentTeacherGroupId = Number(groupId);
    selectedTaskId = null;
    resetRubricDraft(true);
    if (sqlTeacherGroups) loadTeacherGroupData(currentTeacherGroupId);
    renderTeacherView();
}

/** Dibuja todas las pestañas del docente. */

// GUÍA: Prepara la presentación de docente view. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Busca elementos: teacher-group-selector, teacher-session-title, teacher-group-info.
function renderTeacherView() {
    const selector = document.getElementById('teacher-group-selector');

    if (sqlTeacherGroups) {
        // Modo SQL
        if (!sqlTeacherGroups.length) {
            selector.innerHTML = '<option>Sin grupos asignados</option>';
            document.getElementById('teacher-session-title').innerText = 'No existen grupos asignados';
            document.getElementById('teacher-group-info').innerText = '';
            ['teacher-students-tbody', 'teacher-rubric-tbody', 'teacher-tasks-tbody', 'teacher-grades-tbody', 'teacher-inventory-tbody']
                .forEach(id => { document.getElementById(id).innerHTML = ''; });
            applyCaptureLock();
            return;
        }
        selector.innerHTML = sqlTeacherGroups.map(g =>
            `<option value="${g.id_grupo}" ${Number(g.id_grupo) === Number(currentTeacherGroupId) ? 'selected' : ''}>${escapeHTML(g.nombre_actividad)} · ${escapeHTML(g.nombre_grupo)}</option>`
        ).join('');
        const act = sqlTeacherGroups.find(g => Number(g.id_grupo) === Number(currentTeacherGroupId));
        if (act) {
            document.getElementById('teacher-session-title').innerText = currentRole === 'departamento'
                ? `Estudiantes del grupo · ${act.docente_nombre || ''}` : 'Mis estudiantes';
            document.getElementById('teacher-group-info').innerText =
                `${act.nombre_actividad} · ${act.nombre_grupo}${act.horario_texto ? ' · ' + act.horario_texto : ''}`;
        }
        renderTeacherStudentsTable();
        renderTeacherRubric();
        renderTeacherTasks();
        renderTeacherGradesTable();
        renderTeacherInventory();
        applyCaptureLock();
        return;
    }

    // Fallback: datos ficticios
    const groups = getTeacherGroups();
    selector.innerHTML = groups.map(g =>
        `<option value="${g.id}" ${g.id === currentTeacherGroupId ? 'selected' : ''}>${escapeHTML(g.name)} - Grupo ${escapeHTML(g.group)}</option>`
    ).join('');

    if (!currentTeacherGroupId || !findActivity(currentTeacherGroupId)) {
        selector.innerHTML = '<option>Sin grupos asignados</option>';
        document.getElementById('teacher-session-title').innerText = 'No existen grupos asignados';
        document.getElementById('teacher-group-info').innerText = '';
        ['teacher-students-tbody', 'teacher-rubric-tbody', 'teacher-tasks-tbody', 'teacher-grades-tbody', 'teacher-inventory-tbody']
            .forEach(id => { document.getElementById(id).innerHTML = ''; });
        applyCaptureLock();
        return;
    }

    const act = findActivity(currentTeacherGroupId);
    document.getElementById('teacher-session-title').innerText = currentRole === 'departamento' ? `Estudiantes del grupo · ${act.teacher}` : 'Mis estudiantes';
    document.getElementById('teacher-group-info').innerText = `${act.name} · Grupo ${act.group} · ${act.schedule} · ${act.location}`;

    renderTeacherStudentsTable();
    renderTeacherRubric();
    renderTeacherTasks();
    renderTeacherGradesTable();
    renderTeacherInventory();
    applyCaptureLock();
}