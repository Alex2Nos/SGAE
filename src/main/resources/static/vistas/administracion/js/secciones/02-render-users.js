/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de administracion: 02 render users. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/administracion/pestanas/plantillas/secciones/02-render-users.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderUsers, filteredUsers, drawUsers, icono, roleOptions
 */




'use strict';


/* =====================================================================
   1) CUENTAS Y ACCESOS
   ===================================================================== */

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderUsers()
 * ARCHIVO REAL: src/main/resources/static/vistas/administracion/js/secciones/02-render-users.js
 * MENÚ: administracion -> «Cuentas y accesos» (clave usuarios). tabla drawUsers; formulario de usuario: 03-open-user-form.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de usuarios. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderUsers() {
    [S.users, S.roles] = await Promise.all([api('/admin/usuarios'), api('/admin/roles')]);
    $('page-body').innerHTML = head('Accesos', 'Cuentas y accesos',
        'Alta de cuentas, rol, activación y restablecimiento de contraseña. Los datos personales y académicos los captura cada área.',
        SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#renderUsers-1", [])) +
        SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#renderUsers-2", [`${S.roles.map(r => SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#html-local-1", [`${esc(r.nombre)}`])).join('')}`]);
    $('new-user').onclick = () => openUserForm();
    $('export-users').onclick = () => downloadCSV(filteredUsers(), [['usuario', 'Usuario'], ['nombre', 'Nombre'], ['rol', 'Rol'], ['vinculo', 'Vínculo'], ['activo', 'Activa'], ['ultimoAcceso', 'Último acceso'], ['creado', 'Alta']], 'sgae_cuentas');
    ['filter-role', 'filter-state', 'filter-text'].forEach(id => $(id).addEventListener('input', drawUsers));
    window.SGAEFormularios?.limpiarBusqueda($('filter-text'));
    if(S.filtrosUsuarios){for(const [id,v] of Object.entries(S.filtrosUsuarios))if($(id))$(id).value=v;delete S.filtrosUsuarios;}
    drawUsers();
}

// GUÍA: Consulta o preparación de filtered usuarios. Revisar los criterios de selección y el resultado que usa la función llamadora.
function filteredUsers() {
    const role = $('filter-role')?.value || '', state = $('filter-state')?.value || '', text = ($('filter-text')?.value || '').trim().toLowerCase();
    return S.users.filter(u => (!role || u.rol === role) && (!state || String(isTrue(u.activo) ? 1 : 0) === state) &&
        (!text || `${u.usuario} ${u.nombre || ''} ${u.correo || ''}`.toLowerCase().includes(text)));
}

// GUÍA: Prepara la presentación de usuarios. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function drawUsers() {
    const rows = filteredUsers();
    $('users-count').textContent = `${rows.length} de ${S.users.length}`;
    if (!rows.length) { $('users-table').innerHTML = '<div class="empty">No hay cuentas con esos filtros.</div>'; return; }
    // Vista mínima: usuario (con nombre debajo), rol, estado, último acceso y tres acciones con icono.
    // GUÍA: Auxiliar de icono: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
    // Entradas: accion, id, titulo, svg, clase = ''.
    const      
icono = (accion, id, titulo, svg, clase = '') =>
        SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#icono-1", [`${clase}`, `${accion}`, `${id}`, `${titulo}`, `${titulo}`, `${svg}`, `${titulo}`]);
    const vacio = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-1", []);
    const LAPIZ = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-2", []);
    const CORREO = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-3", []);
    const EQUIS = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-4", []);
    const PALOMA = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-5", []);
    $('users-table').innerHTML = SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-6", []) +
        rows.map(u => {
            const me = Number(u.id) === Number(S.me.id);
            const activo = isTrue(u.activo);
            return SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#fragmento-1", [`${esc(u.usuario)}`, `${me ? ' <span class="tag">tú</span>' : ''}`, `${u.nombre ? SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#html-local-2", [`${esc(u.nombre)}`]) : ''}`, `${esc(u.rol)}`, `${activo ? '<span class="chip chip-ok">Activa</span>' : '<span class="chip chip-gris">Inactiva</span>'}`, `${esc(fecha(u.ultimoAcceso))}`, `${u.rol !== 'Estudiante' ? icono('edit', u.id, 'Cambiar rol', LAPIZ) : vacio}`, `${icono('reset', u.id, 'Restablecer contraseña', CORREO)}`, `${me ? vacio : activo ? icono('toggle', u.id, 'Desactivar cuenta', EQUIS, 'peligro') : icono('toggle', u.id, 'Activar cuenta', PALOMA, 'activar')}`]);
        }).join('') + '</tbody></table>' +
        SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#drawUsers-7", [`${LAPIZ}`, `${CORREO}`, `${EQUIS}`]);
    $('users-table').onclick = e => {
        const b = e.target.closest('[data-act]'); if (!b) return;
        const u = S.users.find(x => Number(x.id) === Number(b.dataset.id)); if (!u) return;
        if (b.dataset.act === 'edit') openRoleForm(u);
        if (b.dataset.act === 'correo') openCorreoForm(u);
        if (b.dataset.act === 'permiso') { if(window.SGAEPaginas?.cambio('administracion','permisos',{usuario:String(u.id)}))return; go('permisos').then(() => { if ($('p-user')) { $('p-user').value=String(u.id); loadUserPermissions(u.id); } }); }
        if (b.dataset.act === 'reset') openResetForm(u);
        if (b.dataset.act === 'toggle') toggleUser(u);
        if (b.dataset.act === 'relevo') openRelevoForm(u);
    };
}

// GUÍA: Auxiliar de rol opciones: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: selected.
function roleOptions(selected) {
    return S.roles.filter(r => r.nombre !== 'Estudiante' && (isTrue(r.activo) || Number(r.id) === Number(selected)))
        .map(r => SGAEVistaHTML.render("vistas/administracion/secciones/02-render-users#html-local-3", [`${r.id}`, `${Number(r.id) === Number(selected) ? 'selected' : ''}`, `${esc(r.nombre)}`])).join('');
}