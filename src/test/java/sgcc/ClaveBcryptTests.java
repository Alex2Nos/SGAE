/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de clave bcrypt tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/ClaveBcryptTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: limiteEnBytesNoEnCaracteres.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/ClaveBcryptTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc;
import org.junit.jupiter.api.Test;
import sgcc.comun.validacion.ClaveBcrypt;
import static org.junit.jupiter.api.Assertions.*;
class ClaveBcryptTests {
 @Test void limiteEnBytesNoEnCaracteres(){
  assertTrue(ClaveBcrypt.longitudAdmitida("a".repeat(72)));
  assertFalse(ClaveBcrypt.longitudAdmitida("a".repeat(73)));
  assertTrue(ClaveBcrypt.longitudAdmitida("é".repeat(36)));
  assertFalse(ClaveBcrypt.longitudAdmitida("é".repeat(37)));
  assertFalse(ClaveBcrypt.longitudAdmitida(null));
 }
}
