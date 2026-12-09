/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar LimpiezaPruebas del área Gestión de Jefatura. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/LimpiezaPruebas.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: LimpiezaPruebas, normal, permitido.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/LimpiezaPruebas.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: LimpiezaPruebas, normal, permitido
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.jefatura;

import java.text.Normalizer;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/** UI10: alcance temporal y explícito. No ampliar a actividades reales.
 * Deshabilitar SGCC_LIMPIEZA_PRUEBAS al terminar la limpieza. */
public final class LimpiezaPruebas {
    private LimpiezaPruebas() {}
    private static String normal(Object v) {
        return Normalizer.normalize(String.valueOf(v),Normalizer.Form.NFD)
            .replaceAll("\\p{M}+", "").trim().toLowerCase(Locale.ROOT);
    }
    private static final Set<String> GRUPOS=Set.of(
        "basquetbol|b1", "basquetbol|basquetbol a", "futbol soccer|futbol soccer a",
        "futbol soccer|g1", "ajedrez|ajedrez a", "danza folclorica|danza folclorica a");
    // GUÍA: Auxiliar de permitido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> grupo.
    public static boolean permitido(Map<String,Object> grupo) {
        return "2026-2".equals(grupo.get("periodo")) && GRUPOS.contains(
            normal(grupo.get("actividad"))+"|"+normal(grupo.get("nombre_grupo")));
    }
}
