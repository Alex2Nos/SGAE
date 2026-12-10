/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/secretaria/js/navegacion/menu.js
 * PARA QUÉ SIRVE: Acciones de secretaria: menu. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L207–214 | Función iniciar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: alSeleccionar | llamadas: root.SGAENavegacion.montar | controles/rutas:
 * L220 | Función seleccionar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: instancia?.seleccionar | controles/rutas:
 * L221 | Función cerrar | Cierra el elemento indicado por su nombre. | Entradas: | llamadas: instancia?.cerrar | controles/rutas:
 * L227 | Función etiqueta | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: GRUPOS.flatMap(g=>g.items).find, GRUPOS.flatMap | controles/rutas:
 */

/* UI13.20 | Mapa vigente: docs/mantenimiento/LOCALIZADOR_PESTANAS.html y docs/mantenimiento/. Para anexar contenido sin datos: pestanas/anexos.html del mismo portal. Los comentarios históricos pueden referirse a HTML en JS que ya fue separado. */

/* SGAE V20.24 | EDICIÓN DURANTE LA EVALUACIÓN
 * ESTE ARCHIVO SÓLO CAMBIA LOS NOMBRES / EL ORDEN / LA AGRUPACIÓN DEL MENÚ.
 * El HTML de cada opción se dibuja en otro archivo; las rutas verificadas son:
 * - constancias: /vistas/secretaria/js/secciones/02-sec-render-constancias.js :: secRenderConstancias
 * - validaciones: /vistas/secretaria/js/secciones/03-sec-generate.js :: secRenderValidaciones
 * - listas: /vistas/secretaria/js/secciones/03-sec-generate.js :: secRenderListas
 * - padron: /vistas/secretaria/js/secciones/03-sec-generate.js :: secRenderPadron
 * - sin-inscripcion: /vistas/secretaria/js/secciones/04-sec-fila-estudiante.js :: secRenderSinInscripcion
 * - actividades: /vistas/secretaria/js/secciones/04-sec-fila-estudiante.js :: secRenderActividades
 * - exportar: /vistas/secretaria/js/secciones/04-sec-fila-estudiante.js :: secRenderExportar
 * - cuenta: /vistas/secretaria/js/secretaria.js :: secChange("cuenta")
 * Renderizador/cambio: js/secretaria.js :: secChange(tab)
 * Estilos: /vistas/secretaria/css/secretaria.css; /vistas/secretaria/css/estilos-locales.css; /compartido/css/panel.css.
 * Para modificar sólo un título del menú: edita «etiqueta», conserva «id», «htmlId» y el listener.
 */

/* SGAE V20.18 | CATÁLOGO DEL MENÚ DE SECRETARIA
 * Cada GRUPOS[].items[] contiene id (clave de navegación) y etiqueta (texto).
 * HTML: vistas/secretaria/index.html; destino: js/secretaria.js.
 * Control de apertura, clics y estado: compartido/js/navegacion.js.
 * Modificar solo etiqueta para cambiar nombres; modificar id exige actualizar enrutamiento, render y pruebas.
 * No ofrece permisos: autoriza siempre el Controller Java.
 */
/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/secretaria/js/navegacion/menu.js
 * Vista(s): secretaria
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, RecuperacionController.java, SecretariaController.java
 */
/* SGAE V20.17 | Menú de secretaria (NO contiene operaciones de SQL).
 * Ubicación: src/main/resources/static/vistas/secretaria/js/navegacion/menu.js
 * HTML: /vistas/secretaria/index.html | CSS: /compartido/css/panel.css
 * Utilidad DOM: /compartido/js/navegacion.js
 * Comandos de la vista: /vistas/secretaria/js/ (orquestadores y módulos por pestaña).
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
    "nombre": "CONSTANCIAS Y REVISIÓN",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [constancias] = «Constancias».
 * Al pulsar: menú secretaria/js/navegacion/menu.js -> enrutador del portal -> secRenderConstancias.
 * HTML que se crea: /vistas/secretaria/js/secciones/02-sec-render-constancias.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/secretaria/constancias; Controller de referencia: src/main/java/sgae/modulos/secretaria/SecretariaController.java.
 * Diseño: /vistas/secretaria/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "creditos", "etiqueta": "Seguimiento de créditos"
      }, {
      "id": "constancias",
        "etiqueta": "Constancias"
      },
      {
              /* SGAE V20.22 | PESTAÑA [validaciones] = «Validación de información».
 * Al pulsar: menú secretaria/js/navegacion/menu.js -> enrutador del portal -> secChange.
 * HTML que se crea: /vistas/secretaria/js/secretaria.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/secretaria/validaciones; Controller de referencia: src/main/java/sgae/modulos/secretaria/SecretariaController.java.
 * Diseño: /vistas/secretaria/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "validaciones",
        "etiqueta": "Validación de información"
      },
      {
              /* SGAE V20.22 | PESTAÑA [listas] = «Listas por grupo».
 * Al pulsar: menú secretaria/js/navegacion/menu.js -> enrutador del portal -> secChange.
 * HTML que se crea: /vistas/secretaria/js/secretaria.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/secretaria/listas; Controller de referencia: src/main/java/sgae/modulos/secretaria/SecretariaController.java.
 * Diseño: /vistas/secretaria/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "listas",
        "etiqueta": "Listas por grupo"
      }
    ]
  },
  {
    "nombre": "ESTUDIANTES",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [padron] = «Padrón completo».
 * Al pulsar: menú secretaria/js/navegacion/menu.js -> enrutador del portal -> secChange.
 * HTML que se crea: /vistas/secretaria/js/secretaria.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/secretaria; Controller de referencia: src/main/java/sgae/modulos/secretaria/SecretariaController.java.
 * Diseño: /vistas/secretaria/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "padron",
        "etiqueta": "Padrón completo"
      },
      {
              /* SGAE V20.22 | PESTAÑA [sin-inscripcion] = «Sin inscripción».
 * Al pulsar: menú secretaria/js/navegacion/menu.js -> enrutador del portal -> secChange.
 * HTML que se crea: /vistas/secretaria/js/secretaria.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/secretaria/sin-inscripcion; Controller de referencia: src/main/java/sgae/modulos/secretaria/SecretariaController.java.
 * Diseño: /vistas/secretaria/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "sin-inscripcion",
        "etiqueta": "Sin inscripción"
      }
    ]
  },
  {
    "nombre": "OFERTA Y REPORTES",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [actividades] = «Actividades».
 * Al pulsar: menú secretaria/js/navegacion/menu.js -> enrutador del portal -> secChange.
 * HTML que se crea: /vistas/secretaria/js/secretaria.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/secretaria; Controller de referencia: src/main/java/sgae/modulos/secretaria/SecretariaController.java.
 * Diseño: /vistas/secretaria/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "actividades",
        "etiqueta": "Actividades"
      },
      {
              /* SGAE V20.22 | PESTAÑA [exportar] = «Exportar reportes».
 * Al pulsar: menú secretaria/js/navegacion/menu.js -> enrutador del portal -> secChange.
 * HTML que se crea: /vistas/secretaria/js/secretaria.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/secretaria; Controller de referencia: src/main/java/sgae/modulos/secretaria/SecretariaController.java.
 * Diseño: /vistas/secretaria/css/estilos-locales.css y /compartido/css/panel.css.
 * EDITAR: aquí «etiqueta» renombra el MENÚ; el título y columnas de dentro se editan
 * en el renderizador/catálogo indicados, SIN renombrar «id».
 */


      "id": "exportar",
        "etiqueta": "Exportar reportes"
      }
    ]
  },
  {
    "nombre": "CUENTA",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [cuenta] = «Mi cuenta».
 * Al pulsar: menú secretaria/js/navegacion/menu.js -> enrutador del portal -> SGAEMiCuenta.render.
 * HTML que se crea: /compartido/js/mi-cuenta.js; NO está escrito como otra página .html.
 * Datos (ruta orientativa): /api/auth; Controller de referencia: src/main/java/sgae/modulos/secretaria/SecretariaController.java.
 * Diseño: /vistas/secretaria/css/estilos-locales.css y /compartido/css/panel.css.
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
 root.SGAESecretariaMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
    /* SGAE | método: iniciar
   * Función: coordina la navegación, la sesión o el arranque.
   * Relación: vista secretaria/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
iniciar(alSeleccionar){
   if(!root.SGAENavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGAENavegacion.montar({
     origen:'/vistas/secretaria/js/navegacion/menu.js',contenedor:'#secretaria-nav',grupos:GRUPOS,atributo:'data-section',activo:'constancias',
     alSeleccionar
   });
   return instancia;
  },
    /* SGAE | método: seleccionar
   * Función: implementa la operación local seleccionar.
   * Relación: vista secretaria/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
    /* SGAE | método: etiqueta
   * Función: implementa la operación local etiqueta.
   * Relación: vista secretaria/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
