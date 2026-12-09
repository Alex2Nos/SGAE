/*
 * GUÍA SGCC UI13.39 | Control de habilitación del módulo de inventario. No eliminarlo por estar deshabilitado; su configuración es independiente del diseño HTML.
 * Ubicación: src/main/java/sgcc/comun/seguridad/InventarioModulo.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: InventarioModulo, esRutaOperativa, directa.
 * Segmentos API: /api/jefe/datos, /api/jefe/inventario, /api/maestro/inventario, /api/articulos, /api/jefe/datos/inventario.
 */
package sgcc.comun.seguridad;

/** UI13.21 | Rutas operativas de Inventario. Mantener esta lista si se agregan endpoints.
 * No incluye diagnóstico, respaldos ni migraciones de estructura administrativa. */
public final class InventarioModulo {
    private InventarioModulo() {}
    // GUÍA: Comprobación de es ruta operativa. Revisar qué condición permite o impide continuar antes de modificarla.
    // Segmentos o rutas API: /api/jefe/datos.
    // Entradas: String ruta, String patron, Object clave.
    public static boolean esRutaOperativa(String ruta, String patron, Object clave) {
        return directa(ruta) || directa(patron)
            || (patron.startsWith("/api/jefe/datos/") && ("inventario".equals(clave) || "movimientos".equals(clave)));
    }
    // GUÍA: Auxiliar de directa: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Segmentos o rutas API: /api/jefe/inventario, /api/maestro/inventario, /api/articulos, /api/jefe/datos/inventario, /api/jefe/datos/movimientos, /api/maestro/grupos. Busca elementos: /api/maestro/grupos/[^/]+/inventario/?.
    // Entradas: String ruta.
    private static boolean directa(String ruta) {
        if (ruta == null) return false;
        return java.util.List.of("/api/jefe/inventario", "/api/maestro/inventario", "/api/articulos",
                "/api/jefe/datos/inventario", "/api/jefe/datos/movimientos").stream()
                .anyMatch(p -> ruta.equals(p) || ruta.startsWith(p+"/"))
            || ruta.matches("/api/maestro/grupos/[^/]+/inventario/?");
    }
}
