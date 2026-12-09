/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de vistas web controller tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/VistasWebControllerTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: acceso, jefatura, administracion, docente, secretaria, alumno, recuperar, verificar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/VistasWebControllerTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/*
 * GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
 * ARCHIVO: src/test/java/sgcc/VistasWebControllerTests.java
 * ÁREA: Componente común o pruebas.
 * TIPO: PRUEBA AUTOMÁTICA: confirma que partes del proyecto siguen funcionando.
 * EN PALABRAS SENCILLAS: la página muestra datos con HTML/JS; Java responde
 * las consultas y comprueba las reglas; Repository es quien habla con SQL Server.
 * SI TE PIDEN CAMBIAR UN TÍTULO/BOTÓN: NO empieces aquí salvo que la etiqueta
 * se defina expresamente en este código. Busca primero el texto con Ctrl+Shift+F.
 * SI TE PIDEN CAMBIAR CÓMO SE GUARDA/VALIDA: revisar Controller + Service +
 * Repository y la tabla SQL relacionada, con un respaldo antes de probar.
 * NO cambiar nombres de clases, métodos, endpoints /api/, nombres de tabla o
 * campos SQL para una simple edición visual; rompería otras pantallas.
 */
package sgcc;

import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import sgcc.modulos.sistema.VistasWebController;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.forwardedUrl;

/** SGCC V20.16 | Mantiene las URLs anteriores sin SQL Server ni servidor de correo. */
class VistasWebControllerTests {
    private final MockMvc mvc = MockMvcBuilders.standaloneSetup(new VistasWebController()).build();

    @Test void acceso() throws Exception { mvc.perform(get("/")).andExpect(forwardedUrl("/vistas/acceso/index.html")); }
    @Test void jefatura() throws Exception { mvc.perform(get("/jefe.html")).andExpect(forwardedUrl("/vistas/jefatura/index.html")); }
    @Test void administracion() throws Exception { mvc.perform(get("/admin.html")).andExpect(forwardedUrl("/vistas/administracion/index.html")); }
    @Test void docente() throws Exception { mvc.perform(get("/maestro.html")).andExpect(forwardedUrl("/vistas/docente/index.html")); }
    @Test void secretaria() throws Exception { mvc.perform(get("/secretaria.html")).andExpect(forwardedUrl("/vistas/secretaria/index.html")); }
    @Test void alumno() throws Exception { mvc.perform(get("/alumno.html")).andExpect(forwardedUrl("/vistas/alumno/index.html")); }
    @Test void recuperar() throws Exception { mvc.perform(get("/recuperar.html")).andExpect(forwardedUrl("/vistas/recuperacion/index.html")); }
    @Test void verificar() throws Exception { mvc.perform(get("/verificar-correo.html")).andExpect(forwardedUrl("/vistas/verificacion-correo/index.html")); }
}
