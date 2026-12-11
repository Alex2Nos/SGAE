// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/jefe.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const FUENTES_JEFATURA=Object.freeze({
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "inicio":Object.freeze({js:"/vistas/jefatura/js/inicio-y-navegacion/02-render-home.js",funcion:"renderHome",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "reportes-vivo":Object.freeze({js:"/vistas/jefatura/js/reportes/reportes-personalizados.js",funcion:"renderReports",java:"src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "reportes":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"reportes\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "actividades":Object.freeze({js:"/vistas/jefatura/js/actividades/actividades-lista.js",funcion:"renderActividades",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/actividades.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "grupos":Object.freeze({js:"/vistas/jefatura/js/grupos/grupos-lista.js",funcion:"renderGrupos",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/grupos.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "periodos":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"periodos\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "horarios-lugares":Object.freeze({js:"/vistas/jefatura/js/horarios-lugares/09-render-horarios-ylugares.js",funcion:"renderHorariosYLugares",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "turnos":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"turnos\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "categorias":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"categorias\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "lugares":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"lugares\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "planteles":Object.freeze({js:"/vistas/jefatura/js/lugares/lugares-externos.js",funcion:"renderLugaresExternos",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "eventos":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"eventos\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "inventario":Object.freeze({js:"/vistas/jefatura/js/inventario/03-render-inventario.js",funcion:"renderInventario",java:"src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "alumnos":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"alumnos\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "altas-masivas":Object.freeze({js:"/compartido/js/altas-cuentas.js",funcion:"SGAEAltas.importar",java:"src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "ventana-cuentas":Object.freeze({js:"/compartido/js/altas-cuentas.js",funcion:"SGAEAltas.ventana",java:"src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "listas":Object.freeze({js:"/vistas/jefatura/js/inicio-y-navegacion/02-render-home.js",funcion:"renderView(\"listas\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "porgrupo":Object.freeze({js:"/vistas/jefatura/js/inicio-y-navegacion/02-render-home.js",funcion:"renderView(\"porgrupo\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "inscripciones":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderInscripcionesDelPeriodo",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "constancias":Object.freeze({js:"/vistas/jefatura/js/constancias/06-render-constancias.js",funcion:"renderConstancias",java:"src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "historicas":Object.freeze({js:"/vistas/jefatura/js/constancias/constancias-historicas.js",funcion:"renderHistoricasPendientes",java:"src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "maestros":Object.freeze({js:"/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js",funcion:"renderMaestros",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "micuenta":Object.freeze({js:"/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js",funcion:"renderAccount",java:"src/main/java/sgae/modulos/recuperacion/RecuperacionController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "diagnostico":Object.freeze({js:"/vistas/jefatura/js/jefe.js",funcion:"renderDiagnostic",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  "exportar":Object.freeze({js:"/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js",funcion:"renderExport",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
});
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
window.SGAEFuentesJefatura=FUENTES_JEFATURA;

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const VIEWS = {
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 listas:{title:'Listas de estudiantes',subtitle:'Consulta de inscripciones y grupo',description:'Listado por estudiante y por grupo con cupos; descarga e impresión.'},
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 porgrupo:{title:'Estudiantes por grupo',subtitle:'Ocupación de grupos',description:'Inscritos y cupos calculados del periodo actual.'}
};
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const  
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
el = id => document.getElementById(id);
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const  
// [BÁSICO] Prepara un valor llamado escapeH; se reutiliza en las instrucciones siguientes.
escapeH = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const state = {meta:[],metaByKey:{},page:'inicio',rows:[],displayRows:[],cols:[],editing:null,formResource:null,formMeta:null,refCache:{},logged:null,filter:'',genreLabels:{},busy:false,diag:null};

// [BÁSICO] Función/método notify: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor llama…
function notify(message,isError=false){let n=el('notice');n.textContent=message;n.className='notice'+(isError?' error':'');n.scrollIntoView({behavior:'smooth',block:'nearest'});}

// [BÁSICO] Función/método clearNotice: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
function clearNotice(){el('notice').className='notice hidden';el('notice').textContent='';}

// [BÁSICO] Función/método api: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
async function api(url, options={}){
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const res=await fetch(url,{credentials:'same-origin',...options,headers:{...(options.body?{'Content-Type':'application/json'}:{}),...(options.headers||{})}});
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const contentType=res.headers.get('content-type')||'';
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let data=contentType.includes('json')?await res.json().catch(()=>({})):null;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!res.ok){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const detalle=data?.restriccion?` (${data.restriccion})`:'';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const err = new Error((data?.mensaje || `HTTP ${res.status}: ${url}`)+detalle);
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  err.status = res.status; err.codigoSQL = data?.codigoSQL;
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  throw err;
 }
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return data;
}

// [BÁSICO] Función/método startup: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function startup(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('btn-exit').onclick=logout;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('close-editor').onclick=closeForm;el('cancel-editor').onclick=closeForm;el('edit-form').onsubmit=saveForm;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 el('edit-overlay').addEventListener('click',e=>{if(e.target===el('edit-overlay'))closeForm();});
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('close-constancias').onclick=cerrarConstancias;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 el('constancias-overlay').addEventListener('click',e=>{if(e.target===el('constancias-overlay'))cerrarConstancias();});
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeForm();cerrarConstancias();}});
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  const sesion=await api('/api/auth/me');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  if(sesion.role!=='departamento'){location.replace('/');return;}
  // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  state.inventarioHabilitado=sesion.inventarioHabilitado===true;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  window.SGAEJefaturaMenu.iniciar(navigate,state.inventarioHabilitado);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
  const pagina=window.SGAEPaginas?.inicio('jefatura',sesion.requiereCambioContrasena?'micuenta':null);if(window.SGAEPaginas&&!pagina)return;
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condició…
  if(sesion.requiereCambioContrasena){const me=await api('/api/jefe/yo');state.logged=me;el('identity').textContent=`${me.usuario} · ${me.rol}`;await navigate('micuenta');return;}
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const [meta,me]=await Promise.all([api('/api/jefe/meta'),api('/api/jefe/yo')]);
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  state.meta=meta;state.metaByKey=Object.fromEntries(meta.map(x=>[x.key,x]));state.logged=me;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  el('identity').textContent=`${me.usuario} · ${me.rol}`;
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
    state.diag=await api('/api/jefe/diagnostico');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const ok=state.diag.compatible;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(!ok)notify('Algunos módulos tienen incidencias. Los demás apartados siguen disponibles.',true);
  }catch(diagError){
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    state.diag=null;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('No se completó la verificación. Puedes consultar los apartados por separado.',true);
  }
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  await navigate(pagina||'inicio');
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  await iniciarSubpaginaJefatura();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const abrir=new URLSearchParams(location.search).get('nuevo');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(abrir==='1'&&['lugares','periodos'].includes(pagina)){await openForm(pagina);}
 }catch(e){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/jefe#startup-1", []);
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  notify(e.message+'. Debes iniciar sesión como jefe.depto.',true);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  el('head-actions').innerHTML=SGAEVistaHTML.render("vistas/jefatura/jefe#startup-2", []);
 }
}

// [BÁSICO] Función/método logout: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
async function logout(){try{await api('/api/auth/logout',{method:'POST'});}finally{location.replace('/');}}

// [BÁSICO] Función/método setHeading: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
function setHeading(title,subtitle,description){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 el('section-title').textContent=title;el('section-subtitle').textContent=subtitle;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 el('section-description').textContent=description;el('head-actions').replaceChildren();
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const fuente=FUENTES_JEFATURA[state.page]||{};
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 for (const id of ['section-title','section-subtitle','section-description','head-actions']){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
   window.SGAECodigo?.marcar(el(id),{archivo:fuente.js||'/vistas/jefatura/js/jefe.js',funcion:fuente.funcion||'setHeading',java:fuente.java||'',css:'/compartido/css/panel.css'});
 }
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(state.page!=='reportes')el('section-title').removeAttribute('data-sgae-editar');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(state.page==='reportes'){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
   el('section-title').setAttribute('data-sgae-editar','JefeDepartamentoCatalogo.java : spec("reportes") / title');
 }
}

// [BÁSICO] Función/método button: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
function button(text,method='primary',fn){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const b=document.createElement('button');b.type='button';b.className=`btn btn-${method}`;
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 b.textContent=text;b.addEventListener('click',fn);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const fuente=FUENTES_JEFATURA[state.page]||{};
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 window.SGAECodigo?.marcar(b,{archivo:fuente.js||'/vistas/jefatura/js/jefe.js',
   // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   funcion:fuente.funcion||'button',css:'/compartido/css/panel.css',editar:'Texto declarado en llamada a button(...) del renderizador de esta pestaña'});
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar…
 el('head-actions').appendChild(b);return b;
}

// [BÁSICO] Función/método findMeta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function findMeta(key){return state.metaByKey[key]||null;}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let sgaeNavPendiente=null, sgaeNavActiva=null;
// [BÁSICO] Función/método navigate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function navigate(key) {
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='reportes')key='reportes-vivo';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(window.SGAEPaginas?.cambio('jefatura',key))return Promise.resolve();
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 sgaeNavPendiente=key;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!sgaeNavActiva){
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  sgaeNavActiva=Promise.resolve().then(async()=>{
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   while(sgaeNavPendiente!==null){const destino=sgaeNavPendiente;sgaeNavPendiente=null;await navigateUna(destino);}
  }).finally(()=>{sgaeNavActiva=null;});
 }
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return sgaeNavActiva;
}
// [BÁSICO] Función/método navigateUna: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function navigateUna(key) {
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='reportes')key='reportes-vivo';
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.grupoEstudiantesToken=(state.grupoEstudiantesToken||0)+1;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(state.page!==key){const area=document.querySelector('#app > .main');if(area)area.scrollTop=0;}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 state.page=key;state.filter='';clearNotice();document.querySelector('.sidebar').classList.remove('show');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const fuente=FUENTES_JEFATURA[key]||{};
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('page-body').setAttribute('data-sgae-pestana',key);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 window.SGAECodigo?.marcar(el('page-body'),{archivo:fuente.js||'/vistas/jefatura/js/jefe.js',funcion:fuente.funcion||'navigate',java:fuente.java||'',css:fuente.css||'/compartido/css/panel.css'});
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 window.SGAEJefaturaMenu.seleccionar(key);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML='<div class="loading">Cargando información…</div>';
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('head-actions').replaceChildren();
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='inicio'){await renderHome();return;}
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='altas-masivas'){await SGAEAltas.importar('page-body',notify,(eyebrow,title,desc)=>setHeading(title,eyebrow,desc));return;}
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='ventana-cuentas'){await SGAEAltas.ventana('page-body',notify,(eyebrow,title,desc)=>setHeading(title,eyebrow,desc));return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='diagnostico'){await renderDiagnostic();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='reportes-vivo'){await renderReports();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='exportar'){await renderExport();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='inventario'||key==='movimientos'){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la f…
   if(!state.inventarioHabilitado){setHeading('Inventario no disponible','Módulo temporalmente deshabilitado','Reservado para una etapa posterior.');el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/jefe#navigateUna-1", []);return;}
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(key==='inventario'){await renderInventario();return;}
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='grupos'){await renderGrupos();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='horarios-lugares'){await renderHorariosYLugares();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='planteles'){await renderLugaresExternos();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='actividades'){await renderActividades();return;}
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condició…
  if(key==='creditos'){setHeading('Continuidad y créditos','Trayectoria académica','Consulta y configura la regla de acreditación.');await SGAECreditosGestion.render(el('page-body'),true,async(path,opts={})=>{const r=await fetch('/api'+path,{credentials:'same-origin',headers:{'Content-Type':'application/json'},...opts});const d=await r.json();if(!r.ok)throw Error(d.mensaje||'Error de consulta');return d;},()=>state.page==='creditos');return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='constancias'){await renderConstancias();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='historicas'){await renderHistoricasPendientes();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='inscripciones'){await renderInscripcionesDelPeriodo();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='maestros'){await renderMaestros();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='micuenta'){await renderAccount();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(key==='porgrupo'){await renderListasView('porgrupo');return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(VIEWS[key]){await renderView(key);return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const m=findMeta(key);if(!m)throw Error('El módulo no está definido en el sistema.');
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  await renderResource(key);
 }catch(e){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(sgaeNavPendiente!==null)return;
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  setHeading('No se pudo cargar','Error al cargar el apartado',window.SGAEJefaturaMenu.etiqueta(key));
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/jefe#navigateUna-2", []);
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  notify(e.message,true);
 }
}
// [BÁSICO] Función/método renderDiagnostic: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderDiagnostic(){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Diagnóstico del sistema','Solo lectura','Comprueba cada tabla y consulta sin modificar los registros. Un módulo con error no bloquea los demás.');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const d=await api('/api/jefe/diagnostico');state.diag=d;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const failures=(d.comprobaciones||[]).filter(x=>x.estado!=='OK');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const checks=(d.comprobaciones||[]).map(x=>`<tr><td>${escapeH(x.modulo)}</td><td>${x.estado==='OK'?'✔ OK':'⚠ '+escapeH(x.estado)}</td><td>${escapeH(x.detalle||'—')}</td></tr>`).join('');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/jefe#renderDiagnostic-1", [`${d.compatible?'Sistema compatible':'Incidencias detectadas'}`, `${escapeH(d.base||'desconocida')}`, `${failures.length}`, `${(d.faltantes||[]).length}`, `${(d.faltantes||[]).length?`<h3>Estructuras faltantes</h3><ul>${d.faltantes.map(x=>`<li><code>${escapeH(x)}</code></li>`).join('')}</ul>`:'<p>No se detectaron estructuras faltantes.</p>'}`, `${checks}`]);
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Volver a comprobar','primary',()=>navigate('diagnostico'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Ir al inicio','line',()=>navigate('inicio'));
}

// [BÁSICO] Función/método metrics: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function metrics(items){return '<div class="cards">'+items.map(([label,value])=>`<div class="metric"><span>${escapeH(label)}</span><strong>${escapeH(value)}</strong></div>`).join('')+'</div>';}
// [BÁSICO] Función/método iniciarSubpaginaJefatura: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function iniciarSubpaginaJefatura(){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const nav=window.SGAEPaginas,p=nav?.sub('jefatura');if(!p||p.kind==='filtro')return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const q=nav.parametros(),id=nav.id();
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(['inventario','movimientos'].includes(p.parent)&&!state.inventarioHabilitado)return;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(p.action==='form'){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const preset={};if(p.id==='cupos')preset.soloCupos=true;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(q.has('id_grupo')&&Number(q.get('id_grupo'))>0)preset.id_grupo=Number(q.get('id_grupo'));
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const k of ['id_grupo','ambito_espacio','tipo_plantel','nombre_lugar','entidad_federativa','municipio','localidad','institucion','id_plantel_destino','nombre_plantel','id_estudiante','id_actividad'])if(q.has(k))preset[k]=q.get(k);
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!p.id.endsWith('registrar')&&!id){notify('Selecciona un registro válido desde el listado.',true);return;}
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  await openForm(p.id.startsWith('lugar-')?'lugares':p.parent,p.id.endsWith('registrar')?null:id,preset);
 }else if(p.action==='estudiantes'&&id){const g=state.rows.find(x=>Number(x.id)===id);if(g)await renderGroupStudents(id,g.nombre_grupo,p.id==='historial');else notify('Grupo no encontrado.',true);}
 else if(p.action==='inscripciones')await renderInscripcionesDelPeriodo();
 else if(p.action==='programacion'&&id){const b=[...document.querySelectorAll('[data-programa-grupo]')].find(b=>Number(b.dataset.programaGrupo)===id);if(b)b.click();else notify('Selecciona un grupo del periodo mostrado.',true);}
 else if(p.action==='consulta-constancias')await abrirConstanciasGlobal();
 else if(p.action==='constancias-grupo'&&id){const g=await api('/api/jefe/datos/grupos/'+id);if(g)await window.verConstanciasDeGrupo(id,g.nombre_grupo,g.id_actividad);}
 else if(p.action==='reporte')abrirConfiguracionReporte();
 else if(p.action==='prestar')await openPrestamoForm(state.rows);
 else if(p.action==='devolver'&&id)abrirDevolucion(id);
 else if(p.action==='solicitud'&&id)abrirSolicitud(id,p.id==='autorizar-solicitud'?'autorizar':'rechazar');
 else if(p.action==='solicitud-devolucion'&&id)abrirSolicitudDevolucion(id,p.id==='confirmar-devolucion'?'confirmar':'rechazar');
 else if(p.action==='asignar-grupo'&&id){const b=[...document.querySelectorAll('[data-asignar-grupo]')].find(b=>Number(b.dataset.asignarGrupo)===id);if(b)b.click();else notify('Docente no disponible para asignación.',true);}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(p.kind==='editor'&&!el('edit-overlay').classList.contains('hidden'))nav.editor('jefatura');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(['consulta-constancias','constancias-grupo'].includes(p.action)&&!el('constancias-overlay').classList.contains('hidden')){const body=el('page-body'),overlay=el('constancias-overlay');body.hidden=true;body.after(overlay);overlay.classList.add('sgae-editor-pagina');}
}
