/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/anexos.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: anexos. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L30–37 | Función cargar | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: rol | llamadas: cache.has, cache.set, (async()=>{ const r=await fetch('/vistas/'+rol+'/pestanas/anexos.html?v=ui13.38',{credentials:'same-origin',cache:'no-cache'}); if(!r.ok)return null; return new DOMParser().parseFromString(await r.text(),'text/html'); })().catch, (async()=>{ const r=await fetch('/vistas/'+rol+'/pestanas/anexos.html?v=ui13.38',{credentials:'same-origin',cache:'no-cache'}); if(!r.ok)return null; return new DOMParser().parseFromString(await r.text(),'text/html'); }), fetch, new DOMParser().parseFromString, r.text, cache.get | controles/rutas:
 * L41–57 | Función mostrar | Prepara o actualiza lo que se muestra en pantalla. | Entradas: origen, id | llamadas: document.getElementById('sgae-anexo')?.remove, document.getElementById, /^\/vistas\/([a-z]+)\/js\/navegacion\/menu\.js$/.exec, roles.has, cargar, [...doc.querySelectorAll('template[data-pestana]')].find, doc.querySelectorAll, document.importNode, contenido.textContent.trim, document.createElement, anexo.setAttribute, anexo.append | controles/rutas: sgae-anexo, template[data-pestana], page-body | Buscar también: src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Control); src/main/resources/static/compartido/js/paginas.js:96 (Control)
 * L43 | Control sgae-anexo | Localiza este elemento en el documento HTML. | Buscar también: tests/v20313-ui1317-edicion.test.cjs:51 (Uso en JS)
 * L48 | Control template[data-pestana] | Localiza este elemento en el documento HTML.
 * L52 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Control); src/main/resources/static/compartido/js/paginas.js:96 (Control)
 */

/* SGAE UI13.17 | Carga anexos HTML estáticos por pestaña.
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
 // Es async: puede esperar operaciones mediante await. Busca elementos: sgae-anexo, template[data-pestana], page-body.
 // Entradas: origen, id.
 async function mostrar(origen,id){
  const actual=++revision;
  document.getElementById('sgae-anexo')?.remove();
  const rol=/^\/vistas\/([a-z]+)\/js\/navegacion\/menu\.js$/.exec(origen||'')?.[1];
  if(!roles.has(rol)||!id)return;
  const doc=await cargar(rol);
  if(actual!==revision||!doc)return;
  const plantilla=[...doc.querySelectorAll('template[data-pestana]')].find(t=>t.dataset.pestana===id);
  if(!plantilla)return;
  const contenido=document.importNode(plantilla.content,true);
  if(!contenido.children.length&&!contenido.textContent.trim())return;
  const host=document.getElementById('page-body'); if(!host)return;
  const anexo=document.createElement('section');anexo.id='sgae-anexo';anexo.dataset.pestana=id;
  anexo.className='panel sgae-anexo';anexo.setAttribute('aria-label','Información adicional');
  anexo.setAttribute('data-sgae-archivo','/vistas/'+rol+'/pestanas/anexos.html');
  anexo.append(contenido);host.after(anexo);
 }
 root.SGAEAnexos=Object.freeze({mostrar});
})(window);
