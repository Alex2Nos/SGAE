/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar PruebaProgramacion del área Gestión de Jefatura. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: tests/ui5-java-simulacion/sgcc/modulos/jefatura/PruebaProgramacion.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: grupo, queryForObject, queryForList, update, req, rechaza, verifica, main.
 */
package sgcc.modulos.jefatura;
import java.time.*;import java.util.*;import sgcc.comun.persistencia.SqlRepository;import jakarta.servlet.http.HttpSession;
public class PruebaProgramacion {
 static final LocalDate DIA=ProgramacionService.hoy().plusDays(1);
 static final HttpSession JEFE=k->k.equals("role")?"departamento":1;
 static class DB extends SqlRepository {
  boolean choque,asistencia,finales,selectivo; int escrituras; List<String> tipos=new ArrayList<>();
  Map<String,Object> grupo(int id){var g=new HashMap<String,Object>();g.put("id_grupo",id);g.put("id_empleado",2);g.put("id_lugar",3);g.put("horario_texto",ProgramacionService.nombreDia(DIA)+(id==1?" 10:00-12:00":" 15:00-17:00"));g.put("tipo_grupo",selectivo?"Selectivo":"Extraescolar");g.put("horas_por_dia",2);g.put("nombre_grupo","A"+id);g.put("nombre_actividad","Ajedrez");g.put("desde",DIA.minusDays(10));g.put("hasta",DIA.plusDays(21));return g;}
  @Override public <T>T queryForObject(String s,Class<T> t,Object... a){int n;if(s.contains("sp_getapplock"))n=0;else if(s.contains("dbo.usuario")||s.contains("dbo.lugar"))n=1;else if(s.contains("dbo.calificacion"))n=finales?1:0;else if(s.contains("dbo.asistencia"))n=asistencia?1:0;else if(s.contains("dbo.sgcc_sesion_vigente"))n=0;else throw new AssertionError(s);return t.cast(n);}
  @Override public List<Map<String,Object>> queryForList(String s,Object... a){if(s.contains("WITH(UPDLOCK,HOLDLOCK)"))return List.of();if(s.contains("dbo.sgcc_sesion_vigente"))return List.of();if(s.contains("g.id_grupo<>?"))return choque?List.of(grupo(2)):List.of();if(s.contains("g.id_grupo=?"))return List.of(grupo(1));throw new AssertionError(s);}
  @Override public int update(String s,Object... a){escrituras++;if(s.contains("INSERT INTO dbo.sgcc_ajuste_sesion"))tipos.add(a[2].toString());return 1;}
 }
 static ProgramacionService.Solicitud req(String m,String i,String f,String dest){return new ProgramacionService.Solicitud(m,DIA.toString(),DIA.plusDays(14).toString(),dest,i,f,3,"Evento");}
 static void rechaza(DB db,ProgramacionService.Solicitud r,HttpSession s){try{new ProgramacionService(db).guardar(1,r,s);}catch(IllegalArgumentException|SecurityException ex){if(db.escrituras!=0)throw new AssertionError("Escrituras antes de validar");return;}throw new AssertionError("Se permitió una operación inválida");}
 static void verifica(boolean b){if(!b)throw new AssertionError();}
 public static void main(String[] args){
  DB db=new DB();var svc=new ProgramacionService(db);verifica(svc.guardar(1,req("SESION","15:00","17:00",null),JEFE).get("sesiones").equals(1)&&db.tipos.equals(List.of("PROGRAMADA"))&&db.escrituras==3);
  db=new DB();new ProgramacionService(db).guardar(1,req("SUSPENDER",null,null,null),JEFE);verifica(db.tipos.equals(List.of("SUSPENDIDA")));
  db=new DB();new ProgramacionService(db).guardar(1,req("SESION","15:00","17:00",DIA.plusDays(1).toString()),JEFE);verifica(db.tipos.equals(List.of("SUSPENDIDA","PROGRAMADA")));
  db=new DB();new ProgramacionService(db).guardar(1,req("RANGO","15:00","17:00",null),JEFE);verifica(db.tipos.size()==3);
  db=new DB();db.choque=true;rechaza(db,req("SESION","15:00","17:00",null),JEFE);
  db=new DB();db.asistencia=true;rechaza(db,req("SUSPENDER",null,null,null),JEFE);
  db=new DB();db.finales=true;rechaza(db,req("SESION","15:00","17:00",null),JEFE);
  rechaza(new DB(),req("SESION","21:30","23:00",null),JEFE);
  db=new DB();db.selectivo=true;new ProgramacionService(db).guardar(1,req("SESION","21:30","23:00",null),JEFE);verifica(db.tipos.size()==1);
  rechaza(new DB(),req("SESION","15:00","17:00",null),k->"alumno");
  System.out.println("10 pruebas de ProgramacionService con repositorio simulado aprobadas");
 }
}
