/*
 * GUÍA SGCC UI13.39 | Capa compartida de acceso a SQL mediante JDBC. Centraliza consultas y escrituras; conservar parámetros enlazados en lugar de concatenar valores del usuario.
 * Ubicación: tests/ui5-java-simulacion/sgcc/comun/persistencia/SqlRepository.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: queryForObject, queryForList, queryForMap, update.
 */
package sgcc.comun.persistencia;
import java.util.*;
public class SqlRepository {public <T>T queryForObject(String s,Class<T> t,Object... a){throw new AssertionError(s);}public List<Map<String,Object>> queryForList(String s,Object... a){throw new AssertionError(s);}public Map<String,Object> queryForMap(String s,Object... a){throw new AssertionError(s);}public int update(String s,Object... a){throw new AssertionError(s);}}
