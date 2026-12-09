/*
 * GUÍA SGCC UI13.39 | Controlador de Gestión de Jefatura: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: JefeDepartamentoController, meta, municipios, directorioTecnm, localidades, generos, carreras, listar, listarLugaresPorAmbito.
 * Segmentos API: /api/jefe, /api/jefe/meta, /api/jefe/geografia/municipios, /api/jefe/generos, /api/jefe/carreras.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: JefeDepartamentoController, meta, municipios, generos, carreras, listar, obtener, reenviarInvitacion, crear, modificar, desactivar, yo, actualizarPerfil, cambiarMiClave, diagnostico, cancelarMiCuenta, resumen, constanciasElegibles (más en el archivo)
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/jefe, /meta, /geografia/municipios, /geografia/tecnm, /geografia/localidades, /generos, /carreras, /datos/{key}, /lugares/por-ambito, /grupos/nombres-disponibles, /datos/alumnos/pagina, /datos/{key}/{id}, /estudiantes/{id}/reenviar-invitacion, /datos/{key}/{id}/definitivo (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.jefatura;

import jakarta.servlet.http.HttpSession;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.dao.DataAccessException;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import sgcc.modulos.jefatura.JefeDepartamentoService;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

@RestController
@RequestMapping("/api/jefe")
public class JefeDepartamentoController {
    private final JefeDepartamentoService service;
    public JefeDepartamentoController(JefeDepartamentoService service) { this.service = service; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/meta
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    @GetMapping("/meta")
    public ResponseEntity<?> meta(HttpSession s) {
        return service.meta(s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/geografia/municipios
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.municipios; buscar ese método en la clase del servicio.
    // Llama a: municipios. Ruta Spring: @GetMapping("/geografia/municipios").
    // Entradas: String estado, HttpSession s.
    @GetMapping("/geografia/municipios")
    public ResponseEntity<?> municipios(@RequestParam String estado,HttpSession s){
        return service.municipios(estado,s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/generos
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    /* SGCC V20.26: lector nacional TecNM (solo Jefatura), requiere migración 11. */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.directorioTecnm; buscar ese método en la clase del servicio.
    // Llama a: directorioTecnm. Ruta Spring: @GetMapping("/geografia/tecnm").
    // Entradas: String estado, String buscar, HttpSession s.
    @GetMapping("/geografia/tecnm")
    public ResponseEntity<?> directorioTecnm(@RequestParam(required=false) String estado,
                                             @RequestParam(required=false) String buscar,
                                             HttpSession s){
        return service.directorioTecnm(estado,buscar,s);
    }

    /* SGCC V20.26: localidades / ciudades del municipio, INEGI V2 (solo lectura). */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.localidades; buscar ese método en la clase del servicio.
    // Llama a: localidades. Ruta Spring: @GetMapping("/geografia/localidades").
    // Entradas: String estado, String municipioClave, HttpSession s.
    @GetMapping("/geografia/localidades")
    public ResponseEntity<?> localidades(@RequestParam String estado,@RequestParam String municipioClave,
                                          HttpSession s){
        return service.localidades(estado,municipioClave,s);
    }

    @GetMapping("/generos")
    public ResponseEntity<?> generos(HttpSession s) {
        return service.generos(s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/carreras
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.carreras; buscar ese método en la clase del servicio.
    // Llama a: carreras. Ruta Spring: @GetMapping("/carreras").
    // Entradas: HttpSession s.
    @GetMapping("/carreras")
    public ResponseEntity<?> carreras(HttpSession s) {
        return service.carreras(s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/datos/{key}
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.listar; buscar ese método en la clase del servicio.
    // Llama a: listar. Ruta Spring: @GetMapping("/datos/{key}").
    // Entradas: String key, boolean soloActual, HttpSession s.
    @GetMapping("/datos/{key}")
    public ResponseEntity<?> listar(@PathVariable String key,@RequestParam(defaultValue="false") boolean soloActual,HttpSession s) {
        return service.listar(key,soloActual,s);
    }

    /**
     * SGCC V20.27.2 | JEFATURA > LUGARES INTERNOS / EXTERNOS.
     * Selección en SQL (antes de limitar a 500), no en el navegador.
     * Los permisos individuales se verifican en PermisosInterceptor.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.listarLugaresPorAmbito; buscar ese método en la clase del servicio.
    // Llama a: listarLugaresPorAmbito. Ruta Spring: @GetMapping("/lugares/por-ambito").
    // Entradas: String ambito, HttpSession sesion.
    @GetMapping("/lugares/por-ambito")
    public ResponseEntity<?> listarLugaresPorAmbito(
            @RequestParam(defaultValue="Interno") String ambito, HttpSession sesion) {
        return service.listarLugaresPorAmbito(ambito,sesion);
    }

    /**
     * SGCC V20.27: estudiantes con búsqueda REAL en SQL Server y paginación.
     * La antigua ruta /datos/alumnos sigue disponible para formularios/referencias.
     * Prueba: /api/jefe/datos/alumnos/pagina?pagina=1&limite=25&buscar=Juan
     */
    // V20.28.9: nombres disponibles de grupo para la actividad y periodo elegidos.
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.nombresGrupo; buscar ese método en la clase del servicio.
    // Llama a: nombresGrupo. Ruta Spring: @GetMapping("/grupos/nombres-disponibles").
    // Entradas: int actividad, int periodo, String tipo, Integer excluir, HttpSession sesion.
    @GetMapping("/grupos/nombres-disponibles")
    public ResponseEntity<?> nombresGrupo(@RequestParam int actividad,@RequestParam int periodo,
            @RequestParam(defaultValue="Extraescolar") String tipo, @RequestParam(required=false) Integer excluir,HttpSession sesion){
        return service.nombresGrupo(actividad,periodo,tipo,excluir,sesion);
    }

    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.listarEstudiantesPagina; buscar ese método en la clase del servicio.
    // Llama a: listarEstudiantesPagina. Ruta Spring: @GetMapping("/datos/alumnos/pagina").
    // Entradas: int pagina, int limite, String buscar, HttpSession sesion.
    @GetMapping("/datos/alumnos/pagina")
    public ResponseEntity<?> listarEstudiantesPagina(
            @RequestParam(defaultValue="1") int pagina,
            @RequestParam(defaultValue="25") int limite,
            @RequestParam(defaultValue="") String buscar,
            HttpSession sesion) {
        return service.listarEstudiantesPagina(pagina,limite,buscar,sesion);
    }

    /** Consulta por ID la fila completa antes de editar (incluye referencias, fechas y horario). */
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/datos/{key}/{id}
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.obtener; buscar ese método en la clase del servicio.
    // Llama a: obtener. Ruta Spring: @GetMapping("/datos/{key}/{id}").
    // Entradas: String key, int id, HttpSession s.
    @GetMapping("/datos/{key}/{id}")
    public ResponseEntity<?> obtener(@PathVariable String key,@PathVariable int id,HttpSession s) {
        return service.obtener(key,id,s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/datos/{key}
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    /** V20.28.3 | Si expiró la invitación, reemitir solo mediante sesión de Jefatura. */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.reenviarInvitacion; buscar ese método en la clase del servicio.
    // Llama a: reenviarInvitacion. Ruta Spring: @PostMapping("/estudiantes/{id}/reenviar-invitacion").
    // Entradas: int id, HttpSession sesion.
    @PostMapping("/estudiantes/{id}/reenviar-invitacion")
    public ResponseEntity<?> reenviarInvitacion(@PathVariable int id, HttpSession sesion){
        return service.reenviarInvitacion(id,sesion);
    }

    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.crear; buscar ese método en la clase del servicio.
    // Llama a: crear. Ruta Spring: @PostMapping("/datos/{key}").
    // Entradas: String key, Map<String, Object> body, HttpSession s.
    @PostMapping("/datos/{key}")
    public ResponseEntity<?> crear(@PathVariable String key,@RequestBody Map<String,Object> body,HttpSession s) {
        return service.crear(key, body, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/jefe/datos/{key}/{id}
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.modificar; buscar ese método en la clase del servicio.
    // Llama a: modificar. Ruta Spring: @PutMapping("/datos/{key}/{id}").
    // Entradas: String key, int id, Map<String, Object> body, HttpSession s.
    @PutMapping("/datos/{key}/{id}")
    public ResponseEntity<?> modificar(@PathVariable String key,@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession s) {
        return service.modificar(key, id, body, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: DELETE /api/jefe/datos/{key}/{id}
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: eliminación.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.desactivar; buscar ese método en la clase del servicio.
    // Llama a: desactivar. Ruta Spring: @DeleteMapping("/datos/{key}/{id}").
    // Entradas: String key, int id, HttpSession s.
    @DeleteMapping("/datos/{key}/{id}")
    public ResponseEntity<?> desactivar(@PathVariable String key,@PathVariable int id,HttpSession s) {
        return service.desactivar(key, id, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: DELETE /api/jefe/datos/{key}/{id}/definitivo
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: eliminación.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.eliminarDefinitivo; buscar ese método en la clase del servicio.
    // Llama a: eliminarDefinitivo. Ruta Spring: @DeleteMapping("/datos/{key}/{id}/definitivo").
    // Entradas: String key, int id, Map<String, String> confirmacion, HttpSession s.
    @DeleteMapping("/datos/{key}/{id}/definitivo")
    public ResponseEntity<?> eliminarDefinitivo(@PathVariable String key,@PathVariable int id,
            @RequestBody(required=false) Map<String,String> confirmacion,HttpSession s) {
        return service.eliminarDefinitivo(key, id, confirmacion, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/yo
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    @GetMapping("/yo")
    public ResponseEntity<?> yo(HttpSession s) {
        return service.yo(s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/jefe/yo
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.actualizarPerfil; buscar ese método en la clase del servicio.
    // Llama a: actualizarPerfil. Ruta Spring: @PutMapping("/yo").
    // Entradas: Map<String, String> body, HttpSession s.
    @PutMapping("/yo")
    public ResponseEntity<?> actualizarPerfil(@RequestBody Map<String,String> body,HttpSession s) {
        return service.actualizarPerfil(body, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/yo/clave
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.cambiarMiClave; buscar ese método en la clase del servicio.
    // Llama a: cambiarMiClave. Ruta Spring: @PostMapping("/yo/clave").
    // Entradas: Map<String, String> body, HttpSession s.
    @PostMapping("/yo/clave")
    public ResponseEntity<?> cambiarMiClave(@RequestBody Map<String,String> body,HttpSession s) {
        return service.cambiarMiClave(body, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/diagnostico
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.diagnostico; buscar ese método en la clase del servicio.
    // Llama a: diagnostico. Ruta Spring: @GetMapping("/diagnostico").
    // Entradas: HttpSession s.
    @GetMapping("/diagnostico")
    public ResponseEntity<?> diagnostico(HttpSession s) {
        return service.diagnostico(s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/yo/cancelar
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.cancelarMiCuenta; buscar ese método en la clase del servicio.
    // Llama a: cancelarMiCuenta. Ruta Spring: @PostMapping("/yo/cancelar").
    // Entradas: Map<String, String> body, HttpSession s.
    @PostMapping("/yo/cancelar")
    public ResponseEntity<?> cancelarMiCuenta(@RequestBody Map<String,String> body,HttpSession s) {
        return service.cancelarMiCuenta(body, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/resumen
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    @GetMapping("/resumen")
    public ResponseEntity<?> resumen(HttpSession s) {
        return service.resumen(s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/constancias/elegibles
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.constanciasElegibles; buscar ese método en la clase del servicio.
    // Llama a: constanciasElegibles. Ruta Spring: @GetMapping("/constancias/elegibles").
    // Entradas: HttpSession s.
    @GetMapping("/constancias/elegibles")
    public ResponseEntity<?> constanciasElegibles(HttpSession s) {
        return service.constanciasElegibles(s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/grupos/{id}/inscritos
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // UI11: retirar definitivamente la ruta destructiva de UI10, incluso con un navegador antiguo.
    // GUÍA: Auxiliar de limpieza retirada: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @RequestMapping(value = "/grupos/{id}/limpieza-pruebas", method = {RequestMethod.GET, RequestMethod.DELETE}).
    @RequestMapping(value="/grupos/{id}/limpieza-pruebas",method={RequestMethod.GET,RequestMethod.DELETE})
    public ResponseEntity<?> limpiezaRetirada(){
        return ResponseEntity.status(410).body(Map.of("mensaje","Herramienta retirada. Actualiza la página y usa Ver estudiantes > Dar de baja."));
    }
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.inscritosPorGrupo; buscar ese método en la clase del servicio.
    // Llama a: inscritosPorGrupo. Ruta Spring: @GetMapping("/grupos/{id}/inscritos").
    // Entradas: int id, boolean historial, HttpSession s.
    @GetMapping("/grupos/{id}/inscritos")
    public ResponseEntity<?> inscritosPorGrupo(@PathVariable int id,@RequestParam(name="historial",defaultValue="false") boolean historial,HttpSession s) {
        return service.inscritosPorGrupo(id,historial,s);
    }
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.bajaEstudiantesGrupo; buscar ese método en la clase del servicio.
    // Llama a: bajaEstudiantesGrupo. Ruta Spring: @PutMapping("/grupos/{id}/bajas").
    // Entradas: int id, JefeDepartamentoService.ConfirmarBajaGrupo body, HttpSession s.
    @PutMapping("/grupos/{id}/bajas")
    public ResponseEntity<?> bajaEstudiantesGrupo(@PathVariable int id,@RequestBody JefeDepartamentoService.ConfirmarBajaGrupo body,HttpSession s){
        return service.bajaEstudiantesGrupo(id,body,s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/vistas/{name}
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.vista; buscar ese método en la clase del servicio.
    // Llama a: vista. Ruta Spring: @GetMapping("/vistas/{name}").
    // Entradas: String name, HttpSession s.
    @GetMapping("/vistas/{name}")
    public ResponseEntity<?> vista(@PathVariable String name,HttpSession s) {
        return service.vista(name, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/docentes/accesos
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.docentesConAcceso; buscar ese método en la clase del servicio.
    // Llama a: docentesConAcceso. Ruta Spring: @GetMapping("/docentes/accesos").
    // Entradas: HttpSession s.
    @GetMapping("/docentes/accesos")
    public ResponseEntity<?> docentesAccesos(HttpSession s){return service.docentesConAcceso(s);}

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/docentes/{id}/acceso
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.habilitarAccesoDocente; buscar ese método en la clase del servicio.
    // Llama a: habilitarAccesoDocente. Ruta Spring: @PostMapping("/docentes/{id}/acceso").
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @PostMapping("/docentes/{id}/acceso")
    public ResponseEntity<?> crearAccesoDocente(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession s){
        return service.habilitarAccesoDocente(id,body,s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/jefe/maestros
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.listarMaestros; buscar ese método en la clase del servicio.
    // Llama a: listarMaestros. Ruta Spring: @GetMapping("/maestros").
    // Entradas: HttpSession s.
    @GetMapping("/maestros")
    public ResponseEntity<?> listarMaestros(HttpSession s) {
        return service.listarMaestros(s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/jefe/maestros
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.crearMaestro; buscar ese método en la clase del servicio.
    // Llama a: crearMaestro. Ruta Spring: @PostMapping("/maestros").
    // Entradas: Map<String, Object> body, HttpSession s.
    @PostMapping("/maestros")
    public ResponseEntity<?> crearMaestro(@RequestBody Map<String,Object> body,HttpSession s) {
        return service.crearMaestro(body, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/jefe/maestros/{id}/grupo
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.asignarGrupo; buscar ese método en la clase del servicio.
    // Llama a: asignarGrupo. Ruta Spring: @PutMapping("/maestros/{id}/grupo").
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @PutMapping("/maestros/{id}/grupo")
    public ResponseEntity<?> asignarGrupo(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession s) {
        return service.asignarGrupo(id, body, s);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/jefe/maestros/{id}/contrasena
     * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.resetarClaveMaestro; buscar ese método en la clase del servicio.
    // Llama a: resetarClaveMaestro. Ruta Spring: @PutMapping("/maestros/{id}/contrasena").
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @PutMapping("/maestros/{id}/contrasena")
    public ResponseEntity<?> resetarClaveMaestro(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession s) {
        return service.resetarClaveMaestro(id, body, s);
    }
}
