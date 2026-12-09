/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar AsistenciaAcademica del área Gestión docente. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/maestros/AsistenciaAcademica.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: AsistenciaAcademica, tieneConflicto.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/maestros/AsistenciaAcademica.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: AsistenciaAcademica, tieneConflicto
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.maestros;

import sgcc.comun.persistencia.SqlRepository;

/** V20.30.5: los registros contradictorios no son evidencias válidas. */
public final class AsistenciaAcademica {
    private AsistenciaAcademica() {}
    // GUÍA: Comprobación de tiene conflicto. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: asistencia. Llama a: queryForObject.
    // Entradas: SqlRepository sql, Object inscripcion.
    public static boolean tieneConflicto(SqlRepository sql, Object inscripcion) {
        return Boolean.TRUE.equals(sql.queryForObject("""
            SELECT CAST(CASE WHEN EXISTS (
                SELECT 1 FROM dbo.asistencia a JOIN dbo.asistencia b
                  ON b.id_inscripcion=a.id_inscripcion AND CAST(b.fecha_clase AS date)=CAST(a.fecha_clase AS date)
                WHERE a.id_inscripcion=? AND COALESCE(a.estado_asistencia,N'')<>COALESCE(b.estado_asistencia,N'')
            ) THEN 1 ELSE 0 END AS bit)
            """,Boolean.class,inscripcion));
    }
}
