/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/recuperacion/js/inicializacion.js
 * PARA QUÉ SIRVE: Acciones de recuperacion: inicializacion. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L32 | Control clave | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/recuperacion/index.html:54 (HTML); src/main/resources/static/vistas/recuperacion/index.html:54 (Campo); src/main/resources/static/vistas/activacion-excepcional/index.html:48 (HTML)
 * L32 | Control confirmar | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/recuperacion/index.html:55 (HTML); src/main/resources/static/vistas/recuperacion/index.html:55 (Campo); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:39 (Campo)
 * L32 | Control f | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/recuperacion/index.html:53 (Control); src/main/resources/static/vistas/recuperacion/index.html:53 (HTML)
 * L33 | Control msg | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/recuperacion/index.html:55 (Control); src/main/resources/static/vistas/recuperacion/index.html:55 (HTML); src/main/resources/static/vistas/verificacion-correo/index.html:45 (HTML)
 * L34 | Control f | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/recuperacion/index.html:53 (Control); src/main/resources/static/vistas/recuperacion/index.html:53 (HTML)
 * L34 | Ruta /api/auth/recuperacion/restablecer | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java:103 (Ruta Java Post)
 */




/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE inicializacion.js
 * Archivo: src/main/resources/static/vistas/recuperacion/js/inicializacion.js
 * HTML: src/main/resources/static/vistas/recuperacion/index.html
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * CSS: /vistas/recuperacion/css/estilos-locales.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/* SGAE | Lógica de inicio propia de esta vista. Cargada desde index.html de recuperacion. */

const token=new URLSearchParams(location.hash.slice(1)).get('token')||'';history.replaceState(null,'',location.pathname);
document.getElementById('f').onsubmit=async e=>{e.preventDefault();const a=document.getElementById('clave').value,b=document.getElementById('confirmar').value;
const m=document.getElementById('msg');if(a!==b){m.textContent='Las contraseñas no coinciden.';m.className='error';return;}
try{const r=await fetch('/api/auth/recuperacion/restablecer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,nueva:a})});const d=await r.json();m.textContent=d.mensaje||'No se pudo completar.';m.className=r.ok?'ok':'error';if(r.ok){document.getElementById('f').reset();document.getElementById('f').remove();}}catch(err){m.textContent='No se pudo conectar.';m.className='error';}};

