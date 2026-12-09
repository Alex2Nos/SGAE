/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar TestHorarioUI5 del área ui5-java-simulacion. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: tests/ui5-java-simulacion/TestHorarioUI5.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ok, no, main.
 */
import sgcc.modulos.jefatura.HorarioSemanal;
public class TestHorarioUI5 {
 static void ok(String h,boolean s){HorarioSemanal.validar(h,s);}
 static void no(String h,boolean s){try{ok(h,s);}catch(IllegalArgumentException e){return;}throw new AssertionError(h);}
 public static void main(String[] args){
  ok("Lun 21:30-23:00",true);no("Lun 21:30-23:00",false);
  ok("Sáb 07:30-09:30",false);ok("Mar 17:00-19:30; Jue 21:00-22:30",true);
  no("Lun 22:30-23:01",true);no("Lun 15:00-14:00",true);no("Lun 07:00-15:01",true);
  if(HorarioSemanal.bloquesReserva("Lun-Mie 13:00- 16:00").size()!=3)throw new AssertionError();
  System.out.println("8 comprobaciones Java de horario correctas");
 }
}
