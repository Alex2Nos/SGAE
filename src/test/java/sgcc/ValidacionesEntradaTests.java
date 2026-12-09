/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de validaciones entrada tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/ValidacionesEntradaTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: aceptaNombresRealesConAcentos, rechazaBasuraEnNombresYMatriculas, validaCorreosYTelefonos, inventarioSoloEnteros, respetaRangosAcademicos.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/ValidacionesEntradaTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/*
 * GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
 * ARCHIVO: src/test/java/sgcc/ValidacionesEntradaTests.java
 * ÁREA: Componente común o pruebas.
 * TIPO: PRUEBA AUTOMÁTICA: confirma que partes del proyecto siguen funcionando.
 * EN PALABRAS SENCILLAS: la página muestra datos con HTML/JS; Java responde
 * las consultas y comprueba las reglas; Repository es quien habla con SQL Server.
 * SI TE PIDEN CAMBIAR UN TÍTULO/BOTÓN: NO empieces aquí salvo que la etiqueta
 * se defina expresamente en este código. Busca primero el texto con Ctrl+Shift+F.
 * SI TE PIDEN CAMBIAR CÓMO SE GUARDA/VALIDA: revisar Controller + Service +
 * Repository y la tabla SQL relacionada, con un respaldo antes de probar.
 * NO cambiar nombres de clases, métodos, endpoints /api/, nombres de tabla o
 * campos SQL para una simple edición visual; rompería otras pantallas.
 */
/** SGCC | Prueba Java. Depende de JDK 21, JUnit 5/Spring Test y clases de src/main/java.
 * No debe alterar SGCC_DB; verifica contratos de módulo o reglas. */
package sgcc;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import sgcc.comun.validacion.ValidacionesEntrada;
import java.math.BigDecimal;

/** Pruebas sin base de datos para las reglas comunes (sin alterar P1 o Maestro). */
class ValidacionesEntradaTests {
    @Test void aceptaNombresRealesConAcentos() {
        assertDoesNotThrow(() -> ValidacionesEntrada.validar("estudiante", "nombreLegalEstudiante", "José María"));
        assertDoesNotThrow(() -> ValidacionesEntrada.validar("estudiante", "primerApellidoLegalEstudiante", "O'Neil"));
    }
    @Test void rechazaBasuraEnNombresYMatriculas() {
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validar("estudiante", "nombreLegalEstudiante", "Juan123"));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validar("estudiante", "numero_control", "123"));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validar("estudiante", "numero_control", "abcdefgh"));
    }
    @Test void validaCorreosYTelefonos() {
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validar("estudiante", "correoEstudiante", "nada"));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validar("estudiante", "telefonoEstudiante", "abcd"));
        assertDoesNotThrow(() -> ValidacionesEntrada.validar("estudiante", "telefonoEstudiante", "+52 983 123 4567"));
    }
    @Test void inventarioSoloEnteros() {
        assertDoesNotThrow(() -> ValidacionesEntrada.validarNumero("existencia_inicial", new BigDecimal("20")));
        assertDoesNotThrow(() -> ValidacionesEntrada.validarNumero("cantidad", BigDecimal.ONE));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("cantidad", new BigDecimal("0.01")));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("cantidad", new BigDecimal("1.5")));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("existencia_inicial", new BigDecimal("20.5")));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("punto_reorden", new BigDecimal("-1")));
    }
    @Test void respetaRangosAcademicos() {
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("cupo_maximo", BigDecimal.ZERO));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("calificacion", BigDecimal.valueOf(101)));
        assertDoesNotThrow(() -> ValidacionesEntrada.validarNumero("calificacion", new BigDecimal("85.00")));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("calificacion", new BigDecimal("85.50")));
        assertDoesNotThrow(() -> ValidacionesEntrada.validarNumero("creditos", new BigDecimal("0.50")));
        assertDoesNotThrow(() -> ValidacionesEntrada.validarNumero("creditos", new BigDecimal("1.5")));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("creditos", new BigDecimal("0.501")));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("creditos", new BigDecimal("-0.50")));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("creditos_otorgados", new BigDecimal("0.50")));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("ponderacion", new BigDecimal("12.5")));
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("horas_por_dia", new BigDecimal("3.25")));
    }
}
