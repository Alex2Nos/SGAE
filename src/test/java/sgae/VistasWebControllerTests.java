// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/VistasWebControllerTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.test.web.servlet.MockMvc;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.sistema.VistasWebController;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.forwardedUrl;

// [BÁSICO] Clase VistasWebControllerTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class VistasWebControllerTests {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final MockMvc mvc = MockMvcBuilders.standaloneSetup(new VistasWebController()).build();

    // [BÁSICO] Función/método acceso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void acceso() throws Exception { mvc.perform(get("/")).andExpect(forwardedUrl("/vistas/acceso/index.html")); }
    // [BÁSICO] Función/método jefatura: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void jefatura() throws Exception { mvc.perform(get("/jefe.html")).andExpect(forwardedUrl("/vistas/jefatura/index.html")); }
    // [BÁSICO] Función/método administracion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void administracion() throws Exception { mvc.perform(get("/admin.html")).andExpect(forwardedUrl("/vistas/administracion/index.html")); }
    // [BÁSICO] Función/método docente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void docente() throws Exception { mvc.perform(get("/maestro.html")).andExpect(forwardedUrl("/vistas/docente/index.html")); }
    // [BÁSICO] Función/método secretaria: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void secretaria() throws Exception { mvc.perform(get("/secretaria.html")).andExpect(forwardedUrl("/vistas/secretaria/index.html")); }
    // [BÁSICO] Función/método alumno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void alumno() throws Exception { mvc.perform(get("/alumno.html")).andExpect(forwardedUrl("/vistas/alumno/index.html")); }
    // [BÁSICO] Función/método recuperar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void recuperar() throws Exception { mvc.perform(get("/recuperar.html")).andExpect(forwardedUrl("/vistas/recuperacion/index.html")); }
    // [BÁSICO] Función/método verificar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void verificar() throws Exception { mvc.perform(get("/verificar-correo.html")).andExpect(forwardedUrl("/vistas/verificacion-correo/index.html")); }
}
