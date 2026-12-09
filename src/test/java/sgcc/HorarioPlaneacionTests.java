/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de horario planeacion tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/HorarioPlaneacionTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: horasDecimalesIguales, horariosSolapadosSeDetectan.
 */
package sgcc;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import sgcc.modulos.jefatura.HorarioSemanal;
import static org.junit.jupiter.api.Assertions.*;
/** UI13.22: igualdad real de horas y protección frente a empalmes al activar. */
class HorarioPlaneacionTests {
    @Test void horasDecimalesIguales(){
        assertTrue(HorarioSemanal.mismoValor(2,new BigDecimal("2.00")));
        assertFalse(HorarioSemanal.mismoValor(2,new BigDecimal("3.00")));
        assertFalse(HorarioSemanal.mismoValor(null,2));
        assertTrue(HorarioSemanal.mismoValor(null,null));
        assertFalse(HorarioSemanal.mismoValor("Vie 12:00-14:00","Vie 13:00-15:00"));
    }
    @Test void horariosSolapadosSeDetectan(){
        Map<String,Object> otro=Map.of("id_grupo",1,"nombre_grupo","B1","nombre_actividad","Vóleibol femenil","id_lugar",10,"id_empleado",8,"horario_texto","Jue 10:00-12:00");
        assertThrows(IllegalArgumentException.class,()->HorarioSemanal.validarChoques("Jue 10:00-12:00",10,8,List.of(otro)));
        assertDoesNotThrow(()->HorarioSemanal.validarChoques("Jue 12:00-14:00",10,8,List.of(otro)));
        assertThrows(IllegalArgumentException.class,()->HorarioSemanal.validar("Jue 12:00-10:00"));
        assertThrows(IllegalArgumentException.class,()->HorarioSemanal.validarHorasPorDia("Jue 10:00-13:00",2));
    }
}
