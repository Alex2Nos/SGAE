/*
 * GUÍA SGCC UI13.39 | Servicio de Eventos y asistencia: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/eventos/EventoAsistenciaService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: EventoAsistenciaService, usuario, sinPermiso, pertenece, listarEventos, alumnos, registrar, paseLista, corregir.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/eventos/EventoAsistenciaService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: EventoAsistenciaService, usuario, sinPermiso, pertenece, listarEventos, alumnos, registrar, paseLista, corregir
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: G03, G04 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/eventos/EventoAsistenciaService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.eventos;

import jakarta.servlet.http.HttpSession;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;
import sgcc.comun.validacion.NumeroEntero;

/**
 * Pase de lista / observación de alumnos en eventos.
 * Solo un DOCENTE activo puede certificar a alumnos de sus grupos asignados.
 * Un alumno cuenta una sola vez en un evento, aunque comparta grupos o profesores.
 * La asistencia a eventos NO modifica asistencia a clases, notas ni créditos.
 */
@Service
public class EventoAsistenciaService {
    private final SqlRepository sql;
    public EventoAsistenciaService(SqlRepository sql){this.sql=sql;}
    // GUÍA: Auxiliar de usuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: usuario, rol, empleado.
    // Entradas: HttpSession session.
    private Integer usuario(HttpSession session){
        if(!"maestro".equals(session.getAttribute("role")) ||
           !(session.getAttribute("userId") instanceof Number n))return null;
        Integer ok=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            JOIN dbo.empleado em ON em.id_usuario=u.id_usuario
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
              AND r.nombre_rol=N'Docente' AND em.EstadoEmpleado=N'Activo'
            """,Integer.class,n.intValue());
        return ok!=null&&ok>0?n.intValue():null;
    }
    // GUÍA: Auxiliar de sin permiso: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> sinPermiso(){return ResponseEntity.status(403).body(Map.of("mensaje","Se requiere un docente activo con cuenta vinculada"));}
    // GUÍA: Auxiliar de pertenece: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inscripcion, grupo, empleado, evento_departamento, periodo. Llama a: queryForObject.
    // Entradas: int idUsuario, int alumno, int evento.
    private boolean pertenece(int idUsuario,int alumno,int evento){
        Integer existe=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion i
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            JOIN dbo.empleado em ON em.id_empleado=g.id_empleado
            WHERE i.id_estudiante=? AND em.id_usuario=? AND em.EstadoEmpleado=N'Activo'
              AND i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')
              AND EXISTS(SELECT 1 FROM dbo.evento_departamento ev JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE ev.id_evento=? AND CAST(ev.fecha_inicio AS date) BETWEEN CAST(COALESCE(g.fecha_inicio,p.fecha_inicio) AS date) AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date))
            """,Integer.class,alumno,idUsuario,evento);
        return existe!=null&&existe>0;
    }
    // GUÍA: Consulta o preparación de listar eventos. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: sgcc_evento_asistencia, evento_departamento, lugar. Llama a: queryForList.
    // Entradas: HttpSession ses.
    public ResponseEntity<?> listarEventos(HttpSession ses){
        if(usuario(ses)==null)return sinPermiso();
        return ResponseEntity.ok(sql.queryForList("""
          SELECT e.id_evento AS id, e.nombre_evento AS nombre,
                 CONVERT(varchar(19),e.fecha_inicio,126) AS inicio,
                 CONVERT(varchar(19),e.fecha_fin,126) AS fin,
                 COALESCE(l.nombre_lugar,N'Por confirmar') AS lugar,
                 CASE WHEN e.estado_evento=N'Cancelado' THEN N'Cancelado'
                   WHEN e.fecha_fin<=SYSDATETIME() THEN N'Finalizado'
                   WHEN e.fecha_inicio<=SYSDATETIME() THEN N'En curso'
                   ELSE N'Programado' END AS estado,
                 (SELECT COUNT(*) FROM dbo.sgcc_evento_asistencia a
                    WHERE a.id_evento=e.id_evento) AS asistentesConfirmados
          FROM dbo.evento_departamento e LEFT JOIN dbo.lugar l ON l.id_lugar=e.id_lugar
          WHERE e.estado_evento<>N'Cancelado'
          ORDER BY e.fecha_inicio DESC,e.id_evento DESC
        """));
    }
    // GUÍA: Auxiliar de alumnos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: evento_departamento, estudiante, inscripcion, grupo, empleado, sgcc_evento_asistencia, periodo. Llama a: queryForObject, queryForList.
    // Entradas: int evento, HttpSession ses.
    public ResponseEntity<?> alumnos(int evento,HttpSession ses){
        Integer uid=usuario(ses);if(uid==null)return sinPermiso();
        Integer existe=sql.queryForObject("SELECT COUNT(*) FROM dbo.evento_departamento WHERE id_evento=?",Integer.class,evento);
        if(existe==null||existe==0)return ResponseEntity.notFound().build();
        return ResponseEntity.ok(sql.queryForList("""
          SELECT DISTINCT e.id_estudiante AS id, e.numero_control AS matricula,
                 LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',
                    COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',
                    COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS alumno,
                 CAST(CASE WHEN ea.id_asistencia_evento IS NULL THEN 0 ELSE 1 END AS bit) AS asistio,
                 ea.metodo, ea.id_usuario_docente AS registradoPor,
                 CAST(CASE WHEN ea.id_usuario_docente=? THEN 1 ELSE 0 END AS bit) AS esMio,
                 CONVERT(varchar(19),ea.fecha_confirmacion,120) AS registradoEn
          FROM dbo.estudiante e JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante
          JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
          JOIN dbo.empleado em ON em.id_empleado=g.id_empleado
          LEFT JOIN dbo.sgcc_evento_asistencia ea ON ea.id_estudiante=e.id_estudiante AND ea.id_evento=?
          WHERE em.id_usuario=? AND em.EstadoEmpleado=N'Activo'
            AND i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')
            AND EXISTS(SELECT 1 FROM dbo.evento_departamento ev JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE ev.id_evento=? AND CAST(ev.fecha_inicio AS date) BETWEEN CAST(COALESCE(g.fecha_inicio,p.fecha_inicio) AS date) AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date))
          ORDER BY alumno,matricula
        """,uid,evento,uid,evento));
    }
    // GUÍA: Operación de registrar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: evento_departamento, sgcc_evento_asistencia.
    // Entradas: int evento, Map<String, Object> body, HttpSession ses.
    @Transactional
    public ResponseEntity<?> registrar(int evento,Map<String,Object> body,HttpSession ses){
        Integer uid=usuario(ses);if(uid==null)return sinPermiso();
        if(body==null)return ResponseEntity.badRequest().body(Map.of("mensaje","Faltan los datos"));
        Integer alumno=NumeroEntero.entre(body.get("id_estudiante"),1,Integer.MAX_VALUE);
        String metodo=body.get("metodo") instanceof String m?m:"";
        if(alumno==null||!(metodo.equals("LISTA")||metodo.equals("OBSERVACION")))
            return ResponseEntity.badRequest().body(Map.of("mensaje","Selecciona alumno y método LISTA u OBSERVACION"));
        if(!pertenece(uid,alumno,evento))return ResponseEntity.status(403).body(Map.of("mensaje","Solo puedes registrar alumnos de tus grupos"));
        Integer habilitado=sql.queryForObject("""
          SELECT COUNT(*) FROM dbo.evento_departamento
          WHERE id_evento=? AND estado_evento<>N'Cancelado'
            AND fecha_inicio<=SYSDATETIME()
            AND fecha_fin>=DATEADD(DAY,-30,SYSDATETIME())
        """,Integer.class,evento);
        if(habilitado==null||habilitado==0)
            return ResponseEntity.status(409).body(Map.of("mensaje","Solo se registra asistencia desde el inicio y hasta 30 días después del cierre"));
        int n=sql.update("""
          INSERT INTO dbo.sgcc_evento_asistencia(id_evento,id_estudiante,id_usuario_docente,metodo)
          SELECT ?,?,?,? WHERE NOT EXISTS(
             SELECT 1 FROM dbo.sgcc_evento_asistencia WITH(UPDLOCK,HOLDLOCK)
             WHERE id_evento=? AND id_estudiante=?)
        """,evento,alumno,uid,metodo,evento,alumno);
        return ResponseEntity.ok(Map.of("mensaje",n==1?"Asistencia confirmada":"Ya existía una confirmación; no se contó dos veces",
                                        "registrado",n==1));
    }
    /** Pase de lista múltiple: primero valida TODOS los alumnos y luego guarda el lote. */
    // GUÍA: Auxiliar de pase lista: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: evento_departamento, sgcc_evento_asistencia.
    // Entradas: int evento, Map<String, Object> body, HttpSession ses.
    @Transactional
    public ResponseEntity<?> paseLista(int evento,Map<String,Object> body,HttpSession ses){
        Integer uid=usuario(ses);if(uid==null)return sinPermiso();
        Object valores=body==null?null:body.get("alumnos");
        if(!(valores instanceof List<?> recibidos) || recibidos.isEmpty() || recibidos.size()>500)
            return ResponseEntity.badRequest().body(Map.of("mensaje","Selecciona entre 1 y 500 alumnos"));
        java.util.Set<Integer> ids=new java.util.LinkedHashSet<>();
        for(Object valor:recibidos){
            Integer id=NumeroEntero.entre(valor,1,Integer.MAX_VALUE);
            if(id==null||!ids.add(id)||!pertenece(uid,id,evento))
                return ResponseEntity.badRequest().body(Map.of("mensaje","Lista duplicada o con estudiantes ajenos al docente"));
        }
        Integer habilitado=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.evento_departamento
            WHERE id_evento=? AND estado_evento<>N'Cancelado'
              AND fecha_inicio<=SYSDATETIME()
              AND fecha_fin>=DATEADD(DAY,-30,SYSDATETIME())
        """,Integer.class,evento);
        if(habilitado==null||habilitado==0)
            return ResponseEntity.status(409).body(Map.of("mensaje","No se registra asistencia antes de iniciar ni después de 30 días del cierre"));
        int nuevos=0;
        for(Integer id:ids){
            nuevos+=sql.update("""
                INSERT INTO dbo.sgcc_evento_asistencia(id_evento,id_estudiante,id_usuario_docente,metodo)
                SELECT ?,?,?,N'LISTA' WHERE NOT EXISTS(
                    SELECT 1 FROM dbo.sgcc_evento_asistencia WITH(UPDLOCK,HOLDLOCK)
                    WHERE id_evento=? AND id_estudiante=?)
            """,evento,id,uid,evento,id);
        }
        return ResponseEntity.ok(Map.of("mensaje","Pase de lista guardado", "nuevos",nuevos,
                                        "yaRegistrados",ids.size()-nuevos));
    }
    // GUÍA: Auxiliar de corregir: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: evento_departamento, sgcc_evento_asistencia.
    // Entradas: int evento, int alumno, HttpSession ses.
    @Transactional
    public ResponseEntity<?> corregir(int evento,int alumno,HttpSession ses){
        Integer uid=usuario(ses);if(uid==null)return sinPermiso();
        if(!pertenece(uid,alumno,evento))return ResponseEntity.status(403).body(Map.of("mensaje","Estudiante no pertenece a tus grupos"));
        Integer enPlazo=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.evento_departamento WITH(UPDLOCK,HOLDLOCK) WHERE id_evento=? AND estado_evento<>N'Cancelado'
              AND fecha_inicio<=SYSDATETIME() AND fecha_fin>=DATEADD(DAY,-30,SYSDATETIME())
        """,Integer.class,evento);
        if(enPlazo==null||enPlazo==0)
            return ResponseEntity.status(409).body(Map.of("mensaje","El periodo de corrección de asistencia terminó"));
        int n=sql.update("""
            DELETE FROM dbo.sgcc_evento_asistencia
            WHERE id_evento=? AND id_estudiante=? AND id_usuario_docente=?
        """,evento,alumno,uid);
        if(n==0)return ResponseEntity.status(409).body(Map.of("mensaje","No puedes retirar un registro hecho por otro docente o que no existe"));
        return ResponseEntity.ok(Map.of("mensaje","Registro retirado; el conteo fue actualizado"));
    }
}
