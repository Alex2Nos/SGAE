/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/administracion/js/navegacion/menu.js
 * PARA QUÉ SIRVE: Acciones de administracion: menu. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L191–198 | Función iniciar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: alSeleccionar | llamadas: root.SGAENavegacion.montar | controles/rutas:
 * L204 | Función seleccionar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: instancia?.seleccionar | controles/rutas:
 * L205 | Función cerrar | Cierra el elemento indicado por su nombre. | Entradas: | llamadas: instancia?.cerrar | controles/rutas:
 * L211 | Función etiqueta | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: GRUPOS.flatMap(g=>g.items).find, GRUPOS.flatMap | controles/rutas:
 */

/* UI13.20 | Mapa vigente: docs/mantenimiento/LOCALIZADOR_PESTANAS.html y docs/mantenimiento/. Para anexar contenido sin datos: pestanas/anexos.html del mismo portal. Los comentarios históricos pueden referirse a HTML en JS que ya fue separado. */

/* SGAE V20.24 | EDICIÓN DURANTE LA EVALUACIÓN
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

/* SGAE V20.18 | CATÁLOGO DEL MENÚ DE ADMINISTRACION
 * Cada GRUPOS[].items[] contiene id (clave de navegación) y etiqueta (texto).
 * HTML: vistas/administracion/index.html; destino: js/admin.js.
 * Control de apertura, clics y estado: compartido/js/navegacion.js.
 * Modificar solo etiqueta para cambiar nombres; modificar id exige actualizar enrutamiento, render y pruebas.
 * No ofrece permisos: autoriza siempre el Controller Java.
 */
/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/administracion/js/navegacion/menu.js
 * Vista(s): administracion
 * HTML: src/main/resources/static/vistas/administracion/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AdministracionController.java, AltaMasivaController.java, NoControlController.java, RecuperacionController.java, UsuarioController.java
 */
/* SGAE V20.17 | Menú de administracion (NO contiene operaciones de SQL).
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
 // Para encontrar una opción con Inspeccionar: leer data-sgae-archivo y data-sgae-opcion.
 // Este catálogo es el único lugar donde se renombran las etiquetas de este menú;
 // el renderizador y la ruta HTTP viven en los archivos indicados en cada comentario.
 const GRUPOS=[
  {
    "nombre": "Accesos",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [usuarios] = «Cuentas y accesos».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderUsers.
 * HTML que se crea: /vistas/administracion/js/secciones/02-render-users.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/usuarios; Controller de referencia: src/main/java/sgae/modulos/administracion/AdministracionController.java.
 * Diseño: /vistas/administracion/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "usuarios",
        "etiqueta": "Cuentas y accesos"
      },
      {
              /* SGAE V20.22 | PESTAÑA [activacion] = «Periodo de inscripciones».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> SGAEAltas.ventana.
 * HTML que se crea: /compartido/js/altas-cuentas.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/altas; Controller de referencia: src/main/java/sgae/modulos/administracion/AdministracionController.java.
 * Diseño: /vistas/administracion/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "activacion",
        "etiqueta": "Periodo de inscripciones"
      },
      {
              /* SGAE V20.22 | PESTAÑA [permisos] = «Roles y permisos».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderPermissions.
 * HTML que se crea: /vistas/administracion/js/secciones/04-open-relevo-form.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/permisos; Controller de referencia: src/main/java/sgae/modulos/administracion/AdministracionController.java.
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
              /* SGAE V20.22 | PESTAÑA [bitacora] = «Bitácora».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderLog.
 * HTML que se crea: /vistas/administracion/js/secciones/05-render-log.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/bitacora; Controller de referencia: src/main/java/sgae/modulos/administracion/AdministracionController.java.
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
              /* SGAE V20.22 | PESTAÑA [estado] = «Estado del sistema».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderStatus.
 * HTML que se crea: /vistas/administracion/js/secciones/05-render-log.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/estado; Controller de referencia: src/main/java/sgae/modulos/administracion/AdministracionController.java.
 * Diseño: /vistas/administracion/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "estado",
        "etiqueta": "Estado del sistema"
      },
      {"id": "servicios", "etiqueta": "Estado de servicios"},
      {
              /* SGAE V20.22 | PESTAÑA [respaldos] = «Respaldos».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderBackups.
 * HTML que se crea: /vistas/administracion/js/secciones/05-render-log.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/respaldos; Controller de referencia: src/main/java/sgae/modulos/administracion/AdministracionController.java.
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
              /* SGAE V20.22 | PESTAÑA [cuenta] = «Mi cuenta».
 * Al pulsar: menú administracion/js/navegacion/menu.js -> enrutador del portal -> renderAccount.
 * HTML que se crea: /vistas/administracion/js/secciones/06-render-account.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/admin/cuenta; Controller de referencia: src/main/java/sgae/modulos/administracion/AdministracionController.java.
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
 root.SGAEAdminMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
    /* SGAE | método: iniciar
   * Función: coordina la navegación, la sesión o el arranque.
   * Relación: vista administracion/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
iniciar(alSeleccionar){
   if(!root.SGAENavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGAENavegacion.montar({
     origen:'/vistas/administracion/js/navegacion/menu.js',contenedor:'#admin-nav',grupos:GRUPOS,atributo:'data-section',activo:'usuarios',
     alSeleccionar
   });
   return instancia;
  },
    /* SGAE | método: seleccionar
   * Función: implementa la operación local seleccionar.
   * Relación: vista administracion/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
    /* SGAE | método: etiqueta
   * Función: implementa la operación local etiqueta.
   * Relación: vista administracion/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
