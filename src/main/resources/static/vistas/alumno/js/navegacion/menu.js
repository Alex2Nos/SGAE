/*
 * GUÍA SGCC UI13.39 | Define los nombres visibles, identificadores y agrupaciones de opciones del menú del portal. El identificador conecta con la ruta y el renderizador; cambiar el texto no requiere renombrarlo.
 * Ubicación: src/main/resources/static/vistas/alumno/js/navegacion/menu.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: iniciar, seleccionar, cerrar, etiqueta.
 * Segmentos API: /api/alumno, /api/auth.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Estudiantes > MI PORTAL > Oferta de actividades [oferta] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Estudiantes > MI PORTAL > Mis inscripciones [inscripciones] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Estudiantes > MI PORTAL > Mis créditos complementarios [creditos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Estudiantes > MI PORTAL > Mi historial [historial] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Estudiantes > MI PORTAL > Constancias históricas [constancias] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Estudiantes > MI PORTAL > Eventos [eventos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Estudiantes > MI PORTAL > Avisos de actividades [avisos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Estudiantes > CUENTA > Mis datos [mis-datos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Estudiantes > CUENTA > Mi cuenta [cuenta] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | Mapa vigente: LOCALIZADOR_PESTANAS.md y docs/mantenimiento/. Para anexar contenido sin datos: pestanas/anexos.html del mismo portal. Los comentarios históricos pueden referirse a HTML en JS que ya fue separado. */

/* SGCC V20.24 | EDICIÓN DURANTE LA EVALUACIÓN
 * ESTE ARCHIVO SÓLO CAMBIA LOS NOMBRES / EL ORDEN / LA AGRUPACIÓN DEL MENÚ.
 * El HTML de cada opción se dibuja en otro archivo; las rutas verificadas son:
 * - oferta: /vistas/alumno/js/secciones/02-render-oferta.js :: renderOferta
 * - inscripciones: /vistas/alumno/js/secciones/02-render-oferta.js :: renderInscripciones
 * - historial: /vistas/alumno/js/expediente.js :: renderHistorial
 * - constancias: /vistas/alumno/js/expediente.js :: renderConstancias
 * - eventos: /vistas/alumno/js/expediente.js :: renderEventos
 * - avisos: /vistas/alumno/js/secciones/03-show-notice.js :: renderAvisos
 * - cuenta: /compartido/js/mi-cuenta.js :: SGCCMiCuenta.render
 * Renderizador/cambio: js/alumno.js :: renderSection(sec)
 * Estilos: /vistas/alumno/css/portal.css; /vistas/alumno/css/estilos-locales.css; /compartido/css/panel.css.
 * Para modificar sólo un título del menú: edita «etiqueta», conserva «id», «htmlId» y el listener.
 */

/* SGCC V20.18 | CATÁLOGO DEL MENÚ DE ALUMNO
 * Cada GRUPOS[].items[] contiene id (clave de navegación) y etiqueta (texto).
 * HTML: vistas/alumno/index.html; destino: js/alumno.js.
 * Control de apertura, clics y estado: compartido/js/navegacion.js.
 * Modificar solo etiqueta para cambiar nombres; modificar id exige actualizar enrutamiento, render y pruebas.
 * No ofrece permisos: autoriza siempre el Controller Java.
 */
/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/alumno/js/navegacion/menu.js
 * Vista(s): alumno
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, InscripcionController.java, NotificacionController.java, OfertaGestionController.java, PortalAlumnoController.java, RecuperacionController.java
 */
/* SGCC V20.17 | Menú de alumno (NO contiene operaciones de SQL).
 * Ubicación: src/main/resources/static/vistas/alumno/js/navegacion/menu.js
 * HTML: /vistas/alumno/index.html | CSS: /compartido/css/panel.css
 * Utilidad DOM: /compartido/js/navegacion.js
 * Comandos de la vista: /vistas/alumno/js/ (orquestadores y módulos por pestaña).
 * Controllers y endpoints exactos: comentarios junto al código relacionado
 * Edita únicamente este catálogo si quieres renombrar/reordenar el menú.
 * No añade permisos; el servidor valida rol y sesión en cada petición.
 */
(function (root) {
 'use strict';
 // Para encontrar una opción con Inspeccionar: leer data-sgcc-archivo y data-sgcc-opcion.
 // Este catálogo es el único lugar donde se renombran las etiquetas de este menú;
 // el renderizador y la ruta HTTP viven en los archivos indicados en cada comentario.
 const GRUPOS=[
  {
    "nombre": "MI PORTAL",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [oferta] = «Oferta de actividades».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderOferta.
 * HTML que se crea: /vistas/alumno/js/secciones/02-render-oferta.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "oferta",
        "etiqueta": "Oferta de actividades",
        "htmlId": "nav-oferta"
      },
      {
              /* SGCC V20.22 | PESTAÑA [inscripciones] = «Mis inscripciones».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderInscripciones.
 * HTML que se crea: /vistas/alumno/js/secciones/02-render-oferta.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "inscripciones",
        "etiqueta": "Mis inscripciones",
        "htmlId": "nav-inscripciones"
      },
      {
              /* SGCC V20.22 | PESTAÑA [historial] = «Mi historial».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderHistorial.
 * HTML que se crea: /vistas/alumno/js/expediente.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "creditos", "etiqueta": "Mis créditos complementarios", "htmlId": "nav-creditos"
      }, {
      "id": "historial",
        "etiqueta": "Mi historial",
        "htmlId": "nav-historial"
      },
      {
              /* SGCC V20.22 | PESTAÑA [constancias] = «Mi constancia».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderConstancias.
 * HTML que se crea: /vistas/alumno/js/expediente.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "constancias",
        "etiqueta": "Constancias históricas",
        "htmlId": "nav-constancias"
      },
      {
              /* SGCC V20.22 | PESTAÑA [eventos] = «Eventos».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderEventos.
 * HTML que se crea: /vistas/alumno/js/expediente.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "eventos",
        "etiqueta": "Eventos",
        "htmlId": "nav-eventos"
      },
      {
              /* SGCC V20.22 | PESTAÑA [avisos] = «Avisos de actividades».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderAvisos.
 * HTML que se crea: /vistas/alumno/js/secciones/03-show-notice.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "avisos",
        "etiqueta": "Avisos de actividades",
        "htmlId": "nav-avisos",
        "contadorId": "avisos-count"
      }
    ]
  },
  {
    "nombre": "CUENTA",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [cuenta] = «Mi cuenta».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> SGCCMiCuenta.render.
 * HTML que se crea: /compartido/js/mi-cuenta.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/auth; Controller de referencia: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "mis-datos",
        "etiqueta": "Mis datos",
        "htmlId": "nav-mis-datos"
      },
      {
        /* V20.28.3: conservar "cuenta" para contraseña y seguridad. */
      "id": "cuenta",
        "etiqueta": "Mi cuenta",
        "htmlId": "nav-cuenta"
      }
    ]
  }
];
 let instancia=null;
 root.SGCCAlumnoMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
    /* SGCC | método: iniciar
   * Función: coordina la navegación, la sesión o el arranque.
   * Relación: vista alumno/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
iniciar(alSeleccionar){
   if(!root.SGCCNavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGCCNavegacion.montar({
     origen:'/vistas/alumno/js/navegacion/menu.js',contenedor:'#alumno-nav',grupos:GRUPOS,atributo:'data-section',activo:'oferta',
     alSeleccionar
   });
   return instancia;
  },
    /* SGCC | método: seleccionar
   * Función: implementa la operación local seleccionar.
   * Relación: vista alumno/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
    /* SGCC | método: etiqueta
   * Función: implementa la operación local etiqueta.
   * Relación: vista alumno/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
