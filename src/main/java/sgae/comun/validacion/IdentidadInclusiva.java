// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/validacion/IdentidadInclusiva.java.md
package sgae.comun.validacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Arrays;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Locale;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.regex.Pattern;

// [BÁSICO] Clase IdentidadInclusiva: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class IdentidadInclusiva {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private IdentidadInclusiva() {}
    // [BÁSICO] Prepara un valor llamado PAISES; se reutiliza en las instrucciones siguientes.
    private static final Set<String> PAISES = Set.copyOf(Arrays.asList(Locale.getISOCountries()));
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern IDIOMA = Pattern.compile("^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})*$");

    // [BÁSICO] Función/método paisValido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado paisValido; se reutiliza en las instrucciones siguientes.
    public static boolean paisValido(String codigo) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return codigo == null || codigo.isBlank() ||
            PAISES.contains(codigo.trim().toUpperCase(Locale.ROOT));
    }
    // [BÁSICO] Función/método normalizarTelefono: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado normalizarTelefono; se reutiliza en las instrucciones siguientes.
    public static String normalizarTelefono(String numero) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (numero == null || numero.isBlank()) return numero;
        // [BÁSICO] Prepara un valor llamado valor; se reutiliza en las instrucciones siguientes.
        String valor = numero.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (valor.matches("[0-9]{10}")) return "+52" + valor;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return valor;
    }

    // [BÁSICO] Función/método telefonoValido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado telefonoValido; se reutiliza en las instrucciones siguientes.
    public static boolean telefonoValido(String numero) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return numero == null || numero.isBlank() || numero.trim().matches("\\+[1-9][0-9]{6,14}");
    }
    // [BÁSICO] Función/método idiomaValido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado idiomaValido; se reutiliza en las instrucciones siguientes.
    public static boolean idiomaValido(String codigo) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return codigo == null || codigo.isBlank() ||
            (codigo.trim().length() <= 15 && IDIOMA.matcher(codigo.trim()).matches());
    }
}
