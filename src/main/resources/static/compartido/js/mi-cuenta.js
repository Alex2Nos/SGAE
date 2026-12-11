// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/mi-cuenta.js.md
(function () {
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  'use strict';

  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const ROLES = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    alumno: {rol:'Estudiante', cuenta:'Cuenta de Estudiante'},
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    docente: {rol:'Docente', cuenta:'Cuenta de Docente'},
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    maestro: {rol:'Docente', cuenta:'Cuenta de Docente'},
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    secretaria: {rol:'Secretaría', cuenta:'Cuenta de Secretaría'},
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    administrador: {rol:'Administrador', cuenta:'Cuenta de Administración'},
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    departamento: {rol:'Jefe de Departamento', cuenta:'Cuenta de Jefe de Departamento'}
  };

  // [BÁSICO] Función/método enviar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  async function enviar(datos) {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r = await fetch('/api/auth/mi-clave', {method: 'POST', credentials: 'same-origin', cache:'no-store',
      // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
      headers: {'Content-Type': 'application/json'}, body: JSON.stringify(datos)});
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const d = await r.json().catch(() => ({}));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (!r.ok) throw new Error(d.mensaje || `Error ${r.status}`);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return d;
  }

  // [BÁSICO] Función/método consultarPerfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  async function consultarPerfil() {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r = await fetch('/api/auth/mi-perfil', {credentials:'same-origin', cache:'no-store'});
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const d = await r.json().catch(() => ({}));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if (!r.ok) throw new Error(d.mensaje || `Error ${r.status}`);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return d;
  }

  // [BÁSICO] Función/método fecha: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function fecha(valor) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!valor) return 'Sin registro';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (window.SGAEFormularios?.fecha) {
      // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      try { return window.SGAEFormularios.fecha(valor, true); } catch (_) {}
    }
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const d = new Date(valor);
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if (!Number.isNaN(d.getTime())) return d.toLocaleString('es-MX');
    } catch (_) {}
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return String(valor);
  }

  // [BÁSICO] Función/método resumenPerfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function resumenPerfil(perfil) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return window.SGAECorreoSeguridad.resumenPerfil(perfil);
  }

  // [BÁSICO] Función/método notaPerfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function notaPerfil(perfil, me) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if ((perfil?.role || me?.role) !== 'alumno') return '';
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return '<p class="hint" style="margin-top:12px">Los datos del expediente del estudiante se muestran solo como consulta. En esta vista únicamente podrá gestionar su correo de recuperación y su contraseña.</p>';
  }

  // [BÁSICO] Función/método render: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function render(contenedor, me) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const temporal = me && me.requiereCambioContrasena;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rolInfo = ROLES[me?.role] || {rol: me?.role || '—', cuenta: 'Mi cuenta'};

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const pintar = (perfil) => {
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const rolLabel = perfil?.rol || rolInfo.rol;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const cuentaLabel = perfil?.cuenta || rolInfo.cuenta;
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const usuario = perfil?.usuario || me?.username || '—';
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const ultimoAcceso = fecha(perfil?.ultimoAcceso);
      // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
      contenedor.innerHTML = SGAEVistaHTML.render("compartido/mi-cuenta#render-1", [
        esc(cuentaLabel),
        esc(usuario),
        esc(rolLabel),
        esc(ultimoAcceso),
        resumenPerfil(perfil),
        notaPerfil(perfil, me),
        temporal ? SGAEVistaHTML.render("compartido/mi-cuenta#render-2", []) : ''
      ]);
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (!temporal) window.SGAECorreoSeguridad?.render(contenedor.querySelector('#mc-correo-seguridad'));
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
      window.SGAECorreoSeguridad.prepararPerfil(contenedor.querySelector('#mc-profile-form'), perfil, contenedor.querySelector('.sgae-profile-summary'));
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      prepararCambioClave();
    };

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const prepararCambioClave = () => {
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const form = contenedor.querySelector('#mc-form');
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const msg = contenedor.querySelector('#mc-msg');
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if (!form || !msg) return;
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      window.SGAEFormularios?.verClave?.(form);
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (!temporal) window.SGAEFormularios?.dialogo?.(form, 'Cambiar contraseña');
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const mostrar = (texto, error) => {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        msg.textContent = texto;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        msg.className = 'notice field full' + (error ? ' error' : '');
      };
      // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
      form.onsubmit = async e => {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        e.preventDefault();
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const f = Object.fromEntries(new FormData(form));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!f.actual || !f.nueva) return mostrar('Completa la contraseña actual y la nueva.', true);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (f.nueva !== f.confirmar) return mostrar('La confirmación no coincide con la nueva contraseña.', true);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (f.nueva.length < 10 || !/[A-Za-z]/.test(f.nueva) || !/\d/.test(f.nueva)) {
          // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
          return mostrar('La nueva contraseña debe tener al menos 10 caracteres y combinar letras y números.', true);
        }
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
          // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
          const r = await enviar({actual: f.actual, nueva: f.nueva});
          // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
          form.reset();
          // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
          if (me) me.requiereCambioContrasena = false;
          // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
          if (temporal) { location.reload(); return; }
          // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
          mostrar(r.mensaje || 'Contraseña actualizada.', false);
          // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
          const aviso = document.getElementById('notice');
          // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
          if (aviso && aviso.dataset.miCuenta === '1') { aviso.className = 'notice hidden'; aviso.textContent = ''; delete aviso.dataset.miCuenta; }
        } catch (err) {
          // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
          mostrar(err.message, true);
        }
      };
    };

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (temporal) { pintar(null); return; }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const carga = document.createElement('p');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    carga.className = 'loading'; carga.textContent = 'Consultando los datos de tu cuenta…';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    contenedor.replaceChildren(carga);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return consultarPerfil().then(perfil => {
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if (carga.parentNode === contenedor && carga.isConnected) pintar(perfil);
    }).catch(err => {
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if (carga.parentNode !== contenedor || !carga.isConnected) return;
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      pintar(null);
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const aviso = document.createElement('p'); aviso.className = 'warn'; aviso.textContent = 'No se pudieron consultar los datos: '+err.message;
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      contenedor.prepend(aviso);
    });
  }

  // [BÁSICO] Función/método avisar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  function avisar(me, irACuenta) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!me || !me.requiereCambioContrasena) return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const aviso = document.getElementById('notice');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!aviso) return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    aviso.innerHTML = SGAEVistaHTML.render("compartido/mi-cuenta#avisar-1", []);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    aviso.className = 'notice error';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    aviso.dataset.miCuenta = '1';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('mc-ir').onclick = irACuenta;
  }

  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  window.SGAEMiCuenta = {render, avisar};
})();
