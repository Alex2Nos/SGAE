/*
 * GUÍA SGCC UI13.39 | Servicio de Gestión docente: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/maestros/MaestroService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: MaestroService, autorizado, denegado, uid, getEmpleadoId, esGrupoDelDocente, getMisGrupos, conProgramacion, inventarioGrupo.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/maestros/MaestroService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: MaestroService, autorizado, denegado, uid, getEmpleadoId, esGrupoDelDocente, getMisGrupos, conProgramacion, inventarioGrupo, getAlumnos, getAsistencias, getCalificaciones, plazoCerrado, plazoTerminado, numero, calificacionCalculada, resultadoValidado, getRubrica (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: I07, I12, I13 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/maestros/MaestroService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.maestros;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import sgcc.comun.persistencia.SqlRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Set;
import sgcc.comun.validacion.NumeroEntero;

@Service
public class MaestroService {

    private final SqlRepository jdbcTemplate;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository jdbcTemplate.
    public MaestroService(SqlRepository jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }
    // GUÍA: Comprueba el rol de la sesión antes de permitir el flujo correspondiente.
    // Entradas: HttpSession s.
    private boolean autorizado(HttpSession s) {
        String rol = (String) s.getAttribute("role");
        return "maestro".equals(rol) || "departamento".equals(rol);
    }
    // GUÍA: Auxiliar de denegado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> denegado() {
        return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso restringido al docente o Jefe de Departamento"));
    }
    // GUÍA: Obtiene el identificador de usuario guardado en la sesión; no toma un usuario enviado arbitrariamente por el navegador.
    // Entradas: HttpSession s.
    private Integer uid(HttpSession s) {
        Object id = s.getAttribute("userId");
        return id instanceof Number n ? n.intValue() : null;
    }
    // GUÍA: Consulta o preparación de obtener empleado identificador. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: empleado.
    // Entradas: HttpSession s.
    private Integer getEmpleadoId(HttpSession s) {
        Integer idUsuario = uid(s);
        if (idUsuario == null) return null;
        try {
            return jdbcTemplate.queryForObject(
                "SELECT id_empleado FROM dbo.empleado WHERE id_usuario = ? AND EstadoEmpleado=N'Activo'",
                Integer.class, idUsuario);
        } catch (org.springframework.dao.EmptyResultDataAccessException e) {
            return null;
        }
    }
    // GUÍA: Comprueba mediante SQL si el grupo pertenece al docente autenticado y activo.
    // Tablas SQL citadas: grupo.
    // Entradas: HttpSession s, int idGrupo.
    private boolean esGrupoDelDocente(HttpSession s, int idGrupo) {
        String rol = (String) s.getAttribute("role");
        if ("departamento".equals(rol)) return true;
        Integer idEmpleado = getEmpleadoId(s);
        if (idEmpleado == null) return false;
        try {
            Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dbo.grupo WHERE id_grupo = ? AND id_empleado = ?",
                Integer.class, idGrupo, idEmpleado);
            return count != null && count > 0;
        } catch (org.springframework.dao.EmptyResultDataAccessException e) {
            return false;
        }
    }
    // GUÍA: Consulta o preparación de obtener mis grupos. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: inscripcion, grupo, actividad, empleado, lugar.
    // Entradas: HttpSession session.
    public ResponseEntity<?> getMisGrupos(HttpSession session) {
        if (!autorizado(session)) return denegado();
        String rol = (String) session.getAttribute("role");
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
        if ("maestro".equals(rol)) {
            Integer idEmpleado = getEmpleadoId(session);
            if (idEmpleado == null) return ResponseEntity.ok(List.of());
            sql += " AND g.id_empleado = ?";
            return ResponseEntity.ok(conProgramacion(jdbcTemplate.queryForList(sql, idEmpleado)));
        }
        return ResponseEntity.ok(conProgramacion(jdbcTemplate.queryForList(sql)));
    }
    // UI5: los avisos de programación se muestran a los docentes de sus grupos.
    // GUÍA: Auxiliar de con programacion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: List<Map<String, Object>> filas.
    private List<Map<String,Object>> conProgramacion(List<Map<String,Object>> filas){for(var g:filas){int id=((Number)g.get("id_grupo")).intValue();g.put("ajustes",sgcc.modulos.jefatura.ProgramacionService.proximas(jdbcTemplate,id));g.put("avisosHorario",sgcc.modulos.jefatura.ProgramacionService.avisosDocente(jdbcTemplate,id));}return filas;}

    /** Inventario filtrado por la disciplina de un grupo asignado; no permite movimientos. */
    // GUÍA: Auxiliar de inventario grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: inventario_articulo, grupo, actividad.
    // Entradas: int idGrupo, HttpSession session.
    public ResponseEntity<?> inventarioGrupo(int idGrupo, HttpSession session) {
        if (!autorizado(session) || !esGrupoDelDocente(session, idGrupo)) return denegado();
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
    // GUÍA: Consulta o preparación de obtener alumnos. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: inscripcion, estudiante, carrera.
    // Entradas: int idGrupo, HttpSession session.
    public ResponseEntity<?> getAlumnos(int idGrupo, HttpSession session) {
        if (!autorizado(session)) return denegado();
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        String sql = "SELECT i.id_inscripcion, e.numero_control, " +
                "LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,' ',ISNULL(e.primerApellidoLegalEstudiante,''),' ',ISNULL(e.segundoApellidoLegalEstudiante,'')))) AS nombre, " +
                "ISNULL(c.nombre_carrera,'Sin carrera') AS carrera, " +
                "i.estado_inscripcion " +
                "FROM dbo.inscripcion i " +
                "INNER JOIN dbo.estudiante e ON i.id_estudiante = e.id_estudiante " +
                "LEFT JOIN dbo.carrera c ON e.id_carrera = c.clave_carrera " +
                "WHERE i.id_grupo = ? AND i.estado_inscripcion IN (N'Inscrito',N'Activo',N'Acreditado')";
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }
    // GUÍA: Consulta o preparación de obtener asistencias. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: asistencia, inscripcion.
    // Entradas: int idGrupo, HttpSession session.
    public ResponseEntity<?> getAsistencias(int idGrupo, HttpSession session) {
        if (!autorizado(session)) return denegado();
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        String sql = "SELECT CASE WHEN i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado') THEN a.id_asistencia END AS id_asistencia, " +
                "CASE WHEN i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado') THEN a.id_inscripcion END AS id_inscripcion, " +
                "FORMAT(a.fecha_clase,'yyyy-MM-dd') AS fecha_clase, " +
                "CASE WHEN i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado') THEN a.estado_asistencia END AS estado_asistencia, " +
                "CASE WHEN i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado') THEN a.observaciones END AS observaciones " +
                "FROM dbo.asistencia a " +
                "INNER JOIN dbo.inscripcion i ON a.id_inscripcion = i.id_inscripcion " +
                "WHERE i.id_grupo = ? ORDER BY a.fecha_clase DESC, a.id_inscripcion";
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }

    // GUÍA: Operación de registrar asistencia. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int idGrupo, Map<String, Object> body, HttpSession session.
    @Transactional
    public ResponseEntity<?> registrarAsistencia(int idGrupo,
            Map<String, Object> body, HttpSession session) {
        if (!autorizado(session)) return denegado();
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        if (body == null) return ResponseEntity.badRequest().body(Map.of("mensaje", "Faltan datos de asistencia"));
        String fecha = body.get("fecha") instanceof String f ? f : null;
        // El JSON externo no es confiable: evitar ClassCastException/500 cuando
        // "registros" no sea una lista de objetos. Se valida cada elemento antes de escribir.
        Object registrosObjeto = body.get("registros");
        if (fecha == null || !(registrosObjeto instanceof List<?> registros) || registros.isEmpty())
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Fecha y registros son requeridos"));
        try {
            if (java.time.LocalDate.parse(fecha).isAfter(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))))
                return ResponseEntity.badRequest().body(Map.of("mensaje", "No se admite asistencia de fechas futuras"));
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Fecha no válida (AAAA-MM-DD)"));
        }
        // V20.30.5: adquirir el bloqueo real de la fila antes de revalidar autorización.
        bloquearGrupoAcademico(idGrupo);
        // V20.30.1: rango académico de la sesión, con bloqueo de grupo para coordinar el cierre.
        Integer fechaAdmitida=jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
            WHERE g.id_grupo=? AND CAST(? AS date) BETWEEN CAST(p.fecha_inicio AS date) AND CAST(p.fecha_fin AS date)
             AND (g.fecha_inicio IS NULL OR CAST(? AS date)>=CAST(g.fecha_inicio AS date))
             AND (g.fecha_fin IS NULL OR CAST(? AS date)<=CAST(g.fecha_fin AS date))
            """,Integer.class,idGrupo,fecha,fecha,fecha);
        if (!grupoEditable(session,idGrupo)) return denegado();
        if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente WHERE id_grupo=? AND fecha=CAST(? AS date) AND tipo=N'SUSPENDIDA'",Integer.class,idGrupo,fecha)>0)return ResponseEntity.badRequest().body(Map.of("mensaje","Sesión suspendida o trasladada: no se registran asistencias en esta fecha."));
        if(fechaAdmitida==null||fechaAdmitida==0)return ResponseEntity.badRequest().body(Map.of("mensaje","La fecha no pertenece al periodo o al grupo."));
        // Una sesión debe tener una fila por CADA inscrito vigente. Un lote parcial
        // inflaría la asistencia de quienes sí fueron capturados y sesgaría la acreditación.
        Set<Integer> esperados = new java.util.HashSet<>(jdbcTemplate.queryForList(
            "SELECT id_inscripcion FROM dbo.inscripcion WHERE id_grupo=? " +
            "AND estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')",
            Integer.class, idGrupo));
        Set<Integer> recibidos = new java.util.HashSet<>();
        if (esperados.isEmpty())
            return ResponseEntity.badRequest().body(Map.of("mensaje", "No hay inscritos vigentes para pasar lista"));
        for (Object elemento : registros) {
            if (!(elemento instanceof Map<?,?> reg))
                return ResponseEntity.badRequest().body(Map.of("mensaje", "Cada asistencia debe ser un objeto válido"));
            Integer id = NumeroEntero.entre(reg.get("id_inscripcion"), 1, Integer.MAX_VALUE);
            if (id == null || !(reg.get("estado") instanceof String estado)
                    || !Set.of("Presente", "Ausente", "Justificada").contains(estado)
                    || !esperados.contains(id) || !recibidos.add(id))
                return ResponseEntity.badRequest().body(Map.of("mensaje", "Asistencia duplicada, ajena al grupo o inválida"));
        }
        if (!recibidos.equals(esperados))
            return ResponseEntity.badRequest().body(Map.of("mensaje",
                "Debes registrar a todos los alumnos vigentes del grupo en esta fecha"));
        // SGCC V20.3.2: al tener alguna calificación final, cambiar una fecha
        // modifica el denominador de asistencia de TODO el grupo, no solo
        // del alumno editado. Bloquear el pase de lista hasta revisión académica.
        Integer finales = jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.calificacion c
            JOIN dbo.inscripcion i ON i.id_inscripcion=c.id_inscripcion
            WHERE i.id_grupo=?
            """, Integer.class, idGrupo);
        if (finales != null && finales > 0)
            return ResponseEntity.status(409).body(Map.of("mensaje",
                "Este grupo ya tiene calificaciones finales. Solicita revisión a Jefatura antes de modificar las asistencias."));
        Integer idUsuario = uid(session);
        int insertados = 0, actualizados = 0;
        for (Object elemento : registros) {
            Map<?,?> reg = (Map<?,?>) elemento; // comprobado en el paso de validación
            int idInscripcion = NumeroEntero.entre(reg.get("id_inscripcion"), 1, Integer.MAX_VALUE);
            if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,idInscripcion)>0)throw new IllegalArgumentException("La inscripción es evidencia de un crédito validado.");
            String estado = (String) reg.get("estado");
            Integer existing = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dbo.asistencia WHERE id_inscripcion = ? AND fecha_clase = ?",
                Integer.class, idInscripcion, fecha);
            if(existing!=null&&existing>1)throw new IllegalArgumentException("Asistencias duplicadas; requiere conciliación por Jefatura.");
            if (existing != null && existing > 0) {
                jdbcTemplate.update(
                    "UPDATE dbo.asistencia SET estado_asistencia = ?, id_usuario_registro = ?, " +
                    "fecha_registro = SYSDATETIME() WHERE id_inscripcion = ? AND fecha_clase = ?",
                    estado, idUsuario, idInscripcion, fecha);
                actualizados++;
            } else {
                jdbcTemplate.update(
                    "INSERT INTO dbo.asistencia (id_inscripcion, fecha_clase, estado_asistencia, " +
                    "id_usuario_registro, fecha_registro) VALUES (?, ?, ?, ?, SYSDATETIME())",
                    idInscripcion, fecha, estado, idUsuario);
                insertados++;
            }
        }
        return ResponseEntity.ok(Map.of("mensaje", "Asistencia registrada",
            "insertados", insertados, "actualizados", actualizados));
    }
    // GUÍA: Consulta o preparación de obtener calificaciones. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: calificacion, inscripcion.
    // Entradas: int idGrupo, HttpSession session.
    public ResponseEntity<?> getCalificaciones(int idGrupo, HttpSession session) {
        if (!autorizado(session)) return denegado();
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        String sql = "SELECT c.id_calificacion, c.id_inscripcion, c.calificacion, " +
                "c.faltas_manual, c.observaciones " +
                "FROM dbo.calificacion c " +
                "INNER JOIN dbo.inscripcion i ON c.id_inscripcion = i.id_inscripcion " +
                "WHERE i.id_grupo = ? AND i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')";
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }

    /**
     * El docente no puede capturar ni cambiar calificaciones después de la fecha
     * límite del grupo (grupo.fecha_limite_calificaciones). Jefatura sí puede.
     */
    // GUÍA: Auxiliar de plazo cerrado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo.
    // Entradas: HttpSession s, int idGrupo.
    private boolean plazoCerrado(HttpSession s, int idGrupo) {
        if (!"maestro".equals(s.getAttribute("role"))) return false;
        Integer cerrado = jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.grupo
            WHERE id_grupo=? AND fecha_limite_calificaciones IS NOT NULL
              AND CAST(fecha_limite_calificaciones AS date) < ?
            """, Integer.class, idGrupo, java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
        return cerrado != null && cerrado > 0;
    }
    // GUÍA: Auxiliar de plazo terminado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> plazoTerminado() {
        return ResponseEntity.status(409).body(Map.of("mensaje",
            "Terminó la fecha límite de calificaciones de este grupo. Solicita a Jefatura la corrección."));
    }
    // GUÍA: Auxiliar de numero: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object v.
    private static double numero(Object v) {
        // Solo para el cálculo ponderado (la captura sigue validándose como entero con NumeroEntero).
        return v instanceof Number n ? Double.parseDouble(n.toString()) : Double.NaN;
    }

    /**
     * Misma regla que calificaciones.js: promedio ponderado de la rúbrica activa
     * (asistencia = % de sesiones del grupo con "Presente"; actividades = promedio
     * de sus evaluables activos). Devuelve null si falta alguna evidencia o la
     * rúbrica no suma 100.
     */
    // GUÍA: Auxiliar de calificacion calculada: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int idInscripcion, int idGrupo.
    Integer calificacionCalculada(int idInscripcion, int idGrupo) {
        return calificacionCalculada(jdbcTemplate,idInscripcion,idGrupo);
    }
    // GUÍA: Auxiliar de calificacion calculada: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: rubrica_departamento, asistencia, inscripcion, actividad_evaluable_departamento, calificacion_tarea.
    // Entradas: SqlRepository jdbcTemplate, int idInscripcion, int idGrupo.
    public static Integer calificacionCalculada(SqlRepository jdbcTemplate,int idInscripcion,int idGrupo) {
        if (AsistenciaAcademica.tieneConflicto(jdbcTemplate,idInscripcion)) return null;
        List<Map<String, Object>> rubrica = jdbcTemplate.queryForList(
            "SELECT id_rubrica, ponderacion, tipo_criterio FROM dbo.rubrica_departamento " +
            "WHERE id_grupo=? AND rubrica_activa=1 ORDER BY id_rubrica", idGrupo);
        if (rubrica.isEmpty()) return null;
        double suma = 0, pesoTotal = 0;
        for (Map<String, Object> crit : rubrica) {
            double peso = numero(crit.get("ponderacion"));
            if (!Double.isFinite(peso) || peso<0 || peso>100) return null;
            pesoTotal += peso;
            if (peso==0) continue; // Criterio sin peso: no requiere evidencias.
            double promedio;
            if ("asistencia".equals(crit.get("tipo_criterio"))) {
                Map<String, Object> a = jdbcTemplate.queryForList("""
                    SELECT COUNT(DISTINCT CAST(a.fecha_clase AS date)) AS sesiones,
                           (SELECT COUNT(DISTINCT CAST(p.fecha_clase AS date)) FROM dbo.asistencia p
                            WHERE p.id_inscripcion=? AND p.estado_asistencia=N'Presente') AS presentes
                    FROM dbo.asistencia a JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion
                    WHERE i.id_grupo=?
                    """, idInscripcion, idGrupo).stream().findFirst().orElse(Map.of());
                double sesiones = numero(a.get("sesiones"));
                if (!(sesiones > 0)) return null;
                promedio = Math.round(100.0 * numero(a.get("presentes")) / sesiones);
            } else {
                List<Map<String, Object>> tareas = jdbcTemplate.queryForList("""
                    SELECT ae.id_evaluable, ct.calificacion
                    FROM dbo.actividad_evaluable_departamento ae
                    LEFT JOIN dbo.calificacion_tarea ct
                      ON ct.id_evaluable=ae.id_evaluable AND ct.id_inscripcion=?
                    WHERE ae.id_grupo=? AND ae.id_rubrica=? AND ae.evaluable_activa=1
                    ORDER BY ae.id_evaluable
                    """, idInscripcion, idGrupo, crit.get("id_rubrica"));
                if (tareas.isEmpty() || tareas.stream().anyMatch(t -> t.get("calificacion") == null)) return null;
                // Suma simple en el mismo orden que el navegador para obtener el mismo redondeo.
                double total = 0;
                Set<Object> idsTareas = new java.util.HashSet<>();
                for (Map<String, Object> t : tareas) {
                    double nota=numero(t.get("calificacion"));
                    if (!idsTareas.add(t.get("id_evaluable")) || !Double.isFinite(nota) || nota<0 || nota>100) return null;
                    total += nota;
                }
                promedio = total / tareas.size();
            }
            suma += promedio * peso / 100.0;
        }
        return Math.abs(pesoTotal - 100.0) < 0.0001 ? (int) Math.round(suma) : null;
    }

    // V20.30: comparte el bloqueo del expediente con Secretaría y el libro de créditos.
    // GUÍA: Auxiliar de resultado validado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante, inscripcion.
    // Entradas: int idInscripcion.
    private boolean resultadoValidado(int idInscripcion) {
        jdbcTemplate.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante WHERE i.id_inscripcion=?",idInscripcion);
        return jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i WHERE i.id_inscripcion=? AND i.estado_inscripcion=N'Acreditado'",Integer.class,idInscripcion)>0;
    }
    // GUÍA: Operación de guardar calificacion. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int idInscripcion, Map<String, Object> body, HttpSession session.
    @Transactional
    public ResponseEntity<?> guardarCalificacion(int idInscripcion,
            Map<String, Object> body, HttpSession session) {
        if (!autorizado(session)) return denegado();
        // Consultar sin ocultar errores JDBC genuinos ni confundirlos con un 404.
        Integer idGrupo=jdbcTemplate.query(
            "SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion = ?",
            rs -> rs.next()?rs.getInt(1):null, idInscripcion);
        if(idGrupo==null)return ResponseEntity.status(404).body(Map.of("mensaje","Inscripción no encontrada"));
        if(!esGrupoDelDocente(session,idGrupo))return denegado();
        jdbcTemplate.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante WHERE i.id_inscripcion=?",idInscripcion);
        // V20.30.2: mismo orden expediente -> grupo que Secretaría, coordina el pase de lista.
        jdbcTemplate.queryForList("SELECT id_grupo FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",idGrupo);
        if (!grupoEditable(session,idGrupo)) return denegado();
        if(resultadoValidado(idInscripcion))return ResponseEntity.status(409).body(Map.of("mensaje","Resultado validado por Secretaría. Requiere rectificación institucional."));
        // Misma regla que las notas por tarea: solo alumnos vigentes del grupo.
        Integer vigente = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.inscripcion WHERE id_inscripcion=? AND id_grupo=? AND estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')",
            Integer.class, idInscripcion,idGrupo);
        if (vigente == null || vigente != 1)
            return ResponseEntity.status(409).body(Map.of("mensaje", "La inscripción aún no está aceptada o no está vigente; no admite calificación"));
        if (plazoCerrado(session, idGrupo)) return plazoTerminado();
        if(body==null)return ResponseEntity.badRequest().body(Map.of("mensaje","Falta calificación"));
        Object calObj = body.get("calificacion");
        if (calObj == null)
            return ResponseEntity.badRequest().body(Map.of("mensaje", "calificacion es requerida"));
        Integer calificacion = NumeroEntero.entre(calObj, 0, 100);
        if (calificacion == null)
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La calificación debe ser un entero entre 0 y 100"));
        // El docente guarda la nota que resulta de su rúbrica; el servidor la recalcula
        // para que una llamada directa a la API no pueda registrar otra cifra.
        {
            Integer esperada = calificacionCalculada(idInscripcion, idGrupo);
            if (esperada == null)
                return ResponseEntity.status(422).body(Map.of("mensaje",
                    "Aún faltan evidencias (asistencias o notas de actividades) o la rúbrica no suma 100%."));
            if (!esperada.equals(calificacion))
                return ResponseEntity.status(409).body(Map.of("mensaje",
                    "La calificación enviada (" + calificacion + ") no coincide con la calculada por la rúbrica (" + esperada + "). Actualiza la página."));
        }
        if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,idInscripcion)>0)return ResponseEntity.status(409).body(Map.of("mensaje","La calificación ya forma parte de un crédito validado."));
        Integer certificada = jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.constancia co
            JOIN dbo.inscripcion i ON i.id_estudiante=co.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad
            WHERE i.id_inscripcion=? AND co.estado_constancia<>N'Cancelada'
                    AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=co.id_constancia)
        """,Integer.class,idInscripcion);
        if(certificada != null && certificada > 0)
            return ResponseEntity.status(409).body(Map.of("mensaje","Existe una constancia vinculada; Secretaría debe revisar antes de cambiar la calificación"));
        Integer idUsuario = uid(session);
        if(body.get("observaciones")!=null && !(body.get("observaciones") instanceof String))
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Observaciones debe ser texto"));
        if(body.get("observaciones") instanceof String o && o.trim().length()>300)return ResponseEntity.badRequest().body(Map.of("mensaje","Observaciones: máximo 300 caracteres."));
        String observaciones = body.get("observaciones") instanceof String o && !o.isBlank() ? o.trim() : null;
        Integer existing = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.calificacion WHERE id_inscripcion = ?",
            Integer.class, idInscripcion);
        if(existing!=null && existing>1)return ResponseEntity.status(409).body(Map.of("mensaje","Calificaciones finales duplicadas; requiere revisión."));
        if (existing != null && existing > 0) {
            jdbcTemplate.update(
                "UPDATE dbo.calificacion SET calificacion = ?, observaciones = ?, " +
                "id_usuario_registro = ?, fecha_registro = SYSDATETIME() WHERE id_inscripcion = ?",
                calificacion, observaciones, idUsuario, idInscripcion);
        } else {
            jdbcTemplate.update(
                "INSERT INTO dbo.calificacion (id_inscripcion, calificacion, faltas_manual, " +
                "observaciones, id_usuario_registro, fecha_registro) VALUES (?,?,0,?,?,SYSDATETIME())",
                idInscripcion, calificacion, observaciones, idUsuario);
        }
        return ResponseEntity.ok(Map.of("mensaje", "Calificación guardada correctamente"));
    }

    /* =====================================================================
     * ETAPA 1: Rúbrica y actividades evaluables
     * ===================================================================== */
    // GUÍA: Consulta o preparación de obtener rubrica. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: rubrica_departamento.
    // Entradas: int idGrupo, HttpSession session.
    public ResponseEntity<?> getRubrica(int idGrupo, HttpSession session) {
        if (!autorizado(session)) return denegado();
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        String sql = "SELECT id_rubrica, nombre_criterio, ponderacion, tipo_criterio, descripcion " +
                "FROM dbo.rubrica_departamento WHERE id_grupo = ? AND rubrica_activa = 1 ORDER BY id_rubrica";
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }

    // GUÍA: Operación de guardar rubrica. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int idGrupo, List<Map<String, Object>> criterios, HttpSession session.
    @Transactional
    public ResponseEntity<?> guardarRubrica(int idGrupo,
            List<Map<String, Object>> criterios, HttpSession session) {
        if (!autorizado(session)) return denegado();
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        // V20.30.4: validar estructura y duplicados antes de realizar cambios.
        List<RubricaEntrada.Criterio> filas;
        try { filas=RubricaEntrada.validar(criterios); }
        catch (IllegalArgumentException ex) { return ResponseEntity.badRequest().body(Map.of("mensaje",ex.getMessage())); }
        bloquearGrupoAcademico(idGrupo);
        if (!grupoEditable(session,idGrupo)) return denegado();
        if (plazoCerrado(session,idGrupo)) return plazoTerminado();
        if (grupoTieneFinal(idGrupo)) return ResponseEntity.status(409).body(Map.of("mensaje","El grupo ya tiene calificaciones finales. Solicita revisión académica."));
        List<Map<String,Object>> anteriores=jdbcTemplate.queryForList("""
            SELECT r.id_rubrica,r.tipo_criterio,r.ponderacion,
              (SELECT COUNT(*) FROM dbo.actividad_evaluable_departamento ae WHERE ae.id_rubrica=r.id_rubrica AND ae.evaluable_activa=1) AS evaluables,
              (SELECT COUNT(*) FROM dbo.actividad_evaluable_departamento ae JOIN dbo.calificacion_tarea ct ON ct.id_evaluable=ae.id_evaluable WHERE ae.id_rubrica=r.id_rubrica) AS notas
            FROM dbo.rubrica_departamento r WHERE r.id_grupo=? AND r.rubrica_activa=1
            """,idGrupo);
        Map<Integer,Map<String,Object>> existentes=new java.util.HashMap<>();
        for (var anterior:anteriores) existentes.put(((Number)anterior.get("id_rubrica")).intValue(),anterior);
        Map<Integer,RubricaEntrada.Criterio> solicitados=new java.util.HashMap<>();
        for (var c:filas) if (c.id()!=null) {
            if (!existentes.containsKey(c.id())) return ResponseEntity.badRequest().body(Map.of("mensaje","El criterio no pertenece a la rúbrica activa de este grupo."));
            solicitados.put(c.id(),c);
        }
        for (var e:existentes.entrySet()) {
            var previo=e.getValue(); var nuevo=solicitados.get(e.getKey());
            boolean evaluables=((Number)previo.get("evaluables")).intValue()>0;
            boolean notas=((Number)previo.get("notas")).intValue()>0;
            if ((evaluables||notas) && (nuevo==null || !nuevo.tipo().equals(previo.get("tipo_criterio"))))
                return ResponseEntity.status(409).body(Map.of("mensaje","Un criterio con evaluables o notas no puede eliminarse ni cambiar de tipo."));
            if (notas && nuevo.peso()!=((Number)previo.get("ponderacion")).doubleValue())
                return ResponseEntity.status(409).body(Map.of("mensaje","No se puede cambiar el peso de un criterio con notas sin revisión académica."));
        }
        for (var c:filas) {
            if (c.id()!=null) jdbcTemplate.update("""
                UPDATE dbo.rubrica_departamento SET nombre_criterio=?,ponderacion=?,tipo_criterio=?,descripcion=?
                WHERE id_rubrica=? AND id_grupo=? AND rubrica_activa=1
                """,c.nombre(),c.peso(),c.tipo(),c.descripcion(),c.id(),idGrupo);
            else jdbcTemplate.update("""
                INSERT INTO dbo.rubrica_departamento(id_grupo,nombre_criterio,ponderacion,tipo_criterio,descripcion)
                VALUES(?,?,?,?,?)
                """,idGrupo,c.nombre(),c.peso(),c.tipo(),c.descripcion());
        }
        for (Integer anterior:existentes.keySet()) if (!solicitados.containsKey(anterior))
            jdbcTemplate.update("UPDATE dbo.rubrica_departamento SET rubrica_activa=0 WHERE id_rubrica=? AND id_grupo=?",anterior,idGrupo);
        // Verificar el estado almacenado. Excepción = rollback de toda la transacción.
        Integer total=jdbcTemplate.queryForObject("SELECT CASE WHEN COUNT(*)=COUNT(CASE WHEN ponderacion BETWEEN 0 AND 100 THEN 1 END) THEN COUNT(*) ELSE -1 END FROM dbo.rubrica_departamento WHERE id_grupo=? AND rubrica_activa=1",Integer.class,idGrupo);
        java.math.BigDecimal peso=jdbcTemplate.queryForObject("SELECT SUM(ponderacion) FROM dbo.rubrica_departamento WHERE id_grupo=? AND rubrica_activa=1",java.math.BigDecimal.class,idGrupo);
        if (!Integer.valueOf(filas.size()).equals(total) || peso==null || peso.compareTo(java.math.BigDecimal.valueOf(100))!=0)
            throw new IllegalStateException("La rúbrica almacenada no coincide con la solicitada; se revierte el cambio.");
        return ResponseEntity.ok(Map.of("mensaje", "Rúbrica guardada correctamente"));
    }
    // GUÍA: Consulta o preparación de obtener evaluables. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: actividad_evaluable_departamento.
    // Entradas: int idGrupo, HttpSession session.
    public ResponseEntity<?> getEvaluables(int idGrupo, HttpSession session) {
        if (!autorizado(session)) return denegado();
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        String sql = "SELECT id_evaluable, id_grupo, id_rubrica, nombre_evaluable, ponderacion, " +
                "FORMAT(fecha_entrega,'yyyy-MM-dd') AS fecha_entrega, descripcion " +
                "FROM dbo.actividad_evaluable_departamento " +
                "WHERE id_grupo = ? AND evaluable_activa = 1 ORDER BY id_evaluable";
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }
    /** Mismo bloqueo de fila que nota final y pase de lista; conservarlo hasta COMMIT. */
    // GUÍA: Auxiliar de grupo editable: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: grupo, periodo.
    // Entradas: HttpSession session, int grupo.
    private boolean grupoEditable(HttpSession session,int grupo) {
        if (!esGrupoDelDocente(session,grupo)) return false;
        return Integer.valueOf(1).equals(jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE g.id_grupo=? AND g.estado_grupo=N'Activo' AND p.periodo_actual=1 AND p.periodo_activo=1",Integer.class,grupo));
    }
    // GUÍA: Auxiliar de bloquear grupo academico: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo.
    // Entradas: int grupo.
    private void bloquearGrupoAcademico(int grupo) {
        jdbcTemplate.queryForList("SELECT id_grupo FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",grupo);
    }
    // GUÍA: Auxiliar de grupo tiene final: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: calificacion, inscripcion.
    // Entradas: int grupo.
    private boolean grupoTieneFinal(int grupo){return jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.calificacion c JOIN dbo.inscripcion i ON i.id_inscripcion=c.id_inscripcion WHERE i.id_grupo=?",Integer.class,grupo)>0;}
    // GUÍA: Operación de crear evaluable. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int idGrupo, Map<String, Object> body, HttpSession session.
    @Transactional
    public ResponseEntity<?> crearEvaluable(int idGrupo,
            Map<String, Object> body, HttpSession session) {
        if (!autorizado(session)) return denegado();
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        if (body == null) return ResponseEntity.badRequest().body(Map.of("mensaje", "Faltan datos de la actividad"));
        bloquearGrupoAcademico(idGrupo);
        if (!grupoEditable(session,idGrupo)) return denegado();
        if (plazoCerrado(session,idGrupo)) return plazoTerminado();
        if(grupoTieneFinal(idGrupo))return ResponseEntity.status(409).body(Map.of("mensaje","El grupo ya tiene notas finales; no puede cambiar sus evaluables."));
        String nombre = body.get("nombre_evaluable") instanceof String s ? s.trim() : null;
        if (nombre == null || nombre.isBlank() || nombre.length() > 150)
            return ResponseEntity.badRequest().body(Map.of("mensaje", "nombre_evaluable es requerido"));
        Integer idRubrica = NumeroEntero.entre(body.get("id_rubrica"), 1, Integer.MAX_VALUE);
        if (idRubrica == null) return ResponseEntity.badRequest().body(Map.of("mensaje", "Selecciona un criterio de rúbrica"));
        Integer validaCriterio = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.rubrica_departamento WHERE id_rubrica=? AND id_grupo=? AND rubrica_activa=1 AND tipo_criterio<>N'asistencia'",
            Integer.class,idRubrica,idGrupo);
        if (validaCriterio == null || validaCriterio != 1)
            return ResponseEntity.badRequest().body(Map.of("mensaje", "El criterio no pertenece a este grupo o es de asistencia"));
        String fechaEntrega = body.get("fecha_entrega") instanceof String s && !s.isBlank() ? s.trim() : null;
        if (fechaEntrega != null) {
            try { java.time.LocalDate.parse(fechaEntrega); }
            catch (Exception ex) { return ResponseEntity.badRequest().body(Map.of("mensaje", "Fecha de entrega no válida (AAAA-MM-DD)")); }
        }
        if(fechaEntrega!=null){
            Integer dentro=jdbcTemplate.queryForObject("""
                SELECT COUNT(*) FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
                WHERE g.id_grupo=? AND CAST(? AS date) BETWEEN CAST(COALESCE(g.fecha_inicio,p.fecha_inicio) AS date) AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)
                """,Integer.class,idGrupo,fechaEntrega);
            if(!Integer.valueOf(1).equals(dentro))return ResponseEntity.badRequest().body(Map.of("mensaje","La fecha de entrega debe estar dentro de las fechas del grupo."));
        }
        String descripcion = body.get("descripcion") instanceof String s ? s : null;
        Integer newId = jdbcTemplate.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.actividad_evaluable_departamento(id_grupo,id_rubrica,nombre_evaluable,descripcion,fecha_entrega,ponderacion)
            OUTPUT INSERTED.id_evaluable INTO @nuevos VALUES(?,?,?,?,?,0);
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Integer.class,idGrupo,idRubrica,nombre,descripcion,fechaEntrega);
        return ResponseEntity.ok(Map.of("mensaje", "Actividad evaluable creada", "id_evaluable", newId != null ? newId : 0));
    }
    // GUÍA: Operación de eliminar evaluable. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int idEvaluable, HttpSession session.
    @Transactional
    public ResponseEntity<?> eliminarEvaluable(int idEvaluable, HttpSession session) {
        if (!autorizado(session)) return denegado();
        Integer idGrupo;
        try {
            idGrupo = jdbcTemplate.queryForObject(
                "SELECT id_grupo FROM dbo.actividad_evaluable_departamento WHERE id_evaluable = ?",
                Integer.class, idEvaluable);
        } catch (org.springframework.dao.EmptyResultDataAccessException e) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Actividad no encontrada"));
        }
        if (idGrupo == null || !esGrupoDelDocente(session, idGrupo)) return denegado();
        bloquearGrupoAcademico(idGrupo);
        if (!grupoEditable(session,idGrupo)) return denegado();
        if (plazoCerrado(session,idGrupo)) return plazoTerminado();
        if(grupoTieneFinal(idGrupo))return ResponseEntity.status(409).body(Map.of("mensaje","El grupo ya tiene notas finales; no puede cambiar sus evaluables."));
        Integer evaluaciones = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.calificacion_tarea WHERE id_evaluable=?",
            Integer.class, idEvaluable);
        if (evaluaciones != null && evaluaciones > 0)
            return ResponseEntity.status(409).body(Map.of("mensaje",
                "Esta actividad ya tiene notas. Se conserva para no alterar el cálculo; solicita revisión antes de darla de baja."));
        jdbcTemplate.update(
            "UPDATE dbo.actividad_evaluable_departamento SET evaluable_activa = 0 WHERE id_evaluable = ?",
            idEvaluable);
        return ResponseEntity.ok(Map.of("mensaje", "Actividad evaluable desactivada"));
    }

    /* =====================================================================
     * ETAPA 2: Calificaciones por tarea (calificacion_tarea)
     * ===================================================================== */
    // GUÍA: Consulta o preparación de obtener all calificaciones tarea. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: calificacion_tarea, actividad_evaluable_departamento.
    // Entradas: int idGrupo, HttpSession session.
    public ResponseEntity<?> getAllCalificacionesTarea(int idGrupo, HttpSession session) {
        if (!autorizado(session)) return denegado();
        if (!esGrupoDelDocente(session, idGrupo)) return denegado();
        String sql = "SELECT ct.id_evaluable, ct.id_inscripcion, ct.calificacion " +
                "FROM dbo.calificacion_tarea ct " +
                "INNER JOIN dbo.actividad_evaluable_departamento ae ON ct.id_evaluable = ae.id_evaluable " +
                "WHERE ae.id_grupo = ? AND ae.evaluable_activa = 1";
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }

    // GUÍA: Operación de guardar calificaciones tarea. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int idEvaluable, List<Map<String, Object>> registros, HttpSession session.
    @Transactional
    public ResponseEntity<?> guardarCalificacionesTarea(int idEvaluable,
            List<Map<String, Object>> registros, HttpSession session) {
        if (!autorizado(session)) return denegado();
        Integer idGrupo;
        try {
            idGrupo = jdbcTemplate.queryForObject(
                "SELECT id_grupo FROM dbo.actividad_evaluable_departamento WHERE id_evaluable = ?",
                Integer.class, idEvaluable);
        } catch (org.springframework.dao.EmptyResultDataAccessException e) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Actividad no encontrada"));
        }
        if (idGrupo == null || !esGrupoDelDocente(session, idGrupo)) return denegado();
        if (plazoCerrado(session, idGrupo)) return plazoTerminado();
        if (registros == null || registros.isEmpty())
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Se requieren registros"));
        // V20.30.4: bloquear expedientes en orden estable antes de bloquear el grupo.
        Set<Integer> idsOrdenados=new java.util.TreeSet<>();
        for (Map<String,Object> reg:registros) {
            Integer id=reg==null?null:NumeroEntero.entre(reg.get("id_inscripcion"),1,Integer.MAX_VALUE);
            if (id==null || !idsOrdenados.add(id) || NumeroEntero.entre(reg.get("calificacion"),0,100)==null)
                return ResponseEntity.badRequest().body(Map.of("mensaje","Registro inválido o duplicado."));
        }
        // Obtener IDs institucionales en orden, no confiar en la pertenencia indicada por el cliente.
        Set<Integer> alumnos=new java.util.TreeSet<>();
        for(Integer inscripcion:idsOrdenados){
            Integer alumno=jdbcTemplate.query("SELECT id_estudiante FROM dbo.inscripcion WHERE id_grupo=? AND id_inscripcion=?",rs->rs.next()?rs.getInt(1):null,idGrupo,inscripcion);
            if(alumno==null)return ResponseEntity.badRequest().body(Map.of("mensaje","La inscripción no corresponde al grupo."));
            alumnos.add(alumno);
        }
        for (Integer alumno:alumnos) jdbcTemplate.queryForList("SELECT id_estudiante FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",alumno);
        bloquearGrupoAcademico(idGrupo);
        if (!grupoEditable(session,idGrupo)) return denegado();
        if (plazoCerrado(session,idGrupo)) return plazoTerminado();
        Integer evaluableActivo=jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.actividad_evaluable_departamento ae JOIN dbo.rubrica_departamento r ON r.id_rubrica=ae.id_rubrica AND r.id_grupo=ae.id_grupo
            WHERE ae.id_evaluable=? AND ae.id_grupo=? AND ae.evaluable_activa=1 AND r.rubrica_activa=1 AND r.tipo_criterio=N'actividades'
            """,Integer.class,idEvaluable,idGrupo);
        if (!Integer.valueOf(1).equals(evaluableActivo)) return ResponseEntity.status(409).body(Map.of("mensaje","El evaluable o su criterio no está activo."));
        // Validar todo el lote antes de tocar SQL Server: no permitir medias cargas.
        Set<Integer> inscripcionesProcesadas = new java.util.HashSet<>();
        for (Map<String, Object> reg : registros) {
            if(reg==null)return ResponseEntity.badRequest().body(Map.of("mensaje","Registro vacío."));
            Integer inscripcion = NumeroEntero.entre(reg.get("id_inscripcion"), 1, Integer.MAX_VALUE);
            if (inscripcion == null || !inscripcionesProcesadas.add(inscripcion)
                    || NumeroEntero.entre(reg.get("calificacion"), 0, 100) == null)
                return ResponseEntity.badRequest().body(Map.of("mensaje",
                    "Calificación no entera, inscripción inválida o estudiante duplicado en el lote."));
            Integer asignada = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dbo.inscripcion WHERE id_inscripcion=? AND id_grupo=? AND estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')",
                Integer.class,inscripcion,idGrupo);
            if(asignada==null || asignada!=1)return ResponseEntity.badRequest().body(
                Map.of("mensaje","La inscripción no corresponde a un estudiante vigente de este grupo"));
            if(resultadoValidado(inscripcion))return ResponseEntity.status(409).body(Map.of("mensaje","El resultado ya fue validado por Secretaría."));
            if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.calificacion WHERE id_inscripcion=?",Integer.class,inscripcion)>0)return ResponseEntity.status(409).body(Map.of("mensaje","Ya existe nota final; requiere revisión antes de editar tareas."));
            if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,inscripcion)>0)return ResponseEntity.status(409).body(Map.of("mensaje","La inscripción ya es evidencia de un crédito validado."));
            Integer constancia = jdbcTemplate.queryForObject("""
                SELECT COUNT(*) FROM dbo.constancia co
                JOIN dbo.inscripcion i ON i.id_estudiante=co.id_estudiante
                JOIN dbo.grupo g ON g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad
                WHERE i.id_inscripcion=? AND co.estado_constancia<>N'Cancelada'
                    AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=co.id_constancia)
            """,Integer.class,inscripcion);
            if(constancia!=null&&constancia>0)return ResponseEntity.status(409).body(
                Map.of("mensaje","El estudiante ya tiene una constancia asociada; no se permite modificar su calificación"));
        }
        Integer idUsuario = uid(session);
        int insertados = 0, actualizados = 0;
        for (Map<String, Object> reg : registros) {
            int idInscripcion = NumeroEntero.entre(reg.get("id_inscripcion"), 1, Integer.MAX_VALUE);
            if(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,idInscripcion)>0)throw new IllegalArgumentException("La inscripción es evidencia de un crédito validado.");
            int calificacion = NumeroEntero.entre(reg.get("calificacion"), 0, 100);
            Integer certificada = jdbcTemplate.queryForObject("""
                SELECT COUNT(*) FROM dbo.constancia co
                JOIN dbo.inscripcion i ON i.id_estudiante=co.id_estudiante
                JOIN dbo.grupo g ON g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad
                WHERE i.id_inscripcion=? AND co.estado_constancia<>N'Cancelada'
                    AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=co.id_constancia)
            """, Integer.class,idInscripcion);
            if(certificada != null && certificada > 0) {
                throw new IllegalArgumentException("Existe una constancia vinculada: no se pueden alterar calificaciones académicas");
            }
            Integer existing = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dbo.calificacion_tarea WHERE id_evaluable = ? AND id_inscripcion = ?",
                Integer.class, idEvaluable, idInscripcion);
            if(existing!=null && existing>1)throw new IllegalArgumentException("Notas de tarea duplicadas; requiere revisión.");
            if (existing != null && existing > 0) {
                jdbcTemplate.update(
                    "UPDATE dbo.calificacion_tarea SET calificacion = ?, id_usuario_registro = ?, " +
                    "fecha_registro = SYSDATETIME() WHERE id_evaluable = ? AND id_inscripcion = ?",
                    calificacion, idUsuario, idEvaluable, idInscripcion);
                actualizados++;
            } else {
                jdbcTemplate.update(
                    "INSERT INTO dbo.calificacion_tarea (id_evaluable, id_inscripcion, calificacion, id_usuario_registro) " +
                    "VALUES (?, ?, ?, ?)", idEvaluable, idInscripcion, calificacion, idUsuario);
                insertados++;
            }
        }
        return ResponseEntity.ok(Map.of("mensaje", "Calificaciones guardadas",
            "insertados", insertados, "actualizados", actualizados));
    }
}
