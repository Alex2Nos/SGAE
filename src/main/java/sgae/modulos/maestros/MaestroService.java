// [BÁSICO] Código de Java / maestros que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/maestros/MaestroService.java.md
package sgae.modulos.maestros;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.*;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.NumeroEntero;

// [BÁSICO] Clase MaestroService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class MaestroService {

    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository jdbcTemplate;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public MaestroService(SqlRepository jdbcTemplate) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.jdbcTemplate = jdbcTemplate;
    }
    // [BÁSICO] Función/método autorizado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado autorizado; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean autorizado(HttpSession s) {
        // [BÁSICO] Prepara un valor llamado rol; se reutiliza en las instrucciones siguientes.
        String rol = (String) s.getAttribute("role");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "maestro".equals(rol) || "departamento".equals(rol);
    }
    // [BÁSICO] Función/método denegado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> denegado() {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso restringido al docente o Jefe de Departamento"));
    }
    // [BÁSICO] Función/método uid: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private Integer uid(HttpSession s) {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object id = s.getAttribute("userId");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return id instanceof Number n ? n.intValue() : null;
    }
    // [BÁSICO] Función/método getEmpleadoId: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado getEmpleadoId; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private Integer getEmpleadoId(HttpSession s) {
        // [BÁSICO] Prepara un valor llamado idUsuario; se reutiliza en las instrucciones siguientes.
        Integer idUsuario = uid(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idUsuario == null) return null;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return jdbcTemplate.queryForObject(
                "SELECT id_empleado FROM dbo.empleado WHERE id_usuario = ? AND EstadoEmpleado=N'Activo'",
                Integer.class, idUsuario);
        } catch (org.springframework.dao.EmptyResultDataAccessException e) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return null;
        }
    }
    // [BÁSICO] Función/método esGrupoDelDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado esGrupoDelDocente; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean esGrupoDelDocente(HttpSession s, int idGrupo) {
        // [BÁSICO] Prepara un valor llamado rol; se reutiliza en las instrucciones siguientes.
        String rol = (String) s.getAttribute("role");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if ("departamento".equals(rol)) return true;
        // [BÁSICO] Prepara un valor llamado idEmpleado; se reutiliza en las instrucciones siguientes.
        Integer idEmpleado = getEmpleadoId(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idEmpleado == null) return false;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado count; se reutiliza en las instrucciones siguientes.
            Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dbo.grupo WHERE id_grupo = ? AND id_empleado = ?",
                Integer.class, idGrupo, idEmpleado);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return count != null && count > 0;
        } catch (org.springframework.dao.EmptyResultDataAccessException e) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return false;
        }
    }
    // [BÁSICO] Función/método getMisGrupos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> getMisGrupos(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado rol; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String rol = (String) session.getAttribute("role");
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = "SELECT g.id_grupo, g.nombre_grupo, a.nombre_actividad, " +
                "g.horario_texto, g.docente_texto, g.estado_grupo, g.cupo_maximo, " +
                "(SELECT COUNT(*) FROM dbo.inscripcion i WHERE i.id_grupo=g.id_grupo " +
                "AND i.estado_inscripcion NOT IN (N'Cancelada',N'Rechazada')) AS tomados, " +
                "FORMAT(g.fecha_limite_calificaciones,'yyyy-MM-dd') AS fecha_limite_calificaciones, " +
                "ISNULL(e.nombres + ' ' + ISNULL(e.primerApellido,''), g.docente_texto) AS docente_nombre, " +
                "COALESCE(l.nombre_lugar, N'Sin lugar') AS nombre_lugar, " +
                "COALESCE(l.descripcion, N'') AS lugar_descripcion, " +
                "ISNULL(l.capacidad, 0) AS lugar_capacidad " +
                "FROM dbo.grupo g " +
                "INNER JOIN dbo.actividad a ON g.id_actividad = a.id_actividad " +
                "LEFT JOIN dbo.empleado e ON g.id_empleado = e.id_empleado " +
                "LEFT JOIN dbo.lugar l ON l.id_lugar = g.id_lugar " +
                "WHERE g.estado_grupo = 'Activo'";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("maestro".equals(rol)) {
            // [BÁSICO] Prepara un valor llamado idEmpleado; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            Integer idEmpleado = getEmpleadoId(session);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if (idEmpleado == null) return ResponseEntity.ok(List.of());
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            sql += " AND g.id_empleado = ?";
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok(conProgramacion(jdbcTemplate.queryForList(sql, idEmpleado)));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(conProgramacion(jdbcTemplate.queryForList(sql)));
    }
    // [BÁSICO] Función/método conProgramacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado conProgramacio…
    private List<Map<String,Object>> conProgramacion(List<Map<String,Object>> filas){for(var g:filas){int id=((Number)g.get("id_grupo")).intValue();g.put("ajustes",sgae.modulos.jefatura.ProgramacionService.proximas(jdbcTemplate,id));g.put("avisosHorario",sgae.modulos.jefatura.ProgramacionService.avisosDocente(jdbcTemplate,id));}return filas;}

    // [BÁSICO] Función/método inventarioGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado inventarioGrupo; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, …
    public ResponseEntity<?> inventarioGrupo(int idGrupo, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session) || !esGrupoDelDocente(session, idGrupo)) return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbcTemplate.queryForList("""
            SELECT ar.id_articulo,ar.codigo,ar.nombre_articulo,ar.descripcion,
                   ar.unidad,ar.existencia,ar.cantidad_requerida,
                   ar.articulo_activo
            FROM dbo.inventario_articulo ar
            JOIN dbo.grupo g ON g.id_grupo=?
            JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            WHERE ar.articulo_activo=1
              AND ar.id_actividad_extraescolar=a.id_actividad_extraescolar
            ORDER BY ar.nombre_articulo
        """,idGrupo));
    }
    // [BÁSICO] Función/método getAlumnos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getAlumnos; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, pe…
    public ResponseEntity<?> getAlumnos(int idGrupo, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = "SELECT i.id_inscripcion, e.numero_control, " +
                "LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,' ',ISNULL(e.primerApellidoLegalEstudiante,''),' ',ISNULL(e.segundoApellidoLegalEstudiante,'')))) AS nombre, " +
                "ISNULL(c.nombre_carrera,'Sin carrera') AS carrera, " +
                "i.estado_inscripcion " +
                "FROM dbo.inscripcion i " +
                "INNER JOIN dbo.estudiante e ON i.id_estudiante = e.id_estudiante " +
                "LEFT JOIN dbo.carrera c ON e.id_carrera = c.clave_carrera " +
                "WHERE i.id_grupo = ? AND i.estado_inscripcion IN (N'Inscrito',N'Activo',N'Acreditado')";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }
    // [BÁSICO] Función/método getAsistencias: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getAsistencias; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, se…
    public ResponseEntity<?> getAsistencias(int idGrupo, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = "SELECT CASE WHEN i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado') THEN a.id_asistencia END AS id_asistencia, " +
                "CASE WHEN i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado') THEN a.id_inscripcion END AS id_inscripcion, " +
                "FORMAT(a.fecha_clase,'yyyy-MM-dd') AS fecha_clase, " +
                "CASE WHEN i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado') THEN a.estado_asistencia END AS estado_asistencia, " +
                "CASE WHEN i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado') THEN a.observaciones END AS observaciones " +
                "FROM dbo.asistencia a " +
                "INNER JOIN dbo.inscripcion i ON a.id_inscripcion = i.id_inscripcion " +
                "WHERE i.id_grupo = ? ORDER BY a.fecha_clase DESC, a.id_inscripcion";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }

    // [BÁSICO] Función/método registrarAsistencia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> registrarAsistencia(int idGrupo,
            // [BÁSICO] Prepara un valor llamado body; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            Map<String, Object> body, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (body == null) return ResponseEntity.badRequest().body(Map.of("mensaje", "Faltan datos de asistencia"));
        // [BÁSICO] Prepara un valor llamado fecha; se reutiliza en las instrucciones siguientes.
        String fecha = body.get("fecha") instanceof String f ? f : null;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object registrosObjeto = body.get("registros");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (fecha == null || !(registrosObjeto instanceof List<?> registros) || registros.isEmpty())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Fecha y registros son requeridos"));
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (java.time.LocalDate.parse(fecha).isAfter(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.badRequest().body(Map.of("mensaje", "No se admite asistencia de fechas futuras"));
        } catch (Exception ex) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Fecha no válida (AAAA-MM-DD)"));
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        bloquearGrupoAcademico(idGrupo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado fechaAdmitida; se reutiliza en las instrucciones siguientes.
        Integer fechaAdmitida=jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
            WHERE g.id_grupo=? AND CAST(? AS date) BETWEEN CAST(p.fecha_inicio AS date) AND CAST(p.fecha_fin AS date)
             AND (g.fecha_inicio IS NULL OR CAST(? AS date)>=CAST(g.fecha_inicio AS date))
             AND (g.fecha_fin IS NULL OR CAST(? AS date)<=CAST(g.fecha_fin AS date))
            """,Integer.class,idGrupo,fecha,fecha,fecha);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!grupoEditable(session,idGrupo)) return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente WHERE id_grupo=? AND fecha=CAST(? AS date) AND tipo=N'SUSPENDIDA'",Integer.class,idGrupo,fecha)>0)return ResponseEntity.badRequest().body(Map.of("mensaje","Sesión suspendida o trasladada: no se registran asistencias en esta fecha."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(fechaAdmitida==null||fechaAdmitida==0)return ResponseEntity.badRequest().body(Map.of("mensaje","La fecha no pertenece al periodo o al grupo."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado esperados; se reutiliza en las instrucciones siguientes.
        Set<Integer> esperados = new java.util.HashSet<>(jdbcTemplate.queryForList(
            "SELECT id_inscripcion FROM dbo.inscripcion WHERE id_grupo=? " +
            "AND estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')",
            Integer.class, idGrupo));
        // [BÁSICO] Prepara un valor llamado recibidos; se reutiliza en las instrucciones siguientes.
        Set<Integer> recibidos = new java.util.HashSet<>();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (esperados.isEmpty())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "No hay inscritos vigentes para pasar lista"));
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for (Object elemento : registros) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (!(elemento instanceof Map<?,?> reg))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.badRequest().body(Map.of("mensaje", "Cada asistencia debe ser un objeto válido"));
            // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
            Integer id = NumeroEntero.entre(reg.get("id_inscripcion"), 1, Integer.MAX_VALUE);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if (id == null || !(reg.get("estado") instanceof String estado)
                    || !Set.of("Presente", "Ausente", "Justificada").contains(estado)
                    || !esperados.contains(id) || !recibidos.add(id))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.badRequest().body(Map.of("mensaje", "Asistencia duplicada, ajena al grupo o inválida"));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!recibidos.equals(esperados))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje",
                "Debes registrar a todos los alumnos vigentes del grupo en esta fecha"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado finales; se reutiliza en las instrucciones siguientes.
        Integer finales = jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.calificacion c
            JOIN dbo.inscripcion i ON i.id_inscripcion=c.id_inscripcion
            WHERE i.id_grupo=?
            """, Integer.class, idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (finales != null && finales > 0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje",
                "Este grupo ya tiene calificaciones finales. Solicita revisión a Jefatura antes de modificar las asistencias."));
        // [BÁSICO] Prepara un valor llamado idUsuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Integer idUsuario = uid(session);
        // [BÁSICO] Prepara un valor llamado insertados; se reutiliza en las instrucciones siguientes.
        int insertados = 0, actualizados = 0;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for (Object elemento : registros) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Map<?,?> reg = (Map<?,?>) elemento;  
            // [BÁSICO] Prepara un valor llamado idInscripcion; se reutiliza en las instrucciones siguientes.
            int idInscripcion = NumeroEntero.entre(reg.get("id_inscripcion"), 1, Integer.MAX_VALUE);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,idInscripcion)>0)throw new IllegalArgumentException("La inscripción es evidencia de un crédito validado.");
            // [BÁSICO] Prepara un valor llamado estado; se reutiliza en las instrucciones siguientes.
            String estado = (String) reg.get("estado");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado existing; se reutiliza en las instrucciones siguientes.
            Integer existing = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dbo.asistencia WHERE id_inscripcion = ? AND fecha_clase = ?",
                Integer.class, idInscripcion, fecha);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(existing!=null&&existing>1)throw new IllegalArgumentException("Asistencias duplicadas; requiere conciliación por Jefatura.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (existing != null && existing > 0) {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
                jdbcTemplate.update(
                    "UPDATE dbo.asistencia SET estado_asistencia = ?, id_usuario_registro = ?, " +
                    "fecha_registro = SYSDATETIME() WHERE id_inscripcion = ? AND fecha_clase = ?",
                    estado, idUsuario, idInscripcion, fecha);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                actualizados++;
            } else {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
                jdbcTemplate.update(
                    "INSERT INTO dbo.asistencia (id_inscripcion, fecha_clase, estado_asistencia, " +
                    "id_usuario_registro, fecha_registro) VALUES (?, ?, ?, ?, SYSDATETIME())",
                    idInscripcion, fecha, estado, idUsuario);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                insertados++;
            }
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Asistencia registrada",
            "insertados", insertados, "actualizados", actualizados));
    }
    // [BÁSICO] Función/método getCalificaciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getCalificaciones; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validaci…
    public ResponseEntity<?> getCalificaciones(int idGrupo, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = "SELECT c.id_calificacion, c.id_inscripcion, c.calificacion, " +
                "c.faltas_manual, c.observaciones " +
                "FROM dbo.calificacion c " +
                "INNER JOIN dbo.inscripcion i ON c.id_inscripcion = i.id_inscripcion " +
                "WHERE i.id_grupo = ? AND i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }

    // [BÁSICO] Función/método plazoCerrado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado plazoCerrado; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean plazoCerrado(HttpSession s, int idGrupo) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!"maestro".equals(s.getAttribute("role"))) return false;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cerrado; se reutiliza en las instrucciones siguientes.
        Integer cerrado = jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.grupo
            WHERE id_grupo=? AND fecha_limite_calificaciones IS NOT NULL
              AND CAST(fecha_limite_calificaciones AS date) < ?
            """, Integer.class, idGrupo, java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return cerrado != null && cerrado > 0;
    }
    // [BÁSICO] Función/método plazoTerminado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> plazoTerminado() {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(409).body(Map.of("mensaje",
            "Terminó la fecha límite de calificaciones de este grupo. Solicita a Jefatura la corrección."));
    }
    // [BÁSICO] Función/método numero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private static double numero(Object v) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return v instanceof Number n ? Double.parseDouble(n.toString()) : Double.NaN;
    }

    // [BÁSICO] Función/método calificacionCalculada: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado calificacionCalculada; se reutiliza en las instrucciones siguientes.
    Integer calificacionCalculada(int idInscripcion, int idGrupo) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return calificacionCalculada(jdbcTemplate,idInscripcion,idGrupo);
    }
    // [BÁSICO] Función/método calificacionCalculada: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado calificacionCalculada; se reutiliza en las instrucciones siguientes.
    public static Integer calificacionCalculada(SqlRepository jdbcTemplate,int idInscripcion,int idGrupo) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (AsistenciaAcademica.tieneConflicto(jdbcTemplate,idInscripcion)) return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado rubrica; se reutiliza en las instrucciones siguientes.
        List<Map<String, Object>> rubrica = jdbcTemplate.queryForList(
            "SELECT id_rubrica, ponderacion, tipo_criterio FROM dbo.rubrica_departamento " +
            "WHERE id_grupo=? AND rubrica_activa=1 ORDER BY id_rubrica", idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (rubrica.isEmpty()) return null;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        double suma = 0, pesoTotal = 0;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (Map<String, Object> crit : rubrica) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            double peso = numero(crit.get("ponderacion"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if (!Double.isFinite(peso) || peso<0 || peso>100) return null;
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            pesoTotal += peso;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (peso==0) continue;  
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            double promedio;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if ("asistencia".equals(crit.get("tipo_criterio"))) {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado a; se reutiliza en las instrucciones siguientes.
                Map<String, Object> a = jdbcTemplate.queryForList("""
                    SELECT COUNT(DISTINCT CAST(a.fecha_clase AS date)) AS sesiones,
                           (SELECT COUNT(DISTINCT CAST(p.fecha_clase AS date)) FROM dbo.asistencia p
                            WHERE p.id_inscripcion=? AND p.estado_asistencia=N'Presente') AS presentes
                    FROM dbo.asistencia a JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion
                    WHERE i.id_grupo=?
                    """, idInscripcion, idGrupo).stream().findFirst().orElse(Map.of());
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                double sesiones = numero(a.get("sesiones"));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if (!(sesiones > 0)) return null;
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                promedio = Math.round(100.0 * numero(a.get("presentes")) / sesiones);
            } else {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado tareas; se reutiliza en las instrucciones siguientes.
                List<Map<String, Object>> tareas = jdbcTemplate.queryForList("""
                    SELECT ae.id_evaluable, ct.calificacion
                    FROM dbo.actividad_evaluable_departamento ae
                    LEFT JOIN dbo.calificacion_tarea ct
                      ON ct.id_evaluable=ae.id_evaluable AND ct.id_inscripcion=?
                    WHERE ae.id_grupo=? AND ae.id_rubrica=? AND ae.evaluable_activa=1
                    ORDER BY ae.id_evaluable
                    """, idInscripcion, idGrupo, crit.get("id_rubrica"));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if (tareas.isEmpty() || tareas.stream().anyMatch(t -> t.get("calificacion") == null)) return null;
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                double total = 0;
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                Set<Object> idsTareas = new java.util.HashSet<>();
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                for (Map<String, Object> t : tareas) {
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    double nota=numero(t.get("calificacion"));
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    if (!idsTareas.add(t.get("id_evaluable")) || !Double.isFinite(nota) || nota<0 || nota>100) return null;
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    total += nota;
                }
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                promedio = total / tareas.size();
            }
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            suma += promedio * peso / 100.0;
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return Math.abs(pesoTotal - 100.0) < 0.0001 ? (int) Math.round(suma) : null;
    }

    // [BÁSICO] Función/método resultadoValidado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado resultadoValidado; se reutiliza en las instrucciones siguientes.
    private boolean resultadoValidado(int idInscripcion) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbcTemplate.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante WHERE i.id_inscripcion=?",idInscripcion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i WHERE i.id_inscripcion=? AND i.estado_inscripcion=N'Acreditado'",Integer.class,idInscripcion)>0;
    }
    // [BÁSICO] Función/método guardarCalificacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> guardarCalificacion(int idInscripcion,
            // [BÁSICO] Prepara un valor llamado body; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            Map<String, Object> body, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado idGrupo; se reutiliza en las instrucciones siguientes.
        Integer idGrupo=jdbcTemplate.query(
            "SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion = ?",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs -> rs.next()?rs.getInt(1):null, idInscripcion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(idGrupo==null)return ResponseEntity.status(404).body(Map.of("mensaje","Inscripción no encontrada"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!esGrupoDelDocente(session,idGrupo))return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbcTemplate.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante WHERE i.id_inscripcion=?",idInscripcion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbcTemplate.queryForList("SELECT id_grupo FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!grupoEditable(session,idGrupo)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(resultadoValidado(idInscripcion))return ResponseEntity.status(409).body(Map.of("mensaje","Resultado validado por Secretaría. Requiere rectificación institucional."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado vigente; se reutiliza en las instrucciones siguientes.
        Integer vigente = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.inscripcion WHERE id_inscripcion=? AND id_grupo=? AND estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')",
            Integer.class, idInscripcion,idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (vigente == null || vigente != 1)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje", "La inscripción aún no está aceptada o no está vigente; no admite calificación"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (plazoCerrado(session, idGrupo)) return plazoTerminado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(body==null)return ResponseEntity.badRequest().body(Map.of("mensaje","Falta calificación"));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object calObj = body.get("calificacion");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (calObj == null)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "calificacion es requerida"));
        // [BÁSICO] Prepara un valor llamado calificacion; se reutiliza en las instrucciones siguientes.
        Integer calificacion = NumeroEntero.entre(calObj, 0, 100);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (calificacion == null)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La calificación debe ser un entero entre 0 y 100"));
        {
            // [BÁSICO] Prepara un valor llamado esperada; se reutiliza en las instrucciones siguientes.
            Integer esperada = calificacionCalculada(idInscripcion, idGrupo);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (esperada == null)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(422).body(Map.of("mensaje",
                    "Aún faltan evidencias (asistencias o notas de actividades) o la rúbrica no suma 100%."));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (!esperada.equals(calificacion))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(409).body(Map.of("mensaje",
                    "La calificación enviada (" + calificacion + ") no coincide con la calculada por la rúbrica (" + esperada + "). Actualiza la página."));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,idInscripcion)>0)return ResponseEntity.status(409).body(Map.of("mensaje","La calificación ya forma parte de un crédito validado."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado certificada; se reutiliza en las instrucciones siguientes.
        Integer certificada = jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.constancia co
            JOIN dbo.inscripcion i ON i.id_estudiante=co.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad
            WHERE i.id_inscripcion=? AND co.estado_constancia<>N'Cancelada'
                    AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=co.id_constancia)
        """,Integer.class,idInscripcion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(certificada != null && certificada > 0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","Existe una constancia vinculada; Secretaría debe revisar antes de cambiar la calificación"));
        // [BÁSICO] Prepara un valor llamado idUsuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Integer idUsuario = uid(session);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(body.get("observaciones")!=null && !(body.get("observaciones") instanceof String))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Observaciones debe ser texto"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(body.get("observaciones") instanceof String o && o.trim().length()>300)return ResponseEntity.badRequest().body(Map.of("mensaje","Observaciones: máximo 300 caracteres."));
        // [BÁSICO] Prepara un valor llamado observaciones; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String observaciones = body.get("observaciones") instanceof String o && !o.isBlank() ? o.trim() : null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado existing; se reutiliza en las instrucciones siguientes.
        Integer existing = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.calificacion WHERE id_inscripcion = ?",
            Integer.class, idInscripcion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(existing!=null && existing>1)return ResponseEntity.status(409).body(Map.of("mensaje","Calificaciones finales duplicadas; requiere revisión."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (existing != null && existing > 0) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbcTemplate.update(
                "UPDATE dbo.calificacion SET calificacion = ?, observaciones = ?, " +
                "id_usuario_registro = ?, fecha_registro = SYSDATETIME() WHERE id_inscripcion = ?",
                calificacion, observaciones, idUsuario, idInscripcion);
        } else {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbcTemplate.update(
                "INSERT INTO dbo.calificacion (id_inscripcion, calificacion, faltas_manual, " +
                "observaciones, id_usuario_registro, fecha_registro) VALUES (?,?,0,?,?,SYSDATETIME())",
                idInscripcion, calificacion, observaciones, idUsuario);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Calificación guardada correctamente"));
    }

    // [BÁSICO] Función/método getRubrica: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getRubrica; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, pe…
    public ResponseEntity<?> getRubrica(int idGrupo, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = "SELECT id_rubrica, nombre_criterio, ponderacion, tipo_criterio, descripcion " +
                "FROM dbo.rubrica_departamento WHERE id_grupo = ? AND rubrica_activa = 1 ORDER BY id_rubrica";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }

    // [BÁSICO] Función/método guardarRubrica: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> guardarRubrica(int idGrupo,
            // [BÁSICO] Prepara un valor llamado criterios; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            List<Map<String, Object>> criterios, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        // [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        List<RubricaEntrada.Criterio> filas;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        try { filas=RubricaEntrada.validar(criterios); }
        catch (IllegalArgumentException ex) { return ResponseEntity.badRequest().body(Map.of("mensaje",ex.getMessage())); }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        bloquearGrupoAcademico(idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!grupoEditable(session,idGrupo)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (plazoCerrado(session,idGrupo)) return plazoTerminado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (grupoTieneFinal(idGrupo)) return ResponseEntity.status(409).body(Map.of("mensaje","El grupo ya tiene calificaciones finales. Solicita revisión académica."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado anteriores; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> anteriores=jdbcTemplate.queryForList("""
            SELECT r.id_rubrica,r.tipo_criterio,r.ponderacion,
              (SELECT COUNT(*) FROM dbo.actividad_evaluable_departamento ae WHERE ae.id_rubrica=r.id_rubrica AND ae.evaluable_activa=1) AS evaluables,
              (SELECT COUNT(*) FROM dbo.actividad_evaluable_departamento ae JOIN dbo.calificacion_tarea ct ON ct.id_evaluable=ae.id_evaluable WHERE ae.id_rubrica=r.id_rubrica) AS notas
            FROM dbo.rubrica_departamento r WHERE r.id_grupo=? AND r.rubrica_activa=1
            """,idGrupo);
        // [BÁSICO] Prepara un valor llamado existentes; se reutiliza en las instrucciones siguientes.
        Map<Integer,Map<String,Object>> existentes=new java.util.HashMap<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (var anterior:anteriores) existentes.put(((Number)anterior.get("id_rubrica")).intValue(),anterior);
        // [BÁSICO] Prepara un valor llamado solicitados; se reutiliza en las instrucciones siguientes.
        Map<Integer,RubricaEntrada.Criterio> solicitados=new java.util.HashMap<>();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (var c:filas) if (c.id()!=null) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if (!existentes.containsKey(c.id())) return ResponseEntity.badRequest().body(Map.of("mensaje","El criterio no pertenece a la rúbrica activa de este grupo."));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            solicitados.put(c.id(),c);
        }
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (var e:existentes.entrySet()) {
            // [BÁSICO] Prepara un valor llamado previo; se reutiliza en las instrucciones siguientes.
            var previo=e.getValue(); var nuevo=solicitados.get(e.getKey());
            // [BÁSICO] Prepara un valor llamado evaluables; se reutiliza en las instrucciones siguientes.
            boolean evaluables=((Number)previo.get("evaluables")).intValue()>0;
            // [BÁSICO] Prepara un valor llamado notas; se reutiliza en las instrucciones siguientes.
            boolean notas=((Number)previo.get("notas")).intValue()>0;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if ((evaluables||notas) && (nuevo==null || !nuevo.tipo().equals(previo.get("tipo_criterio"))))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(409).body(Map.of("mensaje","Un criterio con evaluables o notas no puede eliminarse ni cambiar de tipo."));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (notas && nuevo.peso()!=((Number)previo.get("ponderacion")).doubleValue())
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(409).body(Map.of("mensaje","No se puede cambiar el peso de un criterio con notas sin revisión académica."));
        }
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (var c:filas) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (c.id()!=null) jdbcTemplate.update("""
                UPDATE dbo.rubrica_departamento SET nombre_criterio=?,ponderacion=?,tipo_criterio=?,descripcion=?
                WHERE id_rubrica=? AND id_grupo=? AND rubrica_activa=1
                """,c.nombre(),c.peso(),c.tipo(),c.descripcion(),c.id(),idGrupo);
            else jdbcTemplate.update("""
                INSERT INTO dbo.rubrica_departamento(id_grupo,nombre_criterio,ponderacion,tipo_criterio,descripcion)
                VALUES(?,?,?,?,?)
                """,idGrupo,c.nombre(),c.peso(),c.tipo(),c.descripcion());
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (Integer anterior:existentes.keySet()) if (!solicitados.containsKey(anterior))
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbcTemplate.update("UPDATE dbo.rubrica_departamento SET rubrica_activa=0 WHERE id_rubrica=? AND id_grupo=?",anterior,idGrupo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado total; se reutil…
        Integer total=jdbcTemplate.queryForObject("SELECT CASE WHEN COUNT(*)=COUNT(CASE WHEN ponderacion BETWEEN 0 AND 100 THEN 1 END) THEN COUNT(*) ELSE -1 END FROM dbo.rubrica_departamento WHERE id_grupo=? AND rubrica_activa=1",Integer.class,idGrupo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        java.math.BigDecimal peso=jdbcTemplate.queryForObject("SELECT SUM(ponderacion) FROM dbo.rubrica_departamento WHERE id_grupo=? AND rubrica_activa=1",java.math.BigDecimal.class,idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!Integer.valueOf(filas.size()).equals(total) || peso==null || peso.compareTo(java.math.BigDecimal.valueOf(100))!=0)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalStateException("La rúbrica almacenada no coincide con la solicitada; se revierte el cambio.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Rúbrica guardada correctamente"));
    }
    // [BÁSICO] Función/método getEvaluables: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getEvaluables; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesi…
    public ResponseEntity<?> getEvaluables(int idGrupo, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = "SELECT id_evaluable, id_grupo, id_rubrica, nombre_evaluable, ponderacion, " +
                "FORMAT(fecha_entrega,'yyyy-MM-dd') AS fecha_entrega, descripcion " +
                "FROM dbo.actividad_evaluable_departamento " +
                "WHERE id_grupo = ? AND evaluable_activa = 1 ORDER BY id_evaluable";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }
    // [BÁSICO] Función/método grupoEditable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado grupoEditable; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean grupoEditable(HttpSession session,int grupo) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esGrupoDelDocente(session,grupo)) return false;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return Integer.valueOf(1).equals(jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE g.id_grupo=? AND g.estado_grupo=N'Activo' AND p.periodo_actual=1 AND p.periodo_activo=1",Integer.class,grupo));
    }
    // [BÁSICO] Función/método bloquearGrupoAcademico: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado bloquearGrupoAcademico; se reutiliza en las instrucciones siguientes.
    private void bloquearGrupoAcademico(int grupo) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbcTemplate.queryForList("SELECT id_grupo FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",grupo);
    }
    // [BÁSICO] Función/método grupoTieneFinal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/…
    private boolean grupoTieneFinal(int grupo){return jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.calificacion c JOIN dbo.inscripcion i ON i.id_inscripcion=c.id_inscripcion WHERE i.id_grupo=?",Integer.class,grupo)>0;}
    // [BÁSICO] Función/método crearEvaluable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> crearEvaluable(int idGrupo,
            // [BÁSICO] Prepara un valor llamado body; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            Map<String, Object> body, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (body == null) return ResponseEntity.badRequest().body(Map.of("mensaje", "Faltan datos de la actividad"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        bloquearGrupoAcademico(idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!grupoEditable(session,idGrupo)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (plazoCerrado(session,idGrupo)) return plazoTerminado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(grupoTieneFinal(idGrupo))return ResponseEntity.status(409).body(Map.of("mensaje","El grupo ya tiene notas finales; no puede cambiar sus evaluables."));
        // [BÁSICO] Prepara un valor llamado nombre; se reutiliza en las instrucciones siguientes.
        String nombre = body.get("nombre_evaluable") instanceof String s ? s.trim() : null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (nombre == null || nombre.isBlank() || nombre.length() > 150)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "nombre_evaluable es requerido"));
        // [BÁSICO] Prepara un valor llamado idRubrica; se reutiliza en las instrucciones siguientes.
        Integer idRubrica = NumeroEntero.entre(body.get("id_rubrica"), 1, Integer.MAX_VALUE);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idRubrica == null) return ResponseEntity.badRequest().body(Map.of("mensaje", "Selecciona un criterio de rúbrica"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado validaCriterio; se reutiliza en las instrucciones siguientes.
        Integer validaCriterio = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.rubrica_departamento WHERE id_rubrica=? AND id_grupo=? AND rubrica_activa=1 AND tipo_criterio<>N'asistencia'",
            Integer.class,idRubrica,idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (validaCriterio == null || validaCriterio != 1)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "El criterio no pertenece a este grupo o es de asistencia"));
        // [BÁSICO] Prepara un valor llamado fechaEntrega; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String fechaEntrega = body.get("fecha_entrega") instanceof String s && !s.isBlank() ? s.trim() : null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (fechaEntrega != null) {
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try { java.time.LocalDate.parse(fechaEntrega); }
            catch (Exception ex) { return ResponseEntity.badRequest().body(Map.of("mensaje", "Fecha de entrega no válida (AAAA-MM-DD)")); }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(fechaEntrega!=null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado dentro; se reutiliza en las instrucciones siguientes.
            Integer dentro=jdbcTemplate.queryForObject("""
                SELECT COUNT(*) FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
                WHERE g.id_grupo=? AND CAST(? AS date) BETWEEN CAST(COALESCE(g.fecha_inicio,p.fecha_inicio) AS date) AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)
                """,Integer.class,idGrupo,fechaEntrega);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!Integer.valueOf(1).equals(dentro))return ResponseEntity.badRequest().body(Map.of("mensaje","La fecha de entrega debe estar dentro de las fechas del grupo."));
        }
        // [BÁSICO] Prepara un valor llamado descripcion; se reutiliza en las instrucciones siguientes.
        String descripcion = body.get("descripcion") instanceof String s ? s : null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado newId; se reutiliza en las instrucciones siguientes.
        Integer newId = jdbcTemplate.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.actividad_evaluable_departamento(id_grupo,id_rubrica,nombre_evaluable,descripcion,fecha_entrega,ponderacion)
            OUTPUT INSERTED.id_evaluable INTO @nuevos VALUES(?,?,?,?,?,0);
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Integer.class,idGrupo,idRubrica,nombre,descripcion,fechaEntrega);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Actividad evaluable creada", "id_evaluable", newId != null ? newId : 0));
    }
    // [BÁSICO] Función/método eliminarEvaluable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> eliminarEvaluable(int idEvaluable, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado idGrupo; se reutiliza en las instrucciones siguientes.
        Integer idGrupo;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            idGrupo = jdbcTemplate.queryForObject(
                "SELECT id_grupo FROM dbo.actividad_evaluable_departamento WHERE id_evaluable = ?",
                Integer.class, idEvaluable);
        } catch (org.springframework.dao.EmptyResultDataAccessException e) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Actividad no encontrada"));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (idGrupo == null || !esGrupoDelDocente(session, idGrupo)) return denegado();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        bloquearGrupoAcademico(idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!grupoEditable(session,idGrupo)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (plazoCerrado(session,idGrupo)) return plazoTerminado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(grupoTieneFinal(idGrupo))return ResponseEntity.status(409).body(Map.of("mensaje","El grupo ya tiene notas finales; no puede cambiar sus evaluables."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado evaluaciones; se reutiliza en las instrucciones siguientes.
        Integer evaluaciones = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.calificacion_tarea WHERE id_evaluable=?",
            Integer.class, idEvaluable);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (evaluaciones != null && evaluaciones > 0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje",
                "Esta actividad ya tiene notas. Se conserva para no alterar el cálculo; solicita revisión antes de darla de baja."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbcTemplate.update(
            "UPDATE dbo.actividad_evaluable_departamento SET evaluable_activa = 0 WHERE id_evaluable = ?",
            idEvaluable);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Actividad evaluable desactivada"));
    }

    // [BÁSICO] Función/método getAllCalificacionesTarea: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getAllCalificacionesTarea; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede interv…
    public ResponseEntity<?> getAllCalificacionesTarea(int idGrupo, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = "SELECT ct.id_evaluable, ct.id_inscripcion, ct.calificacion " +
                "FROM dbo.calificacion_tarea ct " +
                "INNER JOIN dbo.actividad_evaluable_departamento ae ON ct.id_evaluable = ae.id_evaluable " +
                "WHERE ae.id_grupo = ? AND ae.evaluable_activa = 1";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }

    // [BÁSICO] Función/método guardarCalificacionesTarea: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> guardarCalificacionesTarea(int idEvaluable,
            // [BÁSICO] Prepara un valor llamado registros; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            List<Map<String, Object>> registros, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado idGrupo; se reutiliza en las instrucciones siguientes.
        Integer idGrupo;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            idGrupo = jdbcTemplate.queryForObject(
                "SELECT id_grupo FROM dbo.actividad_evaluable_departamento WHERE id_evaluable = ?",
                Integer.class, idEvaluable);
        } catch (org.springframework.dao.EmptyResultDataAccessException e) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Actividad no encontrada"));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (idGrupo == null || !esGrupoDelDocente(session, idGrupo)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (plazoCerrado(session, idGrupo)) return plazoTerminado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (registros == null || registros.isEmpty())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Se requieren registros"));
        // [BÁSICO] Prepara un valor llamado idsOrdenados; se reutiliza en las instrucciones siguientes.
        Set<Integer> idsOrdenados=new java.util.TreeSet<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (Map<String,Object> reg:registros) {
            // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
            Integer id=reg==null?null:NumeroEntero.entre(reg.get("id_inscripcion"),1,Integer.MAX_VALUE);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (id==null || !idsOrdenados.add(id) || NumeroEntero.entre(reg.get("calificacion"),0,100)==null)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.badRequest().body(Map.of("mensaje","Registro inválido o duplicado."));
        }
        // [BÁSICO] Prepara un valor llamado alumnos; se reutiliza en las instrucciones siguientes.
        Set<Integer> alumnos=new java.util.TreeSet<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(Integer inscripcion:idsOrdenados){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado alumno; se reuti…
            Integer alumno=jdbcTemplate.query("SELECT id_estudiante FROM dbo.inscripcion WHERE id_grupo=? AND id_inscripcion=?",rs->rs.next()?rs.getInt(1):null,idGrupo,inscripcion);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(alumno==null)return ResponseEntity.badRequest().body(Map.of("mensaje","La inscripción no corresponde al grupo."));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            alumnos.add(alumno);
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Recorre, transforma o filtra una colecció…
        for (Integer alumno:alumnos) jdbcTemplate.queryForList("SELECT id_estudiante FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",alumno);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        bloquearGrupoAcademico(idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!grupoEditable(session,idGrupo)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (plazoCerrado(session,idGrupo)) return plazoTerminado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado evaluableActivo; se reutiliza en las instrucciones siguientes.
        Integer evaluableActivo=jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.actividad_evaluable_departamento ae JOIN dbo.rubrica_departamento r ON r.id_rubrica=ae.id_rubrica AND r.id_grupo=ae.id_grupo
            WHERE ae.id_evaluable=? AND ae.id_grupo=? AND ae.evaluable_activa=1 AND r.rubrica_activa=1 AND r.tipo_criterio=N'actividades'
            """,Integer.class,idEvaluable,idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!Integer.valueOf(1).equals(evaluableActivo)) return ResponseEntity.status(409).body(Map.of("mensaje","El evaluable o su criterio no está activo."));
        // [BÁSICO] Prepara un valor llamado inscripcionesProcesadas; se reutiliza en las instrucciones siguientes.
        Set<Integer> inscripcionesProcesadas = new java.util.HashSet<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (Map<String, Object> reg : registros) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(reg==null)return ResponseEntity.badRequest().body(Map.of("mensaje","Registro vacío."));
            // [BÁSICO] Prepara un valor llamado inscripcion; se reutiliza en las instrucciones siguientes.
            Integer inscripcion = NumeroEntero.entre(reg.get("id_inscripcion"), 1, Integer.MAX_VALUE);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (inscripcion == null || !inscripcionesProcesadas.add(inscripcion)
                    || NumeroEntero.entre(reg.get("calificacion"), 0, 100) == null)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.badRequest().body(Map.of("mensaje",
                    "Calificación no entera, inscripción inválida o estudiante duplicado en el lote."));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado asignada; se reutiliza en las instrucciones siguientes.
            Integer asignada = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dbo.inscripcion WHERE id_inscripcion=? AND id_grupo=? AND estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')",
                Integer.class,inscripcion,idGrupo);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(asignada==null || asignada!=1)return ResponseEntity.badRequest().body(
                Map.of("mensaje","La inscripción no corresponde a un estudiante vigente de este grupo"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(resultadoValidado(inscripcion))return ResponseEntity.status(409).body(Map.of("mensaje","El resultado ya fue validado por Secretaría."));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.calificacion WHERE id_inscripcion=?",Integer.class,inscripcion)>0)return ResponseEntity.status(409).body(Map.of("mensaje","Ya existe nota final; requiere revisión antes de editar tareas."));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,inscripcion)>0)return ResponseEntity.status(409).body(Map.of("mensaje","La inscripción ya es evidencia de un crédito validado."));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado constancia; se reutiliza en las instrucciones siguientes.
            Integer constancia = jdbcTemplate.queryForObject("""
                SELECT COUNT(*) FROM dbo.constancia co
                JOIN dbo.inscripcion i ON i.id_estudiante=co.id_estudiante
                JOIN dbo.grupo g ON g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad
                WHERE i.id_inscripcion=? AND co.estado_constancia<>N'Cancelada'
                    AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=co.id_constancia)
            """,Integer.class,inscripcion);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(constancia!=null&&constancia>0)return ResponseEntity.status(409).body(
                Map.of("mensaje","El estudiante ya tiene una constancia asociada; no se permite modificar su calificación"));
        }
        // [BÁSICO] Prepara un valor llamado idUsuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Integer idUsuario = uid(session);
        // [BÁSICO] Prepara un valor llamado insertados; se reutiliza en las instrucciones siguientes.
        int insertados = 0, actualizados = 0;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (Map<String, Object> reg : registros) {
            // [BÁSICO] Prepara un valor llamado idInscripcion; se reutiliza en las instrucciones siguientes.
            int idInscripcion = NumeroEntero.entre(reg.get("id_inscripcion"), 1, Integer.MAX_VALUE);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,idInscripcion)>0)throw new IllegalArgumentException("La inscripción es evidencia de un crédito validado.");
            // [BÁSICO] Prepara un valor llamado calificacion; se reutiliza en las instrucciones siguientes.
            int calificacion = NumeroEntero.entre(reg.get("calificacion"), 0, 100);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado certificada; se reutiliza en las instrucciones siguientes.
            Integer certificada = jdbcTemplate.queryForObject("""
                SELECT COUNT(*) FROM dbo.constancia co
                JOIN dbo.inscripcion i ON i.id_estudiante=co.id_estudiante
                JOIN dbo.grupo g ON g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad
                WHERE i.id_inscripcion=? AND co.estado_constancia<>N'Cancelada'
                    AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=co.id_constancia)
            """, Integer.class,idInscripcion);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(certificada != null && certificada > 0) {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Existe una constancia vinculada: no se pueden alterar calificaciones académicas");
            }
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado existing; se reutiliza en las instrucciones siguientes.
            Integer existing = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dbo.calificacion_tarea WHERE id_evaluable = ? AND id_inscripcion = ?",
                Integer.class, idEvaluable, idInscripcion);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(existing!=null && existing>1)throw new IllegalArgumentException("Notas de tarea duplicadas; requiere revisión.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (existing != null && existing > 0) {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
                jdbcTemplate.update(
                    "UPDATE dbo.calificacion_tarea SET calificacion = ?, id_usuario_registro = ?, " +
                    "fecha_registro = SYSDATETIME() WHERE id_evaluable = ? AND id_inscripcion = ?",
                    calificacion, idUsuario, idEvaluable, idInscripcion);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                actualizados++;
            } else {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
                jdbcTemplate.update(
                    "INSERT INTO dbo.calificacion_tarea (id_evaluable, id_inscripcion, calificacion, id_usuario_registro) " +
                    "VALUES (?, ?, ?, ?)", idEvaluable, idInscripcion, calificacion, idUsuario);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                insertados++;
            }
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Calificaciones guardadas",
            "insertados", insertados, "actualizados", actualizados));
    }
}
