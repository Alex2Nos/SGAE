/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Acceso e Invitados: activacion. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/acceso/js/activacion.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: consultar.
 * Segmentos API: /api/altas/estado, /api/altas/activar.
 */

/* V20.28.8: las claves nuevas respetan el límite BCrypt de 72 bytes UTF-8; no es un límite de caracteres. */



/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE activacion.js
 * Archivo: src/main/resources/static/vistas/acceso/js/activacion.js
 * HTML: src/main/resources/static/vistas/acceso/index.html
 * Controller: src/main/java/sgcc/modulos/actividades/ActividadController.java
 * Controller: src/main/java/sgcc/modulos/autenticacion/AuthController.java
 * Controller: src/main/java/sgcc/modulos/autenticacion/AutorregistroController.java
 * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * CSS: /vistas/acceso/css/style.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/** SGCC V20.12 | Activación pública solo dentro del periodo y con código único.
 * Nunca crea un estudiante ni una cuenta a partir de la matrícula capturada. */
'use strict';
(()=>{
  let abierta=false;
  const link=document.getElementById('activar-link');
  const aviso=document.getElementById('activar-estado');
    
// GUÍA: Consulta o preparación de consultar. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
async function consultar(){
    try{
      const r=await fetch('/api/altas/estado',{credentials:'same-origin',cache:'no-store'});
      if(!r.ok)throw Error('El módulo de activación no está disponible.');
      const d=await r.json();abierta=Boolean(d.abierta);
      if(link)link.classList.toggle('hidden',!abierta);
      if(aviso)aviso.textContent=abierta?'Activación abierta hasta '+(d.fin||'el cierre institucional')+'. Necesitas tu código personal.':'La activación de cuentas está cerrada. Jefatura publicará las fechas autorizadas.';
      const estado=document.getElementById('register-window-message');if(estado)estado.textContent=aviso?.textContent||'';
    }catch(_){abierta=false;if(link)link.classList.add('hidden');if(aviso)aviso.textContent='La activación está temporalmente indisponible.';}
  }
  const original=window.showScreen;
  window.showScreen=function(nombre){
    if(nombre==='register'&&!abierta){if(aviso)aviso.textContent='La activación está cerrada. Consulta al Departamento.';return;}
    original(nombre);
  };
  window.handleRegister=async function(ev){
    ev.preventDefault();
    if(!abierta){alert('La activación está fuera del periodo autorizado.');return;}
    const noControl=document.getElementById('reg-nc').value.trim(),codigo=document.getElementById('reg-codigo').value.trim();
    const clave=document.getElementById('reg-password').value,confirmacion=document.getElementById('reg-password2').value;
    const terminos=document.getElementById('reg-terms').checked;
    const mensaje=document.getElementById('register-window-message');
    if(!/^[0-9]{8}$/.test(noControl)){mensaje.textContent='Ingresa ocho dígitos del número de control.';return;}
    if(!/^[A-Za-z0-9_-]{32}$/.test(codigo)){mensaje.textContent='El código institucional debe tener 32 caracteres.';return;}
    if(clave.length<10||new TextEncoder().encode(clave).length>72||!/[A-Z]/.test(clave)||!/[a-z]/.test(clave)||!/[0-9]/.test(clave)||clave===noControl){mensaje.textContent='Contraseña de mínimo 10 caracteres y máximo 72 bytes UTF-8, con mayúsculas, minúsculas y números, distinta del NoControl.';return;}
    if(clave!==confirmacion||!terminos){mensaje.textContent='Confirma la contraseña y el aviso de privacidad.';return;}
    const boton=document.getElementById('sgcc-activar-submit');boton.disabled=true;
    try{
      const r=await fetch('/api/altas/activar',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({noControl,codigo,contrasena:clave})});
      const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.mensaje||'No fue posible activar la cuenta.');
      document.getElementById('register-form').reset();
      mensaje.textContent=d.mensaje||'Cuenta activada. Inicia sesión.';mensaje.classList.add('status-ok');
      setTimeout(()=>{window.showScreen('login');const usr=document.getElementById('login-user');if(usr)usr.value=noControl;},1000);
    }catch(e){mensaje.textContent=e.message;mensaje.classList.remove('status-ok');}
    finally{boton.disabled=false;}
  };
  consultar();
  // Si el personal abre/cierra el periodo, cada carga de página consulta el estado real.
})();
