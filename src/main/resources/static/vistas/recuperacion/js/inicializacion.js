/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Recuperación: inicializacion. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/recuperacion/js/inicializacion.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Segmentos API: /api/auth/recuperacion/restablecer.
 */




/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE inicializacion.js
 * Archivo: src/main/resources/static/vistas/recuperacion/js/inicializacion.js
 * HTML: src/main/resources/static/vistas/recuperacion/index.html
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * CSS: /vistas/recuperacion/css/estilos-locales.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/* SGCC | Lógica de inicio propia de esta vista. Cargada desde index.html de recuperacion. */

const token=new URLSearchParams(location.hash.slice(1)).get('token')||'';history.replaceState(null,'',location.pathname);
document.getElementById('f').onsubmit=async e=>{e.preventDefault();const a=document.getElementById('clave').value,b=document.getElementById('confirmar').value;
const m=document.getElementById('msg');if(a!==b){m.textContent='Las contraseñas no coinciden.';m.className='error';return;}
try{const r=await fetch('/api/auth/recuperacion/restablecer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,nueva:a})});const d=await r.json();m.textContent=d.mensaje||'No se pudo completar.';m.className=r.ok?'ok':'error';if(r.ok){document.getElementById('f').reset();document.getElementById('f').remove();}}catch(err){m.textContent='No se pudo conectar.';m.className='error';}};

