// [BÁSICO] Código de alumno que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/alumno/js/alumno.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let me = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let consultaMatriculaLocal=false;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let inscripciones = [];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let actividades = [];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let periodo = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let ventanaInscripcion=null,datosInscripcionListos=false;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let vistaActual = 'oferta';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let bajaId = null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let avisosAlumno=[];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let expediente=null;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let eventosPublicos=[];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let filtroBusqueda='';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let filtroCategoria='Todas';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let filtroEventos='futuros';



// [BÁSICO] Función/método api: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
async function api(path, opts = {}) {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r = await fetch('/api' + path, {
        ...opts,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        credentials: 'same-origin',
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        headers: {'Content-Type': 'application/json', ...(opts.headers || {})}
    });
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const d = await r.json().catch(() => ({}));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (!r.ok) throw new Error(d.mensaje || `Error ${r.status}`);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return d;
}



// [BÁSICO] Función/método logout: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function logout() {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    await fetch('/api/auth/logout', {method: 'POST', credentials: 'same-origin'}).catch(() => {});
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.location.replace('/');
}

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
window.logout = logout;


// [BÁSICO] Función/método init: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function init() {
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r = await fetch('/api/auth/me', {credentials: 'same-origin'});
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (r.status===401) { if(await iniciarConsultaMatriculaLocal())return; window.location.replace('/'); return; }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!r.ok) { window.location.replace('/'); return; }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        me = await r.json();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (me.role !== 'alumno') { window.location.replace('/'); return; }
    } catch (e) { window.location.replace('/'); return; }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    document.body.style.visibility = 'visible';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('identity').textContent = `${me.nc || me.username} · Estudiante`;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const pagina=window.SGAEPaginas?.inicio('alumno',me.requiereCambioContrasena?'cuenta':null);if(window.SGAEPaginas&&!pagina)return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(me.requiereCambioContrasena){showSection('cuenta');return;}
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    await cargarDatos();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    showSection(pagina||vistaActual);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAEMiCuenta?.avisar(me,()=>showSection('cuenta'));
}

// [BÁSICO] Función/método iniciarConsultaMatriculaLocal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function iniciarConsultaMatriculaLocal(){
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r=await fetch('/api/acceso-matricula/perfil',{credentials:'same-origin',cache:'no-store'});
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!r.ok)return false;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const d=await r.json();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!d.perfil||!Number.isFinite(d.segundosRestantes)||d.segundosRestantes<1)return false;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    consultaMatriculaLocal=true;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const caduca=Date.now()+d.segundosRestantes*1000;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    me={nc:d.perfil.matricula,username:d.perfil.matricula};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    expediente={perfil:d.perfil};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    datosInscripcionListos=false;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    ventanaInscripcion={abierta:true};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    document.body.style.visibility='visible';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('identity').textContent=`${me.nc} · Nuevo ingreso`;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.querySelectorAll('#alumno-nav [data-section]').forEach(el=>{
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!['oferta','eventos','inscripciones','avisos'].includes(el.dataset.section))el.style.display='none';
    });
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const [oferta,per,ev,ins,avisos]=await Promise.allSettled([api('/oferta-publica'),api('/periodo-actual'),api('/eventos-publicos'),api('/acceso-matricula/inscripciones'),api('/acceso-matricula/avisos')]);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las ins…
    avisosAlumno=avisos.status==='fulfilled'&&Array.isArray(avisos.value)?avisos.value:[];const contadorLocal=document.getElementById('avisos-count');if(contadorLocal)contadorLocal.textContent=avisosAlumno.length?'('+avisosAlumno.length+')':'';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    inscripciones=ins.status==='fulfilled'&&Array.isArray(ins.value)?ins.value:[];
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    datosInscripcionListos=ins.status==='fulfilled'&&Array.isArray(ins.value)&&per.status==='fulfilled'&&!!per.value?.id;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    actividades=oferta.status==='fulfilled'&&Array.isArray(oferta.value)?oferta.value:[];
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    periodo=per.status==='fulfilled'?per.value:null;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    eventosPublicos=ev.status==='fulfilled'&&Array.isArray(ev.value)?ev.value:[];
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('periodo-label').textContent=periodo?.nombre?`Periodo: ${periodo.nombre}`:'Sin periodo activo';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const pagina=window.SGAEPaginas?.inicio('alumno',null,['oferta','eventos','inscripciones','avisos']);if(window.SGAEPaginas&&!pagina)return true;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    showSection(pagina||'oferta');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    showNotice('','Bienvenido, Orgullo Mapache. Selecciona tu actividad y verifica que no interfiera con tu horario académico.');
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las in…
    const verificar=async()=>{try{const r=await fetch('/api/acceso-matricula/perfil',{credentials:'same-origin',cache:'no-store'});if(!r.ok)terminar();}catch{terminar();}};
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const terminar=()=>{expediente=null;me=null;document.getElementById('page-body').textContent='Consulta terminada.';document.getElementById('identity').textContent='Consulta terminada';logout();};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    setTimeout(terminar,Math.max(0,caduca-Date.now()));
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const vigilar=setInterval(verificar,15000);window.addEventListener('pagehide',()=>clearInterval(vigilar),{once:true});
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    window.addEventListener('pageshow',e=>{if(e.persisted)window.location.reload();});
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()>=caduca)terminar();});
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return true;
}

/* SGAE V20.22 | LOCALIZADOR DE FUNCIÓN cargarDatos() */
// [BÁSICO] Función/método cargarDatos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarDatos() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(consultaMatriculaLocal){
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const [perfil,ins,oferta]=await Promise.all([api('/acceso-matricula/perfil'),api('/acceso-matricula/inscripciones'),api('/oferta-publica')]);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        expediente={perfil:perfil.perfil};inscripciones=Array.isArray(ins)?ins:[];actividades=Array.isArray(oferta)?oferta:[];datosInscripcionListos=true;return;
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const [acts, inscs, per, avisos, exp, ev, ventana] = await Promise.allSettled([
        api('/oferta-publica'), api('/mis-inscripciones'),
        api('/periodo-actual'), api('/alumnos/notificaciones'),
        api('/alumno/expediente'), api('/eventos-publicos'), api('/altas/estado')
    ]);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const errores=[];
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    ventanaInscripcion=ventana.status==='fulfilled'?ventana.value:null;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    datosInscripcionListos=inscs.status==='fulfilled'&&Array.isArray(inscs.value)&&per.status==='fulfilled'&&!!per.value?.id&&exp.status==='fulfilled'&&!!exp.value?.avanceCreditos&&!exp.value.avanceCreditos.revisionRequerida&&ventana.status==='fulfilled';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(ventana.status!=='fulfilled')errores.push('Periodo de inscripciones: '+ventana.reason.message);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(acts.status==='fulfilled')actividades=Array.isArray(acts.value)?acts.value:[];
    else {actividades=[];errores.push('Oferta: '+acts.reason.message);}
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(inscs.status==='fulfilled')inscripciones=Array.isArray(inscs.value)?inscs.value:[];
    else {inscripciones=[];errores.push('Inscripciones: '+inscs.reason.message);}
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(per.status==='fulfilled')periodo=per.value;
    else {periodo=null;errores.push('Periodo: '+per.reason.message);}
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(avisos.status==='fulfilled')avisosAlumno=Array.isArray(avisos.value)?avisos.value:[];
    else {avisosAlumno=[];errores.push('Avisos: '+avisos.reason.message);}
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(exp.status==='fulfilled')expediente=exp.value;else{expediente=null;errores.push('Expediente: '+exp.reason.message);}
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(ev.status==='fulfilled')eventosPublicos=Array.isArray(ev.value)?ev.value:[];else{eventosPublicos=[];errores.push('Eventos: '+ev.reason.message);}
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const pendientes=avisosAlumno.filter(x=>!(x.leida===1||x.leida===true)).length;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const contador=document.getElementById('avisos-count');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(contador)contador.textContent=pendientes?'('+pendientes+')':'';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('periodo-label').textContent=periodo&&periodo.nombre?`Periodo: ${periodo.nombre}`:'Sin periodo activo';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(errores.length)showNotice('error','Consulta parcial: '+errores.join(' | '));
}


// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
window.showSection = function(sec) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(consultaMatriculaLocal&&!(['oferta','eventos','inscripciones','avisos'].includes(sec)))return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(window.SGAEPaginas?.cambio('alumno',sec))return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    vistaActual = sec;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAEAlumnoMenu.seleccionar(sec);  
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderSection(sec);
};


// [BÁSICO] Función/método renderSection: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderSection(sec) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(consultaMatriculaLocal&&!(['oferta','eventos','inscripciones','avisos'].includes(sec)))return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (sec === 'oferta') renderOferta();
    else if(sec==='avisos')renderAvisos();
    else if(sec==='historial')renderHistorial();
    else if(sec==='creditos')renderCreditos();
    else if(sec==='constancias'){renderConstancias();const nav=window.SGAEPaginas;if(nav?.sub('alumno')?.action==='constancia'&&nav.id())mostrarConstancia(nav.id());}
    else if(sec==='eventos')renderEventos();
    else if(sec==='mis-datos')renderMisDatos();
    else if(sec==='cuenta')window.SGAEMiCuenta?.render(document.getElementById('page-body'),me);
    else renderInscripciones();
}



// [BÁSICO] Función/método tieneInscripcionActiva: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function tieneInscripcionActiva() {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return inscripciones.some(i => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const e = (i.estado || '').toLowerCase();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return esDelPeriodoActual(i) && !['cancelada','rechazada','baja'].includes(e);
    });
}


// [BÁSICO] Función/método esDelPeriodoActual: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function esDelPeriodoActual(i) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return periodo && periodo.id != null && Number(i.periodoId) === Number(periodo.id);
}


// [BÁSICO] Función/método yaInscritoEnGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function yaInscritoEnGrupo(idGrupo) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return inscripciones.some(i => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const estado = (i.estado || '').toLowerCase();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return esDelPeriodoActual(i) && Number(i.idGrupo) === Number(idGrupo) &&
               !['cancelada','rechazada','baja'].includes(estado);
    });
}