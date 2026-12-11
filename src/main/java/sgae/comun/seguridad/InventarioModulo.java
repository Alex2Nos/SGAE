// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/seguridad/InventarioModulo.java.md
package sgae.comun.seguridad;

// [BÁSICO] Clase InventarioModulo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class InventarioModulo {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private InventarioModulo() {}
    // [BÁSICO] Función/método esRutaOperativa: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado esRutaOperativa; se reutiliza en las instrucciones siguientes.
    public static boolean esRutaOperativa(String ruta, String patron, Object clave) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return directa(ruta) || directa(patron)
            || (patron.startsWith("/api/jefe/datos/") && ("inventario".equals(clave) || "movimientos".equals(clave)));
    }
    // [BÁSICO] Función/método directa: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado directa; se reutiliza en las instrucciones siguientes.
    private static boolean directa(String ruta) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (ruta == null) return false;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return java.util.List.of("/api/jefe/inventario", "/api/maestro/inventario", "/api/articulos",
                "/api/jefe/datos/inventario", "/api/jefe/datos/movimientos").stream()
                .anyMatch(p -> ruta.equals(p) || ruta.startsWith(p+"/"))
            || ruta.matches("/api/maestro/grupos/[^/]+/inventario/?");
    }
}
