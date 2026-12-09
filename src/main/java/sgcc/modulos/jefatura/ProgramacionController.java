/*
 * GUÍA SGCC UI13.39 | Controlador de Gestión de Jefatura: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/ProgramacionController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ProgramacionController, historial, guardar.
 * Segmentos API: /api/jefe/programacion.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/ProgramacionController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ProgramacionController
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/jefe/programacion, /{grupo}
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.jefatura;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController
@RequestMapping("/api/jefe/programacion")
public class ProgramacionController {
 private final ProgramacionService servicio;
 public ProgramacionController(ProgramacionService servicio){this.servicio=servicio;}
 // GUÍA: Auxiliar de historial: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Ruta Spring: @GetMapping("/{grupo}").
 // Entradas: int grupo, HttpSession s.
 @GetMapping("/{grupo}") public ResponseEntity<?> historial(@PathVariable int grupo,HttpSession s){try{return ResponseEntity.ok(servicio.historial(grupo,s));}catch(SecurityException e){return ResponseEntity.status(403).body(Map.of("mensaje",e.getMessage()));}}
 // GUÍA: Operación de guardar. Revisar sus entradas y las comprobaciones que preceden a la operación.
 // Ruta Spring: @PostMapping("/{grupo}").
 // Entradas: int grupo, ProgramacionService.Solicitud req, HttpSession s.
 @PostMapping("/{grupo}") public ResponseEntity<?> guardar(@PathVariable int grupo,@RequestBody ProgramacionService.Solicitud req,HttpSession s){try{return ResponseEntity.ok(servicio.guardar(grupo,req,s));}catch(SecurityException e){return ResponseEntity.status(403).body(Map.of("mensaje",e.getMessage()));}catch(IllegalArgumentException|java.time.DateTimeException e){return ResponseEntity.badRequest().body(Map.of("mensaje",e.getMessage()==null?"Datos de programación inválidos.":e.getMessage()));}}
}
