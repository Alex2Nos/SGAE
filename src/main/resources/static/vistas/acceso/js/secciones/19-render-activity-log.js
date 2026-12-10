/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 19 render activity log. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/19-render-activity-log.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   getCertificateProblems, issueCertificate, generateSelectedCertificates, printSelectedCertificates, printCertificate, printViewedCertificate
 *   applySectionBanners, applyCaptureLock, toggleSidebar, labelResponsiveTables, logEvent, renderActivityLog
 *   exportActivityLog, renderSupervision, bar, renderBackupPage, downloadBackup
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   sec-certificate-container, [data-banner], teacher-capture-status, menu-toggle
 *   #screen-app table.data-table, thead th, tbody tr, screen-app
 *   log-tbody, log-role-filter, log-search, supervision-progress
 *   supervision-log, backup-tbody, backup-last
 */




'use strict';


/**
 * Revisa si se puede generar la constancia (UC-08 p3).
 * @returns {string[]} lo que falta; vacío si se puede generar
 */

// GUÍA: Consulta o preparación de obtener constancia problems. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: enr.
function getCertificateProblems(enr) {
    const problems = getMissingData(enr);
    if (enr.status !== 'Acreditado') problems.push('estatus Acreditado');
    if (!enr.validated) problems.push('validación de la información');
    return problems;
}

/** Crea la constancia (folio y fecha). */

// GUÍA: Comprobación de issue constancia. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: enr.
function issueCertificate(enr) {
    enr.constancia = {
        folio: `${enr.period.slice(0, 4)}-EX-${certificateSequence++}-IT`,
        date: todayISO(),
        sentToEscolares: false,
        sentDate: null
    };
}

/** Genera las constancias seleccionadas que cumplan los requisitos. */

// GUÍA: Auxiliar de generate seleccionados constancias: revisar la transformación de entradas y el resultado utilizado por el módulo.
function generateSelectedCertificates() {
    if (!requirePermission('constancias.generar')) return;
    const ids = getSelectedCertificateIds();
    if (!ids.length) {
        notify('⚠️ Selecciona al menos una constancia.');
        return;
    }
    let created = 0;
    const skipped = [];
    ids.map(findEnrollment).forEach(enr => {
        if (enr.constancia) return;
        const problems = getCertificateProblems(enr);
        if (problems.length) skipped.push(`${findStudent(enr.nc)?.name || enr.nc}: falta ${problems.join(', ')}`);
        else { issueCertificate(enr); created++; logEvent('Constancia generada', `${enr.constancia.folio} · ${findStudent(enr.nc)?.name || enr.nc}`); }
    });
    renderAll();
    notify(`${created ? '✅' : '⚠️'} Constancias generadas: ${created}.${skipped.length ? `\n\nNo se generaron:\n• ${skipped.join('\n• ')}` : ''}`);
}

/** Imprime juntas las constancias seleccionadas (una por hoja). */

// GUÍA: Auxiliar de imprimir seleccionados constancias: revisar la transformación de entradas y el resultado utilizado por el módulo.
function printSelectedCertificates() {
    if (!requirePermission('constancias.generar')) return;
    const records = getSelectedCertificateIds().map(findEnrollment).filter(e => e && e.constancia);
    if (!records.length) {
        notify('⚠️ Selecciona constancias ya generadas para imprimir.');
        return;
    }
    printDocument(records.map(enr => buildCertificateHTML(enr)).join(''));
}

/** Imprime una sola constancia. */

// GUÍA: Auxiliar de imprimir constancia: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: enrollmentId.
function printCertificate(enrollmentId) {
    const enr = findEnrollment(enrollmentId);
    if (enr && enr.constancia) printDocument(buildCertificateHTML(enr));
}

/** Imprime la constancia abierta en la ventana emergente. */
/**
 * Envía el contenido de la constancia actual a la impresora del sistema.
 */

// GUÍA: Auxiliar de imprimir viewed constancia: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: sec-certificate-container.
function printViewedCertificate() {
    const container = document.getElementById('sec-certificate-container');
    if (container) {
        printDocument(container.innerHTML);
    }
}

/* ---------- 23.11 Banners de sección (por definir con el cliente) ---------- */

/** Aplica la imagen de fondo configurada en SECTION_BANNERS a cada encabezado. */

// GUÍA: Auxiliar de apply section banners: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: [data-banner].
function applySectionBanners() {
    document.querySelectorAll('[data-banner]').forEach(el => {
        const img = SECTION_BANNERS[el.dataset.banner];
        el.classList.toggle('has-image', Boolean(img));
        el.style.backgroundImage = img ? `linear-gradient(rgba(19, 42, 79, 0.72), rgba(19, 42, 79, 0.72)), url("${img}")` : '';
    });
}

/**
 * Bloquea los controles de captura del docente cuando el periodo está cerrado
 * y muestra el aviso con las fechas.
 */

// GUÍA: Auxiliar de apply capture lock: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: teacher-capture-status.
function applyCaptureLock() {
    const captureOpen = isGradeCaptureOpen();
    const authorized = hasPermission('calificaciones.autorizar');
    const open = captureOpen || authorized;
    const status = document.getElementById('teacher-capture-status');
    status.className = `capture-status ${captureOpen ? 'is-open' : (authorized ? 'is-warning' : 'is-closed')}`;
    status.textContent = captureOpen
        ? `Captura de calificaciones abierta hasta el ${formatLongDate(periodCalendar.gradesEnd)}.`
        : authorized
            ? 'La captura está cerrada para los docentes. Como Jefe de Departamento puedes hacer correcciones; quedarán en la bitácora.'
            : `Captura de calificaciones cerrada. Periodo: ${formatDate(periodCalendar.gradesStart)} al ${formatDate(periodCalendar.gradesEnd)}. Ya no se pueden hacer cambios.`;

    document.querySelectorAll('#page-teacher-rubric .card input, #page-teacher-rubric .card select, #page-teacher-rubric .card button, #page-teacher-rubric .page-actions button, #page-teacher-tasks input, #page-teacher-tasks select, #page-teacher-tasks button[type=submit], #teacher-tasks-tbody button, #teacher-task-grading-panel .page-actions button:last-child, #teacher-students-tbody input, [data-capture]')
        .forEach(el => { el.disabled = !open; });
}

/* ==========================================================================
   24. DISEÑO RESPONSIVO
   - En celular y tableta el menú lateral se abre con el botón "Menú".
   - Las tablas se convierten en tarjetas: cada celda muestra el nombre de
     su columna (atributo data-label que se coloca automáticamente).
   ========================================================================== */

/**
 * Abre o cierra el menú lateral en pantallas chicas.
 * @param {boolean} [open] - Sin valor: alterna
 */

// GUÍA: Auxiliar de alternar barra lateral: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: menu-toggle.
// Entradas: open.
function toggleSidebar(open) {
    const isOpen = typeof open === 'boolean' ? open : !document.body.classList.contains('sidebar-open');
    document.body.classList.toggle('sidebar-open', isOpen);
    const btn = document.getElementById('menu-toggle');
    if (btn) btn.setAttribute('aria-expanded', String(isOpen));
}

/** Copia el texto de cada encabezado a las celdas de su columna (data-label). */

// GUÍA: Auxiliar de etiqueta responsive tables: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: #screen-app table.data-table, thead th, tbody tr.
function labelResponsiveTables() {
    document.querySelectorAll('#screen-app table.data-table').forEach(table => {
        const heads = [...table.querySelectorAll('thead th')].map(th => th.textContent.trim());
        table.querySelectorAll('tbody tr').forEach(tr => {
            [...tr.children].forEach((td, i) => {
                if (!td.hasAttribute('colspan') && heads[i]) td.setAttribute('data-label', heads[i]);
            });
        });
    });
}

/** Vuelve a etiquetar las tablas cada vez que su contenido cambia. */
let tableLabelQueued = false;
SGAEVistaHTML.alListo(() => {
    new MutationObserver(() => {
        if (tableLabelQueued) return;
        tableLabelQueued = true;
        requestAnimationFrame(() => {
            tableLabelQueued = false;
            labelResponsiveTables();
        });
    }).observe(document.getElementById('screen-app'), { childList: true, subtree: true });

    // Al pasar a pantalla grande se cierra el menú desplegable
    window.matchMedia('(min-width: 861px)').addEventListener('change', e => { if (e.matches) toggleSidebar(false); });
});

/* ==========================================================================
   25. SUPERVISIÓN, BITÁCORA Y RESPALDO
   - Jefe de Departamento (cliente): ve qué está pasando en el periodo
     (avance de captura, validación y constancias) y la actividad reciente.
   - Bitácora: registro de quién hizo qué y cuándo (Jefe y Administrador).
   - Respaldo: descarga de la información para mantenimiento (Administrador).
   ========================================================================== */

/**
 * Registra una acción en la bitácora.
 * @param {string} action - Acción corta, ej. 'Inscripción'
 * @param {string} detail - Descripción, ej. 'Ana Ku → Música, grupo A'
 */

// GUÍA: Auxiliar de bitácora evento: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: action, detail.
function logEvent(action, detail) {
    activityLog.unshift({
        date: new Date().toISOString(),
        user: currentUser ? currentUser.name : 'Invitado',
        role: currentUser ? currentUser.role : 'invitado',
        action,
        detail
    });
    if (activityLog.length > 500) activityLog.length = 500; // límite en memoria
}

/** Tabla de la bitácora con búsqueda y filtro por rol. */

// GUÍA: Prepara la presentación de actividad bitácora. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderActivityLog() {
    const tbody = document.getElementById('log-tbody');
    if (!tbody) return;
    const roleFilter = document.getElementById('log-role-filter');
    if (!roleFilter.options.length) {
        roleFilter.innerHTML = '<option value="all">Todos los roles</option>' +
            ROLE_ORDER.map(r => SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#html-local-1", [`${r}`, `${ROLE_LABELS[r]}`])).join('') +
            '<option value="invitado">Invitado / sistema</option>';
    }
    const query = document.getElementById('log-search').value.trim().toLowerCase();
    const role = roleFilter.value;
    const rows = activityLog.filter(l =>
        (role === 'all' || l.role === role) &&
        (!query || [l.user, l.action, l.detail].some(v => v.toLowerCase().includes(query))));

    tbody.innerHTML = rows.length ? rows.slice(0, 200).map(l => SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#fragmento-1", [`${formatDateTime(l.date)}`, `${escapeHTML(l.user)}`, `${ROLE_LABELS[l.role] || 'Sistema'}`, `${escapeHTML(l.action)}`, `${escapeHTML(l.detail)}`])).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#renderActivityLog-1", []);
}

/** Exporta la bitácora a Excel. */

// GUÍA: Auxiliar de exportar actividad bitácora: revisar la transformación de entradas y el resultado utilizado por el módulo.
function exportActivityLog() {
    if (!requirePermission('bitacora.consultar')) return;
    downloadExcel(`bitacora_${todayISO()}.xlsx`, ['Fecha', 'Usuario', 'Rol', 'Acción', 'Detalle'],
        activityLog.map(l => [formatDateTime(l.date), l.user, ROLE_LABELS[l.role] || 'Sistema', l.action, l.detail]));
}

/**
 * Panel de seguimiento del Jefe de Departamento: avance del periodo y
 * actividad reciente.
 */

// GUÍA: Prepara la presentación de supervision. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderSupervision() {
    const box = document.getElementById('supervision-progress');
    if (!box) return;
    const current = enrollmentsState.filter(e => e.period === SYSTEM_CONFIG.currentPeriod);
    const active = current.filter(e => ROSTER_STATUSES.includes(e.status));
    const groupsWithStudents = [...new Set(active.map(e => e.activityId))];
    const groupsGraded = groupsWithStudents.filter(id => active.filter(e => e.activityId === id).every(e => e.finalGrade !== null));
    const withGrade = active.filter(e => e.finalGrade !== null);
    const validated = withGrade.filter(e => e.validated);
    const accredited = enrollmentsState.filter(e => e.status === 'Acreditado');
    const certificates = accredited.filter(e => e.constancia);

    // GUÍA: Auxiliar de bar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
    // Entradas: label, done, total, hint.
    const      
bar = (label, done, total, hint) => {
        const pct = total ? Math.round(done / total * 100) : 0;
        return SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#bar-1", [`${label}`, `${done}`, `${total}`, `${pct}`, `${hint}`]);
    };

    box.innerHTML =
        bar('Grupos con calificaciones capturadas', groupsGraded.length, groupsWithStudents.length,
            isGradeCaptureOpen() ? `Captura abierta hasta el ${formatDate(periodCalendar.gradesEnd)}` : 'Captura cerrada para docentes') +
        bar('Calificaciones validadas por Secretaría', validated.length, withGrade.length, 'Necesario para generar constancias') +
        bar('Constancias generadas', certificates.length, accredited.length, 'De los estudiantes acreditados');

    document.getElementById('supervision-log').innerHTML = activityLog.slice(0, 6).map(l => SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#fragmento-2", [`${escapeHTML(l.action)}`, `${escapeHTML(l.detail)}`, `${escapeHTML(l.user)}`, `${formatDateTime(l.date)}`])).join('') || '<li class="muted">Sin actividad registrada.</li>';
}

/** Estado del sistema y respaldo (Administrador). */

// GUÍA: Prepara la presentación de respaldo página. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderBackupPage() {
    const tbody = document.getElementById('backup-tbody');
    if (!tbody) return;
    const tables = [
        ['Usuarios', usersState.length], ['Estudiantes (padrón)', studentsState.length],
        ['Grupos de actividades', activitiesState.length], ['Inscripciones', enrollmentsState.length],
        ['Eventos', eventsState.length], ['Artículos de inventario', inventoryState.length],
        ['Movimientos de inventario', inventoryMovements.length], ['Registros de bitácora', activityLog.length]
    ];
    tbody.innerHTML = tables.map(([name, n]) => SGAEVistaHTML.render("vistas/acceso/secciones/19-render-activity-log#fragmento-3", [`${name}`, `${n}`])).join('');
    document.getElementById('backup-last').textContent = lastBackupAt ? formatDateTime(lastBackupAt) : 'Aún no se ha descargado ningún respaldo en esta sesión';
}

/** Fecha del último respaldo descargado. */
let lastBackupAt = null;

/**
 * Descarga un respaldo en JSON con toda la información. Las contraseñas NO
 * se incluyen. Con la base de datos real el respaldo se hace en el servidor.
 */

// GUÍA: Auxiliar de descargar respaldo: revisar la transformación de entradas y el resultado utilizado por el módulo.
function downloadBackup() {
    if (!requirePermission('sistema.respaldo')) return;
    const data = {
        generado: new Date().toISOString(),
        periodo: SYSTEM_CONFIG.currentPeriod,
        calendario: periodCalendar,
        usuarios: usersState.map(({ password, ...u }) => u),
        alumnos: studentsState,
        grupos: activitiesState,
        inscripciones: enrollmentsState,
        rubricas: rubricsState,
        actividadesEvaluables: tasksState,
        eventos: eventsState,
        inventario: inventoryState,
        movimientosInventario: inventoryMovements,
        bitacora: activityLog
    };
    try {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `respaldo_sgae_${todayISO()}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        lastBackupAt = new Date().toISOString();
        logEvent('Respaldo', 'Descarga de respaldo completo');
        renderBackupPage();
        notify('✅ Respaldo descargado.');
    } catch (error) {
        notify(`❌ No se pudo generar el respaldo: ${error.message}`);
    }
}