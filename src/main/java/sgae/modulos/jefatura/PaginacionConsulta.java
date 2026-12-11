// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/PaginacionConsulta.java.md
package sgae.modulos.jefatura;

// [BÁSICO] Clase PaginacionConsulta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class PaginacionConsulta {
    // [BÁSICO] Prepara un valor llamado LIMITE_PREDETERMINADO; se reutiliza en las instrucciones siguientes.
    public static final int LIMITE_PREDETERMINADO = 25;
    // [BÁSICO] Prepara un valor llamado LIMITE_MAXIMO; se reutiliza en las instrucciones siguientes.
    public static final int LIMITE_MAXIMO = 100;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private PaginacionConsulta() {}

    // [BÁSICO] Función/método pagina: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado pagina; se reutiliza en las instrucciones siguientes.
    public static int pagina(int valor) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(valor < 1 || valor > 100_000)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La página debe estar entre 1 y 100000.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return valor;
    }
    // [BÁSICO] Función/método limite: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado limite; se reutiliza en las instrucciones siguientes.
    public static int limite(int valor) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(valor < 1 || valor > LIMITE_MAXIMO)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El límite debe estar entre 1 y 100 registros.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return valor;
    }
    // [BÁSICO] Función/método busqueda: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado busqueda; se reutiliza en las instrucciones siguientes.
    public static String busqueda(String texto) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(texto == null) return "";
        // [BÁSICO] Prepara un valor llamado limpio; se reutiliza en las instrucciones siguientes.
        String limpio = texto.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(limpio.length() > 100) throw new IllegalArgumentException("La búsqueda permite máximo 100 caracteres.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return limpio;
    }
    // [BÁSICO] Función/método patronLike: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado patronLike; se reutiliza en las instrucciones siguientes.
    public static String patronLike(String texto) {
        // [BÁSICO] Prepara un valor llamado limpio; se reutiliza en las instrucciones siguientes.
        String limpio = busqueda(texto);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "%" + limpio.replace("~", "~~").replace("%", "~%")
            .replace("_", "~_").replace("[", "~[") + "%";
    }
}
