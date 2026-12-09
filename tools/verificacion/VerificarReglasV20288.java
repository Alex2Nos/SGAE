/*
 * GUÍA SGCC UI13.39 | Utilidad Java de verificación: verificar reglas v20288. Se ejecuta aparte del servidor; consultar tools/README.md.
 * Ubicación: tools/verificacion/VerificarReglasV20288.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: verificar, main.
 */
// Pruebas aisladas sin Spring ni SQL Server. No sustituyen mvnw.cmd clean test.
import sgcc.comun.validacion.ClaveBcrypt;
import sgcc.comun.validacion.IdentidadInclusiva;
import sgcc.modulos.matriculas.PlazoValidacionInstitucional;
import sgcc.modulos.jefatura.PaginacionConsulta;
import sgcc.modulos.autenticacion.SgccOtp;
import java.time.LocalDate;
public class VerificarReglasV20288 {
 static int n=0;
 static void verificar(boolean ok){if(!ok)throw new AssertionError("Caso "+(n+1));n++;}
 public static void main(String[] args){
 verificar(ClaveBcrypt.longitudAdmitida("a".repeat(72)));
 verificar(!ClaveBcrypt.longitudAdmitida("a".repeat(73)));
 verificar(ClaveBcrypt.longitudAdmitida("é".repeat(36)));
 verificar(!ClaveBcrypt.longitudAdmitida("é".repeat(37)));
 verificar(!ClaveBcrypt.longitudAdmitida(null));
 verificar(IdentidadInclusiva.telefonoValido(IdentidadInclusiva.normalizarTelefono("9831234567")));
 verificar(IdentidadInclusiva.telefonoValido("+5016123456"));
 verificar(!IdentidadInclusiva.telefonoValido("+0123456789"));
 verificar(IdentidadInclusiva.paisValido("BZ"));
 verificar(!IdentidadInclusiva.paisValido("XX"));
 var cierre=LocalDate.of(2026,11,30);
 verificar(!PlazoValidacionInstitucional.puedeAplicar(cierre.plusDays(6),cierre));
 verificar(PlazoValidacionInstitucional.puedeAplicar(cierre.plusDays(7),cierre));
 verificar(PaginacionConsulta.patronLike("a%_").equals("%a~%~_%"));
 var k="a".repeat(32);var h=SgccOtp.hash(k,"correo","test","123456");
 verificar(SgccOtp.mismo(h,SgccOtp.hash(k,"correo","test","123456")));
 verificar(!SgccOtp.mismo(h,SgccOtp.hash(k,"sms","test","123456")));
 verificar(SgccOtp.codigo().matches("[0-9]{6}"));
 System.out.println(n+" comprobaciones Java aisladas superadas");
 }
}
