// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/10-open-task-grading.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método openTaskGrading: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openTaskGrading(taskId) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    selectedTaskId = sqlTeacherGroups ? Number(taskId) : taskId;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTaskGradingPanel();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('teacher-task-grading-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}


// [BÁSICO] Función/método closeTaskGrading: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function closeTaskGrading() {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    selectedTaskId = null;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTaskGradingPanel();
}


// [BÁSICO] Función/método renderTaskGradingPanel: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderTaskGradingPanel() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const panel = document.getElementById('teacher-task-grading-panel');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupId = currentTeacherGroupId;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups && sqlEvaluables[groupId]) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const task = (sqlEvaluables[groupId] || []).find(ev => ev.id_evaluable === selectedTaskId);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!task) { panel.classList.add('hidden'); return; }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        panel.classList.remove('hidden');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('teacher-task-grading-title').innerText = `Calificar: ${task.nombre_evaluable}`;

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const roster = sqlTeacherRoster[groupId] || [];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const gradesForTask = (sqlTaskGrades[groupId] || {})[task.id_evaluable] || {};
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
        document.getElementById('teacher-task-grading-tbody').innerHTML = roster.length ? roster.map(enr => SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#fragmento-1", [`${escapeHTML(enr.numero_control)}`, `${escapeHTML(enr.nombre)}`, `${enr.id_inscripcion}`, `${gradesForTask[enr.id_inscripcion] ?? ''}`])).join('')
            : SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTaskGradingPanel-1", []);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const task = (tasksState[groupId] || []).find(t => t.id === selectedTaskId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!task) { panel.classList.add('hidden'); return; }
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    panel.classList.remove('hidden');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('teacher-task-grading-title').innerText = `Calificar: ${task.name}`;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roster = getGroupRoster(groupId);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('teacher-task-grading-tbody').innerHTML = roster.length ? roster.map(enr => SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#fragmento-2", [`${enr.nc}`, `${escapeHTML(findStudent(enr.nc)?.name || enr.nc)}`, `${enr.id}`, `${task.grades[enr.id] ?? ''}`])).join('')
        : SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTaskGradingPanel-2", []);
}


// [BÁSICO] Función/método saveTaskGrades: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function saveTaskGrades() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requireCaptureOpen()) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('calificaciones.registrar')) return;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupId = currentTeacherGroupId;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups && sqlEvaluables[groupId]) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const task = (sqlEvaluables[groupId] || []).find(ev => ev.id_evaluable === selectedTaskId);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!task) return;

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const roster = sqlTeacherRoster[groupId] || [];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const registros = [];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const errors = [];

        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        roster.forEach(enr => {
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const raw = document.getElementById(`task-grade-${enr.id_inscripcion}`)?.value.trim();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if (!raw) return;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const value = Number(raw);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (isNaN(value) || value < 0 || value > 100) {
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                errors.push(enr.nombre);
            } else {
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                registros.push({ id_inscripcion: enr.id_inscripcion, calificacion: value });
            }
        });

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (errors.length) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify(`❌ Calificación fuera del rango 0 a 100 para:\n• ${errors.join('\n• ')}\n\nNo se guardó ningún cambio.`);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }

        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const r = await fetch(`/api/maestro/evaluables/${task.id_evaluable}/calificaciones`, {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                method: 'POST',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                credentials: 'same-origin',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                headers: { 'Content-Type': 'application/json' },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                body: JSON.stringify(registros)
            });
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (!r.ok) {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const err = await r.json().catch(() => ({}));
                // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
                notify(`❌ Error al guardar calificaciones: ${err.mensaje || r.status}`);
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return;
            }
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await loadTeacherGroupData(groupId);
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify(`✅ Calificaciones de "${task.nombre_evaluable}" guardadas en SQL Server.`);
        } catch (e) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify('❌ Error de conexión al guardar calificaciones de tarea.');
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const task = (tasksState[groupId] || []).find(t => t.id === selectedTaskId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!task) return;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roster = getGroupRoster(groupId);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const newGrades = {};
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const errors = [];

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    roster.forEach(enr => {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const raw = document.getElementById(`task-grade-${enr.id}`)?.value.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (raw === '') return;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const value = Number(raw);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (isNaN(value) || value < 0 || value > 100) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            errors.push(findStudent(enr.nc)?.name || enr.nc);
        } else {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            newGrades[enr.id] = value;
        }
    });

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (errors.length) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`❌ Calificación fuera del rango 0 a 100 para:\n• ${errors.join('\n• ')}\n\nNo se guardó ningún cambio.`);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    task.grades = newGrades;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherView();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Calificaciones de actividad', `${task.name} · ${findActivity(groupId)?.name} ${findActivity(groupId)?.group}`);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(`✅ Calificaciones de "${task.name}" guardadas.\n\nRecuerda presionar "Guardar Asistencia y Notas" en Pase de Lista para enviar la calificación final.`);
}



// [BÁSICO] Función/método renderTeacherGradesTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderTeacherGradesTable() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupId = currentTeacherGroupId;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups && sqlRubric[groupId]) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const rubric = sqlRubric[groupId];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const roster = sqlTeacherRoster[groupId] || [];

        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
        document.getElementById('teacher-grades-thead').innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTeacherGradesTable-1", [`${rubric.map(c => `<th style="text-align: center;">${escapeHTML(c.nombre_criterio)} · ${c.ponderacion}%</th>`).join('')}`]);

        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
        document.getElementById('teacher-grades-tbody').innerHTML = roster.length ? roster.map(enr => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const result = computeFinalGrade(groupId, enr);
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
            return SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#fragmento-3", [`${escapeHTML(enr.numero_control)}`, `${escapeHTML(enr.nombre)}`, `${rubric.map(c => `<td style="text-align: center;">${result.breakdown[c.id_rubrica] ?? '<span style="color: var(--slate-400);">—</span>'}</td>`).join('')}`, `${formatGradeBadge(result.value)}`]);
        }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTeacherGradesTable-2", [`${rubric.length + 3}`]);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rubric = rubricsState[groupId] || [];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roster = getGroupRoster(groupId);

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('teacher-grades-thead').innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTeacherGradesTable-3", [`${rubric.map(c => `<th style="text-align: center;">${escapeHTML(c.name)} · ${c.weight}%</th>`).join('')}`]);

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('teacher-grades-tbody').innerHTML = roster.length ? roster.map(enr => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const result = computeFinalGrade(groupId, enr);
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
        return SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#fragmento-4", [`${enr.nc}`, `${escapeHTML(findStudent(enr.nc)?.name || enr.nc)}`, `${rubric.map(c => `<td style="text-align: center;">${result.breakdown[c.id] ?? '<span style="color: var(--slate-400);">—</span>'}</td>`).join('')}`, `${formatGradeBadge(result.value)}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTeacherGradesTable-4", [`${rubric.length + 3}`]);
}



// [BÁSICO] Función/método renderTeacherInventory: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderTeacherInventory() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = findActivity(currentTeacherGroupId);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('teacher-inventory-tbody');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!act) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        tbody.innerHTML = '';
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('teacher-inventory-title').innerText = `Material de ${act.discipline}`;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const items = inventoryState.filter(item => item.discipline === act.discipline);

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = items.length ? items.map(item => SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#fragmento-5", [`${item.id}`, `${escapeHTML(item.name)}`, `${item.qty}`, `${item.loan}`, `${item.qty - item.loan}`, `${ITEM_STATUS_BADGES[item.status] || 'badge-neutral'}`, `${escapeHTML(item.status)}`])).join('')
        : SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#renderTeacherInventory-1", [`${escapeHTML(act.discipline)}`]);
}



// [BÁSICO] Función/método renderPublicActivitiesGrid: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderPublicActivitiesGrid() {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    filterCatalogCards();
}



// [BÁSICO] Función/método buildCertificateHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildCertificateHTML(enr) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const student = findStudent(enr.nc);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const name = (student?.name || enr.nc).toUpperCase();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const pct = getAttendancePct(enr);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("vistas/acceso/secciones/10-open-task-grading#buildCertificateHTML-1", [`${escapeHTML(name)}`, `${enr.nc}`, `${escapeHTML(enr.activityName)}`, `${escapeHTML(enr.group)}`, `${escapeHTML(enr.schedule)}`, `${formatPeriod(enr.period)}`, `${enr.finalGrade}`, `${pct}`, `${formatLongDate(enr.constancia.date)}`, `${enr.constancia.folio}`]);
}


// [BÁSICO] Función/método openModal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openModal(modalId) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById(modalId).classList.remove('hidden');
}


// [BÁSICO] Función/método closeModal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function closeModal(modalId) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById(modalId).classList.add('hidden');
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const NAME_PATTERN = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]{2,60}$/;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const SURNAME_PATTERN = /^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*$/u;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const NC_PATTERN = /^\d{8}$/;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const USERNAME_PATTERN = /^[A-Za-z0-9._]{4,20}$/;


// [BÁSICO] Función/método getPasswordIssues: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
function getPasswordIssues(password) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const issues = [];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (password.length < 10) issues.push('length');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (!/[A-ZÁÉÍÓÚÑ]/.test(password)) issues.push('upper');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (!/[a-záéíóúñ]/.test(password)) issues.push('lower');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (!/\d/.test(password)) issues.push('number');
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return issues;
}