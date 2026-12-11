// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/LimpiezaPruebas.java.md
package sgae.modulos.jefatura;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.text.Normalizer;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Locale;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;

// [BÁSICO] Clase LimpiezaPruebas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class LimpiezaPruebas {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private LimpiezaPruebas() {}
    // [BÁSICO] Función/método normal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado normal; se reutiliza en las instrucciones siguientes.
    private static String normal(Object v) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return Normalizer.normalize(String.valueOf(v),Normalizer.Form.NFD)
            .replaceAll("\\p{M}+", "").trim().toLowerCase(Locale.ROOT);
    }
    // [BÁSICO] Prepara un valor llamado GRUPOS; se reutiliza en las instrucciones siguientes.
    private static final Set<String> GRUPOS=Set.of(
        "basquetbol|b1", "basquetbol|basquetbol a", "futbol soccer|futbol soccer a",
        "futbol soccer|g1", "ajedrez|ajedrez a", "danza folclorica|danza folclorica a");
    // [BÁSICO] Función/método permitido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado permitido; se reutiliza en las instrucciones siguientes.
    public static boolean permitido(Map<String,Object> grupo) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "2026-2".equals(grupo.get("periodo")) && GRUPOS.contains(
            normal(grupo.get("actividad"))+"|"+normal(grupo.get("nombre_grupo")));
    }
}
