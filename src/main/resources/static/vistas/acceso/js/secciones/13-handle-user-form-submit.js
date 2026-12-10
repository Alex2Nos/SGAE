/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 13 handle user form submit. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/13-handle-user-form-submit.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   handleUserFormSubmit, value, canManageAccount, viewUser, cancelUser, reactivateUser
 *   getActivityFamilies, buildGroupTypeBadge, getInitials, buildActivityLogo, buildCatalogSections, buildActivityFamilyCard
 *   filterActivityCards, filterStudentCards, filterCatalogCards, normalizar, cambiarCatalogoPublico
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   user-role, user-password, user-career, user-gender
 *   user-detail-list, public-activities-grid, catalog-filter-type, catalog-filter-group
 *   catalog-search, .filter-empty
 */




'use strict';


/** Valida y guarda el formulario de usuario (registro o modificación). */

// GUÍA: Auxiliar de procesar usuario formulario enviar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: user-role, user-password, user-career, user-gender.
// Entradas: event.
function handleUserFormSubmit(event) {
    event.preventDefault();
    if (!requirePermission('usuarios.gestionar')) return;

    const id = editingUserId;
    const role = document.getElementById('user-role').value;
    // GUÍA: Auxiliar de valor: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: fieldId.
    const      
value = fieldId => document.getElementById(fieldId).value.trim();

    const checks = [
        checkField('user-name', ['required', 'name']),
        checkField('user-email', ['required', 'email'], v => isEmailTaken(v, id) ? 'Este correo ya lo usa otra cuenta.' : ''),
        checkField('user-username', ['required', 'username'], v => isUsernameTaken(v, id) ? 'Este usuario ya existe.' : ''),
        checkField('user-password', id ? ['password'] : ['required', 'password'])
    ];

    if (role === 'alumno') {
        checks.push(checkField('user-nc', ['required', 'nc'], v => isNcTakenByAccount(v, id) ? 'Ya existe una cuenta con esta matrícula.' : ''));
        checks.push(checkField('user-career', ['required']));
    }
    if (role === 'maestro') {
        checks.push(checkField('user-teacher', ['required']));
    }

    // El administrador no puede quitarse a sí mismo el rol de administrador
    if (id && currentUser.id === id && role !== 'administrador') {
        checks.push(setFieldError('user-role', 'No puedes cambiar tu propio rol de administrador.'));
    } else {
        setFieldError('user-role', '', false);
    }

    if (checks.includes(false)) {
        focusFirstInvalid('user-form');
        return;
    }

    const data = {
        role,
        name: value('user-name'),
        email: value('user-email'),
        username: value('user-username'),
        nc: role === 'alumno' ? value('user-nc') : undefined,
        teacherName: role === 'maestro' ? value('user-teacher') : undefined
    };
    const password = document.getElementById('user-password').value;

    if (id) {
        const user = findUser(id);
        Object.assign(user, data);
        if (password) user.password = password;
    } else {
        usersState.push({
            id: generateNextId(usersState, 'USR-', 3),
            ...data,
            password,
            status: 'Activo',
            createdAt: todayISO(),
            lastLogin: null
        });
    }

    // Estudiante: se agrega o actualiza su registro en el padrón
    if (role === 'alumno') {
        const student = findStudent(data.nc);
        const career = document.getElementById('user-career').value;
        const gender = document.getElementById('user-gender').value;
        if (student) Object.assign(student, { name: data.name, career, gender });
        else studentsState.push({ nc: data.nc, name: data.name, career, gender });
    }

    if (currentUser && currentUser.id === id) renderTopbar();
    closeModal('modal-user');
    renderAll();
    logEvent(id ? 'Usuario modificado' : 'Usuario registrado', `${data.name} · ${ROLE_LABELS[data.role]}`);
    notify(id ? '✅ Usuario modificado.' : '✅ Usuario registrado.');
}

/**
 * Las cuentas de administrador solo las maneja otro administrador
 * (seguridad: el Jefe de Departamento no puede quitarle el acceso al técnico).
 */

// GUÍA: Comprobación de comprobar si puede manage cuenta. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: user.
function canManageAccount(user) {
    if (user.role === 'administrador' && currentRole !== 'administrador') {
        notify('⛔ Las cuentas de administrador solo las puede modificar el Administrador del Sistema.');
        return false;
    }
    return true;
}

/** Consulta: detalle de un usuario. */

// GUÍA: Auxiliar de view usuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: user-detail-list.
// Entradas: userId.
function viewUser(userId) {
    const u = findUser(userId);
    if (!u) return;
    const rows = [
        ['Nombre', escapeHTML(u.name)],
        ['Usuario', escapeHTML(u.username)],
        ['Rol', ROLE_LABELS[u.role]],
        ['Correo', escapeHTML(u.email)],
        ['Estado', SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#html-local-1", [`${u.status === 'Activo' ? 'badge-success' : 'badge-danger'}`, `${u.status}`])],
        ['Cuenta creada', formatDate(u.createdAt)],
        ['Último acceso', formatDateTime(u.lastLogin)]
    ];
    if (u.nc) rows.push(['Matrícula', u.nc], ['Carrera', escapeHTML(findStudent(u.nc)?.career || '—')]);
    if (u.teacherName) rows.push(['Nombre en actividades', escapeHTML(u.teacherName)]);
    if (u.status === 'Cancelado') rows.push(['Cancelada el', formatDate(u.cancelledAt)], ['Motivo', escapeHTML(u.cancelReason || '—')]);

    document.getElementById('user-detail-list').innerHTML = rows.map(([l, v]) => SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#html-local-2", [`${l}`, `${v}`])).join('');
    openModal('modal-user-detail');
}

/** Cancela la cuenta de otro usuario (se conserva su información). */

// GUÍA: Comprobación de cancel usuario. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: userId.
function cancelUser(userId) {
    if (!requirePermission('usuarios.gestionar')) return;
    const u = findUser(userId);
    if (u && !canManageAccount(u)) return;
    if (!u || (currentUser && currentUser.id === userId)) return;

    const reason = prompt(`¿Cancelar la cuenta de ${u.name}?\n\nEscribe el motivo (opcional):`);
    if (reason === null) return; // el administrador presionó "Cancelar"

    u.status = 'Cancelado';
    u.cancelledAt = todayISO();
    u.cancelReason = reason.trim() || 'Cancelada por el administrador';
    renderAll();
    logEvent('Cuenta cancelada', `${u.name} · ${u.cancelReason}`);
    notify(`Cuenta de ${u.name} cancelada.`);
}

/** Reactiva una cuenta cancelada. */

// GUÍA: Auxiliar de reactivate usuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: userId.
function reactivateUser(userId) {
    if (!requirePermission('usuarios.gestionar')) return;
    const u = findUser(userId);
    if (u && !canManageAccount(u)) return;
    if (!u) return;
    u.status = 'Activo';
    delete u.cancelledAt;
    delete u.cancelReason;
    renderAll();
    logEvent('Cuenta reactivada', u.name);
    notify(`✅ Cuenta de ${u.name} reactivada.`);
}

/* ==========================================================================
   19. CATÁLOGO: TARJETAS POR ACTIVIDAD, LOGO Y GALERÍA DE EVENTOS
   Una tarjeta por actividad (no por grupo). Dentro se listan sus grupos con
   el horario. Se usa en "Oferta de actividades" (alumno, con botón para
   inscribirse) y en "Catálogo" (invitado, solo consulta).
   ========================================================================== */

/**
 * Agrupa los grupos por nombre de actividad, respetando el orden del catálogo.
 * @returns {Array<{name, category, discipline, teachers, locations, groups}>}
 */

// GUÍA: Consulta o preparación de obtener actividad families. Revisar los criterios de selección y el resultado que usa la función llamadora.
function getActivityFamilies() {
    const families = [];
    const byName = {};
    activitiesState.forEach(act => {
        if (!byName[act.name]) {
            byName[act.name] = { name: act.name, category: act.category, discipline: act.discipline, groups: [] };
            families.push(byName[act.name]);
        }
        byName[act.name].groups.push(act);
    });
    families.forEach(f => {
        f.teachers = [...new Set(f.groups.map(g => g.teacher))];
        f.locations = [...new Set(f.groups.map(g => g.location))];
        f.groups.sort((a, b) => a.group.localeCompare(b.group));
    });
    return families;
}

/** Color del badge por categoría. */
const CATEGORY_BADGES = Object.fromEntries(ACTIVITY_CATEGORIES.map(c => [c.id, c.badge]));

/** Etiqueta "Selectivo" para los grupos que requieren admisión. */

// GUÍA: Auxiliar de construir grupo type badge: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: act.
function buildGroupTypeBadge(act) {
    return (act.type || act.groupType) === GROUP_TYPES.SELECTIVO
        ? SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#buildGroupTypeBadge-1", [])
        : '';
}

/** @returns {string} Iniciales para el espacio del logo, ej. 'Voleibol Femenil' → 'VF'. */

// GUÍA: Consulta o preparación de obtener initials. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: name.
function getInitials(name) {
    return name.split(/\s+/).filter(w => w.length > 2 || /^[A-ZÁÉÍÓÚ]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

/**
 * Logo de la actividad o espacio reservado si aún no se agrega.
 * @param {string} name - Nombre de la actividad
 * @param {string} [size] - 'lg' para el logo grande del formulario
 */

// GUÍA: Auxiliar de construir actividad logo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: name, size = ''.
function buildActivityLogo(name, size = '') {
    const media = getActivityMedia(name);
    // Las iniciales quedan debajo; si la imagen no existe se quita y se ven ellas
    const img = media.logo ? SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#html-local-3", [`${escapeHTML(media.logo)}`, `${escapeHTML(name)}`]) : '';
    return SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#buildActivityLogo-1", [`${size}`, `${escapeHTML(name)}`, `${getInitials(name)}`, `${img}`]);
}

/**
 * Catálogo dividido por categoría: "Actividades culturales y cívicas" y
 * "Actividades deportivas" (ACTIVITY_CATEGORIES). Cada sección lleva su
 * título y debajo las tarjetas de sus actividades.
 * @param {Array} families - Resultado de getActivityFamilies()
 * @param {'student'|'public'} mode
 */

// UI13.33: categorías institucionales de SGCC_BD; no modificar reportes heredados.
const PUBLIC_ACTIVITY_CATEGORIES = [
    {id:'Deportiva',label:'Actividades deportivas'},
    {id:'Cultural',label:'Actividades culturales'},
    {id:'Cívica',label:'Actividades cívicas'},
    {id:'Académica',label:'Actividades académicas'}
];
// GUÍA: Auxiliar de construir catalog sections: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: families, mode.
function buildCatalogSections(families, mode) {
    const categorias = mode==='public' ? PUBLIC_ACTIVITY_CATEGORIES : ACTIVITY_CATEGORIES;
    return [...categorias, ...[...new Set(families.map(f=>f.category))].filter(id=>!categorias.some(c=>c.id===id)).map(id=>({id,label:id}))].map(cat => {
        const list = families.filter(f => f.category === cat.id);
        if (!list.length) return '';
        return SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#fragmento-1", [`${escapeHTML(cat.id)}`, `${escapeHTML(cat.label)}`, `${list.length}`, `${list.map(f => buildActivityFamilyCard(f, mode)).join('')}`]);
    }).join('');
}

/**
 * Tarjeta de una actividad con sus grupos.
 * @param {object} family - Resultado de getActivityFamilies()
 * @param {'student'|'public'} mode
 */

// GUÍA: Auxiliar de construir actividad family card: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: family, mode.
function buildActivityFamilyCard(family, mode) {
    const media = getActivityMedia(family.name);
    const nc = getCurrentStudentNc();
    const photoCount = media.photos.length;

    const groupsHTML = family.groups.map(act => {
        let side = '';
        if (mode === 'student') {
            const existing = getActiveEnrollment(nc, act.id);
            let button;
            if (existing && existing.activityId === act.id) {
                button = SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#html-local-4", [`${existing.status === 'Pendiente' ? 'En revisión' : 'Inscrito'}`]);
            } else {
                const block = getEnrollmentBlock(nc, act);
                button = block
                    ? SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#fragmento-2", [`${escapeHTML(block.long)}`, `${block.short}`])
                    : SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#fragmento-3", [`${act.id}`]);
            }
            side = SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#html-local-5", [`${button}`]);
        }
        const seats = mode === 'student'
            ? SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#html-local-6", [`${act.taken >= act.capacity ? 'is-full' : ''}`, `${Math.max(act.capacity - act.taken, 0)}`])
            : '';
        return SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#fragmento-4", [`${buildScheduleChip(act.schedule)}`, `${escapeHTML(act.group)}`, `${buildGroupTypeBadge(act)}`, `${seats}`, `${side}`]);
    }).join('');

    const closeInfo = mode === 'student'
        ? SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#html-local-7", [`${formatDate(periodCalendar.enrollmentEnd < family.groups[0].closeDate ? periodCalendar.enrollmentEnd : family.groups[0].closeDate)}`])
        : '';

    // Imagen representativa de la actividad (requisitos 12 y 42)
    const coverImg = media.cover ? SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#html-local-8", [`${escapeHTML(media.cover)}`, `${escapeHTML(family.name)}`]) : '';
    const cover = SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#buildActivityFamilyCard-1", [`${escapeHTML(family.name)}`, `${coverImg}`]);

    return SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#buildActivityFamilyCard-2", [`${escapeHTML([family.name, ...family.teachers, ...family.locations].join(' ').toLowerCase())}`, `${escapeHTML(family.category)}`, `${family.groups.some(g => g.type === GROUP_TYPES.SELECTIVO) ? '1' : '0'}`, `${cover}`, `${buildActivityLogo(family.name)}`, `${CATEGORY_BADGES[family.category] || 'badge-info'}`, `${escapeHTML(family.category)}`, `${escapeHTML(family.name)}`, `${groupsHTML}`, `${escapeHTML(family.teachers.join(', '))}`, `${escapeHTML(family.locations.join(' / '))}`, `${closeInfo}`, `${escapeHTML(family.name)}`, `${photoCount ? ` · ${photoCount} fotos` : ''}`, `${media.albumUrl ? ' · álbum' : ''}`]);
}

/**
 * Filtra tarjetas por texto y categoría usando sus atributos data-*.
 * @param {string} gridId
 * @param {string} searchId
 * @param {string} filterId
 */

// GUÍA: Consulta o preparación de filtrar actividad cards. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: gridId, searchId, filterId.
function filterActivityCards(gridId, searchId, filterId) {
    const query = document.getElementById(searchId).value.trim().toLowerCase();
    const category = document.getElementById(filterId).value;
    let visible = 0;

    const visibleBySection = {};
    document.querySelectorAll(`#${gridId} .activity-card`).forEach(card => {
        // 'Selectivo' filtra las actividades que tienen al menos un grupo selectivo
        const matchesCategory = category === 'all' ||
            (category === 'Selectivo' ? card.dataset.selectivo === '1' : card.dataset.category === category);
        const show = card.dataset.search.includes(query) && matchesCategory;
        card.style.display = show ? 'flex' : 'none';
        if (show) {
            visible++;
            visibleBySection[card.dataset.category] = true;
        }
    });
    // El título de cada categoría se oculta si ninguna de sus tarjetas quedó visible
    document.querySelectorAll(`#${gridId} .catalog-section-title`).forEach(title => {
        title.style.display = visibleBySection[title.dataset.section] ? '' : 'none';
    });

    const empty = document.querySelector(`#${gridId} .filter-empty`);
    if (empty) empty.classList.toggle('hidden', visible > 0);
}

/** Filtro de la oferta del estudiante. */

// GUÍA: Consulta o preparación de filtrar estudiante cards. Revisar los criterios de selección y el resultado que usa la función llamadora.
function filterStudentCards() {
    filterActivityCards('student-activities-grid', 'student-search', 'student-filter-type');
}

/** Filtro del catálogo público. */

// GUÍA: Consulta o preparación de filtrar catalog cards. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Actualiza el marcado del navegador. Busca elementos: public-activities-grid, catalog-filter-type, catalog-filter-group, catalog-search, .filter-empty.
function filterCatalogCards() {
    // Filtrar las filas de grupos reales antes de construir las tarjetas: el
    // marcador «Sin grupo abierto» no representa un grupo Extraescolar.
    const grid=document.getElementById('public-activities-grid');
    const cat=document.getElementById('catalog-filter-type');
    const f=window.SGAEPaginas?.filtro('acceso','page-guest-catalog')||{};
    const grupo=document.getElementById('catalog-filter-group');if(f.tipo)grupo.value=f.tipo;
    const tipo=grupo.value;
    // GUÍA: Auxiliar de normalizar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: v.
    const normalizar=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
    const q=normalizar(document.getElementById('catalog-search').value).trim();
    const families=getActivityFamilies();
    // Categorías nuevas publicadas en SQL también se podrán seleccionar.
    const known=new Set(PUBLIC_ACTIVITY_CATEGORIES.map(c=>c.id));
    const adicionales=[...new Set(families.map(f=>f.category))].filter(c=>c&&!known.has(c)).sort((a,b)=>a.localeCompare(b,'es'));
    const anterior=f.cat||cat.value;
    cat.replaceChildren(new Option('Todas las categorías','all'),...PUBLIC_ACTIVITY_CATEGORIES.map(c=>new Option(c.label,c.id)),...adicionales.map(c=>new Option(c,c)));
    if(f.cat)window.SGAEPaginas?.seleccionar(cat,f.cat);else cat.value=[...cat.options].some(o=>o.value===anterior)?anterior:'all';
    const visibles=families.filter(f=>cat.value==='all'||f.category===cat.value).map(f=>{
        const groups=tipo==='all'?f.groups:f.groups.filter(g=>g.status!=='Sin grupo'&&g.idSql!==null&&(g.type||g.groupType)===tipo);
        return {...f,groups,teachers:[...new Set(groups.map(g=>g.teacher))],locations:[...new Set(groups.map(g=>g.location))]};
    }).filter(f=>f.groups.length&&normalizar([f.name,f.category,...f.teachers,...f.locations,...f.groups.map(g=>g.group)].join(' ')).includes(q));
    grid.innerHTML=buildCatalogSections(visibles,'public')+FILTER_EMPTY_HTML;
    grid.querySelector('.filter-empty').classList.toggle('hidden',visibles.length>0);
}

/** Mensaje que aparece cuando ningún filtro coincide. */
const FILTER_EMPTY_HTML = SGAEVistaHTML.render("vistas/acceso/secciones/13-handle-user-form-submit#constante-1", []);
// GUÍA: Auxiliar de cambiar catalogo publico: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: catalog-filter-type, catalog-filter-group.
function cambiarCatalogoPublico(){const c=document.getElementById('catalog-filter-type').value,t=document.getElementById('catalog-filter-group').value;if(!window.SGAEPaginas?.filtrar('acceso','page-guest-catalog',c,t))filterCatalogCards();}
