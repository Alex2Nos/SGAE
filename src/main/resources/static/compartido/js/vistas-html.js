/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/vistas-html.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: vistas html. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L29–37 | Función registrar | Recibe o prepara una operación de registro; revise las llamadas y el resultado. | Entradas: texto | llamadas: texto.matchAll, bloques.has, Error, bloques.set | controles/rutas:
 * L40–49 | Función render | Prepara o actualiza lo que se muestra en pantalla. | Entradas: id, valores | llamadas: bloques.has, Error, bloques.get(id).replace, bloques.get, Number, usados.add | controles/rutas:
 * L52 | Función alListo | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: callback | llamadas: callback, pendientes.push | controles/rutas:
 * L55–59 | Función cargarScript | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: nodo | llamadas: document.createElement, nodo.hasAttribute, reject, Error, document.head.append | controles/rutas:
 * L62–85 | Función iniciar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: document.getElementById, document.createElement, estado.setAttribute, document.documentElement.append, JSON.parse, Promise.all, rutas.map, /^\/(?:vistas\/[\w-]+|compartido)\/pestanas\/plantillas\/[\w/-]+\.html$/.test, Error, fetch, r.text, respuestas.forEach | controles/rutas: sgae-html-archivos, script[type="application/sgae-script"] | Buscar también: tests/ui1335-plantillas-html.test.cjs:45 (Uso en JS); tests/ui1338-limpieza.test.cjs:49 (Uso en JS); src/main/resources/static/vistas/acceso/index.html:2685 (Control)
 * L64 | Control sgae-html-archivos | Localiza este elemento en el documento HTML. | Buscar también: tests/ui1335-plantillas-html.test.cjs:45 (Uso en JS); tests/ui1338-limpieza.test.cjs:49 (Uso en JS); src/main/resources/static/vistas/acceso/index.html:2685 (Control)
 * L77 | Control script[type= | Localiza este elemento en el documento HTML.
 */
/* UI13.35 — Cargador de plantillas HTML locales y scripts por vista.
 * El index de cada portal enumera sus plantillas y conserva el orden de sus scripts.
 * No consulta datos de usuarios ni ejecuta expresiones de las plantillas.
 * Los espacios se sustituyen con valores que prepara el módulo de la vista.
 */
'use strict';
const SGAEVistaHTML=(()=>{
 const bloques=new Map(), pendientes=[];
 let listo=false, iniciado=false;
 // GUÍA: Registra los bloques delimitados de una plantilla en la colección interna.
 // Entradas: texto.
 function registrar(texto){
  const patron=/<!-- SGAE:plantilla ([\w/\-#]+) -->([\s\S]*?)<!-- SGAE:fin \1 -->/g;
  let cantidad=0;
  for(const m of texto.matchAll(patron)){
   if(bloques.has(m[1]))throw Error('Plantilla duplicada: '+m[1]);
   bloques.set(m[1],m[2]);cantidad++;
  }
  if(!cantidad)throw Error('Archivo sin plantillas SGAE');
 }
 // GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
 // Entradas: id, valores=[].
 function render(id,valores=[]){
  if(!bloques.has(id))throw Error('Plantilla no cargada: '+id);
  const usados=new Set();
  const html=bloques.get(id).replace(/\{\{sgae_(\d+)\}\}/g,(_,n)=>{
   const i=Number(n);if(i>=valores.length)throw Error('Falta el espacio '+n+' en '+id);
   usados.add(i);return valores[i];
  });
  if(usados.size!==valores.length)throw Error('Espacios incompatibles en '+id);
  return html;
 }
 // GUÍA: Auxiliar de al listo: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: callback.
 function alListo(callback){if(listo)callback();else pendientes.push(callback);}
 // GUÍA: Consulta o preparación de cargar script. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Entradas: nodo.
 function cargarScript(nodo){return new Promise((resolve,reject)=>{
  const s=document.createElement('script');if(nodo.hasAttribute('data-module'))s.type='module';s.src=nodo.dataset.src;s.async=false;
  s.onload=resolve;s.onerror=()=>reject(Error('No se pudo cargar '+nodo.dataset.src));
  document.head.append(s);
 });}
 // GUÍA: Prepara el módulo al comenzar: revisar el orden de carga y las dependencias que se inicializan aquí.
 // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
 async function iniciar(){
  if(iniciado)return;iniciado=true;
  const config=document.getElementById('sgae-html-archivos');if(!config)return;
  document.body.inert=true;
  const estado=document.createElement('div');estado.setAttribute('role','status');estado.textContent='Cargando interfaz…';
  estado.style.cssText='position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:#fff;color:#1b396a;font:600 16px system-ui';
  document.documentElement.append(estado);
  try{
   const rutas=JSON.parse(config.textContent);
   const respuestas=await Promise.all(rutas.map(async ruta=>{
    if(!/^\/(?:vistas\/[\w-]+|compartido)\/pestanas\/plantillas\/[\w/-]+\.html$/.test(ruta))throw Error('Ruta HTML inválida');
    const r=await fetch(ruta+'?v=ui13.38',{credentials:'same-origin',cache:'no-cache'});
    if(!r.ok)throw Error('No se pudo cargar '+ruta+' ('+r.status+')');return r.text();
   }));
   respuestas.forEach(registrar);
   const nodos=[...document.querySelectorAll('script[type="application/sgae-script"]')];
   // Igual que el HTML anterior: scripts normales primero, luego los diferidos, en orden de documento.
   const orden=[...nodos.filter(n=>!n.hasAttribute('data-defer')),...nodos.filter(n=>n.hasAttribute('data-defer'))];
   for(const n of orden)await cargarScript(n);
   listo=true;
   for(const f of pendientes.splice(0)){try{f();}catch(error){console.error('SGAE: inicialización',error);}}
   document.body.inert=false;estado.remove();
  }catch(error){console.error('SGAE: carga de interfaz',error);estado.textContent='No se pudo cargar la interfaz. Recarga la página (Ctrl + F5) y comprueba la instalación.';}
 }
 return Object.freeze({registrar,render,alListo,iniciar});
})();
if(typeof document!=='undefined')void SGAEVistaHTML.iniciar();
