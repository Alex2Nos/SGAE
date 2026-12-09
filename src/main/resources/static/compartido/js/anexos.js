/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Componentes compartidos: anexos. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/compartido/js/anexos.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: cargar, mostrar.
 */

/* SGCC UI13.17 | Carga anexos HTML estáticos por pestaña.
 * Para agregar texto: vistas/<rol>/pestanas/anexos.html (template data-pestana).
 * Para cambiar diseño: vistas/<rol>/css/personalizacion.css.
 * Se monta como hermano de #page-body, por eso el render dinámico no lo borra.
 * No concede permisos, no llama APIs de negocio ni recibe HTML de estudiantes.
 */
(function(root){
 'use strict';
 const roles=new Set(['jefatura','administracion','secretaria','alumno','docente']);
 const cache=new Map(); let revision=0;
 // GUÍA: Consulta o preparación de cargar. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
 // Entradas: rol.
 async function cargar(rol){
  if(!cache.has(rol))cache.set(rol,(async()=>{
   const r=await fetch('/vistas/'+rol+'/pestanas/anexos.html?v=ui13.38',{credentials:'same-origin',cache:'no-cache'});
   if(!r.ok)return null;
   return new DOMParser().parseFromString(await r.text(),'text/html');
  })().catch(()=>null));
  return cache.get(rol);
 }
 // GUÍA: Prepara la presentación de mostrar. Los cambios visuales deben respetar identificadores y datos recibidos.
 // Es async: puede esperar operaciones mediante await. Busca elementos: sgcc-anexo, template[data-pestana], page-body.
 // Entradas: origen, id.
 async function mostrar(origen,id){
  const actual=++revision;
  document.getElementById('sgcc-anexo')?.remove();
  const rol=/^\/vistas\/([a-z]+)\/js\/navegacion\/menu\.js$/.exec(origen||'')?.[1];
  if(!roles.has(rol)||!id)return;
  const doc=await cargar(rol);
  if(actual!==revision||!doc)return;
  const plantilla=[...doc.querySelectorAll('template[data-pestana]')].find(t=>t.dataset.pestana===id);
  if(!plantilla)return;
  const contenido=document.importNode(plantilla.content,true);
  if(!contenido.children.length&&!contenido.textContent.trim())return;
  const host=document.getElementById('page-body'); if(!host)return;
  const anexo=document.createElement('section');anexo.id='sgcc-anexo';anexo.dataset.pestana=id;
  anexo.className='panel sgcc-anexo';anexo.setAttribute('aria-label','Información adicional');
  anexo.setAttribute('data-sgcc-archivo','/vistas/'+rol+'/pestanas/anexos.html');
  anexo.append(contenido);host.after(anexo);
 }
 root.SGCCAnexos=Object.freeze({mostrar});
})(window);
