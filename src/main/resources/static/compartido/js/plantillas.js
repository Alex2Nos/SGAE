/*
 * GUÍA SGCC UI13.39 | Carga y rellena fragmentos HTML con espacios nombrados. Es un mecanismo distinto de vistas-html.js (espacios numerados). No confundir ambos formatos al editar plantillas.
 * Ubicación: src/main/resources/static/compartido/js/plantillas.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: cargar, rellenar, render, renderPortal.
 */

/* UI13.16 | Carga HTML local, sin frameworks ni acceso directo a SQL.
 * Edita las etiquetas y el orden en los archivos HTML de cada pestaña.
 * Los espacios {{nombre}} reciben HTML construido por el módulo JS.
 * IMPORTANTE: los datos del servidor deben pasar por escapeH antes de entrar
 * en un espacio; solo los controles y fragmentos creados por el código son HTML.
 * Las rutas son fijas, no se construyen con datos de usuarios.
 * Si falta una plantilla o un espacio, se muestra un error y no se guarda nada.
 */
'use strict';
const SGCCPlantillas=(()=>{
 const rutas=new Set(['actividades/listado','actividades/categoria','actividades/fila','actividades/formulario',
  'grupos/listado','grupos/categoria','grupos/fila','grupos/formulario']);
 // GUÍA: Consulta o preparación de cargar. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
 // Entradas: nombre.
 async function cargar(nombre){
  if(!rutas.has(nombre))throw Error('Plantilla no registrada: '+nombre);
  const r=await fetch('/vistas/jefatura/pestanas/'+nombre+'.html?v='+(nombre==='grupos/categoria'||nombre==='grupos/fila'?'ui13.33':'ui13.16'), {credentials:'same-origin',cache:'no-cache'});
  if(!r.ok)throw Error('No se pudo cargar la plantilla '+nombre+' (HTTP '+r.status+').');
  return await r.text();
 }
 // GUÍA: Auxiliar de rellenar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: plantilla, espacios.
 function rellenar(plantilla, espacios){
  const usados=new Set();
  const resultado=plantilla.replace(/\{\{([a-zA-Z_][a-zA-Z_0-9]*)\}\}/g,(_,clave)=>{
   if(!Object.hasOwn(espacios,clave))throw Error('Falta el espacio de plantilla: '+clave);
   usados.add(clave);return String(espacios[clave]??'');
  });
  for(const clave of Object.keys(espacios))if(!usados.has(clave))throw Error('La plantilla no contiene el espacio: '+clave);
  return resultado;
 }
 // GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
 // Es async: puede esperar operaciones mediante await.
 // Entradas: nombre, espacios.
 async function render(nombre,espacios){return rellenar(await cargar(nombre),espacios);}
 // UI13.17: plantillas de otros portales y nuevas pantallas. Las rutas son explícitas.
 const portales=Object.freeze({jefatura:['horarios-lugares/listado','horarios-lugares/ajuste'],administracion:['bitacora/listado'],secretaria:['constancias/listado']});
 // GUÍA: Prepara la presentación de portal. Los cambios visuales deben respetar identificadores y datos recibidos.
 // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
 // Entradas: rol, nombre, espacios.
 async function renderPortal(rol,nombre,espacios){
  if(!Object.hasOwn(portales,rol)||!portales[rol].includes(nombre))throw Error('Plantilla no registrada: '+rol+'/'+nombre);
  const r=await fetch('/vistas/'+rol+'/pestanas/'+nombre+'.html?v=ui13.38',{credentials:'same-origin',cache:'no-cache'});
  if(!r.ok)throw Error('No se pudo cargar la plantilla '+nombre+' (HTTP '+r.status+').');
  return rellenar(await r.text(),espacios);
 }
 return Object.freeze({cargar,rellenar,render,renderPortal});
})();
