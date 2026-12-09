/*
 * GUÍA SGCC UI13.39 | Consulta y gestiona la oferta; prepara la información de actividades y grupos para los consumidores públicos y del departamento. Conservar las restricciones de publicación, estado y ubicación.
 * Ubicación: src/main/java/sgcc/modulos/actividades/OfertaGestionService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: OfertaGestionService, jefe, grupos, actualizar, lugarPublicoSQL, catalogoPublico, eventosPublicos.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/actividades/OfertaGestionService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: OfertaGestionService, jefe, grupos, actualizar, lugarPublicoSQL, catalogoPublico, eventosPublicos
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/actividades/OfertaGestionService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.actividades;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;

/** Horario/lugar pertenecen al grupo, no a la tabla actividad. */
@Service
public class OfertaGestionService {
 private final SqlRepository sql;
 public OfertaGestionService(SqlRepository sql){this.sql=sql;}
 // GUÍA: Auxiliar de jefe: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
 // Entradas: HttpSession s.
 private boolean jefe(HttpSession s){
    if(!"departamento".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number id))return false;
    Integer ok=sql.queryForObject("""
      SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON u.id_rol=r.id_rol
      WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N'Jefe de Departamento'
    """,Integer.class,id.intValue());return ok!=null&&ok>0;
 }
 // GUÍA: Auxiliar de grupos: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Tablas SQL citadas: grupo, lugar, periodo. Llama a: queryForList.
 // Entradas: int actividad, HttpSession s.
 public ResponseEntity<?> grupos(int actividad,HttpSession s){
    if(!jefe(s))return ResponseEntity.status(403).body(Map.of("mensaje","Acceso restringido"));
    return ResponseEntity.ok(sql.queryForList("""
      SELECT g.id_grupo,g.nombre_grupo,g.horario_texto,g.id_lugar,l.nombre_lugar,g.tipo_grupo,
             g.estado_grupo, p.nombre_periodo
      FROM dbo.grupo g LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar
      JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
      WHERE g.id_actividad=? ORDER BY p.fecha_inicio DESC,g.nombre_grupo
    """,actividad));
 }
 // GUÍA: Operación de actualizar. Revisar sus entradas y las comprobaciones que preceden a la operación.
 // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: grupo, TR_sgcc_sesion_conjunta_ui1324, lugar, periodo, auditoria.
 // Entradas: int actividad, int grupo, Map<String, Object> body, HttpSession s.
 @Transactional
 public ResponseEntity<?> actualizar(int actividad,int grupo,Map<String,Object> body,HttpSession s){
    if(!jefe(s))return ResponseEntity.status(403).body(Map.of("mensaje","Acceso restringido"));
    if(!Integer.valueOf(1).equals(sql.queryForObject("SELECT CASE WHEN COL_LENGTH(N'dbo.grupo',N'sesion_conjunta') IS NOT NULL AND OBJECT_ID(N'dbo.TR_sgcc_sesion_conjunta_ui1324',N'TR') IS NOT NULL THEN 1 ELSE 0 END",Integer.class)))return ResponseEntity.status(409).body(Map.of("mensaje","Aplica primero la migración SQL UI13.24."));
    String horario=body==null?"":String.valueOf(body.getOrDefault("horario","")).trim();
    if(horario.isEmpty()||horario.length()>150||horario.chars().anyMatch(c->Character.isISOControl(c)||c=='<'||c=='>'))
        return ResponseEntity.badRequest().body(Map.of("mensaje","Indica un horario válido (máximo 150 caracteres)"));
    try {
        sgcc.modulos.jefatura.BloqueoHorario.bloquearCambios(sql);
        String anterior=sql.query("SELECT horario_texto FROM dbo.grupo WHERE id_grupo=? AND id_actividad=?",
            rs->rs.next()?rs.getString(1):null,grupo,actividad);
        if (!java.util.Objects.equals(anterior,horario))
            sgcc.modulos.jefatura.HorarioSemanal.validar(horario,"Selectivo".equals(sql.query("SELECT tipo_grupo FROM dbo.grupo WHERE id_grupo=?",rs->rs.next()?rs.getString(1):null,grupo)));
    } catch(IllegalArgumentException ex){
        return ResponseEntity.badRequest().body(Map.of("mensaje",ex.getMessage()));
    }
    Integer lugar;
    try{lugar=Integer.valueOf(String.valueOf(body.get("id_lugar")));}catch(Exception ex){
        return ResponseEntity.badRequest().body(Map.of("mensaje","Selecciona un lugar del catálogo"));}
    Integer existe=sql.queryForObject("SELECT COUNT(*) FROM dbo.lugar WHERE id_lugar=? AND lugar_activo=1 AND COALESCE(ambito_espacio,N'Interno')=N'Interno'",Integer.class,lugar);
    if(existe==null||existe!=1)return ResponseEntity.badRequest().body(Map.of("mensaje","El lugar no está activo"));
    // Mismo lugar o mismo docente a la misma hora en el periodo: no se permite.
    java.util.List<Map<String,Object>> datos=sql.queryForList(
        "SELECT id_periodo,id_empleado,estado_grupo,horas_por_dia,cupo_maximo,sesion_conjunta FROM dbo.grupo WHERE id_grupo=? AND id_actividad=?",grupo,actividad);
    if(datos.isEmpty())return ResponseEntity.notFound().build();
    // V20.30.5: no editar horarios/lugares de grupos históricos por la vía ordinaria.
    Integer editable=sql.queryForObject("""
        SELECT COUNT(*) FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
        WHERE g.id_grupo=? AND g.estado_grupo IN(N'Activo',N'Planeacion') AND p.periodo_actual=1 AND p.periodo_activo=1
          AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)>=?
        """,Integer.class,grupo,java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
    if(!Integer.valueOf(1).equals(editable))return ResponseEntity.status(409).body(Map.of("mensaje","Grupo histórico o cerrado: requiere rectificación autorizada."));
    Object horas=datos.get(0).get("horas_por_dia");
    if(horas!=null)try{
        sgcc.modulos.jefatura.HorarioSemanal.validarHorasPorDia(horario,new java.math.BigDecimal(String.valueOf(horas)).intValueExact());
    }catch(IllegalArgumentException|ArithmeticException ex){return ResponseEntity.badRequest().body(Map.of("mensaje","Revisa las horas por día del grupo: "+ex.getMessage()));}
    String advertencia=null;
    if(!java.util.Set.of("Inactivo","Cancelado","Cerrado","Concluido").contains(String.valueOf(datos.get(0).get("estado_grupo")))){
        Object periodo=datos.get(0).get("id_periodo"),docente=datos.get(0).get("id_empleado");
        try{
            sgcc.modulos.jefatura.ProgramacionService.validarEdicionHabitual(sql,grupo,horario,lugar,docente);
        }catch(IllegalArgumentException ex){return ResponseEntity.status(409).body(Map.of("mensaje",ex.getMessage()));}
        try{
            var contexto=new java.util.HashMap<>(sql.queryForMap(sgcc.modulos.jefatura.HorarioSemanal.SQL_CONTEXTO,lugar,actividad));
            contexto.put("cupo_maximo",datos.get(0).get("cupo_maximo"));
            contexto.put("sesion_conjunta",datos.get(0).get("sesion_conjunta"));
            sgcc.modulos.jefatura.HorarioSemanal.validarChoques(horario,lugar,docente,contexto,
                sql.queryForList(sgcc.modulos.jefatura.HorarioSemanal.SQL_GRUPOS_VIGENTES,periodo,grupo,lugar,lugar,docente,docente));
        }catch(IllegalArgumentException ex){
            if(!"Planeacion".equals(datos.get(0).get("estado_grupo")))return ResponseEntity.status(409).body(Map.of("mensaje",ex.getMessage()));
            advertencia="Guardado en Planeación, sin publicar. Advertencia: "+ex.getMessage();
        }
    }
    var anterior=sql.queryForMap("SELECT horario_texto,id_lugar FROM dbo.grupo WHERE id_grupo=?",grupo);
    int n=sql.update("UPDATE dbo.grupo SET horario_texto=?,id_lugar=? WHERE id_grupo=? AND id_actividad=?",
           horario,lugar,grupo,actividad);
    if(n!=1)return ResponseEntity.notFound().build();
    sgcc.modulos.jefatura.ProgramacionService.avisarHabitual(sql,grupo,anterior);
    sql.update("""
       INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle)
       VALUES(?,N'ACTUALIZAR_HORARIO_LUGAR',N'grupo',?,?)
    """,((Number)s.getAttribute("userId")).intValue(),String.valueOf(grupo),"Horario y lugar editados desde Actividades");
    return ResponseEntity.ok(Map.of("mensaje",advertencia!=null?advertencia:"Horario y lugar actualizados. Solo los grupos activos se muestran en la oferta publicada."));
 }
 /** Nombre del lugar más estado y municipio para sedes externas.
  * Conserva compatibilidad de lectura cuando todavía no se aplicó la migración 04. */
 // GUÍA: Auxiliar de lugar publico SQL: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Tablas SQL citadas: lugar. Llama a: queryForObject.
 private String lugarPublicoSQL(){
   try{
     Integer ok=sql.queryForObject("SELECT CASE WHEN COL_LENGTH(N'dbo.lugar',N'ambito_espacio') IS NOT NULL AND COL_LENGTH(N'dbo.lugar',N'municipio') IS NOT NULL AND COL_LENGTH(N'dbo.lugar',N'institucion') IS NOT NULL AND COL_LENGTH(N'dbo.lugar',N'entidad_federativa') IS NOT NULL THEN 1 ELSE 0 END",Integer.class);
     if(ok!=null&&ok==1)return """
       CASE WHEN l.ambito_espacio=N'Externo'
         THEN CONCAT(COALESCE(l.nombre_lugar,N'Por confirmar'),N' · ',
           COALESCE(l.institucion,N'Institución por confirmar'),N' · ',
           COALESCE(l.municipio,N'Municipio por confirmar'),N', ',
           COALESCE(l.entidad_federativa,N'Estado por confirmar'))
         ELSE COALESCE(l.nombre_lugar,N'Por confirmar') END
       """;
   }catch(RuntimeException ignored){ /* Base anterior: mostrar sólo el nombre sin colapsar el portal público. */ }
   return "COALESCE(l.nombre_lugar,N'Por confirmar')";
 }
 /**
  * Oferta pública real. Lista grupos publicados y activos de CUALQUIER periodo.
  * El frontend muestra otras generaciones solo como consulta; la inscripción
  * continúa protegida por InscripcionService y el periodo_actual.
  */
 // GUÍA: Auxiliar de catalogo publico: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Tablas SQL citadas: inscripcion, actividad, grupo, periodo, categoria_actividad, actividad_extraescolar, lugar. Llama a: queryForList.
 public ResponseEntity<?> catalogoPublico(){
    var hoy=java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun")));
    return ResponseEntity.ok(sql.queryForList("""
      SELECT g.id_grupo AS idSql,
        CONCAT('ACT',RIGHT('000000'+CONVERT(varchar(10),COALESCE(g.id_grupo,a.id_actividad)),6)) AS id,
        a.id_actividad AS actividadId, a.nombre_actividad AS name,
        COALESCE(c.nombre_categoria,N'Sin categoría') AS category,
        COALESCE(ae.nombre,N'Sin disciplina') AS discipline,
        COALESCE(g.nombre_grupo,N'Sin grupo abierto') AS [group], COALESCE(g.docente_texto,N'Por asignar') AS teacher,
        COALESCE(g.horario_texto,N'Por definir') AS schedule,
        %s AS location,
        COALESCE(p.nombre_periodo,N'Por programar') AS period, g.id_periodo AS periodoId,
        CAST(COALESCE(p.periodo_actual,0) AS bit) AS periodoActual,
        COALESCE(g.cupo_liberado,g.cupo_maximo,0) AS capacity,
        (SELECT COUNT(*) FROM dbo.inscripcion i WHERE i.id_grupo=g.id_grupo
          AND i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')) AS taken,
        COALESCE(g.tipo_grupo,N'Extraescolar') AS type,
        CONVERT(varchar(10),g.fecha_cierre_inscripcion,23) AS closeDate,
        CASE WHEN g.id_grupo IS NULL THEN N'Sin grupo'
             WHEN COALESCE(p.periodo_actual,0)=0 THEN N'Otro periodo'
             WHEN COALESCE(p.periodo_activo,0)=0 OR p.fecha_fin IS NULL
                  OR CAST(p.fecha_fin AS date)<? OR CAST(g.fecha_fin AS date)<? THEN N'Cerrado'
             WHEN g.fecha_cierre_inscripcion IS NOT NULL
                  AND CAST(g.fecha_cierre_inscripcion AS date)<? THEN N'Cerrado'
             ELSE N'Activo' END AS status
      FROM dbo.actividad a
      LEFT JOIN dbo.grupo g ON g.id_actividad=a.id_actividad AND g.estado_grupo=N'Activo'
      LEFT JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
      LEFT JOIN dbo.categoria_actividad c ON c.id_categoria=a.id_categoria
      LEFT JOIN dbo.actividad_extraescolar ae ON ae.id_actividad_extraescolar=a.id_actividad_extraescolar
      LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar
      WHERE a.estado_publicacion=N'Publicado'
      ORDER BY p.periodo_actual DESC,p.fecha_inicio DESC,a.nombre_actividad,g.nombre_grupo
    """.formatted(lugarPublicoSQL()),hoy,hoy,hoy));
 }
 /**
  * Eventos abiertos a visitantes, publicados por el Departamento y almacenados
  * en SGCC_DB. Los cancelados o privados no se revelan.
  */
 // GUÍA: Auxiliar de eventos publicos: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Tablas SQL citadas: evento_departamento, lugar. Llama a: queryForList.
 public ResponseEntity<?> eventosPublicos(){
    return ResponseEntity.ok(sql.queryForList("""
      SELECT e.id_evento AS id,
        e.nombre_evento AS title,
        COALESCE(e.descripcion,N'') AS description,
        CONVERT(varchar(10),e.fecha_inicio,23) AS start,
        CONVERT(varchar(10),e.fecha_fin,23) AS [end],
        CONVERT(varchar(19),e.fecha_inicio,126) AS startAt,
        CONVERT(varchar(19),e.fecha_fin,126) AS endAt,
        CASE WHEN e.fecha_fin<=SYSDATETIME() THEN N'pasado'
             WHEN e.fecha_inicio>SYSDATETIME() THEN N'futuro'
             ELSE N'presente' END AS estadoTemporal,
        CONCAT(CONVERT(varchar(5),e.fecha_inicio,108),N' - ',
               CONVERT(varchar(5),e.fecha_fin,108)) AS [time],
        %s AS location,
        N'General' AS category, N'Público' AS audience
      FROM dbo.evento_departamento e
      LEFT JOIN dbo.lugar l ON l.id_lugar=e.id_lugar
      WHERE e.publico=1 AND e.estado_evento<>N'Cancelado'
      ORDER BY e.fecha_inicio ASC, e.id_evento ASC
    """.formatted(lugarPublicoSQL())));
 }
}
