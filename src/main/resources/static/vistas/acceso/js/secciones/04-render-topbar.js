/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 04 render topbar. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/04-render-topbar.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   startSession, logout, renderTopbar, renderSidebar, navigate, renderAll
 *   getEventTemporalStatus, getVisibleEvents, renderEventsBoard, selectEventsTab, buildEventCard, populateDisciplineOptions
 *   renderAdminActivitiesTable
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   toast, login-form, .modal-overlay, topbar-user-name
 *   topbar-user-role, topbar-session-btn, sidebar-nav, .page
 *   .nav-item, teacher-toolbar, public-activities-grid, public-events-board
 *   map-places, discipline-options, inv-discipline, admin-activities-tbody
 *   kpi-total-activities, kpi-open-groups, kpi-total-enrolled
 */




'use strict';


/**
 * Inicia la sesión: guarda al usuario, arma el menú de su rol y abre su
 * página de inicio.
 * @param {object|null} user - null para invitado
 */

// GUÍA: Auxiliar de iniciar session: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: toast, login-form.
// Entradas: user.
function startSession(user) {
    document.getElementById('toast').classList.add('hidden');
    currentUser = user;
    currentRole = user ? user.role : 'invitado';
    if (user) user.lastLogin = new Date().toISOString();

    // Reinicia el estado de las vistas que dependen del usuario
    selectedStudentCertificateId = null;
    if(currentRole!=='invitado')initTeacherGroup();

    document.getElementById('login-form').reset();
    ['login-user', 'login-password'].forEach(id => setFieldError(id, '', false));

    renderTopbar();
    renderSidebar();
    renderAll();
    showScreen('app');
    navigate(window.SGAEPaginas?.actual('acceso')||getAllowedPages(currentRole)[0]);
}

/** Cierra la sesión y regresa al inicio de sesión. */

// GUÍA: Auxiliar de logout: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Utiliza fetch para comunicarse por HTTP. Puede cambiar la dirección del navegador.
function logout() {
    const wasGuest = !currentUser;
    if(wasGuest&&window.SGAEPaginas?.actual('acceso')){location.assign('/');return;}
    if (!wasGuest) fetch('/api/auth/logout',{method:'POST',credentials:'same-origin'}).catch(()=>{});
    currentUser = null;
    currentRole = 'invitado';
    currentPage = null;
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
    showScreen('login');
    if (!wasGuest) notify('Sesión cerrada correctamente.');
}

/** Encabezado: nombre, rol y botón de sesión. */

// GUÍA: Prepara la presentación de barra superior. Los cambios visuales deben respetar identificadores y datos recibidos.
// Busca elementos: topbar-user-name, topbar-user-role, topbar-session-btn.
function renderTopbar() {
    document.getElementById('topbar-user-name').textContent = currentUser ? currentUser.name : 'Invitado';
    document.getElementById('topbar-user-role').textContent = currentUser ? ROLE_LABELS[currentRole] : 'Sin cuenta';
    document.getElementById('topbar-session-btn').textContent = currentUser ? 'Cerrar sesión' : 'Iniciar sesión';
}

/** Menú lateral con las páginas permitidas para el rol. */

// GUÍA: Prepara la presentación de barra lateral. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderSidebar() {
    const nav = document.getElementById('sidebar-nav');
    if(currentRole==='invitado'&&window.SGAEPaginas){
      nav.replaceChildren();
      for(const group of ROLE_MENUS.invitado){const title=document.createElement('div');title.className='nav-group-title';title.textContent=group.title;nav.append(title);for(const item of group.items){const a=document.createElement('a');a.className='nav-item';a.dataset.page=item.page;a.href=window.SGAEPaginas.url('acceso',item.page);a.textContent=item.label;nav.append(a);}}return;
    }
    nav.innerHTML = (ROLE_MENUS[currentRole] || []).map(group=>({...group,items:group.items.filter(item=>getAllowedPages(currentRole).includes(item.page))})).filter(group=>group.items.length).map(group => SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#html-local-1", [`${group.title}`, `${group.items.map(item => SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#fragmento-1", [`${item.page}`, `${item.page}`, `${item.label}`])).join('')}`])).join('');
}

/**
 * Abre una página del sistema. Si la página no pertenece al menú del rol,
 * se rechaza (restricción de vistas por rol).
 * @param {string} pageId
 */

// GUÍA: Control de acceso a la interfaz o flujo: navigate. Conservar el contexto y los identificadores utilizados.
// Busca elementos: .page, .nav-item, teacher-toolbar.
// Entradas: pageId.
function navigate(pageId) {
    if (!getAllowedPages(currentRole).includes(pageId)) {
        notify('⛔ Esta sección no está disponible para tu tipo de usuario.');
        return;
    }

    if(currentRole==='invitado'&&window.SGAEPaginas?.cambio('acceso',pageId))return;
    document.querySelectorAll('.page').forEach(page => page.classList.add('hidden'));
    document.getElementById(pageId).classList.remove('hidden');
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.page === pageId));

    // El selector de grupo solo aparece en las páginas del docente
    document.getElementById('teacher-toolbar').classList.toggle('hidden', !pageId.startsWith('page-teacher-'));

    // Preparación propia de algunas páginas
    if (pageId === 'page-account-edit') fillAccountEditForm();
    if (pageId === 'page-account-cancel') resetCancelForm()
    if (pageId === 'page-sec-lists') renderSecretariaLists();
    if (pageId === 'page-sec-students') renderSecretariaStudentsTable();
    if (pageId === 'page-sec-validation') renderSecretariaValidationTable();
    if (pageId === 'page-sec-certificates') renderSecretariaCertificatesTable();
    if (pageId === 'page-dept-reports') renderReportTables();

    currentPage = pageId;
    toggleSidebar(false);
    window.scrollTo(0, 0);
}

/**
 * Vuelve  dibujar todas las vistas a partir del estado en memoria.
 * Se llama después de cualquier cambio para que todas las vistas queden
 * sincronizadas (por ejemplo, una aprobación del Departamento se refleja
 * en la lista del Docente y en el historial del Estudiante).
 */

// GUÍA: Prepara la presentación de all. Los cambios visuales deben respetar identificadores y datos recibidos.
// Busca elementos: public-activities-grid, public-events-board, map-places.
function renderAll() {
    if(currentRole==='invitado'&&window.SGAEPaginas?.actual('acceso')){
      if(document.getElementById('public-activities-grid'))renderPublicActivitiesGrid();
      if(document.getElementById('public-events-board'))renderEventsBoard('public-events-board','invitado');
      if(document.getElementById('map-places'))renderMapPage();
      applySectionBanners();return;
    }
    populateDisciplineOptions();
    populateTeacherOptions();
    // Departamento
    renderAdminActivitiesTable();
    renderAdminRequestsTables();
    renderInventoryTable();
    renderAdminEventsTable();
    renderCalendarForm();
    if (['departamento','secretaria'].includes(currentRole)) renderReportTables(); // U07: no consultar datos privados como invitado.
    // Secretaria
    //renderSecretariaView();
    // Estudiante
    renderStudentView();
    renderEventsBoard('student-events-board', 'alumno');
    // Docente
    renderTeacherView();
    // Invitado
    renderPublicActivitiesGrid();
    renderEventsBoard('public-events-board', 'invitado');
    // Administrador y comunes
    renderAdminUsersTable();
    renderAccountInfo();
    // Estudiante e invitado
    renderMapPage();
    // Roles y permisos (resalta el rol del usuario)
    renderPermissionsMatrix('permissions-matrix', currentRole);
    applySectionBanners();
    renderSupervision();
    renderActivityLog();
    renderBackupPage();
}

/* ==========================================================================
   6. MÓDULO DE EVENTOS (FUTUROS, PRESENTES Y PASADOS)
   Solución: un solo arreglo de eventos con fecha de inicio y término, y una
   función que clasifica cada evento en tiempo real. La misma función de
   dibujo (renderEventsBoard) se reutiliza para Estudiante e Invitado; lo único
   que cambia es el filtro de audiencia.
   ========================================================================== */

/** Textos y estilos de cada grupo temporal. */
const EVENT_STATUS_META = {
    futuro: { label: 'Eventos futuros', badge: 'badge-info', text: 'Próximo', empty: 'No hay eventos programados próximamente.' },
    presente: { label: 'Eventos presentes', badge: 'badge-success', text: 'En curso', empty: 'No hay eventos en curso el día de hoy.' },
    pasado: { label: 'Eventos pasados', badge: 'badge-neutral', text: 'Finalizado', empty: 'Aún no hay eventos finalizados.' }
};

/** Color del badge según la categoría del evento. */
const EVENT_CATEGORY_BADGES = {
    'Deportivo': 'badge-info',
    'Cultural': 'badge-warning',
    'Cívico': 'badge-neutral',
    'Académico': 'badge-success'
};

/** Pestaña seleccionada en cada tablero: { idContenedor: 'futuro'|'presente'|'pasado' } */
const eventsBoardSelection = {};
/** Rol que ve cada tablero: { idContenedor: 'alumno'|'invitado' } */
const eventsBoardAudience = {};

/**
 * Clasifica un evento comparando sus fechas con hoy.
 * Las cadenas 'AAAA-MM-DD' se pueden comparar directamente como texto.
 * @param {object} ev
 * @param {string} today - 'AAAA-MM-DD'
 * @returns {'futuro'|'presente'|'pasado'}
 */

// GUÍA: Consulta o preparación de obtener evento temporal estado. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: ev, today.
function getEventTemporalStatus(ev, today) {
    if(['futuro','presente','pasado'].includes(ev.estadoTemporal))return ev.estadoTemporal;
    const inicio=ev.startAt?new Date(ev.startAt).getTime():NaN;
    const fin=ev.endAt?new Date(ev.endAt).getTime():NaN;
    if(Number.isFinite(inicio)&&Number.isFinite(fin)){
        const ahora=Date.now();
        return ahora<inicio?'futuro':ahora>=fin?'pasado':'presente';
    }
    if (today < ev.start) return 'futuro';
    if (today > ev.end) return 'pasado';
    return 'presente';
}

/**
 * Filtra los eventos que puede ver un rol.
 * El invitado solo ve eventos públicos; el estudiante ve todos.
 */

// GUÍA: Consulta o preparación de obtener visible eventos. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: viewerRole.
function getVisibleEvents(viewerRole) {
    return eventsState.filter(ev => viewerRole === 'invitado' ? ev.audience === 'Público' : true);
}

/**
 * Dibuja el tablero de eventos con sus tres pestañas.
 * @param {string} containerId - Contenedor donde se dibuja
 * @param {'alumno'|'invitado'} viewerRole - Rol que consulta
 */

// GUÍA: Prepara la presentación de eventos board. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: containerId, viewerRole.
function renderEventsBoard(containerId, viewerRole) {
    const container = document.getElementById(containerId);
    if (!container) return;
    eventsBoardAudience[containerId] = viewerRole;

    const today = todayISO();
    const groups = { futuro: [], presente: [], pasado: [] };
    getVisibleEvents(viewerRole).forEach(ev => groups[getEventTemporalStatus(ev, today)].push(ev));

    // Orden: próximos del más cercano al más lejano; presentes por el que
    // termina antes; pasados del más reciente al más antiguo.
    groups.futuro.sort((a, b) => a.start.localeCompare(b.start));
    groups.presente.sort((a, b) => a.end.localeCompare(b.end));
    groups.pasado.sort((a, b) => b.end.localeCompare(a.end));

    const p=window.SGAEPaginas?.sub('acceso');
    const active = (viewerRole==='invitado'&&p?.action==='eventos'?p.id:null)||eventsBoardSelection[containerId] || (groups.presente.length?'presente':groups.futuro.length?'futuro':groups.pasado.length?'pasado':'presente');
    const list = groups[active];

    const tabsHTML = ['futuro', 'presente', 'pasado'].map(status => SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#fragmento-2", [`${status === active ? 'active' : ''}`, `${containerId}`, `${status}`, `${EVENT_STATUS_META[status].label}`, `${groups[status].length}`])).join('');

    const cardsHTML = list.length
        ? list.map(ev => buildEventCard(ev, active, today)).join('')
        : SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#renderEventsBoard-1", [`${EVENT_STATUS_META[active].empty}`]);

    container.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#html-local-2", [`${tabsHTML}`, `${cardsHTML}`]);
}

/**
 * Cambia la pestaña de un tablero de eventos.
 * @param {string} containerId
 * @param {'futuro'|'presente'|'pasado'} status
 */

// GUÍA: Consulta o preparación de seleccionar eventos tab. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: containerId, status.
function selectEventsTab(containerId, status) {
    if(currentRole==='invitado'&&window.SGAEPaginas?.abrir('acceso','page-guest-events',status))return;
    eventsBoardSelection[containerId] = status;
    renderEventsBoard(containerId, eventsBoardAudience[containerId]);
}

/**
 * Genera la tarjeta de un evento con un texto relativo
 * ("Faltan 5 días", "Termina en 2 días", "Finalizó hace 3 días").
 */

// GUÍA: Auxiliar de construir evento card: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: ev, status, today.
function buildEventCard(ev, status, today) {
    const meta = EVENT_STATUS_META[status];
    const dateRange = ev.start === ev.end ? formatDate(ev.start) : `${formatDate(ev.start)} al ${formatDate(ev.end)}`;

    let relative = '';
    if (status === 'futuro') {
        const n = daysBetween(today, ev.start);
        relative = n === 1 ? '⏳ Comienza mañana' : `⏳ Faltan ${n} días`;
    } else if (status === 'presente') {
        const n = daysBetween(today, ev.end);
        relative = n === 0 ? '🔴 Último día del evento' : (n === 1 ? '🔴 Termina mañana' : `🔴 Termina en ${n} días`);
    } else {
        const n = daysBetween(ev.end, today);
        relative = n === 1 ? '✔️ Finalizó ayer' : `✔️ Finalizó hace ${n} días`;
    }

    return SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#buildEventCard-1", [`${EVENT_CATEGORY_BADGES[ev.category] || 'badge-info'}`, `${escapeHTML(ev.category)}`, `${meta.badge}`, `${meta.text}`, `${escapeHTML(ev.title)}`, `${dateRange}`, `${escapeHTML(ev.time)}`, `${escapeHTML(ev.location)}`, `${escapeHTML(ev.description)}`, `${relative}`, `${status === 'pasado' ? SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#buildEventCard-2", [`${ev.id}`, `${(ev.photos || []).length ? ` · ${ev.photos.length} fotos` : ''}`]) : ''}`]);
}

/* ==========================================================================
   7. VISTA JEFE DE DEPARTAMENTO
   ========================================================================== */

/**
 * Llena la lista de disciplinas del formulario de actividades (datalist) y
 * del formulario de inventario (select) a partir de las actividades.
 */

// GUÍA: Auxiliar de populate discipline opciones: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: discipline-options, inv-discipline.
function populateDisciplineOptions() {
    const disciplines = [...new Set(activitiesState.map(a => a.discipline))].sort();

    const datalist = document.getElementById('discipline-options');
    if (datalist) datalist.innerHTML = disciplines.map(d => SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#html-local-3", [`${escapeHTML(d)}`])).join(''); // legado opcional

    const select = document.getElementById('inv-discipline');
    if (select) {
        const current = select.value;
        select.innerHTML = [...disciplines, 'General'].map(d => SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#html-local-4", [`${escapeHTML(d)}`, `${escapeHTML(d)}`])).join('');
        if (current) select.value = current;
    }
}

/** Tabla de actividades y grupos del Departamento (UC-01). */

// GUÍA: Prepara la presentación de admin actividades tabla. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderAdminActivitiesTable() {
    const tbody = document.getElementById('admin-activities-tbody');
    tbody.innerHTML = activitiesState.map(act => SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#fragmento-3", [`${act.id}`, `${buildActivityLogo(act.name, 'sm')}`, `${escapeHTML(act.name)}`, `${CATEGORY_BADGES[act.category] || 'badge-info'}`, `${act.category}`, `${escapeHTML(act.discipline)}`, `${escapeHTML(act.teacher)}`, `${escapeHTML(act.group)}`, `${buildGroupTypeBadge(act)}`, `${escapeHTML(act.schedule)}`, `${escapeHTML(act.location)}`, `${act.taken}`, `${act.capacity}`, `${formatDate(act.closeDate)}`, `${act.status === 'Activo' ? 'badge-success' : 'badge-danger'}`, `${act.status}`, `${act.id}`, `${currentRole === 'departamento' && act.idSql ? SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#fragmento-4", [`${act.idSql}`]) : ''}`, `${act.id}`])).join('');

    // Indicadores del inicio del Departamento (calculados con los datos)
    const active = activitiesState.filter(a => a.status === 'Activo');
    document.getElementById('kpi-total-activities').innerText = new Set(active.map(a => a.name)).size;
    document.getElementById('kpi-open-groups').innerText = active.filter(a => a.taken < a.capacity).length;
    document.getElementById('kpi-total-enrolled').innerText = activitiesState.reduce((sum, a) => sum + a.taken, 0).toLocaleString('es-MX');
}