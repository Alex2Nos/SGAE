/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/activacion-excepcional/js/activacion.js
 * PARA QUÉ SIRVE: Acciones de activacion-excepcional: activacion. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L27 | Control activacion | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/activacion-excepcional/index.html:42 (Control); src/main/resources/static/vistas/activacion-excepcional/index.html:42 (HTML); src/main/resources/static/compartido/js/paginas-rutas.js:50 (Uso en JS)
 * L27 | Control mensaje | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/activacion-excepcional/index.html:52 (Control); src/main/resources/static/vistas/activacion-excepcional/index.html:52 (HTML)
 * L31 | Control clave | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/activacion-excepcional/index.html:48 (HTML); src/main/resources/static/vistas/activacion-excepcional/index.html:48 (Campo); src/main/resources/static/vistas/recuperacion/index.html:54 (HTML)
 * L32 | Control clave | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/activacion-excepcional/index.html:48 (HTML); src/main/resources/static/vistas/activacion-excepcional/index.html:48 (Campo); src/main/resources/static/vistas/recuperacion/index.html:54 (HTML)
 * L32 | Control clave2 | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/activacion-excepcional/index.html:50 (Campo); src/main/resources/static/vistas/activacion-excepcional/index.html:50 (HTML)
 * L33 | Control button | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/js/altas-cuentas.js:210 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:149 (Control); src/main/resources/static/compartido/js/correo-seguridad.js:149 (Uso en JS)
 * L35 | Ruta /api/activacion-excepcional/confirmar | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/InvitacionExcepcionalController.java:29 (Ruta Java Post)
 * L36 | Control clave | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/activacion-excepcional/index.html:48 (HTML); src/main/resources/static/vistas/activacion-excepcional/index.html:48 (Campo); src/main/resources/static/vistas/recuperacion/index.html:54 (HTML)
 * L36 | Control correo | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/activacion-excepcional/index.html:44 (HTML); src/main/resources/static/vistas/activacion-excepcional/index.html:44 (Campo); src/main/resources/static/compartido/js/altas-cuentas.js:132 (Uso en JS)
 * L36 | Control sms | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/activacion-excepcional/index.html:46 (HTML); src/main/resources/static/vistas/activacion-excepcional/index.html:46 (Campo)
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
