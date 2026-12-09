/*
 * GUÍA SGCC UI13.39 | Estado, peticiones API, avisos y navegación del portal Administración. Las secciones especializadas manejan usuarios, permisos, bitácora, servicios y cuenta.
 * Ubicación: src/main/resources/static/vistas/administracion/js/admin.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: $, esc, fecha, isTrue, api, notify, clearNotice, head, downloadCSV.
 * Segmentos API: /api/auth/me, /api/auth/logout.
 */




'use strict';
/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/administracion/js/admin.js
 * Vista(s): administracion
 * HTML: src/main/resources/static/vistas/administracion/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AdministracionController.java, AltaMasivaController.java, NoControlController.java, RecuperacionController.java, UsuarioController.java
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE admin.js
 * Archivo: src/main/resources/static/vistas/administracion/js/admin.js
 * HTML: src/main/resources/static/vistas/administracion/index.html
 * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java
 * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgcc/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgcc/modulos/usuarios/UsuarioController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/administracion/css/estilos-locales.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGCC - admin.js | Vista administracion.
 * Depende de: DOM + fetch/API SGCC.
 * Backend: endpoints SGCC bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* Portal del Administrador del sistema — admin.js v2
   Seis apartados: Cuentas y accesos, Roles y permisos, Bitácora,
   Estado del sistema, Respaldos y Mi cuenta. Sin información académica. */

const  
$ = id => document.getElementById(id);
const S = { me: null, section: 'usuarios', users: [], roles: [], log: [], form: null, busy: false };

/* ---------- utilidades ---------- */

function esc(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// GUÍA: Auxiliar de fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Llama a: fecha.
// Entradas: v.
function fecha(v) {
    if (!v) return '—';
    return window.SGCCFormularios.fecha(v,true);
}

// GUÍA: Comprobación de comprobar si true. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: v.
function isTrue(v) { return v === true || v === 1 || v === '1' || v === 'true'; }

// GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: path, options = {}.
async function api(path, options = {}) {
    const r = await fetch('/api' + path, {
        credentials: 'same-origin',
        headers: options.body ? { 'Content-Type': 'application/json' } : {},
        ...options
    });
    const d = await r.json().catch(() => ({}));
    if (r.status === 401) { location.replace('/'); throw new Error('Sesión vencida'); }
    if (!r.ok) throw new Error(d.mensaje || `Error ${r.status}`);
    return d;
}

// GUÍA: Presenta un mensaje al usuario; no confirma por sí mismo que una operación haya sido guardada.
// Entradas: msg, isError = false.
function notify(msg, isError = false) {
    const n = $('notice');
    n.textContent = msg;
    n.className = 'notice' + (isError ? ' error' : '');
    n.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// GUÍA: Auxiliar de limpiar aviso: revisar la transformación de entradas y el resultado utilizado por el módulo.
function clearNotice() { $('notice').className = 'notice hidden'; }

// GUÍA: Auxiliar de head: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: eyebrow, title, desc, actions = ''.
function head(eyebrow, title, desc, actions = '') {
    return SGCCVistaHTML.render("vistas/administracion/admin#head-1", [`${esc(eyebrow)}`, `${esc(title)}`, `${esc(desc)}`, `${actions}`]);
}

// GUÍA: Auxiliar de descargar csv: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: rows, cols, name.
function downloadCSV(rows, cols, name) {
    const      
q = x => { let s = String(x ?? ''); if (/^[\t\r\n ]*[=+@-]/.test(s)) s = "'" + s; return /[\r\n",]/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s; };
    const text = [cols.map(c => q(c[1])).join(','), ...rows.map(r => cols.map(c => q(r[c[0]])).join(','))].join('\r\n');
    const url = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = `${name}_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/* ---------- arranque y navegación ---------- */

// GUÍA: Prepara el módulo al comenzar: revisar el orden de carga y las dependencias que se inicializan aquí.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
async function init() {
    try {
        const r = await fetch('/api/auth/me', { credentials: 'same-origin' });
        if (!r.ok) { location.replace('/'); return; }
        S.me = await r.json();
        if (S.me.role !== 'administrador') { location.replace('/'); return; }
    } catch (e) { location.replace('/'); return; }

    document.body.style.visibility = 'visible';
    $('identity').textContent = `${S.me.username} · Administrador`;
    window.SGCCAdminMenu.iniciar(go);
    $('btn-exit').onclick = () => fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }).finally(() => location.replace('/'));
    $('close-editor').onclick = closeForm; $('cancel-editor').onclick = closeForm;
    $('edit-form').addEventListener('submit', submitForm);

    const start = window.SGCCPaginas?window.SGCCPaginas.inicio('administracion',S.me.requiereCambioContrasena?'cuenta':null):(S.me.requiereCambioContrasena?'cuenta':(location.hash || '#usuarios').slice(1));
    if(!start)return;
    await go(start);
    const nav=window.SGCCPaginas,p=nav?.sub('administracion');if(p?.kind==='editor'){
     const u=S.users.find(x=>Number(x.id)===nav.id());if(p.id==='registrar')openUserForm();else if(u)({correo:openCorreoForm,'editar-rol':openRoleForm,restablecer:openResetForm,relevo:openRelevoForm}[p.id])?.(u);else notify('Cuenta no encontrada.',true);
     if(!$('edit-overlay').classList.contains('hidden'))nav.editor('administracion');
    }
    const usuario=new URLSearchParams(location.search).get('usuario');
    if(start==='permisos'&&usuario&&$('p-user')&&Array.from($('p-user').options).some(o=>o.value===usuario)){$('p-user').value=usuario;await loadUserPermissions(usuario);}

    // Aviso si la cuenta tiene contraseña temporal
    try { const c = await api('/admin/cuenta'); if (isTrue(c.requiereCambio)) notify('Tu cuenta tiene una contraseña temporal. Cámbiala en "Mi cuenta".', true); } catch (_) {}
}


/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: go()
 * ARCHIVO REAL: src/main/resources/static/vistas/administracion/js/admin.js
 * MENÚ: administracion -> «Periodo de inscripciones» (clave activacion). función go(): arma pantalla; formulario real en /compartido/js/altas-cuentas.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// V20.30: un único render de navegación a la vez; la última petición sustituye las intermedias.
let sgccNavPendiente=null, sgccNavActiva=null;
// GUÍA: Control de acceso a la interfaz o flujo: go. Conservar el contexto y los identificadores utilizados.
// Entradas: section.
function go(section) {
 if(window.SGCCPaginas?.cambio('administracion',section))return Promise.resolve();
 sgccNavPendiente=section;
 if(!sgccNavActiva){
  sgccNavActiva=Promise.resolve().then(async()=>{
   while(sgccNavPendiente!==null){const destino=sgccNavPendiente;sgccNavPendiente=null;await goUna(destino);}
  }).finally(()=>{sgccNavActiva=null;});
 }
 return sgccNavActiva;
}
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Accesos > Periodo de inscripciones [activacion] | goUna
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | ADMINISTRACIÓN: sección es la clave del menú. Este enrutador selecciona el renderizador; los recuadros se crean en los JS de secciones o en plantillas. Cambiar etiquetas del menú en js/navegacion/menu.js, no en los IDs. */
// GUÍA: Control de acceso a la interfaz o flujo: go una. Conservar el contexto y los identificadores utilizados.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: section.
async function goUna(section) {
    S.section = section; clearNotice();
    if (!window.SGCCPaginas?.actual('administracion')&&history.replaceState) history.replaceState(null, '', '#' + section);
    window.SGCCAdminMenu.seleccionar(section);
    window.SGCCAdminMenu.cerrar();
    $('page-body').innerHTML = '<div class="loading">Cargando…</div>';
    const render = { usuarios: renderUsers,      
activacion: renderActivacionSeparada, permisos: renderPermissions, bitacora: renderLog, estado: renderStatus, servicios: renderServicios, respaldos: renderBackups, cuenta: renderAccount }[section];
    try { await render(); } catch (e) { if(sgccNavPendiente!==null)return; $('page-body').innerHTML = `<div class="notice error">${esc(e.message)}</div>`; }
}
// GUÍA: Prepara la presentación de activacion separada. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderActivacionSeparada(){
 const p=window.SGCCPaginas?.sub('administracion'),id=p?.action==='activacion'?p.id:null;
 $('page-body').innerHTML=head('Accesos','Periodo de activación','Configura la ventana para los estudiantes.')+SGCCVistaHTML.render("vistas/administracion/admin#fragmento-1", []);
 if(id==='ventana'){ $('alta-padron-contenido').hidden=true;$('alta-nocontrol-contenido').hidden=true;return SGCCAltas.ventana('alta-ventana-contenido',notify,()=>{});}
 if(id==='padron'){ $('alta-ventana-contenido').hidden=true;$('alta-nocontrol-contenido').hidden=true;return SGCCAltas.padron('alta-padron-contenido',notify);}
 if(id==='sin-control'){ $('alta-ventana-contenido').hidden=true;$('alta-padron-contenido').hidden=true;return SGCCAltas.noControl('alta-nocontrol-contenido',notify);}
 await SGCCAltas.ventana('alta-ventana-contenido',notify,()=>{});await SGCCAltas.padron('alta-padron-contenido',notify);await SGCCAltas.noControl('alta-nocontrol-contenido',notify);
}
