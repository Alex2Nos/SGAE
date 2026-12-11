// [BÁSICO] Código de secretaria que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/secretaria/js/secretaria.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const SEC_TABS = window.SGAESecretariaMenu.ids;  
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secRole = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secMe = null;  
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secCurrent = 'constancias';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secVersion = 0;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secCertificates = [];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secGroups = [];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secStudents = [];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secSelections = new Set();
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secEditingId = null;


// [BÁSICO] Función/método secEscape: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secEscape(v) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return String(v ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;')
        .replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

// [BÁSICO] Función/método secDate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secDate(v) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const match = String(v ?? '').match(/^(\d{4}-\d{2}-\d{2})(?:[T\s].*)?$/);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return match ? match[1] : (v == null ? '—' : String(v));
}

// [BÁSICO] Función/método secToday: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado secToday; se reutiliz…
function secToday() { const p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Cancun',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()); return ['year','month','day'].map(k=>p.find(x=>x.type===k).value).join('-'); }

// [BÁSICO] Función/método secRowError: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function secRowError(e) { return `<div class="notice error" role="alert">${secEscape(e.message)}</div>`; }

// [BÁSICO] Función/método secPage: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secPage(title, description, actions = '') {
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("vistas/secretaria/secretaria#secPage-1", [`${secEscape(title)}`, `${secEscape(description)}`, `${actions}`]);
}

// [BÁSICO] Función/método secTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secTable(headers, rows, message = 'Sin registros para mostrar') {
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
    return SGAEVistaHTML.render("vistas/secretaria/secretaria#secTable-1", [`${headers.map(x => `<th>${x}</th>`).join('')}`, `${rows || `<tr><td colspan="${headers.length}" class="sec-empty">${secEscape(message)}</td></tr>`}`]);
}

// [BÁSICO] Función/método secStatus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secStatus(v) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(window.SGAEIconos)return SGAEIconos.estatus(v);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return `<span style="font-weight:600">${secEscape(v??'—')}</span>`;
}

// [BÁSICO] Función/método secTurno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function secTurno(v){return window.SGAEIconos&&v?SGAEIconos.sigla(SGAEIconos.siglaTurno(v),v):secEscape(v||'—');}

// [BÁSICO] Función/método secGenero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secGenero(v){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!v)return '<span style="color:#98a2b3">—</span>';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const s=window.SGAEIconos?SGAEIconos.siglaGenero(v):v;
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return window.SGAEIconos?SGAEIconos.sigla(s,{M:'Masculino',F:'Femenino',NB:'No binario',OTRO:'Otra identidad de género'}[s]||(s!==v?v:'')):secEscape(v);
}

// [BÁSICO] Función/método secLeyendas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secLeyendas({turnos=[],generos=[]}={}){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!window.SGAEIconos)return '';
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEIconos.leyendaSiglas('Turno',turnos.filter(Boolean).map(t=>[SGAEIconos.siglaTurno(t),t]))+
        SGAEIconos.leyendaSiglas('Género',generos.filter(Boolean).map(g=>{const s=SGAEIconos.siglaGenero(g);return [s,{M:'Masculino',F:'Femenino',NB:'No binario',OTRO:'Otra identidad de género'}[s]];}))+
        SGAEIconos.leyendaEstatus();
}

// [BÁSICO] Función/método secApi: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secApi(path, options={}) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const headers= {'Accept':'application/json', ...(options.body ? {'Content-Type':'application/json'} : {}),...(options.headers || {})};
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const response = await fetch('/api'+path, {credentials:'same-origin',cache:'no-store',...options,headers});
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (response.status===401) { window.location.replace('/'); throw Error('La sesión ha caducado.'); }
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const data = await response.json().catch(()=>null);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (!response.ok) throw Error((data?.mensaje || data?.error || `Error HTTP ${response.status}`) + ` (${path})`);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return data;
}

// [BÁSICO] Función/método secNotice: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secNotice(message, error=false) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const div=document.getElementById('notice');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    div.textContent=message;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    div.className=`notice${error?' error':''}`;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!message) div.classList.add('hidden');
}

// [BÁSICO] Función/método secBody: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de text…
function secBody(html, version) { if(version===secVersion) document.getElementById('page-body').innerHTML=html; }

// [BÁSICO] Función/método secLoading: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de t…
function secLoading(){document.getElementById('page-body').innerHTML='<div class="loading">Cargando datos desde SGCC_DB…</div>';}


// [BÁSICO] Función/método secChange: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secChange(tab) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!SEC_TABS.includes(tab)) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(window.SGAEPaginas?.cambio('secretaria',tab))return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secCurrent=tab; secVersion++;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secSelections.clear();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAESecretariaMenu.seleccionar(tab);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAESecretariaMenu.cerrar();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secNotice(''); secLoading();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const version=secVersion;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const actions={creditos:version=>SGAECreditosGestion.render(document.getElementById('page-body'),false,secApi,()=>secVersion===version),constancias:secRenderConstancias,validaciones:secRenderValidaciones,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        listas:secRenderListas,padron:secRenderPadron,'sin-inscripcion':secRenderSinInscripcion,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        actividades:secRenderActividades,exportar:secRenderExportar,
                 
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
cuenta:()=>window.SGAEMiCuenta.render(document.getElementById('page-body'),secMe)};
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    Promise.resolve(actions[tab](version)).catch(e=>secBody(secRowError(e),version));
}

// [BÁSICO] Función/método secInit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secInit() {
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const me=await secApi('/auth/me');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(me.role!=='secretaria') {window.location.replace('/');return;}
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        secRole=me.role; secMe=me;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        document.getElementById('identity').textContent=`${me.username} · Secretaría`;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        document.body.style.visibility='visible';
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const pagina=window.SGAEPaginas?.inicio('secretaria',me.requiereCambioContrasena?'cuenta':null);if(window.SGAEPaginas&&!pagina)return;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        secChange(pagina||(me.requiereCambioContrasena?'cuenta':'creditos'));
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        window.SGAEMiCuenta?.avisar(me,()=>secChange('cuenta'));
    } catch(e) {document.body.style.visibility='visible';secNotice(e.message,true);}
}