/*
 * GUÍA SGCC UI13.39 | Servicio de Notificaciones: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/notificaciones/NotificacionService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: NotificacionService, avisarBajaGrupo, listar, marcarLeida, avisosProvisionales, idEstudiante.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/notificaciones/NotificacionService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: NotificacionService, avisarBajaGrupo, listar, marcarLeida, avisosProvisionales, idEstudiante
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/notificaciones/NotificacionService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.notificaciones;

import jakarta.servlet.http.HttpSession;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import sgcc.comun.persistencia.SqlRepository;

/** Avisos internos persistentes. Nunca altera las inscripciones ni elimina historial. */
@Service
public class NotificacionService {
    private final SqlRepository sql;
    public NotificacionService(SqlRepository sql) { this.sql=sql; }

    /** Debe invocarse dentro de la misma transacción que la baja de la oferta. */
    // GUÍA: Auxiliar de avisar baja grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_notificacion, inscripcion, grupo, actividad. Llama a: update.
    // Entradas: int idGrupo.
    public void avisarBajaGrupo(int idGrupo) {
        sql.update("""
            INSERT INTO dbo.sgcc_notificacion(id_estudiante,id_grupo,tipo,mensaje)
            SELECT DISTINCT i.id_estudiante,i.id_grupo,N'BAJA_ACTIVIDAD',
                   LEFT(CONCAT(N'La actividad ',a.nombre_actividad,N' (grupo ',g.nombre_grupo,
                     N') ya no se encuentra vigente. Consulta a Extraescolares para revisar tu inscripción.'),300)
            FROM dbo.inscripcion i
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            WHERE i.id_grupo=? AND i.estado_inscripcion NOT IN (N'Cancelada',N'Rechazada')
            """, idGrupo);
    }
    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: sgcc_notificacion, sgcc_aviso_horario.
    // Entradas: HttpSession session.
    public ResponseEntity<?> listar(HttpSession session) {
        Integer id=idEstudiante(session);
        if(id==null)return ResponseEntity.status(403).body(Map.of("mensaje","Requiere sesión de estudiante"));
        List<Map<String,Object>> avisos=sql.queryForList("""
            SELECT id_notificacion AS id,tipo,mensaje,leida,fecha_creacion
            FROM dbo.sgcc_notificacion WHERE id_estudiante=?
            UNION ALL SELECT -id_aviso,N'HORARIO_CAMBIO',mensaje,leida,fecha_creacion FROM dbo.sgcc_aviso_horario WHERE id_estudiante=?
            ORDER BY fecha_creacion DESC,id DESC
            """,id,id);
        return ResponseEntity.ok(avisos);
    }
    // GUÍA: Auxiliar de marcar leida: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: sgcc_aviso_horario, sgcc_notificacion.
    // Entradas: int idAviso, HttpSession session.
    public ResponseEntity<?> marcarLeida(int idAviso,HttpSession session) {
        Integer est=idEstudiante(session);
        if(est==null)return ResponseEntity.status(403).body(Map.of("mensaje","Requiere sesión de estudiante"));
        int n=idAviso<0?sql.update("UPDATE dbo.sgcc_aviso_horario SET leida=1 WHERE id_aviso=? AND id_estudiante=?",-(long)idAviso,est):sql.update("UPDATE dbo.sgcc_notificacion SET leida=1 WHERE id_notificacion=? AND id_estudiante=?",idAviso,est);
        return n==1?ResponseEntity.ok(Map.of("mensaje","Notificación leída")):ResponseEntity.notFound().build();
    }
    // UI5: acceso provisional limitado únicamente a avisos de horario de su inscripción actual.
    // GUÍA: Auxiliar de avisos provisionales: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_aviso_horario, inscripcion, periodo. Llama a: queryForList.
    // Entradas: SqlRepository sql, int est.
    public static List<Map<String,Object>> avisosProvisionales(SqlRepository sql,int est){return sql.queryForList("""
       SELECT -a.id_aviso AS id,N'HORARIO_CAMBIO' AS tipo,a.mensaje,a.leida,a.fecha_creacion FROM dbo.sgcc_aviso_horario a
       WHERE a.id_estudiante=? AND EXISTS(SELECT 1 FROM dbo.inscripcion i JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE i.id_estudiante=a.id_estudiante AND i.id_grupo=a.id_grupo AND i.estado_inscripcion IN(N'Inscrito',N'Activo') AND p.periodo_actual=1) ORDER BY a.fecha_creacion DESC
       """,est);}
    // GUÍA: Auxiliar de identificador estudiante: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante, usuario. Llama a: query.
    // Entradas: HttpSession s.
    private Integer idEstudiante(HttpSession s){
        if(!"alumno".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number id))return null;
        return sql.query("""
            SELECT e.id_estudiante FROM dbo.estudiante e JOIN dbo.usuario u
              ON u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control WHERE u.id_usuario=? AND u.usuario_activo=1 AND (SELECT COUNT(*) FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario)=1
            """,rs->rs.next()?rs.getInt(1):null,id.intValue());
    }
}
