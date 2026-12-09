/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de nombres grupo tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/NombresGrupoTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: asignaLosDoceNombresSinRepetir, aceptaSoloElCatalogoYRespetaOcupados.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/NombresGrupoTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc;
import org.junit.jupiter.api.Test;
import java.util.*;
import sgcc.modulos.actividades.NombresGrupo;
import static org.junit.jupiter.api.Assertions.*;
/** V20.28.9: comprueba la secuencia, límites y duplicados sin depender del frontend. */
class NombresGrupoTests {
 @Test void asignaLosDoceNombresSinRepetir(){
  List<String> usados=new ArrayList<>();
  for(String esperado:List.of("A1","B1","C1","D1","E1","F1","A2","B2","C2","D2","E2","F2")){
   String nombre=NombresGrupo.elegir("AUTO",usados);assertEquals(esperado,nombre);usados.add(nombre);
  }
  assertThrows(IllegalArgumentException.class,()->NombresGrupo.elegir("AUTO",usados));
 }
 @Test void aceptaSoloElCatalogoYRespetaOcupados(){
  assertEquals("B1",NombresGrupo.elegir(null,List.of(" a1 ","G1")));
  assertEquals("F2",NombresGrupo.elegir("f2",List.of()));
  assertThrows(IllegalArgumentException.class,()->NombresGrupo.elegir("A3",List.of()));
  assertThrows(IllegalArgumentException.class,()->NombresGrupo.elegir("G1",List.of()));
  assertThrows(IllegalArgumentException.class,()->NombresGrupo.elegir("a1",List.of("A1")));
 }
}
