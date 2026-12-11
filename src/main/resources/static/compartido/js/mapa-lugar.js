// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/mapa-lugar.js.md





// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(function () {
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  'use strict';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Prepara un valor llamado esc; se reutiliza en las instrucciones siguientes.
esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
listo = () => typeof MAP_CONFIG !== 'undefined' && typeof resolvePlaceForMap === 'function';

    
// [BÁSICO] Función/método punto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function punto(nombreLugar) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!listo() || !nombreLugar) return {mapa: null, letra: null, edificio: null};
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(typeof nombreLugar==='object'){
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(nombreLugar.ambito_espacio==='Externo')return {mapa:'externo',letra:null,edificio:null,exterior:true};
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      nombreLugar=nombreLugar.nombre_lugar||'';
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r = resolvePlaceForMap(String(nombreLugar));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const mapa = MAP_CONFIG.maps[r.map];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const edificio = r.building && mapa ? mapa.buildings[r.building] : null;
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return {mapa: r.map, letra: edificio ? r.building : null, edificio, etiquetaMapa: mapa?.label || ''};
  }

    
// [BÁSICO] Función/método insignia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function insignia(nombreLugar) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const p = punto(nombreLugar);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return p.letra
      ? `<span class="mapa-insignia ${p.edificio.pending ? 'sin' : ''}" title="${esc(p.edificio.name)}${p.edificio.pending ? ' · Ubicación pendiente' : ''}">${esc(p.edificio.directoryCode?.slice(-2) || p.letra)}</span>`
      : SGAEVistaHTML.render("compartido/mapa-lugar#insignia-1", []);
  }

    
// [BÁSICO] Función/método html: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function html(nombreLugar) {
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
    if (!listo()) return SGAEVistaHTML.render("compartido/mapa-lugar#html-1", []);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const p = punto(nombreLugar);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
    if (!nombreLugar) return SGAEVistaHTML.render("compartido/mapa-lugar#html-2", []);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(p.exterior){
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const l=nombreLugar;
      // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const ubicacion=[l.institucion,l.municipio,l.entidad_federativa,'México'].filter(Boolean).join(', ');
      // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      let mapa='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([l.nombre_lugar,ubicacion,l.direccion_externa].filter(Boolean).join(', '));
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(l.enlace_mapa){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        try{const u=new URL(l.enlace_mapa);const h=u.hostname.toLowerCase();
          // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
          if(u.protocol==='https:'&&!u.username&&(['maps.google.com','maps.app.goo.gl','www.openstreetmap.org','openstreetmap.org'].includes(h)||['google.com','www.google.com'].includes(h)&&u.pathname.startsWith('/maps')))mapa=u.href;
        }catch(_){}
      }
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      return SGAEVistaHTML.render("compartido/mapa-lugar#html-3", [`${esc(l.nombre_lugar||'Lugar sin nombre')}`, `${esc(ubicacion||'Ubicación por confirmar')}`, `${l.direccion_externa?`<p>${esc(l.direccion_externa)}</p>`:''}`, `${esc(mapa)}`]);
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const mapa = MAP_CONFIG.maps[p.mapa || 'campus'];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const e = mapa.entrance;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let ruta = '', pin = '';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (p.edificio && !p.edificio.pending) {
      // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const puntos = [[e.x, e.y], ...(p.edificio.route || []), (p.edificio.routeEnd || [p.edificio.x, p.edificio.y])].map(([x, y]) => `${x},${y}`).join(' ');
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      ruta = `<polyline class="sgae-ruta-borde" points="${puntos}" vector-effect="non-scaling-stroke"/><polyline class="sgae-ruta" points="${puntos}" vector-effect="non-scaling-stroke"/>`;
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
      pin = SGAEVistaHTML.render("compartido/mapa-lugar#html-4", [`${p.edificio.x}`, `${p.edificio.y}`, `${esc(p.edificio.name)}`, `${esc(p.edificio.directoryCode?.slice(-2) || p.letra)}`]);
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const textoLugar=typeof nombreLugar==='object'?nombreLugar.nombre_lugar||'':nombreLugar;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const nombre = typeof stripLocationTag === 'function' ? stripLocationTag(textoLugar) : textoLugar;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
    if (p.edificio?.pending) return SGAEVistaHTML.render("compartido/mapa-lugar#html-5", [`${esc(p.edificio.directoryCode)}`, `${esc(p.edificio.name)}`, `${controlesZoomUnidad()}`, `${esc(mapa.image)}`]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
    if (!p.edificio) return SGAEVistaHTML.render("compartido/mapa-lugar#html-6", [`${esc(nombre)}`]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("compartido/mapa-lugar#html-7", [`${p.mapa==='unidad' ? SGAEVistaHTML.render("compartido/mapa-lugar#html-8", [`${controlesZoomUnidad()}`]) : ''}`, `${esc(mapa.image)}`, `${esc(mapa.label)}`, `${ruta}`, `${e.x}`, `${e.y}`, `${esc(e.label)}`, `${pin}`, `${p.mapa==='unidad' ? '</div></div>' : ''}`, `${p.edificio
        ? `<strong>Ruta a:</strong> ${esc(nombre)} · ${esc(p.edificio.name)}${mapa.beta ? ' <span class="hint">(mapa ilustrativo)</span>' : ''}${mapa.routeNote ? `<br><span class="hint">${esc(mapa.routeNote)}</span>` : ''}`
        : `<strong>${esc(nombre)}:</strong> sin punto en el mapa. Edítalo en <em>Lugares</em> y elige su ubicación.`}`]);
  }

    
// [BÁSICO] Función/método vincular: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function vincular(select, contenedor, textoDe = s => s.selectedOptions[0]?.textContent || '') {
    // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecut…
    if (!select || !contenedor) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
pintar = () => { contenedor.innerHTML = html(select.value ? textoDe(select) : ''); };
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    select.addEventListener('change', pintar); pintar();
  }

    
// [BÁSICO] Función/método abrir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function abrir(nombreLugar) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('sgae-mapa-dialogo')?.remove();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const d = document.createElement('dialog');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    d.id = 'sgae-mapa-dialogo'; d.className = 'sgae-mapa-dialogo';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    d.innerHTML = SGAEVistaHTML.render("compartido/mapa-lugar#abrir-1", [`${html(nombreLugar)}`]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.body.appendChild(d);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    d.querySelector('[data-cerrar]').onclick = () => d.close();
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    d.addEventListener('close', () => d.remove());
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    d.showModal();
  }

  // [BÁSICO] Función/método selectorMapaHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function selectorMapaHTML(tipo, valor) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const mapa = MAP_CONFIG.maps[tipo];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!mapa) return '';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const unidad=tipo==='unidad';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const seleccionado = valor?.startsWith(tipo+':') ? valor.slice(tipo.length+1) : '';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const entradas = Object.entries(mapa.buildings);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(unidad) entradas.sort(([,a],[,b])=>a.directoryCode.localeCompare(b.directoryCode));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const destino=mapa.buildings[seleccionado], e=mapa.entrance;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rotulo=(clave,b)=>b.directoryCode||clave;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const nombre=(b)=>b.name.replace(/^Edificio [A-Z]+'? · /,'');
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const puntos=destino&&!destino.pending?[[e.x,e.y],...(destino.route||[]),destino.routeEnd||[destino.x,destino.y]].map(([x,y])=>`${x},${y}`).join(' '):'';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const ruta=puntos?SGAEVistaHTML.render("compartido/mapa-lugar#selectorMapaHTML-1", [`${puntos}`, `${puntos}`, `${e.x}`, `${e.y}`, `${esc(e.label)}`]):'';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const botones = entradas.filter(([,b])=>!b.pending&&Number.isFinite(b.x)&&Number.isFinite(b.y)).map(([clave,b])=>SGAEVistaHTML.render("compartido/mapa-lugar#fragmento-1", [`${tipo}`, `${esc(clave)}`, `${clave===seleccionado}`, `${esc(rotulo(clave,b)+' · '+nombre(b))}`, `${esc(rotulo(clave,b)+' · '+nombre(b))}`, `${b.x}`, `${b.y}`, `${esc(unidad?b.directoryCode.slice(-2):clave)}`])).join('');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const lista = entradas.map(([clave,b])=>SGAEVistaHTML.render("compartido/mapa-lugar#fragmento-2", [`${tipo}`, `${esc(clave)}`, `${clave===seleccionado}`, `${esc(rotulo(clave,b))}`, `${esc(nombre(b))}`])).join('');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const otro=unidad?SGAEVistaHTML.render("compartido/mapa-lugar#selectorMapaHTML-2", [`${seleccionado==='*'}`]):'';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const estado=destino?`<strong>Destino elegido: ${esc(rotulo(seleccionado,destino)+" · "+nombre(destino))}</strong> · `:seleccionado==='*'?'<strong>Otro punto de la Unidad Deportiva (sin ubicar)</strong> · ':'';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("compartido/mapa-lugar#selectorMapaHTML-3", [`${unidad?'':'campus-selector'}`, `${unidad?'de la Unidad Deportiva':'del Plantel ITCH'}`, `${controlesZoomUnidad()}`, `${esc(mapa.image)}`, `${unidad?'de la Unidad Deportiva':'del Plantel ITCH'}`, `${ruta}`, `${botones}`, `${lista}`, `${otro}`, `${!seleccionado}`, `${estado}`, `${esc(mapa.routeNote||'Rutas orientativas por el plantel.')}`]);
  }
  // [BÁSICO] Función/método selectorUnidadHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  function selectorUnidadHTML(valor) { return selectorMapaHTML('unidad',valor); }
  // [BÁSICO] Función/método vincularSelectorLugar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function vincularSelectorLugar(select, contenedor, nombre, ambito, tipoMapa) {
    // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecut…
    if (!select || !contenedor) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const pintar=()=>{
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
      if(ambito?.value==='Externo') { contenedor.innerHTML=SGAEVistaHTML.render("compartido/mapa-lugar#pintar-1", []); return; }
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const elegido=select.value;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const tipo=tipoMapa ? tipoMapa.value : (elegido.startsWith('campus:')?'campus':'unidad');
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(tipoMapa) select.disabled=!tipo;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(tipo==='unidad'||tipo==='campus') {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const anterior=contenedor.querySelector('.ud-map-zoom select');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const vista=contenedor.querySelector('.ud-map-viewport');
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const zoom=anterior?.value, left=vista?.scrollLeft, top=vista?.scrollTop;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const lista=contenedor.querySelector('.ud-selector-list'), scrollLista=lista?.scrollTop;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        contenedor.innerHTML=selectorMapaHTML(tipo,elegido);
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const nuevo=contenedor.querySelector('.ud-map-zoom select');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(nuevo && ['100','150','200'].includes(zoom)){
          // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
          nuevo.value=zoom; zoomUnidadDeportiva(nuevo);
          // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
          const vp=contenedor.querySelector('.ud-map-viewport');
          // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
          if(vp) {vp.scrollLeft=left||0;vp.scrollTop=top||0;}
        }
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const nuevaLista=contenedor.querySelector('.ud-selector-list');if(nuevaLista)nuevaLista.scrollTop=scrollLista||0;
      } else contenedor.innerHTML=SGAEVistaHTML.render("compartido/mapa-lugar#pintar-2", []);
    };
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    contenedor.addEventListener('click', e=>{
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const boton=e.target.closest('[data-ud-point]');
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!boton || select.disabled || ambito?.value==='Externo')return;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const valor=boton.dataset.udPoint;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(valor && tipoMapa && !valor.startsWith(tipoMapa.value+':'))return;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(valor && !Array.from(select.options).some(o=>o.value===valor))return;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const clase=boton.classList.contains('ud-selector-pin')?'ud-selector-pin':boton.classList.contains('ud-selector-item')?'ud-selector-item':'ud-selector-extra';
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      select.value=valor;
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      select.dispatchEvent(new Event('change',{bubbles:true}));
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
      contenedor.querySelector(`.${clase}[data-ud-point="${valor}"]`)?.focus({preventScroll:true});
    });
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    select.addEventListener('change',pintar);
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    tipoMapa?.addEventListener('change',()=>{
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
      select.innerHTML=mapPointOptionsHTML('',tipoMapa.value);
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      select.value='';
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      select.dispatchEvent(new Event('change',{bubbles:true}));
    });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    contenedor.sgaeActualizarSelector=pintar;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    pintar();
  }
  // [BÁSICO] Función/método vincularBotonesSede: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function vincularBotonesSede(tipo, grupo) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!tipo || !grupo) return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const botones=Array.from(grupo.querySelectorAll('[data-map-type]'));
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const actualizar=()=>botones.forEach(b=>{
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      b.setAttribute('aria-pressed',String(b.dataset.mapType===tipo.value));
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      b.disabled=tipo.disabled;
    });
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    botones.forEach(b=>b.addEventListener('click',()=>{
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(tipo.disabled || tipo.value===b.dataset.mapType) return;
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      tipo.value=b.dataset.mapType;
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      tipo.dispatchEvent(new Event('change',{bubbles:true}));
    }));
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    tipo.addEventListener('change',actualizar);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    grupo.sgaeActualizarSede=actualizar;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    actualizar();
  }
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  window.SGAEMapa = {punto, insignia, html, vincular, abrir, selectorUnidadHTML, selectorMapaHTML, vincularSelectorLugar, vincularBotonesSede};
})();
