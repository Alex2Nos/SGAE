/*
 * GUÍA SGCC UI13.39 | Utilidad Java de verificación: verificar v20291. Se ejecuta aparte del servidor; consultar tools/README.md.
 * Ubicación: tools/verificacion/VerificarV20291.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ok, main.
 */
import java.util.*;
import java.math.BigDecimal;
import sgcc.modulos.creditos.ReglasCredito;
import sgcc.modulos.creditos.ReglasCredito.Aprobacion;
import sgcc.comun.validacion.NumeroEntero;
/** V20.29.1: pruebas aisladas reproducibles; no simulan conexión real. */
public class VerificarV20291 {
 static int n;
 static void ok(boolean x,String caso){if(!x)throw new AssertionError(caso);n++;}
 public static void main(String[] args){
  for(String estado:List.of("Generada","Enviada","Entregada","Autorizada","Emitida"))ok(ReglasCredito.constanciaConciliable(estado,new BigDecimal("1.00")),estado);
  for(String estado:List.of("Cancelada","En revisión","Pendiente","null",""))ok(!ReglasCredito.constanciaConciliable(estado,1),estado);
  for(Object cantidad:List.of(0,2,-1,1.5,"1",Double.NaN))ok(!ReglasCredito.constanciaConciliable("Generada",cantidad),"cantidad "+cantidad);
  ok(!ReglasCredito.constanciaConciliable(null,1),"estado nulo");ok(!ReglasCredito.constanciaConciliable("Generada",null),"cantidad nula");
  for(Object id:List.of(1.1,1.0,0,-1,2147483648L,"1",Double.NaN))ok(NumeroEntero.entre(id,1,Integer.MAX_VALUE)==null,"ID inválido "+id);
  ok(NumeroEntero.entre(1,1,Integer.MAX_VALUE)==1,"ID válido");
  // V20.30.2: no conciliar actividades posteriores al folio ni fechas faltantes.
  ok(ReglasCredito.cronologiaHistoricaValida("2025-06-01","2025-06-02","2025-12-01"),"histórico válido");
  ok(ReglasCredito.cronologiaHistoricaValida("2025-06-01","2025-06-01","2025-06-01"),"mismo día");
  ok(!ReglasCredito.cronologiaHistoricaValida("2026-06-01","2026-06-02","2025-12-01"),"periodo posterior");
  ok(!ReglasCredito.cronologiaHistoricaValida("2025-06-01","2026-06-01","2025-12-01"),"aprobación posterior");
  ok(!ReglasCredito.cronologiaHistoricaValida("2025-06-01","","2025-12-01"),"sin fecha");
  ok(!ReglasCredito.cronologiaHistoricaValida("2025-06-01","2025-05-01","2025-12-01"),"aprobación anterior al fin");
  // Todos los escenarios con hasta seis periodos distintos y tres disciplinas.
  for(int len=0;len<=6;len++){
   int total=(int)Math.pow(3,len);
   for(int caso=0;caso<total;caso++){
    List<Aprobacion> a=new ArrayList<>();int num=caso;int[] porActividad=new int[3];
    for(int i=0;i<len;i++){int d=num%3;num/=3;porActividad[d]++;a.add(new Aprobacion(i+1,1+i*3,d+1));}
    int esperadas=Math.min(2,Arrays.stream(porActividad).map(v->v/2).sum());
    ok(ReglasCredito.parejas(a,true)==esperadas,"misma actividad "+caso+"/"+len);
    ok(ReglasCredito.parejas(a,false)==Math.min(2,len/2),"disciplinas diferentes "+caso+"/"+len);
   }
  }
  System.out.println("V20.29.1 CHECKS="+n+" OK");
 }
}
