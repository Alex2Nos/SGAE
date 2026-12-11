// [BÁSICO] Código de Java / alumnos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/alumnos/PortalAlumnoService.java.md
package sgae.modulos.alumnos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase PortalAlumnoService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class PortalAlumnoService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.creditos.CreditoService creditos;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public PortalAlumnoService(SqlRepository sql, sgae.modulos.creditos.CreditoService creditos) { this.sql = sql; this.creditos=creditos; }
    // [BÁSICO] Función/método expediente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> expediente(HttpSession sesion) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!"alumno".equals(sesion.getAttribute("role")) ||
                !(sesion.getAttribute("userId") instanceof Number usuario)) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso exclusivo del estudiante"));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado perfiles; se reutiliza en las instrucciones siguientes.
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
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (perfiles.size()!=1) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(404).body(Map.of("mensaje", "No hay expediente vinculado a la cuenta. Contacta a Secretaría."));
        }
        // [BÁSICO] Prepara un valor llamado perfil; se reutiliza en las instrucciones siguientes.
        var perfil = perfiles.get(0);
        // [BÁSICO] Prepara un valor llamado idEstudiante; se reutiliza en las instrucciones siguientes.
        int idEstudiante = ((Number) perfil.get("id_estudiante")).intValue();

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado historial; se reutiliza en las instrucciones siguientes.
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

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado constancias; se reutiliza en las instrucciones siguientes.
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
        // [BÁSICO] Prepara un valor llamado resultado; se reutiliza en las instrucciones siguientes.
        Map<String,Object> resultado = new LinkedHashMap<>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resultado.put("perfil", perfil);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resultado.put("historial", historial);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resultado.put("constancias", constancias);
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{resultado.put("avanceCreditos", creditos.resumen(idEstudiante));}
        catch(sgae.modulos.creditos.CreditoService.LibroInconsistente ex){
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            resultado.put("avanceCreditos",Map.of("revisionRequerida",true));
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(resultado);
    }
}
