// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/IdentidadInclusivaTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.IdentidadInclusiva;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;

// [BÁSICO] Clase IdentidadInclusivaTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class IdentidadInclusivaTests {
    // [BÁSICO] Función/método paisesISO: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void paisesISO() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.paisValido("MX"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.paisValido("BZ"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.paisValido(null));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(IdentidadInclusiva.paisValido("MEX"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(IdentidadInclusiva.paisValido("??"));
    }
    // [BÁSICO] Función/método telefonosInternacionales: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void telefonosInternacionales() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.telefonoValido("+50123456789"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.telefonoValido("+5219831234567"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.telefonoValido(null));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(IdentidadInclusiva.telefonoValido("9831234567"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(IdentidadInclusiva.telefonoValido("+52ABC"));
    }
    // [BÁSICO] Función/método normalizarTelefonoMexicanoSinCambiarExtranjeros: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void normalizarTelefonoMexicanoSinCambiarExtranjeros() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("+529831901086", IdentidadInclusiva.normalizarTelefono("9831901086"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("+529831901086", IdentidadInclusiva.normalizarTelefono(" 9831901086 "));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("+50123456789", IdentidadInclusiva.normalizarTelefono("+50123456789"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertNull(IdentidadInclusiva.normalizarTelefono(null));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.telefonoValido(IdentidadInclusiva.normalizarTelefono("9831901086")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(IdentidadInclusiva.telefonoValido(IdentidadInclusiva.normalizarTelefono("123456")));
    }
    // [BÁSICO] Función/método idiomasIETF: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void idiomasIETF() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.idiomaValido("es-MX"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.idiomaValido("en"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.idiomaValido("yua"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(IdentidadInclusiva.idiomaValido(""));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(IdentidadInclusiva.idiomaValido("x y"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(IdentidadInclusiva.idiomaValido("<script>"));
    }
}
