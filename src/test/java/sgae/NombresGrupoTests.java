// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/NombresGrupoTests.java.md
package sgae;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.actividades.NombresGrupo;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;
// [BÁSICO] Clase NombresGrupoTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class NombresGrupoTests {
 // [BÁSICO] Función/método asignaLosDoceNombresSinRepetir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 @Test void asignaLosDoceNombresSinRepetir(){
  // [BÁSICO] Prepara un valor llamado usados; se reutiliza en las instrucciones siguientes.
  List<String> usados=new ArrayList<>();
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(String esperado:List.of("A1","B1","C1","D1","E1","F1","A2","B2","C2","D2","E2","F2")){
   // [BÁSICO] Prepara un valor llamado nombre; se reutiliza en las instrucciones siguientes.
   String nombre=NombresGrupo.elegir("AUTO",usados);assertEquals(esperado,nombre);usados.add(nombre);
  }
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertThrows(IllegalArgumentException.class,()->NombresGrupo.elegir("AUTO",usados));
 }
 // [BÁSICO] Función/método aceptaSoloElCatalogoYRespetaOcupados: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 @Test void aceptaSoloElCatalogoYRespetaOcupados(){
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertEquals("B1",NombresGrupo.elegir(null,List.of(" a1 ","G1")));
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertEquals("F2",NombresGrupo.elegir("f2",List.of()));
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertThrows(IllegalArgumentException.class,()->NombresGrupo.elegir("A3",List.of()));
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertThrows(IllegalArgumentException.class,()->NombresGrupo.elegir("G1",List.of()));
  // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
  assertThrows(IllegalArgumentException.class,()->NombresGrupo.elegir("a1",List.of("A1")));
 }
}
