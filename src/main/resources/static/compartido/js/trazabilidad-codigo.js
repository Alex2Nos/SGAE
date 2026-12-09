/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Componentes compartidos: trazabilidad codigo. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/compartido/js/trazabilidad-codigo.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: marcar, contexto, anotar, donde, menu, buscarTexto, programar, iniciar.
 */



/* SGCC V20.19 | TRAZABILIDAD DE ELEMENTOS PARA INSPECCIONAR EN EL NAVEGADOR
 * Archivo real: src/main/resources/static/compartido/js/trazabilidad-codigo.js
 * Uso: pulsa F12 > Inspeccionar; selecciona un título, botón, columna o menú.
 * Verás atributos data-sgcc-archivo, data-sgcc-funcion, data-sgcc-campo,
 * data-sgcc-api o data-sgcc-configuracion. Copia esas rutas dentro de la carpeta sgcc.
 * ¿Por qué existe? El HTML de #page-body es generado por renderizadores JavaScript.
 * Ni los títulos de recursos ni las columnas de una tabla tienen que existir en index.html.
 * NO CAMBIAR: IDs, clases y data-view/data-act son CONTRATOS de la UI.
 * Los datos data-sgcc-* son descriptivos; nunca usarlos para autorizar acciones.
 * Desactivar diagnóstico visual: no es necesario; esta rutina NO crea componentes.
 * Actualiza FUENTES_JEFATURA en jefe.js si agregas una nueva pestaña.
 */
(function (root) {
 'use strict';
 const M={
  administracion:{principal:'/vistas/administracion/js/admin.js',controller:'src/main/java/sgcc/modulos/administracion/AdministracionController.java',css:'/vistas/administracion/css/estilos-locales.css'},
  secretaria:{principal:'/vistas/secretaria/js/secretaria.js',controller:'src/main/java/sgcc/modulos/secretaria/SecretariaController.java',css:'/vistas/secretaria/css/secretaria.css'},
  docente:{principal:'/vistas/docente/js/maestro.js',controller:'src/main/java/sgcc/modulos/maestros/MaestroController.java',css:'/vistas/docente/css/portal.css'},
  alumno:{principal:'/vistas/alumno/js/alumno.js',controller:'src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java',css:'/vistas/alumno/css/portal.css'},
  jefatura:{principal:'/vistas/jefatura/js/jefe.js',controller:'src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java',css:'/vistas/jefatura/css/vistas.css'},
  acceso:{principal:'/vistas/acceso/js/app.js',controller:'src/main/java/sgcc/modulos/autenticacion/AuthController.java',css:'/vistas/acceso/css/style.css'},
  recuperacion:{principal:'/vistas/recuperacion/js/inicializacion.js',controller:'src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java',css:'/vistas/recuperacion/css/estilos-locales.css'},
  'verificacion-correo':{principal:'/vistas/verificacion-correo/js/inicializacion.js',controller:'src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java',css:'/vistas/verificacion-correo/css/estilos-locales.css'}
 };
 const rutaScripts=Array.from(document.scripts,sc=>sc.getAttribute('src')||'');
 const rol=document.body?.dataset.sgccVista || Object.keys(M).find(r=>rutaScripts.some(s=>s.includes('/vistas/'+r+'/')))||'acceso';
 const cssGeneral='/compartido/css/panel.css';
 // Mapa granular de pestañas que NO usan el catálogo Java de Jefatura.
 // Si se mueve un archivo, modificar estos literales en el mismo cambio.
 const TABS={
  administracion:{
   usuarios:['/vistas/administracion/js/secciones/02-render-users.js','renderUsers'],
   activacion:['/compartido/js/altas-cuentas.js','SGCCAltas.ventana'],
   permisos:['/vistas/administracion/js/secciones/04-open-relevo-form.js','renderPermissions'],
   bitacora:['/vistas/administracion/js/secciones/05-render-log.js','renderLog'],
   estado:['/vistas/administracion/js/secciones/05-render-log.js','renderStatus'],
   respaldos:['/vistas/administracion/js/secciones/05-render-log.js','renderBackups'],
   cuenta:['/vistas/administracion/js/secciones/06-render-account.js','renderAccount']
  },
  secretaria:{constancias:['/vistas/secretaria/js/secciones/02-sec-render-constancias.js','secRenderConstancias'],
   validaciones:['/vistas/secretaria/js/secretaria.js','secChange'],listas:['/vistas/secretaria/js/secretaria.js','secChange'],
   padron:['/vistas/secretaria/js/secretaria.js','secChange'], 'sin-inscripcion':['/vistas/secretaria/js/secretaria.js','secChange'],
   actividades:['/vistas/secretaria/js/secretaria.js','secChange'],exportar:['/vistas/secretaria/js/secretaria.js','secChange'],
   cuenta:['/compartido/js/mi-cuenta.js','SGCCMiCuenta.render']},
  docente:{alumnos:['/vistas/docente/js/maestro.js','pintar'],rubrica:['/vistas/docente/js/pestanas/rubrica.js','renderRubrica'],
   evaluables:['/vistas/docente/js/pestanas/evaluables.js','renderEvaluables'],calificaciones:['/vistas/docente/js/pestanas/calificaciones.js','renderCalificaciones'],
   eventos:['/vistas/docente/js/pestanas/eventos.js','renderEventos'],inventario:['/vistas/docente/js/pestanas/inventario.js','renderInventario'],
   cuenta:['/compartido/js/mi-cuenta.js','SGCCMiCuenta.render']},
  alumno:{oferta:['/vistas/alumno/js/secciones/02-render-oferta.js','renderOferta'],inscripciones:['/vistas/alumno/js/secciones/02-render-oferta.js','renderInscripciones'],
   historial:['/vistas/alumno/js/expediente.js','renderHistorial'],constancias:['/vistas/alumno/js/expediente.js','renderConstancias'],
   eventos:['/vistas/alumno/js/expediente.js','renderEventos'],avisos:['/vistas/alumno/js/secciones/03-show-notice.js','renderAvisos'],
   cuenta:['/compartido/js/mi-cuenta.js','SGCCMiCuenta.render']}
 };
 // GUÍA: Auxiliar de marcar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: el, info.
 function marcar(el, info){
  if(!el||!info)return;
  const attrs={archivo:'data-sgcc-archivo',funcion:'data-sgcc-funcion',java:'data-sgcc-java',css:'data-sgcc-css',
    campo:'data-sgcc-campo',api:'data-sgcc-api',configuracion:'data-sgcc-configuracion',editar:'data-sgcc-editar'};
  for(const [key, attr] of Object.entries(attrs)){
   const v=info[key];if(v!==undefined&&v!==null&&v!==''&&el.getAttribute(attr)!==String(v))el.setAttribute(attr,String(v));
  }
 }
 // GUÍA: Auxiliar de contexto: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: .nav-link.selected, .nav-link.active, [aria-current=, page-body.
 function contexto(){
  const seleccionado=document.querySelector('.nav-link.selected, .nav-link.active, [aria-current="page"]');
  const attr=seleccionado?.getAttribute('data-view')||seleccionado?.getAttribute('data-tab')||seleccionado?.getAttribute('data-section')||seleccionado?.getAttribute('data-page')||'';
  const actual=rol==='jefatura' ? (document.getElementById('page-body')?.getAttribute('data-sgcc-pestana')||attr) : attr;
  const jefe=rol==='jefatura' ? root.SGCCFuentesJefatura?.[actual]:null;
  const otro=(TABS[rol]||{})[actual];
  return {actual,archivo:jefe?.js||otro?.[0]||M[rol].principal,funcion:jefe?.funcion||otro?.[1]||'render / navegar',java:jefe?.java||M[rol].controller,css:jefe?.css||M[rol].css};
 }
 // GUÍA: Auxiliar de anotar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: #app, #page-body, #main-content, main, .sidebar, #toggle-menu, .sidebar,#toggle-menu, .nav-group,.nav-link.
 function anotar(){
  const ref=M[rol];if(!ref)return;
  const contextoActual=contexto();
  for(const n of document.querySelectorAll('#app, #page-body, #main-content, main, .sidebar, #toggle-menu')){
   const esMenu=n.matches('.sidebar,#toggle-menu');
   marcar(n,{archivo:esMenu?'/compartido/js/navegacion.js':contextoActual.archivo,
      funcion:esMenu?'montar, cerrar, toggle':contextoActual.funcion,css:esMenu?cssGeneral:contextoActual.css,java:contextoActual.java});
  }
  for(const n of document.querySelectorAll('.nav-group,.nav-link')){
   if(!n.hasAttribute('data-sgcc-archivo'))marcar(n,{archivo:'/vistas/'+rol+'/js/navegacion/menu.js',funcion:'GRUPOS / SGCCNavegacion.montar',css:cssGeneral});
  }
  for(const n of document.querySelectorAll('.page-head h1, #section-title, #section-subtitle, #section-description, #page-body h2, #page-body h3, #page-body .panel')){
   if(n.hasAttribute('data-sgcc-archivo') && n.getAttribute('data-sgcc-traza')!=='automatica')continue; // Mantener marcas explícitas del renderizador.
   n.setAttribute('data-sgcc-traza','automatica');
   marcar(n,{archivo:contextoActual.archivo,funcion:contextoActual.funcion,java:contextoActual.java,css:contextoActual.css});
  }
  for(const n of document.querySelectorAll('#page-body table, #page-body th, #page-body td, #page-body label, #page-body button, #page-body select, #page-body input, #edit-fields label, #edit-fields input, #edit-fields select')){
   if(n.hasAttribute('data-sgcc-archivo') && n.getAttribute('data-sgcc-traza')!=='automatica')continue;
   n.setAttribute('data-sgcc-traza','automatica');
   marcar(n,{archivo:contextoActual.archivo,funcion:contextoActual.funcion,java:contextoActual.java,css:contextoActual.css});
  }
 }
 /* SGCC V20.22 | Herramienta de localización DURANTE LA EVALUACIÓN.
  * En Chrome/Edge: F12 > Inspeccionar sobre título/columna/botón > Consola.
  * Escribir SGCCCodigo.donde($0) ($0 es el último nodo seleccionado).
  * Se muestra la ruta del JS que lo generó, función, Java, CSS y campo SQL.
  * Si el nodo no trae metadata específica, la herramienta informa que es una
  * orientación de PESTAÑA (no hace afirmaciones falsas sobre un campo preciso).
  * Para un botón lateral: SGCCCodigo.menu('reportes') [cambiar clave según portal].
  * No modifica HTML, estado, permisos, contraseñas ni base de datos.
  */
 // GUÍA: Auxiliar de donde: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: [data-sgcc-archivo], page-body, main.
 // Entradas: nodo.
 function donde(nodo){
  const n=nodo&&nodo.nodeType===1?nodo:document.activeElement;
  if(!n)return null;
  const actual=contexto();
  const literal=n.closest('[data-sgcc-archivo]');
  const v=literal?.dataset||{};
  const esDetalle=!!literal&&literal!==document.getElementById('page-body')&&literal!==document.querySelector('main');
  const salida={
   rol,opcion:actual.actual||'(pantalla sin menú)',
   elemento:n.tagName.toLowerCase()+(n.id?'#'+n.id:''),
   origen:v.sgccArchivo||actual.archivo,
   funcion:v.sgccFuncion||actual.funcion,
   campo:v.sgccCampo||'(sin campo SQL propio)',
   configuracion:v.sgccConfiguracion||'(revisar renderizador / catálogo)',
   java:v.sgccJava||actual.java,
   css:v.sgccCss||actual.css,
   fiabilidad:esDetalle?'marca del elemento':'referencia de la pestaña; busca el literal del texto en el archivo',
   consejo:'Para cambiar texto editar label/etiqueta/título; para cambiar id o campo revisar JS + Controller + SQL.'
  };
  if(typeof console!=='undefined')console.table(salida);
  return salida;
 }
 // GUÍA: Auxiliar de menú: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: .nav-link.
 // Entradas: id.
 function menu(id){
  const boton=Array.from(document.querySelectorAll('.nav-link')).find(n=>
   [n.dataset.view,n.dataset.tab,n.dataset.section,n.dataset.page,n.dataset.sgccOpcion].includes(String(id)));
  if(!boton){console.warn('Opción no visible: revisa js/navegacion/menu.js del rol '+rol);return null;}
  return donde(boton);
 }
 /* Permite ubicar elementos VISIBLES por parte de su título; no busca en datos
  * privados ni llama a las APIs. Útil: SGCCCodigo.buscarTexto('Reportes archivados').
  */
 // GUÍA: Consulta o preparación de buscar texto. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Busca elementos: h1,h2,h3,th,label,button,.nav-link, [data-sgcc-archivo].
 // Entradas: texto.
 function buscarTexto(texto){
  const q=String(texto||'').toLocaleLowerCase('es');
  if(!q)return [];
  const nodes=Array.from(document.querySelectorAll('h1,h2,h3,th,label,button,.nav-link')).filter(n=>
    n.textContent?.toLocaleLowerCase('es').includes(q)&&n.getClientRects().length>0);
  const salida=nodes.slice(0,20).map(n=>({texto:n.textContent.trim().slice(0,90),origen:n.dataset.sgccArchivo||n.closest('[data-sgcc-archivo]')?.dataset.sgccArchivo||contexto().archivo,elemento:n}));
  console.table(salida.map(({elemento,...resto})=>resto));
  return salida;
 }
 root.SGCCCodigo=Object.freeze({marcar, contexto, anotar, donde, menu, buscarTexto});
 let pendiente=false;
 // GUÍA: Auxiliar de programar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 function programar(){if(pendiente)return;pendiente=true;queueMicrotask(()=>{pendiente=false;anotar();});}
 // GUÍA: Prepara el módulo al comenzar: revisar el orden de carga y las dependencias que se inicializan aquí.
 function iniciar(){
  anotar();
  // Observa únicamente inserciones, NO cambios de atributos: no se provoca un bucle.
  new MutationObserver(programar).observe(document.body,{childList:true,subtree:true});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar,{once:true});else iniciar();
})(window);
