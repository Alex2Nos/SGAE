// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/ValidacionesEntradaTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.ValidacionesEntrada;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.math.BigDecimal;

// [BÁSICO] Clase ValidacionesEntradaTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class ValidacionesEntradaTests {
    // [BÁSICO] Función/método aceptaNombresRealesConAcentos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void aceptaNombresRealesConAcentos() {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        assertDoesNotThrow(() -> ValidacionesEntrada.validar("estudiante", "nombreLegalEstudiante", "José María"));
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        assertDoesNotThrow(() -> ValidacionesEntrada.validar("estudiante", "primerApellidoLegalEstudiante", "O'Neil"));
    }
    // [BÁSICO] Función/método rechazaBasuraEnNombresYMatriculas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void rechazaBasuraEnNombresYMatriculas() {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validar("estudiante", "nombreLegalEstudiante", "Juan123"));
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validar("estudiante", "numero_control", "123"));
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validar("estudiante", "numero_control", "abcdefgh"));
    }
    // [BÁSICO] Función/método validaCorreosYTelefonos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void validaCorreosYTelefonos() {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validar("estudiante", "correoEstudiante", "nada"));
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validar("estudiante", "telefonoEstudiante", "abcd"));
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        assertDoesNotThrow(() -> ValidacionesEntrada.validar("estudiante", "telefonoEstudiante", "+52 983 123 4567"));
    }
    // [BÁSICO] Función/método inventarioSoloEnteros: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void inventarioSoloEnteros() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertDoesNotThrow(() -> ValidacionesEntrada.validarNumero("existencia_inicial", new BigDecimal("20")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertDoesNotThrow(() -> ValidacionesEntrada.validarNumero("cantidad", BigDecimal.ONE));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("cantidad", new BigDecimal("0.01")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("cantidad", new BigDecimal("1.5")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("existencia_inicial", new BigDecimal("20.5")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("punto_reorden", new BigDecimal("-1")));
    }
    // [BÁSICO] Función/método respetaRangosAcademicos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void respetaRangosAcademicos() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("cupo_maximo", BigDecimal.ZERO));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("calificacion", BigDecimal.valueOf(101)));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertDoesNotThrow(() -> ValidacionesEntrada.validarNumero("calificacion", new BigDecimal("85.00")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("calificacion", new BigDecimal("85.50")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertDoesNotThrow(() -> ValidacionesEntrada.validarNumero("creditos", new BigDecimal("0.50")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertDoesNotThrow(() -> ValidacionesEntrada.validarNumero("creditos", new BigDecimal("1.5")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("creditos", new BigDecimal("0.501")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("creditos", new BigDecimal("-0.50")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("creditos_otorgados", new BigDecimal("0.50")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("ponderacion", new BigDecimal("12.5")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class, () -> ValidacionesEntrada.validarNumero("horas_por_dia", new BigDecimal("3.25")));
    }
}
