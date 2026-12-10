/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/acceso/js/activacion.js
 * PARA QUÉ SIRVE: Acciones de acceso: activacion. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L48 | Control activar-link | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:752 (Control); src/main/resources/static/vistas/acceso/index.html:752 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:502 (Control)
 * L49 | Control activar-estado | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:754 (Control); src/main/resources/static/vistas/acceso/index.html:754 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:504 (Control)
 * L53–62 | Función consultar | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: fetch, Error, r.json, Boolean, link.classList.toggle, document.getElementById, link.classList.add | controles/rutas: /api/altas/estado, register-window-message | Buscar también: src/main/resources/static/vistas/acceso/index.html:781 (Control); src/main/resources/static/vistas/acceso/index.html:781 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:531 (Control)
 * L55 | Ruta /api/altas/estado | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java:50 (Ruta Java Get)
 * L60 | Control register-window-message | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:781 (Control); src/main/resources/static/vistas/acceso/index.html:781 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:531 (Control)
 * L71 | Control reg-codigo | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:792 (HTML); src/main/resources/static/vistas/acceso/index.html:792 (Campo); src/main/resources/static/vistas/acceso/js/secciones/11-cargar-opciones-publicas.js:265 (Uso en JS)
 * L71 | Control reg-nc | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:788 (HTML); src/main/resources/static/vistas/acceso/index.html:788 (Campo); src/main/resources/static/vistas/acceso/js/secciones/11-cargar-opciones-publicas.js:264 (Uso en JS)
 * L72 | Control reg-password | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:800 (HTML); src/main/resources/static/vistas/acceso/index.html:800 (Campo); src/main/resources/static/vistas/acceso/js/secciones/11-cargar-opciones-publicas.js:266 (Uso en JS)
 * L72 | Control reg-password2 | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:806 (HTML); src/main/resources/static/vistas/acceso/index.html:806 (Campo); src/main/resources/static/vistas/acceso/js/secciones/11-cargar-opciones-publicas.js:267 (Uso en JS)
 * L73 | Control reg-terms | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:810 (Campo); src/main/resources/static/vistas/acceso/index.html:810 (HTML); src/main/resources/static/vistas/acceso/js/secciones/11-cargar-opciones-publicas.js:268 (Control)
 * L74 | Control register-window-message | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:781 (Control); src/main/resources/static/vistas/acceso/index.html:781 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:531 (Control)
 * L79 | Control sgae-activar-submit | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:814 (HTML); src/main/resources/static/vistas/acceso/index.html:814 (Botón); src/main/resources/static/vistas/acceso/page-guest-catalog.html:564 (Botón)
 * L81 | Ruta /api/altas/activar | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java:62 (Ruta Java Post)
 * L83 | Control register-form | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:783 (HTML); src/main/resources/static/vistas/acceso/index.html:783 (Control); src/main/resources/static/vistas/acceso/js/secciones/11-cargar-opciones-publicas.js:276 (Control)
 * L85 | Control login-user | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:720 (HTML); src/main/resources/static/vistas/acceso/index.html:720 (Campo); src/main/resources/static/vistas/acceso/js/acceso-matricula-local.js:53 (Control)
 */

/* V20.28.8: las claves nuevas respetan el límite BCrypt de 72 bytes UTF-8; no es un límite de caracteres. */



/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE activacion.js
 * Archivo: src/main/resources/static/vistas/acceso/js/activacion.js
 * HTML: src/main/resources/static/vistas/acceso/index.html
 * Controller: src/main/java/sgae/modulos/actividades/ActividadController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AuthController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AutorregistroController.java
 * Controller: src/main/java/sgae/modulos/catalogos/CatalogoController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * CSS: /vistas/acceso/css/style.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/** SGAE V20.12 | Activación pública solo dentro del periodo y con código único.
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
    const boton=document.getElementById('sgae-activar-submit');boton.disabled=true;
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
