/*
 * GUÍA SGCC UI13.39 | Controlador de Créditos complementarios: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/creditos/CreditoController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: CreditoController, propios, listado, acreditar, regla.
 * Segmentos API: /api/alumno/creditos, /api/secretaria/creditos, /api/secretaria/creditos/{id}, /api/jefe/regla-creditos.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/creditos/CreditoController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: CreditoController
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/alumno/creditos, /api/secretaria/creditos, /api/secretaria/creditos/{id}, /api/jefe/regla-creditos
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.creditos;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
/** Rutas de seguimiento y validación. No se acepta matrícula ajena en el portal alumno. */
@RestController
public class CreditoController {
    private final CreditoService service;
    public CreditoController(CreditoService service){this.service=service;}
    @GetMapping("/api/alumno/creditos") public ResponseEntity<?> propios(HttpSession s){return service.propio(s);}
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.listado; buscar ese método en la clase del servicio.
    // Llama a: listado. Ruta Spring: @GetMapping("/api/secretaria/creditos").
    // Entradas: String q, int pagina, HttpSession s.
    @GetMapping("/api/secretaria/creditos") public ResponseEntity<?> listado(@RequestParam(defaultValue="") String q,@RequestParam(defaultValue="1") int pagina,HttpSession s){return service.listado(q,pagina,s);}
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.acreditar; buscar ese método en la clase del servicio.
    // Llama a: acreditar. Ruta Spring: @PostMapping("/api/secretaria/creditos/{id}").
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @PostMapping("/api/secretaria/creditos/{id}") public ResponseEntity<?> acreditar(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession s){return service.acreditar(id,body,s);}
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.regla; buscar ese método en la clase del servicio.
    // Llama a: regla. Ruta Spring: @PutMapping("/api/jefe/regla-creditos").
    // Entradas: Map<String, Object> body, HttpSession s.
    @PutMapping("/api/jefe/regla-creditos") public ResponseEntity<?> regla(@RequestBody Map<String,Object> body,HttpSession s){if(!(body.get("mismaDisciplina") instanceof Boolean misma))throw new IllegalArgumentException("Selecciona la regla.");return service.regla(misma,s);}
}
