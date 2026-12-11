// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/12-render-account-info.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';




// [BÁSICO] Función/método renderAccountInfo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderAccountInfo() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const list = document.getElementById('account-info-list');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const permissions = document.getElementById('account-permissions-list');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!currentUser) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        list.innerHTML = '';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        permissions.innerHTML = '';
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const u = currentUser;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows = [
        ['Nombre', escapeHTML(u.name)],
        ['Usuario', escapeHTML(u.username)],
        ['Tipo de usuario', ROLE_LABELS[u.role]],
        ['Correo', escapeHTML(u.email)],
        ['Estado', `<span class="badge ${u.status === 'Activo' ? 'badge-success' : 'badge-danger'}">${u.status}</span>`],
        ['Cuenta creada', formatDate(u.createdAt)],
        ['Último acceso', formatDateTime(u.lastLogin)]
    ];

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (u.role === 'alumno') {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const student = findStudent(u.nc);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const records = enrollmentsState.filter(e => e.nc === u.nc);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const credits = records.filter(e => e.status === 'Acreditado').length;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const active = records.filter(e => ['Pendiente', 'Inscrito'].includes(e.status)).length;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        rows.push(['Matrícula', u.nc]);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        rows.push(['Carrera', escapeHTML(student?.career || '—')]);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        rows.push(['Créditos liberados', `${Math.min(credits, SYSTEM_CONFIG.requiredCredits)} de ${SYSTEM_CONFIG.requiredCredits}`]);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        rows.push(['Inscripciones en curso', active]);
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (u.role === 'maestro') {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const groups = getTeacherGroups();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        rows.push(['Grupos asignados', groups.length ? groups.map(g => `${escapeHTML(g.name)} · ${escapeHTML(g.group)}`).join('<br>') : 'Ninguno']);
    }

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    list.innerHTML = rows.map(([label, value]) => `<dt>${label}</dt><dd>${value}</dd>`).join('');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    permissions.innerHTML = getPermissionLabels(u.role).map(label => `<li>${label}</li>`).join('');
}


// [BÁSICO] Función/método getPermissionLabels: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getPermissionLabels(role) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const keys = ROLE_PERMISSIONS[role] || [];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return PERMISSION_CATALOG.flatMap(group => group.items).filter(item => keys.includes(item.key)).map(item => item.label);
}


// [BÁSICO] Función/método fillAccountEditForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function fillAccountEditForm() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!currentUser) return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const form = document.getElementById('account-edit-form');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    form.reset();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    clearFormErrors('account-edit-form');

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('acc-name').value = currentUser.name;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('acc-email').value = currentUser.email;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('acc-username').value = currentUser.username;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const isStudent = currentUser.role === 'alumno';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('acc-career-field').classList.toggle('hidden', !isStudent);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (isStudent) document.getElementById('acc-career').value = findStudent(currentUser.nc)?.career || '';

    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    updatePasswordMeter('acc-new-password', 'acc-password-rules');
}


// [BÁSICO] Función/método handleAccountEdit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function handleAccountEdit(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('cuenta.propia')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const u = currentUser;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const checks = [
        checkField('acc-name', ['required', 'name']),
        checkField('acc-email', ['required', 'email'], v => isEmailTaken(v, u.id) ? 'Este correo ya lo usa otra cuenta.' : '')
    ];

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const current = document.getElementById('acc-current-password').value;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const next = document.getElementById('acc-new-password').value;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const confirmNext = document.getElementById('acc-new-password2').value;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const changingPassword = Boolean(current || next || confirmNext);

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (changingPassword) {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        checks.push(setFieldError('acc-current-password', current === u.password ? '' : 'La contraseña actual no es correcta.'));
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        checks.push(checkField('acc-new-password', ['required', 'password'],
            // [BÁSICO] Instrucción arrowfunction: realiza el paso que aparece en esta línea dentro del bloque.
            v => v === current ? 'La nueva contraseña debe ser diferente a la actual.' : ''));
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        checks.push(setFieldError('acc-new-password2', next === confirmNext ? '' : 'Las contraseñas no coinciden.'));
    } else {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        ['acc-current-password', 'acc-new-password', 'acc-new-password2'].forEach(id => setFieldError(id, ''));
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (checks.includes(false)) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        focusFirstInvalid('account-edit-form');
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⚠️ Revisa los campos marcados en rojo.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    u.name = document.getElementById('acc-name').value.trim();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    u.email = document.getElementById('acc-email').value.trim();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (changingPassword) u.password = next;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (u.role === 'alumno') {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const student = findStudent(u.nc);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (student) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            student.name = u.name;
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
            student.career = document.getElementById('acc-career').value;
        }
    }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderTopbar();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    navigate('page-account-info');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(changingPassword ? '✅ Datos y contraseña actualizados.' : '✅ Datos actualizados.');
}


// [BÁSICO] Función/método resetCancelForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function resetCancelForm() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('account-cancel-form').reset();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    clearFormErrors('account-cancel-form');

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const consequences = ['Ya no podrás iniciar sesión con esta cuenta.', 'Solo el administrador del sistema podrá reactivarla.'];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (currentUser?.role === 'alumno') {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        consequences.push('Tus solicitudes de inscripción pendientes se cancelarán.');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        consequences.push('Tu historial y tus constancias se conservan.');
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (currentUser?.role === 'administrador') {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        consequences.push('Si eres el único administrador activo no podrás cancelar tu cuenta.');
    }
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('account-cancel-consequences').innerHTML = consequences.map(c => `<li>${c}</li>`).join('');
}


// [BÁSICO] Función/método countActiveAdmins: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function countActiveAdmins() {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return usersState.filter(u => u.role === 'administrador' && u.status === 'Activo').length;
}


// [BÁSICO] Función/método handleAccountCancel: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function handleAccountCancel(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('cuenta.propia')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const u = currentUser;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const okPassword = setFieldError('cancel-password',
        document.getElementById('cancel-password').value === u.password ? '' : 'La contraseña no es correcta.', false);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const okConfirm = setFieldError('cancel-confirm',
        document.getElementById('cancel-confirm').checked ? '' : 'Marca la casilla para confirmar.', false);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!okPassword || !okConfirm) return;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (u.role === 'administrador' && countActiveAdmins() <= 1) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('❌ Eres el único administrador activo. Registra otro administrador antes de cancelar tu cuenta.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    u.status = 'Cancelado';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    u.cancelledAt = todayISO();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    u.cancelReason = document.getElementById('cancel-reason').value || 'Cancelada por el usuario';

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (u.role === 'alumno') {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        enrollmentsState
            .filter(e => e.nc === u.nc && e.status === 'Pendiente')
            .forEach(e => {
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                e.status = 'Rechazado';
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                e.history.push({ status: 'Rechazado', date: todayISO(), note: 'Cuenta cancelada por el estudiante' });
            });
    }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Cuenta cancelada por el usuario', `${u.name} · ${u.cancelReason}`);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logout();
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('Tu cuenta fue cancelada.');
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let editingUserId = null;


// [BÁSICO] Función/método renderAdminUsersTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderAdminUsersTable() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('admin-users-tbody');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roleFilter = document.getElementById('users-role-filter');

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!roleFilter.options.length) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        roleFilter.innerHTML = '<option value="all">Todos los roles</option>' +
            ROLE_ORDER.map(r => `<option value="${r}">${ROLE_LABELS[r]}</option>`).join('');
    }

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const active = usersState.filter(u => u.status === 'Activo').length;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('admin-user-kpis').innerHTML = [
        ['Usuarios registrados', usersState.length],
        ['Activos', active],
        ['Cancelados', usersState.length - active],
        ['Estudiantes', usersState.filter(u => u.role === 'alumno').length]
    ].map(([title, value]) => SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#fragmento-1", [`${title}`, `${value}`])).join('');

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const query = document.getElementById('users-search').value.trim().toLowerCase();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const role = roleFilter.value;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const status = document.getElementById('users-status-filter').value;

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows = usersState.filter(u =>
        (role === 'all' || u.role === role) &&
        (status === 'all' || u.status === status) &&
        (!query || [u.name, u.username, u.email].some(v => v.toLowerCase().includes(query)))
    );

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = rows.length ? rows.map(u => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const isSelf = currentUser && currentUser.id === u.id;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const statusAction = u.status === 'Activo'
            ? SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#fragmento-2", [`${u.id}`, `${isSelf ? 'disabled title="Usa Mi cuenta para cancelar tu propia cuenta"' : ''}`])
            : SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#fragmento-3", [`${u.id}`]);
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#fragmento-4", [`${escapeHTML(u.name)}`, `${isSelf ? ' <span class="badge badge-info">Tú</span>' : ''}`, `${escapeHTML(u.username)}`, `${ROLE_LABELS[u.role]}`, `${escapeHTML(u.email)}`, `${u.status === 'Activo' ? 'badge-success' : 'badge-danger'}`, `${u.status}`, `${u.id}`, `${u.id}`, `${statusAction}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#renderAdminUsersTable-1", []);
}


// [BÁSICO] Función/método openUserForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openUserForm(userId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('usuarios.gestionar')) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    editingUserId = userId || null;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const user = userId ? findUser(userId) : null;

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('user-form').reset();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    clearFormErrors('user-form');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('user-form-title').textContent = user ? 'Modificar usuario' : 'Nuevo usuario';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (user && !canManageAccount(user)) return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('user-role').innerHTML = ROLE_ORDER.filter(r => currentRole === 'administrador' || r !== 'administrador')
        .map(r => `<option value="${r}">${ROLE_LABELS[r]}</option>`).join('');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    document.getElementById('user-password-hint').textContent = user
        ? 'Déjala vacía para conservar la contraseña actual.'
        : 'Mínimo 8 caracteres, mayúscula, minúscula y número.';

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (user) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const student = user.nc ? findStudent(user.nc) : null;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('user-role').value = user.role;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('user-name').value = user.name;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('user-email').value = user.email;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('user-username').value = user.username;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('user-nc').value = user.nc || '';
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('user-teacher').value = user.teacherName || '';
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (student) {
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
            document.getElementById('user-career').value = student.career;
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
            document.getElementById('user-gender').value = student.gender;
        }
    } else {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('user-role').value = 'alumno';
    }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    toggleUserRoleFields();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-user');
}


// [BÁSICO] Función/método toggleUserRoleFields: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function toggleUserRoleFields() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const role = document.getElementById('user-role').value;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('user-student-fields').classList.toggle('hidden', role !== 'alumno');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('user-teacher-field').classList.toggle('hidden', role !== 'maestro');
}