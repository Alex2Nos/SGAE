/*
 * GUÍA SGCC UI13.39 | Utilidad Java de verificación: test horario ui3. Se ejecuta aparte del servidor; consultar tools/README.md.
 * Ubicación: tools/qa/TestHorarioUI3.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: check, throwsError, main.
 */
import sgcc.modulos.jefatura.HorarioSemanal; import java.util.*;
class TestHorarioUI3 {
 static int n=0;static void check(boolean value){if(!value)throw new AssertionError();n++;}
 static void throwsError(Runnable action,String contains){try{action.run();throw new AssertionError("faltó excepción");}catch(IllegalArgumentException e){check(e.getMessage().contains(contains));}}
 public static void main(String[]args){
  check(HorarioSemanal.bloques("Lunes y Miércoles 7:00–9:00").size()==2);
  check(HorarioSemanal.bloques("Lun 13:00-16:00; Mié 13:00-16:00").size()==2);
  throwsError(()->HorarioSemanal.bloques("Lun-Mie 13:00- 16:00"),"Confirma los días");
  throwsError(()->HorarioSemanal.validar("Lun 16:00-13:00"),"posterior");
  throwsError(()->HorarioSemanal.validarHorasPorDia("Lun 13:00-16:00",2),"supera");
  var otros=List.<Map<String,Object>>of(Map.of("horario_texto","Lun-Mie 13:00- 16:00","id_lugar",1,"id_empleado",2,"nombre_grupo","B1","nombre_actividad","Básquetbol","id_grupo",8));
  HorarioSemanal.validarChoques("Jue 13:00-16:00",1,2,otros);check(true);
  HorarioSemanal.validarChoques("Mar 16:00-17:00",1,2,otros);check(true);
  throwsError(()->HorarioSemanal.validarChoques("Mar 14:00-15:00",1,2,otros),"Confirma los días");
  throwsError(()->HorarioSemanal.bloques("Lun 13:00-16:00; Lun 17:00-18:00"),"repetido");
  throwsError(()->HorarioSemanal.validar("Lun 06:00-08:00"),"07:00");
  System.out.println("Pruebas Java HorarioSemanal: "+n+" aprobadas");
 }
}
