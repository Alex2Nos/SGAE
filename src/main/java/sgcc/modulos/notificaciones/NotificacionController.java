/*
 * GUÍA SGCC UI13.39 | Controlador de Notificaciones: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/notificaciones/NotificacionController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: NotificacionController, listar, leer.
 * Segmentos API: /api/alumnos/notificaciones, /api/alumnos/notificaciones/{id}/leida.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/notificaciones/NotificacionController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: NotificacionController
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/alumnos/notificaciones, /{id}/leida
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/notificaciones/NotificacionController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.notificaciones;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
/** Endpoints de avisos únicamente para el alumno autenticado. */
@RestController
@RequestMapping("/api/alumnos/notificaciones")
public class NotificacionController {
 private final NotificacionService servicio;
 public NotificacionController(NotificacionService servicio){this.servicio=servicio;}
 @GetMapping public ResponseEntity<?> listar(HttpSession s){return servicio.listar(s);}
 /* SGCC V20.22 | RUTA HTTP REAL: POST /api/alumnos/notificaciones/{id}/leida
  * Controller: src/main/java/sgcc/modulos/notificaciones/NotificacionController.java; operación: alta/acción.
  * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
  * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
  * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
  */
 // GUÍA: Auxiliar de leer: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Ruta Spring: @PostMapping("/{id}/leida").
 // Entradas: int id, HttpSession s.
 @PostMapping("/{id}/leida") public ResponseEntity<?> leer(@PathVariable int id,HttpSession s){return servicio.marcarLeida(id,s);}
}
