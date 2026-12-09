/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Estudiante: inicializacion. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/alumno/js/inicializacion.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 */



/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/alumno/js/inicializacion.js
 * Vista(s): alumno
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, InscripcionController.java, NotificacionController.java, OfertaGestionController.java, PortalAlumnoController.java, RecuperacionController.java
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE inicializacion.js
 * Archivo: src/main/resources/static/vistas/alumno/js/inicializacion.js
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * Controller: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgcc/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/alumno/css/estilos-locales.css
 * CSS: /vistas/alumno/css/portal.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/* SGCC | Lógica de inicio propia de esta vista. Cargada desde index.html de alumno. */

SGCCVistaHTML.alListo(()=>{
 // Menú centralizado: configuración /vistas/alumno/js/navegacion/menu.js.
 window.SGCCAlumnoMenu.iniciar(window.showSection);
 document.getElementById('btn-exit').onclick=logout;
 document.getElementById('close-baja').onclick=()=>document.getElementById('baja-overlay').classList.add('hidden');
 document.getElementById('cancel-baja').onclick=()=>document.getElementById('baja-overlay').classList.add('hidden');
});

