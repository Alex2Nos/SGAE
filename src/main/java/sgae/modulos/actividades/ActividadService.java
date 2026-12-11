// [BÁSICO] Código de Java / actividades que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/actividades/ActividadService.java.md
package sgae.modulos.actividades;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.*;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.dao.DataIntegrityViolationException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.notificaciones.NotificacionService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.ValidacionesEntrada;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.jefatura.BloqueoHorario;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.jefatura.HorarioSemanal;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase ActividadService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class ActividadService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final NotificacionService avisos;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public ActividadService(SqlRepository jdbc,NotificacionService avisos) {this.jdbc=jdbc;this.avisos=avisos;}
    // [BÁSICO] Función/método jefe: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado jefe; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seg…
    private boolean jefe(HttpSession s) { return "departamento".equals(s.getAttribute("role")); }
    // [BÁSICO] Función/método puedeListar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado puedeListar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean puedeListar(HttpSession s) {
        // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        String r = (String) s.getAttribute("role");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return r != null && Set.of("departamento","secretaria","maestro","alumno").contains(r);
    }
    // [BÁSICO] Función/método denegado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> denegado() { return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso reservado al Jefe de Departamento")); }
    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> listar(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!puedeListar(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado hoy; se reutiliza en las instrucciones siguientes.
        var hoy=java.sql.Date.valueOf(LocalDate.now(java.time.ZoneId.of("America/Cancun")));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> rows=jdbc.queryForList("""
            SELECT CONCAT('ACT',RIGHT('000000'+CONVERT(varchar(10),g.id_grupo),6)) AS id,
                   g.id_grupo AS idSql,a.id_actividad AS actividadId,
                   a.nombre_actividad AS name,
                   COALESCE(c.nombre_categoria,N'Sin categoría') AS category,
                   COALESCE(ae.nombre,N'Sin disciplina') AS discipline,
                   COALESCE(g.docente_texto,N'Por asignar') AS teacher,
                   g.nombre_grupo AS [group], COALESCE(g.horario_texto,N'Por definir') AS schedule,
                   p.nombre_periodo AS period, g.id_periodo AS periodoId,
                   g.id_turno AS turnoId, t.nombre_turno AS turno,
                   COALESCE(l.nombre_lugar,N'Sin lugar') AS location,
                   COALESCE(g.cupo_liberado,g.cupo_maximo) AS capacity,
                   (SELECT COUNT(*) FROM dbo.inscripcion ocupacion
                    WHERE ocupacion.id_grupo=g.id_grupo
                      AND ocupacion.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')) AS taken,
                   CONVERT(varchar(10),g.fecha_cierre_inscripcion,23) AS closeDate, g.tipo_grupo AS type,
                   CASE WHEN g.estado_grupo IN (N'Cancelado',N'Inactivo',N'Concluido')
                             OR a.estado_publicacion<>N'Publicado' THEN N'Inactivo'
                        WHEN COALESCE(p.periodo_activo,0)=0 OR CAST(p.fecha_fin AS date)<? OR CAST(g.fecha_fin AS date)<? OR g.estado_grupo<>N'Activo' OR
                             (g.fecha_cierre_inscripcion IS NOT NULL AND CAST(g.fecha_cierre_inscripcion AS date)<?)
                             THEN N'Cerrado'
                        ELSE N'Activo' END AS status
            FROM dbo.grupo g
            JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
            LEFT JOIN dbo.categoria_actividad c ON c.id_categoria=a.id_categoria
            LEFT JOIN dbo.actividad_extraescolar ae ON ae.id_actividad_extraescolar=a.id_actividad_extraescolar
            LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar
            LEFT JOIN dbo.turno t ON t.id_turno=g.id_turno
            ORDER BY g.id_grupo DESC
        """,hoy,hoy,hoy);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(rows);
    }

    // [BÁSICO] Función/método crear: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> crear(Actividad a,HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!jefe(session))return denegado();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(409).body(Map.of("mensaje","Usa Jefatura > Actividades y Grupos y cupos para crear con catálogos autorizados."));
    }
    // [BÁSICO] Función/método editar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado editar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o…
    public ResponseEntity<?> editar(int id,Actividad a,HttpSession session){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!jefe(session))return denegado();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(409).body(Map.of("mensaje","Usa Jefatura > Actividades y Grupos y cupos para editar con las validaciones vigentes."));
    }

    // [BÁSICO] Función/método baja: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> baja(int id,HttpSession session){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!jefe(session))return denegado();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        BloqueoHorario.bloquearCambios(jdbc);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado actual; se reuti…
        String actual=jdbc.query("SELECT estado_grupo FROM dbo.grupo WHERE id_grupo=?",
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                rs->rs.next()?rs.getString(1):null,id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado n; se reutiliza …
        int n=jdbc.update("UPDATE dbo.grupo SET estado_grupo=N'Inactivo' WHERE id_grupo=?",id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(n==1&&"Activo".equals(actual))avisos.avisarBajaGrupo(id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n==0?ResponseEntity.notFound().build():ResponseEntity.ok(Map.of("mensaje","Grupo desactivado; inscripciones e historial conservados"));
    }
}
