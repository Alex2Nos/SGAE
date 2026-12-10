/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/jefatura/js/navegacion/menu.js
 * PARA QUÉ SIRVE: Acciones de jefatura: menu. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L429–438 | Función iniciar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: alSeleccionar, inventarioHabilitado | llamadas: GRUPOS.map(g=>({...g,items:g.items.filter(i=>inventarioHabilitado||i.id!=='inventario')})).filter, GRUPOS.map, g.items.filter, root.SGAENavegacion.montar | controles/rutas:
 * L444 | Función seleccionar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: instancia?.seleccionar | controles/rutas:
 * L445 | Función cerrar | Cierra el elemento indicado por su nombre. | Entradas: | llamadas: instancia?.cerrar | controles/rutas:
 * L451 | Función etiqueta | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: GRUPOS.flatMap(g=>g.items).find, GRUPOS.flatMap | controles/rutas:
 */

/* UI13.20 | Mapa vigente: docs/mantenimiento/LOCALIZADOR_PESTANAS.html y docs/mantenimiento/. Para anexar contenido sin datos: pestanas/anexos.html del mismo portal. Los comentarios históricos pueden referirse a HTML en JS que ya fue separado. */

/* SGAE V20.24 | EDICIÓN DURANTE LA EVALUACIÓN
 * ESTE ARCHIVO SÓLO CAMBIA LOS NOMBRES / EL ORDEN / LA AGRUPACIÓN DEL MENÚ.
 * El HTML de cada opción se dibuja en otro archivo; las rutas verificadas son:
 * - inicio: /vistas/jefatura/js/inicio-y-navegacion/02-render-home.js :: renderHome
 * - reportes-vivo: /vistas/jefatura/js/reportes/reportes-personalizados.js :: renderReports
 * - reportes: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("reportes")
 * - actividades: /vistas/jefatura/js/actividades/actividades-lista.js :: renderActividades
 * - grupos: /vistas/jefatura/js/grupos/grupos-lista.js :: renderGrupos
 * - periodos: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("periodos")
 * - horarios-lugares: /vistas/jefatura/js/horarios-lugares/09-render-horarios-ylugares.js :: renderHorariosYLugares
 * - turnos: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("turnos")
 * - categorias: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("categorias")
 * - lugares: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("lugares")
 * - planteles: /vistas/jefatura/js/lugares/lugares-externos.js :: renderLugaresExternos (reutiliza renderResource)
 * - eventos: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("eventos")
 * - inventario: /vistas/jefatura/js/inventario/03-render-inventario.js :: renderInventario
 * - alumnos: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("alumnos")
 * - altas-masivas: /compartido/js/altas-cuentas.js :: SGAEAltas.importar
 * - ventana-cuentas: /compartido/js/altas-cuentas.js :: SGAEAltas.ventana
 * - listas: /vistas/jefatura/js/inicio-y-navegacion/02-render-home.js :: renderListasView
 * - constancias: /vistas/jefatura/js/constancias/06-render-constancias.js :: renderConstancias
 * - historicas: /vistas/jefatura/js/constancias/constancias-historicas.js :: renderHistoricasPendientes
 * - exportar: /vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js :: renderExport
 * - docentes: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("docentes")
 * - maestros: /vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js :: renderMaestros
 * - micuenta: /vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js :: renderAccount
 * Renderizador/cambio: js/jefe.js :: navigate(key)
 * Estilos: /vistas/jefatura/css/vistas.css; /compartido/css/panel.css.
 * Para modificar sólo un título del menú: edita «etiqueta», conserva «id», «htmlId» y el listener.
 */

/* SGAE V20.18 | CATÁLOGO DEL MENÚ DE JEFATURA
 * Cada GRUPOS[].items[] contiene id (clave de navegación) y etiqueta (texto).
 * HTML: vistas/jefatura/index.html; destino: js/jefe.js.
 * Control de apertura, clics y estado: compartido/js/navegacion.js.
 * Modificar solo etiqueta para cambiar nombres; modificar id exige actualizar enrutamiento, render y pruebas.
 * No ofrece permisos: autoriza siempre el Controller Java.
 */
/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/jefatura/js/navegacion/menu.js
 * Vista(s): jefatura
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AltaMasivaController.java, ConstanciaHistoricaController.java, InventarioPrestamosController.java, JefeDepartamentoController.java, NoControlController.java, OfertaGestionController.java (y catálogo backend)
 */
/* SGAE V20.17 | Menú de jefatura (NO contiene operaciones de SQL).
 * Ubicación: src/main/resources/static/vistas/jefatura/js/navegacion/menu.js
 * HTML: /vistas/jefatura/index.html | CSS: /compartido/css/panel.css
 * Utilidad DOM: /compartido/js/navegacion.js
 * Comandos de la vista: /vistas/jefatura/js/ (orquestadores y módulos por pestaña).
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
    "nombre": "SUPERVISIÓN",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [inicio] = «Inicio».
 * MENÚ: este archivo, campo «etiqueta»; id «inicio» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/inicio-y-navegacion/02-render-home.js :: renderHome.
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "inicio",
        "etiqueta": "Inicio"
      },
      {
              /* SGAE V20.22 | PESTAÑA [reportes-vivo] = «Reportes del periodo».
 * MENÚ: este archivo, campo «etiqueta»; id «reportes-vivo» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/reportes/reportes-personalizados.js :: renderReports.
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "reportes-vivo",
        "etiqueta": "Reportes del periodo"
      }
      // V20.28.9: se retira Archivo de reportes del menú; los informes históricos se conservan.
    ]
  },
  {
    "nombre": "OFERTA",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [actividades] = «Actividades».
 * MENÚ: este archivo, campo «etiqueta»; id «actividades» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/actividades/actividades-lista.js :: renderActividades.
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "actividades",
        "etiqueta": "Actividades"
      },
      {
              /* SGAE V20.22 | PESTAÑA [grupos] = «Grupos y cupos».
 * MENÚ: este archivo, campo «etiqueta»; id «grupos» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/grupos/grupos-lista.js :: renderGrupos.
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "grupos",
        "etiqueta": "Grupos y cupos"
      },
      {
              /* SGAE V20.22 | PESTAÑA [periodos] = «Periodos escolares».
 * MENÚ: este archivo, campo «etiqueta»; id «periodos» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("periodos").
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "periodos",
        "etiqueta": "Periodos escolares"
      },
      {
              /* SGAE V20.22 | PESTAÑA [horarios-lugares] = «Horarios y lugares».
 * MENÚ: este archivo, campo «etiqueta»; id «horarios-lugares» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/horarios-lugares/09-render-horarios-ylugares.js :: renderHorariosYLugares.
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "horarios-lugares",
        "etiqueta": "Horarios y lugares"
      },
      {
              /* SGAE V20.22 | PESTAÑA [turnos] = «Turnos».
 * MENÚ: este archivo, campo «etiqueta»; id «turnos» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("turnos").
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "turnos",
        "etiqueta": "Turnos"
      },
      {
              /* SGAE V20.22 | PESTAÑA [categorias] = «Categorías».
 * MENÚ: este archivo, campo «etiqueta»; id «categorias» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("categorias").
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "categorias",
        "etiqueta": "Categorías"
      },
      {
              /* SGAE V20.22 | PESTAÑA [lugares] = «Lugares».
 * MENÚ: este archivo, campo «etiqueta»; id «lugares» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("lugares").
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "lugares",
        "etiqueta": "Lugares internos"
      },
      {
              /* SGAE V20.22 | PESTAÑA [planteles] = «Lugares externos».
 * MENÚ: este archivo, campo «etiqueta»; id «planteles» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/lugares/lugares-externos.js :: renderLugaresExternos (reutiliza renderResource).
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "planteles",
        "etiqueta": "Lugares externos"
      },
      {
              /* SGAE V20.22 | PESTAÑA [eventos] = «Eventos».
 * MENÚ: este archivo, campo «etiqueta»; id «eventos» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("eventos").
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "eventos",
        "etiqueta": "Eventos"
      }
    ]
  },
  {
    "nombre": "INVENTARIO",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [inventario] = «Inventario / Artículos».
 * MENÚ: este archivo, campo «etiqueta»; id «inventario» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/inventario/03-render-inventario.js :: renderInventario.
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "inventario",
        "etiqueta": "Inventario / Artículos"
      }
    ]
  },
  {
    "nombre": "ESTUDIANTES",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [alumnos] = «Estudiantes».
 * MENÚ: este archivo, campo «etiqueta»; id «alumnos» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("alumnos").
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "alumnos",
        "etiqueta": "Estudiantes"
      },
      {
              /* SGAE V20.22 | PESTAÑA [altas-masivas] = «Importación masiva y cuentas».
 * MENÚ: este archivo, campo «etiqueta»; id «altas-masivas» es contrato de navegación.
 * HTML DINÁMICO: /compartido/js/altas-cuentas.js :: SGAEAltas.importar.
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "altas-masivas",
        "etiqueta": "Importación masiva y cuentas"
      },
      {
              /* SGAE V20.22 | PESTAÑA [ventana-cuentas] = «Periodo de inscripciones».
 * MENÚ: este archivo, campo «etiqueta»; id «ventana-cuentas» es contrato de navegación.
 * HTML DINÁMICO: /compartido/js/altas-cuentas.js :: SGAEAltas.ventana.
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "ventana-cuentas",
        "etiqueta": "Periodo de inscripciones"
      },
      {
              /* SGAE V20.22 | PESTAÑA [listas] = «Listas de estudiantes».
 * MENÚ: este archivo, campo «etiqueta»; id «listas» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/inicio-y-navegacion/02-render-home.js :: renderView("listas").
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "listas",
        "etiqueta": "Listas de estudiantes"
      }
    ]
  },
  {
    "nombre": "CONSTANCIAS",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [constancias] = «Constancias».
 * MENÚ: este archivo, campo «etiqueta»; id «constancias» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/constancias/06-render-constancias.js :: renderConstancias.
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "creditos", "etiqueta": "Continuidad y créditos"
      }, {
      "id": "constancias",
        "etiqueta": "Constancias"
      },
      {
              /* SGAE V20.22 | PESTAÑA [historicas] = «Regularización histórica».
 * MENÚ: este archivo, campo «etiqueta»; id «historicas» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/constancias/constancias-historicas.js :: renderHistoricasPendientes.
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "historicas",
        "etiqueta": "Regularización histórica"
      },
      {
              /* SGAE V20.22 | PESTAÑA [exportar] = «Exportar a Excel / CSV».
 * MENÚ: este archivo, campo «etiqueta»; id «exportar» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js :: renderExport.
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "exportar",
        "etiqueta": "Exportar a Excel / CSV"
      }
    ]
  },
  {
    "nombre": "PERSONAL",
    "items": [
      {
              /* SGAE V20.22 | PESTAÑA [docentes] = «Docentes y empleados».
 * MENÚ: este archivo, campo «etiqueta»; id «docentes» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("docentes").
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "docentes",
        "etiqueta": "Docentes y empleados"
      },
      {
              /* SGAE V20.22 | PESTAÑA [maestros] = «Gestión de Docentes».
 * MENÚ: este archivo, campo «etiqueta»; id «maestros» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js :: renderMaestros.
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "maestros",
        "etiqueta": "Gestión de Docentes"
      },
      {
              /* SGAE V20.22 | PESTAÑA [micuenta] = «Mis datos y seguridad».
 * MENÚ: este archivo, campo «etiqueta»; id «micuenta» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js :: renderAccount.
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "micuenta",
        "etiqueta": "Mis datos y seguridad"
      }
    ]
  }
];
 let instancia=null;
 root.SGAEJefaturaMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
    /* SGAE | método: iniciar
   * Función: coordina la navegación, la sesión o el arranque.
   * Relación: vista jefatura/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
iniciar(alSeleccionar,inventarioHabilitado=false){
   // UI13.21 | Ocultar la opción y su grupo si queda vacío. El servidor bloquea también las API.
   const visibles=GRUPOS.map(g=>({...g,items:g.items.filter(i=>inventarioHabilitado||i.id!=='inventario')})).filter(g=>g.items.length);
   if(!root.SGAENavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGAENavegacion.montar({
     origen:'/vistas/jefatura/js/navegacion/menu.js',contenedor:'#dept-nav',grupos:visibles,atributo:'data-view',activo:'inicio',
     alSeleccionar
   });
   return instancia;
  },
    /* SGAE | método: seleccionar
   * Función: implementa la operación local seleccionar.
   * Relación: vista jefatura/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
    /* SGAE | método: etiqueta
   * Función: implementa la operación local etiqueta.
   * Relación: vista jefatura/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
