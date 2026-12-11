// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/impresion-listas.js.md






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
// [BÁSICO] Prepara un valor llamado norm; se reutiliza en las instrucciones siguientes.
norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
VIGENTE = e => !['cancelada', 'rechazada'].includes(norm(e));
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Prepara un valor llamado porNombre; se reutiliza en las instrucciones siguientes.
porNombre = (a, b) => String(a).localeCompare(String(b), 'es', {numeric: true});

    
// [BÁSICO] Función/método abrir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function abrir({origen = 'SGAE', grupos = [], cargar}) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('sgae-dialogo-listas')?.remove();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const periodos = [...new Set(grupos.map(g => g.periodo).filter(Boolean))].sort(porNombre).reverse();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const d = document.createElement('dialog');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    d.id = 'sgae-dialogo-listas';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    d.className = 'sgae-dialogo-listas';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    d.innerHTML = SGAEVistaHTML.render("compartido/impresion-listas#abrir-1", [`${periodos.map(p => `<option>${esc(p)}</option>`).join('')}`]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.body.appendChild(d);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const $ = s => d.querySelector(s);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (periodos.length) $('#sdl-periodo').value = periodos[0];

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
visibles = () => {
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const p = $('#sdl-periodo').value, s = $('#sdl-seccion').value, q = norm($('#sdl-texto').value.trim());
      // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      return grupos.filter(g => (!p || g.periodo === p) && (!s || g.seccion === s)
        && (!q || norm([g.actividad, g.grupo, g.turno, g.docente, g.seccion].join(' ')).includes(q)));
    };
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const seleccion = new Set();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
pintar = () => {
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const p = $('#sdl-periodo').value;
      // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const secciones = [...new Set(grupos.filter(g => !p || g.periodo === p).map(g => g.seccion))].sort(porNombre);
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const actual = $('#sdl-seccion').value;
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
      $('#sdl-seccion').innerHTML = '<option value="">Todas</option>' + secciones.map(s => `<option ${s === actual ? 'selected' : ''}>${esc(s)}</option>`).join('');
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const lista = visibles();
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const porSeccion = new Map();
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
      lista.forEach(g => { if (!porSeccion.has(g.seccion)) porSeccion.set(g.seccion, []); porSeccion.get(g.seccion).push(g); });
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      $('#sdl-grupos').innerHTML = lista.length ? [...porSeccion.entries()].sort(([a], [b]) => porNombre(a, b)).map(([sec, gs]) => SGAEVistaHTML.render("compartido/impresion-listas#fragmento-1", [`${esc(sec)}`, `${esc(sec)}`, `${gs.length}`, `${gs.sort((a, b) => porNombre(a.actividad + a.grupo, b.actividad + b.grupo)).map(g => SGAEVistaHTML.render("compartido/impresion-listas#fragmento-2", [`${esc(g.id)}`, `${seleccion.has(String(g.id)) ? 'checked' : ''}`, `${esc(g.actividad)}`, `${esc(g.grupo)}`, `${esc([g.turno, g.docente, g.periodo].filter(Boolean).join(' · '))}`])).join('')}`])).join('') : '<p class="hint">Ningún grupo coincide con la búsqueda.</p>';
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
      d.querySelectorAll('[data-toda]').forEach(c => {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const cajas = [...c.closest('fieldset').querySelectorAll('input[value]')];
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        c.checked = cajas.length > 0 && cajas.every(x => x.checked);
        // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        c.addEventListener('change', () => { cajas.forEach(x => { x.checked = c.checked; c.checked ? seleccion.add(x.value) : seleccion.delete(x.value); }); contar(); });
      });
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
      d.querySelectorAll('.sdl-grupo input').forEach(x => x.addEventListener('change', () => {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        x.checked ? seleccion.add(x.value) : seleccion.delete(x.value);
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const toda = x.closest('fieldset').querySelector('[data-toda]');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        toda.checked = [...x.closest('fieldset').querySelectorAll('input[value]')].every(y => y.checked);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        contar();
      }));
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      contar();
    };
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
contar = () => {
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const n = seleccion.size;
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
      $('#sdl-cuenta').textContent = n ? `${n} grupo(s) seleccionado(s)` : 'Ningún grupo seleccionado';
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
      $('#sdl-imprimir').textContent = n ? `Imprimir ${n} lista(s)` : 'Imprimir';
    };
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    ['#sdl-periodo', '#sdl-seccion'].forEach(s => $(s).addEventListener('change', pintar));
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('#sdl-texto').addEventListener('input', pintar);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    d.querySelectorAll('[data-cerrar]').forEach(b => b.addEventListener('click', () => d.close()));
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    d.addEventListener('close', () => d.remove());
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    d.querySelector('form').addEventListener('submit', async e => {
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      e.preventDefault();
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const error = $('#sdl-error');
      // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const elegidos = grupos.filter(g => seleccion.has(String(g.id)));
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if (!elegidos.length) { error.textContent = 'Marca al menos un grupo.'; error.classList.remove('hidden'); return; }
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
      $('#sdl-imprimir').disabled = true; $('#sdl-imprimir').textContent = 'Preparando…';
      // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      try {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const listas = await Promise.all(elegidos.map(async g => [g, await cargar(g.id)]));
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        imprimir(origen, listas, {vigentes: $('#sdl-vigentes').checked, firma: $('#sdl-firma').checked});
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        d.close();
      } catch (ex) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        error.textContent = 'No se pudieron consultar las listas: ' + ex.message; error.classList.remove('hidden');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        $('#sdl-imprimir').disabled = false; contar();
      }
    });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    pintar();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    d.showModal();
  }

    
// [BÁSICO] Función/método imprimir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function imprimir(origen, listas, {vigentes, firma}) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const secciones = new Map();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    listas.forEach(([g, filas]) => { if (!secciones.has(g.seccion)) secciones.set(g.seccion, []); secciones.get(g.seccion).push([g, filas]); });
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const hoy = new Date().toLocaleDateString('es-MX', {year: 'numeric', month: 'long', day: 'numeric'});
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const html = [...secciones.entries()].sort(([a], [b]) => porNombre(a, b)).map(([sec, gs]) => SGAEVistaHTML.render("compartido/impresion-listas#fragmento-3", [`${esc(sec)}`, `${esc(origen)}`, `${esc(hoy)}`, `${gs.map(([g, filas]) => {
        const rows = (filas || []).filter(r => !vigentes || VIGENTE(r.estado)).sort((a, b) => porNombre(a.nombre, b.nombre));
        return SGAEVistaHTML.render("compartido/impresion-listas#fragmento-4", [`${esc(g.actividad)}`, `${esc(g.grupo)}`, `${esc([g.periodo, g.turno, g.docente].filter(Boolean).join(' · '))}`, `${rows.length}`, `${rows.some(r => r.carrera) ? '<th>Carrera</th>' : ''}`, `${firma ? '<th class="firma">Firma</th>' : ''}`, `${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.matricula)}</td><td>${esc(r.nombre)}</td>${rows.some(x => x.carrera) ? `<td>${esc(r.carrera || '')}</td>` : ''}<td>${esc(r.estado)}</td>${firma ? '<td></td>' : ''}</tr>`).join('') || `<tr><td colspan="6">Sin estudiantes${vigentes ? ' vigentes' : ''}.</td></tr>`}`]);
      }).join('')}`])).join('');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('sgae-impresion')?.remove();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const area = document.createElement('div');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    area.id = 'sgae-impresion';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    area.innerHTML = html;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.body.appendChild(area);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    document.body.classList.add('sgae-imprimiendo');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
limpiar = () => { document.body.classList.remove('sgae-imprimiendo'); area.remove(); window.removeEventListener('afterprint', limpiar); };
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    window.addEventListener('afterprint', limpiar);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.print();  
  }

  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  window.SGAEImprimirListas = {abrir, imprimir};
})();
