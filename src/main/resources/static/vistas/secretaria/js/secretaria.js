/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de secretaria: secretaria. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/secretaria/pestanas/plantillas/secretaria.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   secEscape, secDate, secToday, secRowError, secPage, secTable
 *   secStatus, secTurno, secGenero, secLeyendas, secApi, secNotice
 *   secBody, secLoading, secChange, creditos, cuenta, secInit
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   notice, page-body, identity
 */

/* SGAE V20.30.6 | Hallazgos: E10, F01 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */



'use strict';
/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/secretaria/js/secretaria.js
 * Vista(s): secretaria
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, RecuperacionController.java, SecretariaController.java
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE secretaria.js
 * Archivo: src/main/resources/static/vistas/secretaria/js/secretaria.js
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * Controller: src/main/java/sgae/modulos/alumnos/EstudianteController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgae/modulos/secretaria/SecretariaController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/secretaria/css/estilos-locales.css
 * CSS: /vistas/secretaria/css/secretaria.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - secretaria.js | Vista secretaria.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE V12 — Secretaría: constancias, listas, validación, padrón y exportación.
 * Contrato de API basado en el controlador de VistaSecretaria(2).zip (V5),
 * integrado a la página independiente de Secretaría V17. El ZIP de referencia
 * NO incluye secretaria.html ni JavaScript; no sustituir por un controlador V5 inseguro.
 * Referencias: comentarios junto al código relacionado, comentarios junto al código relacionado
 * No utiliza el controlador sin autenticación de la versión V5.
 */
'use strict';
const SEC_TABS = window.SGAESecretariaMenu.ids; // Fuente única: js/navegacion/menu.js
let secRole = null;
let secMe = null; // respuesta de /api/auth/me (para "Mi cuenta")
let secCurrent = 'constancias';
let secVersion = 0;
let secCertificates = [];
let secGroups = [];
let secStudents = [];
let secSelections = new Set();
let secEditingId = null;


// GUÍA: Escapa caracteres especiales para que el texto se represente sin confundirse con marcado.
// Entradas: v.
function secEscape(v) {
    return String(v ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;')
        .replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

// GUÍA: Auxiliar de Secretaría fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: v.
function secDate(v) {
    const match = String(v ?? '').match(/^(\d{4}-\d{2}-\d{2})(?:[T\s].*)?$/);
    return match ? match[1] : (v == null ? '—' : String(v));
}

// GUÍA: Auxiliar de Secretaría today: revisar la transformación de entradas y el resultado utilizado por el módulo.
function secToday() { const p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Cancun',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()); return ['year','month','day'].map(k=>p.find(x=>x.type===k).value).join('-'); }

// GUÍA: Auxiliar de Secretaría fila error: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: e.
function secRowError(e) { return SGAEVistaHTML.render("vistas/secretaria/secretaria#html-local-1", [`${secEscape(e.message)}`]); }

// GUÍA: Auxiliar de Secretaría página: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: title, description, actions = ''.
function secPage(title, description, actions = '') {
    return SGAEVistaHTML.render("vistas/secretaria/secretaria#secPage-1", [`${secEscape(title)}`, `${secEscape(description)}`, `${actions}`]);
}

/* SGAE V20.24 | PUNTO EXACTO PARA EDITAR: TABLA COMPARTIDA de Secretaría: crea <th>/<td> desde columnas recibidas; cambia la etiqueta en el renderizador de cada pestaña, no necesariamente aquí. */
// GUÍA: Auxiliar de Secretaría tabla: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: headers, rows, message = 'Sin registros para mostrar'.
function secTable(headers, rows, message = 'Sin registros para mostrar') {
    return SGAEVistaHTML.render("vistas/secretaria/secretaria#secTable-1", [`${headers.map(x => SGAEVistaHTML.render("vistas/secretaria/secretaria#html-local-2", [`${x}`])).join('')}`, `${rows || SGAEVistaHTML.render("vistas/secretaria/secretaria#html-local-3", [`${headers.length}`, `${secEscape(message)}`])}`]);
}
/* V20.7 · Estatus con color (Inscrito/Activo azul, Acreditado verde, Cancelada/Baja rojo) y siglas. */

// GUÍA: Auxiliar de Secretaría estado: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Llama a: estatus.
// Entradas: v.
function secStatus(v) {
    if(window.SGAEIconos)return SGAEIconos.estatus(v);
    return SGAEVistaHTML.render("vistas/secretaria/secretaria#html-local-4", [`${secEscape(v??'—')}`]);
}

// GUÍA: Auxiliar de Secretaría turno: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Llama a: sigla, siglaTurno.
// Entradas: v.
function secTurno(v){return window.SGAEIconos&&v?SGAEIconos.sigla(SGAEIconos.siglaTurno(v),v):secEscape(v||'—');}

// GUÍA: Auxiliar de Secretaría genero: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Llama a: siglaGenero, sigla.
// Entradas: v.
function secGenero(v){
    if(!v)return '<span style="color:#98a2b3">—</span>';
    const s=window.SGAEIconos?SGAEIconos.siglaGenero(v):v;
    return window.SGAEIconos?SGAEIconos.sigla(s,{M:'Masculino',F:'Femenino',NB:'No binario',OTRO:'Otra identidad de género'}[s]||(s!==v?v:'')):secEscape(v);
}
/** Leyendas bajo la tabla: qué significa cada sigla y cada color. */

// GUÍA: Auxiliar de Secretaría leyendas: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Llama a: leyendaSiglas, siglaTurno, siglaGenero, leyendaEstatus.
// Entradas: {turnos=[],generos=[]}={}.
function secLeyendas({turnos=[],generos=[]}={}){
    if(!window.SGAEIconos)return '';
    return SGAEIconos.leyendaSiglas('Turno',turnos.filter(Boolean).map(t=>[SGAEIconos.siglaTurno(t),t]))+
        SGAEIconos.leyendaSiglas('Género',generos.filter(Boolean).map(g=>{const s=SGAEIconos.siglaGenero(g);return [s,{M:'Masculino',F:'Femenino',NB:'No binario',OTRO:'Otra identidad de género'}[s]];}))+
        SGAEIconos.leyendaEstatus();
}

// GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: path, options={}.
async function secApi(path, options={}) {
    const headers= {'Accept':'application/json', ...(options.body ? {'Content-Type':'application/json'} : {}),...(options.headers || {})};
    const response = await fetch('/api'+path, {credentials:'same-origin',cache:'no-store',...options,headers});
    if (response.status===401) { window.location.replace('/'); throw Error('La sesión ha caducado.'); }
    const data = await response.json().catch(()=>null);
    if (!response.ok) throw Error((data?.mensaje || data?.error || `Error HTTP ${response.status}`) + ` (${path})`);
    return data;
}

// GUÍA: Auxiliar de Secretaría aviso: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: notice.
// Entradas: message, error=false.
function secNotice(message, error=false) {
    const div=document.getElementById('notice');
    div.textContent=message;
    div.className=`notice${error?' error':''}`;
    if (!message) div.classList.add('hidden');
}

// GUÍA: Auxiliar de Secretaría cuerpo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: page-body.
// Entradas: html, version.
function secBody(html, version) { if(version===secVersion) document.getElementById('page-body').innerHTML=html; }

// GUÍA: Auxiliar de Secretaría loading: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: page-body.
function secLoading(){document.getElementById('page-body').innerHTML='<div class="loading">Cargando datos de la base institucional…</div>';}

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: secChange()
 * ARCHIVO REAL: src/main/resources/static/vistas/secretaria/js/secretaria.js
 * MENÚ: secretaria -> «Mi cuenta» (clave cuenta). plantilla compartida: /compartido/js/mi-cuenta.js: SGAEMiCuenta.render.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/* UI13.20 | SECRETARÍA: selecciona la pestaña por clave, consulta datos y dibuja con secBody(). El HTML fijo es index.html; Constancias tiene plantilla pestanas/constancias/listado.html. Otros recuadros se construyen en los renderizadores de secciones. */
// GUÍA: Auxiliar de Secretaría change: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Llama a: seleccionar, cerrar, render. Busca elementos: page-body.
// Entradas: tab.
function secChange(tab) {
    if (!SEC_TABS.includes(tab)) return;
    if(window.SGAEPaginas?.cambio('secretaria',tab))return;
    secCurrent=tab; secVersion++;
    secSelections.clear();
    window.SGAESecretariaMenu.seleccionar(tab);
    window.SGAESecretariaMenu.cerrar();
    secNotice(''); secLoading();
    const version=secVersion;
    const actions={creditos:version=>SGAECreditosGestion.render(document.getElementById('page-body'),false,secApi,()=>secVersion===version),constancias:secRenderConstancias,validaciones:secRenderValidaciones,
        listas:secRenderListas,padron:secRenderPadron,'sin-inscripcion':secRenderSinInscripcion,
        actividades:secRenderActividades,exportar:secRenderExportar,
                 
cuenta:()=>window.SGAEMiCuenta.render(document.getElementById('page-body'),secMe)};
    Promise.resolve(actions[tab](version)).catch(e=>secBody(secRowError(e),version));
}

// GUÍA: Prepara el módulo al comenzar: revisar el orden de carga y las dependencias que se inicializan aquí.
// Es async: puede esperar operaciones mediante await. Puede cambiar la dirección del navegador.
async function secInit() {
    try {
        const me=await secApi('/auth/me');
        if(me.role!=='secretaria') {window.location.replace('/');return;}
        secRole=me.role; secMe=me;
        document.getElementById('identity').textContent=`${me.username} · Secretaría`;
        document.body.style.visibility='visible';
        const pagina=window.SGAEPaginas?.inicio('secretaria',me.requiereCambioContrasena?'cuenta':null);if(window.SGAEPaginas&&!pagina)return;
        secChange(pagina||(me.requiereCambioContrasena?'cuenta':'creditos'));
        window.SGAEMiCuenta?.avisar(me,()=>secChange('cuenta'));
    } catch(e) {document.body.style.visibility='visible';secNotice(e.message,true);}
}