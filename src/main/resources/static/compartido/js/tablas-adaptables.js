/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/tablas-adaptables.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: tablas adaptables. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L28–30 | Función programar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: requestAnimationFrame | controles/rutas:
 * L38–87 | Función actualizar | Interviene en una modificación; revise qué datos recibe y a dónde los envía. | Entradas: | llamadas: resize?.unobserve, hosts.delete, document.querySelectorAll, tabla.closest, host.classList.add, hosts.has, hosts.add, resize?.observe, tabla.classList.add, tabla.getClientRects, Array.from, Array.from(tabla.tBodies).flatMap | controles/rutas:
 * L90–99 | Función iniciar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: cambios.some, c.target.parentElement?.closest, c.target.closest, [...c.addedNodes,...c.removedNodes].some, n.matches, n.querySelector, programar, observer.observe, window.addEventListener | controles/rutas: table.data-table, resize
 */

/* UI7 | Presentación compartida. No modifica el contenido ni los eventos.
 * Una tabla se adapta al ancho de SU contenedor (incluido menú lateral y modal),
 * no al ancho de la ventana. En listados densos cada registro conserva todas
 * sus celdas con la etiqueta correspondiente. Los reportes impresos se excluyen.
 */
(() => {
  'use strict';
  const selector = 'table.data-table:not(.ui6-tabla):not(.print-table)';
  const excluir = '.sec-print,#sgae-impresion,.print-info,[data-sgae-tabla-fija]';
  const hosts = new Set();
  const anchos = new WeakMap();
  let pendiente = false;
  // GUÍA: Auxiliar de programar: revisar la transformación de entradas y el resultado utilizado por el módulo.
  const programar = () => {
    if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); }
  };
  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
    for (const e of entries) {
      const ancho = Math.round(e.contentRect.width);
      if (anchos.get(e.target) !== ancho) { anchos.set(e.target, ancho); programar(); }
    }
  }) : null;
  // GUÍA: Operación de actualizar. Revisar sus entradas y las comprobaciones que preceden a la operación.
  function actualizar() {
    pendiente = false;
    for (const h of hosts) if (!h.isConnected) { resize?.unobserve(h); hosts.delete(h); }
    for (const tabla of document.querySelectorAll(selector)) {
      if (tabla.closest(excluir)) continue;
      const host = tabla.parentElement;
      if (!host) continue;
      host.classList.add('sgae-tabla-host');
      if (!hosts.has(host)) { hosts.add(host); resize?.observe(host); }
      tabla.classList.add('sgae-tabla-adaptable');
      if (!host.clientWidth || !tabla.getClientRects().length) continue;
      const encabezado = tabla.tHead?.rows;
      const cab = encabezado?.length === 1 ? Array.from(encabezado[0].cells) : [];
      const filas = Array.from(tabla.tBodies).flatMap(b => Array.from(b.rows));
      // No romper encabezados agrupados ni matrices con celdas combinadas reales.
      const simple = cab.length > 0 && cab.every(c => c.colSpan === 1 && c.rowSpan === 1)
        && filas.every(f => Array.from(f.cells).every(c => c.rowSpan === 1)
          && (f.cells.length === cab.length && Array.from(f.cells).every(c => c.colSpan === 1)
            || f.cells.length === 1 && f.cells[0].colSpan === cab.length));
      if (!simple) { tabla.classList.remove('sgae-tabla-apilada'); continue; }
      const ancho = host.clientWidth;
      const limite = Math.max(440, cab.length * 102);
      for (const fila of filas) {
        Array.from(fila.cells).forEach((c, i) => {
          const etiqueta = (cab[i]?.textContent || '').trim() || 'Acciones';
          if (c.colSpan > 1) { c.removeAttribute('data-sgae-columna'); c.setAttribute('data-sgae-ancho-completo',''); }
          else {
            c.setAttribute('data-sgae-columna', etiqueta);
            c.toggleAttribute('data-sgae-ancho-completo', i === 0 || /^(acci[oó]n(?:es)?|opciones)$/i.test(etiqueta));
          }
        });
      }
      // En escritorio se conserva la tabla de Grupos y cupos. Si un listado
      // resulta aún más ancho por controles largos, se usa el modo por registros.
      tabla.classList.toggle('sgae-tabla-apilada', ancho < limite);
      if (ancho >= limite && (tabla.scrollWidth > ancho + 2 || tabla.getBoundingClientRect().width > ancho + 2)) {
        tabla.classList.add('sgae-tabla-apilada');
      }
      tabla.style.setProperty('--sgae-tabla-columnas', ancho >= 580 ? '2' : '1');
      // Mantener semántica cuando CSS usa display:grid/block.
      if (!tabla.hasAttribute('role')) tabla.setAttribute('role','table');
      for (const grupo of [tabla.tHead,...tabla.tBodies].filter(Boolean)) {
        if (!grupo.hasAttribute('role')) grupo.setAttribute('role','rowgroup');
        for (const fila of grupo.rows) {
          if (!fila.hasAttribute('role')) fila.setAttribute('role','row');
          for (const celda of fila.cells) if (!celda.hasAttribute('role')) celda.setAttribute('role',celda.tagName === 'TH' ? (grupo === tabla.tHead ? 'columnheader' : 'rowheader') : 'cell');
        }
      }
    }
  }
  // GUÍA: Prepara el módulo al comenzar: revisar el orden de carga y las dependencias que se inicializan aquí.
  // Conecta eventos del navegador con acciones. Busca elementos: table.data-table.
  function iniciar() {
    const observer = new MutationObserver(cambios => {
      if (cambios.some(c => c.target.parentElement?.closest('table.data-table') ||
        c.target.closest?.('table.data-table') ||
        [...c.addedNodes,...c.removedNodes].some(n => n.nodeType === 1 && (n.matches?.('table.data-table') || n.querySelector?.('table.data-table'))))) programar();
    });
    observer.observe(document.body,{childList:true,subtree:true,characterData:true});
    window.addEventListener('resize',programar,{passive:true});
    programar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',iniciar,{once:true});
  else iniciar();
})();
