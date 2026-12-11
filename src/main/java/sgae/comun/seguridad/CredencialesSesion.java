// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/seguridad/CredencialesSesion.java.md
package sgae.comun.seguridad;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.nio.charset.StandardCharsets;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.MessageDigest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.NoSuchAlgorithmException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;

// [BÁSICO] Clase CredencialesSesion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class CredencialesSesion {
    // [BÁSICO] Prepara un valor llamado ATRIBUTO; se reutiliza en las instrucciones siguientes.
    public static final String ATRIBUTO = "sgaeCredencialHuella";
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private CredencialesSesion() {}
    // [BÁSICO] Función/método huella: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado huella; se reutiliza en las instrucciones siguientes.
    public static String huella(String hashBCrypt) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (hashBCrypt == null || hashBCrypt.isBlank()) return null;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            byte[] digest = MessageDigest.getInstance("SHA-256")
                .digest(hashBCrypt.getBytes(StandardCharsets.UTF_8));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return java.util.HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException ex) {
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalStateException("SHA-256 no disponible", ex);
        }
    }
    // [BÁSICO] Función/método registrar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado registrar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public static void registrar(HttpSession sesion, String hashBCrypt) {
        // [BÁSICO] Prepara un valor llamado h; se reutiliza en las instrucciones siguientes.
        String h = huella(hashBCrypt);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (h == null) throw new IllegalArgumentException("La credencial no está disponible");
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        sesion.setAttribute(ATRIBUTO, h);
    }
    // [BÁSICO] Función/método corresponde: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado corresponde; se reutiliza en las instrucciones siguientes.
    public static boolean corresponde(Object valorSesion, String hashBCrypt) {
        // [BÁSICO] Prepara un valor llamado esperado; se reutiliza en las instrucciones siguientes.
        String esperado = huella(hashBCrypt);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!(valorSesion instanceof String valor) || esperado == null) return false;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return MessageDigest.isEqual(valor.getBytes(StandardCharsets.US_ASCII),
            esperado.getBytes(StandardCharsets.US_ASCII));
    }
}
