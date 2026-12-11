// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/19-render-activity-log.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método getCertificateProblems: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getCertificateProblems(enr) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const problems = getMissingData(enr);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (enr.status !== 'Acreditado') problems.push('estatus Acreditado');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!enr.validated) problems.push('validación de la información');
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return problems;
}


// [BÁSICO] Función/método issueCertificate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function issueCertificate(enr) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    enr.constancia = {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        folio: `${enr.period.slice(0, 4)}-EX-${certificateSequence++}-IT`,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        date: todayISO(),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        sentToEscolares: false,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        sentDate: null
    };
}


// [BÁSICO] Función/método generateSelectedCertificates: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function generateSelectedCertificates() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('constancias.generar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const ids = getSelectedCertificateIds();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!ids.length) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⚠️ Selecciona al menos una constancia.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let created = 0;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const skipped = [];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    ids.map(findEnrollment).forEach(enr => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (enr.constancia) return;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const problems = getCertificateProblems(enr);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (problems.length) skipped.push(`${findStudent(enr.nc)?.name || enr.nc}: falta ${problems.join(', ')}`);
        else { issueCertificate(enr); created++; logEvent('Constancia generada', `${enr.constancia.folio} · ${findStudent(enr.nc)?.name || enr.nc}`); }
    });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(`${created ? '✅' : '⚠️'} Constancias generadas: ${created}.${skipped.length ? `\n\nNo se generaron:\n• ${skipped.join('\n• ')}` : ''}`);
}


// [BÁSICO] Función/método printSelectedCertificates: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function printSelectedCertificates() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('constancias.generar')) return;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const records = getSelectedCertificateIds().map(findEnrollment).filter(e => e && e.constancia);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!records.length) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⚠️ Selecciona constancias ya generadas para imprimir.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    printDocument(records.map(enr => buildCertificateHTML(enr)).join(''));
}


// [BÁSICO] Función/método printCertificate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function printCertificate(enrollmentId) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const enr = findEnrollment(enrollmentId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (enr && enr.constancia) printDocument(buildCertificateHTML(enr));
}


// [BÁSICO] Función/método printViewedCertificate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function printViewedCertificate() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const container = document.getElementById('sec-certificate-container');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (container) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        printDocument(container.innerHTML);
    }
}



// [BÁSICO] Función/método applySectionBanners: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function applySectionBanners() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.querySelectorAll('[data-banner]').forEach(el => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const img = SECTION_BANNERS[el.dataset.banner];
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        el.classList.toggle('has-image', Boolean(img));
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        el.style.backgroundImage = img ? `linear-gradient(rgba(19, 42, 79, 0.72), rgba(19, 42, 79, 0.72)), url("${img}")` : '';
    });
}


// [BÁSICO] Función/método applyCaptureLock: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function applyCaptureLock() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const captureOpen = isGradeCaptureOpen();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const authorized = hasPermission('calificaciones.autorizar');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const open = captureOpen || authorized;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const status = document.getElementById('teacher-capture-status');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    status.className = `capture-status ${captureOpen ? 'is-open' : (authorized ? 'is-warning' : 'is-closed')}`;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    status.textContent = captureOpen
        ? `Captura de calificaciones abierta hasta el ${formatLongDate(periodCalendar.gradesEnd)}.`
        : authorized
            ? 'La captura está cerrada para los docentes. Como Jefe de Departamento puedes hacer correcciones; quedarán en la bitácora.'
            : `Captura de calificaciones cerrada. Periodo: ${formatDate(periodCalendar.gradesStart)} al ${formatDate(periodCalendar.gradesEnd)}. Ya no se pueden hacer cambios.`;

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.querySelectorAll('#page-teacher-rubric .card input, #page-teacher-rubric .card select, #page-teacher-rubric .card button, #page-teacher-rubric .page-actions button, #page-teacher-tasks input, #page-teacher-tasks select, #page-teacher-tasks button[type=submit], #teacher-tasks-tbody button, #teacher-task-grading-panel .page-actions button:last-child, #teacher-students-tbody input, [data-capture]')
        .forEach(el => { el.disabled = !open; });
}



// [BÁSICO] Función/método toggleSidebar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function toggleSidebar(open) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const isOpen = typeof open === 'boolean' ? open : !document.body.classList.contains('sidebar-open');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    document.body.classList.toggle('sidebar-open', isOpen);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const btn = document.getElementById('menu-toggle');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if (btn) btn.setAttribute('aria-expanded', String(isOpen));
}


// [BÁSICO] Función/método labelResponsiveTables: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function labelResponsiveTables() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.querySelectorAll('#screen-app table.data-table').forEach(table => {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const heads = [...table.querySelectorAll('thead th')].map(th => th.textContent.trim());
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        table.querySelectorAll('tbody tr').forEach(tr => {
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            [...tr.children].forEach((td, i) => {
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (!td.hasAttribute('colspan') && heads[i]) td.setAttribute('data-label', heads[i]);
            });
        });
    });
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let tableLabelQueued = false;
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
SGAEVistaHTML.alListo(() => {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    new MutationObserver(() => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (tableLabelQueued) return;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        tableLabelQueued = true;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        requestAnimationFrame(() => {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            tableLabelQueued = false;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            labelResponsiveTables();
        });
    }).observe(document.getElementById('screen-app'), { childList: true, subtree: true });

    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    window.matchMedia('(min-width: 861px)').addEventListener('change', e => { if (e.matches) toggleSidebar(false); });
});



// [BÁSICO] Función/método logEvent: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function logEvent(action, detail) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    activityLog.unshift({
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        date: new Date().toISOString(),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        user: currentUser ? currentUser.name : 'Invitado',
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        role: currentUser ? currentUser.role : 'invitado',
        action,
        detail
    });
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (activityLog.length > 500) activityLog.length = 500;  
}


// [BÁSICO] Función/método renderActivityLog: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderActivityLog() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('log-tbody');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!tbody) return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roleFilter = document.getElementById('log-role-filter');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!roleFilter.options.length) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        roleFilter.innerHTML = '<option value="all">Todos los roles</option>' +
            ROLE_ORDER.map(r => `<option value="${r}">${ROLE_LABELS[r]}</option>`).join('') +
            '<option value="invitado">Invitado / sistema</option>';
    }
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const query = document.getElementById('log-search').value.trim().toLowerCase();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const role = roleFilter.value;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows = activityLog.filter(l =>
        (role === 'all' || l.role === role) &&
        (!query || [l.user, l.action, l.detail].some(v => v.toLowerCase().includes(query))));

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = rows.length ? rows.slice(0, 200).map(l => SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#fragmento-1", [`${formatDateTime(l.date)}`, `${escapeHTML(l.user)}`, `${ROLE_LABELS[l.role] || 'Sistema'}`, `${escapeHTML(l.action)}`, `${escapeHTML(l.detail)}`])).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#renderActivityLog-1", []);
}


// [BÁSICO] Función/método exportActivityLog: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function exportActivityLog() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('bitacora.consultar')) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    downloadExcel(`bitacora_${todayISO()}.xlsx`, ['Fecha', 'Usuario', 'Rol', 'Acción', 'Detalle'],
        activityLog.map(l => [formatDateTime(l.date), l.user, ROLE_LABELS[l.role] || 'Sistema', l.action, l.detail]));
}


// [BÁSICO] Función/método renderSupervision: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderSupervision() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const box = document.getElementById('supervision-progress');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!box) return;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const current = enrollmentsState.filter(e => e.period === SYSTEM_CONFIG.currentPeriod);
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const active = current.filter(e => ROSTER_STATUSES.includes(e.status));
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupsWithStudents = [...new Set(active.map(e => e.activityId))];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupsGraded = groupsWithStudents.filter(id => active.filter(e => e.activityId === id).every(e => e.finalGrade !== null));
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const withGrade = active.filter(e => e.finalGrade !== null);
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const validated = withGrade.filter(e => e.validated);
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const accredited = enrollmentsState.filter(e => e.status === 'Acreditado');
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const certificates = accredited.filter(e => e.constancia);

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
bar = (label, done, total, hint) => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const pct = total ? Math.round(done / total * 100) : 0;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#bar-1", [`${label}`, `${done}`, `${total}`, `${pct}`, `${hint}`]);
    };

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    box.innerHTML =
        bar('Grupos con calificaciones capturadas', groupsGraded.length, groupsWithStudents.length,
            isGradeCaptureOpen() ? `Captura abierta hasta el ${formatDate(periodCalendar.gradesEnd)}` : 'Captura cerrada para docentes') +
        bar('Calificaciones validadas por Secretaría', validated.length, withGrade.length, 'Necesario para generar constancias') +
        bar('Constancias generadas', certificates.length, accredited.length, 'De los estudiantes acreditados');

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('supervision-log').innerHTML = activityLog.slice(0, 6).map(l => SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#fragmento-2", [`${escapeHTML(l.action)}`, `${escapeHTML(l.detail)}`, `${escapeHTML(l.user)}`, `${formatDateTime(l.date)}`])).join('') || '<li class="muted">Sin actividad registrada.</li>';
}


// [BÁSICO] Función/método renderBackupPage: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderBackupPage() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('backup-tbody');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!tbody) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tables = [
        ['Usuarios', usersState.length], ['Estudiantes (padrón)', studentsState.length],
        ['Grupos de actividades', activitiesState.length], ['Inscripciones', enrollmentsState.length],
        ['Eventos', eventsState.length], ['Artículos de inventario', inventoryState.length],
        ['Movimientos de inventario', inventoryMovements.length], ['Registros de bitácora', activityLog.length]
    ];
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = tables.map(([name, n]) => SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#fragmento-3", [`${name}`, `${n}`])).join('');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('backup-last').textContent = lastBackupAt ? formatDateTime(lastBackupAt) : 'Aún no se ha descargado ningún respaldo en esta sesión';
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let lastBackupAt = null;


// [BÁSICO] Función/método downloadBackup: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function downloadBackup() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('sistema.respaldo')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const data = {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        generado: new Date().toISOString(),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        periodo: SYSTEM_CONFIG.currentPeriod,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        calendario: periodCalendar,
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        usuarios: usersState.map(({ password, ...u }) => u),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        alumnos: studentsState,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        grupos: activitiesState,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        inscripciones: enrollmentsState,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        rubricas: rubricsState,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        actividadesEvaluables: tasksState,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        eventos: eventsState,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        inventario: inventoryState,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        movimientosInventario: inventoryMovements,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        bitacora: activityLog
    };
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const url = URL.createObjectURL(blob);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const link = document.createElement('a');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        link.href = url;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        link.download = `respaldo_sgae_${todayISO()}.json`;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        document.body.appendChild(link);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        link.click();
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        link.remove();
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        lastBackupAt = new Date().toISOString();
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        logEvent('Respaldo', 'Descarga de respaldo completo');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderBackupPage();
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('✅ Respaldo descargado.');
    } catch (error) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`❌ No se pudo generar el respaldo: ${error.message}`);
    }
}