/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de plazo validacion institucional tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/PlazoValidacionInstitucionalTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: exigeSieteDiasDesdeFinDelPeriodo, elCruceDeAnioEsCorrecto.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/PlazoValidacionInstitucionalTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc;

import java.time.LocalDate;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import sgcc.modulos.matriculas.PlazoValidacionInstitucional;

/** SGCC V20.28.4: protege contra asignar NoControl antes de la semana de espera. */
class PlazoValidacionInstitucionalTests {
  @Test void exigeSieteDiasDesdeFinDelPeriodo(){
    LocalDate fin=LocalDate.of(2026,11,30);
    assertEquals(LocalDate.of(2026,12,7),PlazoValidacionInstitucional.primeraFecha(fin));
    assertFalse(PlazoValidacionInstitucional.puedeAplicar(LocalDate.of(2026,12,1),fin));
    assertFalse(PlazoValidacionInstitucional.puedeAplicar(LocalDate.of(2026,12,6),fin));
    assertTrue(PlazoValidacionInstitucional.puedeAplicar(LocalDate.of(2026,12,7),fin));
  }
  @Test void elCruceDeAnioEsCorrecto(){
    LocalDate fin=LocalDate.of(2026,12,30);
    assertEquals(LocalDate.of(2027,1,6),PlazoValidacionInstitucional.primeraFecha(fin));
  }
}
