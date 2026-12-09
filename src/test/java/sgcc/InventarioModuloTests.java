/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de inventario modulo tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/InventarioModuloTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: bloqueaOperacionesInventario, conservaLosDemasModulos.
 * Segmentos API: /api/jefe/inventario/prestamos/3/devolver, /api/maestro/inventario/solicitudes, /api/articulos, /api/maestro/grupos/3/inventario, /api/jefe/datos/inventario/5/definitivo.
 */
package sgcc;

import org.junit.jupiter.api.Test;
import sgcc.comun.seguridad.InventarioModulo;
import static org.junit.jupiter.api.Assertions.*;

/** UI13.21 | Clasificación de las rutas de inventario, incluidas las genéricas. */
class InventarioModuloTests {
    @Test void bloqueaOperacionesInventario() {
        for (String ruta : java.util.List.of("/api/jefe/inventario/prestamos/3/devolver", "/api/maestro/inventario/solicitudes", "/api/articulos", "/api/maestro/grupos/3/inventario", "/api/jefe/datos/inventario/5/definitivo", "/api/jefe/datos/movimientos")) {
            assertTrue(InventarioModulo.esRutaOperativa(ruta, ruta, null), ruta);
        }
        assertTrue(InventarioModulo.esRutaOperativa("/api/jefe/datos/%69nventario/1", "/api/jefe/datos/{key}/{id}", "inventario"));
        assertTrue(InventarioModulo.esRutaOperativa("/api/maestro/grupos/3/%69nventario", "/api/maestro/grupos/{idGrupo}/inventario", null));
    }
    @Test void conservaLosDemasModulos() {
        for (String ruta : java.util.List.of("/api/jefe/datos/grupos", "/api/jefe/datos/actividades", "/api/maestro/grupos/3/asistencias", "/api/jefe/resumen", "/api/admin/actualizaciones/inventario-v20-5", "/api/auth/me")) {
            assertFalse(InventarioModulo.esRutaOperativa(ruta, ruta, null), ruta);
        }
    }
}
