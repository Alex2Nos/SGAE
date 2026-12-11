// [BÁSICO] Código de administracion que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/administracion/js/secciones/02-render-users.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';




// [BÁSICO] Función/método renderUsers: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderUsers() {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
    [S.users, S.roles] = await Promise.all([api('/admin/usuarios'), api('/admin/roles')]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('page-body').innerHTML = head('Accesos', 'Cuentas y accesos',
        'Alta de cuentas, rol, activación y restablecimiento de contraseña. Los datos personales y académicos los captura cada área.',
        SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#renderUsers-1", [])) +
        SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#renderUsers-2", [`${S.roles.map(r => `<option>${esc(r.nombre)}</option>`).join('')}`]);
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('new-user').onclick = () => openUserForm();
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('export-users').onclick = () => downloadCSV(filteredUsers(), [['usuario', 'Usuario'], ['nombre', 'Nombre'], ['rol', 'Rol'], ['vinculo', 'Vínculo'], ['activo', 'Activa'], ['ultimoAcceso', 'Último acceso'], ['creado', 'Alta']], 'sgae_cuentas');
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    ['filter-role', 'filter-state', 'filter-text'].forEach(id => $(id).addEventListener('input', drawUsers));
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAEFormularios?.limpiarBusqueda($('filter-text'));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(S.filtrosUsuarios){for(const [id,v] of Object.entries(S.filtrosUsuarios))if($(id))$(id).value=v;delete S.filtrosUsuarios;}
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    drawUsers();
}

// [BÁSICO] Función/método filteredUsers: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function filteredUsers() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const role = $('filter-role')?.value || '', state = $('filter-state')?.value || '', text = ($('filter-text')?.value || '').trim().toLowerCase();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return S.users.filter(u => (!role || u.rol === role) && (!state || String(isTrue(u.activo) ? 1 : 0) === state) &&
        (!text || `${u.usuario} ${u.nombre || ''} ${u.correo || ''}`.toLowerCase().includes(text)));
}

// [BÁSICO] Función/método drawUsers: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function drawUsers() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows = filteredUsers();
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    $('users-count').textContent = `${rows.length} de ${S.users.length}`;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
    if (!rows.length) { $('users-table').innerHTML = '<div class="empty">No hay cuentas con esos filtros.</div>'; return; }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
icono = (accion, id, titulo, svg, clase = '') =>
        SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#icono-1", [`${clase}`, `${accion}`, `${id}`, `${titulo}`, `${titulo}`, `${svg}`, `${titulo}`]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const vacio = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-1", []);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const LAPIZ = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-2", []);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const CORREO = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-3", []);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const EQUIS = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-4", []);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const PALOMA = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-5", []);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('users-table').innerHTML = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-6", []) +
        rows.map(u => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const me = Number(u.id) === Number(S.me.id);
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const activo = isTrue(u.activo);
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#fragmento-1", [`${esc(u.usuario)}`, `${me ? ' <span class="tag">tú</span>' : ''}`, `${u.nombre ? `<div class="sub">${esc(u.nombre)}</div>` : ''}`, `${esc(u.rol)}`, `${activo ? '<span class="chip chip-ok">Activa</span>' : '<span class="chip chip-gris">Inactiva</span>'}`, `${esc(fecha(u.ultimoAcceso))}`, `${u.rol !== 'Estudiante' ? icono('edit', u.id, 'Cambiar rol', LAPIZ) : vacio}`, `${icono('reset', u.id, 'Restablecer contraseña', CORREO)}`, `${me ? vacio : activo ? icono('toggle', u.id, 'Desactivar cuenta', EQUIS, 'peligro') : icono('toggle', u.id, 'Activar cuenta', PALOMA, 'activar')}`]);
        }).join('') + '</tbody></table>' +
        SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-7", [`${LAPIZ}`, `${CORREO}`, `${EQUIS}`]);
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('users-table').onclick = e => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const b = e.target.closest('[data-act]'); if (!b) return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const u = S.users.find(x => Number(x.id) === Number(b.dataset.id)); if (!u) return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (b.dataset.act === 'edit') openRoleForm(u);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (b.dataset.act === 'correo') openCorreoForm(u);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        if (b.dataset.act === 'permiso') { if(window.SGAEPaginas?.cambio('administracion','permisos',{usuario:String(u.id)}))return; go('permisos').then(() => { if ($('p-user')) { $('p-user').value=String(u.id); loadUserPermissions(u.id); } }); }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (b.dataset.act === 'reset') openResetForm(u);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (b.dataset.act === 'toggle') toggleUser(u);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (b.dataset.act === 'relevo') openRelevoForm(u);
    };
}

// [BÁSICO] Función/método roleOptions: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function roleOptions(selected) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return S.roles.filter(r => r.nombre !== 'Estudiante' && (isTrue(r.activo) || Number(r.id) === Number(selected)))
        .map(r => `<option value="${r.id}" ${Number(r.id) === Number(selected) ? 'selected' : ''}>${esc(r.nombre)}</option>`).join('');
}