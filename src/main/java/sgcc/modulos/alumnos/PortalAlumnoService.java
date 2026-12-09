/*
 * GUÍA SGCC UI13.39 | Servicio de Expediente estudiantil: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/alumnos/PortalAlumnoService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: PortalAlumnoService, expediente.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/alumnos/PortalAlumnoService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: PortalAlumnoService, expediente
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/alumnos/PortalAlumnoService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.alumnos;

import jakarta.servlet.http.HttpSession;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import sgcc.comun.persistencia.SqlRepository;

/**
 * Expediente leído desde la base configurada (SGCC_BD por defecto) y restringido a la cuenta autenticada.
 * Las constancias sin evidencia de emisión solo se consultan, no se imprimen como oficiales.
 */
@Service
public class PortalAlumnoService {
    private final SqlRepository sql;
    private final sgcc.modulos.creditos.CreditoService creditos;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository sql, sgcc.modulos.creditos.CreditoService creditos.
    public PortalAlumnoService(SqlRepository sql, sgcc.modulos.creditos.CreditoService creditos) { this.sql = sql; this.creditos=creditos; }
    // GUÍA: Auxiliar de expediente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, estudiante, carrera, turno, periodo, asistencia, inscripcion, grupo, actividad, calificacion, constancia, sgcc_revision_constancia_historica. Llama a: queryForList, resumen.
    // Entradas: HttpSession sesion.
    public ResponseEntity<?> expediente(HttpSession sesion) {
        if (!"alumno".equals(sesion.getAttribute("role")) ||
                !(sesion.getAttribute("userId") instanceof Number usuario)) {
            return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso exclusivo del estudiante"));
        }
        // La matrícula se resuelve EN EL SERVIDOR desde la cuenta; no se acepta id_estudiante del navegador.
        List<Map<String, Object>> perfiles = sql.queryForList("""
            SELECT e.id_estudiante, e.numero_control AS matricula,
                   e.numero_aspirante AS matriculaIngreso,
                   CASE WHEN e.numero_control LIKE N'REG-%' OR LEN(e.numero_control)<>8 OR e.numero_control LIKE N'%[^0-9]%' THEN N'Matrícula provisional'
                        ELSE N'NoControl oficial' END AS tipoIdentificador,
                   LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',
                         COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',
                         COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS nombre,
                   COALESCE(c.nombre_carrera,N'Sin carrera') AS carrera,
                   e.semestre_actual AS semestre, t.nombre_turno AS turno, p.nombre_periodo AS periodoIngreso,
                   COALESCE(e.situacion_registro,N'Requiere revisión') AS situacion
            FROM dbo.usuario u
            JOIN dbo.estudiante e ON e.id_usuario=u.id_usuario AND e.numero_control=u.usuario_login
            LEFT JOIN dbo.carrera c ON c.clave_carrera=e.id_carrera
            LEFT JOIN dbo.turno t ON t.id_turno=e.id_turno
            LEFT JOIN dbo.periodo p ON p.id_periodo=e.id_periodo_ingreso
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND (SELECT COUNT(*) FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario)=1
            """, usuario.intValue());
        if (perfiles.size()!=1) {
            return ResponseEntity.status(404).body(Map.of("mensaje", "No hay expediente vinculado a la cuenta. Contacta a Secretaría."));
        }
        var perfil = perfiles.get(0);
        int idEstudiante = ((Number) perfil.get("id_estudiante")).intValue();

        List<Map<String, Object>> historial = sql.queryForList("""
            SELECT i.id_inscripcion AS id, a.nombre_actividad AS actividad,
                   g.nombre_grupo AS grupo, COALESCE(g.horario_texto,N'Por definir') AS horario,
                   p.nombre_periodo AS periodo, i.estado_inscripcion AS estado,
                   cal.calificacion, CASE WHEN cal.cantidad>1 THEN 1 ELSE 0 END AS calificacionEnRevision, CONVERT(varchar(10),i.fecha_inscripcion,23) AS fecha,
                   CASE WHEN EXISTS(SELECT 1 FROM dbo.asistencia ax JOIN dbo.asistencia bx
                        ON ax.id_inscripcion=bx.id_inscripcion AND CAST(ax.fecha_clase AS date)=CAST(bx.fecha_clase AS date)
                        WHERE ax.id_inscripcion=i.id_inscripcion AND COALESCE(ax.estado_asistencia,N'')<>COALESCE(bx.estado_asistencia,N'')) THEN 1 ELSE 0 END AS asistenciaEnRevision,
                   (SELECT CASE WHEN EXISTS(SELECT 1 FROM dbo.asistencia ax JOIN dbo.asistencia bx
                        ON ax.id_inscripcion=bx.id_inscripcion AND CAST(ax.fecha_clase AS date)=CAST(bx.fecha_clase AS date)
                        WHERE ax.id_inscripcion=i.id_inscripcion AND COALESCE(ax.estado_asistencia,N'')<>COALESCE(bx.estado_asistencia,N''))
                        OR COUNT(DISTINCT CAST(asi.fecha_clase AS date))=0 THEN NULL
                        ELSE CONVERT(int, ROUND(100.0 *
                            (SELECT COUNT(DISTINCT CAST(presente.fecha_clase AS date)) FROM dbo.asistencia presente
                             WHERE presente.id_inscripcion=i.id_inscripcion
                               AND presente.estado_asistencia=N'Presente') /
                            COUNT(DISTINCT CAST(asi.fecha_clase AS date)), 0)) END
                    FROM dbo.asistencia asi
                    JOIN dbo.inscripcion ia ON ia.id_inscripcion=asi.id_inscripcion
                    WHERE ia.id_grupo=i.id_grupo) AS asistencia
            FROM dbo.inscripcion i
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            OUTER APPLY(SELECT CASE WHEN COUNT(*)=1 THEN MAX(c.calificacion) ELSE NULL END AS calificacion,
                COUNT(*) AS cantidad FROM dbo.calificacion c WHERE c.id_inscripcion=i.id_inscripcion) cal
            WHERE i.id_estudiante=? ORDER BY i.fecha_inscripcion DESC, i.id_inscripcion DESC
            """, idEstudiante);

        List<Map<String, Object>> constancias = sql.queryForList("""
            SELECT con.id_constancia AS id, con.folio, act.nombre_actividad AS actividad,
                   con.estado_constancia AS estado,
                   con.creditos_otorgados AS creditos,
                   CONVERT(varchar(10),con.fecha_generacion,23) AS fecha,
                   CASE WHEN rev.id_revision IS NOT NULL THEN
                        CASE WHEN rev.fecha_emision IS NOT NULL THEN CAST(1 AS bit) ELSE CAST(0 AS bit) END
                        WHEN con.estado_constancia IN (N'Autorizada',N'Emitida',N'Enviada',N'Entregada') THEN CAST(1 AS bit)
                        WHEN con.estado_constancia=N'Generada'
                          AND (SELECT COUNT(DISTINCT i.id_periodo)
                               FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
                               JOIN dbo.calificacion c ON c.id_inscripcion=i.id_inscripcion
                               WHERE i.id_estudiante=con.id_estudiante
                                 AND g.id_actividad=con.id_actividad
                                 AND i.estado_inscripcion=N'Acreditado' AND c.calificacion>=70)>=2
                             THEN CAST(1 AS bit)
                        ELSE CAST(0 AS bit) END AS imprimible
            FROM dbo.constancia con
            JOIN dbo.actividad act ON act.id_actividad=con.id_actividad
            LEFT JOIN dbo.sgcc_revision_constancia_historica rev ON rev.id_constancia=con.id_constancia
            WHERE con.id_estudiante=? AND con.estado_constancia<>N'Cancelada'
            ORDER BY con.fecha_generacion DESC,con.id_constancia DESC
            """, idEstudiante);
        Map<String,Object> resultado = new LinkedHashMap<>();
        resultado.put("perfil", perfil);
        resultado.put("historial", historial);
        resultado.put("constancias", constancias);
        try{resultado.put("avanceCreditos", creditos.resumen(idEstudiante));}
        catch(sgcc.modulos.creditos.CreditoService.LibroInconsistente ex){
            resultado.put("avanceCreditos",Map.of("revisionRequerida",true));
        }
        return ResponseEntity.ok(resultado);
    }
}
