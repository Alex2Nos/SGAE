/*
 * GUÍA SGCC UI13.39 | Auxiliares de nombres de grupo. Mantener coherencia con la asignación automática y con el tipo de grupo.
 * Ubicación: src/main/java/sgcc/modulos/actividades/NombresGrupo.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: NombresGrupo, normalizar, elegir.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/actividades/NombresGrupo.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: NombresGrupo, normalizar, elegir
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.actividades;

import java.util.Collection;
import java.util.List;
import java.util.Locale;
import java.util.HashSet;

/** V20.28.9: catálogo y asignación de nombres de grupo. Editar aquí el orden,
 * no en SQL. Se aplica por actividad y periodo, conservando los nombres históricos.
 */
public final class NombresGrupo {
    private NombresGrupo() {}
    public static final List<String> OPCIONES = List.of("A1","B1","C1","D1","E1","F1","A2","B2","C2","D2","E2","F2");
    // GUÍA: Auxiliar de normalizar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String valor.
    public static String normalizar(String valor) {
        return valor == null ? "" : valor.trim().toUpperCase(Locale.ROOT);
    }
    // GUÍA: Auxiliar de elegir: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String solicitado, Collection<String> usados.
    public static String elegir(String solicitado, Collection<String> usados) {
        var ocupados = new HashSet<String>();
        for (String nombre : usados) ocupados.add(normalizar(nombre));
        String nombre = normalizar(solicitado);
        if (nombre.isEmpty() || nombre.equals("AUTO")) {
            return OPCIONES.stream().filter(n -> !ocupados.contains(n)).findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Ya existen los 12 grupos permitidos para esta actividad, periodo y tipo."));
        }
        if (!OPCIONES.contains(nombre)) throw new IllegalArgumentException("El grupo debe utilizar una letra de A a F y el número 1 o 2.");
        if (ocupados.contains(nombre)) throw new IllegalArgumentException("El grupo " + nombre + " ya existe para esta actividad, periodo y tipo. Elige otro.");
        return nombre;
    }
}
