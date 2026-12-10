/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/navegacion.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: navegacion. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L37–144 | Función montar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: {contenedor,grupos,atributo='data-section',activo='',alSeleccionar, barra='.sidebar',boton='#toggle-menu',aplicacion='#app',origen=null} | llamadas: document.querySelector, Array.isArray, nav.replaceChildren, document.createElement, nav.appendChild, ids.has, ids.add, origen?.match, root.SGAEPaginas?.url, b.setAttribute, b.appendChild, document.createTextNode | controles/rutas: .nav-link, click, keydown, resize
 * L79–94 | Función seleccionar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: document.querySelector, nav.querySelectorAll, b.getAttribute, b.classList.toggle, b.setAttribute, b.removeAttribute, root.SGAEAnexos?.mostrar, ids.has | controles/rutas: .nav-link
 * L87 | Control .nav-link | Localiza este elemento en el documento HTML.
 * L97 | Función compacto | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: | controles/rutas:
 * L99–103 | Función sincronizar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: compacto, sidebar.classList.contains, app?.classList.contains, toggle.setAttribute, String | controles/rutas:
 * L105–108 | Función cerrar | Cierra el elemento indicado por su nombre. | Entradas: | llamadas: compacto, sidebar.contains, toggle.focus, sidebar.classList.remove, sincronizar | controles/rutas:
 */


/* SGAE V20.24 | GUÍA DE EDICIÓN DE COMPONENTE COMPARTIDO
 * Archivo: /compartido/js/navegacion.js
 * ESTRUCTURA VISUAL DEL MENÚ: crea botones/grupos y marca selección. NO contiene los nombres de cada pestaña; esos están en vistas/<rol>/js/navegacion/menu.js. Editar aquí cambia los menús de TODOS los roles.
 * No renombres funciones, IDs de DOM ni rutas /api/ si sólo quieres cambiar un texto.
 */


/* SGAE V20.17 | Componente compartido de navegación de portales.
 * Archivo: src/main/resources/static/compartido/js/navegacion.js
 * Usado por: vistas/{jefatura,administracion,secretaria,docente,alumno}/js/navegacion/menu.js
 * CSS: /compartido/css/panel.css; datos de cada menú: js/navegacion/menu.js.
 * El callback delegado al portal solo cambia la vista. NO concede permisos de backend.
 */
(function (root) {
  'use strict';
    
// GUÍA: Auxiliar de montar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Conecta eventos del navegador con acciones. Busca elementos: .nav-link.
function montar({contenedor,grupos,atributo='data-section',activo='',alSeleccionar,
                   barra='.sidebar',boton='#toggle-menu',aplicacion='#app',origen=null}) {
    const nav = document.querySelector(contenedor);
    const sidebar = document.querySelector(barra);
    const toggle = document.querySelector(boton);
    if (!nav || !sidebar || !toggle) throw new Error('SGAE: faltan elementos para el menú de '+contenedor);
    if (!Array.isArray(grupos) || typeof alSeleccionar !== 'function') throw new Error('SGAE: menú sin configuración');
    nav.replaceChildren();
    const ids = new Set();
    for (const grupo of grupos) {
      const titulo = document.createElement('div');
      titulo.className='nav-group'; titulo.textContent=grupo.nombre;
      nav.appendChild(titulo);
      for (const item of grupo.items) {
        if (ids.has(item.id)) throw new Error('SGAE: opción repetida '+item.id);
        ids.add(item.id);
        const rol=origen?.match(/^\/vistas\/([\w-]+)\//)?.[1];
        const destino=rol&&root.SGAEPaginas?.url(rol,item.id);
        const b=document.createElement(destino?'a':'button');
        if(destino)b.href=destino;else b.type='button';
        b.className='nav-link';b.setAttribute(atributo,item.id);
        /* DevTools: estos botones se crean dinámicamente. El nombre NO está en index.html;
         * viene del GRUPOS de /vistas/<rol>/js/navegacion/menu.js.
         * Para renombrar cambiar item.etiqueta; para cambiar destino revisar navigate(id).
         * Cambiar item.id obliga a editar el enrutador, las pruebas y los permisos del backend.
         */
        const origenMenu=origen || '/compartido/js/navegacion.js';
        b.setAttribute('data-sgae-archivo',origenMenu);
        b.setAttribute('data-sgae-funcion','GRUPOS -> SGAENavegacion.montar');
        b.setAttribute('data-sgae-opcion',item.id);
        b.setAttribute('data-sgae-css','/compartido/css/panel.css: .nav-link, .nav-link.selected');
        if(item.htmlId)b.id=item.htmlId;
        b.appendChild(document.createTextNode(item.etiqueta));
        if(item.contadorId){const n=document.createElement('span');n.id=item.contadorId;b.appendChild(document.createTextNode(' '));b.appendChild(n);}
        nav.appendChild(b);
      }
    }
        
let seccionActual;
// GUÍA: Auxiliar de seleccionar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: .nav-link.
// Entradas: id.
function seleccionar(id){
      // UI13.26: al cambiar de sección, reiniciar solo el área central.
      // La actualización de la misma sección no modifica su desplazamiento.
      if(seccionActual!==id){
        const area=document.querySelector(aplicacion+" > .main");
        if(area)area.scrollTop=0;
        seccionActual=id;
      }
      for(const b of nav.querySelectorAll('.nav-link')){
        const actual=b.getAttribute(atributo)===id;
        b.classList.toggle('selected',actual);
        if(actual)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
      }
  // UI13.17: anexo visual opcional; no altera la navegación ni permisos.
      root.SGAEAnexos?.mostrar(origen,ids.has(id)?id:'');
    }
        
const app=document.querySelector(aplicacion);
    const compacto=()=>window.innerWidth<=900;
    // GUÍA: Auxiliar de sincronizar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    const sincronizar=()=>{
      const visible=compacto()?sidebar.classList.contains('show'):!app?.classList.contains('sidebar-hidden');
      sidebar.inert=!visible;
      toggle.setAttribute('aria-expanded',String(visible));
    };
    // GUÍA: Control de acceso a la interfaz o flujo: cerrar. Conservar el contexto y los identificadores utilizados.
    function cerrar(){
      if(compacto() && sidebar.contains(document.activeElement))toggle.focus();
      sidebar.classList.remove('show');sincronizar();
    }
    nav.addEventListener('click',event=>{
      const b=event.target.closest('.nav-link');
      if(!b || !nav.contains(b))return;
      const id=b.getAttribute(atributo);
      if(!ids.has(id))return;
      if(b.tagName==='A')return; // Navegación real del navegador.
      alSeleccionar(id);
      if(window.innerWidth<=900)cerrar();
    });
    toggle.setAttribute('aria-controls',sidebar.id||'sgae-sidebar');
    if(!sidebar.id)sidebar.id='sgae-sidebar';
    sincronizar();
    toggle.addEventListener('click',()=>{
      if(compacto()){sidebar.classList.toggle('show');}
      else app?.classList.toggle('sidebar-hidden');
      sincronizar();
    });
    document.addEventListener('click',event=>{
      if(window.innerWidth>900||!sidebar.classList.contains('show'))return;
      if(event.target===toggle||toggle.contains(event.target)||sidebar.contains(event.target))return;
      cerrar();
    });
    document.addEventListener('keydown',event=>{if(event.key==='Escape')cerrar();});
    // Al rotar el dispositivo o redimensionar la ventana, cerrar el cajón móvil
    // y evitar que el estado oculto de escritorio impida abrir el menú móvil.
    let eraCompacto=compacto();
    window.addEventListener('resize',()=>{
      if(eraCompacto!==compacto()){
        if(sidebar.contains(document.activeElement))toggle.focus();
        sidebar.classList.remove('show');app?.classList.remove('sidebar-hidden');
        eraCompacto=compacto();sincronizar();
      }
    },{passive:true});
    seleccionar(activo);
    return Object.freeze({seleccionar,cerrar,ids:[...ids]});
  }
  root.SGAENavegacion=Object.freeze({montar});
})(window);
