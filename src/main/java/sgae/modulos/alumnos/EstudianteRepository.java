// [BÁSICO] Código de Java / alumnos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/alumnos/EstudianteRepository.java.md
package sgae.modulos.alumnos;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Repository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.Alumno;

// [BÁSICO] Clase EstudianteRepository: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Repository
public class EstudianteRepository {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public EstudianteRepository(SqlRepository sql) { this.sql = sql; }

    // [BÁSICO] Función/método carreraExiste: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado carreraExiste; se reutiliza en las instrucciones siguientes.
    public boolean carreraExiste(String clave) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado total; se reutiliza en las instrucciones siguientes.
        Integer total = sql.queryForObject(
            "SELECT COUNT(*) FROM dbo.carrera WHERE clave_carrera=? AND carrera_activa=1",
            Integer.class, clave);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return total != null && total > 0;
    }
    // [BÁSICO] Función/método generoExiste: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado generoExiste; se reutiliza en las instrucciones siguientes.
    public boolean generoExiste(String codigo) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado total; se reutiliza en las instrucciones siguientes.
        Integer total = sql.queryForObject(
                "SELECT COUNT(*) FROM dbo.genero_catalogo WHERE codigo=? AND activo=1", Integer.class, codigo);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return total != null && total > 0;
    }
    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado listar; se reutiliza en las instrucciones siguientes.
    public List<Map<String,Object>> listar() {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
    // [BÁSICO] Función/método crear: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado crear; se reutiliza en las instrucciones siguientes.
    public int crear(Alumno a) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.update("""
            INSERT INTO dbo.estudiante(numero_control, nombreLegalEstudiante,
                   primerApellidoLegalEstudiante, segundoApellidoLegalEstudiante,
                   id_carrera, id_genero, id_turno, id_periodo_ingreso, semestre_actual) VALUES(?,?,?,?,?,?,?,?,?)
        """, a.nc(), a.name().trim(), texto(a.paterno()), texto(a.materno()),
                texto(a.career()), texto(a.gender()), a.turnoId(), a.periodoId(), a.semestreActual());
    }
    // [BÁSICO] Función/método existe: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DE…
    public boolean existe(int id){return Integer.valueOf(1).equals(sql.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WHERE id_estudiante=?",Integer.class,id));}
    // [BÁSICO] Función/método modificar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado modificar; se reutiliza en las instrucciones siguientes.
    public int modificar(int id, Alumno a) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.update("""
            UPDATE dbo.estudiante SET numero_control=?, nombreLegalEstudiante=?,
            primerApellidoLegalEstudiante=COALESCE(?,primerApellidoLegalEstudiante), segundoApellidoLegalEstudiante=COALESCE(?,segundoApellidoLegalEstudiante),
            id_carrera=COALESCE(?,id_carrera), id_genero=COALESCE(?,id_genero), id_turno=COALESCE(?,id_turno), id_periodo_ingreso=COALESCE(id_periodo_ingreso,?),
            semestre_actual=COALESCE(?,semestre_actual) WHERE id_estudiante=? AND numero_control=?
        """, a.nc(), a.name().trim(), texto(a.paterno()), texto(a.materno()),
                texto(a.career()), texto(a.gender()), a.turnoId(), a.periodoId(), a.semestreActual(), id, a.nc());
    }
    // [BÁSICO] Función/método darDeBaja: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado darDeBaja; se reutiliza en las instrucciones siguientes.
    public int darDeBaja(int id) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return sql.update("UPDATE dbo.estudiante SET situacion_registro=N'Baja' WHERE id_estudiante=?", id);
    }
    // [BÁSICO] Función/método texto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado texto; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o s…
    private static String texto(String s) { return s == null || s.isBlank() ? null : s.trim(); }
}
