// [BÁSICO] Código de activacion-excepcional que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/activacion-excepcional/js/activacion.js.md


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
const enlace=new URLSearchParams(location.search).get('token')||'';
// [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
if(enlace)history.replaceState(null,'',location.pathname);  
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const form=document.getElementById('activacion'),mensaje=document.getElementById('mensaje');
// [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
form.addEventListener('submit',async e=>{
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 e.preventDefault();
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó…
 if(new TextEncoder().encode(document.getElementById('clave').value).length>72){mensaje.textContent='La contraseña admite máximo 72 bytes UTF-8.';return;}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó…
 if(document.getElementById('clave').value!==document.getElementById('clave2').value){mensaje.textContent='Las contraseñas no coinciden.';return;}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const boton=form.querySelector('button');boton.disabled=true;mensaje.textContent='Comprobando códigos…';
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const resp=await fetch('/api/activacion-excepcional/confirmar',{method:'POST',credentials:'same-origin',
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
   headers:{'Content-Type':'application/json'},body:JSON.stringify({token:enlace,codigoCorreo:document.getElementById('correo').value,codigoSms:document.getElementById('sms').value,contrasena:document.getElementById('clave').value})});
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const result=await resp.json().catch(()=>({}));mensaje.textContent=result.mensaje||'No se pudo completar la activación.';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(resp.ok)form.hidden=true;
 }catch(_){mensaje.textContent='No se pudo conectar con el servidor. Intenta nuevamente.';}
 finally{boton.disabled=false;}
});
