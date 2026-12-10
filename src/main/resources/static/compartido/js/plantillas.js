/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/plantillas.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: plantillas. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L31–36 | Función cargar | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: nombre | llamadas: rutas.has, Error, fetch, r.text | controles/rutas:
 * L39–47 | Función rellenar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: plantilla, espacios | llamadas: plantilla.replace, Object.hasOwn, Error, usados.add, String, Object.keys, usados.has | controles/rutas:
 * L51 | Función render | Prepara o actualiza lo que se muestra en pantalla. | Entradas: nombre, espacios | llamadas: rellenar, cargar | controles/rutas:
 * L57–62 | Función renderPortal | Prepara o actualiza lo que se muestra en pantalla. | Entradas: rol, nombre, espacios | llamadas: Object.hasOwn, portales[rol].includes, Error, fetch, rellenar, r.text | controles/rutas:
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
const SGAEPlantillas=(()=>{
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
