/*
 * GUÍA SGCC UI13.39 | Controlador de Secretaría: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/secretaria/SecretariaController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: SecretariaController, opcionesAlumno, getGrupos, sinInscripcion, getListaAlumnos, getValidaciones, validarDatos, validarRegistro, getConstancias.
 * Segmentos API: /api/secretaria, /api/secretaria/opciones-alumno, /api/secretaria/grupos, /api/secretaria/sin-inscripcion, /api/secretaria/listas/{idGrupo}.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/secretaria/SecretariaController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: SecretariaController, opcionesAlumno, getGrupos, sinInscripcion, getListaAlumnos, getValidaciones, validarDatos, validarRegistro, getConstancias, generarConstancia, getReporteGenero, getHistorialCompleto
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/secretaria, /opciones-alumno, /grupos, /sin-inscripcion, /listas/{idGrupo}, /validaciones, /validar-datos/{idInscripcion}, /validar/{idInscripcion}, /constancias, /generar-constancia/{idInscripcion}, /reportes/genero, /historial-completo, /constancias/actividades, /constancias/libro-creditos
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/secretaria/SecretariaController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.secretaria;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/secretaria")
public class SecretariaController {
    private final SecretariaService service;
    public SecretariaController(SecretariaService service) { this.service = service; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/secretaria/opciones-alumno
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.opcionesAlumno; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: opcionesAlumno.
    // Entradas: HttpSession session.
    @GetMapping("/opciones-alumno")
    public ResponseEntity<?> opcionesAlumno(HttpSession session) {
        return service.opcionesAlumno(session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/secretaria/grupos
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getGrupos; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getGrupos.
    // Entradas: HttpSession session.
    @GetMapping("/grupos")
    public ResponseEntity<?> getGrupos(HttpSession session) {
        return service.getGrupos(session);
    }

    /** Alumnos sin inscripción vigente en el periodo marcado como actual. */
    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/secretaria/sin-inscripcion
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.sinInscripcion; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: sinInscripcion.
    // Entradas: HttpSession session.
    @GetMapping("/sin-inscripcion")
    public ResponseEntity<?> sinInscripcion(HttpSession session) {
        return service.sinInscripcion(session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/secretaria/listas/{idGrupo}
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getListaAlumnos; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getListaAlumnos.
    // Entradas: int idGrupo, HttpSession session.
    @GetMapping("/listas/{idGrupo}")
    public ResponseEntity<?> getListaAlumnos(@PathVariable int idGrupo, HttpSession session) {
        return service.getListaAlumnos(idGrupo, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/secretaria/validaciones
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getValidaciones; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getValidaciones.
    // Entradas: HttpSession session, Integer pagina.
    @GetMapping("/validaciones")
    public ResponseEntity<?> getValidaciones(HttpSession session,@RequestParam(required=false) Integer pagina) {
        return service.getValidaciones(session,pagina);
    }

    /** Confirma los datos de una inscripción sin acreditación académica. */
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/secretaria/validar-datos/{idInscripcion}
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.validarDatos; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: validarDatos.
    // Entradas: int idInscripcion, HttpSession session.
    @PostMapping("/validar-datos/{idInscripcion}")
    public ResponseEntity<?> validarDatos(@PathVariable int idInscripcion, HttpSession session) {
        return service.validarDatos(idInscripcion, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/secretaria/validar/{idInscripcion}
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.validarRegistro; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: validarRegistro.
    // Entradas: int idInscripcion, HttpSession session.
    @PostMapping("/validar/{idInscripcion}")
    public ResponseEntity<?> validarRegistro(@PathVariable int idInscripcion, HttpSession session) {
        return service.validarRegistro(idInscripcion, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/secretaria/constancias
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getConstancias; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getConstancias.
    // Entradas: HttpSession session, int despues, String actividad, String estado.
    @GetMapping("/constancias")
    public ResponseEntity<?> getConstancias(HttpSession session,@RequestParam(defaultValue="0") int despues,@RequestParam(defaultValue="") String actividad,@RequestParam(defaultValue="") String estado) {
        if(despues<0 || actividad.length()>250 || !java.util.Set.of("","generated","review").contains(estado))return ResponseEntity.badRequest().build();
        return service.getConstancias(session,despues,actividad,estado);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/secretaria/generar-constancia/{idInscripcion}
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.generarConstancia; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: generarConstancia.
    // Entradas: int idInscripcion, HttpSession session.
    @PostMapping("/generar-constancia/{idInscripcion}")
    public ResponseEntity<?> generarConstancia(@PathVariable int idInscripcion, HttpSession session) {
        return service.generarConstancia(idInscripcion, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/secretaria/reportes/genero
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getReporteGenero; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getReporteGenero.
    // Entradas: HttpSession session.
    @GetMapping("/reportes/genero")
    public ResponseEntity<?> getReporteGenero(HttpSession session) {
        return service.getReporteGenero(session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/secretaria/historial-completo
     * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.getHistorialCompleto; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: getHistorialCompleto.
    // Entradas: HttpSession session, int despues.
    @GetMapping("/historial-completo")
    public ResponseEntity<?> getHistorialCompleto(HttpSession session,@RequestParam(defaultValue="0") int despues) {
        if(despues<0)return ResponseEntity.badRequest().build();
        return service.getHistorialCompleto(session,despues);
    }
    // M05/M11: rutas de lectura con los mismos permisos de constancias.
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.actividadesConstancias; buscar ese método en la clase del servicio.
    // Llama a: actividadesConstancias. Ruta Spring: @GetMapping("/constancias/actividades").
    // Entradas: HttpSession s.
    @GetMapping("/constancias/actividades") public ResponseEntity<?> actividadesConstancias(HttpSession s){return service.actividadesConstancias(s);}
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.reporteCreditos; buscar ese método en la clase del servicio.
    // Llama a: reporteCreditos. Ruta Spring: @GetMapping("/constancias/libro-creditos").
    // Entradas: HttpSession s, int despues.
    @GetMapping("/constancias/libro-creditos") public ResponseEntity<?> reporteCreditos(HttpSession s,@RequestParam(defaultValue="0") int despues){
        if(despues<0)return ResponseEntity.badRequest().build();
        return service.reporteCreditos(s,despues);
    }

}
