// [BÁSICO] Código de verificacion-correo que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/verificacion-correo/js/inicializacion.js.md






// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
const token=new URLSearchParams(location.hash.slice(1)).get('token')||'';history.replaceState(null,'',location.pathname);
// [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un …
document.getElementById('send').onclick=async()=>{try{const r=await fetch('/api/auth/correo/verificar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token})});const data=await r.json();document.getElementById('msg').textContent=data.mensaje||'No se pudo verificar.';document.getElementById('msg').className=r.ok?'ok':'error';}catch(e){document.getElementById('msg').textContent='No fue posible conectar con el servidor.';}};

