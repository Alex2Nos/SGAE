// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/HorarioPlaneacionTests.java.md
package sgae;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.math.BigDecimal;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.jefatura.HorarioSemanal;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;
// [BÁSICO] Clase HorarioPlaneacionTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class HorarioPlaneacionTests {
    // [BÁSICO] Función/método horasDecimalesIguales: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void horasDecimalesIguales(){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(HorarioSemanal.mismoValor(2,new BigDecimal("2.00")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(HorarioSemanal.mismoValor(2,new BigDecimal("3.00")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(HorarioSemanal.mismoValor(null,2));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(HorarioSemanal.mismoValor(null,null));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertFalse(HorarioSemanal.mismoValor("Vie 12:00-14:00","Vie 13:00-15:00"));
    }
    // [BÁSICO] Función/método horariosSolapadosSeDetectan: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void horariosSolapadosSeDetectan(){
        // [BÁSICO] Prepara un valor llamado otro; se reutiliza en las instrucciones siguientes.
        Map<String,Object> otro=Map.of("id_grupo",1,"nombre_grupo","B1","nombre_actividad","Vóleibol femenil","id_lugar",10,"id_empleado",8,"horario_texto","Jue 10:00-12:00");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class,()->HorarioSemanal.validarChoques("Jue 10:00-12:00",10,8,List.of(otro)));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertDoesNotThrow(()->HorarioSemanal.validarChoques("Jue 12:00-14:00",10,8,List.of(otro)));
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        assertThrows(IllegalArgumentException.class,()->HorarioSemanal.validar("Jue 12:00-10:00"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertThrows(IllegalArgumentException.class,()->HorarioSemanal.validarHorasPorDia("Jue 10:00-13:00",2));
    }
}
