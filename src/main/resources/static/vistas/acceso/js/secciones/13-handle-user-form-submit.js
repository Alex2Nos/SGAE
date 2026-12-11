// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/13-handle-user-form-submit.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método handleUserFormSubmit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function handleUserFormSubmit(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('usuarios.gestionar')) return;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const id = editingUserId;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const role = document.getElementById('user-role').value;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
value = fieldId => document.getElementById(fieldId).value.trim();

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const checks = [
        checkField('user-name', ['required', 'name']),
        checkField('user-email', ['required', 'email'], v => isEmailTaken(v, id) ? 'Este correo ya lo usa otra cuenta.' : ''),
        checkField('user-username', ['required', 'username'], v => isUsernameTaken(v, id) ? 'Este usuario ya existe.' : ''),
        checkField('user-password', id ? ['password'] : ['required', 'password'])
    ];

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (role === 'alumno') {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        checks.push(checkField('user-nc', ['required', 'nc'], v => isNcTakenByAccount(v, id) ? 'Ya existe una cuenta con esta matrícula.' : ''));
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        checks.push(checkField('user-career', ['required']));
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (role === 'maestro') {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        checks.push(checkField('user-teacher', ['required']));
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (id && currentUser.id === id && role !== 'administrador') {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        checks.push(setFieldError('user-role', 'No puedes cambiar tu propio rol de administrador.'));
    } else {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        setFieldError('user-role', '', false);
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (checks.includes(false)) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        focusFirstInvalid('user-form');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const data = {
        role,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        name: value('user-name'),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        email: value('user-email'),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        username: value('user-username'),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        nc: role === 'alumno' ? value('user-nc') : undefined,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        teacherName: role === 'maestro' ? value('user-teacher') : undefined
    };
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const password = document.getElementById('user-password').value;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (id) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const user = findUser(id);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        Object.assign(user, data);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (password) user.password = password;
    } else {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        usersState.push({
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            id: generateNextId(usersState, 'USR-', 3),
            ...data,
            password,
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            status: 'Activo',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            createdAt: todayISO(),
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            lastLogin: null
        });
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (role === 'alumno') {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const student = findStudent(data.nc);
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const career = document.getElementById('user-career').value;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const gender = document.getElementById('user-gender').value;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (student) Object.assign(student, { name: data.name, career, gender });
        else studentsState.push({ nc: data.nc, name: data.name, career, gender });
    }

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (currentUser && currentUser.id === id) renderTopbar();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    closeModal('modal-user');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent(id ? 'Usuario modificado' : 'Usuario registrado', `${data.name} · ${ROLE_LABELS[data.role]}`);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(id ? '✅ Usuario modificado.' : '✅ Usuario registrado.');
}


// [BÁSICO] Función/método canManageAccount: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function canManageAccount(user) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (user.role === 'administrador' && currentRole !== 'administrador') {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⛔ Las cuentas de administrador solo las puede modificar el Administrador del Sistema.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return false;
    }
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return true;
}


// [BÁSICO] Función/método viewUser: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function viewUser(userId) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const u = findUser(userId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!u) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows = [
        ['Nombre', escapeHTML(u.name)],
        ['Usuario', escapeHTML(u.username)],
        ['Rol', ROLE_LABELS[u.role]],
        ['Correo', escapeHTML(u.email)],
        ['Estado', `<span class="badge ${u.status === 'Activo' ? 'badge-success' : 'badge-danger'}">${u.status}</span>`],
        ['Cuenta creada', formatDate(u.createdAt)],
        ['Último acceso', formatDateTime(u.lastLogin)]
    ];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (u.nc) rows.push(['Matrícula', u.nc], ['Carrera', escapeHTML(findStudent(u.nc)?.career || '—')]);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (u.teacherName) rows.push(['Nombre en actividades', escapeHTML(u.teacherName)]);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (u.status === 'Cancelado') rows.push(['Cancelada el', formatDate(u.cancelledAt)], ['Motivo', escapeHTML(u.cancelReason || '—')]);

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('user-detail-list').innerHTML = rows.map(([l, v]) => `<dt>${l}</dt><dd>${v}</dd>`).join('');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-user-detail');
}


// [BÁSICO] Función/método cancelUser: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function cancelUser(userId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('usuarios.gestionar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const u = findUser(userId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (u && !canManageAccount(u)) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!u || (currentUser && currentUser.id === userId)) return;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const reason = prompt(`¿Cancelar la cuenta de ${u.name}?\n\nEscribe el motivo (opcional):`);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (reason === null) return;  

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    u.status = 'Cancelado';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    u.cancelledAt = todayISO();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    u.cancelReason = reason.trim() || 'Cancelada por el administrador';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Cuenta cancelada', `${u.name} · ${u.cancelReason}`);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(`Cuenta de ${u.name} cancelada.`);
}


// [BÁSICO] Función/método reactivateUser: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function reactivateUser(userId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('usuarios.gestionar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const u = findUser(userId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (u && !canManageAccount(u)) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!u) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    u.status = 'Activo';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    delete u.cancelledAt;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    delete u.cancelReason;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Cuenta reactivada', u.name);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(`✅ Cuenta de ${u.name} reactivada.`);
}



// [BÁSICO] Función/método getActivityFamilies: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getActivityFamilies() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const families = [];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const byName = {};
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    activitiesState.forEach(act => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!byName[act.name]) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            byName[act.name] = { name: act.name, category: act.category, discipline: act.discipline, groups: [] };
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            families.push(byName[act.name]);
        }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        byName[act.name].groups.push(act);
    });
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    families.forEach(f => {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        f.teachers = [...new Set(f.groups.map(g => g.teacher))];
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        f.locations = [...new Set(f.groups.map(g => g.location))];
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        f.groups.sort((a, b) => a.group.localeCompare(b.group));
    });
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return families;
}

// [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const CATEGORY_BADGES = Object.fromEntries(ACTIVITY_CATEGORIES.map(c => [c.id, c.badge]));


// [BÁSICO] Función/método buildGroupTypeBadge: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildGroupTypeBadge(act) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return (act.type || act.groupType) === GROUP_TYPES.SELECTIVO
        ? SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#buildGroupTypeBadge-1", [])
        : '';
}


// [BÁSICO] Función/método getInitials: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getInitials(name) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return name.split(/\s+/).filter(w => w.length > 2 || /^[A-ZÁÉÍÓÚ]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}


// [BÁSICO] Función/método buildActivityLogo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildActivityLogo(name, size = '') {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const media = getActivityMedia(name);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const img = media.logo ? `<img src="${escapeHTML(media.logo)}" alt="Logo de ${escapeHTML(name)}" onerror="this.remove()">` : '';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#buildActivityLogo-1", [`${size}`, `${escapeHTML(name)}`, `${getInitials(name)}`, `${img}`]);
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const PUBLIC_ACTIVITY_CATEGORIES = [
    {id:'Deportiva',label:'Actividades deportivas'},
    {id:'Cultural',label:'Actividades culturales'},
    {id:'Cívica',label:'Actividades cívicas'},
    {id:'Académica',label:'Actividades académicas'}
];
// [BÁSICO] Función/método buildCatalogSections: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildCatalogSections(families, mode) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const categorias = mode==='public' ? PUBLIC_ACTIVITY_CATEGORIES : ACTIVITY_CATEGORIES;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return [...categorias, ...[...new Set(families.map(f=>f.category))].filter(id=>!categorias.some(c=>c.id===id)).map(id=>({id,label:id}))].map(cat => {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const list = families.filter(f => f.category === cat.id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!list.length) return '';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
        return SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#fragmento-1", [`${escapeHTML(cat.id)}`, `${escapeHTML(cat.label)}`, `${list.length}`, `${list.map(f => buildActivityFamilyCard(f, mode)).join('')}`]);
    }).join('');
}


// [BÁSICO] Función/método buildActivityFamilyCard: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildActivityFamilyCard(family, mode) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const media = getActivityMedia(family.name);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const nc = getCurrentStudentNc();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const photoCount = media.photos.length;

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groupsHTML = family.groups.map(act => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let side = '';
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (mode === 'student') {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const existing = getActiveEnrollment(nc, act.id);
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            let button;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (existing && existing.activityId === act.id) {
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                button = `<button disabled class="btn btn-success btn-sm">${existing.status === 'Pendiente' ? 'En revisión' : 'Inscrito'}</button>`;
            } else {
                // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const block = getEnrollmentBlock(nc, act);
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                button = block
                    ? SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#fragmento-2", [`${escapeHTML(block.long)}`, `${block.short}`])
                    : SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#fragmento-3", [`${act.id}`]);
            }
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            side = `<div class="group-row-side">${button}</div>`;
        }
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const seats = mode === 'student'
            ? ` · <span class="group-seats ${act.taken >= act.capacity ? 'is-full' : ''}">${Math.max(act.capacity - act.taken, 0)} lugares</span>`
            : '';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#fragmento-4", [`${buildScheduleChip(act.schedule)}`, `${escapeHTML(act.group)}`, `${buildGroupTypeBadge(act)}`, `${seats}`, `${side}`]);
    }).join('');

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const closeInfo = mode === 'student'
        ? `<span>Inscripciones hasta: <strong>${formatDate(periodCalendar.enrollmentEnd < family.groups[0].closeDate ? periodCalendar.enrollmentEnd : family.groups[0].closeDate)}</strong></span>`
        : '';

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const coverImg = media.cover ? `<img src="${escapeHTML(media.cover)}" alt="${escapeHTML(family.name)}" onerror="this.remove()">` : '';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const cover = SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#buildActivityFamilyCard-1", [`${escapeHTML(family.name)}`, `${coverImg}`]);

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#buildActivityFamilyCard-2", [`${escapeHTML([family.name, ...family.teachers, ...family.locations].join(' ').toLowerCase())}`, `${escapeHTML(family.category)}`, `${family.groups.some(g => g.type === GROUP_TYPES.SELECTIVO) ? '1' : '0'}`, `${cover}`, `${buildActivityLogo(family.name)}`, `${CATEGORY_BADGES[family.category] || 'badge-info'}`, `${escapeHTML(family.category)}`, `${escapeHTML(family.name)}`, `${groupsHTML}`, `${escapeHTML(family.teachers.join(', '))}`, `${escapeHTML(family.locations.join(' / '))}`, `${closeInfo}`, `${escapeHTML(family.name)}`, `${photoCount ? ` · ${photoCount} fotos` : ''}`, `${media.albumUrl ? ' · álbum' : ''}`]);
}


// [BÁSICO] Función/método filterActivityCards: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function filterActivityCards(gridId, searchId, filterId) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const query = document.getElementById(searchId).value.trim().toLowerCase();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const category = document.getElementById(filterId).value;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let visible = 0;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const visibleBySection = {};
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.querySelectorAll(`#${gridId} .activity-card`).forEach(card => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const matchesCategory = category === 'all' ||
            (category === 'Selectivo' ? card.dataset.selectivo === '1' : card.dataset.category === category);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const show = card.dataset.search.includes(query) && matchesCategory;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        card.style.display = show ? 'flex' : 'none';
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (show) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            visible++;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            visibleBySection[card.dataset.category] = true;
        }
    });
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.querySelectorAll(`#${gridId} .catalog-section-title`).forEach(title => {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        title.style.display = visibleBySection[title.dataset.section] ? '' : 'none';
    });

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const empty = document.querySelector(`#${gridId} .filter-empty`);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (empty) empty.classList.toggle('hidden', visible > 0);
}


// [BÁSICO] Función/método filterStudentCards: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function filterStudentCards() {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    filterActivityCards('student-activities-grid', 'student-search', 'student-filter-type');
}


// [BÁSICO] Función/método filterCatalogCards: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function filterCatalogCards() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const grid=document.getElementById('public-activities-grid');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const cat=document.getElementById('catalog-filter-type');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const f=window.SGAEPaginas?.filtro('acceso','page-guest-catalog')||{};
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const grupo=document.getElementById('catalog-filter-group');if(f.tipo)grupo.value=f.tipo;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tipo=grupo.value;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const normalizar=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const q=normalizar(document.getElementById('catalog-search').value).trim();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const families=getActivityFamilies();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const known=new Set(PUBLIC_ACTIVITY_CATEGORIES.map(c=>c.id));
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const adicionales=[...new Set(families.map(f=>f.category))].filter(c=>c&&!known.has(c)).sort((a,b)=>a.localeCompare(b,'es'));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const anterior=f.cat||cat.value;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    cat.replaceChildren(new Option('Todas las categorías','all'),...PUBLIC_ACTIVITY_CATEGORIES.map(c=>new Option(c.label,c.id)),...adicionales.map(c=>new Option(c,c)));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(f.cat)window.SGAEPaginas?.seleccionar(cat,f.cat);else cat.value=[...cat.options].some(o=>o.value===anterior)?anterior:'all';
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const visibles=families.filter(f=>cat.value==='all'||f.category===cat.value).map(f=>{
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const groups=tipo==='all'?f.groups:f.groups.filter(g=>g.status!=='Sin grupo'&&g.idSql!==null&&(g.type||g.groupType)===tipo);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return {...f,groups,teachers:[...new Set(groups.map(g=>g.teacher))],locations:[...new Set(groups.map(g=>g.location))]};
    }).filter(f=>f.groups.length&&normalizar([f.name,f.category,...f.teachers,...f.locations,...f.groups.map(g=>g.group)].join(' ')).includes(q));
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    grid.innerHTML=buildCatalogSections(visibles,'public')+FILTER_EMPTY_HTML;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    grid.querySelector('.filter-empty').classList.toggle('hidden',visibles.length>0);
}

// [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const FILTER_EMPTY_HTML = SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#constante-1", []);
// [BÁSICO] Función/método cambiarCatalogoPublico: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor llamado…
function cambiarCatalogoPublico(){const c=document.getElementById('catalog-filter-type').value,t=document.getElementById('catalog-filter-group').value;if(!window.SGAEPaginas?.filtrar('acceso','page-guest-catalog',c,t))filterCatalogCards();}
