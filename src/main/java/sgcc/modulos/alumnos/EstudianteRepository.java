/*
 * GUÍA SGCC UI13.39 | Repositorio de Expediente estudiantil: consulta o persiste información mediante JDBC. Revisar los parámetros y las tablas referenciadas.
 * Ubicación: src/main/java/sgcc/modulos/alumnos/EstudianteRepository.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: EstudianteRepository, carreraExiste, generoExiste, listar, crear, existe, modificar, darDeBaja, texto.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/alumnos/EstudianteRepository.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: EstudianteRepository, carreraExiste, generoExiste, listar, crear, existe, modificar, darDeBaja, texto
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: G01, G02 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/alumnos/EstudianteRepository.java
 * QUE HACE: Repository: operaciones SQL; NO cambiar nombres de columnas sin migración.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.alumnos;
import sgcc.comun.persistencia.SqlRepository;

import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import sgcc.comun.dtos.Alumno;

/** Consultas SQL exclusivas del padrón de alumnos. */
@Repository
public class EstudianteRepository {
    private final SqlRepository sql;
    public EstudianteRepository(SqlRepository sql) { this.sql = sql; }

    /** Código de carrera oficial: no confiar en opciones inventadas desde el cliente. */
    // GUÍA: Auxiliar de carrera existe: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: carrera. Llama a: queryForObject.
    // Entradas: String clave.
    public boolean carreraExiste(String clave) {
        Integer total = sql.queryForObject(
            "SELECT COUNT(*) FROM dbo.carrera WHERE clave_carrera=? AND carrera_activa=1",
            Integer.class, clave);
        return total != null && total > 0;
    }
    // GUÍA: Auxiliar de genero existe: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: genero_catalogo. Llama a: queryForObject.
    // Entradas: String codigo.
    public boolean generoExiste(String codigo) {
        Integer total = sql.queryForObject(
                "SELECT COUNT(*) FROM dbo.genero_catalogo WHERE codigo=? AND activo=1", Integer.class, codigo);
        return total != null && total > 0;
    }
    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: estudiante, turno, periodo. Llama a: queryForList.
    public List<Map<String,Object>> listar() {
        return sql.queryForList("""
            SELECT e.id_estudiante AS idSql, e.numero_control AS nc,
                   LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,
                         CASE WHEN e.primerApellidoLegalEstudiante IS NULL THEN '' ELSE ' ' + e.primerApellidoLegalEstudiante END,
                         CASE WHEN e.segundoApellidoLegalEstudiante IS NULL THEN '' ELSE ' ' + e.segundoApellidoLegalEstudiante END))) AS name,
                   e.nombreLegalEstudiante AS givenName,
                   e.primerApellidoLegalEstudiante AS paterno, e.segundoApellidoLegalEstudiante AS materno,
                   e.id_carrera AS career, e.id_genero AS gender,
                   e.id_turno AS turnoId, t.nombre_turno AS turno,
                   e.id_periodo_ingreso AS periodoId, p.nombre_periodo AS periodo,
                   e.semestre_actual AS semestreActual,
                   e.situacion_registro AS estado
            FROM dbo.estudiante e
            LEFT JOIN dbo.turno t ON t.id_turno = e.id_turno
            LEFT JOIN dbo.periodo p ON p.id_periodo = e.id_periodo_ingreso
            ORDER BY e.id_estudiante DESC
        """);
    }
    // GUÍA: Operación de crear. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: estudiante. Llama a: update.
    // Entradas: Alumno a.
    public int crear(Alumno a) {
        return sql.update("""
            INSERT INTO dbo.estudiante(numero_control, nombreLegalEstudiante,
                   primerApellidoLegalEstudiante, segundoApellidoLegalEstudiante,
                   id_carrera, id_genero, id_turno, id_periodo_ingreso, semestre_actual) VALUES(?,?,?,?,?,?,?,?,?)
        """, a.nc(), a.name().trim(), texto(a.paterno()), texto(a.materno()),
                texto(a.career()), texto(a.gender()), a.turnoId(), a.periodoId(), a.semestreActual());
    }
    // GUÍA: Auxiliar de existe: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante. Llama a: queryForObject.
    // Entradas: int id.
    public boolean existe(int id){return Integer.valueOf(1).equals(sql.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WHERE id_estudiante=?",Integer.class,id));}
    // GUÍA: Operación de modificar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: estudiante. Llama a: update.
    // Entradas: int id, Alumno a.
    public int modificar(int id, Alumno a) {
        // Compatibilidad con formularios anteriores: si el semestre no se envía,
        // se conserva el valor anterior (COALESCE) en lugar de borrarlo.
        return sql.update("""
            UPDATE dbo.estudiante SET numero_control=?, nombreLegalEstudiante=?,
            primerApellidoLegalEstudiante=COALESCE(?,primerApellidoLegalEstudiante), segundoApellidoLegalEstudiante=COALESCE(?,segundoApellidoLegalEstudiante),
            id_carrera=COALESCE(?,id_carrera), id_genero=COALESCE(?,id_genero), id_turno=COALESCE(?,id_turno), id_periodo_ingreso=COALESCE(id_periodo_ingreso,?),
            semestre_actual=COALESCE(?,semestre_actual) WHERE id_estudiante=? AND numero_control=?
        """, a.nc(), a.name().trim(), texto(a.paterno()), texto(a.materno()),
                texto(a.career()), texto(a.gender()), a.turnoId(), a.periodoId(), a.semestreActual(), id, a.nc());
    }
    // GUÍA: Auxiliar de dar de baja: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante. Llama a: update.
    // Entradas: int id.
    public int darDeBaja(int id) {
        return sql.update("UPDATE dbo.estudiante SET situacion_registro=N'Baja' WHERE id_estudiante=?", id);
    }
    // GUÍA: Auxiliar de texto: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String s.
    private static String texto(String s) { return s == null || s.isBlank() ? null : s.trim(); }
}
