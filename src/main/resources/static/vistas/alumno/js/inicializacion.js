/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/alumno/js/inicializacion.js
 * PARA QUÉ SIRVE: Acciones de alumno: inicializacion. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L44 | Control btn-exit | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:126 (Botón); src/main/resources/static/vistas/alumno/avisos.html:126 (HTML); src/main/resources/static/vistas/alumno/constancias.html:126 (HTML)
 * L45 | Control baja-overlay | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:147 (Control); src/main/resources/static/vistas/alumno/avisos.html:147 (HTML); src/main/resources/static/vistas/alumno/constancias.html:147 (Control)
 * L45 | Control close-baja | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:150 (Botón); src/main/resources/static/vistas/alumno/avisos.html:150 (HTML); src/main/resources/static/vistas/alumno/constancias.html:150 (Botón)
 * L46 | Control baja-overlay | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:147 (Control); src/main/resources/static/vistas/alumno/avisos.html:147 (HTML); src/main/resources/static/vistas/alumno/constancias.html:147 (Control)
 * L46 | Control cancel-baja | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/avisos.html:159 (Botón); src/main/resources/static/vistas/alumno/avisos.html:159 (HTML); src/main/resources/static/vistas/alumno/constancias.html:159 (Botón)
 */



/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/alumno/js/inicializacion.js
 * Vista(s): alumno
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, InscripcionController.java, NotificacionController.java, OfertaGestionController.java, PortalAlumnoController.java, RecuperacionController.java
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE inicializacion.js
 * Archivo: src/main/resources/static/vistas/alumno/js/inicializacion.js
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * Controller: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgae/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgae/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/alumno/css/estilos-locales.css
 * CSS: /vistas/alumno/css/portal.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/* SGAE | Lógica de inicio propia de esta vista. Cargada desde index.html de alumno. */

SGAEVistaHTML.alListo(()=>{
 // Menú centralizado: configuración /vistas/alumno/js/navegacion/menu.js.
 window.SGAEAlumnoMenu.iniciar(window.showSection);
 document.getElementById('btn-exit').onclick=logout;
 document.getElementById('close-baja').onclick=()=>document.getElementById('baja-overlay').classList.add('hidden');
 document.getElementById('cancel-baja').onclick=()=>document.getElementById('baja-overlay').classList.add('hidden');
});

