/*
 * GUÍA SGCC UI13.39 | Controlador de Acceso, padrón y cuentas: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/RegistroLibreController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: RegistroLibreController, solicitar, confirmar, errorBase.
 * Segmentos API: /api/autoregistro/abierto, /api/autoregistro/abierto/solicitar, /api/autoregistro/abierto/confirmar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/RegistroLibreController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: RegistroLibreController, solicitar, confirmar, errorBase
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/autoregistro/abierto, /solicitar, /confirmar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/RegistroLibreController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.autenticacion;

import jakarta.servlet.http.HttpServletRequest;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * SGCC V20.20 | API pública para alta de alumnado sin matrícula preexistente.
 * Frontend: static/vistas/acceso/js/autoregistro.js; backend: RegistroLibreService.java.
 * No permite asignar NoControl ni confirmar identidad institucional.
 */
@RestController
@RequestMapping("/api/autoregistro/abierto")
public class RegistroLibreController {
    private final RegistroLibreService service;
    public RegistroLibreController(RegistroLibreService service){this.service=service;}
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/autoregistro/abierto/solicitar
     * Controller: src/main/java/sgcc/modulos/autenticacion/RegistroLibreController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de solicitar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @PostMapping("/solicitar").
    // Entradas: Map<String, Object> body, HttpServletRequest request.
    @PostMapping("/solicitar")
    public ResponseEntity<?> solicitar(@RequestBody Map<String,Object> body,HttpServletRequest request){
        return ResponseEntity.status(403).body(Map.of("mensaje","El registro ordinario requiere padrón institucional. Para excepciones acude a Jefatura."));
    }
    /* SGCC V20.22 | RUTA HTTP REAL: POST /api/autoregistro/abierto/confirmar
     * Controller: src/main/java/sgcc/modulos/autenticacion/RegistroLibreController.java; operación: alta/acción.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Operación de confirmar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Ruta Spring: @PostMapping("/confirmar").
    // Entradas: Map<String, Object> body, HttpServletRequest request.
    @PostMapping("/confirmar")
    public ResponseEntity<?> confirmar(@RequestBody Map<String,Object> body,HttpServletRequest request){
        return ResponseEntity.status(403).body(Map.of("mensaje","El registro provisional público está cerrado. Acude a Jefatura para revisar tu expediente."));
    }
    /** V20.28.6: la ruta pública no expone nombres SQL ni trazas con datos de aspirantes. */
    // GUÍA: Auxiliar de error base: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: getErrorCode.
    // Entradas: org.springframework.dao.DataAccessException ex.
    @ExceptionHandler(org.springframework.dao.DataAccessException.class)
    public ResponseEntity<?> errorBase(org.springframework.dao.DataAccessException ex){
        Throwable causa=ex; int codigo=0;
        while(causa!=null){if(causa instanceof java.sql.SQLException sql){codigo=sql.getErrorCode();break;}causa=causa.getCause();}
        org.slf4j.LoggerFactory.getLogger(RegistroLibreController.class).warn("Autorregistro: fallo SQL, número {}",codigo);
        return ResponseEntity.status(503).header("Cache-Control","no-store").body(Map.of(
            "mensaje",ServicioVerificacionException.Motivo.BASE.mensaje,"codigo","REG_BASE"));
    }
}
