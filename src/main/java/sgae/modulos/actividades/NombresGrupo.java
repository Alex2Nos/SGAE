// [BÁSICO] Código de Java / actividades que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/actividades/NombresGrupo.java.md
package sgae.modulos.actividades;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Collection;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Locale;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.HashSet;

// [BÁSICO] Clase NombresGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class NombresGrupo {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private NombresGrupo() {}
    // [BÁSICO] Prepara un valor llamado OPCIONES; se reutiliza en las instrucciones siguientes.
    public static final List<String> OPCIONES = List.of("A1","B1","C1","D1","E1","F1","A2","B2","C2","D2","E2","F2");
    // [BÁSICO] Función/método normalizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado normalizar; se reutiliza en las instrucciones siguientes.
    public static String normalizar(String valor) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return valor == null ? "" : valor.trim().toUpperCase(Locale.ROOT);
    }
    // [BÁSICO] Función/método elegir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado elegir; se reutiliza en las instrucciones siguientes.
    public static String elegir(String solicitado, Collection<String> usados) {
        // [BÁSICO] Prepara un valor llamado ocupados; se reutiliza en las instrucciones siguientes.
        var ocupados = new HashSet<String>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (String nombre : usados) ocupados.add(normalizar(nombre));
        // [BÁSICO] Prepara un valor llamado nombre; se reutiliza en las instrucciones siguientes.
        String nombre = normalizar(solicitado);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (nombre.isEmpty() || nombre.equals("AUTO")) {
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return OPCIONES.stream().filter(n -> !ocupados.contains(n)).findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Ya existen los 12 grupos permitidos para esta actividad, periodo y tipo."));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (!OPCIONES.contains(nombre)) throw new IllegalArgumentException("El grupo debe utilizar una letra de A a F y el número 1 o 2.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (ocupados.contains(nombre)) throw new IllegalArgumentException("El grupo " + nombre + " ya existe para esta actividad, periodo y tipo. Elige otro.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return nombre;
    }
}
