/*
 * GUÍA SGCC UI13.39 | Controlador de Inventario y préstamos: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: SolicitudPrestamoDocenteController, articulos, solicitudes, solicitar, cancelar, misDevoluciones, solicitarDevolucion, cancelarDevolucion.
 * Segmentos API: /api/maestro/inventario, /api/maestro/inventario/articulos, /api/maestro/inventario/solicitudes, /api/maestro/inventario/solicitudes/{id}/cancelar, /api/maestro/inventario/devoluciones.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: SolicitudPrestamoDocenteController
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/maestro/inventario, /articulos, /solicitudes, /solicitudes/{id}/cancelar, /devoluciones, /devoluciones/{id}/cancelar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
/**
 * SGCC - SolicitudPrestamoDocenteController | Controller (HTTP, sesión, respuesta).
 * Módulo: inventario. Rutas del portal Docente (maestro.html → assets/js/maestros/inventario.js).
 */
package sgcc.modulos.inventario;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/maestro/inventario")
public class SolicitudPrestamoDocenteController {
    private final SolicitudPrestamoDocenteService service;
    private final SolicitudDevolucionService devoluciones;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SolicitudPrestamoDocenteService service, SolicitudDevolucionService devoluciones.
    public SolicitudPrestamoDocenteController(SolicitudPrestamoDocenteService service,SolicitudDevolucionService devoluciones){
        this.service=service;this.devoluciones=devoluciones;}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/inventario/articulos
     * Controller: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.articulos; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: articulos.
    // Entradas: HttpSession session.
    @GetMapping("/articulos") public ResponseEntity<?> articulos(HttpSession session){return service.articulos(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/inventario/solicitudes
     * Controller: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.misSolicitudes; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: misSolicitudes.
    // Entradas: HttpSession session.
    @GetMapping("/solicitudes") public ResponseEntity<?> solicitudes(HttpSession session){return service.misSolicitudes(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/maestro/inventario/solicitudes
     * Controller: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.solicitar; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: solicitar.
    // Entradas: Map<String, Object> datos, HttpSession session.
    @PostMapping("/solicitudes") public ResponseEntity<?> solicitar(@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return service.solicitar(datos,session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/maestro/inventario/solicitudes/{id}/cancelar
     * Controller: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.cancelar; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: cancelar.
    // Entradas: int id, HttpSession session.
    @PostMapping("/solicitudes/{id}/cancelar") public ResponseEntity<?> cancelar(@PathVariable int id,HttpSession session){return service.cancelar(id,session);}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/inventario/devoluciones
     * Controller: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de mis devoluciones: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @GetMapping("/devoluciones").
    // Entradas: HttpSession session.
    @GetMapping("/devoluciones") public ResponseEntity<?> misDevoluciones(HttpSession session){return devoluciones.misSolicitudes(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/maestro/inventario/devoluciones
     * Controller: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de solicitar devolucion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @PostMapping("/devoluciones").
    // Entradas: Map<String, Object> datos, HttpSession session.
    @PostMapping("/devoluciones") public ResponseEntity<?> solicitarDevolucion(@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return devoluciones.solicitar(datos,session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/maestro/inventario/devoluciones/{id}/cancelar
     * Controller: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Comprobación de cancelar devolucion. Revisar qué condición permite o impide continuar antes de modificarla.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @PostMapping("/devoluciones/{id}/cancelar").
    // Entradas: int id, HttpSession session.
    @PostMapping("/devoluciones/{id}/cancelar") public ResponseEntity<?> cancelarDevolucion(@PathVariable int id,HttpSession session){return devoluciones.cancelar(id,session);}
}
