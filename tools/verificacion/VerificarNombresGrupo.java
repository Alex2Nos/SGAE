/*
 * GUÍA SGCC UI13.39 | Utilidad Java de verificación: verificar nombres grupo. Se ejecuta aparte del servidor; consultar tools/README.md.
 * Ubicación: tools/verificacion/VerificarNombresGrupo.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: eq, rechazo, main.
 */
import sgcc.modulos.actividades.NombresGrupo;
import java.util.*;
/** Pruebas sin dependencias de Spring, SQL Server ni red. */
public class VerificarNombresGrupo {
 static int n=0;
 static void eq(String esperado,String real){if(!Objects.equals(esperado,real))throw new AssertionError(esperado+" != "+real);n++;}
 static void rechazo(Runnable r){try{r.run();}catch(IllegalArgumentException ex){n++;return;}throw new AssertionError("Debía rechazar");}
 public static void main(String[] args){
  var usados=new ArrayList<String>();
  for(String esperado:NombresGrupo.OPCIONES){String nombre=NombresGrupo.elegir("AUTO",usados);eq(esperado,nombre);usados.add(nombre);}
  rechazo(()->NombresGrupo.elegir("AUTO",usados));
  rechazo(()->NombresGrupo.elegir("G1",List.of()));
  rechazo(()->NombresGrupo.elegir("A3",List.of()));
  rechazo(()->NombresGrupo.elegir("A1",List.of("a1")));
  eq("B1",NombresGrupo.elegir(null,List.of(" a1 ","G9")));
  eq("F2",NombresGrupo.elegir(" f2 ",List.of("A1")));
  System.out.println(n+" comprobaciones de nombres de grupo superadas");
 }
}
