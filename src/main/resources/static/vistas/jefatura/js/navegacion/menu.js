/*
 * GUÍA SGCC UI13.39 | Define los nombres visibles, identificadores y agrupaciones de opciones del menú del portal. El identificador conecta con la ruta y el renderizador; cambiar el texto no requiere renombrarlo.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/navegacion/menu.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: iniciar, seleccionar, cerrar, etiqueta.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > SUPERVISIÓN > Inicio [inicio] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > SUPERVISIÓN > Reportes del periodo [reportes-vivo] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > OFERTA > Actividades [actividades] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > OFERTA > Grupos y cupos [grupos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > OFERTA > Periodos escolares [periodos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > OFERTA > Horarios y lugares [horarios-lugares] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > OFERTA > Turnos [turnos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > OFERTA > Categorías [categorias] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > OFERTA > Lugares internos [lugares] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > OFERTA > Lugares externos [planteles] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > OFERTA > Eventos [eventos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > INVENTARIO > Inventario / Artículos [inventario] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > ESTUDIANTES > Estudiantes [alumnos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > ESTUDIANTES > Importación masiva y cuentas [altas-masivas] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > ESTUDIANTES > Periodo de inscripciones [ventana-cuentas] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > ESTUDIANTES > Listas de estudiantes [listas] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > CONSTANCIAS > Continuidad y créditos [creditos] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > CONSTANCIAS > Constancias [constancias] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > CONSTANCIAS > Regularización histórica [historicas] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > CONSTANCIAS > Exportar a Excel / CSV [exportar] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > PERSONAL > Docentes y empleados [docentes] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > PERSONAL > Gestión de Docentes [maestros] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Jefe de Departamento > PERSONAL > Mis datos y seguridad [micuenta] | ficha en docs/mantenimiento/INDICE_ARCHIVOS.md
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | Mapa vigente: LOCALIZADOR_PESTANAS.md y docs/mantenimiento/. Para anexar contenido sin datos: pestanas/anexos.html del mismo portal. Los comentarios históricos pueden referirse a HTML en JS que ya fue separado. */

/* SGCC V20.24 | EDICIÓN DURANTE LA EVALUACIÓN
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
 * - altas-masivas: /compartido/js/altas-cuentas.js :: SGCCAltas.importar
 * - ventana-cuentas: /compartido/js/altas-cuentas.js :: SGCCAltas.ventana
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

/* SGCC V20.18 | CATÁLOGO DEL MENÚ DE JEFATURA
 * Cada GRUPOS[].items[] contiene id (clave de navegación) y etiqueta (texto).
 * HTML: vistas/jefatura/index.html; destino: js/jefe.js.
 * Control de apertura, clics y estado: compartido/js/navegacion.js.
 * Modificar solo etiqueta para cambiar nombres; modificar id exige actualizar enrutamiento, render y pruebas.
 * No ofrece permisos: autoriza siempre el Controller Java.
 */
/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/jefatura/js/navegacion/menu.js
 * Vista(s): jefatura
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AltaMasivaController.java, ConstanciaHistoricaController.java, InventarioPrestamosController.java, JefeDepartamentoController.java, NoControlController.java, OfertaGestionController.java (y catálogo backend)
 */
/* SGCC V20.17 | Menú de jefatura (NO contiene operaciones de SQL).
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
 // Para encontrar una opción con Inspeccionar: leer data-sgcc-archivo y data-sgcc-opcion.
 // Este catálogo es el único lugar donde se renombran las etiquetas de este menú;
 // el renderizador y la ruta HTTP viven en los archivos indicados en cada comentario.
 const GRUPOS=[
  {
    "nombre": "SUPERVISIÓN",
    "items": [
      {
              /* SGCC V20.22 | PESTAÑA [inicio] = «Inicio».
 * MENÚ: este archivo, campo «etiqueta»; id «inicio» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/inicio-y-navegacion/02-render-home.js :: renderHome.
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "inicio",
        "etiqueta": "Inicio"
      },
      {
              /* SGCC V20.22 | PESTAÑA [reportes-vivo] = «Reportes del periodo».
 * MENÚ: este archivo, campo «etiqueta»; id «reportes-vivo» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/reportes/reportes-personalizados.js :: renderReports.
 * Controller: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java; datos/acciones mediante endpoint del módulo.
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
              /* SGCC V20.22 | PESTAÑA [actividades] = «Actividades».
 * MENÚ: este archivo, campo «etiqueta»; id «actividades» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/actividades/actividades-lista.js :: renderActividades.
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "actividades",
        "etiqueta": "Actividades"
      },
      {
              /* SGCC V20.22 | PESTAÑA [grupos] = «Grupos y cupos».
 * MENÚ: este archivo, campo «etiqueta»; id «grupos» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/grupos/grupos-lista.js :: renderGrupos.
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "grupos",
        "etiqueta": "Grupos y cupos"
      },
      {
              /* SGCC V20.22 | PESTAÑA [periodos] = «Periodos escolares».
 * MENÚ: este archivo, campo «etiqueta»; id «periodos» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("periodos").
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "periodos",
        "etiqueta": "Periodos escolares"
      },
      {
              /* SGCC V20.22 | PESTAÑA [horarios-lugares] = «Horarios y lugares».
 * MENÚ: este archivo, campo «etiqueta»; id «horarios-lugares» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/horarios-lugares/09-render-horarios-ylugares.js :: renderHorariosYLugares.
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "horarios-lugares",
        "etiqueta": "Horarios y lugares"
      },
      {
              /* SGCC V20.22 | PESTAÑA [turnos] = «Turnos».
 * MENÚ: este archivo, campo «etiqueta»; id «turnos» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("turnos").
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "turnos",
        "etiqueta": "Turnos"
      },
      {
              /* SGCC V20.22 | PESTAÑA [categorias] = «Categorías».
 * MENÚ: este archivo, campo «etiqueta»; id «categorias» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("categorias").
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "categorias",
        "etiqueta": "Categorías"
      },
      {
              /* SGCC V20.22 | PESTAÑA [lugares] = «Lugares».
 * MENÚ: este archivo, campo «etiqueta»; id «lugares» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("lugares").
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "lugares",
        "etiqueta": "Lugares internos"
      },
      {
              /* SGCC V20.22 | PESTAÑA [planteles] = «Lugares externos».
 * MENÚ: este archivo, campo «etiqueta»; id «planteles» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/lugares/lugares-externos.js :: renderLugaresExternos (reutiliza renderResource).
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "planteles",
        "etiqueta": "Lugares externos"
      },
      {
              /* SGCC V20.22 | PESTAÑA [eventos] = «Eventos».
 * MENÚ: este archivo, campo «etiqueta»; id «eventos» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("eventos").
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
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
              /* SGCC V20.22 | PESTAÑA [inventario] = «Inventario / Artículos».
 * MENÚ: este archivo, campo «etiqueta»; id «inventario» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/inventario/03-render-inventario.js :: renderInventario.
 * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; datos/acciones mediante endpoint del módulo.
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
              /* SGCC V20.22 | PESTAÑA [alumnos] = «Estudiantes».
 * MENÚ: este archivo, campo «etiqueta»; id «alumnos» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("alumnos").
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "alumnos",
        "etiqueta": "Estudiantes"
      },
      {
              /* SGCC V20.22 | PESTAÑA [altas-masivas] = «Importación masiva y cuentas».
 * MENÚ: este archivo, campo «etiqueta»; id «altas-masivas» es contrato de navegación.
 * HTML DINÁMICO: /compartido/js/altas-cuentas.js :: SGCCAltas.importar.
 * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "altas-masivas",
        "etiqueta": "Importación masiva y cuentas"
      },
      {
              /* SGCC V20.22 | PESTAÑA [ventana-cuentas] = «Periodo de inscripciones».
 * MENÚ: este archivo, campo «etiqueta»; id «ventana-cuentas» es contrato de navegación.
 * HTML DINÁMICO: /compartido/js/altas-cuentas.js :: SGCCAltas.ventana.
 * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "ventana-cuentas",
        "etiqueta": "Periodo de inscripciones"
      },
      {
              /* SGCC V20.22 | PESTAÑA [listas] = «Listas de estudiantes».
 * MENÚ: este archivo, campo «etiqueta»; id «listas» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/inicio-y-navegacion/02-render-home.js :: renderView("listas").
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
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
              /* SGCC V20.22 | PESTAÑA [constancias] = «Constancias».
 * MENÚ: este archivo, campo «etiqueta»; id «constancias» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/constancias/06-render-constancias.js :: renderConstancias.
 * Controller: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java; datos/acciones mediante endpoint del módulo.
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
              /* SGCC V20.22 | PESTAÑA [historicas] = «Regularización histórica».
 * MENÚ: este archivo, campo «etiqueta»; id «historicas» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/constancias/constancias-historicas.js :: renderHistoricasPendientes.
 * Controller: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "historicas",
        "etiqueta": "Regularización histórica"
      },
      {
              /* SGCC V20.22 | PESTAÑA [exportar] = «Exportar a Excel / CSV».
 * MENÚ: este archivo, campo «etiqueta»; id «exportar» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js :: renderExport.
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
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
              /* SGCC V20.22 | PESTAÑA [docentes] = «Docentes y empleados».
 * MENÚ: este archivo, campo «etiqueta»; id «docentes» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("docentes").
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "docentes",
        "etiqueta": "Docentes y empleados"
      },
      {
              /* SGCC V20.22 | PESTAÑA [maestros] = «Gestión de Docentes».
 * MENÚ: este archivo, campo «etiqueta»; id «maestros» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js :: renderMaestros.
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; datos/acciones mediante endpoint del módulo.
 * CSS: /vistas/jefatura/css/vistas.css y /compartido/css/panel.css.
 * CAMBIO SEGURO: texto del menú aquí; título/tabla/formulario en renderizador
 * y, en tablas genéricas, JefeDepartamentoCatalogo.java (sin cambiar campo SQL).
 */


      "id": "maestros",
        "etiqueta": "Gestión de Docentes"
      },
      {
              /* SGCC V20.22 | PESTAÑA [micuenta] = «Mis datos y seguridad».
 * MENÚ: este archivo, campo «etiqueta»; id «micuenta» es contrato de navegación.
 * HTML DINÁMICO: /vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js :: renderAccount.
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java; datos/acciones mediante endpoint del módulo.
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
 root.SGCCJefaturaMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
    /* SGCC | método: iniciar
   * Función: coordina la navegación, la sesión o el arranque.
   * Relación: vista jefatura/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
iniciar(alSeleccionar,inventarioHabilitado=false){
   // UI13.21 | Ocultar la opción y su grupo si queda vacío. El servidor bloquea también las API.
   const visibles=GRUPOS.map(g=>({...g,items:g.items.filter(i=>inventarioHabilitado||i.id!=='inventario')})).filter(g=>g.items.length);
   if(!root.SGCCNavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGCCNavegacion.montar({
     origen:'/vistas/jefatura/js/navegacion/menu.js',contenedor:'#dept-nav',grupos:visibles,atributo:'data-view',activo:'inicio',
     alSeleccionar
   });
   return instancia;
  },
    /* SGCC | método: seleccionar
   * Función: implementa la operación local seleccionar.
   * Relación: vista jefatura/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
    /* SGCC | método: etiqueta
   * Función: implementa la operación local etiqueta.
   * Relación: vista jefatura/js; usa funciones locales y/o controles DOM de esta vista.
   * Edición segura: Editar aquí la presentación; si cambias parámetros o rutas HTTP, actualizar también la vista y su Controller.
   */
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
