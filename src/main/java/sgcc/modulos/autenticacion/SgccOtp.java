/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar SgccOtp del área Acceso, padrón y cuentas. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/SgccOtp.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: SgccOtp, codigo, token, hash, mismo.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/SgccOtp.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: SgccOtp, codigo, token, hash, mismo
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.autenticacion;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.Locale;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

/** V20.28.3 | HMAC de códigos de seis dígitos; no guardar el código en SQL. */
public final class SgccOtp {
    private static final SecureRandom RANDOM=new SecureRandom();
    private SgccOtp(){}
    // GUÍA: Auxiliar de codigo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    public static String codigo(){return String.format(Locale.ROOT,"%06d",RANDOM.nextInt(1_000_000));}
    // GUÍA: Auxiliar de token: revisar la transformación de entradas y el resultado utilizado por el módulo.
    public static String token(){byte[] x=new byte[32];RANDOM.nextBytes(x);return Base64.getUrlEncoder().withoutPadding().encodeToString(x);}
    // GUÍA: Comprobación de hash. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: String secreto, String proposito, String identificador, String codigo.
    public static byte[] hash(String secreto,String proposito,String identificador,String codigo){
        if(secreto==null||secreto.length()<32)throw new IllegalStateException("Configura SGCC_OTP_SECRET (mínimo 32 caracteres).");
        try{
            Mac mac=Mac.getInstance("HmacSHA256");mac.init(new SecretKeySpec(secreto.getBytes(StandardCharsets.UTF_8),"HmacSHA256"));
            return mac.doFinal((proposito+":"+identificador+":"+codigo).getBytes(StandardCharsets.UTF_8));
        }catch(Exception ex){throw new IllegalStateException("Error interno al comprobar verificación.",ex);}
    }
    // GUÍA: Auxiliar de mismo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: byte[] a, byte[] b.
    public static boolean mismo(byte[] a,byte[] b){return a!=null&&b!=null&&MessageDigest.isEqual(a,b);}
}
