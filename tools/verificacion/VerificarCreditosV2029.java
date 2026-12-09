/*
 * GUÍA SGCC UI13.39 | Utilidad Java de verificación: verificar creditos v2029. Se ejecuta aparte del servidor; consultar tools/README.md.
 * Ubicación: tools/verificacion/VerificarCreditosV2029.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: a, eq, main.
 */
import java.util.List;
import sgcc.modulos.creditos.ReglasCredito;
import sgcc.modulos.creditos.ReglasCredito.Aprobacion;
/** Pruebas aisladas del cálculo: no requieren Spring ni SQL Server. */
public class VerificarCreditosV2029 {
 static int n=0;
 static Aprobacion a(int i,int p,int d){return new Aprobacion(i,p,d);}
 static void eq(int actual,int esperado,String caso){if(actual!=esperado)throw new AssertionError(caso+": "+actual);n++;}
 public static void main(String[] args){
  var x=a(1,1,10);var y=a(2,4,10);var z=a(3,7,20);var w=a(4,10,20);
  eq(ReglasCredito.parejas(List.of(),true),0,"sin aprobaciones");
  eq(ReglasCredito.parejas(List.of(x),true),0,"una aprobación");
  eq(ReglasCredito.parejas(List.of(x,y),true),1,"continuidad interrumpida");
  eq(ReglasCredito.parejas(List.of(x,y,z),true),1,"tercera aprobación");
  eq(ReglasCredito.parejas(List.of(x,y,z,w),true),2,"dos créditos independientes");
  eq(ReglasCredito.parejas(List.of(x,y,z,w,a(5,12,10),a(6,13,10)),true),2,"máximo dos créditos");
  eq(ReglasCredito.parejas(List.of(x,z),true),0,"disciplinas diferentes no autorizadas");
  eq(ReglasCredito.parejas(List.of(x,z),false),1,"disciplinas diferentes autorizadas");
  eq(ReglasCredito.parejas(List.of(x,a(8,1,10)),true),0,"mismo semestre");
  eq(ReglasCredito.parejas(List.of(x,x),true),0,"evidencia repetida");
  eq(ReglasCredito.parejas(List.of(z,w),true),1,"segundo crédito con evidencias aún libres");
  eq(ReglasCredito.parejas(List.of(x,y,a(9,4,10),w),false),1,"semestre consumido una sola vez");
  System.out.println("CREDITOS_CHECKS="+n+" OK");
 }
}
