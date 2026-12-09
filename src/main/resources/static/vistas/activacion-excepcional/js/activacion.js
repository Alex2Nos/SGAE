/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Activación excepcional: activacion. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/activacion-excepcional/js/activacion.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Segmentos API: /api/activacion-excepcional/confirmar.
 */

/* UI13.16 | Lógica de activación. Mantener API y validaciones; nunca guardar contraseñas en JS. */

// V20.28.3: esta página no envía contraseñas al correo; solo al servidor por POST.
const enlace=new URLSearchParams(location.search).get('token')||'';
if(enlace)history.replaceState(null,'',location.pathname); // No dejar el token visible en el historial.
const form=document.getElementById('activacion'),mensaje=document.getElementById('mensaje');
form.addEventListener('submit',async e=>{
 e.preventDefault();
 // V20.28.8: BCrypt limita bytes, no caracteres.
 if(new TextEncoder().encode(document.getElementById('clave').value).length>72){mensaje.textContent='La contraseña admite máximo 72 bytes UTF-8.';return;}
 if(document.getElementById('clave').value!==document.getElementById('clave2').value){mensaje.textContent='Las contraseñas no coinciden.';return;}
 const boton=form.querySelector('button');boton.disabled=true;mensaje.textContent='Comprobando códigos…';
 try{
  const resp=await fetch('/api/activacion-excepcional/confirmar',{method:'POST',credentials:'same-origin',
   headers:{'Content-Type':'application/json'},body:JSON.stringify({token:enlace,codigoCorreo:document.getElementById('correo').value,codigoSms:document.getElementById('sms').value,contrasena:document.getElementById('clave').value})});
  const result=await resp.json().catch(()=>({}));mensaje.textContent=result.mensaje||'No se pudo completar la activación.';
  if(resp.ok)form.hidden=true;
 }catch(_){mensaje.textContent='No se pudo conectar con el servidor. Intenta nuevamente.';}
 finally{boton.disabled=false;}
});
