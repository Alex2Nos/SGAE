// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/PlazoValidacionInstitucionalTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.matriculas.PlazoValidacionInstitucional;

// [BÁSICO] Clase PlazoValidacionInstitucionalTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class PlazoValidacionInstitucionalTests {
  // [BÁSICO] Función/método exigeSieteDiasDesdeFinDelPeriodo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  @Test void exigeSieteDiasDesdeFinDelPeriodo(){
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    LocalDate fin=LocalDate.of(2026,11,30);
    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
    assertEquals(LocalDate.of(2026,12,7),PlazoValidacionInstitucional.primeraFecha(fin));
    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
    assertFalse(PlazoValidacionInstitucional.puedeAplicar(LocalDate.of(2026,12,1),fin));
    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
    assertFalse(PlazoValidacionInstitucional.puedeAplicar(LocalDate.of(2026,12,6),fin));
    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
    assertTrue(PlazoValidacionInstitucional.puedeAplicar(LocalDate.of(2026,12,7),fin));
  }
  // [BÁSICO] Función/método elCruceDeAnioEsCorrecto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
  @Test void elCruceDeAnioEsCorrecto(){
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    LocalDate fin=LocalDate.of(2026,12,30);
    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
    assertEquals(LocalDate.of(2027,1,6),PlazoValidacionInstitucional.primeraFecha(fin));
  }
}
