/*
 * GUÍA SGCC UI13.39 | Controlador de Recuperación de acceso: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: RecuperacionController, verificar, miCorreo, configurarPropio, confirmarCorreo, solicitar, restablecer.
 * Segmentos API: /api/auth, /api/auth/correo/verificar, /api/auth/mi-correo, /api/auth/mi-correo/configurar, /api/auth/mi-correo/confirmar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: RecuperacionController, verificar, miCorreo, configurarPropio, confirmarCorreo, solicitar, restablecer
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/auth, /correo/verificar, /mi-correo, /mi-correo/configurar, /mi-correo/confirmar, /recuperacion/solicitar, /recuperacion/restablecer
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.recuperacion;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class RecuperacionController {
    private final RecuperacionService servicio;
    public RecuperacionController(RecuperacionService servicio){this.servicio=servicio;}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/auth/correo/verificar
     * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de verificar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @PostMapping("/correo/verificar").
    // Entradas: Map<String, String> body.
    @PostMapping("/correo/verificar")
    public ResponseEntity<?> verificar(@RequestBody Map<String,String> body){return servicio.verificar(body.get("token"));}
    /** Configuración y verificación de correo en cuenta iniciada; cualquier rol. */
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/auth/mi-correo
     * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de mi correo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @GetMapping("/mi-correo").
    // Entradas: HttpSession session.
    @GetMapping("/mi-correo")
    public ResponseEntity<?> miCorreo(HttpSession session){return servicio.miCorreo(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/auth/mi-correo/configurar
     * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de configurar propio: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @PostMapping("/mi-correo/configurar").
    // Entradas: Map<String, String> body, HttpSession session.
    @PostMapping("/mi-correo/configurar")
    public ResponseEntity<?> configurarPropio(@RequestBody Map<String,String> body,HttpSession session){
        return servicio.configurarPropio(session,body.get("correo"),body.get("actual"));
    }
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/auth/mi-correo/confirmar
     * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Operación de confirmar correo. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @PostMapping("/mi-correo/confirmar").
    // Entradas: Map<String, String> body, HttpSession session.
    @PostMapping("/mi-correo/confirmar")
    public ResponseEntity<?> confirmarCorreo(@RequestBody Map<String,String> body,HttpSession session){
        return servicio.confirmarCorreo(session,body.get("codigo"));
    }
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/auth/recuperacion/solicitar
     * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de solicitar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @PostMapping("/recuperacion/solicitar").
    // Entradas: Map<String, String> body, HttpServletRequest request.
    @PostMapping("/recuperacion/solicitar")
    public ResponseEntity<?> solicitar(@RequestBody Map<String,String> body,HttpServletRequest request){
        return servicio.solicitar(body.get("identificador"),request.getRemoteAddr());
    }
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/auth/recuperacion/restablecer
     * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de restablecer: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @PostMapping("/recuperacion/restablecer").
    // Entradas: Map<String, String> body.
    @PostMapping("/recuperacion/restablecer")
    public ResponseEntity<?> restablecer(@RequestBody Map<String,String> body){
        return servicio.restablecer(body.get("identificador"),body.get("token"),body.get("codigo"),body.get("nueva"));
    }
}
