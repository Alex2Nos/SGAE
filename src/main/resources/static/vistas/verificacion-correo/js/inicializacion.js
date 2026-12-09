/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Verificación de correo: inicializacion. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/verificacion-correo/js/inicializacion.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Segmentos API: /api/auth/correo/verificar.
 */




/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE inicializacion.js
 * Archivo: src/main/resources/static/vistas/verificacion-correo/js/inicializacion.js
 * HTML: src/main/resources/static/vistas/verificacion-correo/index.html
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * CSS: /vistas/verificacion-correo/css/estilos-locales.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/* SGCC | Lógica de inicio propia de esta vista. Cargada desde index.html de verificacion-correo. */

const token=new URLSearchParams(location.hash.slice(1)).get('token')||'';history.replaceState(null,'',location.pathname);
document.getElementById('send').onclick=async()=>{try{const r=await fetch('/api/auth/correo/verificar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token})});const data=await r.json();document.getElementById('msg').textContent=data.mensaje||'No se pudo verificar.';document.getElementById('msg').className=r.ok?'ok':'error';}catch(e){document.getElementById('msg').textContent='No fue posible conectar con el servidor.';}};

