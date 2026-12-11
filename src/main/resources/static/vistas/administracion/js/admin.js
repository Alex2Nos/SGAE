// [BÁSICO] Código de administracion que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/administracion/js/admin.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const  
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
$ = id => document.getElementById(id);
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const S = { me: null, section: 'usuarios', users: [], roles: [], log: [], form: null, busy: false };


// [BÁSICO] Función/método esc: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function esc(v) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// [BÁSICO] Función/método fecha: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function fecha(v) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!v) return '—';
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return window.SGAEFormularios.fecha(v,true);
}

// [BÁSICO] Función/método isTrue: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function isTrue(v) { return v === true || v === 1 || v === '1' || v === 'true'; }

// [BÁSICO] Función/método api: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
async function api(path, options = {}) {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r = await fetch('/api' + path, {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        credentials: 'same-origin',
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        headers: options.body ? { 'Content-Type': 'application/json' } : {},
        ...options
    });
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const d = await r.json().catch(() => ({}));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (r.status === 401) { location.replace('/'); throw new Error('Sesión vencida'); }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (!r.ok) throw new Error(d.mensaje || `Error ${r.status}`);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return d;
}

// [BÁSICO] Función/método notify: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
function notify(msg, isError = false) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const n = $('notice');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    n.textContent = msg;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    n.className = 'notice' + (isError ? ' error' : '');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    n.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// [BÁSICO] Función/método clearNotice: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function clearNotice() { $('notice').className = 'notice hidden'; }

// [BÁSICO] Función/método head: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function head(eyebrow, title, desc, actions = '') {
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("vistas/administracion/admin#head-1", [`${esc(eyebrow)}`, `${esc(title)}`, `${esc(desc)}`, `${actions}`]);
}

// [BÁSICO] Función/método downloadCSV: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function downloadCSV(rows, cols, name) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado q; se reutiliza en las instrucciones siguientes.
q = x => { let s = String(x ?? ''); if (/^[\t\r\n ]*[=+@-]/.test(s)) s = "'" + s; return /[\r\n",]/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s; };
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const text = [cols.map(c => q(c[1])).join(','), ...rows.map(r => cols.map(c => q(r[c[0]])).join(','))].join('\r\n');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const url = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' }));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const a = document.createElement('a'); a.href = url; a.download = `${name}_${new Date().toISOString().slice(0, 10)}.csv`;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}


// [BÁSICO] Función/método init: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function init() {
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r = await fetch('/api/auth/me', { credentials: 'same-origin' });
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!r.ok) { location.replace('/'); return; }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        S.me = await r.json();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (S.me.role !== 'administrador') { location.replace('/'); return; }
    } catch (e) { location.replace('/'); return; }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    document.body.style.visibility = 'visible';
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    $('identity').textContent = `${S.me.username} · Administrador`;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAEAdminMenu.iniciar(go);
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    $('btn-exit').onclick = () => fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }).finally(() => location.replace('/'));
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('close-editor').onclick = closeForm; $('cancel-editor').onclick = closeForm;
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('edit-form').addEventListener('submit', submitForm);

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const start = window.SGAEPaginas?window.SGAEPaginas.inicio('administracion',S.me.requiereCambioContrasena?'cuenta':null):(S.me.requiereCambioContrasena?'cuenta':(location.hash || '#usuarios').slice(1));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!start)return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    await go(start);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const nav=window.SGAEPaginas,p=nav?.sub('administracion');if(p?.kind==='editor'){
     // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const u=S.users.find(x=>Number(x.id)===nav.id());if(p.id==='registrar')openUserForm();else if(u)({correo:openCorreoForm,'editar-rol':openRoleForm,restablecer:openResetForm,relevo:openRelevoForm}[p.id])?.(u);else notify('Cuenta no encontrada.',true);
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
     if(!$('edit-overlay').classList.contains('hidden'))nav.editor('administracion');
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const usuario=new URLSearchParams(location.search).get('usuario');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(start==='permisos'&&usuario&&$('p-user')&&Array.from($('p-user').options).some(o=>o.value===usuario)){$('p-user').value=usuario;await loadUserPermissions(usuario);}

    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja error…
    try { const c = await api('/admin/cuenta'); if (isTrue(c.requiereCambio)) notify('Tu cuenta tiene una contraseña temporal. Cámbiala en "Mi cuenta".', true); } catch (_) {}
}



// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let sgaeNavPendiente=null, sgaeNavActiva=null;
// [BÁSICO] Función/método go: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function go(section) {
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(window.SGAEPaginas?.cambio('administracion',section))return Promise.resolve();
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 sgaeNavPendiente=section;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!sgaeNavActiva){
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  sgaeNavActiva=Promise.resolve().then(async()=>{
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   while(sgaeNavPendiente!==null){const destino=sgaeNavPendiente;sgaeNavPendiente=null;await goUna(destino);}
  }).finally(()=>{sgaeNavActiva=null;});
 }
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return sgaeNavActiva;
}
// [BÁSICO] Función/método goUna: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function goUna(section) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    S.section = section; clearNotice();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!window.SGAEPaginas?.actual('administracion')&&history.replaceState) history.replaceState(null, '', '#' + section);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAEAdminMenu.seleccionar(section);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAEAdminMenu.cerrar();
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('page-body').innerHTML = '<div class="loading">Cargando…</div>';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const render = { usuarios: renderUsers,      
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
activacion: renderActivacionSeparada, permisos: renderPermissions, bitacora: renderLog, estado: renderStatus, servicios: renderServicios, respaldos: renderBackups, cuenta: renderAccount }[section];
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [B…
    try { await render(); } catch (e) { if(sgaeNavPendiente!==null)return; $('page-body').innerHTML = `<div class="notice error">${esc(e.message)}</div>`; }
}
// [BÁSICO] Función/método renderActivacionSeparada: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderActivacionSeparada(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const p=window.SGAEPaginas?.sub('administracion'),id=p?.action==='activacion'?p.id:null;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 $('page-body').innerHTML=head('Accesos','Periodo de activación','Configura la ventana para los estudiantes.')+SGAEVistaHTML.render("vistas/administracion/admin#fragmento-1", []);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(id==='ventana'){ $('alta-padron-contenido').hidden=true;$('alta-nocontrol-contenido').hidden=true;return SGAEAltas.ventana('alta-ventana-contenido',notify,()=>{});}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(id==='padron'){ $('alta-ventana-contenido').hidden=true;$('alta-nocontrol-contenido').hidden=true;return SGAEAltas.padron('alta-padron-contenido',notify);}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(id==='sin-control'){ $('alta-ventana-contenido').hidden=true;$('alta-padron-contenido').hidden=true;return SGAEAltas.noControl('alta-nocontrol-contenido',notify);}
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 await SGAEAltas.ventana('alta-ventana-contenido',notify,()=>{});await SGAEAltas.padron('alta-padron-contenido',notify);await SGAEAltas.noControl('alta-nocontrol-contenido',notify);
}
