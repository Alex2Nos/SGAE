// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/09-render-teacher-rubric.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método renderTeacherRubric: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderTeacherRubric() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('teacher-rubric-tbody');

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = rubricDraft.length ? rubricDraft.map((c, idx) => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const linkedTasks = getTasksForCriterion(c.id);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const canChangeType = linkedTasks.length === 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const typeNote = !canChangeType
            ? `<small class="muted" style="display:block;margin-top:2px;">${linkedTasks.length} actividad${linkedTasks.length > 1 ? 'es' : ''} vinculada${linkedTasks.length > 1 ? 's' : ''}</small>`
            : '';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#fragmento-1", [`${escapeHTML(c.name)}`, `${idx}`, `${escapeHTML(c.description || '')}`, `${idx}`, `${idx}`, `${!canChangeType ? 'disabled title="Elimina las actividades vinculadas antes de cambiar el tipo"' : ''}`, `${c.type === 'actividades' ? 'selected' : ''}`, `${c.type === 'asistencia' ? 'selected' : ''}`, `${typeNote}`, `${c.weight}`, `${idx}`, `${idx}`, `${!canChangeType ? 'disabled title="Elimina primero las actividades vinculadas"' : ''}`]);
    }).join('')
        : SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#renderTeacherRubric-1", []);

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    updateRubricTotal();
}


// [BÁSICO] Función/método updateRubricTotal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function updateRubricTotal() {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const total = rubricDraft.reduce((sum, c) => sum + (Number(c.weight) || 0), 0);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const bar = document.getElementById('teacher-rubric-bar');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const status = document.getElementById('teacher-rubric-status');

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('teacher-rubric-total').innerText = `${total}%`;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    bar.style.width = `${Math.min(total, 100)}%`;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    bar.style.backgroundColor = total === 100 ? 'var(--success-600)' : 'var(--warning-600)';

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (total === 100) status.innerText = '✓ Rúbrica completa';
    else if (total < 100) status.innerText = `Faltan ${100 - total}% para completar la rúbrica`;
    else status.innerText = `La rúbrica excede por ${total - 100}%`;
}


// [BÁSICO] Función/método updateRubricDraft: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function updateRubricDraft(idx, field, value) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const criterion = rubricDraft[idx];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!criterion) return;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (field === 'type' && value === 'asistencia' && getTasksForCriterion(criterion.id).length) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⚠️ Este criterio ya tiene actividades evaluables. Elimínalas antes de cambiarlo a asistencia.');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderTeacherRubric();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    criterion[field] = field === 'weight' ? Number(value) : value;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (field === 'weight') updateRubricTotal();
}


// [BÁSICO] Función/método getTasksForCriterion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getTasksForCriterion(criterionId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups && sqlEvaluables[currentTeacherGroupId]) {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return (sqlEvaluables[currentTeacherGroupId] || []).filter(ev => ev.id_rubrica === criterionId);
    }
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return (tasksState[currentTeacherGroupId] || []).filter(t => t.criterionId === criterionId);
}


// [BÁSICO] Función/método addRubricCriterion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function addRubricCriterion() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requireCaptureOpen()) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('rubrica.gestionar')) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    rubricDraft.push({ id: `CR${Date.now()}`, name: '', type: 'actividades', weight: 0, description: '' });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherRubric();
}


// [BÁSICO] Función/método removeRubricCriterion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function removeRubricCriterion(idx) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requireCaptureOpen()) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const criterion = rubricDraft[idx];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!criterion) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (getTasksForCriterion(criterion.id).length) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⚠️ No se puede quitar: este criterio tiene actividades evaluables. Elimínalas primero.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    rubricDraft.splice(idx, 1);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherRubric();
}


// [BÁSICO] Función/método saveRubric: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function saveRubric() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requireCaptureOpen()) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('rubrica.gestionar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const errors = [];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const total = rubricDraft.reduce((sum, c) => sum + (Number(c.weight) || 0), 0);

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!rubricDraft.length) errors.push('Agrega al menos un criterio.');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (rubricDraft.some(c => !c.name.trim())) errors.push('Todos los criterios deben tener nombre.');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (rubricDraft.some(c => !Number.isInteger(c.weight) || c.weight < 1 || c.weight > 100)) errors.push('Cada porcentaje debe ser un número entero de 1 a 100.');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    if (rubricDraft.filter(c => c.type === 'asistencia').length > 1) errors.push('Solo puede haber un criterio de asistencia.');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (total !== 100) errors.push(`La suma de porcentajes es ${total}% y debe ser 100%.`);

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (errors.length) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`❌ No se puede guardar la rúbrica:\n• ${errors.join('\n• ')}`);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups) {
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const payload = rubricDraft.map(c => ({
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                id: (typeof c.id === 'number' && Number.isInteger(c.id)) ? c.id : null,
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                nombre_criterio: c.name.trim(),
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                ponderacion: c.weight,
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                tipo_criterio: c.type,
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                descripcion: c.descripcion || null
            }));
            // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const r = await fetch(`/api/maestro/grupos/${currentTeacherGroupId}/rubrica`, {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                method: 'POST',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                credentials: 'same-origin',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                headers: { 'Content-Type': 'application/json' },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                body: JSON.stringify(payload)
            });
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (!r.ok) {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const err = await r.json().catch(() => ({}));
                // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
                notify(`❌ Error al guardar la rúbrica: ${err.mensaje || r.status}`);
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return;
            }
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await loadTeacherGroupData(currentTeacherGroupId);
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify('✅ Rúbrica guardada en SQL Server. Las calificaciones se recalcularon.');
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        } catch (e) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify('❌ Error de conexión al guardar la rúbrica.');
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }
    }

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    rubricsState[currentTeacherGroupId] = rubricDraft.map(c => ({ ...c, name: c.name.trim() }));
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    resetRubricDraft(true);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Rúbrica', `${findActivity(currentTeacherGroupId)?.name} ${findActivity(currentTeacherGroupId)?.group}`);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('✅ Rúbrica guardada. Las calificaciones se recalcularon con los nuevos porcentajes.');
}



// [BÁSICO] Función/método renderTeacherTasks: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderTeacherTasks() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupId = currentTeacherGroupId;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const criterionSelect = document.getElementById('task-criterion');

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups && sqlRubric[groupId]) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const rubric = sqlRubric[groupId];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const evaluables = sqlEvaluables[groupId] || [];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const roster = sqlTeacherRoster[groupId] || [];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const taskGradeMap = sqlTaskGrades[groupId] || {};

        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const activityCriteria = rubric.filter(c => (c.tipo_criterio || 'actividades') === 'actividades');
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        criterionSelect.innerHTML = activityCriteria.length
            ? activityCriteria.map(c => `<option value="${c.id_rubrica}">${escapeHTML(c.nombre_criterio)} · ${c.ponderacion}%</option>`).join('')
            : SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#renderTeacherTasks-1", []);

        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const tbody = document.getElementById('teacher-tasks-tbody');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!evaluables.length) {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#renderTeacherTasks-2", []);
        } else {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const byCriterion = {};
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            evaluables.forEach(ev => {
                // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const key = ev.id_rubrica ?? '__none__';
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (!byCriterion[key]) byCriterion[key] = [];
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                byCriterion[key].push(ev);
            });
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            let rows = '';
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            Object.entries(byCriterion).forEach(([key, evList]) => {
                // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const criterion = key === '__none__' ? null : rubric.find(c => String(c.id_rubrica) === String(key));
                // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
                rows += SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#fragmento-2", [`${criterion ? `${escapeHTML(criterion.nombre_criterio)} · ${criterion.ponderacion}% · ${criterion.tipo_criterio === 'asistencia' ? 'Asistencia' : 'Promedio de actividades'}` : '(sin criterio asignado)'}`]);
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
                evList.forEach(ev => {
                    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                    const gradesForEv = taskGradeMap[ev.id_evaluable] || {};
                    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                    const gradedCount = Object.keys(gradesForEv).length;
                    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                    const values = Object.values(gradesForEv).filter(v => v !== null && v !== undefined);
                    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                    const avg = values.length ? Math.round(values.reduce((s, v) => s + Number(v), 0) / values.length * 10) / 10 : null;
                    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                    rows += SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#fragmento-3", [`${escapeHTML(ev.nombre_evaluable)}`, `${criterion ? escapeHTML(criterion.nombre_criterio) : '—'}`, `${gradedCount}`, `${roster.length}`, `${avg === null ? '<span style="color:var(--slate-400)">—</span>' : avg}`, `${ev.id_evaluable}`, `${ev.id_evaluable}`]);
                });
            });
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            tbody.innerHTML = rows;
        }

        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderTaskGradingPanel();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rubric = rubricsState[groupId] || [];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tasks = tasksState[groupId] || [];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roster = getGroupRoster(groupId);

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const activityCriteria = rubric.filter(c => c.type === 'actividades');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    criterionSelect.innerHTML = activityCriteria.length
        ? activityCriteria.map(c => `<option value="${c.id}">${escapeHTML(c.name)} · ${c.weight}%</option>`).join('')
        : SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#renderTeacherTasks-3", []);

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('teacher-tasks-tbody');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = tasks.length ? tasks.map(task => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const criterion = rubric.find(c => c.id === task.criterionId);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const graded = roster.filter(enr => typeof task.grades[enr.id] === 'number');
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const avg = graded.length ? Math.round(graded.reduce((s, enr) => s + task.grades[enr.id], 0) / graded.length * 10) / 10 : null;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#fragmento-4", [`${escapeHTML(task.name)}`, `${criterion ? `${escapeHTML(criterion.name)} · ${criterion.weight}%` : '—'}`, `${graded.length}`, `${roster.length}`, `${avg === null ? '—' : avg}`, `${task.id}`, `${task.id}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/09-render-teacher-rubric#renderTeacherTasks-4", []);

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTaskGradingPanel();
}


// [BÁSICO] Función/método handleCreateTask: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function handleCreateTask(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requireCaptureOpen()) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('calificaciones.registrar')) return;

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const name = document.getElementById('task-name').value.trim();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const criterionId = document.getElementById('task-criterion').value;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!criterionId) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⚠️ Agrega primero un criterio de tipo "Promedio de actividades" en tu rúbrica.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups) {
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const r = await fetch(`/api/maestro/grupos/${currentTeacherGroupId}/evaluables`, {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                method: 'POST',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                credentials: 'same-origin',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                headers: { 'Content-Type': 'application/json' },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                body: JSON.stringify({ nombre_evaluable: name, id_rubrica: Number(criterionId) })
            });
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (!r.ok) {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const err = await r.json().catch(() => ({}));
                // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
                notify(`❌ Error al crear la actividad: ${err.mensaje || r.status}`);
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return;
            }
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const data = await r.json();
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            event.target.reset();
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            selectedTaskId = data.id_evaluable;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await loadTeacherGroupData(currentTeacherGroupId);
        } catch (e) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify('❌ Error de conexión al crear la actividad.');
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupId = currentTeacherGroupId;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!tasksState[groupId]) tasksState[groupId] = [];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const allTasks = Object.values(tasksState).flat();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const newTask = { id: generateNextId(allTasks, 'T', 1), name, criterionId, grades: {} };
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    tasksState[groupId].push(newTask);

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.target.reset();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    selectedTaskId = newTask.id;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherView();
}


// [BÁSICO] Función/método deleteTask: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function deleteTask(taskId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requireCaptureOpen()) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('calificaciones.registrar')) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!confirm('¿Desactivar esta actividad? Si tiene calificaciones registradas, el historial se conservará.')) return;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups) {
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const r = await fetch(`/api/maestro/evaluables/${taskId}`, {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                method: 'DELETE',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                credentials: 'same-origin'
            });
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (!r.ok) {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const err = await r.json().catch(() => ({}));
                // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
                notify(`❌ No se puede eliminar: ${err.mensaje || r.status}`);
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return;
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (selectedTaskId === taskId) selectedTaskId = null;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await loadTeacherGroupData(currentTeacherGroupId);
        } catch (e) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify('❌ Error de conexión al eliminar la actividad.');
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tasksState[currentTeacherGroupId] = (tasksState[currentTeacherGroupId] || []).filter(t => t.id !== taskId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (selectedTaskId === taskId) selectedTaskId = null;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherView();
}