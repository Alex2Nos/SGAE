// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/navegacion.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(function (root) {
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  'use strict';
    
// [BÁSICO] Función/método montar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function montar({contenedor,grupos,atributo='data-section',activo='',alSeleccionar,
                   barra='.sidebar',boton='#toggle-menu',aplicacion='#app',origen=null}) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const nav = document.querySelector(contenedor);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const sidebar = document.querySelector(barra);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const toggle = document.querySelector(boton);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (!nav || !sidebar || !toggle) throw new Error('SGAE: faltan elementos para el menú de '+contenedor);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (!Array.isArray(grupos) || typeof alSeleccionar !== 'function') throw new Error('SGAE: menú sin configuración');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    nav.replaceChildren();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const ids = new Set();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (const grupo of grupos) {
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const titulo = document.createElement('div');
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
      titulo.className='nav-group'; titulo.textContent=grupo.nombre;
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
      nav.appendChild(titulo);
      // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      for (const item of grupo.items) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (ids.has(item.id)) throw new Error('SGAE: opción repetida '+item.id);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        ids.add(item.id);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const rol=origen?.match(/^\/vistas\/([\w-]+)\//)?.[1];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const destino=rol&&root.SGAEPaginas?.url(rol,item.id);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const b=document.createElement(destino?'a':'button');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(destino)b.href=destino;else b.type='button';
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        b.className='nav-link';b.setAttribute(atributo,item.id);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const origenMenu=origen || '/compartido/js/navegacion.js';
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        b.setAttribute('data-sgae-archivo',origenMenu);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        b.setAttribute('data-sgae-funcion','GRUPOS -> SGAENavegacion.montar');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        b.setAttribute('data-sgae-opcion',item.id);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        b.setAttribute('data-sgae-css','/compartido/css/panel.css: .nav-link, .nav-link.selected');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(item.htmlId)b.id=item.htmlId;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        b.appendChild(document.createTextNode(item.etiqueta));
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(item.contadorId){const n=document.createElement('span');n.id=item.contadorId;b.appendChild(document.createTextNode(' '));b.appendChild(n);}
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        nav.appendChild(b);
      }
    }
        
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let seccionActual;
// [BÁSICO] Función/método seleccionar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function seleccionar(id){
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(seccionActual!==id){
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const area=document.querySelector(aplicacion+" > .main");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(area)area.scrollTop=0;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        seccionActual=id;
      }
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      for(const b of nav.querySelectorAll('.nav-link')){
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const actual=b.getAttribute(atributo)===id;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        b.classList.toggle('selected',actual);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(actual)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
      }
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      root.SGAEAnexos?.mostrar(origen,ids.has(id)?id:'');
    }
        
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const app=document.querySelector(aplicacion);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const compacto=()=>window.innerWidth<=900;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const sincronizar=()=>{
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const visible=compacto()?sidebar.classList.contains('show'):!app?.classList.contains('sidebar-hidden');
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      sidebar.inert=!visible;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      toggle.setAttribute('aria-expanded',String(visible));
    };
    // [BÁSICO] Función/método cerrar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    function cerrar(){
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(compacto() && sidebar.contains(document.activeElement))toggle.focus();
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      sidebar.classList.remove('show');sincronizar();
    }
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    nav.addEventListener('click',event=>{
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const b=event.target.closest('.nav-link');
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!b || !nav.contains(b))return;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const id=b.getAttribute(atributo);
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!ids.has(id))return;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(b.tagName==='A')return;  
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      alSeleccionar(id);
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(window.innerWidth<=900)cerrar();
    });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    toggle.setAttribute('aria-controls',sidebar.id||'sgae-sidebar');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(!sidebar.id)sidebar.id='sgae-sidebar';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    sincronizar();
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    toggle.addEventListener('click',()=>{
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(compacto()){sidebar.classList.toggle('show');}
      else app?.classList.toggle('sidebar-hidden');
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      sincronizar();
    });
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.addEventListener('click',event=>{
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(window.innerWidth>900||!sidebar.classList.contains('show'))return;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(event.target===toggle||toggle.contains(event.target)||sidebar.contains(event.target))return;
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      cerrar();
    });
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    document.addEventListener('keydown',event=>{if(event.key==='Escape')cerrar();});
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let eraCompacto=compacto();
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    window.addEventListener('resize',()=>{
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(eraCompacto!==compacto()){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(sidebar.contains(document.activeElement))toggle.focus();
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        sidebar.classList.remove('show');app?.classList.remove('sidebar-hidden');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        eraCompacto=compacto();sincronizar();
      }
    },{passive:true});
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    seleccionar(activo);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return Object.freeze({seleccionar,cerrar,ids:[...ids]});
  }
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  root.SGAENavegacion=Object.freeze({montar});
})(window);
