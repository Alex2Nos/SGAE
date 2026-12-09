/*
 * GUÍA SGCC UI13.39 | Controlador de Expediente estudiantil: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: PortalAlumnoController, misDatos, solicitarTelefono, confirmarTelefono, expediente.
 * Segmentos API: /api/alumno, /api/alumno/expediente.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: PortalAlumnoController, misDatos, solicitarTelefono, confirmarTelefono, expediente
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/alumno, /mis-datos, /expediente
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.alumnos;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Endpoints de lectura del expediente propio; nunca recibe matricula de terceros. */
@RestController
@RequestMapping("/api/alumno")
public class PortalAlumnoController {
    private final PortalAlumnoService service;
    private final DatosPersonalesAlumnoService datos;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: PortalAlumnoService service, DatosPersonalesAlumnoService datos.
    public PortalAlumnoController(PortalAlumnoService service, DatosPersonalesAlumnoService datos) { this.service = service; this.datos = datos; }
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/alumno/expediente
     * Controller: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    /** V20.28.3 | Solo la cuenta autenticada. No existe PUT para identidad académica. */
    // GUÍA: Auxiliar de mis datos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @GetMapping("/mis-datos").
    // Entradas: HttpSession sesion.
    @GetMapping("/mis-datos")
    public ResponseEntity<?> misDatos(HttpSession sesion){return datos.propios(sesion);}
    // GUÍA: Auxiliar de solicitar telefono: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @org.springframework.web.bind.annotation.PostMapping("/mis-datos/telefono/solicitar").
    // Entradas: java.util.Map<String, String> body, HttpSession sesion.
    @org.springframework.web.bind.annotation.PostMapping("/mis-datos/telefono/solicitar")
    public ResponseEntity<?> solicitarTelefono(@org.springframework.web.bind.annotation.RequestBody java.util.Map<String,String> body,HttpSession sesion){return datos.solicitarTelefono(sesion,body);}
    // GUÍA: Operación de confirmar telefono. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Ruta Spring: @org.springframework.web.bind.annotation.PostMapping("/mis-datos/telefono/confirmar").
    // Entradas: java.util.Map<String, String> body, HttpSession sesion.
    @org.springframework.web.bind.annotation.PostMapping("/mis-datos/telefono/confirmar")
    public ResponseEntity<?> confirmarTelefono(@org.springframework.web.bind.annotation.RequestBody java.util.Map<String,String> body,HttpSession sesion){return datos.confirmarTelefono(sesion,body.get("codigo"));}
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.expediente; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: expediente.
    // Entradas: HttpSession session.
    @GetMapping("/expediente")
    public ResponseEntity<?> expediente(HttpSession session) { return service.expediente(session); }
}
