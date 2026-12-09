/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de paginacion consulta tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/PaginacionConsultaTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: paginaYLargoLimitados, escapedWildcardIsLiteralNotAnUnrestrictedFilter.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/PaginacionConsultaTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import sgcc.modulos.jefatura.PaginacionConsulta;

/** SGCC V20.27: los parámetros de búsqueda no deben producir consultas ilimitadas. */
class PaginacionConsultaTests {
    @Test void paginaYLargoLimitados() {
        assertEquals(1,PaginacionConsulta.pagina(1));
        assertEquals(100,PaginacionConsulta.limite(100));
        assertThrows(IllegalArgumentException.class,()->PaginacionConsulta.pagina(0));
        assertThrows(IllegalArgumentException.class,()->PaginacionConsulta.pagina(100001));
        assertThrows(IllegalArgumentException.class,()->PaginacionConsulta.limite(0));
        assertThrows(IllegalArgumentException.class,()->PaginacionConsulta.limite(101));
    }
    @Test void escapedWildcardIsLiteralNotAnUnrestrictedFilter() {
        assertEquals("%Tzuc~%~_~[~~%",PaginacionConsulta.patronLike(" Tzuc%_[~ "));
        assertEquals("%Juan%",PaginacionConsulta.patronLike(" Juan "));
        assertThrows(IllegalArgumentException.class,()->PaginacionConsulta.busqueda("x".repeat(101)));
    }
}
