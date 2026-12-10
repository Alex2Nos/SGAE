/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/trazabilidad-codigo.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: trazabilidad codigo. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L87–94 | Función marcar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: el, info | llamadas: Object.entries, el.getAttribute, String, el.setAttribute | controles/rutas:
 * L97–104 | Función contexto | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: document.querySelector, seleccionado?.getAttribute, document.getElementById('page-body')?.getAttribute, document.getElementById | controles/rutas: .nav-link.selected, .nav-link.active, [aria-current="page"], data-sgae-pestana, page-body | Buscar también: src/main/resources/static/compartido/js/anexos.js:52 (Control); src/main/resources/static/compartido/js/anexos.js:52 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS)
 * L98 | Control .nav-link.selected, .nav-link.active, [aria-current= | Localiza este elemento en el documento HTML.
 * L100 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/js/anexos.js:52 (Control); src/main/resources/static/compartido/js/anexos.js:52 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS)
 * L107–128 | Función anotar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: contexto, document.querySelectorAll, n.matches, marcar, n.hasAttribute, n.getAttribute, n.setAttribute | controles/rutas: #app, #page-body, #main-content, main, .sidebar, #toggle-menu, .nav-group,.nav-link, .page-head h1, #section-title, #section-subtitle, #section-description, #page-body h2, #page-body h3, #page-body .panel, #page-body table, #page-body th, #page-body td, #page-body label, #page-body button, #page-body select, #page-body input, #edit-fields label, #edit-fields input, #edit-fields select | Buscar también: src/main/resources/static/compartido/js/anexos.js:52 (Control); src/main/resources/static/compartido/js/anexos.js:52 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS)
 * L110 | Control #app, #page-body, #main-content, main, .sidebar, #toggle-menu | Localiza este elemento en el documento HTML.
 * L115 | Control .nav-group,.nav-link | Localiza este elemento en el documento HTML.
 * L118 | Control .page-head h1, #section-title, #section-subtitle, #section-description, #page-body h2, #page-body h3, #page-body .panel | Localiza este elemento en el documento HTML.
 * L123 | Control #page-body table, #page-body th, #page-body td, #page-body label, #page-body button, #page-body select, #page-body input, #edit-fields label, #edit-fields input, #edit-fields select | Localiza este elemento en el documento HTML.
 * L141–162 | Función donde | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: nodo | llamadas: contexto, n.closest, document.getElementById, document.querySelector, n.tagName.toLowerCase, console.table | controles/rutas: page-body, main | Buscar también: src/main/resources/static/compartido/js/anexos.js:52 (Control); src/main/resources/static/compartido/js/anexos.js:52 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS)
 * L147 | Control main | Localiza este elemento en el documento HTML. | Buscar también: tools/generar-localizador-mantenimiento.cjs:80 (Uso en JS); src/main/resources/static/vistas/administracion/activacion.html:123 (HTML); src/main/resources/static/vistas/administracion/activacion/padron.html:126 (HTML)
 * L147 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/js/anexos.js:52 (Control); src/main/resources/static/compartido/js/anexos.js:52 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS)
 * L166–171 | Función menu | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: Array.from(document.querySelectorAll('.nav-link')).find, Array.from, document.querySelectorAll, [n.dataset.view,n.dataset.tab,n.dataset.section,n.dataset.page,n.dataset.sgaeOpcion].includes, String, console.warn, donde | controles/rutas: .nav-link
 * L167 | Control .nav-link | Localiza este elemento en el documento HTML.
 * L178–186 | Función buscarTexto | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: texto | llamadas: String(texto||'').toLocaleLowerCase, String, Array.from(document.querySelectorAll('h1,h2,h3,th,label,button,.nav-link')).filter, Array.from, document.querySelectorAll, n.textContent?.toLocaleLowerCase('es').includes, n.textContent?.toLocaleLowerCase, n.getClientRects, nodes.slice(0,20).map, nodes.slice, n.textContent.trim().slice, n.textContent.trim | controles/rutas: h1,h2,h3,th,label,button,.nav-link
 * L181 | Control h1,h2,h3,th,label,button,.nav-link | Localiza este elemento en el documento HTML.
 * L190 | Función programar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: queueMicrotask, anotar | controles/rutas:
 * L192–196 | Función iniciar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: anotar, new MutationObserver(programar).observe | controles/rutas:
 */



/* SGAE V20.19 | TRAZABILIDAD DE ELEMENTOS PARA INSPECCIONAR EN EL NAVEGADOR
 * Archivo real: src/main/resources/static/compartido/js/trazabilidad-codigo.js
 * Uso: pulsa F12 > Inspeccionar; selecciona un título, botón, columna o menú.
 * Verás atributos data-sgae-archivo, data-sgae-funcion, data-sgae-campo,
 * data-sgae-api o data-sgae-configuracion. Copia esas rutas dentro de la carpeta sgae.
 * ¿Por qué existe? El HTML de #page-body es generado por renderizadores JavaScript.
 * Ni los títulos de recursos ni las columnas de una tabla tienen que existir en index.html.
 * NO CAMBIAR: IDs, clases y data-view/data-act son CONTRATOS de la UI.
 * Los datos data-sgae-* son descriptivos; nunca usarlos para autorizar acciones.
 * Desactivar diagnóstico visual: no es necesario; esta rutina NO crea componentes.
 * Actualiza FUENTES_JEFATURA en jefe.js si agregas una nueva pestaña.
 */
(function (root) {
 'use strict';
 const M={
  administracion:{principal:'/vistas/administracion/js/admin.js',controller:'src/main/java/sgae/modulos/administracion/AdministracionController.java',css:'/vistas/administracion/css/estilos-locales.css'},
  secretaria:{principal:'/vistas/secretaria/js/secretaria.js',controller:'src/main/java/sgae/modulos/secretaria/SecretariaController.java',css:'/vistas/secretaria/css/secretaria.css'},
  docente:{principal:'/vistas/docente/js/maestro.js',controller:'src/main/java/sgae/modulos/maestros/MaestroController.java',css:'/vistas/docente/css/portal.css'},
  alumno:{principal:'/vistas/alumno/js/alumno.js',controller:'src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java',css:'/vistas/alumno/css/portal.css'},
  jefatura:{principal:'/vistas/jefatura/js/jefe.js',controller:'src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java',css:'/vistas/jefatura/css/vistas.css'},
  acceso:{principal:'/vistas/acceso/js/app.js',controller:'src/main/java/sgae/modulos/autenticacion/AuthController.java',css:'/vistas/acceso/css/style.css'},
  recuperacion:{principal:'/vistas/recuperacion/js/inicializacion.js',controller:'src/main/java/sgae/modulos/recuperacion/RecuperacionController.java',css:'/vistas/recuperacion/css/estilos-locales.css'},
  'verificacion-correo':{principal:'/vistas/verificacion-correo/js/inicializacion.js',controller:'src/main/java/sgae/modulos/recuperacion/RecuperacionController.java',css:'/vistas/verificacion-correo/css/estilos-locales.css'}
 };
 const rutaScripts=Array.from(document.scripts,sc=>sc.getAttribute('src')||'');
 const rol=document.body?.dataset.sgaeVista || Object.keys(M).find(r=>rutaScripts.some(s=>s.includes('/vistas/'+r+'/')))||'acceso';
 const cssGeneral='/compartido/css/panel.css';
 // Mapa granular de pestañas que NO usan el catálogo Java de Jefatura.
 // Si se mueve un archivo, modificar estos literales en el mismo cambio.
 const TABS={
  administracion:{
   usuarios:['/vistas/administracion/js/secciones/02-render-users.js','renderUsers'],
   activacion:['/compartido/js/altas-cuentas.js','SGAEAltas.ventana'],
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
   cuenta:['/compartido/js/mi-cuenta.js','SGAEMiCuenta.render']},
  docente:{alumnos:['/vistas/docente/js/maestro.js','pintar'],rubrica:['/vistas/docente/js/pestanas/rubrica.js','renderRubrica'],
   evaluables:['/vistas/docente/js/pestanas/evaluables.js','renderEvaluables'],calificaciones:['/vistas/docente/js/pestanas/calificaciones.js','renderCalificaciones'],
   eventos:['/vistas/docente/js/pestanas/eventos.js','renderEventos'],inventario:['/vistas/docente/js/pestanas/inventario.js','renderInventario'],
   cuenta:['/compartido/js/mi-cuenta.js','SGAEMiCuenta.render']},
  alumno:{oferta:['/vistas/alumno/js/secciones/02-render-oferta.js','renderOferta'],inscripciones:['/vistas/alumno/js/secciones/02-render-oferta.js','renderInscripciones'],
   historial:['/vistas/alumno/js/expediente.js','renderHistorial'],constancias:['/vistas/alumno/js/expediente.js','renderConstancias'],
   eventos:['/vistas/alumno/js/expediente.js','renderEventos'],avisos:['/vistas/alumno/js/secciones/03-show-notice.js','renderAvisos'],
   cuenta:['/compartido/js/mi-cuenta.js','SGAEMiCuenta.render']}
 };
 // GUÍA: Auxiliar de marcar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: el, info.
 function marcar(el, info){
  if(!el||!info)return;
  const attrs={archivo:'data-sgae-archivo',funcion:'data-sgae-funcion',java:'data-sgae-java',css:'data-sgae-css',
    campo:'data-sgae-campo',api:'data-sgae-api',configuracion:'data-sgae-configuracion',editar:'data-sgae-editar'};
  for(const [key, attr] of Object.entries(attrs)){
   const v=info[key];if(v!==undefined&&v!==null&&v!==''&&el.getAttribute(attr)!==String(v))el.setAttribute(attr,String(v));
  }
 }
 // GUÍA: Auxiliar de contexto: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: .nav-link.selected, .nav-link.active, [aria-current=, page-body.
 function contexto(){
  const seleccionado=document.querySelector('.nav-link.selected, .nav-link.active, [aria-current="page"]');
  const attr=seleccionado?.getAttribute('data-view')||seleccionado?.getAttribute('data-tab')||seleccionado?.getAttribute('data-section')||seleccionado?.getAttribute('data-page')||'';
  const actual=rol==='jefatura' ? (document.getElementById('page-body')?.getAttribute('data-sgae-pestana')||attr) : attr;
  const jefe=rol==='jefatura' ? root.SGAEFuentesJefatura?.[actual]:null;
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
   if(!n.hasAttribute('data-sgae-archivo'))marcar(n,{archivo:'/vistas/'+rol+'/js/navegacion/menu.js',funcion:'GRUPOS / SGAENavegacion.montar',css:cssGeneral});
  }
  for(const n of document.querySelectorAll('.page-head h1, #section-title, #section-subtitle, #section-description, #page-body h2, #page-body h3, #page-body .panel')){
   if(n.hasAttribute('data-sgae-archivo') && n.getAttribute('data-sgae-traza')!=='automatica')continue; // Mantener marcas explícitas del renderizador.
   n.setAttribute('data-sgae-traza','automatica');
   marcar(n,{archivo:contextoActual.archivo,funcion:contextoActual.funcion,java:contextoActual.java,css:contextoActual.css});
  }
  for(const n of document.querySelectorAll('#page-body table, #page-body th, #page-body td, #page-body label, #page-body button, #page-body select, #page-body input, #edit-fields label, #edit-fields input, #edit-fields select')){
   if(n.hasAttribute('data-sgae-archivo') && n.getAttribute('data-sgae-traza')!=='automatica')continue;
   n.setAttribute('data-sgae-traza','automatica');
   marcar(n,{archivo:contextoActual.archivo,funcion:contextoActual.funcion,java:contextoActual.java,css:contextoActual.css});
  }
 }
 /* SGAE V20.22 | Herramienta de localización DURANTE LA EVALUACIÓN.
  * En Chrome/Edge: F12 > Inspeccionar sobre título/columna/botón > Consola.
  * Escribir SGAECodigo.donde($0) ($0 es el último nodo seleccionado).
  * Se muestra la ruta del JS que lo generó, función, Java, CSS y campo SQL.
  * Si el nodo no trae metadata específica, la herramienta informa que es una
  * orientación de PESTAÑA (no hace afirmaciones falsas sobre un campo preciso).
  * Para un botón lateral: SGAECodigo.menu('reportes') [cambiar clave según portal].
  * No modifica HTML, estado, permisos, contraseñas ni base de datos.
  */
 // GUÍA: Auxiliar de donde: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: [data-sgae-archivo], page-body, main.
 // Entradas: nodo.
 function donde(nodo){
  const n=nodo&&nodo.nodeType===1?nodo:document.activeElement;
  if(!n)return null;
  const actual=contexto();
  const literal=n.closest('[data-sgae-archivo]');
  const v=literal?.dataset||{};
  const esDetalle=!!literal&&literal!==document.getElementById('page-body')&&literal!==document.querySelector('main');
  const salida={
   rol,opcion:actual.actual||'(pantalla sin menú)',
   elemento:n.tagName.toLowerCase()+(n.id?'#'+n.id:''),
   origen:v.sgaeArchivo||actual.archivo,
   funcion:v.sgaeFuncion||actual.funcion,
   campo:v.sgaeCampo||'(sin campo SQL propio)',
   configuracion:v.sgaeConfiguracion||'(revisar renderizador / catálogo)',
   java:v.sgaeJava||actual.java,
   css:v.sgaeCss||actual.css,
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
   [n.dataset.view,n.dataset.tab,n.dataset.section,n.dataset.page,n.dataset.sgaeOpcion].includes(String(id)));
  if(!boton){console.warn('Opción no visible: revisa js/navegacion/menu.js del rol '+rol);return null;}
  return donde(boton);
 }
 /* Permite ubicar elementos VISIBLES por parte de su título; no busca en datos
  * privados ni llama a las APIs. Útil: SGAECodigo.buscarTexto('Reportes archivados').
  */
 // GUÍA: Consulta o preparación de buscar texto. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Busca elementos: h1,h2,h3,th,label,button,.nav-link, [data-sgae-archivo].
 // Entradas: texto.
 function buscarTexto(texto){
  const q=String(texto||'').toLocaleLowerCase('es');
  if(!q)return [];
  const nodes=Array.from(document.querySelectorAll('h1,h2,h3,th,label,button,.nav-link')).filter(n=>
    n.textContent?.toLocaleLowerCase('es').includes(q)&&n.getClientRects().length>0);
  const salida=nodes.slice(0,20).map(n=>({texto:n.textContent.trim().slice(0,90),origen:n.dataset.sgaeArchivo||n.closest('[data-sgae-archivo]')?.dataset.sgaeArchivo||contexto().archivo,elemento:n}));
  console.table(salida.map(({elemento,...resto})=>resto));
  return salida;
 }
 root.SGAECodigo=Object.freeze({marcar, contexto, anotar, donde, menu, buscarTexto});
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
