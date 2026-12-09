/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de identidad inclusiva tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/IdentidadInclusivaTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: paisesISO, telefonosInternacionales, normalizarTelefonoMexicanoSinCambiarExtranjeros, idiomasIETF.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/IdentidadInclusivaTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc;

import org.junit.jupiter.api.Test;
import sgcc.comun.validacion.IdentidadInclusiva;
import static org.junit.jupiter.api.Assertions.*;

/** V20.28 | Test de movilidad: los datos son voluntarios y validados en API. */
class IdentidadInclusivaTests {
    @Test void paisesISO() {
        assertTrue(IdentidadInclusiva.paisValido("MX"));
        assertTrue(IdentidadInclusiva.paisValido("BZ"));
        assertTrue(IdentidadInclusiva.paisValido(null));
        assertFalse(IdentidadInclusiva.paisValido("MEX"));
        assertFalse(IdentidadInclusiva.paisValido("??"));
    }
    @Test void telefonosInternacionales() {
        assertTrue(IdentidadInclusiva.telefonoValido("+50123456789"));
        assertTrue(IdentidadInclusiva.telefonoValido("+5219831234567"));
        assertTrue(IdentidadInclusiva.telefonoValido(null));
        assertFalse(IdentidadInclusiva.telefonoValido("9831234567"));
        assertFalse(IdentidadInclusiva.telefonoValido("+52ABC"));
    }
    /** SGCC V20.28.1 | Prueba de regresión por teléfono mexicano. */
    @Test void normalizarTelefonoMexicanoSinCambiarExtranjeros() {
        assertEquals("+529831901086", IdentidadInclusiva.normalizarTelefono("9831901086"));
        assertEquals("+529831901086", IdentidadInclusiva.normalizarTelefono(" 9831901086 "));
        assertEquals("+50123456789", IdentidadInclusiva.normalizarTelefono("+50123456789"));
        assertNull(IdentidadInclusiva.normalizarTelefono(null));
        assertTrue(IdentidadInclusiva.telefonoValido(IdentidadInclusiva.normalizarTelefono("9831901086")));
        assertFalse(IdentidadInclusiva.telefonoValido(IdentidadInclusiva.normalizarTelefono("123456")));
    }
    @Test void idiomasIETF() {
        assertTrue(IdentidadInclusiva.idiomaValido("es-MX"));
        assertTrue(IdentidadInclusiva.idiomaValido("en"));
        assertTrue(IdentidadInclusiva.idiomaValido("yua"));
        assertTrue(IdentidadInclusiva.idiomaValido(""));
        assertFalse(IdentidadInclusiva.idiomaValido("x y"));
        assertFalse(IdentidadInclusiva.idiomaValido("<script>"));
    }
}
