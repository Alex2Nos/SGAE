/*
 * GUÍA SGCC UI13.39 | Controlador de Constancias: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ConstanciaHistoricaController, pendientes, autorizar, emitir.
 * Segmentos API: /api/constancias-historicas, /api/constancias-historicas/pendientes, /api/constancias-historicas/{id}/autorizar, /api/constancias-historicas/{id}/emitir.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ConstanciaHistoricaController, pendientes, autorizar, emitir
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/constancias-historicas, /pendientes, /{id}/autorizar, /{id}/emitir
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.constancias;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** Jefatura autoriza; Secretaría emite. Nunca se emite un folio histórico desde una API pública. */
@RestController
@RequestMapping("/api/constancias-historicas")
public class ConstanciaHistoricaController {
    private final ConstanciaHistoricaService service;
    public ConstanciaHistoricaController(ConstanciaHistoricaService service) { this.service=service; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/constancias-historicas/pendientes
     * Controller: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.pendientes; buscar ese método en la clase del servicio.
    // Llama a: pendientes. Ruta Spring: @GetMapping("/pendientes").
    // Entradas: HttpSession s.
    @GetMapping("/pendientes")
    public ResponseEntity<?> pendientes(HttpSession s) { return service.pendientes(s); }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/constancias-historicas/{id}/autorizar
     * Controller: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.autorizar; buscar ese método en la clase del servicio.
    // Llama a: autorizar. Ruta Spring: @PostMapping("/{id}/autorizar").
    // Entradas: int id, Map<String, Object> datos, HttpSession s.
    @PostMapping("/{id}/autorizar")
    public ResponseEntity<?> autorizar(@PathVariable int id,@RequestBody Map<String,Object> datos,HttpSession s) {
        return service.autorizar(id,datos,s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/constancias-historicas/{id}/emitir
     * Controller: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.emitir; buscar ese método en la clase del servicio.
    // Llama a: emitir. Ruta Spring: @PostMapping("/{id}/emitir").
    // Entradas: int id, HttpSession s.
    @PostMapping("/{id}/emitir")
    public ResponseEntity<?> emitir(@PathVariable int id,HttpSession s) { return service.emitir(id,s); }
}
