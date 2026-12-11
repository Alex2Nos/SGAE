// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/correo-seguridad.js.md
(function () {
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  'use strict';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const esc = valor => String(valor ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // [BÁSICO] Función/método api: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
  async function api(path, body) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const opciones = {credentials:'same-origin', cache:'no-store'};
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (body !== undefined) {
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      opciones.method = 'POST';
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      opciones.headers = {'Content-Type':'application/json'};
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      opciones.body = JSON.stringify(body);
    }
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r = await fetch(path, opciones);
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const data = await r.json().catch(() => ({}));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (!r.ok) throw Error(data.mensaje || `No fue posible completar la solicitud (${r.status}).`);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return data;
  }

  // [BÁSICO] Función/método render: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  async function render(contenedor) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!contenedor) return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    contenedor.innerHTML = SGAEVistaHTML.render("compartido/correo-seguridad#render-1", []);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let estado;
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try { estado = await api('/api/auth/mi-correo'); }
    catch (e) { contenedor.textContent = 'No se pudo consultar la seguridad del correo: ' + e.message; return; }

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    contenedor.innerHTML = SGAEVistaHTML.render("compartido/correo-seguridad#render-2", [
      `${esc(estado.correo || 'Sin correo registrado')}`,
      `${estado.verificado ? 'status-ok' : 'warn'}`,
      `${estado.verificado ? 'Correo verificado: recuperación habilitada.' : 'Correo sin verificar: no podrás recuperar la contraseña hasta confirmar el código.'}`,
      `${esc(estado.correo || '')}`
    ]);

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const $ = id => contenedor.querySelector('#' + id);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const editor = $('sgae-correo-editor');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const toggle = $('sgae-correo-editar');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const aviso = (mensaje, error=false) => {
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const e = $('sgae-correo-mensaje');
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
      e.textContent = mensaje;
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      e.className = error ? 'warn' : 'status-ok';
    };
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const abrirEditor = (abierto) => {
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if (!editor || !toggle) return;
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      editor.hidden = !abierto;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      toggle.setAttribute('aria-expanded', String(abierto));
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
      toggle.textContent = abierto ? '✎ Ocultar edición' : '✎ Editar correo';
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (abierto) $('sgae-correo-nuevo')?.focus();
    };
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    toggle?.addEventListener('click', () => abrirEditor(editor.hidden));

    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('sgae-correo-configurar').onsubmit = async ev => {
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      ev.preventDefault();
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const boton = ev.submitter;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (boton) boton.disabled = true;
      // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      try {
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const d = await api('/api/auth/mi-correo/configurar', {
          // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
          correo: $('sgae-correo-nuevo').value.trim(),
          // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
          actual: $('sgae-correo-clave').value
        });
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        $('sgae-correo-clave').value = '';
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        abrirEditor(true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        aviso(d.mensaje);
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const nuevo = await api('/api/auth/mi-correo');
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        $('sgae-correo-actual').textContent = nuevo.correo || 'Sin correo registrado';
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        $('sgae-correo-estado').textContent = nuevo.verificado ? 'Correo verificado: recuperación habilitada.' : 'Pendiente de verificar mediante código.';
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        $('sgae-correo-estado').className = nuevo.verificado ? 'status-ok' : 'warn';
      } catch (e) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        abrirEditor(true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        aviso(e.message, true);
      } finally {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (boton) boton.disabled = false;
      }
    };

    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('sgae-correo-confirmar').onsubmit = async ev => {
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      ev.preventDefault();
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const boton = ev.submitter;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (boton) boton.disabled = true;
      // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const codigo = $('sgae-correo-codigo').value.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (!/^\d{6}$/.test(codigo)) throw Error('Ingresa el código completo de 6 dígitos.');
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const d = await api('/api/auth/mi-correo/confirmar', {codigo});
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        $('sgae-correo-codigo').value = '';
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        $('sgae-correo-estado').textContent = 'Correo verificado: recuperación habilitada.';
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        $('sgae-correo-estado').className = 'status-ok';
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        aviso(d.mensaje);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        abrirEditor(false);
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('sgae-ui13-correo-aviso')?.remove();
      } catch (e) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        abrirEditor(true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        aviso(e.message, true);
      } finally {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (boton) boton.disabled = false;
      }
    };
  }

  // [BÁSICO] Función/método recordarVerificacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  async function recordarVerificacion() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const zona = document.getElementById('page-body');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!zona || document.getElementById('sgae-ui13-correo-aviso')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let estado;
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    try { estado = await api('/api/auth/mi-correo'); } catch (_) { return; }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (estado.verificado) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const aviso = document.createElement('aside');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    aviso.id = 'sgae-ui13-correo-aviso';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    aviso.setAttribute('role','status');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    aviso.style.cssText = 'margin:12px 0;padding:14px 16px;background:#fff5e4;border:1px solid #ecd6af;border-radius:10px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;color:#563c16';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    aviso.innerHTML = SGAEVistaHTML.render("compartido/correo-seguridad#recordarVerificacion-1", []);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    aviso.querySelector('button').onclick = async () => {
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const modal = document.createElement('dialog');
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      modal.style.cssText = 'width:min(680px,92vw);max-height:90vh;overflow:auto;padding:20px;border:1px solid #dce3ed;border-radius:12px;color:inherit;background:#fff';
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
      modal.innerHTML = SGAEVistaHTML.render("compartido/correo-seguridad#fragmento-1", []);
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
      modal.querySelector('button').onclick = () => modal.close();
      // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
      modal.addEventListener('close', () => modal.remove(), {once:true});
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
      document.body.append(modal);
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      modal.showModal();
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      await render(modal.lastElementChild);
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
      modal.lastElementChild.querySelector('#sgae-correo-editar')?.click();
    };
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    zona.before(aviso);
  }

  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const camposPerfil = [['nombres','Nombre(s)'],['paterno','Primer apellido'],['materno','Segundo apellido'],['correo','Correo institucional'],['telefono','Teléfono']];
  // [BÁSICO] Función/método resumenPerfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function resumenPerfil(perfil) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return camposPerfil.map(([campo,etiqueta]) => `<dt>${esc(etiqueta)}</dt><dd>${esc(perfil?.[campo] || 'Sin registrar')}</dd>`).join('');
  }
  // [BÁSICO] Función/método prepararPerfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function prepararPerfil(form, perfil, resumen) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!form) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!perfil || !['administrador','secretaria','maestro'].includes(perfil.role) || perfil.requiereCambioContrasena) { form.remove(); return; }
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (const [campo] of camposPerfil) form.elements.namedItem(campo).value = perfil[campo] || '';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    form.hidden = false;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAEFormularios?.dialogo?.(form, 'Editar mis datos');
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    form.onsubmit = async e => {
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      e.preventDefault();
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const boton = e.submitter;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (boton) boton.disabled = true;
      // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const datos = Object.fromEntries(new FormData(form));
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r = await fetch('/api/auth/mi-perfil', {method:'PUT',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(datos)});
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const d = await r.json().catch(()=>({}));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (!r.ok) throw Error(d.mensaje || `Error ${r.status}`);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        Object.assign(perfil, d.perfil || datos);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (const [campo] of camposPerfil) form.elements.namedItem(campo).value = perfil[campo] || '';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        resumen.innerHTML = resumenPerfil(perfil);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        form.closest('dialog')?.close();
      } catch (err) { window.SGAEFormularios.aviso(form, err.message); }
      finally { if (boton) boton.disabled = false; }
    };
  }
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  window.SGAECorreoSeguridad = {render, recordarVerificacion, resumenPerfil, prepararPerfil};
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if (document.readyState === 'loading') SGAEVistaHTML.alListo(recordarVerificacion, {once:true}); else recordarVerificacion();
})();
