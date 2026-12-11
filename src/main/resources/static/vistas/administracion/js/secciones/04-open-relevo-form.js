// [BÁSICO] Código de administracion que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/administracion/js/secciones/04-open-relevo-form.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método toggleUser: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function toggleUser(u) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const activar = !isTrue(u.activo);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const esPersonal = u.vinculo === 'Empleado';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (activar) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        openForm(`Activar cuenta · ${u.usuario}`, SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-1", [`${esPersonal ? SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-2", []) : ''}`]),
            // [BÁSICO] Instrucción arrowfunction: realiza el paso que aparece en esta línea dentro del bloque.
            async () => {
                // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
                await api(`/admin/usuarios/${u.id}`, { method: 'PUT', body: JSON.stringify({ activo: true, motivo: $('f-motivo').value.trim(), actualizarEmpleado: $('f-emp')?.value === 'true' }) });
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return 'Cuenta activada.';
            });
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    openForm(`Desactivar cuenta · ${u.usuario}`, SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-3", [`${MOTIVOS_BAJA.map(m => `<option>${esc(m)}</option>`).join('')}`, `${esPersonal ? SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#toggleUser-4", []) : ''}`]),
        // [BÁSICO] Instrucción arrowfunction: realiza el paso que aparece en esta línea dentro del bloque.
        async () => {
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const motivo = [$('f-motivo').value, $('f-detalle').value.trim()].filter(Boolean).join(' · ');
            // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
            await api(`/admin/usuarios/${u.id}`, { method: 'PUT', body: JSON.stringify({ activo: false, motivo, actualizarEmpleado: $('f-emp')?.value === 'true' }) });
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return 'Cuenta desactivada.';
        });
}

// [BÁSICO] Función/método openRelevoForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openRelevoForm(u) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(window.SGAEPaginas?.abrir('administracion','usuarios','relevo',{id:String(u.id)}))return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    openForm(`Relevo de cargo · ${u.rol}`, SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#openRelevoForm-1", [`${esc(u.usuario)}`, `${u.nombre ? ' (' + esc(u.nombre) + ')' : ''}`, `${MOTIVOS_BAJA.slice(0, 2).concat(['Otro']).map(m => `<option>${esc(m)}</option>`).join('')}`, `${u.vinculo === 'Empleado' ? SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#openRelevoForm-2", []) : ''}`]),
        // [BÁSICO] Instrucción arrowfunction: realiza el paso que aparece en esta línea dentro del bloque.
        async () => {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if ($('f-clave').value !== $('f-clave2').value) throw new Error('Las contraseñas no coinciden.');
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const motivo = [$('f-motivo').value, $('f-detalle').value.trim()].filter(Boolean).join(' · ');
            // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            const r = await api(`/admin/usuarios/${u.id}/relevo`, { method: 'POST', body: JSON.stringify({ usuario: $('f-usuario').value.trim(), contrasena: $('f-clave').value, correo:$('f-correo').value.trim(), metodo:$('f-metodo').value, motivo, actualizarEmpleado: ($('f-emp')?.value ?? 'true') === 'true' }) });
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return r.mensaje;
        });
}


// [BÁSICO] Función/método openForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openForm(title, html, onSubmit) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    S.form = onSubmit;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    $('editor-title').textContent = title;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('edit-fields').innerHTML = html;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    $('form-message').className = 'error hidden';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    $('edit-overlay').classList.remove('hidden');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const first = $('edit-fields').querySelector('input,select'); if (first) first.focus();
}

// [BÁSICO] Función/método closeForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function closeForm() { if(window.SGAEPaginas?.sub('administracion')?.kind==='editor'&&!S.busy&&window.SGAEPaginas.volver('administracion'))return; $('edit-overlay').classList.add('hidden'); S.form = null; }

// [BÁSICO] Función/método submitForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function submitForm(e) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    e.preventDefault(); if (!S.form || S.busy) return;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    S.busy = true; $('submit-editor').disabled = true;const textoGuardar=$('submit-editor').textContent;$('submit-editor').textContent='Guardando…';
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una ope…
    try { const msg = await S.form(); if(S.section==='usuarios')S.filtrosUsuarios=Object.fromEntries(['filter-role','filter-state','filter-text'].filter(id=>$(id)).map(id=>[id,$(id).value]));closeForm(); if(window.SGAEPaginas?.sub('administracion')?.kind==='editor'){window.alert(msg);window.SGAEPaginas.volver('administracion');return;} await go(S.section); notify(msg); }
    catch (err) { $('form-message').textContent = err.message; $('form-message').className = 'error'; }
    finally { S.busy = false; $('submit-editor').disabled = false;$('submit-editor').textContent=textoGuardar; }
}



// [BÁSICO] Función/método renderPermissions: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderPermissions() {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const [roles, catalogo, users] = await Promise.all([api('/admin/roles'),api('/admin/permisos/catalogo'),api('/admin/usuarios')]);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    S.users=users;S.roles=roles;S.catalogo=catalogo;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('page-body').innerHTML = head('Seguridad', 'Roles y permisos por usuario',
      'Configura individualmente qué acciones de aplicación puede realizar una persona. NO son permisos SQL directos.') +
      SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#renderPermissions-1", [`${users.map(u=>`<option value="${u.id}">${esc(u.usuario)} · ${esc(u.rol)}</option>`).join('')}`, `${esc(catalogo.nota)}`]) +
       roles.map(r=>`<tr><td>${esc(r.nombre)}</td><td>${esc(r.descripcion||'—')}</td><td>${r.cuentasActivas}</td></tr>`).join('')+
       '</tbody></table></div></div>';
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('p-user').onchange=()=>loadUserPermissions($('p-user').value);
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('p-reload').onclick=()=>loadUserPermissions($('p-user').value);
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let permisosPeticion=0;
// [BÁSICO] Función/método loadUserPermissions: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function loadUserPermissions(id) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const vigente=++permisosPeticion;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const editor=$('p-editor');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!editor)return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    editor.innerHTML='<div class="loading">Consultando permisos…</div>';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
    if(!id){$('p-editor').innerHTML='<div class="empty">Selecciona una cuenta.</div>';return;}
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let r;
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja error…
    try{r=await api(`/admin/usuarios/${id}/permisos`);}catch(e){if(vigente===permisosPeticion && $('p-editor')===editor)editor.textContent=e.message;return;}
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(vigente!==permisosPeticion || $('p-editor')!==editor || $('p-user')?.value!==String(id))return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const propio=Number(id)===Number(S.me.id);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const recursos=S.catalogo.recursos;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const acciones=S.catalogo.acciones;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const datos=new Map(r.permisos.map(p=>[`${p.recurso}:${p.accion}`,p.estado]));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
opciones=(valor,disabled)=>['HEREDAR','PERMITIR','DENEGAR'].map(x=>`<option value="${x}" ${valor===x?'selected':''}>${x==='HEREDAR'?'Heredar':x==='PERMITIR'?'Permitir':'Denegar'}</option>`).join('');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let html=SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-1", [`${esc(r.usuario)}`, `${esc(r.rol)}`, `${propio?SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-2", []):''}`, `${acciones.map(a=>`<th>${esc(a)}</th>`).join('')}`]);
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for(const recurso of recursos) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        html+=`<tr><td><strong>${esc(recurso)}</strong></td>`;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(const accion of acciones){
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const bloqueado=propio || recurso==='permisos' || (recurso==='usuarios'&&accion==='ELIMINAR');
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            html+=SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-3", [`${esc(recurso)}`, `${esc(accion)}`, `${bloqueado?'disabled':''}`, `${opciones(datos.get(`${recurso}:${accion}`)||'HEREDAR')}`]);
        }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        html+='</tr>';
    }
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    html+='</tbody></table></div>';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(!propio)html+=SGAEVistaHTML.render("vistas/administracion/secciones/04-open-relevo-form#loadUserPermissions-4", []);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('p-editor').innerHTML=html;
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(!propio)$('p-save').onclick=async()=>{
       // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
       const cambios=[...document.querySelectorAll('#p-editor .p-estado:not([disabled])')].map(el=>({recurso:el.dataset.recurso,accion:el.dataset.accion,estado:el.value,anterior:datos.get(`${el.dataset.recurso}:${el.dataset.accion}`)||'HEREDAR'})).filter(c=>c.estado!==c.anterior);
       // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
       if(vigente!==permisosPeticion || $('p-user')?.value!==String(id))return;
       // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
       if(!cambios.length){notify('No hay cambios de permisos.');return;}
       // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
       if(!confirm(`¿Guardar ${cambios.length} permisos para ${r.usuario}?`))return;
       // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
       $('p-save').disabled=true;
       // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja error…
       try{const x=await api(`/admin/usuarios/${id}/permisos`,{method:'PUT',body:JSON.stringify({cambios})});notify(x.mensaje);if(vigente===permisosPeticion && $('p-user')?.value===String(id))await loadUserPermissions(id);}
       catch(e){notify(e.message,true);if(vigente===permisosPeticion && $('p-save'))$('p-save').disabled=false;}
    };
}