/*
 * GUÍA SGCC UI13.39 | Controlador de Actividades, oferta y grupos: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/actividades/OfertaGestionController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: OfertaGestionController, grupos, horario, publico, eventosPublicos.
 * Segmentos API: /api/jefe/actividades/{id}/grupos, /api/jefe/actividades/{id}/grupos/{grupo}/horario, /api/oferta-publica, /api/eventos-publicos.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/actividades/OfertaGestionController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: OfertaGestionController
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/jefe/actividades/{id}/grupos, /api/jefe/actividades/{id}/grupos/{grupo}/horario, /api/oferta-publica, /api/eventos-publicos
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/actividades/OfertaGestionController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.actividades;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
/** Gestión de horarios y catálogo de solo lectura para invitados. */
@RestController
public class OfertaGestionController {
 private final OfertaGestionService service;
 public OfertaGestionController(OfertaGestionService service){this.service=service;}
 /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/actividades/{id}/grupos
  * Controller: src/main/java/sgcc/modulos/actividades/OfertaGestionController.java; operación: consulta/lectura.
  * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
  * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
  * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
  */
 // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.grupos; buscar ese método en la clase del servicio.
 // Llama a: grupos. Ruta Spring: @GetMapping("/api/jefe/actividades/{id}/grupos").
 // Entradas: int id, HttpSession s.
 @GetMapping("/api/jefe/actividades/{id}/grupos") public ResponseEntity<?> grupos(@PathVariable int id,HttpSession s){return service.grupos(id,s);}
 /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/jefe/actividades/{id}/grupos/{grupo}/horario
  * Controller: src/main/java/sgcc/modulos/actividades/OfertaGestionController.java; operación: actualización.
  * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
  * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
  * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
  */
 // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.actualizar; buscar ese método en la clase del servicio.
 // Llama a: actualizar. Ruta Spring: @PutMapping("/api/jefe/actividades/{id}/grupos/{grupo}/horario").
 // Entradas: int id, int grupo, Map<String, Object> body, HttpSession s.
 @PutMapping("/api/jefe/actividades/{id}/grupos/{grupo}/horario") public ResponseEntity<?> horario(
       @PathVariable int id,@PathVariable int grupo,@RequestBody Map<String,Object> body,HttpSession s){return service.actualizar(id,grupo,body,s);}
 /* SGCC V20.22 | RUTA HTTP REAL: GET /api/oferta-publica
  * Controller: src/main/java/sgcc/modulos/actividades/OfertaGestionController.java; operación: consulta/lectura.
  * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
  * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
  * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
  */
 // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.catalogoPublico; buscar ese método en la clase del servicio.
 // Llama a: catalogoPublico. Ruta Spring: @GetMapping("/api/oferta-publica").
 @GetMapping("/api/oferta-publica") public ResponseEntity<?> publico(){return service.catalogoPublico();}
 /* SGCC V20.22 | RUTA HTTP REAL: GET /api/eventos-publicos
  * Controller: src/main/java/sgcc/modulos/actividades/OfertaGestionController.java; operación: consulta/lectura.
  * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
  * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
  * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
  */
 // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.eventosPublicos; buscar ese método en la clase del servicio.
 // Llama a: eventosPublicos. Ruta Spring: @GetMapping("/api/eventos-publicos").
 @GetMapping("/api/eventos-publicos") public ResponseEntity<?> eventosPublicos(){return service.eventosPublicos();}
}
