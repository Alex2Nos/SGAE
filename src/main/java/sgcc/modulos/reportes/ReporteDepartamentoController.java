/*
 * GUÍA SGCC UI13.39 | Controlador de Reportes: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ReporteDepartamentoController, grupos, datos.
 * Segmentos API: /api/jefe, /api/jefe/grupos/clasificados, /api/jefe/reportes/datos.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ReporteDepartamentoController, grupos, datos
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/jefe, /grupos/clasificados, /reportes/datos
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.reportes;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Endpoints del panel de Jefatura; no exponen SQL escrito por el usuario. */
@RestController
@RequestMapping("/api/jefe")
public class ReporteDepartamentoController {
    private final ReporteDepartamentoService service;
    public ReporteDepartamentoController(ReporteDepartamentoService service) { this.service = service; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/grupos/clasificados
     * Controller: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.gruposClasificados; buscar ese método en la clase del servicio.
    // Llama a: gruposClasificados. Ruta Spring: @GetMapping("/grupos/clasificados").
    // Entradas: HttpSession s.
    @GetMapping("/grupos/clasificados")
    public ResponseEntity<?> grupos(HttpSession s) { return service.gruposClasificados(s); }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/reportes/datos
     * Controller: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.datosReporte; buscar ese método en la clase del servicio.
    // Llama a: datosReporte. Ruta Spring: @GetMapping("/reportes/datos").
    // Entradas: HttpSession s.
    @GetMapping("/reportes/datos")
    public ResponseEntity<?> datos(HttpSession s) { return service.datosReporte(s); }
}
