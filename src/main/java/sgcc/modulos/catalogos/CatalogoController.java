/*
 * GUÍA SGCC UI13.39 | Controlador de Catálogos institucionales: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/catalogos/CatalogoController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: CatalogoController, carreras, generos, periodos, crearPeriodo, cambiarPeriodo, eliminarPeriodo, turnos, crearTurno.
 * Segmentos API: /api/catalogos, /api/catalogos/carreras, /api/catalogos/generos, /api/catalogos/periodos, /api/catalogos/periodos/{id}.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/catalogos/CatalogoController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: CatalogoController, carreras, generos, periodos, crearPeriodo, cambiarPeriodo, eliminarPeriodo, turnos, crearTurno, editarTurno, borrarTurno
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/catalogos, /carreras, /generos, /periodos, /periodos/{id}, /turnos, /turnos/{id}
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/catalogos/CatalogoController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.catalogos;

import jakarta.servlet.http.HttpSession;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import sgcc.modulos.catalogos.CatalogoService;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

@RestController
@RequestMapping("/api/catalogos")
public class CatalogoController {
    private final CatalogoService service;
    public CatalogoController(CatalogoService service) { this.service = service; }

    /** Opciones públicas y de solo lectura para los formularios de las vistas web. */
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/catalogos/carreras
     * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.carrerasPublicas; buscar ese método en la clase del servicio.
    // Llama a: carrerasPublicas. Ruta Spring: @GetMapping("/carreras").
    @GetMapping("/carreras")
    public ResponseEntity<?> carreras() { return service.carrerasPublicas(); }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/catalogos/generos
     * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.generosPublicos; buscar ese método en la clase del servicio.
    // Llama a: generosPublicos. Ruta Spring: @GetMapping("/generos").
    @GetMapping("/generos")
    public ResponseEntity<?> generos() { return service.generosPublicos(); }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/catalogos/periodos
     * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.periodos; buscar ese método en la clase del servicio.
    // Llama a: periodos. Ruta Spring: @GetMapping("/periodos").
    // Entradas: HttpSession s.
    @GetMapping("/periodos")
    public ResponseEntity<?> periodos(HttpSession s) {
        return service.periodos(s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/catalogos/periodos
     * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.crearPeriodo; buscar ese método en la clase del servicio.
    // Llama a: crearPeriodo. Ruta Spring: @PostMapping("/periodos").
    // Entradas: Periodo d, HttpSession s.
    @PostMapping("/periodos")
    public ResponseEntity<?> crearPeriodo(@RequestBody Periodo d, HttpSession s) {
        return service.crearPeriodo(d, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/catalogos/periodos/{id}
     * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.cambiarPeriodo; buscar ese método en la clase del servicio.
    // Llama a: cambiarPeriodo. Ruta Spring: @PutMapping("/periodos/{id}").
    // Entradas: int id, Periodo d, HttpSession s.
    @PutMapping("/periodos/{id}")
    public ResponseEntity<?> cambiarPeriodo(@PathVariable int id,@RequestBody Periodo d,HttpSession s) {
        return service.cambiarPeriodo(id, d, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: DELETE /api/catalogos/periodos/{id}
     * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java; operación: eliminación.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.eliminarPeriodo; buscar ese método en la clase del servicio.
    // Llama a: eliminarPeriodo. Ruta Spring: @DeleteMapping("/periodos/{id}").
    // Entradas: int id, HttpSession s.
    @DeleteMapping("/periodos/{id}")
    public ResponseEntity<?> eliminarPeriodo(@PathVariable int id,HttpSession s) {
        return service.eliminarPeriodo(id, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/catalogos/turnos
     * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    @GetMapping("/turnos")
    public ResponseEntity<?> turnos(HttpSession s) {
        return service.turnos(s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/catalogos/turnos
     * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.crearTurno; buscar ese método en la clase del servicio.
    // Llama a: crearTurno. Ruta Spring: @PostMapping("/turnos").
    // Entradas: Turno d, HttpSession s.
    @PostMapping("/turnos")
    public ResponseEntity<?> crearTurno(@RequestBody Turno d,HttpSession s) {
        return service.crearTurno(d, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/catalogos/turnos/{id}
     * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.editarTurno; buscar ese método en la clase del servicio.
    // Llama a: editarTurno. Ruta Spring: @PutMapping("/turnos/{id}").
    // Entradas: int id, Turno d, HttpSession s.
    @PutMapping("/turnos/{id}")
    public ResponseEntity<?> editarTurno(@PathVariable int id,@RequestBody Turno d,HttpSession s) {
        return service.editarTurno(id, d, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: DELETE /api/catalogos/turnos/{id}
     * Controller: src/main/java/sgcc/modulos/catalogos/CatalogoController.java; operación: eliminación.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.borrarTurno; buscar ese método en la clase del servicio.
    // Llama a: borrarTurno. Ruta Spring: @DeleteMapping("/turnos/{id}").
    // Entradas: int id, HttpSession s.
    @DeleteMapping("/turnos/{id}")
    public ResponseEntity<?> borrarTurno(@PathVariable int id,HttpSession s) {
        return service.borrarTurno(id, s);
    }
}
