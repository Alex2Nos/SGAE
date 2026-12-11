// [BÁSICO] Código de Java / maestros que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/maestros/RubricaEntrada.java.md
package sgae.modulos.maestros;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.NumeroEntero;

// [BÁSICO] Clase RubricaEntrada: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class RubricaEntrada {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private RubricaEntrada() {}
    // [BÁSICO] Prepara un valor llamado Criterio; se reutiliza en las instrucciones siguientes.
    public record Criterio(Integer id, String nombre, int peso, String tipo, String descripcion) {}
    // [BÁSICO] Función/método validar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public static List<Criterio> validar(List<?> filas) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (filas == null || filas.isEmpty() || filas.size() > 100)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Se requieren entre 1 y 100 criterios.");
        // [BÁSICO] Prepara un valor llamado salida; se reutiliza en las instrucciones siguientes.
        List<Criterio> salida = new ArrayList<>();
        // [BÁSICO] Prepara un valor llamado ids; se reutiliza en las instrucciones siguientes.
        Set<Integer> ids = new HashSet<>();
        // [BÁSICO] Prepara un valor llamado suma; se reutiliza en las instrucciones siguientes.
        int suma=0, asistencia=0;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for (Object fila : filas) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (!(fila instanceof Map<?,?> c)) throw new IllegalArgumentException("Cada criterio debe ser un objeto válido.");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object bruto=c.get("id");
            // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
            Integer id=bruto==null?null:NumeroEntero.entre(bruto,1,Integer.MAX_VALUE);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (bruto!=null && (id==null || !ids.add(id))) throw new IllegalArgumentException("Identificador de criterio inválido o duplicado.");
            // [BÁSICO] Prepara un valor llamado peso; se reutiliza en las instrucciones siguientes.
            Integer peso=NumeroEntero.entre(c.get("ponderacion"),0,100);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (peso==null) throw new IllegalArgumentException("Cada ponderación debe ser un entero de 0 a 100.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if (!(c.get("nombre_criterio") instanceof String nombre) || nombre.isBlank() || nombre.trim().length()>150)
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Nombre de criterio requerido (máximo 150 caracteres).");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object tipoBruto=c.containsKey("tipo_criterio")?c.get("tipo_criterio"):"actividades";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if (!(tipoBruto instanceof String tipo) || !Set.of("actividades","asistencia").contains(tipo))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Tipo de criterio inválido.");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object desc=c.get("descripcion");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if (desc!=null && (!(desc instanceof String d) || d.length()>400))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Descripción: texto de máximo 400 caracteres.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if ("asistencia".equals(tipo) && ++asistencia>1) throw new IllegalArgumentException("Solo se permite un criterio de asistencia.");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            suma+=peso;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            salida.add(new Criterio(id,nombre.trim(),peso,tipo,(String)desc));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (suma!=100) throw new IllegalArgumentException("La suma de ponderaciones debe ser 100%. Actual: "+suma+"%.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return List.copyOf(salida);
    }
}
