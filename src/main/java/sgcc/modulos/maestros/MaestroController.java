/*
 * GUÍA SGCC UI13.39 | Controlador de Gestión docente: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/maestros/MaestroController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: MaestroController, getMisGrupos, inventario, getAlumnos, getAsistencias, registrarAsistencia, getCalificaciones, guardarCalificacion, getRubrica.
 * Segmentos API: /api/maestro, /api/maestro/mis-grupos, /api/maestro/grupos/{idGrupo}/inventario, /api/maestro/grupos/{idGrupo}/alumnos, /api/maestro/grupos/{idGrupo}/asistencias.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/maestros/MaestroController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: MaestroController, getMisGrupos, inventario, getAlumnos, getAsistencias, getCalificaciones, getRubrica, getEvaluables, eliminarEvaluable, getAllCalificacionesTarea
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/maestro, /mis-grupos, /grupos/{idGrupo}/inventario, /grupos/{idGrupo}/alumnos, /grupos/{idGrupo}/asistencias, /grupos/{idGrupo}/calificaciones, /inscripciones/{idInscripcion}/calificacion, /grupos/{idGrupo}/rubrica, /grupos/{idGrupo}/evaluables, /evaluables/{idEvaluable}, /grupos/{idGrupo}/calificaciones-tarea, /evaluables/{idEvaluable}/calificaciones
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/maestros/MaestroController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.maestros;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.Set;
import sgcc.modulos.maestros.MaestroService;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

@RestController
@RequestMapping("/api/maestro")
public class MaestroController {
    private final MaestroService service;
    public MaestroController(MaestroService service) { this.service = service; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/mis-grupos
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getMisGrupos; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getMisGrupos.
    // Entradas: HttpSession session.
    @GetMapping("/mis-grupos")
    public ResponseEntity<?> getMisGrupos(HttpSession session) {
        return service.getMisGrupos(session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/grupos/{idGrupo}/inventario
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.inventarioGrupo; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: inventarioGrupo.
    // Entradas: int idGrupo, HttpSession session.
    @GetMapping("/grupos/{idGrupo}/inventario")
    public ResponseEntity<?> inventario(@PathVariable int idGrupo,HttpSession session) {
        return service.inventarioGrupo(idGrupo,session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/grupos/{idGrupo}/alumnos
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getAlumnos; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getAlumnos.
    // Entradas: int idGrupo, HttpSession session.
    @GetMapping("/grupos/{idGrupo}/alumnos")
    public ResponseEntity<?> getAlumnos(@PathVariable int idGrupo, HttpSession session) {
        return service.getAlumnos(idGrupo, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/grupos/{idGrupo}/asistencias
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getAsistencias; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getAsistencias.
    // Entradas: int idGrupo, HttpSession session.
    @GetMapping("/grupos/{idGrupo}/asistencias")
    public ResponseEntity<?> getAsistencias(@PathVariable int idGrupo, HttpSession session) {
        return service.getAsistencias(idGrupo, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/maestro/grupos/{idGrupo}/asistencias
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.registrarAsistencia; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: registrarAsistencia.
    // Entradas: int idGrupo, Map<String, Object> body, HttpSession session.
    @PostMapping("/grupos/{idGrupo}/asistencias")
    public ResponseEntity<?> registrarAsistencia(@PathVariable int idGrupo,
            @RequestBody Map<String, Object> body, HttpSession session) {
        return service.registrarAsistencia(idGrupo, body, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/grupos/{idGrupo}/calificaciones
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getCalificaciones; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getCalificaciones.
    // Entradas: int idGrupo, HttpSession session.
    @GetMapping("/grupos/{idGrupo}/calificaciones")
    public ResponseEntity<?> getCalificaciones(@PathVariable int idGrupo, HttpSession session) {
        return service.getCalificaciones(idGrupo, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/maestro/inscripciones/{idInscripcion}/calificacion
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.guardarCalificacion; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: guardarCalificacion.
    // Entradas: int idInscripcion, Map<String, Object> body, HttpSession session.
    @PutMapping("/inscripciones/{idInscripcion}/calificacion")
    public ResponseEntity<?> guardarCalificacion(@PathVariable int idInscripcion,
            @RequestBody Map<String, Object> body, HttpSession session) {
        return service.guardarCalificacion(idInscripcion, body, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/grupos/{idGrupo}/rubrica
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getRubrica; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getRubrica.
    // Entradas: int idGrupo, HttpSession session.
    @GetMapping("/grupos/{idGrupo}/rubrica")
    public ResponseEntity<?> getRubrica(@PathVariable int idGrupo, HttpSession session) {
        return service.getRubrica(idGrupo, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/maestro/grupos/{idGrupo}/rubrica
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.guardarRubrica; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: guardarRubrica.
    // Entradas: int idGrupo, List<Map<String, Object>> criterios, HttpSession session.
    @PostMapping("/grupos/{idGrupo}/rubrica")
    public ResponseEntity<?> guardarRubrica(@PathVariable int idGrupo,
            @RequestBody List<Map<String, Object>> criterios, HttpSession session) {
        return service.guardarRubrica(idGrupo, criterios, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/grupos/{idGrupo}/evaluables
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getEvaluables; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getEvaluables.
    // Entradas: int idGrupo, HttpSession session.
    @GetMapping("/grupos/{idGrupo}/evaluables")
    public ResponseEntity<?> getEvaluables(@PathVariable int idGrupo, HttpSession session) {
        return service.getEvaluables(idGrupo, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/maestro/grupos/{idGrupo}/evaluables
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.crearEvaluable; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: crearEvaluable.
    // Entradas: int idGrupo, Map<String, Object> body, HttpSession session.
    @PostMapping("/grupos/{idGrupo}/evaluables")
    public ResponseEntity<?> crearEvaluable(@PathVariable int idGrupo,
            @RequestBody Map<String, Object> body, HttpSession session) {
        return service.crearEvaluable(idGrupo, body, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: DELETE /api/maestro/evaluables/{idEvaluable}
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: eliminación.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.eliminarEvaluable; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: eliminarEvaluable.
    // Entradas: int idEvaluable, HttpSession session.
    @DeleteMapping("/evaluables/{idEvaluable}")
    public ResponseEntity<?> eliminarEvaluable(@PathVariable int idEvaluable, HttpSession session) {
        return service.eliminarEvaluable(idEvaluable, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/grupos/{idGrupo}/calificaciones-tarea
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getAllCalificacionesTarea; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getAllCalificacionesTarea.
    // Entradas: int idGrupo, HttpSession session.
    @GetMapping("/grupos/{idGrupo}/calificaciones-tarea")
    public ResponseEntity<?> getAllCalificacionesTarea(@PathVariable int idGrupo, HttpSession session) {
        return service.getAllCalificacionesTarea(idGrupo, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/maestro/evaluables/{idEvaluable}/calificaciones
     * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.guardarCalificacionesTarea; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: guardarCalificacionesTarea.
    // Entradas: int idEvaluable, List<Map<String, Object>> registros, HttpSession session.
    @PostMapping("/evaluables/{idEvaluable}/calificaciones")
    public ResponseEntity<?> guardarCalificacionesTarea(@PathVariable int idEvaluable,
            @RequestBody List<Map<String, Object>> registros, HttpSession session) {
        return service.guardarCalificacionesTarea(idEvaluable, registros, session);
    }
}
