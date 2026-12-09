/*
 * GUÍA SGCC UI13.39 | Expone las rutas HTTP de inscripciones, baja, cambio de grupo y consultas. Delega el procesamiento en InscripcionService; no es el lugar para dibujar la interfaz.
 * Ubicación: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: InscripcionController, periodoActual, listar, inscribir, baja, cambiarGrupo, grupoInscritos, inscribirExcepcional, articulosLectura.
 * Segmentos API: /api/periodo-actual, /api/mis-inscripciones, /api/mis-inscripciones/{id}/baja, /api/mis-inscripciones/{id}/grupo, /api/grupos/{id}/inscritos.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: InscripcionController, periodoActual, listar, grupoInscritos, articulosLectura, inscritosPorGrupo
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/periodo-actual, /api/mis-inscripciones, /api/mis-inscripciones/{id}/baja, /api/mis-inscripciones/{id}/grupo, /api/grupos/{id}/inscritos, /api/grupos/{id}/inscribir-excepcional, /api/articulos, /api/secretaria/inscritos-por-grupo
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.inscripciones;

import jakarta.servlet.http.HttpSession;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import sgcc.modulos.inscripciones.InscripcionService;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

@RestController
public class InscripcionController {
    private final InscripcionService service;
    public InscripcionController(InscripcionService service) { this.service = service; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/periodo-actual
     * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.periodoActual; buscar ese método en la clase del servicio.
    // Llama a: periodoActual. Ruta Spring: @GetMapping("/api/periodo-actual").
    @GetMapping("/api/periodo-actual")
    public ResponseEntity<?> periodoActual() {
        return service.periodoActual();
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/mis-inscripciones
     * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.listar; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: listar.
    // Entradas: HttpSession session.
    @GetMapping("/api/mis-inscripciones")
    public ResponseEntity<?> listar(HttpSession session) {
        return service.listar(session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/mis-inscripciones
     * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.inscribir; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: inscribir.
    // Entradas: Map<String, Object> body, HttpSession session.
    @PostMapping("/api/mis-inscripciones")
    public ResponseEntity<?> inscribir(@RequestBody Map<String, Object> body,
                                       HttpSession session) {
        return service.inscribir(body, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/mis-inscripciones/{id}/baja
     * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.baja; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: baja.
    // Entradas: int id, Map<String, Object> body, HttpSession session.
    @PutMapping("/api/mis-inscripciones/{id}/baja")
    public ResponseEntity<?> baja(@PathVariable int id,
                                  @RequestBody Map<String, Object> body,
                                  HttpSession session) {
        return service.baja(id, body, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: PUT /api/mis-inscripciones/{id}/grupo
     * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java; operación: actualización.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.cambiarGrupo; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: cambiarGrupo.
    // Entradas: int id, Map<String, Object> body, HttpSession session.
    @PutMapping("/api/mis-inscripciones/{id}/grupo")
    public ResponseEntity<?> cambiarGrupo(@PathVariable int id,
                                          @RequestBody Map<String, Object> body,
                                          HttpSession session) {
        return service.cambiarGrupo(id, body, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/grupos/{id}/inscritos
     * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.grupoInscritos; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: grupoInscritos.
    // Entradas: int id, HttpSession session.
    @GetMapping("/api/grupos/{id}/inscritos")
    public ResponseEntity<?> grupoInscritos(@PathVariable int id, HttpSession session) {
        return service.grupoInscritos(id, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/grupos/{id}/inscribir-excepcional
     * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.inscribirExcepcional; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: inscribirExcepcional.
    // Entradas: int id, Map<String, Object> body, HttpSession session.
    @PostMapping("/api/grupos/{id}/inscribir-excepcional")
    public ResponseEntity<?> inscribirExcepcional(@PathVariable int id,
            @RequestBody Map<String, Object> body, HttpSession session) {
        return service.inscribirExcepcional(id, body, session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/articulos
     * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.articulosLectura; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: articulosLectura.
    // Entradas: HttpSession session.
    @GetMapping("/api/articulos")
    public ResponseEntity<?> articulosLectura(HttpSession session) {
        return service.articulosLectura(session);
    }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/secretaria/inscritos-por-grupo
     * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.inscritosPorGrupo; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: inscritosPorGrupo.
    // Entradas: HttpSession session.
    @GetMapping("/api/secretaria/inscritos-por-grupo")
    public ResponseEntity<?> inscritosPorGrupo(HttpSession session) {
        return service.inscritosPorGrupo(session);
    }

}
