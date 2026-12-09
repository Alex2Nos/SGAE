/*
 * GUÍA SGCC UI13.39 | Controlador de Inventario y préstamos: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: InventarioPrestamosController, detalles, prestatarios, prestamos, prestar, devolver, estado, opciones, solicitudes.
 * Segmentos API: /api/jefe/inventario, /api/jefe/inventario/detalles, /api/jefe/inventario/prestatarios, /api/jefe/inventario/prestamos, /api/jefe/inventario/prestamos/{id}/devolver.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: InventarioPrestamosController
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/jefe/inventario, /detalles, /prestatarios, /prestamos, /prestamos/{id}/devolver, /estado, /opciones, /solicitudes, /solicitudes/{id}/autorizar, /solicitudes/{id}/rechazar, /devoluciones-solicitadas, /devoluciones-solicitadas/{id}/confirmar, /devoluciones-solicitadas/{id}/rechazar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.inventario;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import sgcc.modulos.inventario.InventarioPrestamosService;

/** Rutas especializadas del Inventario en la vista jefe.html. */
@RestController
@RequestMapping("/api/jefe/inventario")
public class InventarioPrestamosController {
    private final InventarioPrestamosService service;
    private final SolicitudDevolucionService devoluciones;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: InventarioPrestamosService service, SolicitudDevolucionService devoluciones.
    public InventarioPrestamosController(InventarioPrestamosService service,SolicitudDevolucionService devoluciones){
        this.service=service;this.devoluciones=devoluciones;}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/inventario/detalles
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.detalles; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: detalles.
    // Entradas: HttpSession session.
    @GetMapping("/detalles") public ResponseEntity<?> detalles(HttpSession session){return service.detalles(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/inventario/prestatarios
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.prestatarios; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: prestatarios.
    // Entradas: HttpSession session.
    @GetMapping("/prestatarios") public ResponseEntity<?> prestatarios(HttpSession session){return service.prestatarios(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/inventario/prestamos
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.prestamos; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: prestamos.
    // Entradas: HttpSession session.
    @GetMapping("/prestamos") public ResponseEntity<?> prestamos(HttpSession session){return service.prestamos(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/inventario/prestamos
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.prestar; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: prestar.
    // Entradas: Map<String, Object> datos, HttpSession session.
    @PostMapping("/prestamos") public ResponseEntity<?> prestar(@RequestBody Map<String,Object> datos,HttpSession session){return service.prestar(datos,session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/inventario/prestamos/{id}/devolver
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.devolver; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: devolver.
    // Entradas: int id, Map<String, Object> datos, HttpSession session.
    @PostMapping("/prestamos/{id}/devolver") public ResponseEntity<?> devolver(@PathVariable int id,@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return service.devolver(id,datos,session);}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/inventario/estado
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.estado; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: estado.
    // Entradas: HttpSession session.
    @GetMapping("/estado") public ResponseEntity<?> estado(HttpSession session){return service.estado(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/inventario/opciones
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.opciones; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: opciones.
    // Entradas: HttpSession session.
    @GetMapping("/opciones") public ResponseEntity<?> opciones(HttpSession session){return service.opciones(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/inventario/solicitudes
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.solicitudes; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: solicitudes.
    // Entradas: HttpSession session.
    @GetMapping("/solicitudes") public ResponseEntity<?> solicitudes(HttpSession session){return service.solicitudes(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/inventario/solicitudes/{id}/autorizar
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.autorizarSolicitud; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: autorizarSolicitud.
    // Entradas: int id, Map<String, Object> datos, HttpSession session.
    @PostMapping("/solicitudes/{id}/autorizar") public ResponseEntity<?> autorizar(@PathVariable int id,@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return service.autorizarSolicitud(id,datos,session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/inventario/solicitudes/{id}/rechazar
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.rechazarSolicitud; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: rechazarSolicitud.
    // Entradas: int id, Map<String, Object> datos, HttpSession session.
    @PostMapping("/solicitudes/{id}/rechazar") public ResponseEntity<?> rechazar(@PathVariable int id,@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return service.rechazarSolicitud(id,datos,session);}
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/inventario/devoluciones-solicitadas
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de devoluciones: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @GetMapping("/devoluciones-solicitadas").
    // Entradas: HttpSession session.
    @GetMapping("/devoluciones-solicitadas") public ResponseEntity<?> devoluciones(HttpSession session){return devoluciones.pendientes(session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/inventario/devoluciones-solicitadas/{id}/confirmar
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Operación de confirmar devolucion. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @PostMapping("/devoluciones-solicitadas/{id}/confirmar").
    // Entradas: int id, Map<String, Object> datos, HttpSession session.
    @PostMapping("/devoluciones-solicitadas/{id}/confirmar") public ResponseEntity<?> confirmarDevolucion(@PathVariable int id,@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return devoluciones.confirmar(id,datos,session);}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/inventario/devoluciones-solicitadas/{id}/rechazar
     * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Operación de rechazar devolucion. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @PostMapping("/devoluciones-solicitadas/{id}/rechazar").
    // Entradas: int id, Map<String, Object> datos, HttpSession session.
    @PostMapping("/devoluciones-solicitadas/{id}/rechazar") public ResponseEntity<?> rechazarDevolucion(@PathVariable int id,@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return devoluciones.rechazar(id,datos,session);}
}
