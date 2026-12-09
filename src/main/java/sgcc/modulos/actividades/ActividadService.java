/*
 * GUÍA SGCC UI13.39 | Servicio de Actividades, oferta y grupos: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/actividades/ActividadService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ActividadService, jefe, puedeListar, denegado, listar, crear, editar, baja.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/actividades/ActividadService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ActividadService, jefe, puedeListar, denegado, listar, crear, editar, baja
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/actividades/ActividadService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.actividades;

import org.springframework.stereotype.Service;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

import jakarta.servlet.http.HttpSession;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import sgcc.comun.persistencia.SqlRepository;
import sgcc.modulos.notificaciones.NotificacionService;
import sgcc.comun.validacion.ValidacionesEntrada;
import sgcc.modulos.jefatura.BloqueoHorario;
import sgcc.modulos.jefatura.HorarioSemanal;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@Service
public class ActividadService {
    private final SqlRepository jdbc;
    private final NotificacionService avisos;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository jdbc, NotificacionService avisos.
    public ActividadService(SqlRepository jdbc,NotificacionService avisos) {this.jdbc=jdbc;this.avisos=avisos;}
    // GUÍA: Auxiliar de jefe: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession s.
    private boolean jefe(HttpSession s) { return "departamento".equals(s.getAttribute("role")); }
    /** Lectura de catálogo disponible para roles que necesitan ver la oferta. */
    // GUÍA: Comprobación de puede listar. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: HttpSession s.
    private boolean puedeListar(HttpSession s) {
        String r = (String) s.getAttribute("role");
        return r != null && Set.of("departamento","secretaria","maestro","alumno").contains(r);
    }
    // GUÍA: Auxiliar de denegado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> denegado() { return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso reservado al Jefe de Departamento")); }
    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: inscripcion, grupo, actividad, periodo, categoria_actividad, actividad_extraescolar, lugar, turno.
    // Entradas: HttpSession session.
    public ResponseEntity<?> listar(HttpSession session) {
        if (!puedeListar(session)) return denegado();
        var hoy=java.sql.Date.valueOf(LocalDate.now(java.time.ZoneId.of("America/Cancun")));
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
        return ResponseEntity.ok(rows);
    }

    /** V20.30.4: la ruta antigua no acepta IDs de docente/lugar; usar el CRUD de Jefatura. */
    // GUÍA: Operación de crear. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente.
    // Entradas: Actividad a, HttpSession session.
    public ResponseEntity<?> crear(Actividad a,HttpSession session) {
        if(!jefe(session))return denegado();
        return ResponseEntity.status(409).body(Map.of("mensaje","Usa Jefatura > Actividades y Grupos y cupos para crear con catálogos autorizados."));
    }
    // GUÍA: Auxiliar de editar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente.
    // Entradas: int id, Actividad a, HttpSession session.
    public ResponseEntity<?> editar(int id,Actividad a,HttpSession session){
        if(!jefe(session))return denegado();
        return ResponseEntity.status(409).body(Map.of("mensaje","Usa Jefatura > Actividades y Grupos y cupos para editar con las validaciones vigentes."));
    }

    // GUÍA: Operación de baja. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int id, HttpSession session.
    @Transactional
    public ResponseEntity<?> baja(int id,HttpSession session){
        if(!jefe(session))return denegado();
        BloqueoHorario.bloquearCambios(jdbc);
        String actual=jdbc.query("SELECT estado_grupo FROM dbo.grupo WHERE id_grupo=?",
                rs->rs.next()?rs.getString(1):null,id);
        int n=jdbc.update("UPDATE dbo.grupo SET estado_grupo=N'Inactivo' WHERE id_grupo=?",id);
        if(n==1&&"Activo".equals(actual))avisos.avisarBajaGrupo(id);
        return n==0?ResponseEntity.notFound().build():ResponseEntity.ok(Map.of("mensaje","Grupo desactivado; inscripciones e historial conservados"));
    }
}
