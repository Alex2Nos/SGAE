// [BÁSICO] Código de Java / actividades que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/actividades/AsignacionNombreGrupo.java.md
package sgae.modulos.actividades;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase AsignacionNombreGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class AsignacionNombreGrupo {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private AsignacionNombreGrupo() {}
    // [BÁSICO] Función/método usados: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado usados; se reutiliza en las instrucciones siguientes.
    public static List<String> usados(SqlRepository jdbc, int actividad, int periodo, String tipo, Integer excluir) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return jdbc.queryForList("SELECT nombre_grupo FROM dbo.grupo WHERE id_actividad=? AND id_periodo=? AND tipo_grupo=? AND id_grupo<>?", String.class, actividad, periodo, tipo, excluir==null?0:excluir);
    }
    // [BÁSICO] Función/método asignar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado asignar; se reutiliza en las instrucciones siguientes.
    public static String asignar(SqlRepository jdbc, int actividad, int periodo, String tipo, Integer excluir) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
        Integer existe=jdbc.query("SELECT id_periodo FROM dbo.periodo WITH(UPDLOCK,HOLDLOCK) WHERE id_periodo=?", rs->rs.next()?rs.getInt(1):null, periodo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(existe==null) throw new IllegalArgumentException("Selecciona un periodo escolar existente.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(excluir!=null) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado filas; se reutil…
            List<Map<String,Object>> filas=jdbc.queryForList("SELECT id_actividad,id_periodo,tipo_grupo,nombre_grupo FROM dbo.grupo WHERE id_grupo=?",excluir);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(filas.isEmpty()) throw new IllegalArgumentException("El grupo ya no existe.");
            // [BÁSICO] Prepara un valor llamado anterior; se reutiliza en las instrucciones siguientes.
            var anterior=filas.get(0);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(((Number)anterior.get("id_actividad")).intValue()==actividad && ((Number)anterior.get("id_periodo")).intValue()==periodo
                && tipo.equals(anterior.get("tipo_grupo"))) {
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                return String.valueOf(anterior.get("nombre_grupo"));
            }
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return NombresGrupo.elegir("AUTO",usados(jdbc,actividad,periodo,tipo,excluir));
    }
}
