// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/04-render-topbar.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método startSession: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function startSession(user) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('toast').classList.add('hidden');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    currentUser = user;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    currentRole = user ? user.role : 'invitado';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (user) user.lastLogin = new Date().toISOString();

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    selectedStudentCertificateId = null;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(currentRole!=='invitado')initTeacherGroup();

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('login-form').reset();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    ['login-user', 'login-password'].forEach(id => setFieldError(id, '', false));

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTopbar();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderSidebar();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    showScreen('app');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    navigate(window.SGAEPaginas?.actual('acceso')||getAllowedPages(currentRole)[0]);
}


// [BÁSICO] Función/método logout: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function logout() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const wasGuest = !currentUser;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(wasGuest&&window.SGAEPaginas?.actual('acceso')){location.assign('/');return;}
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (!wasGuest) fetch('/api/auth/logout',{method:'POST',credentials:'same-origin'}).catch(()=>{});
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    currentUser = null;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    currentRole = 'invitado';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    currentPage = null;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    showScreen('login');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!wasGuest) notify('Sesión cerrada correctamente.');
}


// [BÁSICO] Función/método renderTopbar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderTopbar() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('topbar-user-name').textContent = currentUser ? currentUser.name : 'Invitado';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('topbar-user-role').textContent = currentUser ? ROLE_LABELS[currentRole] : 'Sin cuenta';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    document.getElementById('topbar-session-btn').textContent = currentUser ? 'Cerrar sesión' : 'Iniciar sesión';
}


// [BÁSICO] Función/método renderSidebar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderSidebar() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const nav = document.getElementById('sidebar-nav');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(currentRole==='invitado'&&window.SGAEPaginas){
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      nav.replaceChildren();
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
      for(const group of ROLE_MENUS.invitado){const title=document.createElement('div');title.className='nav-group-title';title.textContent=group.title;nav.append(title);for(const item of group.items){const a=document.createElement('a');a.className='nav-item';a.dataset.page=item.page;a.href=window.SGAEPaginas.url('acceso',item.page);a.textContent=item.label;nav.append(a);}}return;
    }
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    nav.innerHTML = (ROLE_MENUS[currentRole] || []).map(group=>({...group,items:group.items.filter(item=>getAllowedPages(currentRole).includes(item.page))})).filter(group=>group.items.length).map(group => `
        <div class="nav-group-title">${group.title}</div>
        ${group.items.map(item => SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#fragmento-1", [`${item.page}`, `${item.page}`, `${item.label}`])).join('')}
    `).join('');
}


// [BÁSICO] Función/método navigate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function navigate(pageId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!getAllowedPages(currentRole).includes(pageId)) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⛔ Esta sección no está disponible para tu tipo de usuario.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(currentRole==='invitado'&&window.SGAEPaginas?.cambio('acceso',pageId))return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.querySelectorAll('.page').forEach(page => page.classList.add('hidden'));
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById(pageId).classList.remove('hidden');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.page === pageId));

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('teacher-toolbar').classList.toggle('hidden', !pageId.startsWith('page-teacher-'));

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (pageId === 'page-account-edit') fillAccountEditForm();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (pageId === 'page-account-cancel') resetCancelForm()
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (pageId === 'page-sec-lists') renderSecretariaLists();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (pageId === 'page-sec-students') renderSecretariaStudentsTable();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (pageId === 'page-sec-validation') renderSecretariaValidationTable();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (pageId === 'page-sec-certificates') renderSecretariaCertificatesTable();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (pageId === 'page-dept-reports') renderReportTables();

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    currentPage = pageId;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    toggleSidebar(false);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.scrollTo(0, 0);
}


// [BÁSICO] Función/método renderAll: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderAll() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(currentRole==='invitado'&&window.SGAEPaginas?.actual('acceso')){
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(document.getElementById('public-activities-grid'))renderPublicActivitiesGrid();
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(document.getElementById('public-events-board'))renderEventsBoard('public-events-board','invitado');
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(document.getElementById('map-places'))renderMapPage();
      // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      applySectionBanners();return;
    }
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    populateDisciplineOptions();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    populateTeacherOptions();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAdminActivitiesTable();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAdminRequestsTables();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderInventoryTable();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAdminEventsTable();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderCalendarForm();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (['departamento','secretaria'].includes(currentRole)) renderReportTables();  
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderStudentView();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderEventsBoard('student-events-board', 'alumno');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTeacherView();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderPublicActivitiesGrid();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderEventsBoard('public-events-board', 'invitado');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAdminUsersTable();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAccountInfo();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderMapPage();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderPermissionsMatrix('permissions-matrix', currentRole);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    applySectionBanners();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderSupervision();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderActivityLog();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderBackupPage();
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const EVENT_STATUS_META = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    futuro: { label: 'Eventos futuros', badge: 'badge-info', text: 'Próximo', empty: 'No hay eventos programados próximamente.' },
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    presente: { label: 'Eventos presentes', badge: 'badge-success', text: 'En curso', empty: 'No hay eventos en curso el día de hoy.' },
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    pasado: { label: 'Eventos pasados', badge: 'badge-neutral', text: 'Finalizado', empty: 'Aún no hay eventos finalizados.' }
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const EVENT_CATEGORY_BADGES = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Deportivo': 'badge-info',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Cultural': 'badge-warning',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Cívico': 'badge-neutral',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'Académico': 'badge-success'
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const eventsBoardSelection = {};
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const eventsBoardAudience = {};


// [BÁSICO] Función/método getEventTemporalStatus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getEventTemporalStatus(ev, today) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(['futuro','presente','pasado'].includes(ev.estadoTemporal))return ev.estadoTemporal;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const inicio=ev.startAt?new Date(ev.startAt).getTime():NaN;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const fin=ev.endAt?new Date(ev.endAt).getTime():NaN;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(Number.isFinite(inicio)&&Number.isFinite(fin)){
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const ahora=Date.now();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ahora<inicio?'futuro':ahora>=fin?'pasado':'presente';
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (today < ev.start) return 'futuro';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (today > ev.end) return 'pasado';
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return 'presente';
}


// [BÁSICO] Función/método getVisibleEvents: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getVisibleEvents(viewerRole) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return eventsState.filter(ev => viewerRole === 'invitado' ? ev.audience === 'Público' : true);
}


// [BÁSICO] Función/método renderEventsBoard: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderEventsBoard(containerId, viewerRole) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const container = document.getElementById(containerId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!container) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    eventsBoardAudience[containerId] = viewerRole;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const today = todayISO();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groups = { futuro: [], presente: [], pasado: [] };
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    getVisibleEvents(viewerRole).forEach(ev => groups[getEventTemporalStatus(ev, today)].push(ev));

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    groups.futuro.sort((a, b) => a.start.localeCompare(b.start));
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    groups.presente.sort((a, b) => a.end.localeCompare(b.end));
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    groups.pasado.sort((a, b) => b.end.localeCompare(a.end));

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const p=window.SGAEPaginas?.sub('acceso');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const active = (viewerRole==='invitado'&&p?.action==='eventos'?p.id:null)||eventsBoardSelection[containerId] || (groups.presente.length?'presente':groups.futuro.length?'futuro':groups.pasado.length?'pasado':'presente');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const list = groups[active];

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tabsHTML = ['futuro', 'presente', 'pasado'].map(status => SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#fragmento-2", [`${status === active ? 'active' : ''}`, `${containerId}`, `${status}`, `${EVENT_STATUS_META[status].label}`, `${groups[status].length}`])).join('');

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const cardsHTML = list.length
        ? list.map(ev => buildEventCard(ev, active, today)).join('')
        : SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#renderEventsBoard-1", [`${EVENT_STATUS_META[active].empty}`]);

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    container.innerHTML = `<nav class="tabs-nav">${tabsHTML}</nav><div class="cards-grid">${cardsHTML}</div>`;
}


// [BÁSICO] Función/método selectEventsTab: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function selectEventsTab(containerId, status) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(currentRole==='invitado'&&window.SGAEPaginas?.abrir('acceso','page-guest-events',status))return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    eventsBoardSelection[containerId] = status;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderEventsBoard(containerId, eventsBoardAudience[containerId]);
}


// [BÁSICO] Función/método buildEventCard: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildEventCard(ev, status, today) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const meta = EVENT_STATUS_META[status];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const dateRange = ev.start === ev.end ? formatDate(ev.start) : `${formatDate(ev.start)} al ${formatDate(ev.end)}`;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let relative = '';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (status === 'futuro') {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const n = daysBetween(today, ev.start);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        relative = n === 1 ? '⏳ Comienza mañana' : `⏳ Faltan ${n} días`;
    } else if (status === 'presente') {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const n = daysBetween(today, ev.end);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        relative = n === 0 ? '🔴 Último día del evento' : (n === 1 ? '🔴 Termina mañana' : `🔴 Termina en ${n} días`);
    } else {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const n = daysBetween(ev.end, today);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        relative = n === 1 ? '✔️ Finalizó ayer' : `✔️ Finalizó hace ${n} días`;
    }

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#buildEventCard-1", [`${EVENT_CATEGORY_BADGES[ev.category] || 'badge-info'}`, `${escapeHTML(ev.category)}`, `${meta.badge}`, `${meta.text}`, `${escapeHTML(ev.title)}`, `${dateRange}`, `${escapeHTML(ev.time)}`, `${escapeHTML(ev.location)}`, `${escapeHTML(ev.description)}`, `${relative}`, `${status === 'pasado' ? SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#buildEventCard-2", [`${ev.id}`, `${(ev.photos || []).length ? ` · ${ev.photos.length} fotos` : ''}`]) : ''}`]);
}



// [BÁSICO] Función/método populateDisciplineOptions: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function populateDisciplineOptions() {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const disciplines = [...new Set(activitiesState.map(a => a.discipline))].sort();

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const datalist = document.getElementById('discipline-options');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    if (datalist) datalist.innerHTML = disciplines.map(d => `<option value="${escapeHTML(d)}">`).join('');  

    // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const select = document.getElementById('inv-discipline');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (select) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const current = select.value;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        select.innerHTML = [...disciplines, 'General'].map(d => `<option value="${escapeHTML(d)}">${escapeHTML(d)}</option>`).join('');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (current) select.value = current;
    }
}


// [BÁSICO] Función/método renderAdminActivitiesTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderAdminActivitiesTable() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('admin-activities-tbody');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = activitiesState.map(act => SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#fragmento-3", [`${act.id}`, `${buildActivityLogo(act.name, 'sm')}`, `${escapeHTML(act.name)}`, `${CATEGORY_BADGES[act.category] || 'badge-info'}`, `${act.category}`, `${escapeHTML(act.discipline)}`, `${escapeHTML(act.teacher)}`, `${escapeHTML(act.group)}`, `${buildGroupTypeBadge(act)}`, `${escapeHTML(act.schedule)}`, `${escapeHTML(act.location)}`, `${act.taken}`, `${act.capacity}`, `${formatDate(act.closeDate)}`, `${act.status === 'Activo' ? 'badge-success' : 'badge-danger'}`, `${act.status}`, `${act.id}`, `${currentRole === 'departamento' && act.idSql ? SGAEVistaHTML.render("vistas/acceso/secciones/04-render-topbar#fragmento-4", [`${act.idSql}`]) : ''}`, `${act.id}`])).join('');

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const active = activitiesState.filter(a => a.status === 'Activo');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.getElementById('kpi-total-activities').innerText = new Set(active.map(a => a.name)).size;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.getElementById('kpi-open-groups').innerText = active.filter(a => a.taken < a.capacity).length;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.getElementById('kpi-total-enrolled').innerText = activitiesState.reduce((sum, a) => sum + a.taken, 0).toLocaleString('es-MX');
}