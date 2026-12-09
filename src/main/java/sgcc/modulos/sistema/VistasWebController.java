/*
 * GUÍA SGCC UI13.39 | Controlador de acceso a vistas web y rutas de entrada; coordina las páginas que se sirven al navegador.
 * Ubicación: src/main/java/sgcc/modulos/sistema/VistasWebController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: acceso, administracion, jefatura, secretaria, docente, alumno, recuperar, verificarCorreo.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/sistema/VistasWebController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: acceso, administracion, jefatura, secretaria, docente, alumno, recuperar, verificarCorreo
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /admin.html, /jefe.html, /secretaria.html, /maestro.html, /alumno.html, /recuperar.html, /verificar-correo.html
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/sistema/VistasWebController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
/**
 * SGCC V20.16 | Enrutador de interfaces HTML, sin lógica de negocio.
 * Ubicación de vistas: src/main/resources/static/vistas/<rol>/index.html.
 * Conserva URLs históricas para enlaces, favoritos y redirecciones de login.
 * Seguridad: los HTML son públicos; cada acción REST se valida en los controllers
 * correspondientes y mediante CuentaActivaInterceptor/PermisosInterceptor.
 */
package sgcc.modulos.sistema;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class VistasWebController {
    // GUÍA: Auxiliar de acceso: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @GetMapping({"/", "/index.html"}).
    @GetMapping({"/", "/index.html"})
    public String acceso() { return "forward:/vistas/acceso/index.html"; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /admin.html
     * Controller: src/main/java/sgcc/modulos/sistema/VistasWebController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de administracion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @GetMapping("/admin.html").
    @GetMapping("/admin.html")
    public String administracion() { return "forward:/vistas/administracion/index.html"; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /jefe.html
     * Controller: src/main/java/sgcc/modulos/sistema/VistasWebController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de jefatura: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @GetMapping("/jefe.html").
    @GetMapping("/jefe.html")
    public String jefatura() { return "forward:/vistas/jefatura/index.html"; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /secretaria.html
     * Controller: src/main/java/sgcc/modulos/sistema/VistasWebController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de secretaria: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @GetMapping("/secretaria.html").
    @GetMapping("/secretaria.html")
    public String secretaria() { return "forward:/vistas/secretaria/index.html"; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /maestro.html
     * Controller: src/main/java/sgcc/modulos/sistema/VistasWebController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de docente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @GetMapping("/maestro.html").
    @GetMapping("/maestro.html")
    public String docente() { return "forward:/vistas/docente/index.html"; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /alumno.html
     * Controller: src/main/java/sgcc/modulos/sistema/VistasWebController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de alumno: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @GetMapping("/alumno.html").
    @GetMapping("/alumno.html")
    public String alumno() { return "forward:/vistas/alumno/index.html"; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /recuperar.html
     * Controller: src/main/java/sgcc/modulos/sistema/VistasWebController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de recuperar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @GetMapping("/recuperar.html").
    @GetMapping("/recuperar.html")
    public String recuperar() { return "forward:/vistas/recuperacion/index.html"; }

    /* SGCC V20.22 | RUTA HTTP REAL: GET /verificar-correo.html
     * Controller: src/main/java/sgcc/modulos/sistema/VistasWebController.java; operación: consulta/lectura.
     * CONECTA: fetch/api de JS -> método siguiente -> Service -> Repository/SQL.
     * Si cambia la URL, buscar el literal en src/main/resources/static (incluidas subcarpetas) y buscar archivos .js;
     * si cambia la respuesta JSON, actualizar renderizadores y validaciones.
     */
    // GUÍA: Auxiliar de verificar correo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @GetMapping("/verificar-correo.html").
    @GetMapping("/verificar-correo.html")
    public String verificarCorreo() { return "forward:/vistas/verificacion-correo/index.html"; }
}
