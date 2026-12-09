/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Administración: abrir relevo formulario. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/administracion/js/secciones/04-open-relevo-form.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: toggleUser, openRelevoForm, openForm, closeForm, submitForm, renderPermissions, loadUserPermissions, opciones.
 */

/* SGCC V20.30.6 | Hallazgos: I03, I04 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */



'use strict';


// GUÍA: Auxiliar de alternar usuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: u.
function toggleUser(u) {
    const activar = !isTrue(u.activo);
    const esPersonal = u.vinculo === 'Empleado';
    if (activar) {
        openForm(`Activar cuenta · ${u.usuario}`, SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-1", [`${esPersonal ? SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-2", []) : ''}`]),
            async () => {
                await api(`/admin/usuarios/${u.id}`, { method: 'PUT', body: JSON.stringify({ activo: true, motivo: $('f-motivo').value.trim(), actualizarEmpleado: $('f-emp')?.value === 'true' }) });
                return 'Cuenta activada.';
            });
        return;
    }
    openForm(`Desactivar cuenta · ${u.usuario}`, SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-3", [`${MOTIVOS_BAJA.map(m => `<option>${esc(m)}</option>`).join('')}`, `${esPersonal ? SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-4", []) : ''}`]),
        async () => {
            const motivo = [$('f-motivo').value, $('f-detalle').value.trim()].filter(Boolean).join(' · ');
            await api(`/admin/usuarios/${u.id}`, { method: 'PUT', body: JSON.stringify({ activo: false, motivo, actualizarEmpleado: $('f-emp')?.value === 'true' }) });
            return 'Cuenta desactivada.';
        });
}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Accesos > Cuentas y accesos [usuarios] | openRelevoForm
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir relevo formulario. Conservar el contexto y los identificadores utilizados.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: u.
function openRelevoForm(u) {
    if(window.SGCCPaginas?.abrir('administracion','usuarios','relevo',{id:String(u.id)}))return;
    openForm(`Relevo de cargo · ${u.rol}`, SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#openRelevoForm-1", [`${esc(u.usuario)}`, `${u.nombre ? ' (' + esc(u.nombre) + ')' : ''}`, `${MOTIVOS_BAJA.slice(0, 2).concat(['Otro']).map(m => `<option>${esc(m)}</option>`).join('')}`, `${u.vinculo === 'Empleado' ? SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#openRelevoForm-2", []) : ''}`]),
        async () => {
            if ($('f-clave').value !== $('f-clave2').value) throw new Error('Las contraseñas no coinciden.');
            const motivo = [$('f-motivo').value, $('f-detalle').value.trim()].filter(Boolean).join(' · ');
            const r = await api(`/admin/usuarios/${u.id}/relevo`, { method: 'POST', body: JSON.stringify({ usuario: $('f-usuario').value.trim(), contrasena: $('f-clave').value, correo:$('f-correo').value.trim(), metodo:$('f-metodo').value, motivo, actualizarEmpleado: ($('f-emp')?.value ?? 'true') === 'true' }) });
            return r.mensaje;
        });
}

/* ---------- formulario modal genérico ---------- */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Accesos > Cuentas y accesos [usuarios] | openForm
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara o abre un formulario; inspecciona los parámetros para distinguir registro y edición y conservar el identificador si corresponde.
// Actualiza el marcado del navegador. Busca elementos: input,select.
// Entradas: title, html, onSubmit.
function openForm(title, html, onSubmit) {
    S.form = onSubmit;
    $('editor-title').textContent = title;
    $('edit-fields').innerHTML = html;
    $('form-message').className = 'error hidden';
    $('edit-overlay').classList.remove('hidden');
    const first = $('edit-fields').querySelector('input,select'); if (first) first.focus();
}

// GUÍA: Control de acceso a la interfaz o flujo: cerrar formulario. Conservar el contexto y los identificadores utilizados.
// Llama a: volver.
function closeForm() { if(window.SGCCPaginas?.sub('administracion')?.kind==='editor'&&!S.busy&&window.SGCCPaginas.volver('administracion'))return; $('edit-overlay').classList.add('hidden'); S.form = null; }

// GUÍA: Auxiliar de enviar formulario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Llama a: volver.
// Entradas: e.
async function submitForm(e) {
    e.preventDefault(); if (!S.form || S.busy) return;
    S.busy = true; $('submit-editor').disabled = true;const textoGuardar=$('submit-editor').textContent;$('submit-editor').textContent='Guardando…';
    try { const msg = await S.form(); if(S.section==='usuarios')S.filtrosUsuarios=Object.fromEntries(['filter-role','filter-state','filter-text'].filter(id=>$(id)).map(id=>[id,$(id).value]));closeForm(); if(window.SGCCPaginas?.sub('administracion')?.kind==='editor'){window.alert(msg);window.SGCCPaginas.volver('administracion');return;} await go(S.section); notify(msg); }
    catch (err) { $('form-message').textContent = err.message; $('form-message').className = 'error'; }
    finally { S.busy = false; $('submit-editor').disabled = false;$('submit-editor').textContent=textoGuardar; }
}

/* =====================================================================
   2) ROLES Y PERMISOS INDIVIDUALES
   ===================================================================== */

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderPermissions()
 * ARCHIVO REAL: src/main/resources/static/vistas/administracion/js/secciones/04-open-relevo-form.js
 * MENÚ: administracion -> «Roles y permisos» (clave permisos). permisos, campos y actualización de rol.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Accesos > Roles y permisos [permisos] | renderPermissions
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de permisos. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderPermissions() {
    const [roles, catalogo, users] = await Promise.all([api('/admin/roles'),api('/admin/permisos/catalogo'),api('/admin/usuarios')]);
    S.users=users;S.roles=roles;S.catalogo=catalogo;
    $('page-body').innerHTML = head('Seguridad', 'Roles y permisos por usuario',
      'Configura individualmente qué acciones de aplicación puede realizar una persona. NO son permisos SQL directos.') +
      SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#renderPermissions-1", [`${users.map(u=>`<option value="${u.id}">${esc(u.usuario)} · ${esc(u.rol)}</option>`).join('')}`, `${esc(catalogo.nota)}`]) +
       roles.map(r=>`<tr><td>${esc(r.nombre)}</td><td>${esc(r.descripcion||'—')}</td><td>${r.cuentasActivas}</td></tr>`).join('')+
       '</tbody></table></div></div>';
    $('p-user').onchange=()=>loadUserPermissions($('p-user').value);
    $('p-reload').onclick=()=>loadUserPermissions($('p-user').value);
}

let permisosPeticion=0;
// GUÍA: Consulta o preparación de cargar usuario permisos. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: id.
async function loadUserPermissions(id) {
    const vigente=++permisosPeticion;
    const editor=$('p-editor');
    if(!editor)return;
    editor.innerHTML='<div class="loading">Consultando permisos…</div>';
    if(!id){$('p-editor').innerHTML='<div class="empty">Selecciona una cuenta.</div>';return;}
    let r;
    try{r=await api(`/admin/usuarios/${id}/permisos`);}catch(e){if(vigente===permisosPeticion && $('p-editor')===editor)editor.textContent=e.message;return;}
    if(vigente!==permisosPeticion || $('p-editor')!==editor || $('p-user')?.value!==String(id))return;
    const propio=Number(id)===Number(S.me.id);
    const recursos=S.catalogo.recursos;
    const acciones=S.catalogo.acciones;
    const datos=new Map(r.permisos.map(p=>[`${p.recurso}:${p.accion}`,p.estado]));
    // GUÍA: Auxiliar de opciones: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: valor, disabled.
    const      
opciones=(valor,disabled)=>['HEREDAR','PERMITIR','DENEGAR'].map(x=>`<option value="${x}" ${valor===x?'selected':''}>${x==='HEREDAR'?'Heredar':x==='PERMITIR'?'Permitir':'Denegar'}</option>`).join('');
    let html=SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-1", [`${esc(r.usuario)}`, `${esc(r.rol)}`, `${propio?SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-2", []):''}`, `${acciones.map(a=>`<th>${esc(a)}</th>`).join('')}`]);
    for(const recurso of recursos) {
        html+=`<tr><td><strong>${esc(recurso)}</strong></td>`;
        for(const accion of acciones){
            const bloqueado=propio || recurso==='permisos' || (recurso==='usuarios'&&accion==='ELIMINAR');
            html+=SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-3", [`${esc(recurso)}`, `${esc(accion)}`, `${bloqueado?'disabled':''}`, `${opciones(datos.get(`${recurso}:${accion}`)||'HEREDAR')}`]);
        }
        html+='</tr>';
    }
    html+='</tbody></table></div>';
    if(!propio)html+=SGCCVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-4", []);
    $('p-editor').innerHTML=html;
    if(!propio)$('p-save').onclick=async()=>{
       const cambios=[...document.querySelectorAll('#p-editor .p-estado:not([disabled])')].map(el=>({recurso:el.dataset.recurso,accion:el.dataset.accion,estado:el.value,anterior:datos.get(`${el.dataset.recurso}:${el.dataset.accion}`)||'HEREDAR'})).filter(c=>c.estado!==c.anterior);
       if(vigente!==permisosPeticion || $('p-user')?.value!==String(id))return;
       if(!cambios.length){notify('No hay cambios de permisos.');return;}
       if(!confirm(`¿Guardar ${cambios.length} permisos para ${r.usuario}?`))return;
       $('p-save').disabled=true;
       try{const x=await api(`/admin/usuarios/${id}/permisos`,{method:'PUT',body:JSON.stringify({cambios})});notify(x.mensaje);if(vigente===permisosPeticion && $('p-user')?.value===String(id))await loadUserPermissions(id);}
       catch(e){notify(e.message,true);if(vigente===permisosPeticion && $('p-save'))$('p-save').disabled=false;}
    };
}