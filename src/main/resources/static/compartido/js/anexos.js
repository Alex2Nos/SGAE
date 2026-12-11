// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/anexos.js.md

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(function(root){
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 'use strict';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const roles=new Set(['jefatura','administracion','secretaria','alumno','docente']);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cache=new Map(); let revision=0;
 // [BÁSICO] Función/método cargar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 async function cargar(rol){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(!cache.has(rol))cache.set(rol,(async()=>{
   // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const r=await fetch('/vistas/'+rol+'/pestanas/anexos.html?v=ui13.38',{credentials:'same-origin',cache:'no-cache'});
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!r.ok)return null;
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return new DOMParser().parseFromString(await r.text(),'text/html');
  })().catch(()=>null));
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return cache.get(rol);
 }
 // [BÁSICO] Función/método mostrar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 async function mostrar(origen,id){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const actual=++revision;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  document.getElementById('sgae-anexo')?.remove();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const rol=/^\/vistas\/([a-z]+)\/js\/navegacion\/menu\.js$/.exec(origen||'')?.[1];
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!roles.has(rol)||!id)return;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const doc=await cargar(rol);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(actual!==revision||!doc)return;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const plantilla=[...doc.querySelectorAll('template[data-pestana]')].find(t=>t.dataset.pestana===id);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!plantilla)return;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const contenido=document.importNode(plantilla.content,true);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!contenido.children.length&&!contenido.textContent.trim())return;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
  const host=document.getElementById('page-body'); if(!host)return;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const anexo=document.createElement('section');anexo.id='sgae-anexo';anexo.dataset.pestana=id;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  anexo.className='panel sgae-anexo';anexo.setAttribute('aria-label','Información adicional');
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  anexo.setAttribute('data-sgae-archivo','/vistas/'+rol+'/pestanas/anexos.html');
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  anexo.append(contenido);host.after(anexo);
 }
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 root.SGAEAnexos=Object.freeze({mostrar});
})(window);
