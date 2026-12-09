/*
 * GUÍA SGCC UI13.39 | Define los nombres visibles, identificadores y agrupaciones de opciones del menú del portal. El identificador conecta con la ruta y el renderizador; cambiar el texto no requiere renombrarlo.
 * Ubicación: src/main/resources/static/vistas/docente/js/navegacion/menu.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: iniciar, seleccionar, cerrar, etiqueta.
 * Segmentos API: /api/maestro, /api/inventario, /api/auth.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Docentes > DOCENCIA > Mis estudiantes y asistencia [alumnos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Docentes > DOCENCIA > Mi rúbrica [rubrica] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Docentes > DOCENCIA > Actividades evaluables [evaluables] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Docentes > DOCENCIA > Calificaciones [calificaciones] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Docentes > EVENTOS > Eventos y asistencia [eventos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Docentes > RECURSOS > Mi inventario [inventario] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Docentes > CUENTA > Mi cuenta [cuenta] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | Mapa vigente: LOCALIZADOR_PESTANAS.md y docs/mantenimiento/. Para anexar contenido sin datos: pestanas/anexos.html del mismo portal. Los comentarios históricos pueden referirse a HTML en JS que ya fue separado. */

/* SGCC V20.24 | EDICIÓN DURANTE LA EVALUACIÓN
 * ESTE ARCHIVO SÓLO CAMBIA LOS NOMBRES / EL ORDEN / LA AGRUPACIÓN DEL MENÚ.
 * El HTML de cada opción se dibuja en otro archivo; las rutas verificadas son:
 * - alumnos: /vistas/docente/js/pestanas/asistencia.js :: renderAsistencia
 * - rubrica: /vistas/docente/js/pestanas/rubrica.js :: renderRubrica
 * - evaluables: /vistas/docente/js/pestanas/evaluables.js :: renderEvaluables
 * - calificaciones: /vistas/docente/js/pestanas/calificaciones.js :: renderCalificaciones
 * - eventos: /vistas/docente/js/pestanas/eventos.js :: renderEventos
 * - inventario: /vistas/docente/js/pestanas/inventario.js :: renderInventario
 * - cuenta: /compartido/js/mi-cuenta.js :: SGCCMiCuenta.render
 * Renderizador/cambio: js/maestro.js :: navegar(sec)/pintar()
 * Estilos: /vistas/docente/css/portal.css; /vistas/docente/css/estilos-locales.css; /compartido/css/panel.css.
 * Para modificar sólo un título del menú: edita «etiqueta», conserva «id», «htmlId» y el listener.
 */

/* SGCC V20.18 | CATÁLOGO DEL MENÚ DE DOCENTE
 * Cada GRUPOS[].items[] contiene id (clave de navegación) y etiqueta (texto).
 * HTML: vistas/docente/index.html; destino: js/maestro.js.
 * Control de apertura, clics y estado: compartido/js/navegacion.js.
 * Modificar solo etiqueta para cambiar nombres; modificar id exige actualizar enrutamiento, render y pruebas.
 * No ofrece permisos: autoriza siempre el Controller Java.
 */
/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/navegacion/menu.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGCC V20.17 | Menú de docente (NO contiene operaciones de SQL).
 * Ubicación: src/main/resources/static/vistas/docente/js/navegacion/menu.js
 * HTML: /vistas/docente/index.html | CSS: /compartido/css/panel.css
 * Utilidad DOM: /compartido/js/navegacion.js
 * Comandos de la vista: /vistas/docente/js/ (orquestadores y módulos por pestaña).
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
    "nombre": "DOCENCIA",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [alumnos] = «Mis estudiantes y asistencia».
 * Al pulsar: menú docente/js/navegacion/menu.js -> enrutador del portal -> pintar.
 * HTML que se crea: /vistas/docente/js/maestro.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/maestro; Controller de referencia: src/main/java/sgcc/modulos/maestros/MaestroController.java.
 * Diseño: /vistas/docente/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "alumnos",
        "etiqueta": "Mis estudiantes y asistencia"
      },
      {
              /* SGCC V20.22 | PESTAÑA [rubrica] = «Mi rúbrica».
 * Al pulsar: menú docente/js/navegacion/menu.js -> enrutador del portal -> renderRubrica.
 * HTML que se crea: /vistas/docente/js/pestanas/rubrica.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/maestro; Controller de referencia: src/main/java/sgcc/modulos/maestros/MaestroController.java.
 * Diseño: /vistas/docente/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "rubrica",
        "etiqueta": "Mi rúbrica"
      },
      {
              /* SGCC V20.22 | PESTAÑA [evaluables] = «Actividades evaluables».
 * Al pulsar: menú docente/js/navegacion/menu.js -> enrutador del portal -> renderEvaluables.
 * HTML que se crea: /vistas/docente/js/pestanas/evaluables.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/maestro; Controller de referencia: src/main/java/sgcc/modulos/maestros/MaestroController.java.
 * Diseño: /vistas/docente/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "evaluables",
        "etiqueta": "Actividades evaluables"
      },
      {
              /* SGCC V20.22 | PESTAÑA [calificaciones] = «Calificaciones».
 * Al pulsar: menú docente/js/navegacion/menu.js -> enrutador del portal -> renderCalificaciones.
 * HTML que se crea: /vistas/docente/js/pestanas/calificaciones.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/maestro; Controller de referencia: src/main/java/sgcc/modulos/maestros/MaestroController.java.
 * Diseño: /vistas/docente/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "calificaciones",
        "etiqueta": "Calificaciones"
      }
    ]
  },
  {
    "nombre": "EVENTOS",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [eventos] = «Eventos y asistencia».
 * Al pulsar: menú docente/js/navegacion/menu.js -> enrutador del portal -> renderEventos.
 * HTML que se crea: /vistas/docente/js/pestanas/eventos.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/maestro; Controller de referencia: src/main/java/sgcc/modulos/maestros/MaestroController.java.
 * Diseño: /vistas/docente/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "eventos",
        "etiqueta": "Eventos y asistencia"
      }
    ]
  },
  {
    "nombre": "RECURSOS",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [inventario] = «Mi inventario».
 * Al pulsar: menú docente/js/navegacion/menu.js -> enrutador del portal -> renderInventario.
 * HTML que se crea: /vistas/docente/js/pestanas/inventario.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/inventario; Controller de referencia: src/main/java/sgcc/modulos/maestros/MaestroController.java.
 * Diseño: /vistas/docente/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "inventario",
        "etiqueta": "Mi inventario"
      }
    ]
  },
  {
    "nombre": "CUENTA",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [cuenta] = «Mi cuenta».
 * Al pulsar: menú docente/js/navegacion/menu.js -> enrutador del portal -> SGCCMiCuenta.render.
 * HTML que se crea: /compartido/js/mi-cuenta.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/auth; Controller de referencia: src/main/java/sgcc/modulos/maestros/MaestroController.java.
 * Diseño: /vistas/docente/css/portal.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "cuenta",
        "etiqueta": "Mi cuenta"
      }
    ]
  }
];
 let instancia=null;
 root.SGCCDocenteMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
    /* SGCC | método: iniciar
   * Función: coordina la navegación, la sesión o el arranque.
   * Relación: vista docente/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
iniciar(alSeleccionar,inventarioHabilitado=false){
   // UI13.21 | Ocultar la opción y su grupo si queda vacío. El servidor bloquea también las API.
   const visibles=GRUPOS.map(g=>({...g,items:g.items.filter(i=>inventarioHabilitado||i.id!=='inventario')})).filter(g=>g.items.length);
   if(!root.SGCCNavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGCCNavegacion.montar({
     origen:'/vistas/docente/js/navegacion/menu.js',contenedor:'#docente-nav',grupos:visibles,atributo:'data-section',activo:'alumnos',
     alSeleccionar
   });
   return instancia;
  },
    /* SGCC | método: seleccionar
   * Función: implementa la operación local seleccionar.
   * Relación: vista docente/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
    /* SGCC | método: etiqueta
   * Función: implementa la operación local etiqueta.
   * Relación: vista docente/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
