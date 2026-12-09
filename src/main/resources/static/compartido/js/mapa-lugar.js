/*
 * GUÍA SGCC UI13.39 | Construye selectores y vistas de mapa para ubicar lugares, enlaza botones de sede y actualiza puntos. Mantener las claves de ubicación que consume el backend.
 * Ubicación: src/main/resources/static/compartido/js/mapa-lugar.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: esc, listo, punto, insignia, html, vincular, pintar, abrir, selectorMapaHTML.
 */


/* SGCC V20.24 | GUÍA DE EDICIÓN DE COMPONENTE COMPARTIDO
 * Archivo: /compartido/js/mapa-lugar.js
 * MAPA Y SELECTOR GEOGRÁFICO COMPARTIDO; campos de lugar de Jefatura pueden usar este componente. Cambiar la presentación aquí afecta las pantallas consumidoras.
 * No renombres funciones, IDs de DOM ni rutas /api/ si sólo quieres cambiar un texto.
 */


/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE mapa-lugar.js
 * Archivo: src/main/resources/static/compartido/js/mapa-lugar.js
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgcc/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/jefatura/css/vistas.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGCC - mapa-lugar.js | Componente compartido: ver en el mapa dónde está un lugar y la ruta desde la entrada (V20.7).
 * Vista(s): jefe.html (Lugares, formulario de grupo, Horarios y lugar).
 * Depende de: compartido/config.js (MAP_CONFIG, resolvePlaceForMap, stripLocationTag).
 * Es el mismo dibujo que «Cómo llegar» del inicio: imagen del plantel, pin con la letra del edificio y ruta animada.
 *
 *   SGCCMapa.punto('Salón de Danza (Edificio A)')  → {mapa, letra, edificio}
 *   SGCCMapa.html('Salón de Danza (Edificio A)')   → lienzo con la ruta
 *   SGCCMapa.insignia('Salón de Danza (Edificio A)') → círculo azul con «A» (o «—» si no está ubicado)
 *   SGCCMapa.abrir('Salón de Danza (Edificio A)')  → ventana emergente con el mapa
 */
(function () {
  'use strict';
  const    
esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // GUÍA: Auxiliar de listo: revisar la transformación de entradas y el resultado utilizado por el módulo.
  const    
listo = () => typeof MAP_CONFIG !== 'undefined' && typeof resolvePlaceForMap === 'function';

    
// GUÍA: Auxiliar de punto: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: nombreLugar.
function punto(nombreLugar) {
    if (!listo() || !nombreLugar) return {mapa: null, letra: null, edificio: null};
    if(typeof nombreLugar==='object'){
      if(nombreLugar.ambito_espacio==='Externo')return {mapa:'externo',letra:null,edificio:null,exterior:true};
      nombreLugar=nombreLugar.nombre_lugar||'';
    }
    const r = resolvePlaceForMap(String(nombreLugar));
    const mapa = MAP_CONFIG.maps[r.map];
    const edificio = r.building && mapa ? mapa.buildings[r.building] : null;
    return {mapa: r.map, letra: edificio ? r.building : null, edificio, etiquetaMapa: mapa?.label || ''};
  }

    
// GUÍA: Auxiliar de insignia: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: nombreLugar.
function insignia(nombreLugar) {
    const p = punto(nombreLugar);
    return p.letra
      ? `<span class="mapa-insignia ${p.edificio.pending ? 'sin' : ''}" title="${esc(p.edificio.name)}${p.edificio.pending ? ' · Ubicación pendiente' : ''}">${esc(p.edificio.directoryCode?.slice(-2) || p.letra)}</span>`
      : SGCCVistaHTML.render("compartido/mapa-lugar#insignia-1", []);
  }

    
// GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: nombreLugar.
function html(nombreLugar) {
    if (!listo()) return SGCCVistaHTML.render("compartido/mapa-lugar#html-1", []);
    const p = punto(nombreLugar);
    if (!nombreLugar) return SGCCVistaHTML.render("compartido/mapa-lugar#html-2", []);
    if(p.exterior){
      const l=nombreLugar;
      const ubicacion=[l.institucion,l.municipio,l.entidad_federativa,'México'].filter(Boolean).join(', ');
      let mapa='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([l.nombre_lugar,ubicacion,l.direccion_externa].filter(Boolean).join(', '));
      if(l.enlace_mapa){
        try{const u=new URL(l.enlace_mapa);const h=u.hostname.toLowerCase();
          if(u.protocol==='https:'&&!u.username&&(['maps.google.com','maps.app.goo.gl','www.openstreetmap.org','openstreetmap.org'].includes(h)||['google.com','www.google.com'].includes(h)&&u.pathname.startsWith('/maps')))mapa=u.href;
        }catch(_){}
      }
      return SGCCVistaHTML.render("compartido/mapa-lugar#html-3", [`${esc(l.nombre_lugar||'Lugar sin nombre')}`, `${esc(ubicacion||'Ubicación por confirmar')}`, `${l.direccion_externa?`<p>${esc(l.direccion_externa)}</p>`:''}`, `${esc(mapa)}`]);
    }
    const mapa = MAP_CONFIG.maps[p.mapa || 'campus'];
    const e = mapa.entrance;
    let ruta = '', pin = '';
    if (p.edificio && !p.edificio.pending) {
      const puntos = [[e.x, e.y], ...(p.edificio.route || []), (p.edificio.routeEnd || [p.edificio.x, p.edificio.y])].map(([x, y]) => `${x},${y}`).join(' ');
      ruta = `<polyline class="sgcc-ruta-borde" points="${puntos}" vector-effect="non-scaling-stroke"/><polyline class="sgcc-ruta" points="${puntos}" vector-effect="non-scaling-stroke"/>`;
      pin = SGCCVistaHTML.render("compartido/mapa-lugar#html-4", [`${p.edificio.x}`, `${p.edificio.y}`, `${esc(p.edificio.name)}`, `${esc(p.edificio.directoryCode?.slice(-2) || p.letra)}`]);
    }
    const textoLugar=typeof nombreLugar==='object'?nombreLugar.nombre_lugar||'':nombreLugar;
    const nombre = typeof stripLocationTag === 'function' ? stripLocationTag(textoLugar) : textoLugar;
    // UI13.5: los lugares registrados pero pendientes son consultables; no generan una ruta falsa.
    if (p.edificio?.pending) return SGCCVistaHTML.render("compartido/mapa-lugar#html-5", [`${esc(p.edificio.directoryCode)}`, `${esc(p.edificio.name)}`, `${controlesZoomUnidad()}`, `${esc(mapa.image)}`]);
    // Sin punto marcado no se dibuja el plano vacío: solo el aviso para ubicarlo.
    if (!p.edificio) return SGCCVistaHTML.render("compartido/mapa-lugar#html-6", [`${esc(nombre)}`]);
    return SGCCVistaHTML.render("compartido/mapa-lugar#html-7", [`${p.mapa==='unidad' ? SGCCVistaHTML.render("compartido/mapa-lugar#html-8", [`${controlesZoomUnidad()}`]) : ''}`, `${esc(mapa.image)}`, `${esc(mapa.label)}`, `${ruta}`, `${e.x}`, `${e.y}`, `${esc(e.label)}`, `${pin}`, `${p.mapa==='unidad' ? '</div></div>' : ''}`, `${p.edificio
        ? `<strong>Ruta a:</strong> ${esc(nombre)} · ${esc(p.edificio.name)}${mapa.beta ? ' <span class="hint">(mapa ilustrativo)</span>' : ''}${mapa.routeNote ? `<br><span class="hint">${esc(mapa.routeNote)}</span>` : ''}`
        : `<strong>${esc(nombre)}:</strong> sin punto en el mapa. Edítalo en <em>Lugares</em> y elige su ubicación.`}`]);
  }

  /** Dibuja el mapa dentro de un contenedor y lo actualiza cuando cambia el <select> de lugar. */
    
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Grupos y cupos [grupos] | vincular
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de vincular: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Conecta eventos del navegador con acciones.
// Entradas: select, contenedor, textoDe = s => s.selectedOptions[0]?.textContent || ''.
function vincular(select, contenedor, textoDe = s => s.selectedOptions[0]?.textContent || '') {
    if (!select || !contenedor) return;
    // GUÍA: Prepara la presentación de pintar. Los cambios visuales deben respetar identificadores y datos recibidos.
    // Actualiza el marcado del navegador.
    const      
pintar = () => { contenedor.innerHTML = html(select.value ? textoDe(select) : ''); };
    select.addEventListener('change', pintar); pintar();
  }

    
// GUÍA: Control de acceso a la interfaz o flujo: abrir. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: nombreLugar.
function abrir(nombreLugar) {
    document.getElementById('sgcc-mapa-dialogo')?.remove();
    const d = document.createElement('dialog');
    d.id = 'sgcc-mapa-dialogo'; d.className = 'sgcc-mapa-dialogo';
    d.innerHTML = SGCCVistaHTML.render("compartido/mapa-lugar#abrir-1", [`${html(nombreLugar)}`]);
    document.body.appendChild(d);
    d.querySelector('[data-cerrar]').onclick = () => d.close();
    d.addEventListener('close', () => d.remove());
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.showModal();
  }

  // UI13.12: ambos planos utilizan el mismo selector visual. El select oculto
  // conserva la clave técnica para guardar y editar sin modificar SQL.
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Lugares internos [lugares] | selectorMapaHTML
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
  // GUÍA: Consulta o preparación de selector mapa HTML. Revisar los criterios de selección y el resultado que usa la función llamadora.
  // Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
  // Entradas: tipo, valor.
  function selectorMapaHTML(tipo, valor) {
    const mapa = MAP_CONFIG.maps[tipo];
    if (!mapa) return '';
    const unidad=tipo==='unidad';
    const seleccionado = valor?.startsWith(tipo+':') ? valor.slice(tipo.length+1) : '';
    const entradas = Object.entries(mapa.buildings);
    if(unidad) entradas.sort(([,a],[,b])=>a.directoryCode.localeCompare(b.directoryCode));
    const destino=mapa.buildings[seleccionado], e=mapa.entrance;
    const rotulo=(clave,b)=>b.directoryCode||clave;
    // GUÍA: Auxiliar de nombre: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: b.
    const nombre=(b)=>b.name.replace(/^Edificio [A-Z]+'? · /,'');
    const puntos=destino&&!destino.pending?[[e.x,e.y],...(destino.route||[]),destino.routeEnd||[destino.x,destino.y]].map(([x,y])=>`${x},${y}`).join(' '):'';
    const ruta=puntos?SGCCVistaHTML.render("compartido/mapa-lugar#selectorMapaHTML-1", [`${puntos}`, `${puntos}`, `${e.x}`, `${e.y}`, `${esc(e.label)}`]):'';
    const botones = entradas.filter(([,b])=>!b.pending&&Number.isFinite(b.x)&&Number.isFinite(b.y)).map(([clave,b])=>SGCCVistaHTML.render("compartido/mapa-lugar#fragmento-1", [`${tipo}`, `${esc(clave)}`, `${clave===seleccionado}`, `${esc(rotulo(clave,b)+' · '+nombre(b))}`, `${esc(rotulo(clave,b)+' · '+nombre(b))}`, `${b.x}`, `${b.y}`, `${esc(unidad?b.directoryCode.slice(-2):clave)}`])).join('');
    const lista = entradas.map(([clave,b])=>SGCCVistaHTML.render("compartido/mapa-lugar#fragmento-2", [`${tipo}`, `${esc(clave)}`, `${clave===seleccionado}`, `${esc(rotulo(clave,b))}`, `${esc(nombre(b))}`])).join('');
    const otro=unidad?SGCCVistaHTML.render("compartido/mapa-lugar#selectorMapaHTML-2", [`${seleccionado==='*'}`]):'';
    const estado=destino?`<strong>Destino elegido: ${esc(rotulo(seleccionado,destino)+" · "+nombre(destino))}</strong> · `:seleccionado==='*'?'<strong>Otro punto de la Unidad Deportiva (sin ubicar)</strong> · ':'';
    return SGCCVistaHTML.render("compartido/mapa-lugar#selectorMapaHTML-3", [`${unidad?'':'campus-selector'}`, `${unidad?'de la Unidad Deportiva':'del Plantel ITCH'}`, `${controlesZoomUnidad()}`, `${esc(mapa.image)}`, `${unidad?'de la Unidad Deportiva':'del Plantel ITCH'}`, `${ruta}`, `${botones}`, `${lista}`, `${otro}`, `${!seleccionado}`, `${estado}`, `${esc(mapa.routeNote||'Rutas orientativas por el plantel.')}`]);
  }
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Lugares internos [lugares] | selectorUnidadHTML
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
  // GUÍA: Consulta o preparación de selector unidad HTML. Revisar los criterios de selección y el resultado que usa la función llamadora.
  // Entradas: valor.
  function selectorUnidadHTML(valor) { return selectorMapaHTML('unidad',valor); }
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Lugares internos [lugares] | vincularSelectorLugar
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
  // GUÍA: Auxiliar de vincular selector lugar: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
  // Entradas: select, contenedor, nombre, ambito, tipoMapa.
  function vincularSelectorLugar(select, contenedor, nombre, ambito, tipoMapa) {
    if (!select || !contenedor) return;
    // GUÍA: Prepara la presentación de pintar. Los cambios visuales deben respetar identificadores y datos recibidos.
    // Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
    const pintar=()=>{
      if(ambito?.value==='Externo') { contenedor.innerHTML=SGCCVistaHTML.render("compartido/mapa-lugar#pintar-1", []); return; }
      const elegido=select.value;
      // UI13.11: mostrar exclusivamente el plano elegido; nunca concatenar dos mapas.
      const tipo=tipoMapa ? tipoMapa.value : (elegido.startsWith('campus:')?'campus':'unidad');
      if(tipoMapa) select.disabled=!tipo;
      if(tipo==='unidad'||tipo==='campus') {
        // Mantener ampliación y desplazamiento al elegir otro punto del mismo plano.
        const anterior=contenedor.querySelector('.ud-map-zoom select');
        const vista=contenedor.querySelector('.ud-map-viewport');
        const zoom=anterior?.value, left=vista?.scrollLeft, top=vista?.scrollTop;
        const lista=contenedor.querySelector('.ud-selector-list'), scrollLista=lista?.scrollTop;
        contenedor.innerHTML=selectorMapaHTML(tipo,elegido);
        const nuevo=contenedor.querySelector('.ud-map-zoom select');
        if(nuevo && ['100','150','200'].includes(zoom)){
          nuevo.value=zoom; zoomUnidadDeportiva(nuevo);
          const vp=contenedor.querySelector('.ud-map-viewport');
          if(vp) {vp.scrollLeft=left||0;vp.scrollTop=top||0;}
        }
        const nuevaLista=contenedor.querySelector('.ud-selector-list');if(nuevaLista)nuevaLista.scrollTop=scrollLista||0;
      } else contenedor.innerHTML=SGCCVistaHTML.render("compartido/mapa-lugar#pintar-2", []);
    };
    contenedor.addEventListener('click', e=>{
      const boton=e.target.closest('[data-ud-point]');
      if(!boton || select.disabled || ambito?.value==='Externo')return;
      const valor=boton.dataset.udPoint;
      if(valor && tipoMapa && !valor.startsWith(tipoMapa.value+':'))return;
      if(valor && !Array.from(select.options).some(o=>o.value===valor))return;
      const clase=boton.classList.contains('ud-selector-pin')?'ud-selector-pin':boton.classList.contains('ud-selector-item')?'ud-selector-item':'ud-selector-extra';
      select.value=valor;
      select.dispatchEvent(new Event('change',{bubbles:true}));
      contenedor.querySelector(`.${clase}[data-ud-point="${valor}"]`)?.focus({preventScroll:true});
    });
    select.addEventListener('change',pintar);
    // Cambiar de sede limpia el punto anterior para impedir un vínculo cruzado.
    tipoMapa?.addEventListener('change',()=>{
      select.innerHTML=mapPointOptionsHTML('',tipoMapa.value);
      select.value='';
      select.dispatchEvent(new Event('change',{bubbles:true}));
    });
    // El cambio de ámbito se controla desde Jefatura para que el selector no aparezca en externos.
    contenedor.sgccActualizarSelector=pintar;
    pintar();
  }
  // UI13.13: los dos botones reemplazan visualmente el desplegable de sede.
  // El valor técnico sigue en edit-map-type. Pulsar la sede activa no borra el destino.
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Lugares internos [lugares] | vincularBotonesSede
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
  // GUÍA: Auxiliar de vincular botones sede: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Conecta eventos del navegador con acciones. Busca elementos: [data-map-type].
  // Entradas: tipo, grupo.
  function vincularBotonesSede(tipo, grupo) {
    if (!tipo || !grupo) return;
    const botones=Array.from(grupo.querySelectorAll('[data-map-type]'));
    // GUÍA: Operación de actualizar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    const actualizar=()=>botones.forEach(b=>{
      b.setAttribute('aria-pressed',String(b.dataset.mapType===tipo.value));
      b.disabled=tipo.disabled;
    });
    botones.forEach(b=>b.addEventListener('click',()=>{
      if(tipo.disabled || tipo.value===b.dataset.mapType) return;
      tipo.value=b.dataset.mapType;
      tipo.dispatchEvent(new Event('change',{bubbles:true}));
    }));
    tipo.addEventListener('change',actualizar);
    grupo.sgccActualizarSede=actualizar;
    actualizar();
  }
  window.SGCCMapa = {punto, insignia, html, vincular, abrir, selectorUnidadHTML, selectorMapaHTML, vincularSelectorLugar, vincularBotonesSede};
})();
