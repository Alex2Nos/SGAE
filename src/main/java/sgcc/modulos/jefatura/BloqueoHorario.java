/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar BloqueoHorario del área Gestión de Jefatura. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/BloqueoHorario.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: BloqueoHorario, bloquearCambios.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/BloqueoHorario.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: BloqueoHorario, bloquearCambios
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.jefatura;

/** Coordinación transaccional de ediciones de horarios en SQL Server. */
public final class BloqueoHorario {
    private BloqueoHorario() {}
    /** V20.30.3: serializa las rutas que crean, reactivan o reasignan horarios.
     * Llamar ANTES de leer grupos y sólo dentro de una transacción. SQL Server
     * libera este bloqueo automáticamente al confirmar o revertir. */
    // GUÍA: Auxiliar de bloquear cambios: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForObject.
    // Entradas: sgcc.comun.persistencia.SqlRepository sql.
    public static void bloquearCambios(sgcc.comun.persistencia.SqlRepository sql) {
        Integer resultado=sql.queryForObject("""
            DECLARE @resultado int;
            EXEC @resultado=sys.sp_getapplock @Resource=N'SGCC_HORARIOS_V20303',
                @LockMode=N'Exclusive',@LockOwner=N'Transaction',@LockTimeout=5000;
            SELECT @resultado;
            """,Integer.class);
        if(resultado==null||resultado<0)throw new IllegalArgumentException("Otro cambio de horario está en curso. Vuelve a intentarlo.");
    }

}
