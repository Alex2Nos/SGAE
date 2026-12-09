/*
 * GUÍA SGCC UI13.39 | Controlador de Acceso, padrón y cuentas: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/InvitacionExcepcionalController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: InvitacionExcepcionalController, activar.
 * Segmentos API: /api/activacion-excepcional.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/InvitacionExcepcionalController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: InvitacionExcepcionalController, activar
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/activacion-excepcional, /confirmar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.autenticacion;

import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** V20.28.3 | Público solo para validar códigos; nunca admite matrículas ajenas. */
@RestController
@RequestMapping("/api/activacion-excepcional")
public class InvitacionExcepcionalController {
    private final InvitacionExcepcionalService service;
    public InvitacionExcepcionalController(InvitacionExcepcionalService service){this.service=service;}
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.activar; buscar ese método en la clase del servicio.
    // Llama a: activar. Ruta Spring: @PostMapping("/confirmar").
    // Entradas: Map<String, String> body.
    @PostMapping("/confirmar")
    public ResponseEntity<?> activar(@RequestBody Map<String,String> body){return service.activar(body);}
}
