/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de jefatura: jefe. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/jefatura/pestanas/plantillas/jefe.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   el, escapeH, notify, clearNotice, api, startup
 *   logout, setHeading, button, findMeta, navigate, navigateUna
 *   renderDiagnostic, metrics, iniciarSubpaginaJefatura
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   #app > .main, .sidebar, [data-programa-grupo], [data-asignar-grupo]
 */




'use strict';
/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/jefatura/js/jefe.js
 * Vista(s): jefatura
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AltaMasivaController.java, ConstanciaHistoricaController.java, InventarioPrestamosController.java, JefeDepartamentoController.java, NoControlController.java, OfertaGestionController.java (y catálogo backend)
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE jefe.js
 * Archivo: src/main/resources/static/vistas/jefatura/js/jefe.js
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/jefatura/css/vistas.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */
/*
 * SGAE V20.17 | Archivo: jefe.js
 * Ruta física: src/main/resources/static/vistas/jefatura/js/jefe.js
 * Vistas consumidoras: jefatura.
 * Entrada HTML: vistas/<rol>/index.html; API Java: src/main/java/sgae/modulos/*.
 * Trazabilidad de controllers, pestañas y CSS: comentarios junto al código relacionado y comentarios junto al código relacionado
 * No sustituir autorizaciones de servidor por controles de interfaz.
 */
/**
 * SGAE - jefe.js | Vista jefatura.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE | jefe.js
 * Vista(s): jefe.html
 * Relacionado con: JefeDepartamentoController / JefeDepartamentoService / JefeDepartamentoRepository
 * Recorrido y líneas de inicio-fin: comentarios junto al código relacionado
 */
/* Jefe de Departamento · Portal del Departamento de Actividades Extraescolares */
'use strict';
/* SGAE V20.19 | LOCALIZADOR REAL DEL CÓDIGO DE JEFATURA
 * IMPORTANTE: los elementos visibles no están necesariamente escritos en index.html.
 * Al pulsar una opción del menú, navigate(id) invoca el renderizador señalado aquí.
 * Menú/etiquetas: /vistas/jefatura/js/navegacion/menu.js (GRUPOS).
 * Tabla genérica: /vistas/jefatura/js/catalogos-comunes/07-cerrar-constancias.js (tableHTML).
 * Columnas visibles y exclusiones: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js
 *                             (HIDDEN_COLUMNS, ETIQUETAS, columns).
 * Nombres de campos, formularios y títulos recibidos de /api/jefe/meta:
 *       src/main/java/sgae/modulos/jefatura/JefeDepartamentoCatalogo.java (spec(...)).
 * Servidor: JefeDepartamentoController -> JefeDepartamentoService -> Repository -> base configurada (SGCC_BD por defecto).
 * CSS general: /compartido/css/panel.css; CSS específico: /vistas/jefatura/css/vistas.css.
 * DevTools/Inspeccionar: busca atributos data-sgae-archivo, data-sgae-funcion y
 * data-sgae-campo del elemento: son pistas de archivo, NO son reglas de permisos.
 * Cambios seguros: cambiar etiqueta NO exige cambiar id; cambiar id o columna sí exige
 * coordinar menú, router, metadatos Java, SQL y pruebas. No editar #page-body estático:
 * se reemplaza cada vez que navegas.
 */
const FUENTES_JEFATURA=Object.freeze({
  // Menú «inicio»: vista generada por renderHome; no buscar su tabla en index.html.
  "inicio":Object.freeze({js:"/vistas/jefatura/js/inicio-y-navegacion/02-render-home.js",funcion:"renderHome",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «reportes-vivo»: vista generada por renderReports; no buscar su tabla en index.html.
  "reportes-vivo":Object.freeze({js:"/vistas/jefatura/js/reportes/reportes-personalizados.js",funcion:"renderReports",java:"src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «reportes»: vista generada por renderResource("reportes"); no buscar su tabla en index.html.
  "reportes":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"reportes\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «actividades»: vista generada por renderActividades; no buscar su tabla en index.html.
  "actividades":Object.freeze({js:"/vistas/jefatura/js/actividades/actividades-lista.js",funcion:"renderActividades",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/actividades.css"}),
  // Menú «grupos»: vista generada por renderGrupos; no buscar su tabla en index.html.
  "grupos":Object.freeze({js:"/vistas/jefatura/js/grupos/grupos-lista.js",funcion:"renderGrupos",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/grupos.css"}),
  // Menú «periodos»: vista generada por renderResource("periodos"); no buscar su tabla en index.html.
  "periodos":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"periodos\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «horarios-lugares»: vista generada por renderHorariosYLugares; no buscar su tabla en index.html.
  "horarios-lugares":Object.freeze({js:"/vistas/jefatura/js/horarios-lugares/09-render-horarios-ylugares.js",funcion:"renderHorariosYLugares",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «turnos»: vista generada por renderResource("turnos"); no buscar su tabla en index.html.
  "turnos":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"turnos\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «categorias»: vista generada por renderResource("categorias"); no buscar su tabla en index.html.
  "categorias":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"categorias\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «lugares»: vista generada por renderResource("lugares"); no buscar su tabla en index.html.
  "lugares":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"lugares\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // SGAE V20.26: Lugares externos se genera con directorio TecNM y CRUD común.
  "planteles":Object.freeze({js:"/vistas/jefatura/js/lugares/lugares-externos.js",funcion:"renderLugaresExternos",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «eventos»: vista generada por renderResource("eventos"); no buscar su tabla en index.html.
  "eventos":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"eventos\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «inventario»: vista generada por renderInventario; no buscar su tabla en index.html.
  "inventario":Object.freeze({js:"/vistas/jefatura/js/inventario/03-render-inventario.js",funcion:"renderInventario",java:"src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «alumnos»: vista generada por renderResource("alumnos"); no buscar su tabla en index.html.
  "alumnos":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderResource(\"alumnos\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «altas-masivas»: vista generada por SGAEAltas.importar; no buscar su tabla en index.html.
  "altas-masivas":Object.freeze({js:"/compartido/js/altas-cuentas.js",funcion:"SGAEAltas.importar",java:"src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «ventana-cuentas»: vista generada por SGAEAltas.ventana; no buscar su tabla en index.html.
  "ventana-cuentas":Object.freeze({js:"/compartido/js/altas-cuentas.js",funcion:"SGAEAltas.ventana",java:"src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «listas»: vista generada por renderView("listas"); no buscar su tabla en index.html.
  "listas":Object.freeze({js:"/vistas/jefatura/js/inicio-y-navegacion/02-render-home.js",funcion:"renderView(\"listas\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «porgrupo»: vista generada por renderView("porgrupo"); no buscar su tabla en index.html.
  "porgrupo":Object.freeze({js:"/vistas/jefatura/js/inicio-y-navegacion/02-render-home.js",funcion:"renderView(\"porgrupo\")",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «inscripciones»: vista generada por renderInscripcionesDelPeriodo; no buscar su tabla en index.html.
  "inscripciones":Object.freeze({js:"/vistas/jefatura/js/catalogos-comunes/05-render-resource.js",funcion:"renderInscripcionesDelPeriodo",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «constancias»: vista generada por renderConstancias; no buscar su tabla en index.html.
  "constancias":Object.freeze({js:"/vistas/jefatura/js/constancias/06-render-constancias.js",funcion:"renderConstancias",java:"src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «historicas»: vista generada por renderHistoricasPendientes; no buscar su tabla en index.html.
  "historicas":Object.freeze({js:"/vistas/jefatura/js/constancias/constancias-historicas.js",funcion:"renderHistoricasPendientes",java:"src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «maestros»: vista generada por renderMaestros; no buscar su tabla en index.html.
  "maestros":Object.freeze({js:"/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js",funcion:"renderMaestros",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «micuenta»: vista generada por renderAccount; no buscar su tabla en index.html.
  "micuenta":Object.freeze({js:"/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js",funcion:"renderAccount",java:"src/main/java/sgae/modulos/recuperacion/RecuperacionController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «diagnostico»: vista generada por renderDiagnostic; no buscar su tabla en index.html.
  "diagnostico":Object.freeze({js:"/vistas/jefatura/js/jefe.js",funcion:"renderDiagnostic",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
  // Menú «exportar»: vista generada por renderExport; no buscar su tabla en index.html.
  "exportar":Object.freeze({js:"/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js",funcion:"renderExport",java:"src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java",css:"/vistas/jefatura/css/vistas.css"}),
});
window.SGAEFuentesJefatura=FUENTES_JEFATURA;

const VIEWS = {
 listas:{title:'Listas de estudiantes',subtitle:'Consulta de inscripciones y grupo',description:'Listado por estudiante y por grupo con cupos; descarga e impresión.'},
 porgrupo:{title:'Estudiantes por grupo',subtitle:'Ocupación de grupos',description:'Inscritos y cupos calculados del periodo actual.'}
};
const  
el = id => document.getElementById(id);
// GUÍA: Escapa caracteres especiales para que el texto se represente sin confundirse con marcado.
// Entradas: value.
const  
escapeH = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const state = {meta:[],metaByKey:{},page:'inicio',rows:[],displayRows:[],cols:[],editing:null,formResource:null,formMeta:null,refCache:{},logged:null,filter:'',genreLabels:{},busy:false,diag:null};

// GUÍA: Presenta un mensaje al usuario; no confirma por sí mismo que una operación haya sido guardada.
// Entradas: message, isError=false.
function notify(message,isError=false){let n=el('notice');n.textContent=message;n.className='notice'+(isError?' error':'');n.scrollIntoView({behavior:'smooth',block:'nearest'});}

// GUÍA: Auxiliar de limpiar aviso: revisar la transformación de entradas y el resultado utilizado por el módulo.
function clearNotice(){el('notice').className='notice hidden';el('notice').textContent='';}

// GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: url, options={}.
async function api(url, options={}){
 const res=await fetch(url,{credentials:'same-origin',...options,headers:{...(options.body?{'Content-Type':'application/json'}:{}),...(options.headers||{})}});
 const contentType=res.headers.get('content-type')||'';
 let data=contentType.includes('json')?await res.json().catch(()=>({})):null;
 if(!res.ok){
  const detalle=data?.restriccion?` (${data.restriccion})`:'';
  const err = new Error((data?.mensaje || `HTTP ${res.status}: ${url}`)+detalle);
  err.status = res.status; err.codigoSQL = data?.codigoSQL;
  throw err;
 }
 return data;
}

// GUÍA: Prepara el módulo al comenzar: revisar el orden de carga y las dependencias que se inicializan aquí.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function startup(){
 // El menú vive en js/navegacion/menu.js y usa /compartido/js/navegacion.js.
 el('btn-exit').onclick=logout;
 el('close-editor').onclick=closeForm;el('cancel-editor').onclick=closeForm;el('edit-form').onsubmit=saveForm;
 el('edit-overlay').addEventListener('click',e=>{if(e.target===el('edit-overlay'))closeForm();});
 el('close-constancias').onclick=cerrarConstancias;
 el('constancias-overlay').addEventListener('click',e=>{if(e.target===el('constancias-overlay'))cerrarConstancias();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeForm();cerrarConstancias();}});
 try{
  const sesion=await api('/api/auth/me');
  if(sesion.role!=='departamento'){location.replace('/');return;}
  state.inventarioHabilitado=sesion.inventarioHabilitado===true;
  // UI13.21 | Montar una sola vez, después de consultar la configuración del servidor.
  window.SGAEJefaturaMenu.iniciar(navigate,state.inventarioHabilitado);
  const pagina=window.SGAEPaginas?.inicio('jefatura',sesion.requiereCambioContrasena?'micuenta':null);if(window.SGAEPaginas&&!pagina)return;
  if(sesion.requiereCambioContrasena){const me=await api('/api/jefe/yo');state.logged=me;el('identity').textContent=`${me.usuario} · ${me.rol}`;await navigate('micuenta');return;}
  const [meta,me]=await Promise.all([api('/api/jefe/meta'),api('/api/jefe/yo')]);
  state.meta=meta;state.metaByKey=Object.fromEntries(meta.map(x=>[x.key,x]));state.logged=me;
  el('identity').textContent=`${me.usuario} · ${me.rol}`;
  try{
    state.diag=await api('/api/jefe/diagnostico');
    const ok=state.diag.compatible;
    if(!ok)notify('Algunos módulos tienen incidencias. Los demás apartados siguen disponibles.',true);
  }catch(diagError){
    state.diag=null;
    notify('No se completó la verificación. Puedes consultar los apartados por separado.',true);
  }
  await navigate(pagina||'inicio');
  // Acciones de enlace autorizadas, únicamente al entrar al documento correspondiente.
  await iniciarSubpaginaJefatura();
  const abrir=new URLSearchParams(location.search).get('nuevo');
  if(abrir==='1'&&['lugares','periodos'].includes(pagina)){await openForm(pagina);}
 }catch(e){
  el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/jefe#startup-1", []);
  notify(e.message+'. Debes iniciar sesión como jefe.depto.',true);
  el('head-actions').innerHTML=SGAEVistaHTML.render("vistas/jefatura/jefe#startup-2", []);
 }
}

// GUÍA: Auxiliar de logout: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Puede cambiar la dirección del navegador.
async function logout(){try{await api('/api/auth/logout',{method:'POST'});}finally{location.replace('/');}}
/* LOCALIZACIÓN: texto de #section-title puede venir de m.title (backend /api/jefe/meta).
 * Si dice «Reportes archivados», editar spec("reportes") en JefeDepartamentoCatalogo.java;
 * para el nombre del menú «Archivo de reportes», editar GRUPOS en js/navegacion/menu.js.
 * Este método actualiza el DOM: no busques el título dentro del HTML estático.
 */

// GUÍA: Auxiliar de establecer heading: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: title, subtitle, description.
function setHeading(title,subtitle,description){
 el('section-title').textContent=title;el('section-subtitle').textContent=subtitle;
 el('section-description').textContent=description;el('head-actions').replaceChildren();
 const fuente=FUENTES_JEFATURA[state.page]||{};
 for (const id of ['section-title','section-subtitle','section-description','head-actions']){
   window.SGAECodigo?.marcar(el(id),{archivo:fuente.js||'/vistas/jefatura/js/jefe.js',funcion:fuente.funcion||'setHeading',java:fuente.java||'',css:'/compartido/css/panel.css'});
 }
 if(state.page!=='reportes')el('section-title').removeAttribute('data-sgae-editar');
 if(state.page==='reportes'){
   /* Título «Reportes archivados» definido en el catálogo Java; no en HTML. */
   el('section-title').setAttribute('data-sgae-editar','JefeDepartamentoCatalogo.java : spec("reportes") / title');
 }
}
/* SGAE V20.19 | LOS BOTONES EN LA BARRA SUPERIOR SON DINÁMICOS.
 * «+ Nuevo registro» / «Exportar CSV» / «Actualizar» se deciden al llamar
 * button('Texto', ...) desde /vistas/jefatura/js/catalogos-comunes/05-render-resource.js
 * (renderResource) o desde el renderizador indicado en FUENTES_JEFATURA.
 * Estilos: /compartido/css/panel.css (.btn / .btn-primary / .btn-line).
 */

// GUÍA: Auxiliar de button: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Conecta eventos del navegador con acciones.
// Entradas: text, method='primary', fn.
function button(text,method='primary',fn){
 const b=document.createElement('button');b.type='button';b.className=`btn btn-${method}`;
 b.textContent=text;b.addEventListener('click',fn);
 const fuente=FUENTES_JEFATURA[state.page]||{};
 window.SGAECodigo?.marcar(b,{archivo:fuente.js||'/vistas/jefatura/js/jefe.js',
   funcion:fuente.funcion||'button',css:'/compartido/css/panel.css',editar:'Texto declarado en llamada a button(...) del renderizador de esta pestaña'});
 el('head-actions').appendChild(b);return b;
}

// GUÍA: Consulta o preparación de buscar meta. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: key.
function findMeta(key){return state.metaByKey[key]||null;}

// V20.30: un único render de navegación a la vez; la última petición sustituye las intermedias.
let sgaeNavPendiente=null, sgaeNavActiva=null;
// GUÍA: Control de acceso a la interfaz o flujo: navigate. Conservar el contexto y los identificadores utilizados.
// Entradas: key.
function navigate(key) {
 if(key==='reportes')key='reportes-vivo';
 if(window.SGAEPaginas?.cambio('jefatura',key))return Promise.resolve();
 sgaeNavPendiente=key;
 if(!sgaeNavActiva){
  sgaeNavActiva=Promise.resolve().then(async()=>{
   while(sgaeNavPendiente!==null){const destino=sgaeNavPendiente;sgaeNavPendiente=null;await navigateUna(destino);}
  }).finally(()=>{sgaeNavActiva=null;});
 }
 return sgaeNavActiva;
}
/* UI13.20 | CAMBIO DE PESTAÑA. state.page es la clave del menú; el contenido central #page-body se limpia y se vuelve a dibujar. Los if de abajo indican el renderizador de cada apartado; las opciones de catálogo terminan en renderResource(key). Cambiar sólo los textos de pantalla en el renderizador correspondiente. */
// GUÍA: Control de acceso a la interfaz o flujo: navigate una. Conservar el contexto y los identificadores utilizados.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: key.
async function navigateUna(key) {
 // V20.28.9: un enlace antiguo al archivo de reportes abre el reporte del periodo.
 if(key==='reportes')key='reportes-vivo';
 state.grupoEstudiantesToken=(state.grupoEstudiantesToken||0)+1;
 // UI13.23: al cambiar de pestaña se vuelve al inicio del área central;
 // al actualizar la misma pestaña no se fuerza el salto (p. ej. tras guardar).
 if(state.page!==key){const area=document.querySelector('#app > .main');if(area)area.scrollTop=0;}
 state.page=key;state.filter='';clearNotice();document.querySelector('.sidebar').classList.remove('show');
 /* Al navegar: informar al inspector qué JS genera la pestaña, y dónde está la API.
  * La marca en #page-body es actualizada también por el observador compartido después
  * de que innerHTML se reemplace por cada renderizador. */
 const fuente=FUENTES_JEFATURA[key]||{};
 el('page-body').setAttribute('data-sgae-pestana',key);
 window.SGAECodigo?.marcar(el('page-body'),{archivo:fuente.js||'/vistas/jefatura/js/jefe.js',funcion:fuente.funcion||'navigate',java:fuente.java||'',css:fuente.css||'/compartido/css/panel.css'});
 window.SGAEJefaturaMenu.seleccionar(key);
 el('page-body').innerHTML='<div class="loading">Cargando información…</div>';
 el('head-actions').replaceChildren();
 try{
  if(key==='inicio'){await renderHome();return;}
  if(key==='altas-masivas'){await SGAEAltas.importar('page-body',notify,(eyebrow,title,desc)=>setHeading(title,eyebrow,desc));return;}
  if(key==='ventana-cuentas'){await SGAEAltas.ventana('page-body',notify,(eyebrow,title,desc)=>setHeading(title,eyebrow,desc));return;}
  if(key==='diagnostico'){await renderDiagnostic();return;}
  if(key==='reportes-vivo'){await renderReports();return;}
  if(key==='exportar'){await renderExport();return;}
  if(key==='inventario'||key==='movimientos'){
   if(!state.inventarioHabilitado){setHeading('Inventario no disponible','Módulo temporalmente deshabilitado','Reservado para una etapa posterior.');el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/jefe#navigateUna-1", []);return;}
   if(key==='inventario'){await renderInventario();return;}
  }
  if(key==='grupos'){await renderGrupos();return;}
  if(key==='horarios-lugares'){await renderHorariosYLugares();return;}
  if(key==='planteles'){await renderLugaresExternos();return;}
  if(key==='actividades'){await renderActividades();return;}
  if(key==='creditos'){setHeading('Continuidad y créditos','Trayectoria académica','Consulta y configura la regla de acreditación.');await SGAECreditosGestion.render(el('page-body'),true,async(path,opts={})=>{const r=await fetch('/api'+path,{credentials:'same-origin',headers:{'Content-Type':'application/json'},...opts});const d=await r.json();if(!r.ok)throw Error(d.mensaje||'Error de consulta');return d;},()=>state.page==='creditos');return;}
  if(key==='constancias'){await renderConstancias();return;}
  if(key==='historicas'){await renderHistoricasPendientes();return;}
  if(key==='inscripciones'){await renderInscripcionesDelPeriodo();return;}
  if(key==='maestros'){await renderMaestros();return;}
  if(key==='micuenta'){await renderAccount();return;}
  if(key==='porgrupo'){await renderListasView('porgrupo');return;}
  if(VIEWS[key]){await renderView(key);return;}
  const m=findMeta(key);if(!m)throw Error('El módulo no está definido en el sistema.');
  await renderResource(key);
 }catch(e){
  if(sgaeNavPendiente!==null)return;
  setHeading('No se pudo cargar','Error al cargar el apartado',window.SGAEJefaturaMenu.etiqueta(key));
  el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/jefe#navigateUna-2", []);
  notify(e.message,true);
 }
}
/* SGAE V20.22 | LOCALIZADOR DE FUNCIÓN renderDiagnostic()
 * EDITAR AQUÍ: vistas/jefatura/js/jefe.js :: renderDiagnostic.
 * DETALLES del cuerpo: genera HTML/controles visibles (NO buscar su contenido en index.html); API observada en este bloque: /api/jefe/diagnostico; IDs/selectores consultados: page-body.
 * SI LA CAMBIAS: mantener nombres de IDs, firmas y controles; comprobar vista consumidora.
 */
// GUÍA: Prepara la presentación de diagnostic. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderDiagnostic(){
 setHeading('Diagnóstico del sistema','Solo lectura','Comprueba cada tabla y consulta sin modificar los registros. Un módulo con error no bloquea los demás.');
 const d=await api('/api/jefe/diagnostico');state.diag=d;
 const failures=(d.comprobaciones||[]).filter(x=>x.estado!=='OK');
 const checks=(d.comprobaciones||[]).map(x=>SGAEVistaHTML.render("vistas/jefatura/jefe#html-local-1", [`${escapeH(x.modulo)}`, `${x.estado==='OK'?'✔ OK':'⚠ '+escapeH(x.estado)}`, `${escapeH(x.detalle||'—')}`])).join('');
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/jefe#renderDiagnostic-1", [`${d.compatible?'Sistema compatible':'Incidencias detectadas'}`, `${escapeH(d.base||'desconocida')}`, `${failures.length}`, `${(d.faltantes||[]).length}`, `${(d.faltantes||[]).length?SGAEVistaHTML.render("vistas/jefatura/jefe#html-local-2", [`${d.faltantes.map(x=>SGAEVistaHTML.render("vistas/jefatura/jefe#html-local-3", [`${escapeH(x)}`])).join('')}`]):'<p>No se detectaron estructuras faltantes.</p>'}`, `${checks}`]);
 button('Volver a comprobar','primary',()=>navigate('diagnostico'));
 button('Ir al inicio','line',()=>navigate('inicio'));
}

// GUÍA: Auxiliar de metrics: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: items.
function metrics(items){return '<div class="cards">'+items.map(([label,value])=>SGAEVistaHTML.render("vistas/jefatura/jefe#html-local-4", [`${escapeH(label)}`, `${escapeH(value)}`])).join('')+'</div>';}
/* UI13.37: ejecutar la pantalla solicitada solo después de autenticar y cargar el módulo. */
// GUÍA: Auxiliar de iniciar subpagina jefatura: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/datos/grupos.
async function iniciarSubpaginaJefatura(){
 const nav=window.SGAEPaginas,p=nav?.sub('jefatura');if(!p||p.kind==='filtro')return;
 const q=nav.parametros(),id=nav.id();
 if(['inventario','movimientos'].includes(p.parent)&&!state.inventarioHabilitado)return;
 if(p.action==='form'){
  const preset={};if(p.id==='cupos')preset.soloCupos=true;
  if(q.has('id_grupo')&&Number(q.get('id_grupo'))>0)preset.id_grupo=Number(q.get('id_grupo'));
  for(const k of ['id_grupo','ambito_espacio','tipo_plantel','nombre_lugar','entidad_federativa','municipio','localidad','institucion','id_plantel_destino','nombre_plantel','id_estudiante','id_actividad'])if(q.has(k))preset[k]=q.get(k);
  if(!p.id.endsWith('registrar')&&!id){notify('Selecciona un registro válido desde el listado.',true);return;}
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
 if(p.kind==='editor'&&!el('edit-overlay').classList.contains('hidden'))nav.editor('jefatura');
 if(['consulta-constancias','constancias-grupo'].includes(p.action)&&!el('constancias-overlay').classList.contains('hidden')){const body=el('page-body'),overlay=el('constancias-overlay');body.hidden=true;body.after(overlay);overlay.classList.add('sgae-editor-pagina');}
}
