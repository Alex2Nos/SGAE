/*
 * GUÍA SGCC UI13.39 | Controlador de Actividades, oferta y grupos: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/actividades/ActividadController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ActividadController, listar, crear, editar, baja.
 * Segmentos API: /api/actividades, /api/actividades/{id}.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/actividades/ActividadController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ActividadController, listar, crear, editar, baja
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/actividades, /{id}
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/actividades/ActividadController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.actividades;

import jakarta.servlet.http.HttpSession;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import sgcc.modulos.actividades.ActividadService;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

@RestController
@RequestMapping("/api/actividades")
public class ActividadController {
    private final ActividadService service;
    public ActividadController(ActividadService service) { this.service = service; }

    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.listar; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: listar.
    // Entradas: HttpSession session.
    @GetMapping
    public ResponseEntity<?> listar(HttpSession session) {
        return service.listar(session);
    }

    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.crear; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: crear.
    // Entradas: Actividad a, HttpSession session.
    @PostMapping
    public ResponseEntity<?> crear(@RequestBody Actividad a,HttpSession session) {
        return service.crear(a, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/actividades/{id}
     * Controller: src/main/java/sgcc/modulos/actividades/ActividadController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.editar; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: editar.
    // Entradas: int id, Actividad a, HttpSession session.
    @PutMapping("/{id}")
    public ResponseEntity<?> editar(@PathVariable int id,@RequestBody Actividad a,HttpSession session) {
        return service.editar(id, a, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: DELETE /api/actividades/{id}
     * Controller: src/main/java/sgcc/modulos/actividades/ActividadController.java; operación: eliminación.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.baja; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: baja.
    // Entradas: int id, HttpSession session.
    @DeleteMapping("/{id}")
    public ResponseEntity<?> baja(@PathVariable int id,HttpSession session) {
        return service.baja(id, session);
    }
}
