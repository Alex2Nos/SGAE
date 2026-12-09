/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar IdentidadInscripcion del área Inscripciones. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/inscripciones/IdentidadInscripcion.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: IdentidadInscripcion, tipoValido, valida.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/inscripciones/IdentidadInscripcion.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: IdentidadInscripcion, tipoValido, valida
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.inscripciones;

import sgcc.comun.persistencia.SqlRepository;

/** V20.30.11 U01/N06: una inscripción requiere identidad académica independiente.
 * Una persona puede tener dos condiciones institucionales, pero no compartir la cuenta de personal.
 * El expediente sin cuenta sigue permitido para el alta excepcional. No compara nombres ni inventa identidades.
 */
public final class IdentidadInscripcion {
    private IdentidadInscripcion() {}
    // GUÍA: Auxiliar de tipo valido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object tipo.
    public static boolean tipoValido(Object tipo) {
        return "Extraescolar".equals(tipo) || "Selectivo".equals(tipo);
    }
    // GUÍA: Auxiliar de valida: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante, usuario, rol, empleado. Llama a: queryForObject.
    // Entradas: SqlRepository sql, int estudiante.
    public static boolean valida(SqlRepository sql, int estudiante) {
        Integer cantidad=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK)
            WHERE e.id_estudiante=?
            AND (e.id_usuario IS NULL OR EXISTS(
                SELECT 1 FROM dbo.usuario u WITH(HOLDLOCK) JOIN dbo.rol r ON r.id_rol=u.id_rol
                WHERE u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control
                  AND r.nombre_rol=N'Estudiante' AND r.rol_activo=1
                  AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WITH(HOLDLOCK) WHERE em.id_usuario=u.id_usuario)
                  AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WITH(HOLDLOCK) WHERE x.id_usuario=u.id_usuario AND x.id_estudiante<>e.id_estudiante)))
            AND NOT EXISTS(SELECT 1 FROM dbo.usuario u WITH(HOLDLOCK) LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol
                WHERE u.usuario_login=e.numero_control AND (e.id_usuario IS NULL OR u.id_usuario<>e.id_usuario OR r.nombre_rol IS NULL OR r.nombre_rol<>N'Estudiante'))
            """,Integer.class,estudiante);
        return Integer.valueOf(1).equals(cantidad);
    }
}
