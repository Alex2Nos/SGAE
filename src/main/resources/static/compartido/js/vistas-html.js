/*
 * GUÍA SGCC UI13.39 | Carga los archivos HTML declarados en sgcc-html-archivos, registra sus bloques y sustituye los espacios numerados con los valores que prepara JS. Después carga los scripts en el orden declarado; si falta una plantilla deja un aviso en vez de iniciar una interfaz incompleta.
 * Ubicación: src/main/resources/static/compartido/js/vistas-html.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: registrar, render, alListo, cargarScript, iniciar.
 */
/* UI13.35 — Cargador de plantillas HTML locales y scripts por vista.
 * El index de cada portal enumera sus plantillas y conserva el orden de sus scripts.
 * No consulta datos de usuarios ni ejecuta expresiones de las plantillas.
 * Los espacios se sustituyen con valores que prepara el módulo de la vista.
 */
'use strict';
const SGCCVistaHTML=(()=>{
 const bloques=new Map(), pendientes=[];
 let listo=false, iniciado=false;
 // GUÍA: Registra los bloques delimitados de una plantilla en la colección interna.
 // Entradas: texto.
 function registrar(texto){
  const patron=/<!-- SGCC:plantilla ([\w/\-#]+) -->([\s\S]*?)<!-- SGCC:fin \1 -->/g;
  let cantidad=0;
  for(const m of texto.matchAll(patron)){
   if(bloques.has(m[1]))throw Error('Plantilla duplicada: '+m[1]);
   bloques.set(m[1],m[2]);cantidad++;
  }
  if(!cantidad)throw Error('Archivo sin plantillas SGCC');
 }
 // GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
 // Entradas: id, valores=[].
 function render(id,valores=[]){
  if(!bloques.has(id))throw Error('Plantilla no cargada: '+id);
  const usados=new Set();
  const html=bloques.get(id).replace(/\{\{sgcc_(\d+)\}\}/g,(_,n)=>{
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
  const config=document.getElementById('sgcc-html-archivos');if(!config)return;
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
   const nodos=[...document.querySelectorAll('script[type="application/sgcc-script"]')];
   // Igual que el HTML anterior: scripts normales primero, luego los diferidos, en orden de documento.
   const orden=[...nodos.filter(n=>!n.hasAttribute('data-defer')),...nodos.filter(n=>n.hasAttribute('data-defer'))];
   for(const n of orden)await cargarScript(n);
   listo=true;
   for(const f of pendientes.splice(0)){try{f();}catch(error){console.error('SGCC: inicialización',error);}}
   document.body.inert=false;estado.remove();
  }catch(error){console.error('SGCC: carga de interfaz',error);estado.textContent='No se pudo cargar la interfaz. Recarga la página (Ctrl + F5) y comprueba la instalación.';}
 }
 return Object.freeze({registrar,render,alListo,iniciar});
})();
if(typeof document!=='undefined')void SGCCVistaHTML.iniciar();
