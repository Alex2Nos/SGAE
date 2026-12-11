// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/activacion.js.md





// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let abierta=false;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const link=document.getElementById('activar-link');
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const aviso=document.getElementById('activar-estado');
    
// [BÁSICO] Función/método consultar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function consultar(){
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{
      // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const r=await fetch('/api/altas/estado',{credentials:'same-origin',cache:'no-store'});
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      if(!r.ok)throw Error('El módulo de activación no está disponible.');
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const d=await r.json();abierta=Boolean(d.abierta);
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(link)link.classList.toggle('hidden',!abierta);
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(aviso)aviso.textContent=abierta?'Activación abierta hasta '+(d.fin||'el cierre institucional')+'. Necesitas tu código personal.':'La activación de cuentas está cerrada. Jefatura publicará las fechas autorizadas.';
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las ins…
      const estado=document.getElementById('register-window-message');if(estado)estado.textContent=aviso?.textContent||'';
    }catch(_){abierta=false;if(link)link.classList.add('hidden');if(aviso)aviso.textContent='La activación está temporalmente indisponible.';}
  }
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const original=window.showScreen;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  window.showScreen=function(nombre){
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(nombre==='register'&&!abierta){if(aviso)aviso.textContent='La activación está cerrada. Consulta al Departamento.';return;}
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    original(nombre);
  };
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  window.handleRegister=async function(ev){
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    ev.preventDefault();
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!abierta){alert('La activación está fuera del periodo autorizado.');return;}
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const noControl=document.getElementById('reg-nc').value.trim(),codigo=document.getElementById('reg-codigo').value.trim();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const clave=document.getElementById('reg-password').value,confirmacion=document.getElementById('reg-password2').value;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const terminos=document.getElementById('reg-terms').checked;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const mensaje=document.getElementById('register-window-message');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!/^[0-9]{8}$/.test(noControl)){mensaje.textContent='Ingresa ocho dígitos del número de control.';return;}
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!/^[A-Za-z0-9_-]{32}$/.test(codigo)){mensaje.textContent='El código institucional debe tener 32 caracteres.';return;}
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(clave.length<10||new TextEncoder().encode(clave).length>72||!/[A-Z]/.test(clave)||!/[a-z]/.test(clave)||!/[0-9]/.test(clave)||clave===noControl){mensaje.textContent='Contraseña de mínimo 10 caracteres y máximo 72 bytes UTF-8, con mayúsculas, minúsculas y números, distinta del NoControl.';return;}
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(clave!==confirmacion||!terminos){mensaje.textContent='Confirma la contraseña y el aviso de privacidad.';return;}
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const boton=document.getElementById('sgae-activar-submit');boton.disabled=true;
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{
      // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
      const r=await fetch('/api/altas/activar',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({noControl,codigo,contrasena:clave})});
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.mensaje||'No fue posible activar la cuenta.');
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
      document.getElementById('register-form').reset();
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
      mensaje.textContent=d.mensaje||'Cuenta activada. Inicia sesión.';mensaje.classList.add('status-ok');
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      setTimeout(()=>{window.showScreen('login');const usr=document.getElementById('login-user');if(usr)usr.value=noControl;},1000);
    }catch(e){mensaje.textContent=e.message;mensaje.classList.remove('status-ok');}
    finally{boton.disabled=false;}
  };
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  consultar();
})();
