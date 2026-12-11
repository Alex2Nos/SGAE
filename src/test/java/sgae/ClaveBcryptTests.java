// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/ClaveBcryptTests.java.md
package sgae;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.ClaveBcrypt;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;
// [BÁSICO] Clase ClaveBcryptTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class ClaveBcryptTests {
 // [BÁSICO] Función/método limiteEnBytesNoEnCaracteres: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 @Test void limiteEnBytesNoEnCaracteres(){
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertTrue(ClaveBcrypt.longitudAdmitida("a".repeat(72)));
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertFalse(ClaveBcrypt.longitudAdmitida("a".repeat(73)));
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertTrue(ClaveBcrypt.longitudAdmitida("é".repeat(36)));
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertFalse(ClaveBcrypt.longitudAdmitida("é".repeat(37)));
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertFalse(ClaveBcrypt.longitudAdmitida(null));
 }
}
