/*
 * GUÍA SGCC UI13.39 | Utilidad Java de verificación: verificar sesiones conjuntas. Se ejecuta aparte del servidor; consultar tools/README.md.
 * Ubicación: tools/verificacion/VerificarSesionesConjuntas.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: g, v, verificar, main.
 */
import java.util.*;
import sgcc.modulos.jefatura.HorarioSemanal;
/** UI13.24: prueba ejecutable con JDK 21, sin Spring ni SQL Server. */
public class VerificarSesionesConjuntas {
 static int pruebas;
 static Map<String,Object> g(String actividad,int lugar,int docente,String horario,boolean permiso,int cupo,int capacidad,String nombreLugar){
  Map<String,Object> m=new HashMap<>();m.put("nombre_actividad",actividad);m.put("nombre_categoria","Deportiva");m.put("id_lugar",lugar);m.put("id_empleado",docente);m.put("horario_texto",horario);m.put("sesion_conjunta",permiso);m.put("cupo_maximo",cupo);m.put("capacidad",capacidad);m.put("nombre_lugar",nombreLugar);m.put("nombre_grupo","B1");return m;
 }
 static final String H="Jue 10:00-12:00", D="Domo ITCH – Cancha";
 static Map<String,Object> v(String act,int lugar,int maestro,String h,boolean permiso,int cupo){return g(act,lugar,maestro,h,permiso,cupo,30,D);}
 @SafeVarargs static void verificar(boolean esperado,String nombre,Map<String,Object> a,Map<String,Object>... otros){boolean valido=true;try{HorarioSemanal.validarChoques((String)a.get("horario_texto"),a.get("id_lugar"),a.get("id_empleado"),a,List.of(otros));}catch(IllegalArgumentException e){valido=false;}if(valido!=esperado)throw new AssertionError(nombre+" esperado="+esperado+" real="+valido);pruebas++;System.out.println("OK "+nombre);}
 public static void main(String[] args){
  var a=v("Vóleibol varonil",10,8,H,true,20);var b=v("Vóleibol femenil",10,8,H,true,20);
  verificar(true,"pareja autorizada",a,b);
  verificar(false,"sin autorización en uno",a,v("Vóleibol femenil",10,8,H,false,20));
  verificar(false,"otro lugar",a,v("Vóleibol femenil",11,8,H,true,20));
  verificar(false,"otro deporte mismo docente",a,v("Básquetbol femenil",10,8,H,true,20));
  verificar(false,"cruce parcial del docente",a,v("Vóleibol femenil",10,8,"Jue 11:00-13:00",true,20));
  verificar(true,"dos canchas con docentes distintos",a,v("Vóleibol femenil",10,9,H,false,20));
  verificar(false,"tercera cancha",a,b,v("Vóleibol femenil",10,9,H,true,20));
  verificar(false,"tercer grupo mismo docente",a,b,v("Vóleibol varonil",10,8,H,true,20));
  verificar(false,"capacidad insuficiente por cancha",a,v("Vóleibol femenil",10,9,H,false,31));
  verificar(true,"ocupaciones consecutivas sin tercera simultánea",a,v("Vóleibol femenil",10,9,"Jue 09:00-11:00",false,20),v("Vóleibol femenil",10,10,"Jue 11:00-13:00",false,20));
  verificar(false,"disciplinas mixtas en Domo sin confirmación física",a,v("Básquetbol femenil",10,9,H,true,20));
  var campo=g("Fútbol Soccer varonil",3,8,H,true,20,50,"Campo");var campo2=g("Fútbol Soccer femenil",3,8,H,true,20,50,"Campo");
  verificar(true,"otro espacio con sesión autorizada y capacidad conjunta",campo,campo2);
  campo.put("capacidad",30);verificar(false,"otro espacio con capacidad insuficiente",campo,campo2);
  verificar(false,"otro espacio con docentes distintos",campo,g("Fútbol Soccer femenil",3,9,H,true,20,50,"Campo"));
  verificar(true,"horarios contiguos",a,v("Vóleibol femenil",10,8,"Jue 12:00-14:00",false,20));
  var cultural=v("Vóleibol femenil",10,8,H,true,20);cultural.put("nombre_categoria","Cultural");verificar(false,"no autorizar por nombre sin categoría deportiva",a,cultural);
  System.out.println("PRUEBAS="+pruebas);
 }
}
