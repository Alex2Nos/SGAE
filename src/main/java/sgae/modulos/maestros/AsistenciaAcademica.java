// [BÁSICO] Código de Java / maestros que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/maestros/AsistenciaAcademica.java.md
package sgae.modulos.maestros;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase AsistenciaAcademica: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class AsistenciaAcademica {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private AsistenciaAcademica() {}
    // [BÁSICO] Función/método tieneConflicto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado tieneConflicto; se reutiliza en las instrucciones siguientes.
    public static boolean tieneConflicto(SqlRepository sql, Object inscripcion) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return Boolean.TRUE.equals(sql.queryForObject("""
            SELECT CAST(CASE WHEN EXISTS (
                SELECT 1 FROM dbo.asistencia a JOIN dbo.asistencia b
                  ON b.id_inscripcion=a.id_inscripcion AND CAST(b.fecha_clase AS date)=CAST(a.fecha_clase AS date)
                WHERE a.id_inscripcion=? AND COALESCE(a.estado_asistencia,N'')<>COALESCE(b.estado_asistencia,N'')
            ) THEN 1 ELSE 0 END AS bit)
            """,Boolean.class,inscripcion));
    }
}
