/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 10 open task grading. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/10-open-task-grading.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   openTaskGrading, closeTaskGrading, renderTaskGradingPanel, saveTaskGrades, renderTeacherGradesTable, renderTeacherInventory
 *   renderPublicActivitiesGrid, buildCertificateHTML, openModal, closeModal, getPasswordIssues
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   teacher-task-grading-panel, teacher-task-grading-title, teacher-task-grading-tbody, teacher-grades-thead
 *   teacher-grades-tbody, teacher-inventory-tbody, teacher-inventory-title
 */




'use strict';


/** Abre el panel para capturar calificaciones de una actividad. */

// GUÍA: Control de acceso a la interfaz o flujo: abrir tarea grading. Conservar el contexto y los identificadores utilizados.
// Busca elementos: teacher-task-grading-panel.
// Entradas: taskId.
function openTaskGrading(taskId) {
    selectedTaskId = sqlTeacherGroups ? Number(taskId) : taskId;
    renderTaskGradingPanel();
    document.getElementById('teacher-task-grading-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Cierra el panel de captura. */

// GUÍA: Control de acceso a la interfaz o flujo: cerrar tarea grading. Conservar el contexto y los identificadores utilizados.
function closeTaskGrading() {
    selectedTaskId = null;
    renderTaskGradingPanel();
}

/** Dibuja el panel de captura con un campo por estudiante. */

// GUÍA: Prepara la presentación de tarea grading panel. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderTaskGradingPanel() {
    const panel = document.getElementById('teacher-task-grading-panel');
    const groupId = currentTeacherGroupId;

    // SQL mode
    if (sqlTeacherGroups && sqlEvaluables[groupId]) {
        const task = (sqlEvaluables[groupId] || []).find(ev => ev.id_evaluable === selectedTaskId);
        if (!task) { panel.classList.add('hidden'); return; }
        panel.classList.remove('hidden');
        document.getElementById('teacher-task-grading-title').innerText = `Calificar: ${task.nombre_evaluable}`;

        const roster = sqlTeacherRoster[groupId] || [];
        const gradesForTask = (sqlTaskGrades[groupId] || {})[task.id_evaluable] || {};
        document.getElementById('teacher-task-grading-tbody').innerHTML = roster.length ? roster.map(enr => SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#fragmento-1", [`${escapeHTML(enr.numero_control)}`, `${escapeHTML(enr.nombre)}`, `${enr.id_inscripcion}`, `${gradesForTask[enr.id_inscripcion] ?? ''}`])).join('')
            : SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTaskGradingPanel-1", []);
        return;
    }

    // Fake data fallback
    const task = (tasksState[groupId] || []).find(t => t.id === selectedTaskId);
    if (!task) { panel.classList.add('hidden'); return; }
    panel.classList.remove('hidden');
    document.getElementById('teacher-task-grading-title').innerText = `Calificar: ${task.name}`;

    const roster = getGroupRoster(groupId);
    document.getElementById('teacher-task-grading-tbody').innerHTML = roster.length ? roster.map(enr => SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#fragmento-2", [`${enr.nc}`, `${escapeHTML(findStudent(enr.nc)?.name || enr.nc)}`, `${enr.id}`, `${task.grades[enr.id] ?? ''}`])).join('')
        : SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTaskGradingPanel-2", []);
}

/**
 * Guarda las calificaciones de la actividad. Valida el rango 0-100 y, si
 * hay algún valor inválido, no guarda nada (UC-06 p6).
 */

// GUÍA: Operación de guardar tarea calificaciones. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
async function saveTaskGrades() {
    if (!requireCaptureOpen()) return;
    if (!requirePermission('calificaciones.registrar')) return;

    const groupId = currentTeacherGroupId;

    // SQL mode
    if (sqlTeacherGroups && sqlEvaluables[groupId]) {
        const task = (sqlEvaluables[groupId] || []).find(ev => ev.id_evaluable === selectedTaskId);
        if (!task) return;

        const roster = sqlTeacherRoster[groupId] || [];
        const registros = [];
        const errors = [];

        roster.forEach(enr => {
            const raw = document.getElementById(`task-grade-${enr.id_inscripcion}`)?.value.trim();
            if (!raw) return;
            const value = Number(raw);
            if (isNaN(value) || value < 0 || value > 100) {
                errors.push(enr.nombre);
            } else {
                registros.push({ id_inscripcion: enr.id_inscripcion, calificacion: value });
            }
        });

        if (errors.length) {
            notify(`❌ Calificación fuera del rango 0 a 100 para:\n• ${errors.join('\n• ')}\n\nNo se guardó ningún cambio.`);
            return;
        }

        try {
            const r = await fetch(`/api/maestro/evaluables/${task.id_evaluable}/calificaciones`, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(registros)
            });
            if (!r.ok) {
                const err = await r.json().catch(() => ({}));
                notify(`❌ Error al guardar calificaciones: ${err.mensaje || r.status}`);
                return;
            }
            await loadTeacherGroupData(groupId);
            notify(`✅ Calificaciones de "${task.nombre_evaluable}" guardadas en SQL Server.`);
        } catch (e) {
            notify('❌ Error de conexión al guardar calificaciones de tarea.');
        }
        return;
    }

    // Fake data fallback
    const task = (tasksState[groupId] || []).find(t => t.id === selectedTaskId);
    if (!task) return;

    const roster = getGroupRoster(groupId);
    const newGrades = {};
    const errors = [];

    roster.forEach(enr => {
        const raw = document.getElementById(`task-grade-${enr.id}`)?.value.trim();
        if (raw === '') return;
        const value = Number(raw);
        if (isNaN(value) || value < 0 || value > 100) {
            errors.push(findStudent(enr.nc)?.name || enr.nc);
        } else {
            newGrades[enr.id] = value;
        }
    });

    if (errors.length) {
        notify(`❌ Calificación fuera del rango 0 a 100 para:\n• ${errors.join('\n• ')}\n\nNo se guardó ningún cambio.`);
        return;
    }

    task.grades = newGrades;
    renderTeacherView();
    logEvent('Calificaciones de actividad', `${task.name} · ${findActivity(groupId)?.name} ${findActivity(groupId)?.group}`);
    notify(`✅ Calificaciones de "${task.name}" guardadas.\n\nRecuerda presionar "Guardar Asistencia y Notas" en Pase de Lista para enviar la calificación final.`);
}

/* ---------- 10.5 Concentrado de calificaciones ---------- */

/** Tabla de estudiantes por criterio con la calificación final calculada. */

// GUÍA: Prepara la presentación de docente calificaciones tabla. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderTeacherGradesTable() {
    const groupId = currentTeacherGroupId;

    // SQL mode
    if (sqlTeacherGroups && sqlRubric[groupId]) {
        const rubric = sqlRubric[groupId];
        const roster = sqlTeacherRoster[groupId] || [];

        document.getElementById('teacher-grades-thead').innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTeacherGradesTable-1", [`${rubric.map(c => SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#html-local-1", [`${escapeHTML(c.nombre_criterio)}`, `${c.ponderacion}`])).join('')}`]);

        document.getElementById('teacher-grades-tbody').innerHTML = roster.length ? roster.map(enr => {
            const result = computeFinalGrade(groupId, enr);
            return SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#fragmento-3", [`${escapeHTML(enr.numero_control)}`, `${escapeHTML(enr.nombre)}`, `${rubric.map(c => SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#html-local-2", [`${result.breakdown[c.id_rubrica] ?? '<span style="color: var(--slate-400);">—</span>'}`])).join('')}`, `${formatGradeBadge(result.value)}`]);
        }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTeacherGradesTable-2", [`${rubric.length + 3}`]);
        return;
    }

    // Fake data fallback
    const rubric = rubricsState[groupId] || [];
    const roster = getGroupRoster(groupId);

    document.getElementById('teacher-grades-thead').innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTeacherGradesTable-3", [`${rubric.map(c => SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#html-local-3", [`${escapeHTML(c.name)}`, `${c.weight}`])).join('')}`]);

    document.getElementById('teacher-grades-tbody').innerHTML = roster.length ? roster.map(enr => {
        const result = computeFinalGrade(groupId, enr);
        return SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#fragmento-4", [`${enr.nc}`, `${escapeHTML(findStudent(enr.nc)?.name || enr.nc)}`, `${rubric.map(c => SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#html-local-4", [`${result.breakdown[c.id] ?? '<span style="color: var(--slate-400);">—</span>'}`])).join('')}`, `${formatGradeBadge(result.value)}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTeacherGradesTable-4", [`${rubric.length + 3}`]);
}

/* ---------- 10.6 Inventario de la disciplina ---------- */

/**
 * Muestra solo el material cuya disciplina coincide con la del grupo
 * seleccionado (ej. Voleibol → balones, red y rodilleras de voleibol).
 */

// GUÍA: Prepara la presentación de docente inventario. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderTeacherInventory() {
    const act = findActivity(currentTeacherGroupId);
    const tbody = document.getElementById('teacher-inventory-tbody');
    if (!act) {
        tbody.innerHTML = '';
        return;
    }

    document.getElementById('teacher-inventory-title').innerText = `Material de ${act.discipline}`;
    const items = inventoryState.filter(item => item.discipline === act.discipline);

    tbody.innerHTML = items.length ? items.map(item => SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#fragmento-5", [`${item.id}`, `${escapeHTML(item.name)}`, `${item.qty}`, `${item.loan}`, `${item.qty - item.loan}`, `${ITEM_STATUS_BADGES[item.status] || 'badge-neutral'}`, `${escapeHTML(item.status)}`])).join('')
        : SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTeacherInventory-1", [`${escapeHTML(act.discipline)}`]);
}

/* ==========================================================================
   11. VISTA INVITADO
   ========================================================================== */

/** Catálogo público de actividades (solo consulta) con logo y galería. */

function renderPublicActivitiesGrid() {
    filterCatalogCards();
}

/* ==========================================================================
   12. CONSTANCIAS (PLANTILLA IMPRIMIBLE)
   ========================================================================== */

/**
 * Genera el HTML de la constancia con los datos de la inscripción.
 * Incluye actividad, grupo, días y horario, periodo, calificación y asistencia.
 * @param {object} enr - Inscripción con constancia
 * @returns {string}
 */

// GUÍA: Auxiliar de construir constancia HTML: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: enr.
function buildCertificateHTML(enr) {
    const student = findStudent(enr.nc);
    const name = (student?.name || enr.nc).toUpperCase();
    const pct = getAttendancePct(enr);
    return SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#buildCertificateHTML-1", [`${escapeHTML(name)}`, `${enr.nc}`, `${escapeHTML(enr.activityName)}`, `${escapeHTML(enr.group)}`, `${escapeHTML(enr.schedule)}`, `${formatPeriod(enr.period)}`, `${enr.finalGrade}`, `${pct}`, `${formatLongDate(enr.constancia.date)}`, `${enr.constancia.folio}`]);
}

/* ==========================================================================
   13. MODALES
   ========================================================================== */

// GUÍA: Control de acceso a la interfaz o flujo: abrir modal. Conservar el contexto y los identificadores utilizados.
// Entradas: modalId.
function openModal(modalId) {
    document.getElementById(modalId).classList.remove('hidden');
}


// GUÍA: Control de acceso a la interfaz o flujo: cerrar modal. Conservar el contexto y los identificadores utilizados.
// Entradas: modalId.
function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

/* ==========================================================================
   14. REPORTES EN TABLAS
   Los reportes ya no usan gráficas: son tablas que se descargan en Excel
   (js/excel.js) o PDF. El código está en la sección 23.9.
   ========================================================================== */

/* ==========================================================================
   15. VALIDACIÓN DE FORMULARIOS
   Reglas reutilizables. Cada campo muestra su error debajo de él, en rojo,
   y en verde cuando es correcto. Se valida al salir del campo y al enviar.
   ========================================================================== */
const NAME_PATTERN = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]{2,60}$/;
const SURNAME_PATTERN = /^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NC_PATTERN = /^\d{8}$/;
const USERNAME_PATTERN = /^[A-Za-z0-9._]{4,20}$/;

/**
 * Requisitos de contraseña que no se cumplen.
 * @param {string} password
 * @returns {Array<'length'|'upper'|'lower'|'number'>}
 */

// GUÍA: Consulta o preparación de obtener contraseña issues. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: password.
function getPasswordIssues(password) {
    const issues = [];
    if (password.length < 10) issues.push('length');
    if (!/[A-ZÁÉÍÓÚÑ]/.test(password)) issues.push('upper');
    if (!/[a-záéíóúñ]/.test(password)) issues.push('lower');
    if (!/\d/.test(password)) issues.push('number');
    return issues;
}