// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/tablas-adaptables.js.md

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(() => {
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  'use strict';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const selector = 'table.data-table:not(.ui6-tabla):not(.print-table)';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const excluir = '.sec-print,#sgae-impresion,.print-info,[data-sgae-tabla-fija]';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const hosts = new Set();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const anchos = new WeakMap();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let pendiente = false;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const programar = () => {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); }
  };
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (const e of entries) {
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const ancho = Math.round(e.contentRect.width);
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (anchos.get(e.target) !== ancho) { anchos.set(e.target, ancho); programar(); }
    }
  }) : null;
  // [BÁSICO] Función/método actualizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function actualizar() {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    pendiente = false;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (const h of hosts) if (!h.isConnected) { resize?.unobserve(h); hosts.delete(h); }
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (const tabla of document.querySelectorAll(selector)) {
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (tabla.closest(excluir)) continue;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const host = tabla.parentElement;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (!host) continue;
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      host.classList.add('sgae-tabla-host');
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (!hosts.has(host)) { hosts.add(host); resize?.observe(host); }
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      tabla.classList.add('sgae-tabla-adaptable');
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (!host.clientWidth || !tabla.getClientRects().length) continue;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const encabezado = tabla.tHead?.rows;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const cab = encabezado?.length === 1 ? Array.from(encabezado[0].cells) : [];
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const filas = Array.from(tabla.tBodies).flatMap(b => Array.from(b.rows));
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const simple = cab.length > 0 && cab.every(c => c.colSpan === 1 && c.rowSpan === 1)
        && filas.every(f => Array.from(f.cells).every(c => c.rowSpan === 1)
          && (f.cells.length === cab.length && Array.from(f.cells).every(c => c.colSpan === 1)
            || f.cells.length === 1 && f.cells[0].colSpan === cab.length));
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (!simple) { tabla.classList.remove('sgae-tabla-apilada'); continue; }
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const ancho = host.clientWidth;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const limite = Math.max(440, cab.length * 102);
      // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      for (const fila of filas) {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        Array.from(fila.cells).forEach((c, i) => {
          // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
          const etiqueta = (cab[i]?.textContent || '').trim() || 'Acciones';
          // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
          if (c.colSpan > 1) { c.removeAttribute('data-sgae-columna'); c.setAttribute('data-sgae-ancho-completo',''); }
          else {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            c.setAttribute('data-sgae-columna', etiqueta);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            c.toggleAttribute('data-sgae-ancho-completo', i === 0 || /^(acci[oó]n(?:es)?|opciones)$/i.test(etiqueta));
          }
        });
      }
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      tabla.classList.toggle('sgae-tabla-apilada', ancho < limite);
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (ancho >= limite && (tabla.scrollWidth > ancho + 2 || tabla.getBoundingClientRect().width > ancho + 2)) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        tabla.classList.add('sgae-tabla-apilada');
      }
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      tabla.style.setProperty('--sgae-tabla-columnas', ancho >= 580 ? '2' : '1');
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (!tabla.hasAttribute('role')) tabla.setAttribute('role','table');
      // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      for (const grupo of [tabla.tHead,...tabla.tBodies].filter(Boolean)) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!grupo.hasAttribute('role')) grupo.setAttribute('role','rowgroup');
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (const fila of grupo.rows) {
          // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
          if (!fila.hasAttribute('role')) fila.setAttribute('role','row');
          // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
          for (const celda of fila.cells) if (!celda.hasAttribute('role')) celda.setAttribute('role',celda.tagName === 'TH' ? (grupo === tabla.tHead ? 'columnheader' : 'rowheader') : 'cell');
        }
      }
    }
  }
  // [BÁSICO] Función/método iniciar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function iniciar() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const observer = new MutationObserver(cambios => {
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (cambios.some(c => c.target.parentElement?.closest('table.data-table') ||
        c.target.closest?.('table.data-table') ||
        [...c.addedNodes,...c.removedNodes].some(n => n.nodeType === 1 && (n.matches?.('table.data-table') || n.querySelector?.('table.data-table'))))) programar();
    });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    observer.observe(document.body,{childList:true,subtree:true,characterData:true});
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    window.addEventListener('resize',programar,{passive:true});
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    programar();
  }
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',iniciar,{once:true});
  else iniciar();
})();
