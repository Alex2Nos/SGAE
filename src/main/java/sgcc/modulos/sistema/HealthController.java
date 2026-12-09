/*
 * GUÍA SGCC UI13.39 | Controlador de Servicios del sistema: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/sistema/HealthController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: HealthController, health.
 * Segmentos API: /api/health.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/sistema/HealthController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: HealthController, health
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/health
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/sistema/HealthController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.sistema;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import sgcc.modulos.sistema.HealthService;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

@RestController
public class HealthController {
    private final HealthService service;
    public HealthController(HealthService service) { this.service = service; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /api/health
     * Controller: src/main/java/sgcc/modulos/sistema/HealthController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de health: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: health. Ruta Spring: @GetMapping("/api/health").
    @GetMapping("/api/health")
    public org.springframework.http.ResponseEntity<Map<String,String>> health() {
        try{
            var estado=service.health();
            return org.springframework.http.ResponseEntity.status("ok".equals(estado.get("status"))?200:503).body(estado);
        }catch(org.springframework.dao.DataAccessException ex){
            return org.springframework.http.ResponseEntity.status(503).body(Map.of("status","sin_conexion","version",HealthService.VERSION));
        }
    }
}
