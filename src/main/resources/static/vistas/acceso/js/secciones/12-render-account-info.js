/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 12 render account info. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/12-render-account-info.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderAccountInfo, getPermissionLabels, fillAccountEditForm, handleAccountEdit, resetCancelForm, countActiveAdmins
 *   handleAccountCancel, renderAdminUsersTable, openUserForm, toggleUserRoleFields
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   account-info-list, account-permissions-list, account-edit-form, acc-name
 *   acc-email, acc-username, acc-career-field, acc-career
 *   acc-current-password, acc-new-password, acc-new-password2, account-cancel-form
 *   account-cancel-consequences, cancel-password, cancel-confirm, cancel-reason
 *   admin-users-tbody, users-role-filter, admin-user-kpis, users-search
 *   users-status-filter, user-form, user-form-title, user-role
 *   user-password-hint, user-name, user-email, user-username
 *   user-nc, user-teacher, user-career, user-gender
 *   user-student-fields, user-teacher-field
 */




'use strict';


/* ==========================================================================
   17. MI CUENTA: CONSULTA, MODIFICACIÓN Y CANCELACIÓN
   ========================================================================== */

/** Consulta: muestra los datos, el estado y los permisos del usuario. */

// GUÍA: Prepara la presentación de cuenta info. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Busca elementos: account-info-list, account-permissions-list.
function renderAccountInfo() {
    const list = document.getElementById('account-info-list');
    const permissions = document.getElementById('account-permissions-list');
    if (!currentUser) {
        list.innerHTML = '';
        permissions.innerHTML = '';
        return;
    }

    const u = currentUser;
    const rows = [
        ['Nombre', escapeHTML(u.name)],
        ['Usuario', escapeHTML(u.username)],
        ['Tipo de usuario', ROLE_LABELS[u.role]],
        ['Correo', escapeHTML(u.email)],
        ['Estado', SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#html-local-1", [`${u.status === 'Activo' ? 'badge-success' : 'badge-danger'}`, `${u.status}`])],
        ['Cuenta creada', formatDate(u.createdAt)],
        ['Último acceso', formatDateTime(u.lastLogin)]
    ];

    if (u.role === 'alumno') {
        const student = findStudent(u.nc);
        const records = enrollmentsState.filter(e => e.nc === u.nc);
        const credits = records.filter(e => e.status === 'Acreditado').length;
        const active = records.filter(e => ['Pendiente', 'Inscrito'].includes(e.status)).length;
        rows.push(['Matrícula', u.nc]);
        rows.push(['Carrera', escapeHTML(student?.career || '—')]);
        rows.push(['Créditos liberados', `${Math.min(credits, SYSTEM_CONFIG.requiredCredits)} de ${SYSTEM_CONFIG.requiredCredits}`]);
        rows.push(['Inscripciones en curso', active]);
    }

    if (u.role === 'maestro') {
        const groups = getTeacherGroups();
        rows.push(['Grupos asignados', groups.length ? groups.map(g => `${escapeHTML(g.name)} · ${escapeHTML(g.group)}`).join('<br>') : 'Ninguno']);
    }

    list.innerHTML = rows.map(([label, value]) => SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#html-local-2", [`${label}`, `${value}`])).join('');
    permissions.innerHTML = getPermissionLabels(u.role).map(label => SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#html-local-3", [`${label}`])).join('');
}

/** @returns {string[]} Nombres legibles de los permisos de un rol. */

// GUÍA: Consulta o preparación de obtener permiso labels. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: role.
function getPermissionLabels(role) {
    const keys = ROLE_PERMISSIONS[role] || [];
    return PERMISSION_CATALOG.flatMap(group => group.items).filter(item => keys.includes(item.key)).map(item => item.label);
}

/** Modificación: llena el formulario con los datos actuales. */

// GUÍA: Auxiliar de fill cuenta edit formulario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: account-edit-form, acc-name, acc-email, acc-username, acc-career-field, acc-career.
function fillAccountEditForm() {
    if (!currentUser) return;
    const form = document.getElementById('account-edit-form');
    form.reset();
    clearFormErrors('account-edit-form');

    document.getElementById('acc-name').value = currentUser.name;
    document.getElementById('acc-email').value = currentUser.email;
    document.getElementById('acc-username').value = currentUser.username;

    const isStudent = currentUser.role === 'alumno';
    document.getElementById('acc-career-field').classList.toggle('hidden', !isStudent);
    if (isStudent) document.getElementById('acc-career').value = findStudent(currentUser.nc)?.career || '';

    updatePasswordMeter('acc-new-password', 'acc-password-rules');
}

/**
 * Guarda los cambios de la propia cuenta. El cambio de contraseña es
 * opcional; si se llena cualquier campo de contraseña se piden los tres.
 */

// GUÍA: Auxiliar de procesar cuenta edit: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: acc-current-password, acc-new-password, acc-new-password2, acc-name, acc-email, acc-career.
// Entradas: event.
function handleAccountEdit(event) {
    event.preventDefault();
    if (!requirePermission('cuenta.propia')) return;
    const u = currentUser;

    const checks = [
        checkField('acc-name', ['required', 'name']),
        checkField('acc-email', ['required', 'email'], v => isEmailTaken(v, u.id) ? 'Este correo ya lo usa otra cuenta.' : '')
    ];

    const current = document.getElementById('acc-current-password').value;
    const next = document.getElementById('acc-new-password').value;
    const confirmNext = document.getElementById('acc-new-password2').value;
    const changingPassword = Boolean(current || next || confirmNext);

    if (changingPassword) {
        checks.push(setFieldError('acc-current-password', current === u.password ? '' : 'La contraseña actual no es correcta.'));
        checks.push(checkField('acc-new-password', ['required', 'password'],
            v => v === current ? 'La nueva contraseña debe ser diferente a la actual.' : ''));
        checks.push(setFieldError('acc-new-password2', next === confirmNext ? '' : 'Las contraseñas no coinciden.'));
    } else {
        ['acc-current-password', 'acc-new-password', 'acc-new-password2'].forEach(id => setFieldError(id, ''));
    }

    if (checks.includes(false)) {
        focusFirstInvalid('account-edit-form');
        notify('⚠️ Revisa los campos marcados en rojo.');
        return;
    }

    u.name = document.getElementById('acc-name').value.trim();
    u.email = document.getElementById('acc-email').value.trim();
    if (changingPassword) u.password = next;

    // Mantiene el padrón sincronizado con la cuenta del estudiante
    if (u.role === 'alumno') {
        const student = findStudent(u.nc);
        if (student) {
            student.name = u.name;
            student.career = document.getElementById('acc-career').value;
        }
    }

    renderTopbar();
    renderAll();
    navigate('page-account-info');
    notify(changingPassword ? '✅ Datos y contraseña actualizados.' : '✅ Datos actualizados.');
}

/** Cancelación: limpia el formulario y explica las consecuencias. */

// GUÍA: Auxiliar de restablecer cancel formulario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: account-cancel-form, account-cancel-consequences.
function resetCancelForm() {
    document.getElementById('account-cancel-form').reset();
    clearFormErrors('account-cancel-form');

    const consequences = ['Ya no podrás iniciar sesión con esta cuenta.', 'Solo el administrador del sistema podrá reactivarla.'];
    if (currentUser?.role === 'alumno') {
        consequences.push('Tus solicitudes de inscripción pendientes se cancelarán.');
        consequences.push('Tu historial y tus constancias se conservan.');
    }
    if (currentUser?.role === 'administrador') {
        consequences.push('Si eres el único administrador activo no podrás cancelar tu cuenta.');
    }
    document.getElementById('account-cancel-consequences').innerHTML = consequences.map(c => SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#html-local-4", [`${c}`])).join('');
}

/** @returns {number} Administradores con cuenta activa. */

// GUÍA: Auxiliar de contar activo admins: revisar la transformación de entradas y el resultado utilizado por el módulo.
function countActiveAdmins() {
    return usersState.filter(u => u.role === 'administrador' && u.status === 'Activo').length;
}

/**
 * Cancela la propia cuenta: pide la contraseña y una confirmación.
 * La cuenta no se borra (se conserva el historial); queda en estado
 * "Cancelado" y ya no puede iniciar sesión.
 */

// GUÍA: Auxiliar de procesar cuenta cancel: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: cancel-password, cancel-confirm, cancel-reason.
// Entradas: event.
function handleAccountCancel(event) {
    event.preventDefault();
    if (!requirePermission('cuenta.propia')) return;
    const u = currentUser;

    const okPassword = setFieldError('cancel-password',
        document.getElementById('cancel-password').value === u.password ? '' : 'La contraseña no es correcta.', false);
    const okConfirm = setFieldError('cancel-confirm',
        document.getElementById('cancel-confirm').checked ? '' : 'Marca la casilla para confirmar.', false);
    if (!okPassword || !okConfirm) return;

    if (u.role === 'administrador' && countActiveAdmins() <= 1) {
        notify('❌ Eres el único administrador activo. Registra otro administrador antes de cancelar tu cuenta.');
        return;
    }

    u.status = 'Cancelado';
    u.cancelledAt = todayISO();
    u.cancelReason = document.getElementById('cancel-reason').value || 'Cancelada por el usuario';

    // Las solicitudes pendientes del estudiante se cancelan; el historial se conserva
    if (u.role === 'alumno') {
        enrollmentsState
            .filter(e => e.nc === u.nc && e.status === 'Pendiente')
            .forEach(e => {
                e.status = 'Rechazado';
                e.history.push({ status: 'Rechazado', date: todayISO(), note: 'Cuenta cancelada por el estudiante' });
            });
    }

    logEvent('Cuenta cancelada por el usuario', `${u.name} · ${u.cancelReason}`);
    logout();
    notify('Tu cuenta fue cancelada.');
}

/* ==========================================================================
   18. ADMINISTRACIÓN DE USUARIOS
   El administrador registra, consulta, modifica y cancela/reactiva cuentas.
   ========================================================================== */

/** Usuario que se está editando en el formulario (null = nuevo). */
let editingUserId = null;

/** Tabla de usuarios con búsqueda y filtros. */

// GUÍA: Prepara la presentación de admin usuarios tabla. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderAdminUsersTable() {
    const tbody = document.getElementById('admin-users-tbody');
    const roleFilter = document.getElementById('users-role-filter');

    if (!roleFilter.options.length) {
        roleFilter.innerHTML = '<option value="all">Todos los roles</option>' +
            ROLE_ORDER.map(r => SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#html-local-5", [`${r}`, `${ROLE_LABELS[r]}`])).join('');
    }

    // Indicadores
    const active = usersState.filter(u => u.status === 'Activo').length;
    document.getElementById('admin-user-kpis').innerHTML = [
        ['Usuarios registrados', usersState.length],
        ['Activos', active],
        ['Cancelados', usersState.length - active],
        ['Estudiantes', usersState.filter(u => u.role === 'alumno').length]
    ].map(([title, value]) => SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#fragmento-1", [`${title}`, `${value}`])).join('');

    const query = document.getElementById('users-search').value.trim().toLowerCase();
    const role = roleFilter.value;
    const status = document.getElementById('users-status-filter').value;

    const rows = usersState.filter(u =>
        (role === 'all' || u.role === role) &&
        (status === 'all' || u.status === status) &&
        (!query || [u.name, u.username, u.email].some(v => v.toLowerCase().includes(query)))
    );

    tbody.innerHTML = rows.length ? rows.map(u => {
        const isSelf = currentUser && currentUser.id === u.id;
        const statusAction = u.status === 'Activo'
            ? SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#fragmento-2", [`${u.id}`, `${isSelf ? 'disabled title="Usa Mi cuenta para cancelar tu propia cuenta"' : ''}`])
            : SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#fragmento-3", [`${u.id}`]);
        return SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#fragmento-4", [`${escapeHTML(u.name)}`, `${isSelf ? ' <span class="badge badge-info">Tú</span>' : ''}`, `${escapeHTML(u.username)}`, `${ROLE_LABELS[u.role]}`, `${escapeHTML(u.email)}`, `${u.status === 'Activo' ? 'badge-success' : 'badge-danger'}`, `${u.status}`, `${u.id}`, `${u.id}`, `${statusAction}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#renderAdminUsersTable-1", []);
}

/**
 * Abre el formulario para registrar (sin ID) o modificar (con ID) un usuario.
 * @param {string} [userId]
 */

// GUÍA: Control de acceso a la interfaz o flujo: abrir usuario formulario. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Busca elementos: user-form, user-form-title, user-role, user-password-hint, user-name, user-email, user-username, user-nc.
// Entradas: userId.
function openUserForm(userId) {
    if (!requirePermission('usuarios.gestionar')) return;
    editingUserId = userId || null;
    const user = userId ? findUser(userId) : null;

    document.getElementById('user-form').reset();
    clearFormErrors('user-form');
    document.getElementById('user-form-title').textContent = user ? 'Modificar usuario' : 'Nuevo usuario';
    if (user && !canManageAccount(user)) return;
    document.getElementById('user-role').innerHTML = ROLE_ORDER.filter(r => currentRole === 'administrador' || r !== 'administrador')
        .map(r => SGAEVistaHTML.render("vistas/acceso/secciones/12-render-account-info#html-local-6", [`${r}`, `${ROLE_LABELS[r]}`])).join('');
    document.getElementById('user-password-hint').textContent = user
        ? 'Déjala vacía para conservar la contraseña actual.'
        : 'Mínimo 8 caracteres, mayúscula, minúscula y número.';

    if (user) {
        const student = user.nc ? findStudent(user.nc) : null;
        document.getElementById('user-role').value = user.role;
        document.getElementById('user-name').value = user.name;
        document.getElementById('user-email').value = user.email;
        document.getElementById('user-username').value = user.username;
        document.getElementById('user-nc').value = user.nc || '';
        document.getElementById('user-teacher').value = user.teacherName || '';
        if (student) {
            document.getElementById('user-career').value = student.career;
            document.getElementById('user-gender').value = student.gender;
        }
    } else {
        document.getElementById('user-role').value = 'alumno';
    }

    toggleUserRoleFields();
    openModal('modal-user');
}

/** Muestra los campos propios del rol elegido (matrícula o nombre de docente). */

// GUÍA: Auxiliar de alternar usuario rol fields: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: user-role, user-student-fields, user-teacher-field.
function toggleUserRoleFields() {
    const role = document.getElementById('user-role').value;
    document.getElementById('user-student-fields').classList.toggle('hidden', role !== 'alumno');
    document.getElementById('user-teacher-field').classList.toggle('hidden', role !== 'maestro');
}