/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de sede geografica tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/SedeGeograficaTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: estadoYClaveOficial, lugaresNoAdmitenCodigoHTML, enlacesSoloMapasHttpsConocidos.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/SedeGeograficaTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc;

import org.junit.jupiter.api.Test;
import sgcc.modulos.jefatura.SedeGeografica;

import static org.junit.jupiter.api.Assertions.*;

/**
 * SGCC V20.27.2 | Pruebas de reglas de lugares sin SQL Server.
 * La lista de municipios/localidades depende de INEGI y debe probarse aparte.
 * No elimina registros, no modifica la base de datos.
 */
class SedeGeograficaTests {
    @Test void estadoYClaveOficial() {
        assertEquals("23", SedeGeografica.codigoEstado("Quintana Roo"));
        assertTrue(SedeGeografica.estadoValido("Quintana Roo"));
        assertFalse(SedeGeografica.estadoValido("Quintana Roo inventado"));
    }
    @Test void lugaresNoAdmitenCodigoHTML() {
        assertTrue(SedeGeografica.nombreValido("Auditorio principal", 100));
        assertFalse(SedeGeografica.nombreValido("<script>", 100));
        assertFalse(SedeGeografica.nombreValido("", 100));
    }
    @Test void enlacesSoloMapasHttpsConocidos() {
        assertTrue(SedeGeografica.enlaceMapaValido("https://maps.google.com/maps?q=Chetumal"));
        assertFalse(SedeGeografica.enlaceMapaValido("javascript:alert(1)"));
        assertFalse(SedeGeografica.enlaceMapaValido("https://maps.google.com.ejemplo.com/maps"));
    }
}
