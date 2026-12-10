/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/verificacion-correo/js/inicializacion.js
 * PARA QUÉ SIRVE: Acciones de verificacion-correo: inicializacion. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L29 | Control msg | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/verificacion-correo/index.html:45 (HTML); src/main/resources/static/vistas/verificacion-correo/index.html:45 (Control); src/main/resources/static/vistas/recuperacion/index.html:55 (Control)
 * L29 | Control send | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/verificacion-correo/index.html:45 (HTML); src/main/resources/static/vistas/verificacion-correo/index.html:45 (Botón)
 * L29 | Ruta /api/auth/correo/verificar | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java:41 (Ruta Java Post)
 */




/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE inicializacion.js
 * Archivo: src/main/resources/static/vistas/verificacion-correo/js/inicializacion.js
 * HTML: src/main/resources/static/vistas/verificacion-correo/index.html
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * CSS: /vistas/verificacion-correo/css/estilos-locales.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/* SGAE | Lógica de inicio propia de esta vista. Cargada desde index.html de verificacion-correo. */

const token=new URLSearchParams(location.hash.slice(1)).get('token')||'';history.replaceState(null,'',location.pathname);
document.getElementById('send').onclick=async()=>{try{const r=await fetch('/api/auth/correo/verificar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token})});const data=await r.json();document.getElementById('msg').textContent=data.mensaje||'No se pudo verificar.';document.getElementById('msg').className=r.ok?'ok':'error';}catch(e){document.getElementById('msg').textContent='No fue posible conectar con el servidor.';}};

