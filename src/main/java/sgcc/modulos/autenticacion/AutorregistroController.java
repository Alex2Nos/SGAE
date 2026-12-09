/*
 * GUÍA SGCC UI13.39 | Controlador de Acceso, padrón y cuentas: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/AutorregistroController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: AutorregistroController, solicitar, confirmar, errorPublico, cargar, previsualizar, consultar.
 * Segmentos API: /api/autoregistro, /api/autoregistro/solicitar-codigo, /api/autoregistro/confirmar, /api/autoregistro/gestion/padron.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AutorregistroController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: AutorregistroController, solicitar, confirmar, errorPublico, cargar, previsualizar, consultar
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/autoregistro, /solicitar-codigo, /confirmar, /gestion/padron, /gestion/padron/previsualizar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AutorregistroController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.autenticacion;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** Autorregistro público condicionado al padrón institucional y a la ventana de inscripción. */
@RestController
@RequestMapping("/api/autoregistro")
public class AutorregistroController {
    private final AutorregistroService service;
    public AutorregistroController(AutorregistroService service) {this.service=service;}

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/autoregistro/solicitar-codigo
     * Controller: src/main/java/sgcc/modulos/autenticacion/AutorregistroController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de solicitar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @PostMapping("/solicitar-codigo").
    // Entradas: Map<String, Object> body, HttpServletRequest req.
    @PostMapping("/solicitar-codigo")
    public ResponseEntity<?> solicitar(@RequestBody Map<String,Object> body,HttpServletRequest req) {
        return ResponseEntity.status(403).body(Map.of("mensaje","Las cuentas se emiten al cierre de inscripciones o mediante registro excepcional presencial."));
    }
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/autoregistro/confirmar
     * Controller: src/main/java/sgcc/modulos/autenticacion/AutorregistroController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Operación de confirmar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Ruta Spring: @PostMapping("/confirmar").
    // Entradas: Map<String, Object> body, HttpServletRequest req.
    @PostMapping("/confirmar")
    public ResponseEntity<?> confirmar(@RequestBody Map<String,Object> body,HttpServletRequest req) {
        return ResponseEntity.status(403).body(Map.of("mensaje","Las cuentas se emiten al cierre de inscripciones o mediante registro excepcional presencial."));
    }
    // GUÍA: Auxiliar de error publico: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: RuntimeException ex.
    private ResponseEntity<?> errorPublico(RuntimeException ex){
        org.slf4j.LoggerFactory.getLogger(AutorregistroController.class).warn("Error de padrón público: {}",ex.getClass().getSimpleName());
        return ResponseEntity.status(503).header("Cache-Control","no-store").body(Map.of("mensaje",ServicioVerificacionException.Motivo.BASE.mensaje,"codigo","REG_BASE"));
    }
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/autoregistro/gestion/padron
     * Controller: src/main/java/sgcc/modulos/autenticacion/AutorregistroController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.cargarPadron; buscar ese método en la clase del servicio.
    // Llama a: cargarPadron. Ruta Spring: @PostMapping("/gestion/padron").
    // Entradas: Map<String, Object> body, HttpSession sesion, HttpServletRequest req.
    @PostMapping("/gestion/padron")
    public ResponseEntity<?> cargar(@RequestBody Map<String,Object> body,HttpSession sesion,HttpServletRequest req) {
        return service.cargarPadron(body,sesion,req);
    }
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.previsualizarPadron; buscar ese método en la clase del servicio.
    // Llama a: previsualizarPadron. Ruta Spring: @PostMapping("/gestion/padron/previsualizar").
    // Entradas: Map<String, Object> body, HttpSession sesion, HttpServletRequest req.
    @PostMapping("/gestion/padron/previsualizar")
    public ResponseEntity<?> previsualizar(@RequestBody Map<String,Object> body,HttpSession sesion,HttpServletRequest req){return service.previsualizarPadron(body,sesion,req);}
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.consultarPadron; buscar ese método en la clase del servicio.
    // Llama a: consultarPadron. Ruta Spring: @GetMapping("/gestion/padron").
    // Entradas: HttpSession sesion.
    @GetMapping("/gestion/padron")
    public ResponseEntity<?> consultar(HttpSession sesion){return service.consultarPadron(sesion);}
}
