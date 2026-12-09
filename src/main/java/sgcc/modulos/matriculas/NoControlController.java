/*
 * GUÍA SGCC UI13.39 | Controlador de Números de control: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/matriculas/NoControlController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: NoControlController, previsualizar, cargar, aplicar, resumenProvisionales, estado.
 * Segmentos API: /api/numcontrol/gestion, /api/numcontrol/gestion/previsualizar, /api/numcontrol/gestion/cargar, /api/numcontrol/gestion/aplicar, /api/numcontrol/gestion/estado.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/matriculas/NoControlController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: NoControlController, previsualizar, cargar, aplicar, resumenProvisionales, estado
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/numcontrol/gestion, /previsualizar, /cargar, /aplicar, /resumen-provisionales, /estado
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/matriculas/NoControlController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.matriculas;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** API exclusiva de Jefatura/Administrador para reconciliar matrícula -> NoControl oficial. */
@RestController
@RequestMapping("/api/numcontrol/gestion")
public class NoControlController {
    private final NoControlService service;
    public NoControlController(NoControlService service){this.service=service;}

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/numcontrol/gestion/previsualizar
     * Controller: src/main/java/sgcc/modulos/matriculas/NoControlController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.previsualizar; buscar ese método en la clase del servicio.
    // Llama a: previsualizar. Ruta Spring: @PostMapping("/previsualizar").
    // Entradas: Map<String, Object> body, HttpSession sesion.
    @PostMapping("/previsualizar")
    public ResponseEntity<?> previsualizar(@RequestBody Map<String,Object> body,HttpSession sesion){
        return service.previsualizar(body,sesion);
    }
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/numcontrol/gestion/cargar
     * Controller: src/main/java/sgcc/modulos/matriculas/NoControlController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.cargar; buscar ese método en la clase del servicio.
    // Llama a: cargar. Ruta Spring: @PostMapping("/cargar").
    // Entradas: Map<String, Object> body, HttpSession sesion.
    @PostMapping("/cargar")
    public ResponseEntity<?> cargar(@RequestBody Map<String,Object> body,HttpSession sesion){
        return service.cargar(body,sesion);
    }
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/numcontrol/gestion/aplicar
     * Controller: src/main/java/sgcc/modulos/matriculas/NoControlController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.aplicar; buscar ese método en la clase del servicio.
    // Llama a: aplicar. Ruta Spring: @PostMapping("/aplicar").
    // Entradas: HttpSession sesion.
    @PostMapping("/aplicar")
    public ResponseEntity<?> aplicar(HttpSession sesion){return service.aplicar(sesion);}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/numcontrol/gestion/estado
     * Controller: src/main/java/sgcc/modulos/matriculas/NoControlController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    /** Sólo Jefatura/Administrador: conteos de REG- confirmados y sin relación oficial. */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.resumenProvisionales; buscar ese método en la clase del servicio.
    // Llama a: resumenProvisionales. Ruta Spring: @GetMapping("/resumen-provisionales").
    // Entradas: HttpSession sesion.
    @GetMapping("/resumen-provisionales")
    public ResponseEntity<?> resumenProvisionales(HttpSession sesion){
        return service.resumenProvisionales(sesion);
    }
    // GUÍA: Comprobación de estado. Revisar qué condición permite o impide continuar antes de modificarla.
    // Llama a: estado. Ruta Spring: @GetMapping("/estado").
    // Entradas: HttpSession sesion.
    @GetMapping("/estado")
    public ResponseEntity<?> estado(HttpSession sesion){return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(service.estado(sesion).getBody());}
}
