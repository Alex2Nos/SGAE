/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: mapa lugar. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/compartido/pestanas/plantillas/mapa-lugar.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   esc, listo, punto, insignia, html, vincular
 *   pintar, abrir, selectorMapaHTML, rotulo, nombre, selectorUnidadHTML
 *   vincularSelectorLugar, vincularBotonesSede, actualizar
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   sgae-mapa-dialogo, [data-cerrar], .ud-map-zoom select, .ud-map-viewport
 *   .ud-selector-list, [data-map-type]
 */


/* SGAE V20.24 | GUÍA DE EDICIÓN DE COMPONENTE COMPARTIDO
 * Archivo: /compartido/js/mapa-lugar.js
 * MAPA Y SELECTOR GEOGRÁFICO COMPARTIDO; campos de lugar de Jefatura pueden usar este componente. Cambiar la presentación aquí afecta las pantallas consumidoras.
 * No renombres funciones, IDs de DOM ni rutas /api/ si sólo quieres cambiar un texto.
 */


/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE mapa-lugar.js
 * Archivo: src/main/resources/static/compartido/js/mapa-lugar.js
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/jefatura/css/vistas.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - mapa-lugar.js | Componente compartido: ver en el mapa dónde está un lugar y la ruta desde la entrada (V20.7).
 * Vista(s): jefe.html (Lugares, formulario de grupo, Horarios y lugar).
 * Depende de: compartido/config.js (MAP_CONFIG, resolvePlaceForMap, stripLocationTag).
 * Es el mismo dibujo que «Cómo llegar» del inicio: imagen del plantel, pin con la letra del edificio y ruta animada.
 *
 *   SGAEMapa.punto('Salón de Danza (Edificio A)')  → {mapa, letra, edificio}
 *   SGAEMapa.html('Salón de Danza (Edificio A)')   → lienzo con la ruta
 *   SGAEMapa.insignia('Salón de Danza (Edificio A)') → círculo azul con «A» (o «—» si no está ubicado)
 *   SGAEMapa.abrir('Salón de Danza (Edificio A)')  → ventana emergente con el mapa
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
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: nombreLugar.
function insignia(nombreLugar) {
    const p = punto(nombreLugar);
    return p.letra
      ? SGAEVistaHTML.render("compartido/mapa-lugar#html-local-1", [`${p.edificio.pending ? 'sin' : ''}`, `${esc(p.edificio.name)}`, `${p.edificio.pending ? ' · Ubicación pendiente' : ''}`, `${esc(p.edificio.directoryCode?.slice(-2) || p.letra)}`])
      : SGAEVistaHTML.render("compartido/mapa-lugar#insignia-1", []);
  }

    
// GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: nombreLugar.
function html(nombreLugar) {
    if (!listo()) return SGAEVistaHTML.render("compartido/mapa-lugar#html-1", []);
    const p = punto(nombreLugar);
    if (!nombreLugar) return SGAEVistaHTML.render("compartido/mapa-lugar#html-2", []);
    if(p.exterior){
      const l=nombreLugar;
      const ubicacion=[l.institucion,l.municipio,l.entidad_federativa,'México'].filter(Boolean).join(', ');
      let mapa='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([l.nombre_lugar,ubicacion,l.direccion_externa].filter(Boolean).join(', '));
      if(l.enlace_mapa){
        try{const u=new URL(l.enlace_mapa);const h=u.hostname.toLowerCase();
          if(u.protocol==='https:'&&!u.username&&(['maps.google.com','maps.app.goo.gl','www.openstreetmap.org','openstreetmap.org'].includes(h)||['google.com','www.google.com'].includes(h)&&u.pathname.startsWith('/maps')))mapa=u.href;
        }catch(_){}
      }
      return SGAEVistaHTML.render("compartido/mapa-lugar#html-3", [`${esc(l.nombre_lugar||'Lugar sin nombre')}`, `${esc(ubicacion||'Ubicación por confirmar')}`, `${l.direccion_externa?SGAEVistaHTML.render("compartido/mapa-lugar#html-local-2", [`${esc(l.direccion_externa)}`]):''}`, `${esc(mapa)}`]);
    }
    const mapa = MAP_CONFIG.maps[p.mapa || 'campus'];
    const e = mapa.entrance;
    let ruta = '', pin = '';
    if (p.edificio && !p.edificio.pending) {
      const puntos = [[e.x, e.y], ...(p.edificio.route || []), (p.edificio.routeEnd || [p.edificio.x, p.edificio.y])].map(([x, y]) => `${x},${y}`).join(' ');
      ruta = SGAEVistaHTML.render("compartido/mapa-lugar#html-local-3", [`${puntos}`, `${puntos}`]);
      pin = SGAEVistaHTML.render("compartido/mapa-lugar#html-4", [`${p.edificio.x}`, `${p.edificio.y}`, `${esc(p.edificio.name)}`, `${esc(p.edificio.directoryCode?.slice(-2) || p.letra)}`]);
    }
    const textoLugar=typeof nombreLugar==='object'?nombreLugar.nombre_lugar||'':nombreLugar;
    const nombre = typeof stripLocationTag === 'function' ? stripLocationTag(textoLugar) : textoLugar;
    // UI13.5: los lugares registrados pero pendientes son consultables; no generan una ruta falsa.
    if (p.edificio?.pending) return SGAEVistaHTML.render("compartido/mapa-lugar#html-5", [`${esc(p.edificio.directoryCode)}`, `${esc(p.edificio.name)}`, `${controlesZoomUnidad()}`, `${esc(mapa.image)}`]);
    // Sin punto marcado no se dibuja el plano vacío: solo el aviso para ubicarlo.
    if (!p.edificio) return SGAEVistaHTML.render("compartido/mapa-lugar#html-6", [`${esc(nombre)}`]);
    return SGAEVistaHTML.render("compartido/mapa-lugar#html-7", [`${p.mapa==='unidad' ? SGAEVistaHTML.render("compartido/mapa-lugar#html-8", [`${controlesZoomUnidad()}`]) : ''}`, `${esc(mapa.image)}`, `${esc(mapa.label)}`, `${ruta}`, `${e.x}`, `${e.y}`, `${esc(e.label)}`, `${pin}`, `${p.mapa==='unidad' ? '</div></div>' : ''}`, `${p.edificio
        ? SGAEVistaHTML.render("compartido/mapa-lugar#html-local-4", [`${esc(nombre)}`, `${esc(p.edificio.name)}`, `${mapa.beta ? ' <span class="hint">(mapa ilustrativo)</span>' : ''}`, `${mapa.routeNote ? SGAEVistaHTML.render("compartido/mapa-lugar#html-local-5", [`${esc(mapa.routeNote)}`]) : ''}`])
        : SGAEVistaHTML.render("compartido/mapa-lugar#html-local-6", [`${esc(nombre)}`])}`]);
  }

  /** Dibuja el mapa dentro de un contenedor y lo actualiza cuando cambia el <select> de lugar. */
    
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
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: nombreLugar.
function abrir(nombreLugar) {
    document.getElementById('sgae-mapa-dialogo')?.remove();
    const d = document.createElement('dialog');
    d.id = 'sgae-mapa-dialogo'; d.className = 'sgae-mapa-dialogo';
    d.innerHTML = SGAEVistaHTML.render("compartido/mapa-lugar#abrir-1", [`${html(nombreLugar)}`]);
    document.body.appendChild(d);
    d.querySelector('[data-cerrar]').onclick = () => d.close();
    d.addEventListener('close', () => d.remove());
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.showModal();
  }

  // UI13.12: ambos planos utilizan el mismo selector visual. El select oculto
  // conserva la clave técnica para guardar y editar sin modificar SQL.
  // GUÍA: Consulta o preparación de selector mapa HTML. Revisar los criterios de selección y el resultado que usa la función llamadora.
  // Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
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
    const ruta=puntos?SGAEVistaHTML.render("compartido/mapa-lugar#selectorMapaHTML-1", [`${puntos}`, `${puntos}`, `${e.x}`, `${e.y}`, `${esc(e.label)}`]):'';
    const botones = entradas.filter(([,b])=>!b.pending&&Number.isFinite(b.x)&&Number.isFinite(b.y)).map(([clave,b])=>SGAEVistaHTML.render("compartido/mapa-lugar#fragmento-1", [`${tipo}`, `${esc(clave)}`, `${clave===seleccionado}`, `${esc(rotulo(clave,b)+' · '+nombre(b))}`, `${esc(rotulo(clave,b)+' · '+nombre(b))}`, `${b.x}`, `${b.y}`, `${esc(unidad?b.directoryCode.slice(-2):clave)}`])).join('');
    const lista = entradas.map(([clave,b])=>SGAEVistaHTML.render("compartido/mapa-lugar#fragmento-2", [`${tipo}`, `${esc(clave)}`, `${clave===seleccionado}`, `${esc(rotulo(clave,b))}`, `${esc(nombre(b))}`])).join('');
    const otro=unidad?SGAEVistaHTML.render("compartido/mapa-lugar#selectorMapaHTML-2", [`${seleccionado==='*'}`]):'';
    const estado=destino?SGAEVistaHTML.render("compartido/mapa-lugar#html-local-7", [`${esc(rotulo(seleccionado,destino)+" · "+nombre(destino))}`]):seleccionado==='*'?'<strong>Otro punto de la Unidad Deportiva (sin ubicar)</strong> · ':'';
    return SGAEVistaHTML.render("compartido/mapa-lugar#selectorMapaHTML-3", [`${unidad?'':'campus-selector'}`, `${unidad?'de la Unidad Deportiva':'del Plantel ITCH'}`, `${controlesZoomUnidad()}`, `${esc(mapa.image)}`, `${unidad?'de la Unidad Deportiva':'del Plantel ITCH'}`, `${ruta}`, `${botones}`, `${lista}`, `${otro}`, `${!seleccionado}`, `${estado}`, `${esc(mapa.routeNote||'Rutas orientativas por el plantel.')}`]);
  }
  // GUÍA: Consulta o preparación de selector unidad HTML. Revisar los criterios de selección y el resultado que usa la función llamadora.
  // Entradas: valor.
  function selectorUnidadHTML(valor) { return selectorMapaHTML('unidad',valor); }
  // GUÍA: Auxiliar de vincular selector lugar: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
  // Entradas: select, contenedor, nombre, ambito, tipoMapa.
  function vincularSelectorLugar(select, contenedor, nombre, ambito, tipoMapa) {
    if (!select || !contenedor) return;
    // GUÍA: Prepara la presentación de pintar. Los cambios visuales deben respetar identificadores y datos recibidos.
    // Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
    const pintar=()=>{
      if(ambito?.value==='Externo') { contenedor.innerHTML=SGAEVistaHTML.render("compartido/mapa-lugar#pintar-1", []); return; }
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
      } else contenedor.innerHTML=SGAEVistaHTML.render("compartido/mapa-lugar#pintar-2", []);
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
    contenedor.sgaeActualizarSelector=pintar;
    pintar();
  }
  // UI13.13: los dos botones reemplazan visualmente el desplegable de sede.
  // El valor técnico sigue en edit-map-type. Pulsar la sede activa no borra el destino.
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
    grupo.sgaeActualizarSede=actualizar;
    actualizar();
  }
  window.SGAEMapa = {punto, insignia, html, vincular, abrir, selectorUnidadHTML, selectorMapaHTML, vincularSelectorLugar, vincularBotonesSede};
})();
