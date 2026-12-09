/*
 * GUÍA SGCC UI13.39 | Reglas de asignación de nombres de grupo; mantener separación por tipo y ámbito institucional al generar los identificadores.
 * Ubicación: src/main/java/sgcc/modulos/actividades/AsignacionNombreGrupo.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: AsignacionNombreGrupo, usados, asignar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/actividades/AsignacionNombreGrupo.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: AsignacionNombreGrupo, usados, asignar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.actividades;

import java.util.List;
import java.util.Map;

import sgcc.comun.persistencia.SqlRepository;

/** V20.28.9: consulta completa, sin TOP 500. El bloqueo del periodo evita que
 * dos altas de la aplicación seleccionen el mismo nombre al mismo tiempo.
 * Llamar dentro de la transacción que guarda el grupo. No renombra históricos.
 */
public final class AsignacionNombreGrupo {
    private AsignacionNombreGrupo() {}
    // UI13.25: cada tipo tiene su propia secuencia, sin intervención del usuario.
    // GUÍA: Auxiliar de usados: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo. Llama a: queryForList.
    // Entradas: SqlRepository jdbc, int actividad, int periodo, String tipo, Integer excluir.
    public static List<String> usados(SqlRepository jdbc, int actividad, int periodo, String tipo, Integer excluir) {
        return jdbc.queryForList("SELECT nombre_grupo FROM dbo.grupo WHERE id_actividad=? AND id_periodo=? AND tipo_grupo=? AND id_grupo<>?", String.class, actividad, periodo, tipo, excluir==null?0:excluir);
    }
    // GUÍA: Auxiliar de asignar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: periodo, grupo. Llama a: query, queryForList.
    // Entradas: SqlRepository jdbc, int actividad, int periodo, String tipo, Integer excluir.
    public static String asignar(SqlRepository jdbc, int actividad, int periodo, String tipo, Integer excluir) {
        Integer existe=jdbc.query("SELECT id_periodo FROM dbo.periodo WITH(UPDLOCK,HOLDLOCK) WHERE id_periodo=?", rs->rs.next()?rs.getInt(1):null, periodo);
        if(existe==null) throw new IllegalArgumentException("Selecciona un periodo escolar existente.");
        if(excluir!=null) {
            List<Map<String,Object>> filas=jdbc.queryForList("SELECT id_actividad,id_periodo,tipo_grupo,nombre_grupo FROM dbo.grupo WHERE id_grupo=?",excluir);
            if(filas.isEmpty()) throw new IllegalArgumentException("El grupo ya no existe.");
            var anterior=filas.get(0);
            if(((Number)anterior.get("id_actividad")).intValue()==actividad && ((Number)anterior.get("id_periodo")).intValue()==periodo
                && tipo.equals(anterior.get("tipo_grupo"))) {
                return String.valueOf(anterior.get("nombre_grupo"));
            }
        }
        return NombresGrupo.elegir("AUTO",usados(jdbc,actividad,periodo,tipo,excluir));
    }
}
