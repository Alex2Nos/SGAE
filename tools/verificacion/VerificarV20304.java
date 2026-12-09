/*
 * GUÍA SGCC UI13.39 | Utilidad Java de verificación: verificar v20304. Se ejecuta aparte del servidor; consultar tools/README.md.
 * Ubicación: tools/verificacion/VerificarV20304.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ok, falla, fila, grupo, main.
 */
import java.util.*;
import sgcc.modulos.maestros.RubricaEntrada;
import sgcc.modulos.jefatura.HorarioSemanal;
/** Regresiones C01, C02, C10, C11. Sin Spring ni SQL Server. */
public class VerificarV20304 {
 static int n;
 static void ok(boolean b,String m){if(!b)throw new AssertionError(m);n++;}
 static void falla(Runnable r,String m){try{r.run();throw new AssertionError("Debió rechazar: "+m);}catch(IllegalArgumentException e){n++;}}
 static Map<String,Object> fila(Object id,Object peso,Object tipo,Object descripcion){Map<String,Object> m=new HashMap<>();m.put("id",id);m.put("ponderacion",peso);m.put("nombre_criterio","Tareas");m.put("tipo_criterio",tipo);m.put("descripcion",descripcion);return m;}
 static Map<String,Object> grupo(String h){return Map.of("id_grupo",1,"nombre_grupo","A1","nombre_actividad","Fútbol","horario_texto",h,"id_lugar",8,"id_empleado",5);}
 public static void main(String[] args){
  ok(RubricaEntrada.validar(List.of(fila(1,60,"actividades",null),fila(null,40,"asistencia","a"))).size()==2,"100% válido");
  falla(()->RubricaEntrada.validar(List.of(fila(1,60,"actividades",null),fila(1,40,"actividades",null))),"ID repetido 60/40");
  falla(()->RubricaEntrada.validar(Arrays.asList((Object)null)),"criterio nulo");
  falla(()->RubricaEntrada.validar(List.of("no objeto")),"criterio no objeto");
  falla(()->RubricaEntrada.validar(List.of(fila(1,100,"actividades",123))),"descripción numérica");
  falla(()->RubricaEntrada.validar(List.of(fila(1,100,"actividades","x".repeat(401)))),"descripción larga");
  falla(()->RubricaEntrada.validar(List.of(fila(1.5,100,"actividades",null))),"ID decimal");
  falla(()->RubricaEntrada.validar(List.of(fila(0,100,"actividades",null))),"ID cero");
  falla(()->RubricaEntrada.validar(List.of(fila(1,99,"actividades",null))),"suma 99");
  falla(()->RubricaEntrada.validar(List.of(fila(1,100.0,"actividades",null))),"peso no entero JSON");
  falla(()->RubricaEntrada.validar(List.of(fila(1,60,"asistencia",null),fila(2,40,"asistencia",null))),"dos asistencias");
  falla(()->RubricaEntrada.validar(List.of(fila(1,100,null,null))),"tipo nulo");
  ok(RubricaEntrada.validar(List.of(fila(null,100,"actividades",null))).getFirst().id()==null,"criterio nuevo");
  falla(()->HorarioSemanal.validarChoques("Lun 08:00-09:00",8,5,List.of(grupo("Lunes 07:00-09:00"))),"conflicto legado original");
  falla(()->HorarioSemanal.validarChoques("Mié 08:00-09:00",8,5,List.of(grupo("Miércoles 7:30 – 9:00"))),"día acentuado y guion");
  falla(()->HorarioSemanal.validarChoques("Lun 08:00-09:00",8,5,List.of(grupo("Turno de mañana"))),"horario ambiguo requiere revisión");
  HorarioSemanal.validarChoques("Lun 09:00-10:00",8,5,List.of(grupo("Lunes 07:00-09:00")));n++;
  HorarioSemanal.validarChoques("Mar 08:00-09:00",8,5,List.of(grupo("Lunes 07:00-09:00")));n++;
  falla(()->HorarioSemanal.validarHorasPorDia("Lun 08:00-10:00",1),"exceso de horas");
  falla(()->HorarioSemanal.validarHorasPorDia("Lunes 08:00-09:00; Lun 10:00-11:00",1),"suma diaria");
  HorarioSemanal.validarHorasPorDia("Lun 08:00-09:00; Mar 08:00-09:00",1);n++;
  falla(()->HorarioSemanal.validar("Lunes 07:00-09:00"),"nuevas capturas canónicas");
  falla(()->HorarioSemanal.bloques("Lun 09:00-08:00"),"intervalo invertido");
  System.out.println("V20.30.4 CHECKS="+n+" OK");
 }
}
