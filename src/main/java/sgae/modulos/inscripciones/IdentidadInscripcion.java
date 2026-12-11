// [BÁSICO] Código de Java / inscripciones que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/inscripciones/IdentidadInscripcion.java.md
package sgae.modulos.inscripciones;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase IdentidadInscripcion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class IdentidadInscripcion {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private IdentidadInscripcion() {}
    // [BÁSICO] Función/método tipoValido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado tipoValido; se reutiliza en las instrucciones siguientes.
    public static boolean tipoValido(Object tipo) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "Extraescolar".equals(tipo) || "Selectivo".equals(tipo);
    }
    // [BÁSICO] Función/método valida: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado valida; se reutiliza en las instrucciones siguientes.
    public static boolean valida(SqlRepository sql, int estudiante) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cantidad; se reutiliza en las instrucciones siguientes.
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
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return Integer.valueOf(1).equals(cantidad);
    }
}
