// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/plantillas.js.md

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const SGAEPlantillas=(()=>{
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rutas=new Set(['actividades/listado','actividades/categoria','actividades/fila','actividades/formulario',
  'grupos/listado','grupos/categoria','grupos/fila','grupos/formulario']);
 // [BÁSICO] Función/método cargar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 async function cargar(nombre){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!rutas.has(nombre))throw Error('Plantilla no registrada: '+nombre);
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const r=await fetch('/vistas/jefatura/pestanas/'+nombre+'.html?v='+(nombre==='grupos/categoria'||nombre==='grupos/fila'?'ui13.33':'ui13.16'), {credentials:'same-origin',cache:'no-cache'});
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!r.ok)throw Error('No se pudo cargar la plantilla '+nombre+' (HTTP '+r.status+').');
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return await r.text();
 }
 // [BÁSICO] Función/método rellenar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function rellenar(plantilla, espacios){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const usados=new Set();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const resultado=plantilla.replace(/\{\{([a-zA-Z_][a-zA-Z_0-9]*)\}\}/g,(_,clave)=>{
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   if(!Object.hasOwn(espacios,clave))throw Error('Falta el espacio de plantilla: '+clave);
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   usados.add(clave);return String(espacios[clave]??'');
  });
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const clave of Object.keys(espacios))if(!usados.has(clave))throw Error('La plantilla no contiene el espacio: '+clave);
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return resultado;
 }
 // [BÁSICO] Función/método render: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 async function render(nombre,espacios){return rellenar(await cargar(nombre),espacios);}
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const portales=Object.freeze({jefatura:['horarios-lugares/listado','horarios-lugares/ajuste'],administracion:['bitacora/listado'],secretaria:['constancias/listado']});
 // [BÁSICO] Función/método renderPortal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 async function renderPortal(rol,nombre,espacios){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!Object.hasOwn(portales,rol)||!portales[rol].includes(nombre))throw Error('Plantilla no registrada: '+rol+'/'+nombre);
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const r=await fetch('/vistas/'+rol+'/pestanas/'+nombre+'.html?v=ui13.38',{credentials:'same-origin',cache:'no-cache'});
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!r.ok)throw Error('No se pudo cargar la plantilla '+nombre+' (HTTP '+r.status+').');
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return rellenar(await r.text(),espacios);
 }
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return Object.freeze({cargar,rellenar,render,renderPortal});
})();
