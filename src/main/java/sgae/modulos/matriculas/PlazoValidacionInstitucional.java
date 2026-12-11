// [BÁSICO] Código de Java / matriculas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/matriculas/PlazoValidacionInstitucional.java.md
package sgae.modulos.matriculas;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;

// [BÁSICO] Clase PlazoValidacionInstitucional: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class PlazoValidacionInstitucional {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private PlazoValidacionInstitucional() {}
    // [BÁSICO] Función/método primeraFecha: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public static LocalDate primeraFecha(LocalDate ultimoDiaInscripcion){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ultimoDiaInscripcion.plusDays(7);
    }
    // [BÁSICO] Función/método puedeAplicar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado puedeAplicar; se reutiliza en las instrucciones siguientes.
    public static boolean puedeAplicar(LocalDate hoy,LocalDate ultimoDiaInscripcion){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return !hoy.isBefore(primeraFecha(ultimoDiaInscripcion));
    }
}
