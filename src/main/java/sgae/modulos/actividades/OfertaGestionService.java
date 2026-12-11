// [BÁSICO] Código de Java / actividades que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/actividades/OfertaGestionService.java.md
package sgae.modulos.actividades;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase OfertaGestionService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class OfertaGestionService {
 // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
 private final SqlRepository sql;
 // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 public OfertaGestionService(SqlRepository sql){this.sql=sql;}
 // [BÁSICO] Función/método jefe: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado jefe; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 private boolean jefe(HttpSession s){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!"departamento".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number id))return false;
    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ok; se reutiliza en las instrucciones siguientes.
    Integer ok=sql.queryForObject("""
      SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON u.id_rol=r.id_rol
      WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N'Jefe de Departamento'
    """,Integer.class,id.intValue());return ok!=null&&ok>0;
 }
 // [BÁSICO] Función/método grupos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado grupos; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o…
 public ResponseEntity<?> grupos(int actividad,HttpSession s){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!jefe(s))return ResponseEntity.status(403).body(Map.of("mensaje","Acceso restringido"));
    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return ResponseEntity.ok(sql.queryForList("""
      SELECT g.id_grupo,g.nombre_grupo,g.horario_texto,g.id_lugar,l.nombre_lugar,g.tipo_grupo,
             g.estado_grupo, p.nombre_periodo
      FROM dbo.grupo g LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar
      JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
      WHERE g.id_actividad=? ORDER BY p.fecha_inicio DESC,g.nombre_grupo
    """,actividad));
 }
 // [BÁSICO] Función/método actualizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 @Transactional
 public ResponseEntity<?> actualizar(int actividad,int grupo,Map<String,Object> body,HttpSession s){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!jefe(s))return ResponseEntity.status(403).body(Map.of("mensaje","Acceso restringido"));
    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
    if(!Integer.valueOf(1).equals(sql.queryForObject("SELECT CASE WHEN COL_LENGTH(N'dbo.grupo',N'sesion_conjunta') IS NOT NULL AND OBJECT_ID(N'dbo.TR_sgcc_sesion_conjunta_ui1324',N'TR') IS NOT NULL THEN 1 ELSE 0 END",Integer.class)))return ResponseEntity.status(409).body(Map.of("mensaje","Aplica primero la migración SQL UI13.24."));
    // [BÁSICO] Prepara un valor llamado horario; se reutiliza en las instrucciones siguientes.
    String horario=body==null?"":String.valueOf(body.getOrDefault("horario","")).trim();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(horario.isEmpty()||horario.length()>150||horario.chars().anyMatch(c->Character.isISOControl(c)||c=='<'||c=='>'))
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.badRequest().body(Map.of("mensaje","Indica un horario válido (máximo 150 caracteres)"));
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        sgae.modulos.jefatura.BloqueoHorario.bloquearCambios(sql);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado anterior; se reu…
        String anterior=sql.query("SELECT horario_texto FROM dbo.grupo WHERE id_grupo=? AND id_actividad=?",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs->rs.next()?rs.getString(1):null,grupo,actividad);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!java.util.Objects.equals(anterior,horario))
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [PELIGRO - NO TOCAR] Puede intervenir en validació…
            sgae.modulos.jefatura.HorarioSemanal.validar(horario,"Selectivo".equals(sql.query("SELECT tipo_grupo FROM dbo.grupo WHERE id_grupo=?",rs->rs.next()?rs.getString(1):null,grupo)));
    } catch(IllegalArgumentException ex){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.badRequest().body(Map.of("mensaje",ex.getMessage()));
    }
    // [BÁSICO] Prepara un valor llamado lugar; se reutiliza en las instrucciones siguientes.
    Integer lugar;
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    try{lugar=Integer.valueOf(String.valueOf(body.get("id_lugar")));}catch(Exception ex){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.badRequest().body(Map.of("mensaje","Selecciona un lugar del catálogo"));}
    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
    Integer existe=sql.queryForObject("SELECT COUNT(*) FROM dbo.lugar WHERE id_lugar=? AND lugar_activo=1 AND COALESCE(ambito_espacio,N'Interno')=N'Interno'",Integer.class,lugar);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(existe==null||existe!=1)return ResponseEntity.badRequest().body(Map.of("mensaje","El lugar no está activo"));
    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado datos; se reutiliza en las instrucciones siguientes.
    java.util.List<Map<String,Object>> datos=sql.queryForList(
        "SELECT id_periodo,id_empleado,estado_grupo,horas_por_dia,cupo_maximo,sesion_conjunta FROM dbo.grupo WHERE id_grupo=? AND id_actividad=?",grupo,actividad);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(datos.isEmpty())return ResponseEntity.notFound().build();
    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado editable; se reutiliza en las instrucciones siguientes.
    Integer editable=sql.queryForObject("""
        SELECT COUNT(*) FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
        WHERE g.id_grupo=? AND g.estado_grupo IN(N'Activo',N'Planeacion') AND p.periodo_actual=1 AND p.periodo_activo=1
          AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)>=?
        """,Integer.class,grupo,java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(!Integer.valueOf(1).equals(editable))return ResponseEntity.status(409).body(Map.of("mensaje","Grupo histórico o cerrado: requiere rectificación autorizada."));
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    Object horas=datos.get(0).get("horas_por_dia");
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if(horas!=null)try{
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        sgae.modulos.jefatura.HorarioSemanal.validarHorasPorDia(horario,new java.math.BigDecimal(String.valueOf(horas)).intValueExact());
    }catch(IllegalArgumentException|ArithmeticException ex){return ResponseEntity.badRequest().body(Map.of("mensaje","Revisa las horas por día del grupo: "+ex.getMessage()));}
    // [BÁSICO] Prepara un valor llamado advertencia; se reutiliza en las instrucciones siguientes.
    String advertencia=null;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(!java.util.Set.of("Inactivo","Cancelado","Cerrado","Concluido").contains(String.valueOf(datos.get(0).get("estado_grupo")))){
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object periodo=datos.get(0).get("id_periodo"),docente=datos.get(0).get("id_empleado");
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            sgae.modulos.jefatura.ProgramacionService.validarEdicionHabitual(sql,grupo,horario,lugar,docente);
        }catch(IllegalArgumentException ex){return ResponseEntity.status(409).body(Map.of("mensaje",ex.getMessage()));}
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Prepara un valor llamado contexto; se reutiliza en las instrucciones siguientes.
            var contexto=new java.util.HashMap<>(sql.queryForMap(sgae.modulos.jefatura.HorarioSemanal.SQL_CONTEXTO,lugar,actividad));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            contexto.put("cupo_maximo",datos.get(0).get("cupo_maximo"));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            contexto.put("sesion_conjunta",datos.get(0).get("sesion_conjunta"));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            sgae.modulos.jefatura.HorarioSemanal.validarChoques(horario,lugar,docente,contexto,
                sql.queryForList(sgae.modulos.jefatura.HorarioSemanal.SQL_GRUPOS_VIGENTES,periodo,grupo,lugar,lugar,docente,docente));
        }catch(IllegalArgumentException ex){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!"Planeacion".equals(datos.get(0).get("estado_grupo")))return ResponseEntity.status(409).body(Map.of("mensaje",ex.getMessage()));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            advertencia="Guardado en Planeación, sin publicar. Advertencia: "+ex.getMessage();
        }
    }
    // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado anterior; se reutiliza en las instrucciones siguientes.
    var anterior=sql.queryForMap("SELECT horario_texto,id_lugar FROM dbo.grupo WHERE id_grupo=?",grupo);
    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado n; se reutiliza …
    int n=sql.update("UPDATE dbo.grupo SET horario_texto=?,id_lugar=? WHERE id_grupo=? AND id_actividad=?",
           horario,lugar,grupo,actividad);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(n!=1)return ResponseEntity.notFound().build();
    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
    sgae.modulos.jefatura.ProgramacionService.avisarHabitual(sql,grupo,anterior);
    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
    sql.update("""
       INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle)
       VALUES(?,N'ACTUALIZAR_HORARIO_LUGAR',N'grupo',?,?)
    """,((Number)s.getAttribute("userId")).intValue(),String.valueOf(grupo),"Horario y lugar editados desde Actividades");
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return ResponseEntity.ok(Map.of("mensaje",advertencia!=null?advertencia:"Horario y lugar actualizados. Solo los grupos activos se muestran en la oferta publicada."));
 }
 // [BÁSICO] Función/método lugarPublicoSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado lugarPublicoSQL; se reutiliza en las instrucciones siguientes.
 private String lugarPublicoSQL(){
   // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   try{
     // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado ok; se reutiliza…
     Integer ok=sql.queryForObject("SELECT CASE WHEN COL_LENGTH(N'dbo.lugar',N'ambito_espacio') IS NOT NULL AND COL_LENGTH(N'dbo.lugar',N'municipio') IS NOT NULL AND COL_LENGTH(N'dbo.lugar',N'institucion') IS NOT NULL AND COL_LENGTH(N'dbo.lugar',N'entidad_federativa') IS NOT NULL THEN 1 ELSE 0 END",Integer.class);
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
     if(ok!=null&&ok==1)return """
       CASE WHEN l.ambito_espacio=N'Externo'
         THEN CONCAT(COALESCE(l.nombre_lugar,N'Por confirmar'),N' · ',
           COALESCE(l.institucion,N'Institución por confirmar'),N' · ',
           COALESCE(l.municipio,N'Municipio por confirmar'),N', ',
           COALESCE(l.entidad_federativa,N'Estado por confirmar'))
         ELSE COALESCE(l.nombre_lugar,N'Por confirmar') END
       """;
   }catch(RuntimeException ignored){   }
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return "COALESCE(l.nombre_lugar,N'Por confirmar')";
 }
 // [BÁSICO] Función/método catalogoPublico: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 public ResponseEntity<?> catalogoPublico(){
    // [BÁSICO] Prepara un valor llamado hoy; se reutiliza en las instrucciones siguientes.
    var hoy=java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun")));
    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
 // [BÁSICO] Función/método eventosPublicos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 public ResponseEntity<?> eventosPublicos(){
    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
