// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/validacion/NumeroEntero.java.md
package sgae.comun.validacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.math.BigInteger;

// [BÁSICO] Clase NumeroEntero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class NumeroEntero {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private NumeroEntero() {}
    // [BÁSICO] Función/método entre: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado entre; se reutiliza en las instrucciones siguientes.
    public static Integer entre(Object valor, int minimo, int maximo) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!(valor instanceof Number numero)) return null;
        // [BÁSICO] Prepara un valor llamado texto; se reutiliza en las instrucciones siguientes.
        String texto = numero.toString();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!texto.matches("-?[0-9]+")) return null;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Prepara un valor llamado entero; se reutiliza en las instrucciones siguientes.
            int entero = new BigInteger(texto).intValueExact();
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return entero >= minimo && entero <= maximo ? entero : null;
        } catch (ArithmeticException ex) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return null;
        }
    }
}
