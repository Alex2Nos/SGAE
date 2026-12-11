// [BÁSICO] Código de Java / administracion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/administracion/AdministracionRepository.java.md
package sgae.modulos.administracion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.jdbc.core.JdbcTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Repository;

// [BÁSICO] Clase AdministracionRepository: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Repository
public class AdministracionRepository {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate jdbc;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public AdministracionRepository(JdbcTemplate jdbc) { this.jdbc = jdbc; }
    // [BÁSICO] Función/método queryForList: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.…
    public List<Map<String,Object>> queryForList(String sql, Object... args) { return jdbc.queryForList(sql,args); }
    // [BÁSICO] Función/método queryForList: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.…
    public <T> List<T> queryForList(String sql, Class<T> type, Object... args) { return jdbc.queryForList(sql,type,args); }
    // [BÁSICO] Función/método queryForMap: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado queryForMap; se reutiliza en las instrucciones siguientes.
    public Map<String,Object> queryForMap(String sql, Object... args) { return jdbc.queryForMap(sql,args); }
    // [BÁSICO] Función/método queryForObject: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigu…
    public <T> T queryForObject(String sql, Class<T> type, Object... args) { return jdbc.queryForObject(sql,type,args); }
    // [BÁSICO] Función/método update: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSI…
    public int update(String sql, Object... args) { return jdbc.update(sql,args); }
    // [BÁSICO] Función/método execute: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado execute; se reutiliza en las instrucciones siguientes.
    public void execute(String sql) { jdbc.execute(sql); }
}
