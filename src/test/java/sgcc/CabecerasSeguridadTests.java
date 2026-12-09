/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de cabeceras seguridad tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/CabecerasSeguridadTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: apisSinCacheYProtegidas, hstsSoloSiEsConexionHttps.
 * Segmentos API: /api/jefe/meta.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/CabecerasSeguridadTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockFilterChain;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import sgcc.comun.seguridad.CabecerasSeguridadFilter;
import static org.junit.jupiter.api.Assertions.*;

/** SGCC V20.27: verificar las cabeceras sin SQL Server ni SMTP. */
class CabecerasSeguridadTests {
    @Test void apisSinCacheYProtegidas() throws Exception {
        var req=new MockHttpServletRequest("GET", "/api/jefe/meta");
        var res=new MockHttpServletResponse();
        new CabecerasSeguridadFilter().doFilter(req,res,new MockFilterChain());
        assertEquals("nosniff",res.getHeader("X-Content-Type-Options"));
        assertEquals("DENY",res.getHeader("X-Frame-Options"));
        assertEquals("same-origin",res.getHeader("Referrer-Policy"));
        assertEquals("no-store, private",res.getHeader("Cache-Control"));
        assertNull(res.getHeader("Strict-Transport-Security"));
    }
    @Test void hstsSoloSiEsConexionHttps() throws Exception {
        var req=new MockHttpServletRequest("GET", "/");
        req.setSecure(true);
        var res=new MockHttpServletResponse();
        new CabecerasSeguridadFilter().doFilter(req,res,new MockFilterChain());
        assertEquals("max-age=31536000",res.getHeader("Strict-Transport-Security"));
    }
}
