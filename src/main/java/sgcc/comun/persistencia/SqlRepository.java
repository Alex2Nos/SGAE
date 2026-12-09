/*
 * GUÍA SGCC UI13.39 | Capa compartida de acceso a SQL mediante JDBC. Centraliza consultas y escrituras; conservar parámetros enlazados en lugar de concatenar valores del usuario.
 * Ubicación: src/main/java/sgcc/comun/persistencia/SqlRepository.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: SqlRepository, queryForList, queryForObject, query, queryForMap, update.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/persistencia/SqlRepository.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: SqlRepository, queryForList, queryForObject, query, queryForMap, update
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/comun/persistencia/SqlRepository.java
 * QUE HACE: Repository: operaciones SQL; NO cambiar nombres de columnas sin migración.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.comun.persistencia;

import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.ResultSetExtractor;
import org.springframework.stereotype.Repository;

/** Punto único de acceso a SQL Server para módulos legados. Las consultas usan parámetros JDBC. */
@Repository
public class SqlRepository {
    private final JdbcTemplate jdbc;
    public SqlRepository(JdbcTemplate jdbc) { this.jdbc = jdbc; }
    // GUÍA: Auxiliar de query for lista: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForList.
    // Entradas: String sql, Object[] args.
    public List<Map<String,Object>> queryForList(String sql, Object... args) {
        return jdbc.queryForList(sql, args);
    }
    // GUÍA: Auxiliar de query for lista: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForList.
    // Entradas: String sql, Class<T> type, Object[] args.
    public <T> List<T> queryForList(String sql, Class<T> type, Object... args) {
        return jdbc.queryForList(sql, type, args);
    }
    // GUÍA: Auxiliar de query for object: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForObject.
    // Entradas: String sql, Class<T> type, Object[] args.
    public <T> T queryForObject(String sql, Class<T> type, Object... args) {
        return jdbc.queryForObject(sql, type, args);
    }
    // GUÍA: Auxiliar de query: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: query.
    // Entradas: String sql, ResultSetExtractor<T> extractor, Object[] args.
    public <T> T query(String sql, ResultSetExtractor<T> extractor, Object... args) {
        return jdbc.query(sql, extractor, args);
    }
    // GUÍA: Auxiliar de query for mapa: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForMap.
    // Entradas: String sql, Object[] args.
    public Map<String,Object> queryForMap(String sql, Object... args) {
        return jdbc.queryForMap(sql, args);
    }
    // GUÍA: Operación de actualizar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Llama a: update.
    // Entradas: String sql, Object[] args.
    public int update(String sql, Object... args) {
        return jdbc.update(sql, args);
    }
}
