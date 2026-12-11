// [BÁSICO] Código de recuperacion que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/recuperacion/js/inicializacion.js.md






// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
const token=new URLSearchParams(location.hash.slice(1)).get('token')||'';history.replaceState(null,'',location.pathname);
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
document.getElementById('f').onsubmit=async e=>{e.preventDefault();const a=document.getElementById('clave').value,b=document.getElementById('confirmar').value;
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó…
const m=document.getElementById('msg');if(a!==b){m.textContent='Las contraseñas no coinciden.';m.className='error';return;}
// [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condició…
try{const r=await fetch('/api/auth/recuperacion/restablecer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,nueva:a})});const d=await r.json();m.textContent=d.mensaje||'No se pudo completar.';m.className=r.ok?'ok':'error';if(r.ok){document.getElementById('f').reset();document.getElementById('f').remove();}}catch(err){m.textContent='No se pudo conectar.';m.className='error';}};

