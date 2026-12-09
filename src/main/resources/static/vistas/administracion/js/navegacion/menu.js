/*
 * GUÍA SGCC UI13.39 | Define los nombres visibles, identificadores y agrupaciones de opciones del menú del portal. El identificador conecta con la ruta y el renderizador; cambiar el texto no requiere renombrarlo.
 * Ubicación: src/main/resources/static/vistas/administracion/js/navegacion/menu.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: iniciar, seleccionar, cerrar, etiqueta.
 * Segmentos API: /api/admin/usuarios, /api/altas, /api/admin/permisos, /api/admin/bitacora, /api/admin/estado.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Accesos > Cuentas y accesos [usuarios] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Administración > Accesos > Periodo de inscripciones [activacion] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Administración > Accesos > Roles y permisos [permisos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Administración > Auditoría > Bitácora [bitacora] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Administración > Servidor > Estado del sistema [estado] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Administración > Servidor > Estado de servicios [servicios] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Administración > Servidor > Respaldos [respaldos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Administración > Personal > Mi cuenta [cuenta] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | Mapa vigente: LOCALIZADOR_PESTANAS.md y docs/mantenimiento/. Para anexar contenido sin datos: pestanas/anexos.html del mismo portal. Los comentarios históricos pueden referirse a HTML en JS que ya fue separado. */

/* SGCC V20.24 | EDICIÓN DURANTE LA EVALUACIÓN
 * ESTE ARCHIVO SÓLO CAMBIA LOS NOMBRES / EL ORDEN / LA AGRUPACIÓN DEL MENÚ.
 * El HTML de cada opción se dibuja en otro archivo; las rutas verificadas son:
 * - usuarios: /vistas/administracion/js/secciones/02-render-users.js :: renderUsers
 * - activacion: /vistas/administracion/js/admin.js :: go("activacion")
 * - permisos: /vistas/administracion/js/secciones/04-open-relevo-form.js :: renderPermissions
 * - bitacora: /vistas/administracion/js/secciones/05-render-log.js :: renderLog
 * - estado: /vistas/administracion/js/secciones/05-render-log.js :: renderStatus
 * - respaldos: /vistas/administracion/js/secciones/05-render-log.js :: renderBackups
 * - cuenta: /vistas/administracion/js/secciones/06-render-account.js :: renderAccount
 * Renderizador/cambio: js/admin.js :: go(section)
 * Estilos: /vistas/administracion/css/estilos-locales.css; /compartido/css/panel.css.
 * Para modificar sólo un título del menú: edita «etiqueta», conserva «id», «htmlId» y el listener.
 */

/* SGCC V20.18 | CATÁLOGO DEL MENÚ DE ADMINISTRACION
 * Cada GRUPOS[].items[] contiene id (clave de navegación) y etiqueta (texto).
 * HTML: vistas/administracion/index.html; destino: js/admin.js.
 * Control de apertura, clics y estado: compartido/js/navegacion.js.
 * Modificar solo etiqueta para cambiar nombres; modificar id exige actualizar enrutamiento, render y pruebas.
 * No ofrece permisos: autoriza siempre el Controller Java.
 */
/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/administracion/js/navegacion/menu.js
 * Vista(s): administracion
 * HTML: src/main/resources/static/vistas/administracion/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AdministracionController.java, AltaMasivaController.java, NoControlController.java, RecuperacionController.java, UsuarioController.java
 */
/* SGCC V20.17 | Menú de administracion (NO contiene operaciones de SQL).
 * Ubicación: src/main/resources/static/vistas/administracion/js/navegacion/menu.js
 * HTML: /vistas/administracion/index.html | CSS: /compartido/css/panel.css
 * Utilidad DOM: /compartido/js/navegacion.js
 * Comandos de la vista: /vistas/administracion/js/ (orquestadores y módulos por pestaña).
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
    "nombre": "Accesos",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [usuarios] = «Cuentas y accesos».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderUsers.
 * HTML que se crea: /vistas/administracion/js/secciones/02-render-users.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/usuarios; Controller de referencia: src/main/java/sgcc/modulos/administracion/AdministracionController.java.
 * Diseño: /vistas/administracion/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "usuarios",
        "etiqueta": "Cuentas y accesos"
      },
      {
              /* SGCC V20.22 | PESTAÑA [activacion] = «Periodo de inscripciones».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> SGCCAltas.ventana.
 * HTML que se crea: /compartido/js/altas-cuentas.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/altas; Controller de referencia: src/main/java/sgcc/modulos/administracion/AdministracionController.java.
 * Diseño: /vistas/administracion/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "activacion",
        "etiqueta": "Periodo de inscripciones"
      },
      {
              /* SGCC V20.22 | PESTAÑA [permisos] = «Roles y permisos».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderPermissions.
 * HTML que se crea: /vistas/administracion/js/secciones/04-open-relevo-form.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/permisos; Controller de referencia: src/main/java/sgcc/modulos/administracion/AdministracionController.java.
 * Diseño: /vistas/administracion/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "permisos",
        "etiqueta": "Roles y permisos"
      }
    ]
  },
  {
    "nombre": "Auditoría",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [bitacora] = «Bitácora».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderLog.
 * HTML que se crea: /vistas/administracion/js/secciones/05-render-log.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/bitacora; Controller de referencia: src/main/java/sgcc/modulos/administracion/AdministracionController.java.
 * Diseño: /vistas/administracion/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "bitacora",
        "etiqueta": "Bitácora"
      }
    ]
  },
  {
    "nombre": "Servidor",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [estado] = «Estado del sistema».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderStatus.
 * HTML que se crea: /vistas/administracion/js/secciones/05-render-log.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/estado; Controller de referencia: src/main/java/sgcc/modulos/administracion/AdministracionController.java.
 * Diseño: /vistas/administracion/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "estado",
        "etiqueta": "Estado del sistema"
      },
      {"id": "servicios", "etiqueta": "Estado de servicios"},
      {
              /* SGCC V20.22 | PESTAÑA [respaldos] = «Respaldos».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderBackups.
 * HTML que se crea: /vistas/administracion/js/secciones/05-render-log.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/respaldos; Controller de referencia: src/main/java/sgcc/modulos/administracion/AdministracionController.java.
 * Diseño: /vistas/administracion/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "respaldos",
        "etiqueta": "Respaldos"
      }
    ]
  },
  {
    "nombre": "Personal",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [cuenta] = «Mi cuenta».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderAccount.
 * HTML que se crea: /vistas/administracion/js/secciones/06-render-account.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/cuenta; Controller de referencia: src/main/java/sgcc/modulos/administracion/AdministracionController.java.
 * Diseño: /vistas/administracion/css/estilos-locales.css y /compartido/css/panel.css.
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
 root.SGCCAdminMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
    /* SGCC | método: iniciar
   * Función: coordina la navegación, la sesión o el arranque.
   * Relación: vista administracion/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
iniciar(alSeleccionar){
   if(!root.SGCCNavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGCCNavegacion.montar({
     origen:'/vistas/administracion/js/navegacion/menu.js',contenedor:'#admin-nav',grupos:GRUPOS,atributo:'data-section',activo:'usuarios',
     alSeleccionar
   });
   return instancia;
  },
    /* SGCC | método: seleccionar
   * Función: implementa la operación local seleccionar.
   * Relación: vista administracion/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
    /* SGCC | método: etiqueta
   * Función: implementa la operación local etiqueta.
   * Relación: vista administracion/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
