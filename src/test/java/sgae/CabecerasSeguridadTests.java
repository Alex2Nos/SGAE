// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/CabecerasSeguridadTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mock.web.MockFilterChain;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mock.web.MockHttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mock.web.MockHttpServletResponse;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.seguridad.CabecerasSeguridadFilter;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;

// [BÁSICO] Clase CabecerasSeguridadTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class CabecerasSeguridadTests {
    // [BÁSICO] Función/método apisSinCacheYProtegidas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void apisSinCacheYProtegidas() throws Exception {
        // [BÁSICO] Prepara un valor llamado req; se reutiliza en las instrucciones siguientes.
        var req=new MockHttpServletRequest("GET", "/api/jefe/meta");
        // [BÁSICO] Prepara un valor llamado res; se reutiliza en las instrucciones siguientes.
        var res=new MockHttpServletResponse();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        new CabecerasSeguridadFilter().doFilter(req,res,new MockFilterChain());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("nosniff",res.getHeader("X-Content-Type-Options"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("DENY",res.getHeader("X-Frame-Options"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("same-origin",res.getHeader("Referrer-Policy"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("no-store, private",res.getHeader("Cache-Control"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertNull(res.getHeader("Strict-Transport-Security"));
    }
    // [BÁSICO] Función/método hstsSoloSiEsConexionHttps: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void hstsSoloSiEsConexionHttps() throws Exception {
        // [BÁSICO] Prepara un valor llamado req; se reutiliza en las instrucciones siguientes.
        var req=new MockHttpServletRequest("GET", "/");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        req.setSecure(true);
        // [BÁSICO] Prepara un valor llamado res; se reutiliza en las instrucciones siguientes.
        var res=new MockHttpServletResponse();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        new CabecerasSeguridadFilter().doFilter(req,res,new MockFilterChain());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("max-age=31536000",res.getHeader("Strict-Transport-Security"));
    }
}
