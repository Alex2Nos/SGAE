// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/trazabilidad-codigo.js.md



// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(function (root) {
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 'use strict';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const M={
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  administracion:{principal:'/vistas/administracion/js/admin.js',controller:'src/main/java/sgae/modulos/administracion/AdministracionController.java',css:'/vistas/administracion/css/estilos-locales.css'},
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  secretaria:{principal:'/vistas/secretaria/js/secretaria.js',controller:'src/main/java/sgae/modulos/secretaria/SecretariaController.java',css:'/vistas/secretaria/css/secretaria.css'},
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  docente:{principal:'/vistas/docente/js/maestro.js',controller:'src/main/java/sgae/modulos/maestros/MaestroController.java',css:'/vistas/docente/css/portal.css'},
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  alumno:{principal:'/vistas/alumno/js/alumno.js',controller:'src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java',css:'/vistas/alumno/css/portal.css'},
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  jefatura:{principal:'/vistas/jefatura/js/jefe.js',controller:'src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java',css:'/vistas/jefatura/css/vistas.css'},
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  acceso:{principal:'/vistas/acceso/js/app.js',controller:'src/main/java/sgae/modulos/autenticacion/AuthController.java',css:'/vistas/acceso/css/style.css'},
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  recuperacion:{principal:'/vistas/recuperacion/js/inicializacion.js',controller:'src/main/java/sgae/modulos/recuperacion/RecuperacionController.java',css:'/vistas/recuperacion/css/estilos-locales.css'},
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'verificacion-correo':{principal:'/vistas/verificacion-correo/js/inicializacion.js',controller:'src/main/java/sgae/modulos/recuperacion/RecuperacionController.java',css:'/vistas/verificacion-correo/css/estilos-locales.css'}
 };
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rutaScripts=Array.from(document.scripts,sc=>sc.getAttribute('src')||'');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rol=document.body?.dataset.sgaeVista || Object.keys(M).find(r=>rutaScripts.some(s=>s.includes('/vistas/'+r+'/')))||'acceso';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cssGeneral='/compartido/css/panel.css';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const TABS={
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  administracion:{
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   usuarios:['/vistas/administracion/js/secciones/02-render-users.js','renderUsers'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   activacion:['/compartido/js/altas-cuentas.js','SGAEAltas.ventana'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   permisos:['/vistas/administracion/js/secciones/04-open-relevo-form.js','renderPermissions'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   bitacora:['/vistas/administracion/js/secciones/05-render-log.js','renderLog'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   estado:['/vistas/administracion/js/secciones/05-render-log.js','renderStatus'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   respaldos:['/vistas/administracion/js/secciones/05-render-log.js','renderBackups'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   cuenta:['/vistas/administracion/js/secciones/06-render-account.js','renderAccount']
  },
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  secretaria:{constancias:['/vistas/secretaria/js/secciones/02-sec-render-constancias.js','secRenderConstancias'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   validaciones:['/vistas/secretaria/js/secretaria.js','secChange'],listas:['/vistas/secretaria/js/secretaria.js','secChange'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   padron:['/vistas/secretaria/js/secretaria.js','secChange'], 'sin-inscripcion':['/vistas/secretaria/js/secretaria.js','secChange'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   actividades:['/vistas/secretaria/js/secretaria.js','secChange'],exportar:['/vistas/secretaria/js/secretaria.js','secChange'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   cuenta:['/compartido/js/mi-cuenta.js','SGAEMiCuenta.render']},
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  docente:{alumnos:['/vistas/docente/js/maestro.js','pintar'],rubrica:['/vistas/docente/js/pestanas/rubrica.js','renderRubrica'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   evaluables:['/vistas/docente/js/pestanas/evaluables.js','renderEvaluables'],calificaciones:['/vistas/docente/js/pestanas/calificaciones.js','renderCalificaciones'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   eventos:['/vistas/docente/js/pestanas/eventos.js','renderEventos'],inventario:['/vistas/docente/js/pestanas/inventario.js','renderInventario'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   cuenta:['/compartido/js/mi-cuenta.js','SGAEMiCuenta.render']},
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  alumno:{oferta:['/vistas/alumno/js/secciones/02-render-oferta.js','renderOferta'],inscripciones:['/vistas/alumno/js/secciones/02-render-oferta.js','renderInscripciones'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   historial:['/vistas/alumno/js/expediente.js','renderHistorial'],constancias:['/vistas/alumno/js/expediente.js','renderConstancias'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   eventos:['/vistas/alumno/js/expediente.js','renderEventos'],avisos:['/vistas/alumno/js/secciones/03-show-notice.js','renderAvisos'],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   cuenta:['/compartido/js/mi-cuenta.js','SGAEMiCuenta.render']}
 };
 // [BÁSICO] Función/método marcar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function marcar(el, info){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!el||!info)return;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const attrs={archivo:'data-sgae-archivo',funcion:'data-sgae-funcion',java:'data-sgae-java',css:'data-sgae-css',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    campo:'data-sgae-campo',api:'data-sgae-api',configuracion:'data-sgae-configuracion',editar:'data-sgae-editar'};
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const [key, attr] of Object.entries(attrs)){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const v=info[key];if(v!==undefined&&v!==null&&v!==''&&el.getAttribute(attr)!==String(v))el.setAttribute(attr,String(v));
  }
 }
 // [BÁSICO] Función/método contexto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function contexto(){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const seleccionado=document.querySelector('.nav-link.selected, .nav-link.active, [aria-current="page"]');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const attr=seleccionado?.getAttribute('data-view')||seleccionado?.getAttribute('data-tab')||seleccionado?.getAttribute('data-section')||seleccionado?.getAttribute('data-page')||'';
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const actual=rol==='jefatura' ? (document.getElementById('page-body')?.getAttribute('data-sgae-pestana')||attr) : attr;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const jefe=rol==='jefatura' ? root.SGAEFuentesJefatura?.[actual]:null;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const otro=(TABS[rol]||{})[actual];
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return {actual,archivo:jefe?.js||otro?.[0]||M[rol].principal,funcion:jefe?.funcion||otro?.[1]||'render / navegar',java:jefe?.java||M[rol].controller,css:jefe?.css||M[rol].css};
 }
 // [BÁSICO] Función/método anotar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function anotar(){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const ref=M[rol];if(!ref)return;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const contextoActual=contexto();
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const n of document.querySelectorAll('#app, #page-body, #main-content, main, .sidebar, #toggle-menu')){
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const esMenu=n.matches('.sidebar,#toggle-menu');
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   marcar(n,{archivo:esMenu?'/compartido/js/navegacion.js':contextoActual.archivo,
      // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
      funcion:esMenu?'montar, cerrar, toggle':contextoActual.funcion,css:esMenu?cssGeneral:contextoActual.css,java:contextoActual.java});
  }
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const n of document.querySelectorAll('.nav-group,.nav-link')){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(!n.hasAttribute('data-sgae-archivo'))marcar(n,{archivo:'/vistas/'+rol+'/js/navegacion/menu.js',funcion:'GRUPOS / SGAENavegacion.montar',css:cssGeneral});
  }
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const n of document.querySelectorAll('.page-head h1, #section-title, #section-subtitle, #section-description, #page-body h2, #page-body h3, #page-body .panel')){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(n.hasAttribute('data-sgae-archivo') && n.getAttribute('data-sgae-traza')!=='automatica')continue;  
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   n.setAttribute('data-sgae-traza','automatica');
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   marcar(n,{archivo:contextoActual.archivo,funcion:contextoActual.funcion,java:contextoActual.java,css:contextoActual.css});
  }
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const n of document.querySelectorAll('#page-body table, #page-body th, #page-body td, #page-body label, #page-body button, #page-body select, #page-body input, #edit-fields label, #edit-fields input, #edit-fields select')){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(n.hasAttribute('data-sgae-archivo') && n.getAttribute('data-sgae-traza')!=='automatica')continue;
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   n.setAttribute('data-sgae-traza','automatica');
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   marcar(n,{archivo:contextoActual.archivo,funcion:contextoActual.funcion,java:contextoActual.java,css:contextoActual.css});
  }
 }
 // [BÁSICO] Función/método donde: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function donde(nodo){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const n=nodo&&nodo.nodeType===1?nodo:document.activeElement;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!n)return null;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const actual=contexto();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const literal=n.closest('[data-sgae-archivo]');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const v=literal?.dataset||{};
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const esDetalle=!!literal&&literal!==document.getElementById('page-body')&&literal!==document.querySelector('main');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const salida={
   rol,opcion:actual.actual||'(pantalla sin menú)',
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   elemento:n.tagName.toLowerCase()+(n.id?'#'+n.id:''),
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   origen:v.sgaeArchivo||actual.archivo,
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   funcion:v.sgaeFuncion||actual.funcion,
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   campo:v.sgaeCampo||'(sin campo SQL propio)',
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   configuracion:v.sgaeConfiguracion||'(revisar renderizador / catálogo)',
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   java:v.sgaeJava||actual.java,
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   css:v.sgaeCss||actual.css,
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   fiabilidad:esDetalle?'marca del elemento':'referencia de la pestaña; busca el literal del texto en el archivo',
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   consejo:'Para cambiar texto editar label/etiqueta/título; para cambiar id o campo revisar JS + Controller + SQL.'
  };
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(typeof console!=='undefined')console.table(salida);
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return salida;
 }
 // [BÁSICO] Función/método menu: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function menu(id){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const boton=Array.from(document.querySelectorAll('.nav-link')).find(n=>
   [n.dataset.view,n.dataset.tab,n.dataset.section,n.dataset.page,n.dataset.sgaeOpcion].includes(String(id)));
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!boton){console.warn('Opción no visible: revisa js/navegacion/menu.js del rol '+rol);return null;}
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return donde(boton);
 }
 // [BÁSICO] Función/método buscarTexto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function buscarTexto(texto){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const q=String(texto||'').toLocaleLowerCase('es');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!q)return [];
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const nodes=Array.from(document.querySelectorAll('h1,h2,h3,th,label,button,.nav-link')).filter(n=>
    n.textContent?.toLocaleLowerCase('es').includes(q)&&n.getClientRects().length>0);
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const salida=nodes.slice(0,20).map(n=>({texto:n.textContent.trim().slice(0,90),origen:n.dataset.sgaeArchivo||n.closest('[data-sgae-archivo]')?.dataset.sgaeArchivo||contexto().archivo,elemento:n}));
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  console.table(salida.map(({elemento,...resto})=>resto));
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return salida;
 }
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 root.SGAECodigo=Object.freeze({marcar, contexto, anotar, donde, menu, buscarTexto});
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let pendiente=false;
 // [BÁSICO] Función/método programar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 function programar(){if(pendiente)return;pendiente=true;queueMicrotask(()=>{pendiente=false;anotar();});}
 // [BÁSICO] Función/método iniciar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function iniciar(){
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  anotar();
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  new MutationObserver(programar).observe(document.body,{childList:true,subtree:true});
 }
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar,{once:true});else iniciar();
})(window);
