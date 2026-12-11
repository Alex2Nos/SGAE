// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/08-render-teacher-students-table.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';




// [BÁSICO] Función/método computeFinalGrade: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function computeFinalGrade(groupId, enr) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups && sqlRubric[groupId] && sqlRubric[groupId].length) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const rubric = sqlRubric[groupId];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const taskGradeMap = sqlTaskGrades[groupId] || {};
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const idInscripcion = enr.id_inscripcion;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let total = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let complete = true;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const breakdown = {};

        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        rubric.forEach(c => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            let score = null;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if ((c.tipo_criterio || 'actividades') === 'asistencia') {
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                score = calcAttendancePct(groupId, idInscripcion);
            } else {
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const evForCriterion = (sqlEvaluables[groupId] || []).filter(ev => ev.id_rubrica === c.id_rubrica);
                // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const grades = evForCriterion
                    .map(ev => (taskGradeMap[ev.id_evaluable] || {})[idInscripcion])
                    .filter(v => v !== null && v !== undefined);
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
                score = grades.length ? grades.reduce((a, b) => a + Number(b), 0) / grades.length : null;
            }
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            breakdown[c.id_rubrica] = score === null ? null : Math.round(score * 10) / 10;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (score === null) complete = false;
            else total += score * Number(c.ponderacion) / 100;
        });

        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return { value: complete ? Math.round(total * 10) / 10 : null, breakdown };
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rubric = rubricsState[groupId] || [];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!rubric.length) return { value: null, breakdown: {} };

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let total = 0;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let complete = true;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const breakdown = {};

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    rubric.forEach(criterion => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let score = null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (criterion.type === 'asistencia') {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            score = getAttendancePct(enr);
        } else {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const grades = (tasksState[groupId] || [])
                .filter(t => t.criterionId === criterion.id)
                .map(t => t.grades[enr.id])
                .filter(v => typeof v === 'number');
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            score = grades.length ? grades.reduce((a, b) => a + b, 0) / grades.length : null;
        }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        breakdown[criterion.id] = score === null ? null : Math.round(score * 10) / 10;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (score === null) complete = false;
        else total += score * criterion.weight / 100;
    });

    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return { value: complete ? Math.round(total * 10) / 10 : null, breakdown };
}



// [BÁSICO] Función/método renderTeacherStudentsTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderTeacherStudentsTable() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('teacher-students-tbody');

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherRoster[currentTeacherGroupId]) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const roster = sqlTeacherRoster[currentTeacherGroupId];
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!roster.length) {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#renderTeacherStudentsTable-1", []);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            renderAttendanceRecorder([]);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        tbody.innerHTML = roster.map(enr => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const pct = calcAttendancePct(currentTeacherGroupId, enr.id_inscripcion);
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const gradeData = sqlGrades[currentTeacherGroupId]?.[enr.id_inscripcion];
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const calificacion = gradeData?.calificacion ?? null;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const pctBadge = pct === null
                ? '<span class="badge badge-info">Sin registros</span>'
                : `<span class="badge ${pct >= SYSTEM_CONFIG.minAttendancePct ? 'badge-success' : 'badge-danger'}">${pct}%</span>`;
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#fragmento-1", [`${escapeHTML(enr.numero_control)}`, `${escapeHTML(enr.nombre)}`, `${escapeHTML(enr.carrera)}`, `${pctBadge}`, `${enr.id_inscripcion}`, `${calificacion !== null ? calificacion : ''}`]);
        }).join('');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderAttendanceRecorder(roster);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roster = getGroupRoster(currentTeacherGroupId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!roster.length) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#renderTeacherStudentsTable-2", []);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = roster.map(enr => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const student = findStudent(enr.nc);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const pct = getAttendancePct(enr);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const result = computeFinalGrade(currentTeacherGroupId, enr);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const locked = Boolean(enr.constancia);
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#fragmento-2", [`${enr.nc}`, `${escapeHTML(student?.name || enr.nc)}`, `${escapeHTML(student?.career || '—')}`, `${enr.id}`, `${pct ?? ''}`, `${locked ? 'disabled title="Con constancia emitida"' : ''}`, `${formatGradeBadge(result.value)}`, `${locked ? ' 🔒' : ''}`]);
    }).join('');
}


// [BÁSICO] Función/método renderAttendanceRecorder: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderAttendanceRecorder(roster) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const container = document.getElementById('teacher-attendance-recorder');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!container) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!roster || !roster.length) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        container.innerHTML = '';
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const today = todayISO();  
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    container.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#renderAttendanceRecorder-1", [`${today}`, `${today}`, `${renderAttendanceRows(roster, today)}`]);
}


// [BÁSICO] Función/método renderAttendanceRows: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderAttendanceRows(roster, fecha) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupId = currentTeacherGroupId;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const records = (sqlAttendance[groupId] || []).filter(a => a.fecha_clase === fecha);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const byEnr = {};
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    records.forEach(a => { byEnr[String(a.id_inscripcion)] = a.estado_asistencia; });
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const opts = ['Presente', 'Ausente', 'Justificada'];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return roster.map(enr => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const saved = byEnr[String(enr.id_inscripcion)];
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
        return SGAEVistaHTML.render("vistas/acceso/secciones/08-render-teacher-students-table#fragmento-3", [`${escapeHTML(enr.numero_control)}`, `${escapeHTML(enr.nombre)}`, `${enr.id_inscripcion}`, `${!saved ? 'selected' : ''}`, `${opts.map(o => `<option value="${o}" ${saved === o ? 'selected' : ''}>${o}</option>`).join('')}`]);
    }).join('');
}


// [BÁSICO] Función/método updateAttendanceTableForDate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function updateAttendanceTableForDate() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupId = currentTeacherGroupId;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roster = sqlTeacherRoster[groupId];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!roster || !roster.length) return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const fecha = document.getElementById('att-date-input')?.value;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!fecha) return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('att-roster-tbody');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (tbody) tbody.innerHTML = renderAttendanceRows(roster, fecha);
}


// [BÁSICO] Función/método formatGradeBadge: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function formatGradeBadge(value) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (value === null) return '<span class="badge badge-info">Pendiente</span>';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const cls = value >= SYSTEM_CONFIG.passingGrade ? 'badge-success' : 'badge-danger';
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return `<span class="badge ${cls}">${value}</span>`;
}


// [BÁSICO] Función/método saveAttendanceAndGrades: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function saveAttendanceAndGrades() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('asistencia.registrar') || !requireCaptureOpen()) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupId = currentTeacherGroupId;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherRoster[groupId]) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const roster = sqlTeacherRoster[groupId];
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!roster.length) { notify('⚠️ No hay estudiantes para capturar.'); return; }
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const errors = [];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const values = [];
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        roster.forEach(enr => {
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const raw = document.getElementById(`grade-sql-${enr.id_inscripcion}`)?.value?.trim();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if (!raw) return;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const n = Number(raw);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (!Number.isFinite(n) || n < 0 || n > 100) errors.push(enr.nombre);
            else values.push({ id_inscripcion: enr.id_inscripcion, calificacion: n });
        });
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (errors.length) { notify(`❌ Calificación debe ser de 0 a 100. Revisa:\n• ${errors.join('\n• ')}`); return; }
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!values.length) { notify('⚠️ No hay calificaciones capturadas.'); return; }

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let ok = 0, fail = 0;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (const v of values) {
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try {
                // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const r = await fetch(`/api/maestro/inscripciones/${v.id_inscripcion}/calificacion`, {
                    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                    method: 'PUT',
                    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                    credentials: 'same-origin',
                    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                    headers: { 'Content-Type': 'application/json' },
                    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                    body: JSON.stringify({ calificacion: v.calificacion })
                });
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (r.ok) ok++; else fail++;
            } catch { fail++; }
        }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        await loadTeacherGroupData(groupId);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let msg = `Calificaciones guardadas: ${ok}`;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (fail) msg += `\nErrores al guardar: ${fail}`;
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(msg);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roster = getGroupRoster(groupId);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!roster.length) { notify('⚠️ No hay estudiantes para capturar.'); return; }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const errors = [];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const values = {};
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    roster.forEach(enr => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (enr.constancia) return;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const raw = document.getElementById(`att-${enr.id}`).value.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (raw === '') { values[enr.id] = null; return; }
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const n = Number(raw);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!Number.isFinite(n) || n < 0 || n > 100) errors.push(findStudent(enr.nc)?.name || enr.nc);
        else values[enr.id] = Math.round(n);
    });
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (errors.length) { notify(`❌ El % de asistencia debe ser de 0 a 100. Revisa:\n• ${errors.join('\n• ')}`); return; }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let updated = 0, pending = 0, locked = 0;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    roster.forEach(enr => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (enr.constancia) { locked++; return; }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        enr.attendancePct = values[enr.id];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const result = computeFinalGrade(groupId, enr);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (result.value === null) { pending++; return; }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (enr.finalGrade !== result.value) enr.validated = false;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        enr.finalGrade = result.value;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        updated++;
    });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let message = `Asistencia y calificaciones guardadas.\n\n• Calificaciones finales actualizadas: ${updated}`;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (pending) message += `\n• Pendientes por falta de datos de la rúbrica: ${pending}`;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (locked) message += `\n• Sin cambios por tener constancia emitida: ${locked}`;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent(isGradeCaptureOpen() ? 'Calificaciones' : 'Corrección de calificaciones', `${findActivity(groupId)?.name} ${findActivity(groupId)?.group} · ${updated} actualizadas`);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(message);
}


// [BÁSICO] Función/método saveAttendanceToAPI: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function saveAttendanceToAPI() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupId = currentTeacherGroupId;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roster = sqlTeacherRoster[groupId];
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!roster || !roster.length) { notify('⚠️ No hay estudiantes para registrar.'); return; }
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const dateInput = document.getElementById('att-date-input');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const fecha = dateInput?.value;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!fecha) { notify('⚠️ Selecciona una fecha.'); return; }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const registros = roster
        .map(enr => ({
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            id_inscripcion: enr.id_inscripcion,
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
            estado: document.getElementById(`att-status-${enr.id_inscripcion}`)?.value || ''
        }))
        .filter(r => r.estado !== '');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!registros.length) { notify('⚠️ Selecciona al menos un estado de asistencia para guardar.'); return; }

    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r = await fetch(`/api/maestro/grupos/${groupId}/asistencias`, {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            method: 'POST',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            credentials: 'same-origin',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            headers: { 'Content-Type': 'application/json' },
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            body: JSON.stringify({ fecha, registros })
        });
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const data = await r.json();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (r.ok) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify(`Pase de lista guardado (${fecha}).\nInsertados: ${data.insertados}, Actualizados: ${data.actualizados}`);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await loadTeacherGroupData(groupId);
        } else {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify(`❌ Error al guardar: ${data.mensaje || 'Error desconocido'}`);
        }
    } catch (e) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`❌ Error de red: ${e.message}`);
    }
}



// [BÁSICO] Función/método resetRubricDraft: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function resetRubricDraft(silent) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupId = currentTeacherGroupId;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlRubric[groupId] && sqlRubric[groupId].length) {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        rubricDraft = sqlRubric[groupId].map(c => ({
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            id: c.id_rubrica,
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            name: c.nombre_criterio,
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            type: c.tipo_criterio || 'actividades',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            weight: Number(c.ponderacion),
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            description: c.descripcion || ''
        }));
    } else {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const saved = rubricsState[groupId] || [];
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        rubricDraft = saved.map(c => ({ ...c }));
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!silent) renderTeacherRubric();
}