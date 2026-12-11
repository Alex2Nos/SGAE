// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/PaginacionConsultaTests.java.md
package sgae;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.jefatura.PaginacionConsulta;

// [BÁSICO] Clase PaginacionConsultaTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class PaginacionConsultaTests {
    // [BÁSICO] Función/método paginaYLargoLimitados: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void paginaYLargoLimitados() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals(1,PaginacionConsulta.pagina(1));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals(100,PaginacionConsulta.limite(100));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class,()->PaginacionConsulta.pagina(0));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class,()->PaginacionConsulta.pagina(100001));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class,()->PaginacionConsulta.limite(0));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class,()->PaginacionConsulta.limite(101));
    }
    // [BÁSICO] Función/método escapedWildcardIsLiteralNotAnUnrestrictedFilter: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void escapedWildcardIsLiteralNotAnUnrestrictedFilter() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("%Tzuc~%~_~[~~%",PaginacionConsulta.patronLike(" Tzuc%_[~ "));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("%Juan%",PaginacionConsulta.patronLike(" Juan "));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class,()->PaginacionConsulta.busqueda("x".repeat(101)));
    }
}
