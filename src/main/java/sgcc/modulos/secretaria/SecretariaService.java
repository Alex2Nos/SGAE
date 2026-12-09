/*
 * GUÍA SGCC UI13.39 | Servicio de Secretaría: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/secretaria/SecretariaService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: SecretariaService, autorizado, denegado, inscripcionVigente, uid, opcionesAlumno, getGrupos, sinInscripcion, getListaAlumnos.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/secretaria/SecretariaService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: SecretariaService, autorizado, denegado, inscripcionVigente, uid, opcionesAlumno, getGrupos, sinInscripcion, getListaAlumnos, getValidaciones, validarDatos, validarRegistro, getConstancias, pagina, actividadesConstancias, generarConstancia, getReporteGenero, getHistorialCompleto (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* V20.30.10 M05/M11: reportes por cursor; no elegir notas ambiguas. */
/* SGCC V20.30.6 | Hallazgos: E01, E02 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/secretaria/SecretariaService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.secretaria;

import org.springframework.stereotype.Service;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import sgcc.comun.persistencia.SqlRepository;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.Map;

/**
 * Lógica de Secretaría: consultas, padrones y validación en dos fases.
 * Las revisiones de datos no acreditan materias ni otorgan créditos;
 * la acreditación académica requiere notas y asistencia registradas.
 */
@Service
public class SecretariaService {

    private final SqlRepository jdbcTemplate;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository jdbcTemplate.
    public SecretariaService(SqlRepository jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }
    // GUÍA: Comprueba el rol de la sesión antes de permitir el flujo correspondiente.
    // Entradas: HttpSession s.
    private boolean autorizado(HttpSession s) {
        String rol = (String) s.getAttribute("role");
        return uid(s)!=null && ("secretaria".equals(rol) || "departamento".equals(rol));
    }
    // GUÍA: Auxiliar de denegado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> denegado() {
        return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso restringido a Secretaria o Jefe de Departamento"));
    }

    /** Estados vigentes en SGCC_DB. Algunos datos históricos usan Activo en vez de Inscrito. */
    // GUÍA: Auxiliar de inscripcion vigente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object estado.
    private boolean inscripcionVigente(Object estado) {
        return "Inscrito".equals(estado) || "Activo".equals(estado);
    }
    // GUÍA: Obtiene el identificador de usuario guardado en la sesión; no toma un usuario enviado arbitrariamente por el navegador.
    // Entradas: HttpSession s.
    private Integer uid(HttpSession s) {
        Object id = s.getAttribute("userId");
        return id instanceof Number n ? n.intValue() : null;
    }

    /** Catálogos auxiliares de alta de alumnos; consulta, nunca modifica. */
    // GUÍA: Auxiliar de opciones alumno: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: turno, periodo.
    // Entradas: HttpSession session.
    public ResponseEntity<?> opcionesAlumno(HttpSession session) {
        if (!autorizado(session)) return denegado();
        return ResponseEntity.ok(Map.of(
            "turnos", jdbcTemplate.queryForList(
                "SELECT id_turno AS id, nombre_turno AS nombre FROM dbo.turno WHERE turno_activo=1 ORDER BY nombre_turno"),
            "periodos", jdbcTemplate.queryForList(
                "SELECT id_periodo AS id, nombre_periodo AS nombre FROM dbo.periodo ORDER BY fecha_inicio DESC")));
    }
    // GUÍA: Consulta o preparación de obtener grupos. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: inscripcion, grupo, actividad, periodo, categoria_actividad.
    // Entradas: HttpSession session.
    public ResponseEntity<?> getGrupos(HttpSession session) {
        if (!autorizado(session)) return denegado();
        String sql = """
            SELECT g.id_grupo,
                   g.nombre_grupo,
                   a.nombre_actividad,
                   COALESCE(cat.nombre_categoria, N'Sin categoría') AS categoria,
                   COALESCE(g.docente_texto, N'Por asignar') AS docente,
                   COALESCE(g.horario_texto, N'Por definir') AS horario,
                   p.nombre_periodo AS periodo,
                   p.id_periodo,
                   g.estado_grupo,
                   g.cupo_maximo,
                   g.lugares_reservados,
                   (SELECT COUNT(*) FROM dbo.inscripcion i2
                    WHERE i2.id_grupo = g.id_grupo
                      AND i2.estado_inscripcion NOT IN (N'Cancelada', N'Rechazada')
                   ) AS inscritos
            FROM dbo.grupo g
            JOIN dbo.actividad a ON a.id_actividad = g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo = g.id_periodo
            LEFT JOIN dbo.categoria_actividad cat ON cat.id_categoria = a.id_categoria
            ORDER BY p.id_periodo DESC, a.nombre_actividad, g.nombre_grupo
            """;
        var grupos=jdbcTemplate.queryForList(sql);
        for(var g:grupos)g.put("ajustes",sgcc.modulos.jefatura.ProgramacionService.proximas(jdbcTemplate,((Number)g.get("id_grupo")).intValue()));
        return ResponseEntity.ok(grupos);
    }

    /** Padrón sin inscripción vigente en el período actual, sin contar canceladas ni rechazadas.
     *  Si no hay un período marcado como actual, se devuelve un error explícito.
     */
    // GUÍA: Auxiliar de sin inscripcion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: periodo, estudiante, usuario, inscripcion, sgcc_padron_aspirante.
    // Entradas: HttpSession session.
    public ResponseEntity<?> sinInscripcion(HttpSession session) {
        if (!autorizado(session)) return denegado();
        Integer actuales = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.periodo WHERE periodo_actual=1 AND periodo_activo=1", Integer.class);
        if (actuales == null || actuales != 1) {
            return ResponseEntity.status(409).body(Map.of("mensaje",
                "Debe existir exactamente un periodo actual para consultar alumnos sin inscripción"));
        }
        return ResponseEntity.ok(jdbcTemplate.queryForList("""
            SELECT e.numero_control AS nc,
                   LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante, N' ',
                       COALESCE(e.primerApellidoLegalEstudiante,N''), N' ',
                       COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS nombre,
                   COALESCE(CONVERT(nvarchar(30),e.id_carrera),N'—') AS carrera,
                   e.situacion_registro AS estado, CASE WHEN u.id_usuario IS NULL THEN N'Sin cuenta' WHEN u.usuario_activo=1 THEN N'Activa' ELSE N'Inactiva' END AS estadoCuenta
            FROM dbo.estudiante e LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            WHERE e.situacion_registro NOT IN (N'Baja',N'Inactivo')
              AND NOT EXISTS (
                SELECT 1 FROM dbo.inscripcion i
                JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
                WHERE i.id_estudiante=e.id_estudiante
                  AND p.periodo_actual=1
                  AND i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
            )
            -- V20.30.2: incluir aspirantes oficiales aún sin expediente, sin duplicar los existentes.
            UNION ALL
            SELECT a.matricula AS nc,LTRIM(RTRIM(CONCAT(a.nombres,N' ',a.apellido_paterno,N' ',a.apellido_materno))) AS nombre,
                   COALESCE(a.clave_carrera,N'—') AS carrera,N'Sin activar' AS estado,N'Sin cuenta' AS estadoCuenta
            FROM dbo.sgcc_padron_aspirante a
            WHERE a.habilitado=1 AND a.id_estudiante IS NULL AND LEN(a.matricula)=8 AND a.matricula NOT LIKE N'%[^0-9]%'
              AND NOT EXISTS(SELECT 1 FROM dbo.estudiante e2 WHERE e2.numero_control=a.matricula OR e2.numero_aspirante=a.matricula)
            ORDER BY nombre,nc
            """));
    }
    // GUÍA: Consulta o preparación de obtener lista alumnos. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: grupo, inscripcion, estudiante, turno.
    // Entradas: int idGrupo, HttpSession session.
    public ResponseEntity<?> getListaAlumnos(int idGrupo, HttpSession session) {
        if (!autorizado(session)) return denegado();
        Integer existe = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.grupo WHERE id_grupo = ?", Integer.class, idGrupo);
        if (existe == null || existe == 0) return ResponseEntity.notFound().build();
        String sql = """
            SELECT e.numero_control AS matricula,
                   LTRIM(RTRIM(CONCAT(
                       e.nombreLegalEstudiante,
                       CASE WHEN e.primerApellidoLegalEstudiante IS NULL THEN ''
                            ELSE ' ' + e.primerApellidoLegalEstudiante END,
                       CASE WHEN e.segundoApellidoLegalEstudiante IS NULL THEN ''
                            ELSE ' ' + e.segundoApellidoLegalEstudiante END
                   ))) AS nombre,
                   COALESCE(e.id_carrera, N'—') AS carrera,
                   i.semestre_estudiante AS semestre,
                   COALESCE(t.nombre_turno, N'—') AS turno,
                   i.estado_inscripcion AS estado,
                   COALESCE(i.estado_admision, N'Sin validar') AS estado_admision
            FROM dbo.inscripcion i
            JOIN dbo.estudiante e ON e.id_estudiante = i.id_estudiante
            LEFT JOIN dbo.turno t ON t.id_turno = e.id_turno
            WHERE i.id_grupo = ?
              AND i.estado_inscripcion NOT IN (N'Cancelada', N'Rechazada')
            ORDER BY e.primerApellidoLegalEstudiante, e.nombreLegalEstudiante
            """;
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }
    // GUÍA: Consulta o preparación de obtener validaciones. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente.
    // Entradas: HttpSession session.
    public ResponseEntity<?> getValidaciones(HttpSession session) {
        return getValidaciones(session,0);
    }
    // J15: la pantalla principal usa páginas de 50 para acotar las consultas por rúbrica.
    // GUÍA: Consulta o preparación de obtener validaciones. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: asistencia, inscripcion, estudiante, grupo, actividad, periodo, calificacion, validacion_departamento.
    // Entradas: HttpSession session, Integer pagina.
    public ResponseEntity<?> getValidaciones(HttpSession session,Integer pagina) {
        if (!autorizado(session)) return denegado();
        String sql = """
            SELECT i.id_inscripcion AS id,
                   e.numero_control AS matricula,
                   LTRIM(RTRIM(CONCAT(
                       e.nombreLegalEstudiante,
                       CASE WHEN e.primerApellidoLegalEstudiante IS NULL THEN ''
                            ELSE ' ' + e.primerApellidoLegalEstudiante END,
                       CASE WHEN e.segundoApellidoLegalEstudiante IS NULL THEN ''
                            ELSE ' ' + e.segundoApellidoLegalEstudiante END
                   ))) AS alumno,
                   a.nombre_actividad AS actividad,
                   g.nombre_grupo AS grupo,
                   p.nombre_periodo AS periodo,
                   CONVERT(varchar(10), i.fecha_inscripcion, 23) AS fecha_inscripcion,
                   COALESCE(i.estado_admision, N'Sin validar') AS estado_admision,
                   CONVERT(varchar(10), i.fecha_validacion, 23) AS fecha_validacion,
                   i.id_grupo, e.situacion_registro,e.numero_control,e.nombreLegalEstudiante,CASE WHEN COALESCE(g.fecha_fin,p.fecha_fin)<? THEN 1 ELSE 0 END AS actividad_concluida,
                   c.calificacion, CASE WHEN COALESCE(c.cantidad,0)>1 THEN 1 ELSE 0 END AS revision_calificacion,
                   CASE WHEN EXISTS(SELECT 1 FROM dbo.asistencia ax JOIN dbo.asistencia bx
                        ON ax.id_inscripcion=bx.id_inscripcion AND CAST(ax.fecha_clase AS date)=CAST(bx.fecha_clase AS date)
                        WHERE ax.id_inscripcion=i.id_inscripcion AND COALESCE(ax.estado_asistencia,N'')<>COALESCE(bx.estado_asistencia,N'')) THEN 1 ELSE 0 END AS revision_asistencia,
                   (SELECT CASE WHEN EXISTS(SELECT 1 FROM dbo.asistencia ax JOIN dbo.asistencia bx
                        ON ax.id_inscripcion=bx.id_inscripcion AND CAST(ax.fecha_clase AS date)=CAST(bx.fecha_clase AS date)
                        WHERE ax.id_inscripcion=i.id_inscripcion AND COALESCE(ax.estado_asistencia,N'')<>COALESCE(bx.estado_asistencia,N''))
                        OR COUNT(DISTINCT CAST(a2.fecha_clase AS date))=0 THEN NULL
                                ELSE CONVERT(int, FLOOR(100.0 *
                                     (SELECT COUNT(DISTINCT CAST(presente.fecha_clase AS date)) FROM dbo.asistencia presente
                                      WHERE presente.id_inscripcion=i.id_inscripcion
                                        AND presente.estado_asistencia=N'Presente') /
                                     COUNT(DISTINCT CAST(a2.fecha_clase AS date)))) END
                    FROM dbo.asistencia a2
                    JOIN dbo.inscripcion gins ON gins.id_inscripcion=a2.id_inscripcion
                    WHERE gins.id_grupo=i.id_grupo
                   ) AS pct_asistencia
            FROM dbo.inscripcion i
            JOIN dbo.estudiante e ON e.id_estudiante = i.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo = i.id_grupo
            JOIN dbo.actividad a ON a.id_actividad = g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo = i.id_periodo
            LEFT JOIN (SELECT id_inscripcion,COUNT(*) cantidad,CASE WHEN COUNT(*)=1 THEN MAX(calificacion) ELSE NULL END calificacion FROM dbo.calificacion GROUP BY id_inscripcion) c ON c.id_inscripcion = i.id_inscripcion
            WHERE i.estado_inscripcion IN (N'Inscrito', N'Activo')
            ORDER BY i.fecha_inscripcion DESC,i.id_inscripcion DESC
            """;
        var hoy=java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun")));
        if(pagina==null)pagina=0;
        if(pagina<0||pagina>100000)return ResponseEntity.badRequest().body(Map.of("mensaje","Página inválida."));
        var filas=jdbcTemplate.queryForList(sql+" OFFSET ? ROWS FETCH NEXT 51 ROWS ONLY",hoy,pagina*50);
        boolean siguiente=filas.size()>50;
        if(siguiente)filas=new java.util.ArrayList<>(filas.subList(0,50));
        for(var fila:filas){
            var motivos=new java.util.ArrayList<String>();
            Object nota=fila.get("calificacion"), pct=fila.get("pct_asistencia");
            if(!(nota instanceof Number n)||n.doubleValue()<70||n.doubleValue()>100)motivos.add("Calificación insuficiente o en revisión");
            if(!(pct instanceof Number n)||n.intValue()<80)motivos.add("Asistencia insuficiente o en revisión");
            if(!"Activo".equals(fila.get("situacion_registro"))||!String.valueOf(fila.get("numero_control")).matches("[0-9]{8}")||fila.get("nombreLegalEstudiante")==null||String.valueOf(fila.get("nombreLegalEstudiante")).isBlank())motivos.add("Identidad institucional pendiente");
            int id=((Number)fila.get("id")).intValue();
            if(!Integer.valueOf(1).equals(fila.get("actividad_concluida")))motivos.add("Actividad aún no concluida");
            if(motivos.isEmpty()){
                Integer calculada=sgcc.modulos.maestros.MaestroService.calificacionCalculada(jdbcTemplate,id,((Number)fila.get("id_grupo")).intValue());
                if(calculada==null||new BigDecimal(nota.toString()).compareTo(BigDecimal.valueOf(calculada))!=0)motivos.add("La nota no coincide con la rúbrica completa");
                if(jdbcTemplate.queryForObject("SELECT CASE WHEN COUNT(*)>1 OR COALESCE(SUM(CASE WHEN resultado IS NULL OR resultado<>N'Validada' THEN 1 ELSE 0 END),0)>0 THEN 1 ELSE 0 END FROM dbo.validacion_departamento WHERE id_inscripcion=?",Integer.class,id)>0)motivos.add("Validación previa requiere revisión");
            }
            fila.put("acreditable",motivos.isEmpty());fila.put("motivos",motivos);
            fila.remove("nombreLegalEstudiante");fila.remove("numero_control");fila.remove("situacion_registro");fila.remove("actividad_concluida");
        }
        return ResponseEntity.ok(Map.of("filas",filas,"pagina",pagina,"siguiente",siguiente));
    }

    /**
     * Primera fase: revisión administrativa de los datos de inscripción.
     * No inventa calificaciones, no acredita materias ni registra una constancia.
     * Permite continuar el trabajo de Secretaría aunque el docente aún no haya
     * capturado la calificación o las asistencias.
     */
    // GUÍA: Comprobación de validar datos. Revisar qué condición permite o impide continuar antes de modificarla.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int idInscripcion, HttpSession session.
    @Transactional
    public ResponseEntity<?> validarDatos(int idInscripcion, HttpSession session) {
        if (!autorizado(session)) return denegado();
        Integer idUsuario = uid(session);
        if (idUsuario == null) return ResponseEntity.status(401).body(Map.of("mensaje", "Sesión inválida"));
        if (idInscripcion <= 0) return ResponseEntity.badRequest().body(Map.of("mensaje", "Inscripción inválida"));

        // N03: coordinar la revisión de identidad con ediciones del expediente.
        jdbcTemplate.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante WHERE i.id_inscripcion=?",idInscripcion);
        var rows = jdbcTemplate.queryForList("""
            SELECT i.estado_inscripcion, i.estado_admision,
                   e.numero_control, e.nombreLegalEstudiante, e.situacion_registro
            FROM dbo.inscripcion i
            INNER JOIN dbo.estudiante e ON e.id_estudiante = i.id_estudiante
            INNER JOIN dbo.grupo g ON g.id_grupo = i.id_grupo
            INNER JOIN dbo.periodo p ON p.id_periodo = i.id_periodo
            WHERE i.id_inscripcion = ?
            """, idInscripcion);
        if (rows.isEmpty()) return ResponseEntity.status(404).body(Map.of(
            "mensaje", "No existe una inscripción íntegra para validar. Revisa alumno, grupo y periodo."));
        var registro = rows.get(0);
        if (!inscripcionVigente(registro.get("estado_inscripcion")))
            return ResponseEntity.status(409).body(Map.of("mensaje", "La inscripción debe estar vigente (Inscrito o Activo)"));
        if (!"Activo".equals(registro.get("situacion_registro")))
            return ResponseEntity.status(422).body(Map.of("mensaje",
                "El expediente del estudiante requiere cotejo de identidad antes de validarlo"));
        String matricula = String.valueOf(registro.getOrDefault("numero_control", ""));
        String nombre = String.valueOf(registro.getOrDefault("nombreLegalEstudiante", ""));
        if (!matricula.matches("[0-9]{8}") || nombre.isBlank() || "null".equals(nombre))
            return ResponseEntity.status(422).body(Map.of("mensaje",
                "Faltan datos de identidad válidos (nombre y número de control de 8 dígitos)"));
        if ("Validada".equals(registro.get("estado_admision")))
            return ResponseEntity.ok(Map.of("mensaje", "Los datos de esta inscripción ya fueron validados. La acreditación académica es un paso independiente.",
                "datosValidados", true, "acreditada", false));

        int actualizadas = jdbcTemplate.update("""
            UPDATE dbo.inscripcion
               SET estado_admision=N'Validada', fecha_validacion=SYSDATETIME(),
                   id_usuario_validacion=?
             WHERE id_inscripcion=? AND estado_inscripcion IN (N'Inscrito',N'Activo')
               AND COALESCE(estado_admision,N'')<>N'Validada'
            """, idUsuario, idInscripcion);
        if (actualizadas != 1)
            return ResponseEntity.status(409).body(Map.of("mensaje", "La inscripción cambió durante la validación. Actualiza la lista."));
        jdbcTemplate.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha) VALUES(?,N'VALIDAR_DATOS',N'inscripcion',?,N'Validación administrativa de identidad',SYSDATETIME())",idUsuario,String.valueOf(idInscripcion));
        return ResponseEntity.ok(Map.of(
            "mensaje", "Datos de inscripción validados. Falta acreditar la actividad cuando existan calificación y asistencia suficientes.",
            "datosValidados", true, "acreditada", false));
    }

    /**
     * Segunda fase: acredita SOLO si el docente registró calificación >=70 y
     * asistencias >=80%. El resultado se atribuye al usuario autenticado.
     * Acepta inscripciones cuyos datos ya fueron validados en la primera fase.
     */
    // GUÍA: Comprobación de validar registro. Revisar qué condición permite o impide continuar antes de modificarla.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int idInscripcion, HttpSession session.
    @Transactional
    public ResponseEntity<?> validarRegistro(int idInscripcion, HttpSession session) {
        if (!autorizado(session)) return denegado();
        Integer idUsuario = uid(session);
        if (idUsuario == null) return ResponseEntity.status(401).body(Map.of("mensaje", "Sesión inválida"));
        if (idInscripcion <= 0) return ResponseEntity.badRequest().body(Map.of("mensaje", "Inscripción inválida"));

        jdbcTemplate.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante WHERE i.id_inscripcion=?",idInscripcion);
        // Bloquear grupo antes de leer asistencias para coordinar con el pase de lista.
        jdbcTemplate.queryForList("SELECT g.id_grupo FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_grupo=g.id_grupo WHERE i.id_inscripcion=?",idInscripcion);
        var rows = jdbcTemplate.queryForList("""
            SELECT i.estado_inscripcion, i.estado_admision, i.id_grupo, e.situacion_registro,e.numero_control,e.nombreLegalEstudiante
            FROM dbo.inscripcion i
            INNER JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
            WHERE i.id_inscripcion=?
            """, idInscripcion);
        if (rows.isEmpty()) return ResponseEntity.status(404).body(Map.of("mensaje", "Inscripción no encontrada"));
        var registro = rows.get(0);
        if (!inscripcionVigente(registro.get("estado_inscripcion")))
            return ResponseEntity.status(409).body(Map.of("mensaje", "Solo se acreditan inscripciones vigentes (Inscrito o Activo)"));
        if (!"Activo".equals(registro.get("situacion_registro")))
            return ResponseEntity.status(422).body(Map.of("mensaje", "El expediente requiere cotejo de identidad antes de acreditarse"));

        // V20.30.2: la validación académica exige la misma identidad oficial que la administrativa.
        if(!String.valueOf(registro.get("numero_control")).matches("[0-9]{8}") || registro.get("nombreLegalEstudiante")==null || String.valueOf(registro.get("nombreLegalEstudiante")).isBlank())
            return ResponseEntity.status(422).body(Map.of("mensaje","Se requiere matrícula oficial y nombre del estudiante."));
        Integer cierre=jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            WHERE i.id_inscripcion=? AND COALESCE(g.fecha_fin,p.fecha_fin) < ?
            """,Integer.class,idInscripcion,java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
        if(cierre==null||cierre==0)return ResponseEntity.status(409).body(Map.of("mensaje","La actividad debe concluir antes de la acreditación académica."));
        var calRows = jdbcTemplate.queryForList(
            "SELECT calificacion FROM dbo.calificacion WHERE id_inscripcion=?", idInscripcion);
        BigDecimal calificacion = null;
        if(calRows.size()>1)return ResponseEntity.status(409).body(Map.of("mensaje","Hay más de una calificación final; Jefatura debe revisar la inscripción."));
        if (calRows.size()==1 && calRows.get(0).get("calificacion") instanceof Number numero)
            calificacion = new BigDecimal(numero.toString());
        if (calificacion == null)
            return ResponseEntity.status(422).body(Map.of("mensaje", "El docente debe registrar primero la calificación"));
        if (calificacion.compareTo(new BigDecimal("100")) > 0)
            return ResponseEntity.status(422).body(Map.of("mensaje","La calificación final excede 100; requiere revisión."));
        if (calificacion.compareTo(new BigDecimal("70")) < 0)
            return ResponseEntity.status(422).body(Map.of("mensaje",
                "La calificación no alcanza 70 (registrada: " + calificacion.toPlainString() + ")"));

        // El denominador son las fechas impartidas al GRUPO, no únicamente
        // las filas capturadas para esta persona; evita asistencias del 100% falsas.
        if (sgcc.modulos.maestros.AsistenciaAcademica.tieneConflicto(jdbcTemplate,idInscripcion))
            return ResponseEntity.status(409).body(Map.of("mensaje","Asistencias contradictorias; requiere conciliación antes de acreditar."));
        var asistRows = jdbcTemplate.queryForList("""
            SELECT COUNT(DISTINCT CAST(a.fecha_clase AS date)) AS total,
                   (SELECT COUNT(DISTINCT CAST(presente.fecha_clase AS date)) FROM dbo.asistencia presente
                    WHERE presente.id_inscripcion=?
                      AND presente.estado_asistencia=N'Presente') AS presentes
            FROM dbo.asistencia a
            JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion
            WHERE i.id_grupo=(SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?)
            """, idInscripcion, idInscripcion);
        long total = ((Number) asistRows.get(0).get("total")).longValue();
        long presentes = ((Number) asistRows.get(0).get("presentes")).longValue();
        if (total == 0)
            return ResponseEntity.status(422).body(Map.of("mensaje", "El docente debe registrar las asistencias antes de acreditar"));
        if (presentes * 100L < 80L * total)
            return ResponseEntity.status(422).body(Map.of("mensaje",
                "La asistencia registrada no alcanza 80 % (" + presentes + "/" + total + " clases)"));

        // V20.30.5: si ya existe nota administrativa antigua, verificarla antes de una nueva acreditación.
        Integer calculada=sgcc.modulos.maestros.MaestroService.calificacionCalculada(jdbcTemplate,idInscripcion,((Number)registro.get("id_grupo")).intValue());
        if(calculada==null||calificacion.compareTo(BigDecimal.valueOf(calculada))!=0)
            return ResponseEntity.status(409).body(Map.of("mensaje","La nota final no coincide con una rúbrica completa; requiere revisión institucional."));

        // No sobrescribir un rechazo histórico previo: se requiere revisión de Jefatura.
        var previas = jdbcTemplate.queryForList(
            "SELECT resultado FROM dbo.validacion_departamento WITH(UPDLOCK,HOLDLOCK) WHERE id_inscripcion=?", idInscripcion);
        // K04: dos resultados incluso iguales requieren conciliación.
        if (previas.size()>1 || previas.stream().anyMatch(fila -> !"Validada".equals(fila.get("resultado"))))
            return ResponseEntity.status(409).body(Map.of("mensaje",
                "Existe una validación departamental previa con otro resultado. Debe revisarla Jefatura."));

        int actualizadas = jdbcTemplate.update("""
            UPDATE dbo.inscripcion
               SET estado_admision=N'Validada', estado_inscripcion=N'Acreditado',
                   fecha_validacion=CASE WHEN estado_admision=N'Validada' THEN fecha_validacion ELSE SYSDATETIME() END,
                   id_usuario_validacion=CASE WHEN estado_admision=N'Validada' THEN id_usuario_validacion ELSE ? END,
                   fecha_acreditacion=SYSUTCDATETIME(),id_usuario_acreditacion=?
             WHERE id_inscripcion=? AND estado_inscripcion IN (N'Inscrito',N'Activo')
            """, idUsuario, idUsuario, idInscripcion);
        if (actualizadas != 1)
            return ResponseEntity.status(409).body(Map.of("mensaje", "La inscripción ya cambió. Actualiza la lista."));
        // Conservar un único resultado histórico de validación por inscripción.
        jdbcTemplate.update("""
            INSERT INTO dbo.validacion_departamento(id_inscripcion,resultado,id_usuario)
            SELECT ?,N'Validada',?
            WHERE NOT EXISTS (
                SELECT 1 FROM dbo.validacion_departamento WITH (UPDLOCK,HOLDLOCK)
                WHERE id_inscripcion=?
            )
            """, idInscripcion, idUsuario, idInscripcion);
        // N03: conservar el responsable en el historial de auditoría, además de la inscripción.
        jdbcTemplate.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha) VALUES(?,N'ACREDITAR_ACTIVIDAD',N'inscripcion',?,N'Acreditación académica tras revisar nota y asistencia',SYSDATETIME())",idUsuario,String.valueOf(idInscripcion));
        return ResponseEntity.ok(Map.of("mensaje", "Actividad acreditada correctamente: calificación y asistencia verificadas",
            "datosValidados", true, "acreditada", true));
    }

    /**
     * Recupera la lista de alumnos acreditados y el estado de sus constancias.
     * Realiza una unión para verificar si el alumno ya cuenta con un folio generado.
     *
     * @return Lista de mapas con los datos necesarios para la vista de constancias.
     */
    /**
     * Recupera la lista de alumnos acreditados y el estado de sus constancias.
     * Incluye la fecha de emisión y la carrera del alumno para la vista previa.
     *
     * @return Lista de mapas con los datos necesarios para la vista de constancias.
     */
    /**
     * Incluye acreditados ordinarios y folios históricos pendientes de revisión.
     * Los históricos NO son emitibles hasta recibir autorización de Jefatura.
     */
    // GUÍA: Consulta o preparación de obtener constancias. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: sgcc_credito_extraescolar, constancia, estudiante, actividad, sgcc_revision_constancia_historica, inscripcion, grupo, periodo, calificacion.
    // Entradas: HttpSession session, int despues, String actividad, String estado.
    public ResponseEntity<?> getConstancias(HttpSession session, int despues, String actividad, String estado) {
        if (!autorizado(session)) return denegado();
        // J05/J06: la constancia es la entidad principal; sólo una revisión explícita vincula una inscripción.
        String sql = """
            SELECT -co.id_constancia AS id, i.id_inscripcion AS idInscripcion,
                   i.estado_inscripcion AS estadoInscripcion,e.numero_control AS matricula,
                   LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS alumno,
                   a.nombre_actividad AS actividad,COALESCE(p.nombre_periodo,N'Por conciliar') AS periodo,
                   -- L02: conservar nota documental y nota vinculada sin confundirlas.
                   co.calificacion_final AS calificacion, c.calificacion AS calificacionVinculada,
                   CASE WHEN COALESCE(c.cantidad,0)>1 THEN 1 ELSE 0 END AS revisionCalificacion,0 AS periodosAcreditados,COALESCE(e.id_carrera,N'—') AS carrera,
                   co.folio,co.id_constancia AS idConstancia,co.estado_constancia AS estadoConstancia,
                   CASE WHEN EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=co.id_constancia) THEN 1 ELSE 0 END AS conciliadaEnLibro,
                   CASE WHEN i.id_inscripcion IS NULL THEN 0 ELSE 1 END AS autorizadaHistorica,
                   CONVERT(varchar(10),co.fecha_generacion,23) AS fechaGeneracion,
                   CASE WHEN i.id_inscripcion IS NULL OR c.cantidad>1 OR NULLIF(LTRIM(RTRIM(co.folio)),N'') IS NULL OR (co.calificacion_final IS NOT NULL AND c.calificacion IS NOT NULL AND co.calificacion_final<>c.calificacion) THEN 1 ELSE 0 END AS requiereConciliacion
            FROM dbo.constancia co
            JOIN dbo.estudiante e ON e.id_estudiante=co.id_estudiante
            JOIN dbo.actividad a ON a.id_actividad=co.id_actividad
            OUTER APPLY (SELECT CASE WHEN COUNT(*)=1 THEN MAX(id_inscripcion) END AS id_inscripcion FROM dbo.sgcc_revision_constancia_historica WHERE id_constancia=co.id_constancia) rev
            LEFT JOIN dbo.inscripcion i ON i.id_inscripcion=rev.id_inscripcion AND i.id_estudiante=co.id_estudiante
                AND EXISTS(SELECT 1 FROM dbo.grupo g WHERE g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad)
            LEFT JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            LEFT JOIN (SELECT id_inscripcion,COUNT(*) cantidad,CASE WHEN COUNT(*)=1 THEN MAX(calificacion) END calificacion FROM dbo.calificacion GROUP BY id_inscripcion) c ON c.id_inscripcion=i.id_inscripcion
            WHERE (co.estado_constancia IS NULL OR co.estado_constancia<>N'Cancelada') AND co.id_constancia>?
              AND (?=N'' OR a.nombre_actividad=?)
              AND (?=N'' OR (?=N'generated' AND co.estado_constancia=N'Generada' AND NULLIF(LTRIM(RTRIM(co.folio)),N'') IS NOT NULL)
                OR (?=N'review' AND (co.estado_constancia IS NULL OR co.estado_constancia<>N'Generada' OR NULLIF(LTRIM(RTRIM(co.folio)),N'') IS NULL)))
            ORDER BY co.id_constancia OFFSET 0 ROWS FETCH NEXT 101 ROWS ONLY
            """;
        return ResponseEntity.ok(pagina(jdbcTemplate.queryForList(sql,despues,actividad,actividad,estado,estado,estado),"idConstancia"));
    }

    // M11: cursor estable por ID; 101 filas permiten detectar si existe otra página.
    // GUÍA: Auxiliar de pagina: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: java.util.List<Map<String, Object>> filas, String clave.
    private Map<String,Object> pagina(java.util.List<Map<String,Object>> filas,String clave){
        boolean mas=filas.size()>100;
        var visibles=filas.subList(0,Math.min(100,filas.size()));
        int siguiente=visibles.isEmpty()?0:((Number)visibles.get(visibles.size()-1).get(clave)).intValue();
        return Map.of("filas",visibles,"hayMas",mas,"siguiente",siguiente);
    }
    // GUÍA: Auxiliar de actividades constancias: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: constancia, actividad.
    // Entradas: HttpSession session.
    public ResponseEntity<?> actividadesConstancias(HttpSession session){
        if(!autorizado(session))return denegado();
        return ResponseEntity.ok(jdbcTemplate.queryForList("SELECT DISTINCT a.nombre_actividad AS actividad FROM dbo.constancia c JOIN dbo.actividad a ON a.id_actividad=c.id_actividad WHERE c.estado_constancia IS NULL OR c.estado_constancia<>N'Cancelada' ORDER BY actividad"));
    }
    /**
     * Genera una nueva constancia para una inscripción acreditada.
     * Crea un folio único basado en la fecha y guarda el registro en la base de datos.
     *
     * @param idInscripcion Identificador único de la inscripción.
     * @return Respuesta HTTP con el folio generado o el mensaje de error.
     */
    // GUÍA: Auxiliar de generar constancia: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int idInscripcion, HttpSession session.
    @Transactional
    public ResponseEntity<?> generarConstancia(int idInscripcion, HttpSession session) {
        if (!autorizado(session)) return denegado();
        // V20.29: la emisión anterior no reserva evidencias y podría duplicar créditos.
        return ResponseEntity.status(409).body(Map.of("mensaje","Usa Seguimiento de créditos para validar dos evidencias y generar un folio independiente."));
    }

    /**
     * Genera los datos para el reporte de alumnos inscritos por actividad.
     * Agrupa las inscripciones por el nombre de la actividad y realiza un conteo
     * de los alumnos basándose en su género registrado.
     *
     * @return Lista de mapas con la actividad, cantidad de mujeres, hombres y total.
     */
    // GUÍA: Consulta o preparación de obtener reporte genero. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: inscripcion, estudiante, grupo, actividad.
    // Entradas: HttpSession session.
    public ResponseEntity<?> getReporteGenero(HttpSession session) {
        if (!autorizado(session)) return denegado();
        String sql = "SELECT a.nombre_actividad AS actividad, " +
                "SUM(CASE WHEN e.id_genero = 'F' THEN 1 ELSE 0 END) AS mujeres, " +
                "SUM(CASE WHEN e.id_genero = 'M' THEN 1 ELSE 0 END) AS hombres, " +
                // SGCC V20.28: no descartar a personas no binarias ni a quien no respondió.
                "SUM(CASE WHEN e.id_genero = 'NB' THEN 1 ELSE 0 END) AS no_binarios, " +
                "SUM(CASE WHEN e.id_genero IS NOT NULL AND LTRIM(RTRIM(e.id_genero)) <> '' " +
                "AND e.id_genero NOT IN ('F','M','NB') THEN 1 ELSE 0 END) AS otros, " +
                "SUM(CASE WHEN e.id_genero IS NULL OR LTRIM(RTRIM(e.id_genero)) = '' THEN 1 ELSE 0 END) AS sin_dato, " +
                "COUNT(i.id_inscripcion) AS total " +
                "FROM dbo.inscripcion i " +
                "INNER JOIN dbo.estudiante e ON i.id_estudiante = e.id_estudiante " +
                "INNER JOIN dbo.grupo g ON i.id_grupo = g.id_grupo " +
                "INNER JOIN dbo.actividad a ON g.id_actividad = a.id_actividad " +
                "WHERE i.estado_inscripcion IN ('Inscrito', 'Activo', 'Acreditado') " +
                "GROUP BY a.nombre_actividad";
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql));
    }

    /**
     * Recupera el historial completo de actividades de todos los alumnos.
     * Une las tablas de inscripción, estudiante, grupo, actividad, periodo,
     * calificación y constancia para construir el reporte exportable.
     *
     * @return Lista de mapas con los datos del historial.
     */
    // GUÍA: Consulta o preparación de obtener historial completo. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: validacion_departamento, inscripcion, estudiante, grupo, actividad, categoria_actividad, periodo, calificacion, constancia, sgcc_revision_constancia_historica.
    // Entradas: HttpSession session, int despues.
    public ResponseEntity<?> getHistorialCompleto(HttpSession session,int despues) {
        if (!autorizado(session)) return denegado();
        String sql = "SELECT i.id_inscripcion AS idInscripcion,e.numero_control AS matricula, " +
                "LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante, ' ', ISNULL(e.primerApellidoLegalEstudiante, ''),' ',ISNULL(e.segundoApellidoLegalEstudiante,'')))) AS alumno, " +
                "a.nombre_actividad AS actividad, " +
                "ISNULL(cat.nombre_categoria, 'Sin categoría') AS categoria, " +
                "g.nombre_grupo AS grupo, " +
                "p.nombre_periodo AS periodo, " +
                "i.estado_inscripcion AS estatus, " +
                "c.calificacion AS calificacion, " +
                "CASE WHEN (SELECT COUNT(*) FROM dbo.validacion_departamento val WHERE val.id_inscripcion=i.id_inscripcion)>1 THEN N'En revisión' " +
                "WHEN EXISTS (SELECT 1 FROM dbo.validacion_departamento val WHERE val.id_inscripcion=i.id_inscripcion AND val.resultado=N'Validada') THEN N'Si' ELSE N'No' END AS validado, " +
                "CASE WHEN COALESCE(c.cantidad,0)>1 THEN 1 ELSE 0 END AS revision_calificacion, " +
                "ISNULL(con.folio, '') AS folio " +
                "FROM dbo.inscripcion i " +
                "INNER JOIN dbo.estudiante e ON i.id_estudiante = e.id_estudiante " +
                "INNER JOIN dbo.grupo g ON i.id_grupo = g.id_grupo " +
                "INNER JOIN dbo.actividad a ON g.id_actividad = a.id_actividad " +
                "LEFT JOIN dbo.categoria_actividad cat ON a.id_categoria = cat.id_categoria " +
                "INNER JOIN dbo.periodo p ON i.id_periodo = p.id_periodo " +
                "LEFT JOIN (SELECT id_inscripcion,COUNT(*) cantidad,CASE WHEN COUNT(*)=1 THEN MAX(calificacion) END calificacion FROM dbo.calificacion GROUP BY id_inscripcion) c ON i.id_inscripcion = c.id_inscripcion " +
                "OUTER APPLY (SELECT CASE WHEN COUNT(*)=1 THEN MAX(con0.folio) END folio FROM dbo.constancia con0 JOIN dbo.sgcc_revision_constancia_historica rev ON rev.id_constancia=con0.id_constancia " +
                "WHERE con0.id_estudiante=i.id_estudiante AND con0.id_actividad=a.id_actividad " +
                "AND rev.id_inscripcion=i.id_inscripcion AND con0.estado_constancia<>N'Cancelada') con " +
                "WHERE i.id_inscripcion>? ORDER BY i.id_inscripcion OFFSET 0 ROWS FETCH NEXT 101 ROWS ONLY";
        return ResponseEntity.ok(pagina(jdbcTemplate.queryForList(sql,despues),"idInscripcion"));
    }
    /** M05: libro de créditos separado de documentos históricos, una fila por crédito. */
    // GUÍA: Auxiliar de reporte creditos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: sgcc_credito_extraescolar, estudiante, sgcc_credito_evidencia.
    // Entradas: HttpSession session, int despues.
    public ResponseEntity<?> reporteCreditos(HttpSession session,int despues){
        if(!autorizado(session))return denegado();
        var filas=jdbcTemplate.queryForList("""
            SELECT k.id_credito AS idCredito,e.numero_control AS matricula,
              LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',e.primerApellidoLegalEstudiante,N' ',e.segundoApellidoLegalEstudiante))) AS alumno,
              k.numero,k.folio,k.id_constancia_historica AS idHistorica,k.fecha_validacion AS fecha,
              ev.cantidad AS evidencias,ev.periodo1,ev.actividad1,ev.nota1,ev.periodo2,ev.actividad2,ev.nota2
            FROM dbo.sgcc_credito_extraescolar k JOIN dbo.estudiante e ON e.id_estudiante=k.id_estudiante
            OUTER APPLY (SELECT COUNT(*) cantidad,
              CASE WHEN COUNT(CASE WHEN posicion=1 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=1 THEN periodo END) END periodo1,
              CASE WHEN COUNT(CASE WHEN posicion=1 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=1 THEN actividad END) END actividad1,
              CASE WHEN COUNT(CASE WHEN posicion=1 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=1 THEN calificacion END) END nota1,
              CASE WHEN COUNT(CASE WHEN posicion=2 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=2 THEN periodo END) END periodo2,
              CASE WHEN COUNT(CASE WHEN posicion=2 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=2 THEN actividad END) END actividad2,
              CASE WHEN COUNT(CASE WHEN posicion=2 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=2 THEN calificacion END) END nota2
              FROM dbo.sgcc_credito_evidencia WHERE id_credito=k.id_credito AND id_estudiante=k.id_estudiante) ev
            WHERE k.id_credito>? ORDER BY k.id_credito OFFSET 0 ROWS FETCH NEXT 101 ROWS ONLY
            """,despues);
        return ResponseEntity.ok(pagina(filas,"idCredito"));
    }

}