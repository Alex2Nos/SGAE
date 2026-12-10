/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 09 render teacher rubric. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/09-render-teacher-rubric.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderTeacherRubric, updateRubricTotal, updateRubricDraft, getTasksForCriterion, addRubricCriterion, removeRubricCriterion
 *   saveRubric, renderTeacherTasks, handleCreateTask, deleteTask
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   teacher-rubric-tbody, teacher-rubric-bar, teacher-rubric-status, teacher-rubric-total
 *   task-criterion, teacher-tasks-tbody, task-name
 */




'use strict';


/** Dibuja la rúbrica editable y el indicador del total. */

// GUÍA: Prepara la presentación de docente rúbrica. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderTeacherRubric() {
    const tbody = document.getElementById('teacher-rubric-tbody');

    tbody.innerHTML = rubricDraft.length ? rubricDraft.map((c, idx) => {
        const linkedTasks = getTasksForCriterion(c.id);
        const canChangeType = linkedTasks.length === 0;
        const typeNote = !canChangeType
            ? SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#html-local-1", [`${linkedTasks.length}`, `${linkedTasks.length > 1 ? 'es' : ''}`, `${linkedTasks.length > 1 ? 's' : ''}`])
            : '';
        return SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#fragmento-1", [`${escapeHTML(c.name)}`, `${idx}`, `${escapeHTML(c.description || '')}`, `${idx}`, `${idx}`, `${!canChangeType ? 'disabled title="Elimina las actividades vinculadas antes de cambiar el tipo"' : ''}`, `${c.type === 'actividades' ? 'selected' : ''}`, `${c.type === 'asistencia' ? 'selected' : ''}`, `${typeNote}`, `${c.weight}`, `${idx}`, `${idx}`, `${!canChangeType ? 'disabled title="Elimina primero las actividades vinculadas"' : ''}`]);
    }).join('')
        : SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#renderTeacherRubric-1", []);

    updateRubricTotal();
}

/** Actualiza la barra y el texto del total de la rúbrica. */

// GUÍA: Operación de actualizar rúbrica total. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Busca elementos: teacher-rubric-bar, teacher-rubric-status, teacher-rubric-total.
function updateRubricTotal() {
    const total = rubricDraft.reduce((sum, c) => sum + (Number(c.weight) || 0), 0);
    const bar = document.getElementById('teacher-rubric-bar');
    const status = document.getElementById('teacher-rubric-status');

    document.getElementById('teacher-rubric-total').innerText = `${total}%`;
    bar.style.width = `${Math.min(total, 100)}%`;
    bar.style.backgroundColor = total === 100 ? 'var(--success-600)' : 'var(--warning-600)';

    if (total === 100) status.innerText = '✓ Rúbrica completa';
    else if (total < 100) status.innerText = `Faltan ${100 - total}% para completar la rúbrica`;
    else status.innerText = `La rúbrica excede por ${total - 100}%`;
}

/**
 * Modifica un campo de la rúbrica en edición.
 * No permite cambiar a "asistencia" un criterio que ya tiene actividades.
 */

// GUÍA: Operación de actualizar rúbrica draft. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Entradas: idx, field, value.
function updateRubricDraft(idx, field, value) {
    const criterion = rubricDraft[idx];
    if (!criterion) return;

    if (field === 'type' && value === 'asistencia' && getTasksForCriterion(criterion.id).length) {
        notify('⚠️ Este criterio ya tiene actividades evaluables. Elimínalas antes de cambiarlo a asistencia.');
        renderTeacherRubric();
        return;
    }

    criterion[field] = field === 'weight' ? Number(value) : value;
    if (field === 'weight') updateRubricTotal();
}

/** @returns {object[]} Actividades del grupo actual que pertenecen a un criterio. */

// GUÍA: Consulta o preparación de obtener tasks for criterion. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: criterionId.
function getTasksForCriterion(criterionId) {
    if (sqlTeacherGroups && sqlEvaluables[currentTeacherGroupId]) {
        return (sqlEvaluables[currentTeacherGroupId] || []).filter(ev => ev.id_rubrica === criterionId);
    }
    return (tasksState[currentTeacherGroupId] || []).filter(t => t.criterionId === criterionId);
}

/** Agrega un criterio vacío a la rúbrica en edición. */

// GUÍA: Auxiliar de add rúbrica criterion: revisar la transformación de entradas y el resultado utilizado por el módulo.
function addRubricCriterion() {
    if (!requireCaptureOpen()) return;
    if (!requirePermission('rubrica.gestionar')) return;
    rubricDraft.push({ id: `CR${Date.now()}`, name: '', type: 'actividades', weight: 0, description: '' });
    renderTeacherRubric();
}

/** Quita un criterio si no tiene actividades evaluables asociadas. */

// GUÍA: Auxiliar de retirar rúbrica criterion: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: idx.
function removeRubricCriterion(idx) {
    if (!requireCaptureOpen()) return;
    const criterion = rubricDraft[idx];
    if (!criterion) return;
    if (getTasksForCriterion(criterion.id).length) {
        notify('⚠️ No se puede quitar: este criterio tiene actividades evaluables. Elimínalas primero.');
        return;
    }
    rubricDraft.splice(idx, 1);
    renderTeacherRubric();
}

/**
 * Guarda la rúbrica validando: nombres completos, porcentajes de 1 a 100,
 * un solo criterio de asistencia y suma exacta de 100%.
 */

// GUÍA: Operación de guardar rúbrica. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
async function saveRubric() {
    if (!requireCaptureOpen()) return;
    if (!requirePermission('rubrica.gestionar')) return;
    const errors = [];
    const total = rubricDraft.reduce((sum, c) => sum + (Number(c.weight) || 0), 0);

    if (!rubricDraft.length) errors.push('Agrega al menos un criterio.');
    if (rubricDraft.some(c => !c.name.trim())) errors.push('Todos los criterios deben tener nombre.');
    if (rubricDraft.some(c => !Number.isInteger(c.weight) || c.weight < 1 || c.weight > 100)) errors.push('Cada porcentaje debe ser un número entero de 1 a 100.');
    if (rubricDraft.filter(c => c.type === 'asistencia').length > 1) errors.push('Solo puede haber un criterio de asistencia.');
    if (total !== 100) errors.push(`La suma de porcentajes es ${total}% y debe ser 100%.`);

    if (errors.length) {
        notify(`❌ No se puede guardar la rúbrica:\n• ${errors.join('\n• ')}`);
        return;
    }

    // SQL mode
    if (sqlTeacherGroups) {
        try {
            const payload = rubricDraft.map(c => ({
                id: (typeof c.id === 'number' && Number.isInteger(c.id)) ? c.id : null,
                nombre_criterio: c.name.trim(),
                ponderacion: c.weight,
                tipo_criterio: c.type,
                descripcion: c.descripcion || null
            }));
            const r = await fetch(`/api/maestro/grupos/${currentTeacherGroupId}/rubrica`, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!r.ok) {
                const err = await r.json().catch(() => ({}));
                notify(`❌ Error al guardar la rúbrica: ${err.mensaje || r.status}`);
                return;
            }
            await loadTeacherGroupData(currentTeacherGroupId);
            notify('✅ Rúbrica guardada en SQL Server. Las calificaciones se recalcularon.');
            return;
        } catch (e) {
            notify('❌ Error de conexión al guardar la rúbrica.');
            return;
        }
    }

    // Fake data fallback
    rubricsState[currentTeacherGroupId] = rubricDraft.map(c => ({ ...c, name: c.name.trim() }));
    resetRubricDraft(true);
    renderAll();
    logEvent('Rúbrica', `${findActivity(currentTeacherGroupId)?.name} ${findActivity(currentTeacherGroupId)?.group}`);
    notify('✅ Rúbrica guardada. Las calificaciones se recalcularon con los nuevos porcentajes.');
}

/* ---------- 10.4 Actividades evaluables (solo nombre y calificación) ---------- */

/** Lista de actividades evaluables y el selector de criterios. */

// GUÍA: Prepara la presentación de docente tasks. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderTeacherTasks() {
    const groupId = currentTeacherGroupId;
    const criterionSelect = document.getElementById('task-criterion');

    // SQL mode
    if (sqlTeacherGroups && sqlRubric[groupId]) {
        const rubric = sqlRubric[groupId];
        const evaluables = sqlEvaluables[groupId] || [];
        const roster = sqlTeacherRoster[groupId] || [];
        const taskGradeMap = sqlTaskGrades[groupId] || {};

        const activityCriteria = rubric.filter(c => (c.tipo_criterio || 'actividades') === 'actividades');
        criterionSelect.innerHTML = activityCriteria.length
            ? activityCriteria.map(c => SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#html-local-2", [`${c.id_rubrica}`, `${escapeHTML(c.nombre_criterio)}`, `${c.ponderacion}`])).join('')
            : SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#renderTeacherTasks-1", []);

        const tbody = document.getElementById('teacher-tasks-tbody');
        if (!evaluables.length) {
            tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#renderTeacherTasks-2", []);
        } else {
            // Group evaluables by criterion
            const byCriterion = {};
            evaluables.forEach(ev => {
                const key = ev.id_rubrica ?? '__none__';
                if (!byCriterion[key]) byCriterion[key] = [];
                byCriterion[key].push(ev);
            });
            let rows = '';
            Object.entries(byCriterion).forEach(([key, evList]) => {
                const criterion = key === '__none__' ? null : rubric.find(c => String(c.id_rubrica) === String(key));
                rows += SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#fragmento-2", [`${criterion ? `${escapeHTML(criterion.nombre_criterio)} · ${criterion.ponderacion}% · ${criterion.tipo_criterio === 'asistencia' ? 'Asistencia' : 'Promedio de actividades'}` : '(sin criterio asignado)'}`]);
                evList.forEach(ev => {
                    const gradesForEv = taskGradeMap[ev.id_evaluable] || {};
                    const gradedCount = Object.keys(gradesForEv).length;
                    const values = Object.values(gradesForEv).filter(v => v !== null && v !== undefined);
                    const avg = values.length ? Math.round(values.reduce((s, v) => s + Number(v), 0) / values.length * 10) / 10 : null;
                    rows += SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#fragmento-3", [`${escapeHTML(ev.nombre_evaluable)}`, `${criterion ? escapeHTML(criterion.nombre_criterio) : '—'}`, `${gradedCount}`, `${roster.length}`, `${avg === null ? '<span style="color:var(--slate-400)">—</span>' : avg}`, `${ev.id_evaluable}`, `${ev.id_evaluable}`]);
                });
            });
            tbody.innerHTML = rows;
        }

        renderTaskGradingPanel();
        return;
    }

    // Fake data fallback
    const rubric = rubricsState[groupId] || [];
    const tasks = tasksState[groupId] || [];
    const roster = getGroupRoster(groupId);

    const activityCriteria = rubric.filter(c => c.type === 'actividades');
    criterionSelect.innerHTML = activityCriteria.length
        ? activityCriteria.map(c => SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#html-local-3", [`${c.id}`, `${escapeHTML(c.name)}`, `${c.weight}`])).join('')
        : SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#renderTeacherTasks-3", []);

    const tbody = document.getElementById('teacher-tasks-tbody');
    tbody.innerHTML = tasks.length ? tasks.map(task => {
        const criterion = rubric.find(c => c.id === task.criterionId);
        const graded = roster.filter(enr => typeof task.grades[enr.id] === 'number');
        const avg = graded.length ? Math.round(graded.reduce((s, enr) => s + task.grades[enr.id], 0) / graded.length * 10) / 10 : null;
        return SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#fragmento-4", [`${escapeHTML(task.name)}`, `${criterion ? `${escapeHTML(criterion.name)} · ${criterion.weight}%` : '—'}`, `${graded.length}`, `${roster.length}`, `${avg === null ? '—' : avg}`, `${task.id}`, `${task.id}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#renderTeacherTasks-4", []);

    renderTaskGradingPanel();
}

/** Registra una actividad evaluable nueva. */

// GUÍA: Auxiliar de procesar crear tarea: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: event.
async function handleCreateTask(event) {
    event.preventDefault();
    if (!requireCaptureOpen()) return;
    if (!requirePermission('calificaciones.registrar')) return;

    const name = document.getElementById('task-name').value.trim();
    const criterionId = document.getElementById('task-criterion').value;
    if (!criterionId) {
        notify('⚠️ Agrega primero un criterio de tipo "Promedio de actividades" en tu rúbrica.');
        return;
    }

    // SQL mode
    if (sqlTeacherGroups) {
        try {
            const r = await fetch(`/api/maestro/grupos/${currentTeacherGroupId}/evaluables`, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre_evaluable: name, id_rubrica: Number(criterionId) })
            });
            if (!r.ok) {
                const err = await r.json().catch(() => ({}));
                notify(`❌ Error al crear la actividad: ${err.mensaje || r.status}`);
                return;
            }
            const data = await r.json();
            event.target.reset();
            selectedTaskId = data.id_evaluable;
            await loadTeacherGroupData(currentTeacherGroupId);
        } catch (e) {
            notify('❌ Error de conexión al crear la actividad.');
        }
        return;
    }

    // Fake data fallback
    const groupId = currentTeacherGroupId;
    if (!tasksState[groupId]) tasksState[groupId] = [];
    const allTasks = Object.values(tasksState).flat();
    const newTask = { id: generateNextId(allTasks, 'T', 1), name, criterionId, grades: {} };
    tasksState[groupId].push(newTask);

    event.target.reset();
    selectedTaskId = newTask.id;
    renderTeacherView();
}

/** Elimina una actividad evaluable y sus calificaciones. */

// GUÍA: Operación de eliminar tarea. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: taskId.
async function deleteTask(taskId) {
    if (!requireCaptureOpen()) return;
    if (!requirePermission('calificaciones.registrar')) return;
    if (!confirm('¿Desactivar esta actividad? Si tiene calificaciones registradas, el historial se conservará.')) return;

    // SQL mode
    if (sqlTeacherGroups) {
        try {
            const r = await fetch(`/api/maestro/evaluables/${taskId}`, {
                method: 'DELETE',
                credentials: 'same-origin'
            });
            if (!r.ok) {
                const err = await r.json().catch(() => ({}));
                notify(`❌ No se puede eliminar: ${err.mensaje || r.status}`);
                return;
            }
            if (selectedTaskId === taskId) selectedTaskId = null;
            await loadTeacherGroupData(currentTeacherGroupId);
        } catch (e) {
            notify('❌ Error de conexión al eliminar la actividad.');
        }
        return;
    }

    // Fake data fallback
    tasksState[currentTeacherGroupId] = (tasksState[currentTeacherGroupId] || []).filter(t => t.id !== taskId);
    if (selectedTaskId === taskId) selectedTaskId = null;
    renderTeacherView();
}