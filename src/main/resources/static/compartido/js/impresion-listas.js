/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Componentes compartidos: impresion listas. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/compartido/js/impresion-listas.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: esc, norm, VIGENTE, porNombre, abrir, $, visibles, pintar, contar.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > ESTUDIANTES > Listas de estudiantes [listas] | impresion-listas.js
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */



/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE impresion-listas.js
 * Archivo: src/main/resources/static/compartido/js/impresion-listas.js
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * Controller: src/main/java/sgcc/modulos/alumnos/EstudianteController.java
 * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgcc/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java
 * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/jefatura/css/vistas.css
 * CSS: /vistas/secretaria/css/estilos-locales.css
 * CSS: /vistas/secretaria/css/secretaria.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */


(function () {
  'use strict';
  const    
esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // GUÍA: Auxiliar de norm: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Entradas: s.
  const    
norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  // GUÍA: Auxiliar de vigente: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Entradas: e.
  const    
VIGENTE = e => !['cancelada', 'rechazada'].includes(norm(e));
  // GUÍA: Auxiliar de por nombre: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Entradas: a, b.
  const    
porNombre = (a, b) => String(a).localeCompare(String(b), 'es', {numeric: true});

    
// GUÍA: Control de acceso a la interfaz o flujo: abrir. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: {origen = 'SGCC', grupos = [], cargar}.
function abrir({origen = 'SGCC', grupos = [], cargar}) {
    document.getElementById('sgcc-dialogo-listas')?.remove();
    const periodos = [...new Set(grupos.map(g => g.periodo).filter(Boolean))].sort(porNombre).reverse();
    const d = document.createElement('dialog');
    d.id = 'sgcc-dialogo-listas';
    d.className = 'sgcc-dialogo-listas';
    d.innerHTML = SGCCVistaHTML.render("compartido/impresion-listas#abrir-1", [`${periodos.map(p => `<option>${esc(p)}</option>`).join('')}`]);
    document.body.appendChild(d);
    const $ = s => d.querySelector(s);
    if (periodos.length) $('#sdl-periodo').value = periodos[0];

    // GUÍA: Auxiliar de visibles: revisar la transformación de entradas y el resultado utilizado por el módulo.
    const      
visibles = () => {
      const p = $('#sdl-periodo').value, s = $('#sdl-seccion').value, q = norm($('#sdl-texto').value.trim());
      return grupos.filter(g => (!p || g.periodo === p) && (!s || g.seccion === s)
        && (!q || norm([g.actividad, g.grupo, g.turno, g.docente, g.seccion].join(' ')).includes(q)));
    };
    const seleccion = new Set();
    // GUÍA: Prepara la presentación de pintar. Los cambios visuales deben respetar identificadores y datos recibidos.
    // Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
    const      
pintar = () => {
      const p = $('#sdl-periodo').value;
      const secciones = [...new Set(grupos.filter(g => !p || g.periodo === p).map(g => g.seccion))].sort(porNombre);
      const actual = $('#sdl-seccion').value;
      $('#sdl-seccion').innerHTML = '<option value="">Todas</option>' + secciones.map(s => `<option ${s === actual ? 'selected' : ''}>${esc(s)}</option>`).join('');
      const lista = visibles();
      const porSeccion = new Map();
      lista.forEach(g => { if (!porSeccion.has(g.seccion)) porSeccion.set(g.seccion, []); porSeccion.get(g.seccion).push(g); });
      $('#sdl-grupos').innerHTML = lista.length ? [...porSeccion.entries()].sort(([a], [b]) => porNombre(a, b)).map(([sec, gs]) => SGCCVistaHTML.render("compartido/impresion-listas#fragmento-1", [`${esc(sec)}`, `${esc(sec)}`, `${gs.length}`, `${gs.sort((a, b) => porNombre(a.actividad + a.grupo, b.actividad + b.grupo)).map(g => SGCCVistaHTML.render("compartido/impresion-listas#fragmento-2", [`${esc(g.id)}`, `${seleccion.has(String(g.id)) ? 'checked' : ''}`, `${esc(g.actividad)}`, `${esc(g.grupo)}`, `${esc([g.turno, g.docente, g.periodo].filter(Boolean).join(' · '))}`])).join('')}`])).join('') : '<p class="hint">Ningún grupo coincide con la búsqueda.</p>';
      d.querySelectorAll('[data-toda]').forEach(c => {
        const cajas = [...c.closest('fieldset').querySelectorAll('input[value]')];
        c.checked = cajas.length > 0 && cajas.every(x => x.checked);
        c.addEventListener('change', () => { cajas.forEach(x => { x.checked = c.checked; c.checked ? seleccion.add(x.value) : seleccion.delete(x.value); }); contar(); });
      });
      d.querySelectorAll('.sdl-grupo input').forEach(x => x.addEventListener('change', () => {
        x.checked ? seleccion.add(x.value) : seleccion.delete(x.value);
        const toda = x.closest('fieldset').querySelector('[data-toda]');
        toda.checked = [...x.closest('fieldset').querySelectorAll('input[value]')].every(y => y.checked);
        contar();
      }));
      contar();
    };
    // GUÍA: Auxiliar de contar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    const      
contar = () => {
      const n = seleccion.size;
      $('#sdl-cuenta').textContent = n ? `${n} grupo(s) seleccionado(s)` : 'Ningún grupo seleccionado';
      $('#sdl-imprimir').textContent = n ? `Imprimir ${n} lista(s)` : 'Imprimir';
    };
    ['#sdl-periodo', '#sdl-seccion'].forEach(s => $(s).addEventListener('change', pintar));
    $('#sdl-texto').addEventListener('input', pintar);
    d.querySelectorAll('[data-cerrar]').forEach(b => b.addEventListener('click', () => d.close()));
    d.addEventListener('close', () => d.remove());
    d.querySelector('form').addEventListener('submit', async e => {
      e.preventDefault();
      const error = $('#sdl-error');
      const elegidos = grupos.filter(g => seleccion.has(String(g.id)));
      if (!elegidos.length) { error.textContent = 'Marca al menos un grupo.'; error.classList.remove('hidden'); return; }
      $('#sdl-imprimir').disabled = true; $('#sdl-imprimir').textContent = 'Preparando…';
      try {
        const listas = await Promise.all(elegidos.map(async g => [g, await cargar(g.id)]));
        imprimir(origen, listas, {vigentes: $('#sdl-vigentes').checked, firma: $('#sdl-firma').checked});
        d.close();
      } catch (ex) {
        error.textContent = 'No se pudieron consultar las listas: ' + ex.message; error.classList.remove('hidden');
        $('#sdl-imprimir').disabled = false; contar();
      }
    });
    pintar();
    d.showModal();
  }

  /** Hoja vertical: una sección por página, varios grupos por sección, numeración por grupo. */
    
// GUÍA: Auxiliar de imprimir: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: origen, listas, {vigentes, firma}.
function imprimir(origen, listas, {vigentes, firma}) {
    const secciones = new Map();
    listas.forEach(([g, filas]) => { if (!secciones.has(g.seccion)) secciones.set(g.seccion, []); secciones.get(g.seccion).push([g, filas]); });
    const hoy = new Date().toLocaleDateString('es-MX', {year: 'numeric', month: 'long', day: 'numeric'});
    const html = [...secciones.entries()].sort(([a], [b]) => porNombre(a, b)).map(([sec, gs]) => SGCCVistaHTML.render("compartido/impresion-listas#fragmento-3", [`${esc(sec)}`, `${esc(origen)}`, `${esc(hoy)}`, `${gs.map(([g, filas]) => {
        const rows = (filas || []).filter(r => !vigentes || VIGENTE(r.estado)).sort((a, b) => porNombre(a.nombre, b.nombre));
        return SGCCVistaHTML.render("compartido/impresion-listas#fragmento-4", [`${esc(g.actividad)}`, `${esc(g.grupo)}`, `${esc([g.periodo, g.turno, g.docente].filter(Boolean).join(' · '))}`, `${rows.length}`, `${rows.some(r => r.carrera) ? '<th>Carrera</th>' : ''}`, `${firma ? '<th class="firma">Firma</th>' : ''}`, `${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.matricula)}</td><td>${esc(r.nombre)}</td>${rows.some(x => x.carrera) ? `<td>${esc(r.carrera || '')}</td>` : ''}<td>${esc(r.estado)}</td>${firma ? '<td></td>' : ''}</tr>`).join('') || `<tr><td colspan="6">Sin estudiantes${vigentes ? ' vigentes' : ''}.</td></tr>`}`]);
      }).join('')}`])).join('');
    document.getElementById('sgcc-impresion')?.remove();
    const area = document.createElement('div');
    area.id = 'sgcc-impresion';
    area.innerHTML = html;
    document.body.appendChild(area);
    document.body.classList.add('sgcc-imprimiendo');
    // GUÍA: Auxiliar de limpiar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    const      
limpiar = () => { document.body.classList.remove('sgcc-imprimiendo'); area.remove(); window.removeEventListener('afterprint', limpiar); };
    window.addEventListener('afterprint', limpiar);
    window.print(); // El área queda oculta en pantalla; se elimina al terminar de imprimir.
  }

  window.SGCCImprimirListas = {abrir, imprimir};
})();
