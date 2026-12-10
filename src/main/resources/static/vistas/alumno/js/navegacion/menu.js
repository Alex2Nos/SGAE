/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/alumno/js/navegacion/menu.js
 * PARA QUÉ SIRVE: Acciones de alumno: menu. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L196–203 | Función iniciar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: alSeleccionar | llamadas: root.SGAENavegacion.montar | controles/rutas:
 * L209 | Función seleccionar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: instancia?.seleccionar | controles/rutas:
 * L210 | Función cerrar | Cierra el elemento indicado por su nombre. | Entradas: | llamadas: instancia?.cerrar | controles/rutas:
 * L216 | Función etiqueta | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: GRUPOS.flatMap(g=>g.items).find, GRUPOS.flatMap | controles/rutas:
 */

/* UI13.20 | Mapa vigente: docs/mantenimiento/LOCALIZADOR_PESTANAS.html y docs/mantenimiento/. Para anexar contenido sin datos: pestanas/anexos.html del mismo portal. Los comentarios históricos pueden referirse a HTML en JS que ya fue separado. */

/* SGAE V20.24 | EDICIÓN DURANTE LA EVALUACIÓN
 * ESTE ARCHIVO SÓLO CAMBIA LOS NOMBRES / EL ORDEN / LA AGRUPACIÓN DEL MENÚ.
 * El HTML de cada opción se dibuja en otro archivo; las rutas verificadas son:
 * - oferta: /vistas/alumno/js/secciones/02-render-oferta.js :: renderOferta
 * - inscripciones: /vistas/alumno/js/secciones/02-render-oferta.js :: renderInscripciones
 * - historial: /vistas/alumno/js/expediente.js :: renderHistorial
 * - constancias: /vistas/alumno/js/expediente.js :: renderConstancias
 * - eventos: /vistas/alumno/js/expediente.js :: renderEventos
 * - avisos: /vistas/alumno/js/secciones/03-show-notice.js :: renderAvisos
 * - cuenta: /compartido/js/mi-cuenta.js :: SGAEMiCuenta.render
 * Renderizador/cambio: js/alumno.js :: renderSection(sec)
 * Estilos: /vistas/alumno/css/portal.css; /vistas/alumno/css/estilos-locales.css; /compartido/css/panel.css.
 * Para modificar sólo un título del menú: edita «etiqueta», conserva «id», «htmlId» y el listener.
 */

/* SGAE V20.18 | CATÁLOGO DEL MENÚ DE ALUMNO
 * Cada GRUPOS[].items[] contiene id (clave de navegación) y etiqueta (texto).
 * HTML: vistas/alumno/index.html; destino: js/alumno.js.
 * Control de apertura, clics y estado: compartido/js/navegacion.js.
 * Modificar solo etiqueta para cambiar nombres; modificar id exige actualizar enrutamiento, render y pruebas.
 * No ofrece permisos: autoriza siempre el Controller Java.
 */
/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/alumno/js/navegacion/menu.js
 * Vista(s): alumno
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, InscripcionController.java, NotificacionController.java, OfertaGestionController.java, PortalAlumnoController.java, RecuperacionController.java
 */
/* SGAE V20.17 | Menú de alumno (NO contiene operaciones de SQL).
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
 // Para encontrar una opción con Inspeccionar: leer data-sgae-archivo y data-sgae-opcion.
 // Este catálogo es el único lugar donde se renombran las etiquetas de este menú;
 // el renderizador y la ruta HTTP viven en los archivos indicados en cada comentario.
 const GRUPOS=[
  {
    "nombre": "MI PORTAL",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [oferta] = «Oferta de actividades».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderOferta.
 * HTML que se crea: /vistas/alumno/js/secciones/02-render-oferta.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "oferta",
        "etiqueta": "Oferta de actividades",
        "htmlId": "nav-oferta"
      },
      {
              /* SGAE V20.22 | PESTAÑA [inscripciones] = «Mis inscripciones».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderInscripciones.
 * HTML que se crea: /vistas/alumno/js/secciones/02-render-oferta.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "inscripciones",
        "etiqueta": "Mis inscripciones",
        "htmlId": "nav-inscripciones"
      },
      {
              /* SGAE V20.22 | PESTAÑA [historial] = «Mi historial».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderHistorial.
 * HTML que se crea: /vistas/alumno/js/expediente.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java.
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
              /* SGAE V20.22 | PESTAÑA [constancias] = «Mi constancia».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderConstancias.
 * HTML que se crea: /vistas/alumno/js/expediente.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "constancias",
        "etiqueta": "Constancias históricas",
        "htmlId": "nav-constancias"
      },
      {
              /* SGAE V20.22 | PESTAÑA [eventos] = «Eventos».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderEventos.
 * HTML que se crea: /vistas/alumno/js/expediente.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java.
 * Diseño: /vistas/alumno/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "eventos",
        "etiqueta": "Eventos",
        "htmlId": "nav-eventos"
      },
      {
              /* SGAE V20.22 | PESTAÑA [avisos] = «Avisos de actividades».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> renderAvisos.
 * HTML que se crea: /vistas/alumno/js/secciones/03-show-notice.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/alumno; Controller de referencia: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java.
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
              /* SGAE V20.22 | PESTAÑA [cuenta] = «Mi cuenta».
 * Al pulsar: menú alumno/js/navegacion/menu.js -> enrutador del portal -> SGAEMiCuenta.render.
 * HTML que se crea: /compartido/js/mi-cuenta.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/auth; Controller de referencia: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java.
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
 root.SGAEAlumnoMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
    /* SGAE | método: iniciar
   * Función: coordina la navegación, la sesión o el arranque.
   * Relación: vista alumno/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
iniciar(alSeleccionar){
   if(!root.SGAENavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGAENavegacion.montar({
     origen:'/vistas/alumno/js/navegacion/menu.js',contenedor:'#alumno-nav',grupos:GRUPOS,atributo:'data-section',activo:'oferta',
     alSeleccionar
   });
   return instancia;
  },
    /* SGAE | método: seleccionar
   * Función: implementa la operación local seleccionar.
   * Relación: vista alumno/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
    /* SGAE | método: etiqueta
   * Función: implementa la operación local etiqueta.
   * Relación: vista alumno/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
