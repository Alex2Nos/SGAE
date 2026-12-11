// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/vistas-html.js.md
'use strict';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const SGAEVistaHTML=(()=>{
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const bloques=new Map(), pendientes=[];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let listo=false, iniciado=false;
 // [BÁSICO] Función/método registrar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function registrar(texto){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const patron=/<!-- SGAE:plantilla ([\w/\-#]+) -->([\s\S]*?)<!-- SGAE:fin \1 -->/g;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let cantidad=0;
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const m of texto.matchAll(patron)){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   if(bloques.has(m[1]))throw Error('Plantilla duplicada: '+m[1]);
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   bloques.set(m[1],m[2]);cantidad++;
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!cantidad)throw Error('Archivo sin plantillas SGAE');
 }
 // [BÁSICO] Función/método render: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function render(id,valores=[]){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!bloques.has(id))throw Error('Plantilla no cargada: '+id);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const usados=new Set();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const html=bloques.get(id).replace(/\{\{sgae_(\d+)\}\}/g,(_,n)=>{
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const i=Number(n);if(i>=valores.length)throw Error('Falta el espacio '+n+' en '+id);
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   usados.add(i);return valores[i];
  });
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(usados.size!==valores.length)throw Error('Espacios incompatibles en '+id);
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return html;
 }
 // [BÁSICO] Función/método alListo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 function alListo(callback){if(listo)callback();else pendientes.push(callback);}
 // [BÁSICO] Función/método cargarScript: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 function cargarScript(nodo){return new Promise((resolve,reject)=>{
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const s=document.createElement('script');if(nodo.hasAttribute('data-module'))s.type='module';s.src=nodo.dataset.src;s.async=false;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  s.onload=resolve;s.onerror=()=>reject(Error('No se pudo cargar '+nodo.dataset.src));
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  document.head.append(s);
 });}
 // [BÁSICO] Función/método iniciar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 async function iniciar(){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(iniciado)return;iniciado=true;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
  const config=document.getElementById('sgae-html-archivos');if(!config)return;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  document.body.inert=true;
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const estado=document.createElement('div');estado.setAttribute('role','status');estado.textContent='Cargando interfaz…';
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  estado.style.cssText='position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:#fff;color:#1b396a;font:600 16px system-ui';
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  document.documentElement.append(estado);
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const rutas=JSON.parse(config.textContent);
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const respuestas=await Promise.all(rutas.map(async ruta=>{
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if(!/^\/(?:vistas\/[\w-]+|compartido)\/pestanas\/plantillas\/[\w/-]+\.html$/.test(ruta))throw Error('Ruta HTML inválida');
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r=await fetch(ruta+'?v=ui13.38',{credentials:'same-origin',cache:'no-cache'});
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!r.ok)throw Error('No se pudo cargar '+ruta+' ('+r.status+')');return r.text();
   }));
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
   respuestas.forEach(registrar);
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const nodos=[...document.querySelectorAll('script[type="application/sgae-script"]')];
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const orden=[...nodos.filter(n=>!n.hasAttribute('data-defer')),...nodos.filter(n=>n.hasAttribute('data-defer'))];
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   for(const n of orden)await cargarScript(n);
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   listo=true;
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   for(const f of pendientes.splice(0)){try{f();}catch(error){console.error('SGAE: inicialización',error);}}
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   document.body.inert=false;estado.remove();
  }catch(error){console.error('SGAE: carga de interfaz',error);estado.textContent='No se pudo cargar la interfaz. Recarga la página (Ctrl + F5) y comprueba la instalación.';}
 }
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return Object.freeze({registrar,render,alListo,iniciar});
})();
// [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
if(typeof document!=='undefined')void SGAEVistaHTML.iniciar();
