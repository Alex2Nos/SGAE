/*
 * GUÍA SGCC UI13.39 | Controlador de Administración: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/administracion/AdministracionController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: AdministracionController, actualizaciones, aplicarInventario, usuarios, empleadosSinCuenta, roles, crear, editar, relevo.
 * Segmentos API: /api/admin, /api/admin/actualizaciones, /api/admin/actualizaciones/inventario-v20-5, /api/admin/usuarios, /api/admin/usuarios/empleados-sin-cuenta.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/administracion/AdministracionController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: actualizaciones, aplicarInventario, usuarios, empleadosSinCuenta, roles, crear, filtros, estado, servicios, comprobarServicios, estadoServicios, respaldos, respaldar, cuenta, cambiarClave, catalogoPermisos, permisosUsuario, guardarPermisos (más en el archivo)
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/admin, /actualizaciones, /actualizaciones/inventario-v20-5, /usuarios, /usuarios/empleados-sin-cuenta, /roles, /usuarios/{id}, /usuarios/{id}/relevo, /usuarios/{id}/contrasena, /bitacora, /bitacora/filtros, /estado, /servicios, /servicios/comprobar (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/administracion/AdministracionController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.administracion;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/** Contrato HTTP del módulo Admin. La lógica y las transacciones están en el servicio. */
@RestController
@RequestMapping("/api/admin")
public class AdministracionController {
    private final AdministracionService service;
    private final PermisosServicio permisos;
    private final ActualizacionBaseService actualizaciones;
    private final sgcc.modulos.autenticacion.EstadoVerificacionService estadoVerificacion;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    public AdministracionController(AdministracionService service, PermisosServicio permisos, ActualizacionBaseService actualizaciones,
            sgcc.modulos.autenticacion.EstadoVerificacionService estadoVerificacion) {
        this.service = service; this.permisos=permisos; this.actualizaciones=actualizaciones; this.estadoVerificacion=estadoVerificacion; }

    /** Actualizaciones de base pendientes (Estado del sistema). */
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/actualizaciones
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de actualizaciones: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @GetMapping("/actualizaciones").
    // Entradas: HttpSession session.
    @GetMapping("/actualizaciones")
    public ResponseEntity<?> actualizaciones(HttpSession session) { return actualizaciones.estado(session); }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/admin/actualizaciones/inventario-v20-5
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de aplicar inventario: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @PostMapping("/actualizaciones/inventario-v20-5").
    // Entradas: HttpSession session, jakarta.servlet.http.HttpServletRequest request.
    @PostMapping("/actualizaciones/inventario-v20-5")
    public ResponseEntity<?> aplicarInventario(HttpSession session, jakarta.servlet.http.HttpServletRequest request) {
        return actualizaciones.aplicarInventarioV205(session, request);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/usuarios
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.usuarios; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: usuarios.
    // Entradas: HttpSession session.
    @GetMapping("/usuarios")
    public ResponseEntity<?> usuarios(HttpSession session) { return service.usuarios(session); }

    /** Personal activo sin cuenta (para dar acceso Docente). Ruta literal: no choca con /usuarios/{id}. */
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/usuarios/empleados-sin-cuenta
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.empleadosSinCuenta; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: empleadosSinCuenta.
    // Entradas: HttpSession session.
    @GetMapping("/usuarios/empleados-sin-cuenta")
    public ResponseEntity<?> empleadosSinCuenta(HttpSession session) { return service.empleadosSinCuenta(session); }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/roles
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.roles; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: roles.
    // Entradas: HttpSession session.
    @GetMapping("/roles")
    public ResponseEntity<?> roles(HttpSession session) { return service.roles(session); }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/admin/usuarios
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.crearUsuario; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: crearUsuario.
    // Entradas: Map<String, Object> body, HttpSession session, HttpServletRequest request.
    @PostMapping("/usuarios")
    public ResponseEntity<?> crear(@RequestBody Map<String,Object> body, HttpSession session, HttpServletRequest request) {
        return service.crearUsuario(body,session,request);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/admin/usuarios/{id}
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.modificarUsuario; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: modificarUsuario.
    // Entradas: int id, Map<String, Object> body, HttpSession session, HttpServletRequest request.
    @PutMapping("/usuarios/{id}")
    public ResponseEntity<?> editar(@PathVariable int id,@RequestBody Map<String,Object> body,
            HttpSession session,HttpServletRequest request) {
        return service.modificarUsuario(id,body,session,request);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/admin/usuarios/{id}/relevo
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.relevo; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: relevo.
    // Entradas: int id, Map<String, Object> body, HttpSession session, HttpServletRequest request.
    @PostMapping("/usuarios/{id}/relevo")
    public ResponseEntity<?> relevo(@PathVariable int id,@RequestBody Map<String,Object> body,
            HttpSession session,HttpServletRequest request) {
        return service.relevo(id,body,session,request);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/admin/usuarios/{id}/contrasena
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.restablecer; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: restablecer.
    // Entradas: int id, Map<String, Object> body, HttpSession session, HttpServletRequest request.
    @PostMapping("/usuarios/{id}/contrasena")
    public ResponseEntity<?> restablecer(@PathVariable int id,@RequestBody Map<String,Object> body,
            HttpSession session,HttpServletRequest request) {
        return service.restablecer(id,body,session,request);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/bitacora
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.bitacora; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: bitacora.
    // Entradas: String usuario, String accion, String tabla, String desde, String hasta, HttpSession session.
    @GetMapping("/bitacora")
    public ResponseEntity<?> bitacora(@RequestParam(required=false) String usuario,
            @RequestParam(required=false) String accion,@RequestParam(required=false) String tabla,
            @RequestParam(required=false) String desde,@RequestParam(required=false) String hasta,HttpSession session) {
        return service.bitacora(usuario,accion,tabla,desde,hasta,session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/bitacora/filtros
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.filtrosBitacora; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: filtrosBitacora.
    // Entradas: HttpSession session.
    @GetMapping("/bitacora/filtros")
    public ResponseEntity<?> filtros(HttpSession session) { return service.filtrosBitacora(session); }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/estado
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.estado; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: estado.
    // Entradas: HttpSession session.
    @GetMapping("/estado")
    public ResponseEntity<?> estado(HttpSession session) { return service.estado(session); }

    /** V20.28.6: pantalla Estado de servicios. Acceso exclusivo de Administración. */
    // GUÍA: Auxiliar de servicios: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @GetMapping("/servicios").
    // Entradas: HttpSession session.
    @GetMapping("/servicios")
    public ResponseEntity<?> servicios(HttpSession session){return estadoServicios(session,false);}
    // GUÍA: Comprobación de comprobar servicios. Revisar qué condición permite o impide continuar antes de modificarla.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @PostMapping("/servicios/comprobar").
    // Entradas: HttpSession session.
    @PostMapping("/servicios/comprobar")
    public ResponseEntity<?> comprobarServicios(HttpSession session){return estadoServicios(session,true);}
    // GUÍA: Comprobación de estado servicios. Revisar qué condición permite o impide continuar antes de modificarla.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: adminId.
    // Entradas: HttpSession session, boolean probar.
    private ResponseEntity<?> estadoServicios(HttpSession session,boolean probar){
        if(service.adminId(session)==null)return ResponseEntity.status(403).body(Map.of("mensaje","Se requiere sesión de Administrador."));
        return ResponseEntity.ok().header("Cache-Control","no-store").body(estadoVerificacion.estado(probar));
    }


    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/respaldos
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.respaldos; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: respaldos.
    // Entradas: HttpSession session.
    @GetMapping("/respaldos")
    public ResponseEntity<?> respaldos(HttpSession session) { return service.respaldos(session); }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/admin/respaldos
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.respaldar; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: respaldar.
    // Entradas: HttpSession session, HttpServletRequest request.
    @PostMapping("/respaldos")
    public ResponseEntity<?> respaldar(HttpSession session,HttpServletRequest request) { return service.respaldar(session,request); }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/cuenta
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.cuenta; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: cuenta.
    // Entradas: HttpSession session.
    @GetMapping("/cuenta")
    public ResponseEntity<?> cuenta(HttpSession session) { return service.cuenta(session); }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/admin/cuenta/contrasena
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.cambiarMiClave; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: cambiarMiClave.
    // Entradas: Map<String, Object> body, HttpSession session, HttpServletRequest request.
    @PostMapping("/cuenta/contrasena")
    public ResponseEntity<?> cambiarClave(@RequestBody Map<String,Object> body,HttpSession session,HttpServletRequest request) {
        return service.cambiarMiClave(body,session,request);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/permisos/catalogo
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de catalogo permisos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @GetMapping("/permisos/catalogo").
    // Entradas: HttpSession session.
    @GetMapping("/permisos/catalogo")
    public ResponseEntity<?> catalogoPermisos(HttpSession session) { return permisos.catalogo(session); }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/usuarios/{id}/permisos
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de permisos usuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @GetMapping("/usuarios/{id}/permisos").
    // Entradas: int id, HttpSession session.
    @GetMapping("/usuarios/{id}/permisos")
    public ResponseEntity<?> permisosUsuario(@PathVariable int id,HttpSession session) { return permisos.listar(id,session); }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/admin/usuarios/{id}/permisos
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Operación de guardar permisos. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Ruta Spring: @PutMapping("/usuarios/{id}/permisos").
    // Entradas: int id, Map<String, Object> body, HttpSession session, HttpServletRequest request.
    @PutMapping("/usuarios/{id}/permisos")
    public ResponseEntity<?> guardarPermisos(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession session,HttpServletRequest request) {
        return permisos.guardar(id,body,session,request);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/admin/usuarios/{id}/recuperacion
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.actualizarRecuperacion; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: actualizarRecuperacion.
    // Entradas: int id, Map<String, Object> body, HttpSession session, HttpServletRequest request.
    @PutMapping("/usuarios/{id}/recuperacion")
    public ResponseEntity<?> actualizarRecuperacion(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession session,HttpServletRequest request) {
        return service.actualizarRecuperacion(id,body,session,request);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/admin/permisos
     * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.permisos; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: permisos.
    // Entradas: HttpSession session.
    @GetMapping("/permisos")
    public ResponseEntity<?> permisos(HttpSession session) { return service.permisos(session); }
}
