// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/SedeGeograficaTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.jefatura.SedeGeografica;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;

// [BÁSICO] Clase SedeGeograficaTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class SedeGeograficaTests {
    // [BÁSICO] Función/método estadoYClaveOficial: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void estadoYClaveOficial() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("23", SedeGeografica.codigoEstado("Quintana Roo"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(SedeGeografica.estadoValido("Quintana Roo"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(SedeGeografica.estadoValido("Quintana Roo inventado"));
    }
    // [BÁSICO] Función/método lugaresNoAdmitenCodigoHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void lugaresNoAdmitenCodigoHTML() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(SedeGeografica.nombreValido("Auditorio principal", 100));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(SedeGeografica.nombreValido("<script>", 100));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(SedeGeografica.nombreValido("", 100));
    }
    // [BÁSICO] Función/método enlacesSoloMapasHttpsConocidos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void enlacesSoloMapasHttpsConocidos() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(SedeGeografica.enlaceMapaValido("https://maps.google.com/maps?q=Chetumal"));
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        assertFalse(SedeGeografica.enlaceMapaValido("javascript:alert(1)"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(SedeGeografica.enlaceMapaValido("https://maps.google.com.ejemplo.com/maps"));
    }
}
