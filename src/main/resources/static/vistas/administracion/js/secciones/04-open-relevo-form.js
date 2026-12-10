/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de administracion: 04 open relevo form. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/administracion/pestanas/plantillas/secciones/04-open-relevo-form.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   toggleUser, openRelevoForm, openForm, closeForm, submitForm, renderPermissions
 *   loadUserPermissions, opciones
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   input,select, #p-editor .p-estado:not([disabled])
 */

/* SGAE V20.30.6 | Hallazgos: I03, I04 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */



'use strict';


// GUÍA: Auxiliar de alternar usuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: u.
function toggleUser(u) {
    const activar = !isTrue(u.activo);
    const esPersonal = u.vinculo === 'Empleado';
    if (activar) {
        openForm(`Activar cuenta · ${u.usuario}`, SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-1", [`${esPersonal ? SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-2", []) : ''}`]),
            async () => {
                await api(`/admin/usuarios/${u.id}`, { method: 'PUT', body: JSON.stringify({ activo: true, motivo: $('f-motivo').value.trim(), actualizarEmpleado: $('f-emp')?.value === 'true' }) });
                return 'Cuenta activada.';
            });
        return;
    }
    openForm(`Desactivar cuenta · ${u.usuario}`, SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-3", [`${MOTIVOS_BAJA.map(m => SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#html-local-1", [`${esc(m)}`])).join('')}`, `${esPersonal ? SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-4", []) : ''}`]),
        async () => {
            const motivo = [$('f-motivo').value, $('f-detalle').value.trim()].filter(Boolean).join(' · ');
            await api(`/admin/usuarios/${u.id}`, { method: 'PUT', body: JSON.stringify({ activo: false, motivo, actualizarEmpleado: $('f-emp')?.value === 'true' }) });
            return 'Cuenta desactivada.';
        });
}

// GUÍA: Control de acceso a la interfaz o flujo: abrir relevo formulario. Conservar el contexto y los identificadores utilizados.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: u.
function openRelevoForm(u) {
    if(window.SGAEPaginas?.abrir('administracion','usuarios','relevo',{id:String(u.id)}))return;
    openForm(`Relevo de cargo · ${u.rol}`, SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#openRelevoForm-1", [`${esc(u.usuario)}`, `${u.nombre ? ' (' + esc(u.nombre) + ')' : ''}`, `${MOTIVOS_BAJA.slice(0, 2).concat(['Otro']).map(m => SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#html-local-2", [`${esc(m)}`])).join('')}`, `${u.vinculo === 'Empleado' ? SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#openRelevoForm-2", []) : ''}`]),
        async () => {
            if ($('f-clave').value !== $('f-clave2').value) throw new Error('Las contraseñas no coinciden.');
            const motivo = [$('f-motivo').value, $('f-detalle').value.trim()].filter(Boolean).join(' · ');
            const r = await api(`/admin/usuarios/${u.id}/relevo`, { method: 'POST', body: JSON.stringify({ usuario: $('f-usuario').value.trim(), contrasena: $('f-clave').value, correo:$('f-correo').value.trim(), metodo:$('f-metodo').value, motivo, actualizarEmpleado: ($('f-emp')?.value ?? 'true') === 'true' }) });
            return r.mensaje;
        });
}

/* ---------- formulario modal genérico ---------- */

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
function closeForm() { if(window.SGAEPaginas?.sub('administracion')?.kind==='editor'&&!S.busy&&window.SGAEPaginas.volver('administracion'))return; $('edit-overlay').classList.add('hidden'); S.form = null; }

// GUÍA: Auxiliar de enviar formulario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Llama a: volver.
// Entradas: e.
async function submitForm(e) {
    e.preventDefault(); if (!S.form || S.busy) return;
    S.busy = true; $('submit-editor').disabled = true;const textoGuardar=$('submit-editor').textContent;$('submit-editor').textContent='Guardando…';
    try { const msg = await S.form(); if(S.section==='usuarios')S.filtrosUsuarios=Object.fromEntries(['filter-role','filter-state','filter-text'].filter(id=>$(id)).map(id=>[id,$(id).value]));closeForm(); if(window.SGAEPaginas?.sub('administracion')?.kind==='editor'){window.alert(msg);window.SGAEPaginas.volver('administracion');return;} await go(S.section); notify(msg); }
    catch (err) { $('form-message').textContent = err.message; $('form-message').className = 'error'; }
    finally { S.busy = false; $('submit-editor').disabled = false;$('submit-editor').textContent=textoGuardar; }
}

/* =====================================================================
   2) ROLES Y PERMISOS INDIVIDUALES
   ===================================================================== */

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderPermissions()
 * ARCHIVO REAL: src/main/resources/static/vistas/administracion/js/secciones/04-open-relevo-form.js
 * MENÚ: administracion -> «Roles y permisos» (clave permisos). permisos, campos y actualización de rol.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de permisos. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderPermissions() {
    const [roles, catalogo, users] = await Promise.all([api('/admin/roles'),api('/admin/permisos/catalogo'),api('/admin/usuarios')]);
    S.users=users;S.roles=roles;S.catalogo=catalogo;
    $('page-body').innerHTML = head('Seguridad', 'Roles y permisos por usuario',
      'Configura individualmente qué acciones de aplicación puede realizar una persona. NO son permisos SQL directos.') +
      SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#renderPermissions-1", [`${users.map(u=>SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#html-local-3", [`${u.id}`, `${esc(u.usuario)}`, `${esc(u.rol)}`])).join('')}`, `${esc(catalogo.nota)}`]) +
       roles.map(r=>SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#html-local-4", [`${esc(r.nombre)}`, `${esc(r.descripcion||'—')}`, `${r.cuentasActivas}`])).join('')+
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
opciones=(valor,disabled)=>['HEREDAR','PERMITIR','DENEGAR'].map(x=>SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#html-local-5", [`${x}`, `${valor===x?'selected':''}`, `${x==='HEREDAR'?'Heredar':x==='PERMITIR'?'Permitir':'Denegar'}`])).join('');
    let html=SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-1", [`${esc(r.usuario)}`, `${esc(r.rol)}`, `${propio?SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-2", []):''}`, `${acciones.map(a=>SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#html-local-6", [`${esc(a)}`])).join('')}`]);
    for(const recurso of recursos) {
        html+=SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#html-local-7", [`${esc(recurso)}`]);
        for(const accion of acciones){
            const bloqueado=propio || recurso==='permisos' || (recurso==='usuarios'&&accion==='ELIMINAR');
            html+=SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-3", [`${esc(recurso)}`, `${esc(accion)}`, `${bloqueado?'disabled':''}`, `${opciones(datos.get(`${recurso}:${accion}`)||'HEREDAR')}`]);
        }
        html+='</tr>';
    }
    html+='</tbody></table></div>';
    if(!propio)html+=SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-4", []);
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