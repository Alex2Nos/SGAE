// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/07-render-student-view.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método renderStudentView: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderStudentView() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const student = findStudent(getCurrentStudentNc());
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (student) {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('student-welcome').innerText = `Hola, ${student.name}`;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('student-subtitle').innerText = `Matrícula: ${student.nc} • ${student.career}`;
    }
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const credits = enrollmentsState.filter(e => e.nc === getCurrentStudentNc() && e.status === 'Acreditado').length;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('student-credits').innerText = `${Math.min(credits, SYSTEM_CONFIG.requiredCredits)} / ${SYSTEM_CONFIG.requiredCredits} Liberados`;

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderStudentActivitiesGrid();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderStudentHistory();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderStudentCertificate();
}


// [BÁSICO] Función/método renderStudentActivitiesGrid: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderStudentActivitiesGrid() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const grid = document.getElementById('student-activities-grid');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const families = getActivityFamilies();
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    grid.innerHTML = families.length
        ? buildCatalogSections(families, 'student') + FILTER_EMPTY_HTML
        : SGAEVistaHTML.render("vistas/acceso/secciones/07-render-student-view#renderStudentActivitiesGrid-1", []);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    filterStudentCards();
}


// [BÁSICO] Función/método renderStudentHistory: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderStudentHistory() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('student-history-tbody');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const records = enrollmentsState
        .filter(e => e.nc === getCurrentStudentNc())
        .sort((a, b) => b.period.localeCompare(a.period) || a.activityName.localeCompare(b.activityName));

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = records.length ? records.map(enr => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const pct = getAttendancePct(enr);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let grade = '<span class="muted">Pendiente</span>';
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (enr.finalGrade !== null) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            grade = isGradePublished(enr)
                ? `<strong style="color: var(--primary-600);">${enr.finalGrade} / 100</strong>`
                : '<span class="muted">En revisión</span>';
        }
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const canChange = enr.status === 'Inscrito' && enr.period === SYSTEM_CONFIG.currentPeriod;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const actions = canChange
            ? SGAEVistaHTML.render("vistas/acceso/secciones/07-render-student-view#fragmento-1", [`${isEnrollmentWindowOpen() ? SGAEVistaHTML.render("vistas/acceso/secciones/07-render-student-view#fragmento-2", [`${enr.id}`]) : ''}`, `${enr.id}`])
            : '<span class="muted">—</span>';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return SGAEVistaHTML.render("vistas/acceso/secciones/07-render-student-view#fragmento-3", [`${escapeHTML(enr.activityName)}`, `${escapeHTML(enr.group)}`, `${buildGroupTypeBadge(enr)}`, `${formatPeriod(enr.period)}`, `${buildScheduleChip(enr.schedule)}`, `${pct === null ? '—' : `<strong style="color: var(--success-600);">${pct}%</strong>`}`, `${grade}`, `${STATUS_BADGES[enr.status]}`, `${enr.status}`, `${actions}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/07-render-student-view#renderStudentHistory-1", []);
}


// [BÁSICO] Función/método isGradePublished: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function isGradePublished(enr) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return enr.validated || ['Acreditado', 'No acreditado'].includes(enr.status);
}


// [BÁSICO] Función/método renderStudentCertificate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderStudentCertificate() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const toolbar = document.getElementById('student-certificate-toolbar');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const container = document.getElementById('student-certificate-container');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const certificates = enrollmentsState
        .filter(e => e.nc === getCurrentStudentNc() && e.constancia)
        .sort((a, b) => b.constancia.date.localeCompare(a.constancia.date));

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!certificates.length) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        toolbar.innerHTML = '';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        container.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/07-render-student-view#renderStudentCertificate-1", []);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!certificates.some(c => c.id === selectedStudentCertificateId)) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        selectedStudentCertificateId = certificates[0].id;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const selector = certificates.length > 1
        ? SGAEVistaHTML.render("vistas/acceso/secciones/07-render-student-view#renderStudentCertificate-2", [`${certificates.map(c => `<option value="${c.id}" ${c.id === selectedStudentCertificateId ? 'selected' : ''}>${escapeHTML(c.activityName)} · ${formatPeriod(c.period)}</option>`).join('')}`])
        : '';

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    toolbar.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/07-render-student-view#renderStudentCertificate-3", [`${selector}`]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    container.innerHTML = buildCertificateHTML(findEnrollment(selectedStudentCertificateId));
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let currentTeacherGroupId = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let rubricDraft = [];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let selectedTaskId = null;

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let sqlTeacherGroups = null;        
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let sqlTeacherRoster = {};          
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let sqlAttendance = {};             
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let sqlGrades = {};                 
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let sqlRubric = {};                 
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let sqlEvaluables = {};             
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let sqlTaskGrades = {};             


// [BÁSICO] Función/método resetSqlTeacherState: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function resetSqlTeacherState() {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    sqlTeacherGroups = null;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    sqlTeacherRoster = {};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    sqlAttendance = {};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    sqlGrades = {};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    sqlRubric = {};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    sqlEvaluables = {};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    sqlTaskGrades = {};
}


// [BÁSICO] Función/método loadTeacherGroups: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function loadTeacherGroups() {
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r = await fetch('/api/maestro/mis-grupos', { credentials: 'same-origin' });
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (r.ok) sqlTeacherGroups = await r.json();
    } catch (e) { console.error('loadTeacherGroups:', e); }
}


// [BÁSICO] Función/método loadTeacherGroupData: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function loadTeacherGroupData(idGrupo) {
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const [rA, rAtt, rG, rRub, rEval, rTG] = await Promise.all([
            fetch(`/api/maestro/grupos/${idGrupo}/alumnos`, { credentials: 'same-origin' }),
            fetch(`/api/maestro/grupos/${idGrupo}/asistencias`, { credentials: 'same-origin' }),
            fetch(`/api/maestro/grupos/${idGrupo}/calificaciones`, { credentials: 'same-origin' }),
            fetch(`/api/maestro/grupos/${idGrupo}/rubrica`, { credentials: 'same-origin' }),
            fetch(`/api/maestro/grupos/${idGrupo}/evaluables`, { credentials: 'same-origin' }),
            fetch(`/api/maestro/grupos/${idGrupo}/calificaciones-tarea`, { credentials: 'same-origin' })
        ]);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (rA.ok)   sqlTeacherRoster[idGrupo] = await rA.json();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (rAtt.ok) sqlAttendance[idGrupo] = await rAtt.json();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (rG.ok) {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const grades = await rG.json();
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            sqlGrades[idGrupo] = {};
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            grades.forEach(g => { sqlGrades[idGrupo][g.id_inscripcion] = g; });
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (rRub.ok) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            sqlRubric[idGrupo] = await rRub.json();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (Number(idGrupo) === Number(currentTeacherGroupId)) resetRubricDraft(true);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (rEval.ok) sqlEvaluables[idGrupo] = await rEval.json();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (rTG.ok) {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const taskGrades = await rTG.json();
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            sqlTaskGrades[idGrupo] = {};
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            taskGrades.forEach(tg => {
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (!sqlTaskGrades[idGrupo][tg.id_evaluable]) sqlTaskGrades[idGrupo][tg.id_evaluable] = {};
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                sqlTaskGrades[idGrupo][tg.id_evaluable][tg.id_inscripcion] = tg.calificacion;
            });
        }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderTeacherView();
    } catch (e) { console.error('loadTeacherGroupData:', e); }
}


// [BÁSICO] Función/método calcAttendancePct: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function calcAttendancePct(idGrupo, idInscripcion) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const records = (sqlAttendance[idGrupo] || []).filter(a => Number(a.id_inscripcion) === Number(idInscripcion));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!records.length) return null;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const present = records.filter(a => a.estado_asistencia === 'Presente').length;
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return Math.round(present / records.length * 100);
}


// [BÁSICO] Función/método getTeacherGroups: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getTeacherGroups() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (currentRole === 'departamento') return activitiesState;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return activitiesState.filter(a => a.teacher === getCurrentTeacherName());
}


// [BÁSICO] Función/método initTeacherGroup: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function initTeacherGroup() {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    resetSqlTeacherState();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (currentRole === 'maestro' || currentRole === 'departamento') {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        loadTeacherGroups().then(() => {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (sqlTeacherGroups && sqlTeacherGroups.length) {
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                currentTeacherGroupId = sqlTeacherGroups[0].id_grupo;
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                resetRubricDraft(true);
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                selectedTaskId = null;
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                loadTeacherGroupData(currentTeacherGroupId);
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return;
            }
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const groups = getTeacherGroups();
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const withStudents = groups.find(g => getGroupRoster(g.id).length);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            currentTeacherGroupId = (withStudents || groups[0])?.id || null;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            resetRubricDraft(true);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            selectedTaskId = null;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            renderTeacherView();
        });
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groups = getTeacherGroups();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const withStudents = groups.find(g => getGroupRoster(g.id).length);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    currentTeacherGroupId = (withStudents || groups[0])?.id || null;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    resetRubricDraft(true);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    selectedTaskId = null;
}


// [BÁSICO] Función/método switchTeacherGroup: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function switchTeacherGroup(groupId) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    currentTeacherGroupId = Number(groupId);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    selectedTaskId = null;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    resetRubricDraft(true);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups) loadTeacherGroupData(currentTeacherGroupId);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherView();
}


// [BÁSICO] Función/método renderTeacherView: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderTeacherView() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const selector = document.getElementById('teacher-group-selector');

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sqlTeacherGroups) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!sqlTeacherGroups.length) {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            selector.innerHTML = '<option>Sin grupos asignados</option>';
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            document.getElementById('teacher-session-title').innerText = 'No existen grupos asignados';
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
            document.getElementById('teacher-group-info').innerText = '';
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            ['teacher-students-tbody', 'teacher-rubric-tbody', 'teacher-tasks-tbody', 'teacher-grades-tbody', 'teacher-inventory-tbody']
                .forEach(id => { document.getElementById(id).innerHTML = ''; });
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            applyCaptureLock();
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        selector.innerHTML = sqlTeacherGroups.map(g =>
            `<option value="${g.id_grupo}" ${Number(g.id_grupo) === Number(currentTeacherGroupId) ? 'selected' : ''}>${escapeHTML(g.nombre_actividad)} · ${escapeHTML(g.nombre_grupo)}</option>`
        ).join('');
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const act = sqlTeacherGroups.find(g => Number(g.id_grupo) === Number(currentTeacherGroupId));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (act) {
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            document.getElementById('teacher-session-title').innerText = currentRole === 'departamento'
                ? `Estudiantes del grupo · ${act.docente_nombre || ''}` : 'Mis estudiantes';
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
            document.getElementById('teacher-group-info').innerText =
                `${act.nombre_actividad} · ${act.nombre_grupo}${act.horario_texto ? ' · ' + act.horario_texto : ''}`;
        }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderTeacherStudentsTable();
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderTeacherRubric();
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderTeacherTasks();
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderTeacherGradesTable();
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderTeacherInventory();
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        applyCaptureLock();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groups = getTeacherGroups();
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    selector.innerHTML = groups.map(g =>
        `<option value="${g.id}" ${g.id === currentTeacherGroupId ? 'selected' : ''}>${escapeHTML(g.name)} - Grupo ${escapeHTML(g.group)}</option>`
    ).join('');

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!currentTeacherGroupId || !findActivity(currentTeacherGroupId)) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        selector.innerHTML = '<option>Sin grupos asignados</option>';
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        document.getElementById('teacher-session-title').innerText = 'No existen grupos asignados';
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('teacher-group-info').innerText = '';
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        ['teacher-students-tbody', 'teacher-rubric-tbody', 'teacher-tasks-tbody', 'teacher-grades-tbody', 'teacher-inventory-tbody']
            .forEach(id => { document.getElementById(id).innerHTML = ''; });
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        applyCaptureLock();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = findActivity(currentTeacherGroupId);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    document.getElementById('teacher-session-title').innerText = currentRole === 'departamento' ? `Estudiantes del grupo · ${act.teacher}` : 'Mis estudiantes';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('teacher-group-info').innerText = `${act.name} · Grupo ${act.group} · ${act.schedule} · ${act.location}`;

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherStudentsTable();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherRubric();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherTasks();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherGradesTable();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherInventory();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    applyCaptureLock();
}