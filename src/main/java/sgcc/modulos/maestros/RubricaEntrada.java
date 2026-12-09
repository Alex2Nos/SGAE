/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar RubricaEntrada del área Gestión docente. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/maestros/RubricaEntrada.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: RubricaEntrada, validar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/maestros/RubricaEntrada.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: RubricaEntrada, Criterio, validar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.maestros;

import java.util.*;
import sgcc.comun.validacion.NumeroEntero;

/** V20.30.4: contrato de captura de rúbrica; sin escrituras ni dependencias externas. */
public final class RubricaEntrada {
    private RubricaEntrada() {}
    public record Criterio(Integer id, String nombre, int peso, String tipo, String descripcion) {}
    // GUÍA: Comprobación de validar. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: List<?> filas.
    public static List<Criterio> validar(List<?> filas) {
        if (filas == null || filas.isEmpty() || filas.size() > 100)
            throw new IllegalArgumentException("Se requieren entre 1 y 100 criterios.");
        List<Criterio> salida = new ArrayList<>();
        Set<Integer> ids = new HashSet<>();
        int suma=0, asistencia=0;
        for (Object fila : filas) {
            if (!(fila instanceof Map<?,?> c)) throw new IllegalArgumentException("Cada criterio debe ser un objeto válido.");
            Object bruto=c.get("id");
            Integer id=bruto==null?null:NumeroEntero.entre(bruto,1,Integer.MAX_VALUE);
            if (bruto!=null && (id==null || !ids.add(id))) throw new IllegalArgumentException("Identificador de criterio inválido o duplicado.");
            Integer peso=NumeroEntero.entre(c.get("ponderacion"),0,100);
            if (peso==null) throw new IllegalArgumentException("Cada ponderación debe ser un entero de 0 a 100.");
            if (!(c.get("nombre_criterio") instanceof String nombre) || nombre.isBlank() || nombre.trim().length()>150)
                throw new IllegalArgumentException("Nombre de criterio requerido (máximo 150 caracteres).");
            Object tipoBruto=c.containsKey("tipo_criterio")?c.get("tipo_criterio"):"actividades";
            if (!(tipoBruto instanceof String tipo) || !Set.of("actividades","asistencia").contains(tipo))
                throw new IllegalArgumentException("Tipo de criterio inválido.");
            Object desc=c.get("descripcion");
            if (desc!=null && (!(desc instanceof String d) || d.length()>400))
                throw new IllegalArgumentException("Descripción: texto de máximo 400 caracteres.");
            if ("asistencia".equals(tipo) && ++asistencia>1) throw new IllegalArgumentException("Solo se permite un criterio de asistencia.");
            suma+=peso;
            salida.add(new Criterio(id,nombre.trim(),peso,tipo,(String)desc));
        }
        if (suma!=100) throw new IllegalArgumentException("La suma de ponderaciones debe ser 100%. Actual: "+suma+"%.");
        return List.copyOf(salida);
    }
}
