/*
 * GUÍA SGCC UI13.39 | Controlador de Eventos y asistencia: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/eventos/EventoAsistenciaController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: EventoAsistenciaController, listar, alumnos, confirmar, lista, retirar.
 * Segmentos API: /api/maestro/eventos, /api/maestro/eventos/{evento}/alumnos, /api/maestro/eventos/{evento}/asistencia, /api/maestro/eventos/{evento}/pase-lista, /api/maestro/eventos/{evento}/asistencia/{alumno}.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/eventos/EventoAsistenciaController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: EventoAsistenciaController, alumnos, confirmar, lista, retirar
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/maestro/eventos, /{evento}/alumnos, /{evento}/asistencia, /{evento}/pase-lista, /{evento}/asistencia/{alumno}
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/eventos/EventoAsistenciaController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.eventos;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** API de eventos para Docente. Solicitudes verificadas contra la sesión en el servicio. */
@RestController
@RequestMapping("/api/maestro/eventos")
public class EventoAsistenciaController {
    private final EventoAsistenciaService service;
    public EventoAsistenciaController(EventoAsistenciaService service){this.service=service;}

    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.listarEventos; buscar ese método en la clase del servicio.
    // Llama a: listarEventos. Ruta Spring: @GetMapping.
    // Entradas: HttpSession s.
    @GetMapping public ResponseEntity<?> listar(HttpSession s){return service.listarEventos(s);}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/maestro/eventos/{evento}/alumnos
     * Controller: src/main/java/sgcc/modulos/eventos/EventoAsistenciaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.alumnos; buscar ese método en la clase del servicio.
    // Llama a: alumnos. Ruta Spring: @GetMapping("/{evento}/alumnos").
    // Entradas: int evento, HttpSession s.
    @GetMapping("/{evento}/alumnos")
    public ResponseEntity<?> alumnos(@PathVariable int evento,HttpSession s){return service.alumnos(evento,s);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/maestro/eventos/{evento}/asistencia
     * Controller: src/main/java/sgcc/modulos/eventos/EventoAsistenciaController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.registrar; buscar ese método en la clase del servicio.
    // Llama a: registrar. Ruta Spring: @PostMapping("/{evento}/asistencia").
    // Entradas: int evento, Map<String, Object> body, HttpSession s.
    @PostMapping("/{evento}/asistencia")
    public ResponseEntity<?> confirmar(@PathVariable int evento,@RequestBody Map<String,Object> body,HttpSession s){
        return service.registrar(evento,body,s);
    }
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/maestro/eventos/{evento}/pase-lista
     * Controller: src/main/java/sgcc/modulos/eventos/EventoAsistenciaController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.paseLista; buscar ese método en la clase del servicio.
    // Llama a: paseLista. Ruta Spring: @PostMapping("/{evento}/pase-lista").
    // Entradas: int evento, Map<String, Object> body, HttpSession s.
    @PostMapping("/{evento}/pase-lista")
    public ResponseEntity<?> lista(@PathVariable int evento,@RequestBody Map<String,Object> body,HttpSession s){
        return service.paseLista(evento,body,s);
    }
    /* SGCC V20.22 | RUTA HTTP REAL: DELETE /api/maestro/eventos/{evento}/asistencia/{alumno}
     * Controller: src/main/java/sgcc/modulos/eventos/EventoAsistenciaController.java; operación: eliminación.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.corregir; buscar ese método en la clase del servicio.
    // Llama a: corregir. Ruta Spring: @DeleteMapping("/{evento}/asistencia/{alumno}").
    // Entradas: int evento, int alumno, HttpSession s.
    @DeleteMapping("/{evento}/asistencia/{alumno}")
    public ResponseEntity<?> retirar(@PathVariable int evento,@PathVariable int alumno,HttpSession s){
        return service.corregir(evento,alumno,s);
    }
}
