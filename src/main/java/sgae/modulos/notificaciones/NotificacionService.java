// [BÁSICO] Código de Java / notificaciones que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/notificaciones/NotificacionService.java.md
package sgae.modulos.notificaciones;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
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

// [BÁSICO] Clase NotificacionService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class NotificacionService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public NotificacionService(SqlRepository sql) { this.sql=sql; }

    // [BÁSICO] Función/método avisarBajaGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado avisarBajaGrupo; se reutiliza en las instrucciones siguientes.
    public void avisarBajaGrupo(int idGrupo) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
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
    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> listar(HttpSession session) {
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Integer id=idEstudiante(session);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(id==null)return ResponseEntity.status(403).body(Map.of("mensaje","Requiere sesión de estudiante"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado avisos; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> avisos=sql.queryForList("""
            SELECT id_notificacion AS id,tipo,mensaje,leida,fecha_creacion
            FROM dbo.sgcc_notificacion WHERE id_estudiante=?
            UNION ALL SELECT -id_aviso,N'HORARIO_CAMBIO',mensaje,leida,fecha_creacion FROM dbo.sgcc_aviso_horario WHERE id_estudiante=?
            ORDER BY fecha_creacion DESC,id DESC
            """,id,id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(avisos);
    }
    // [BÁSICO] Función/método marcarLeida: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado marcarLeida; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, …
    public ResponseEntity<?> marcarLeida(int idAviso,HttpSession session) {
        // [BÁSICO] Prepara un valor llamado est; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Integer est=idEstudiante(session);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(est==null)return ResponseEntity.status(403).body(Map.of("mensaje","Requiere sesión de estudiante"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado n; se reutiliza …
        int n=idAviso<0?sql.update("UPDATE dbo.sgcc_aviso_horario SET leida=1 WHERE id_aviso=? AND id_estudiante=?",-(long)idAviso,est):sql.update("UPDATE dbo.sgcc_notificacion SET leida=1 WHERE id_notificacion=? AND id_estudiante=?",idAviso,est);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n==1?ResponseEntity.ok(Map.of("mensaje","Notificación leída")):ResponseEntity.notFound().build();
    }
    // [BÁSICO] Función/método avisosProvisionales: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que…
    public static List<Map<String,Object>> avisosProvisionales(SqlRepository sql,int est){return sql.queryForList("""
       SELECT -a.id_aviso AS id,N'HORARIO_CAMBIO' AS tipo,a.mensaje,a.leida,a.fecha_creacion FROM dbo.sgcc_aviso_horario a
       WHERE a.id_estudiante=? AND EXISTS(SELECT 1 FROM dbo.inscripcion i JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE i.id_estudiante=a.id_estudiante AND i.id_grupo=a.id_grupo AND i.estado_inscripcion IN(N'Inscrito',N'Activo') AND p.periodo_actual=1) ORDER BY a.fecha_creacion DESC
       """,est);}
    // [BÁSICO] Función/método idEstudiante: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado idEstudiante; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private Integer idEstudiante(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!"alumno".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number id))return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.query("""
            SELECT e.id_estudiante FROM dbo.estudiante e JOIN dbo.usuario u
              ON u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control WHERE u.id_usuario=? AND u.usuario_activo=1 AND (SELECT COUNT(*) FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario)=1
            """,rs->rs.next()?rs.getInt(1):null,id.intValue());
    }
}
