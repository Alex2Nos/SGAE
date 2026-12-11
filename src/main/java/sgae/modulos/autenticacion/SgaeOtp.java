// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/SgaeOtp.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.nio.charset.StandardCharsets;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.MessageDigest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.SecureRandom;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Base64;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Locale;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import javax.crypto.Mac;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import javax.crypto.spec.SecretKeySpec;

// [BÁSICO] Clase SgaeOtp: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class SgaeOtp {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final SecureRandom RANDOM=new SecureRandom();
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private SgaeOtp(){}
    // [BÁSICO] Función/método codigo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado codigo; se reutiliza en las instrucciones siguientes.
    public static String codigo(){return String.format(Locale.ROOT,"%06d",RANDOM.nextInt(1_000_000));}
    // [BÁSICO] Función/método token: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado token; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o s…
    public static String token(){byte[] x=new byte[32];RANDOM.nextBytes(x);return Base64.getUrlEncoder().withoutPadding().encodeToString(x);}
    // [BÁSICO] Función/método hash: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado hash; se reutiliza en las instrucciones siguientes.
    public static byte[] hash(String secreto,String proposito,String identificador,String codigo){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(secreto==null||secreto.length()<32)throw new IllegalStateException("Configura SGCC_OTP_SECRET (mínimo 32 caracteres).");
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Mac mac=Mac.getInstance("HmacSHA256");mac.init(new SecretKeySpec(secreto.getBytes(StandardCharsets.UTF_8),"HmacSHA256"));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return mac.doFinal((proposito+":"+identificador+":"+codigo).getBytes(StandardCharsets.UTF_8));
        }catch(Exception ex){throw new IllegalStateException("Error interno al comprobar verificación.",ex);}
    }
    // [BÁSICO] Función/método mismo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado mismo; se reutiliza en las instrucciones siguientes.
    public static boolean mismo(byte[] a,byte[] b){return a!=null&&b!=null&&MessageDigest.isEqual(a,b);}
}
