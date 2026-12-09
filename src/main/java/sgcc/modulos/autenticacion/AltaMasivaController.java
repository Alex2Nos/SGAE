/*
 * GUÍA SGCC UI13.39 | Controlador de Acceso, padrón y cuentas: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: AltaMasivaController, estadoPublico, activar, estado, ventana, previsualizar, importar, credencialesCierre.
 * Segmentos API: /api/altas, /api/altas/estado, /api/altas/activar, /api/altas/gestion/estado, /api/altas/gestion/ventana.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: AltaMasivaController, estadoPublico, activar, estado, ventana, previsualizar, importar, credencialesCierre
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/altas, /estado, /activar, /gestion/estado, /gestion/ventana, /gestion/previsualizar, /gestion/importar, /gestion/credenciales-cierre
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java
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
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * V20.12: ventana única de activación, altas de padrón y cuentas por lote.
 * Público: estado/activar con código secreto. Gestión: solo Jefatura/Administrador.
 */
@RestController
@RequestMapping("/api/altas")
public class AltaMasivaController {
    private final AltaMasivaService service;
    private final CredencialesInscripcionService credenciales;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: AltaMasivaService service, CredencialesInscripcionService credenciales.
    public AltaMasivaController(AltaMasivaService service,CredencialesInscripcionService credenciales) {this.service=service;this.credenciales=credenciales;}

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/altas/estado
     * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Comprobación de estado publico. Revisar qué condición permite o impide continuar antes de modificarla.
    // Llama a: estadoPublico. Ruta Spring: @GetMapping("/estado").
    @GetMapping("/estado")
    public ResponseEntity<?> estadoPublico() {return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(service.estadoPublico());}

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/altas/activar
     * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.activar; buscar ese método en la clase del servicio.
    // Llama a: activar. Ruta Spring: @PostMapping("/activar").
    // Entradas: Map<String, Object> body, HttpServletRequest req.
    @PostMapping("/activar")
    public ResponseEntity<?> activar(@RequestBody Map<String,Object> body, HttpServletRequest req) {
        return service.activar(body,req);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/altas/gestion/estado
     * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.estadoGestion; buscar ese método en la clase del servicio.
    // Llama a: estadoGestion. Ruta Spring: @GetMapping("/gestion/estado").
    // Entradas: HttpSession sesion.
    @GetMapping("/gestion/estado")
    public ResponseEntity<?> estado(HttpSession sesion) {return service.estadoGestion(sesion);}

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/altas/gestion/ventana
     * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.configurarVentana; buscar ese método en la clase del servicio.
    // Llama a: configurarVentana. Ruta Spring: @PutMapping("/gestion/ventana").
    // Entradas: Map<String, Object> body, HttpSession sesion, HttpServletRequest req.
    @PutMapping("/gestion/ventana")
    public ResponseEntity<?> ventana(@RequestBody Map<String,Object> body,HttpSession sesion,HttpServletRequest req) {
        return service.configurarVentana(body,sesion,req);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/altas/gestion/previsualizar
     * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.previsualizar; buscar ese método en la clase del servicio.
    // Llama a: previsualizar. Ruta Spring: @PostMapping("/gestion/previsualizar").
    // Entradas: Map<String, Object> body, HttpSession sesion.
    @PostMapping("/gestion/previsualizar")
    public ResponseEntity<?> previsualizar(@RequestBody Map<String,Object> body,HttpSession sesion) {
        return service.previsualizar(body,sesion);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/altas/gestion/importar
     * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.importar; buscar ese método en la clase del servicio.
    // Llama a: importar. Ruta Spring: @PostMapping("/gestion/importar").
    // Entradas: Map<String, Object> body, HttpSession sesion, HttpServletRequest req.
    @PostMapping("/gestion/importar")
    public ResponseEntity<?> importar(@RequestBody Map<String,Object> body,HttpSession sesion,HttpServletRequest req) {
        return service.importar(body,sesion,req);
    }
    // GUÍA: Auxiliar de credenciales cierre: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: lote. Ruta Spring: @PostMapping("/gestion/credenciales-cierre").
    // Entradas: HttpSession sesion.
    @PostMapping("/gestion/credenciales-cierre")
    public ResponseEntity<?> credencialesCierre(HttpSession sesion){
        if(!(sesion.getAttribute("userId") instanceof Number id)||!java.util.Set.of("departamento","administrador").contains(String.valueOf(sesion.getAttribute("role"))))return ResponseEntity.status(403).build();
        try{return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(credenciales.lote(id.intValue()));}
        catch(IllegalArgumentException ex){return ResponseEntity.badRequest().body(Map.of("mensaje",ex.getMessage()));}
    }
}
