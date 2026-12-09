/*
 * GUÍA SGCC UI13.39 | Operaciones de programación de sesiones y horarios de grupos, sus ajustes y registros. Revisar alcance del cambio y validaciones antes de modificar.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/ProgramacionService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ProgramacionService, hoy, fecha, dia, hora, nombreDia, entero, igual, coincide.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/ProgramacionService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ProgramacionService, Solicitud, habitual, efectiva, jefe, historial, proximas, dentro, libreDeHistorial, guardar, descripcion, avisarHabitual, avisarDocente, avisosDocente, validarEdicionHabitual
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.jefatura;

import java.time.*;
import java.util.*;
import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;

/** UI5. Calendario efectivo: excepciones por día, sin sobrescribir horario habitual.
 * La asistencia existente registra una sesión por grupo y fecha, por lo que no se admiten dos sesiones del mismo grupo el mismo día. */
@Service
public class ProgramacionService {
    private final SqlRepository sql;
    public ProgramacionService(SqlRepository sql){this.sql=sql;}
    // GUÍA: Auxiliar de hoy: revisar la transformación de entradas y el resultado utilizado por el módulo.
    static LocalDate hoy(){return LocalDate.now(ZoneId.of("America/Cancun"));}
    // GUÍA: Auxiliar de fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: LocalDate d.
    static java.sql.Date fecha(LocalDate d){return java.sql.Date.valueOf(d);}
    // GUÍA: Auxiliar de dia: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object d.
    static LocalDate dia(Object d){return LocalDate.parse(d.toString().substring(0,10));}
    // GUÍA: Auxiliar de hora: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object h.
    static LocalTime hora(Object h){return h instanceof java.sql.Time t?t.toLocalTime():LocalTime.parse(h.toString());}
    // GUÍA: Auxiliar de nombre dia: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: LocalDate d.
    static String nombreDia(LocalDate d){return List.of("Lun","Mar","Mié","Jue","Vie","Sáb","Dom").get(d.getDayOfWeek().getValue()-1);}
    public record Solicitud(String modo,String fecha,String hasta,String destino,String inicio,String fin,Integer lugar,String motivo){}
    record Sesion(LocalTime inicio,LocalTime fin,Integer lugar){}
    record Cambio(LocalDate fecha,Sesion sesion){}
    // GUÍA: Auxiliar de entero: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object o.
    static Integer entero(Object o){return o instanceof Number n?n.intValue():null;}
    // GUÍA: Auxiliar de igual: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object a, Object b.
    static boolean igual(Object a,Object b){return a!=null&&b!=null&&a.toString().equals(b.toString());}
    // GUÍA: Auxiliar de coincide: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Sesion a, Sesion b.
    static boolean coincide(Sesion a,Sesion b){return a!=null&&b!=null&&a.inicio().isBefore(b.fin())&&b.inicio().isBefore(a.fin());}
    // GUÍA: Auxiliar de habitual: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> g, LocalDate d, boolean conservador.
    private static Sesion habitual(Map<String,Object> g,LocalDate d,boolean conservador){
        var bloques=conservador?HorarioSemanal.bloquesReserva((String)g.get("horario_texto")):HorarioSemanal.bloques((String)g.get("horario_texto"));
        return bloques.stream().filter(b->b.dia().equals(nombreDia(d))).findFirst().map(b->new Sesion(b.inicio(),b.fin(),entero(g.get("id_lugar")))).orElse(null);
    }
    // GUÍA: Auxiliar de efectiva: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_sesion_vigente. Llama a: queryForList.
    // Entradas: Map<String, Object> g, LocalDate d, boolean conservador.
    private Sesion efectiva(Map<String,Object> g,LocalDate d,boolean conservador){
        var ajuste=sql.queryForList("SELECT tipo,hora_inicio,hora_fin,id_lugar FROM dbo.sgcc_sesion_vigente WHERE id_grupo=? AND fecha=?",g.get("id_grupo"),fecha(d));
        if(ajuste.isEmpty())return habitual(g,d,conservador);
        var a=ajuste.getFirst();return "SUSPENDIDA".equals(a.get("tipo"))?null:new Sesion(hora(a.get("hora_inicio")),hora(a.get("hora_fin")),entero(a.get("id_lugar")));
    }
    // GUÍA: Auxiliar de jefe: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s.
    private void jefe(HttpSession s){
        if(!"departamento".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n)||!Integer.valueOf(1).equals(sql.queryForObject("SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N'Jefe de Departamento'",Integer.class,n.intValue())))throw new SecurityException("Acceso exclusivo de Jefatura");
    }
    // GUÍA: Auxiliar de historial: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_ajuste_sesion, usuario, lugar, sgcc_sesion_vigente. Llama a: queryForList.
    // Entradas: int grupo, HttpSession s.
    public List<Map<String,Object>> historial(int grupo,HttpSession s){jefe(s);return sql.queryForList("""
      SELECT a.id_ajuste,CONVERT(varchar(10),a.fecha,23) AS fecha,a.tipo,CONVERT(varchar(5),a.hora_inicio,108) AS inicio,CONVERT(varchar(5),a.hora_fin,108) AS fin,l.nombre_lugar,a.motivo,a.horario_anterior,u.usuario_login AS actor,a.fecha_registro,
      CASE WHEN a.id_ajuste=(SELECT MAX(x.id_ajuste) FROM dbo.sgcc_ajuste_sesion x WHERE x.id_grupo=a.id_grupo AND x.fecha=a.fecha) THEN 1 ELSE 0 END AS vigente
      FROM dbo.sgcc_ajuste_sesion a JOIN dbo.usuario u ON u.id_usuario=a.actor LEFT JOIN dbo.lugar l ON l.id_lugar=a.id_lugar LEFT JOIN dbo.sgcc_sesion_vigente v ON v.id_grupo=a.id_grupo AND v.fecha=a.fecha
      WHERE a.id_grupo=? ORDER BY a.id_ajuste DESC
      """,grupo);}
    /** Avisos y fechas efectivas para alumno/docente. El llamador resuelve la identidad. */
    // GUÍA: Auxiliar de proximas: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_sesion_vigente, grupo, periodo, lugar. Llama a: queryForList.
    // Entradas: SqlRepository sql, int grupo.
    public static List<Map<String,Object>> proximas(SqlRepository sql,int grupo){return sql.queryForList("""
      SELECT CONVERT(varchar(10),v.fecha,23) AS fecha,v.tipo,CONVERT(varchar(5),v.hora_inicio,108) AS inicio,CONVERT(varchar(5),v.hora_fin,108) AS fin,l.nombre_lugar,v.motivo
      FROM dbo.sgcc_sesion_vigente v JOIN dbo.grupo g ON g.id_grupo=v.id_grupo JOIN dbo.periodo p ON p.id_periodo=g.id_periodo LEFT JOIN dbo.lugar l ON l.id_lugar=v.id_lugar
      WHERE v.id_grupo=? AND v.fecha>=? AND v.fecha<=COALESCE(g.fecha_fin,p.fecha_fin) AND g.estado_grupo=N'Activo' AND p.periodo_actual=1 AND p.periodo_activo=1 ORDER BY v.fecha
      """,grupo,fecha(hoy()));}
    private static final String GRUPO="""
      SELECT g.id_grupo,g.id_empleado,g.id_lugar,g.horario_texto,g.tipo_grupo,g.horas_por_dia,g.nombre_grupo,a.nombre_actividad,
      CAST(CASE WHEN g.fecha_inicio>p.fecha_inicio THEN g.fecha_inicio ELSE p.fecha_inicio END AS date) AS desde,
      CAST(CASE WHEN g.fecha_fin<p.fecha_fin THEN g.fecha_fin ELSE p.fecha_fin END AS date) AS hasta
      FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
      WHERE g.estado_grupo=N'Activo' AND p.periodo_actual=1 AND p.periodo_activo=1
      """;
    // GUÍA: Auxiliar de dentro: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> g, LocalDate d.
    private static void dentro(Map<String,Object> g,LocalDate d){if(d.isBefore(hoy())||d.isBefore(dia(g.get("desde")))||d.isAfter(dia(g.get("hasta"))))throw new IllegalArgumentException("Fecha fuera del periodo vigente o anterior a hoy.");}
    // GUÍA: Auxiliar de libre de historial: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: asistencia, inscripcion. Llama a: queryForObject.
    // Entradas: int grupo, LocalDate d.
    private void libreDeHistorial(int grupo,LocalDate d){
        if(sql.queryForObject("SELECT COUNT(*) FROM dbo.asistencia a JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion WHERE i.id_grupo=? AND CAST(a.fecha_clase AS date)=?",Integer.class,grupo,fecha(d))>0)throw new IllegalArgumentException("La fecha "+d+" ya tiene asistencias; no se modifica.");
    }
    // GUÍA: Operación de guardar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: grupo, calificacion, inscripcion, lugar, sgcc_sesion_vigente, sgcc_ajuste_sesion, sgcc_aviso_horario.
    // Entradas: int grupo, Solicitud req, HttpSession s.
    @Transactional
    public Map<String,Object> guardar(int grupo,Solicitud req,HttpSession s){
        jefe(s);if(req==null)throw new IllegalArgumentException("Faltan datos.");
        BloqueoHorario.bloquearCambios(sql);
        // Mismo bloqueo de fila que usa MaestroService al pasar lista.
        sql.queryForList("SELECT id_grupo FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",grupo);
        var filas=sql.queryForList(GRUPO+" AND g.id_grupo=?",grupo);
        if(filas.size()!=1)throw new IllegalArgumentException("Selecciona un grupo activo del periodo actual.");
        var g=filas.getFirst();
        if(sql.queryForObject("SELECT COUNT(*) FROM dbo.calificacion c JOIN dbo.inscripcion i ON i.id_inscripcion=c.id_inscripcion WHERE i.id_grupo=?",Integer.class,grupo)>0)throw new IllegalArgumentException("El grupo ya tiene calificaciones finales.");
        String motivo=req.motivo()==null?"":req.motivo().trim();if(motivo.isBlank()||motivo.length()>200)throw new IllegalArgumentException("Indica el motivo (máximo 200 caracteres).");
        String modo=req.modo();if(modo==null||!Set.of("SESION","RANGO","PERMANENTE","SUSPENDER","REPOSICION","RESTAURAR").contains(modo))throw new IllegalArgumentException("Tipo de modificación inválido.");
        if(req.fecha()==null)throw new IllegalArgumentException("Selecciona una fecha.");
        LocalDate origen=LocalDate.parse(req.fecha());dentro(g,origen);
        if("RANGO".equals(modo)&&req.hasta()==null)throw new IllegalArgumentException("Selecciona la fecha final.");
        LocalDate hasta="PERMANENTE".equals(modo)?dia(g.get("hasta")):"RANGO".equals(modo)?LocalDate.parse(req.hasta()):origen;
        dentro(g,hasta);if(hasta.isBefore(origen)||hasta.isAfter(origen.plusDays(366)))throw new IllegalArgumentException("Intervalo inválido o mayor de un año.");
        Sesion nueva=null;
        if(!Set.of("SUSPENDER","RESTAURAR").contains(modo)){
            if(req.inicio()==null||req.fin()==null)throw new IllegalArgumentException("Indica las dos horas.");
            LocalTime i=LocalTime.parse(req.inicio()),f=LocalTime.parse(req.fin());
            if(i.getSecond()!=0||f.getSecond()!=0||i.getNano()!=0||f.getNano()!=0||i.isBefore(LocalTime.of(7,0))||f.isAfter(LocalTime.of("Selectivo".equals(g.get("tipo_grupo"))?23:22,0))||!i.isBefore(f)||Duration.between(i,f).toMinutes()>480)throw new IllegalArgumentException("Horario fuera de límites o duración inválida.");
            Integer lugar=req.lugar()==null?entero(g.get("id_lugar")):req.lugar();
            if(lugar==null||!Integer.valueOf(1).equals(sql.queryForObject("SELECT COUNT(*) FROM dbo.lugar WHERE id_lugar=? AND lugar_activo=1 AND COALESCE(ambito_espacio,N'Interno')=N'Interno'",Integer.class,lugar)))throw new IllegalArgumentException("Selecciona un lugar interno activo.");
            Integer horas=entero(g.get("horas_por_dia"));if(horas!=null&&Duration.between(i,f).toMinutes()>horas*60L)throw new IllegalArgumentException("La sesión supera las horas por día autorizadas del grupo.");
            nueva=new Sesion(i,f,lugar);
        }
        List<Cambio> cambios=new ArrayList<>();
        if("RESTAURAR".equals(modo)){
            if(sql.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente WHERE id_grupo=? AND fecha=?",Integer.class,grupo,fecha(origen))==0)throw new IllegalArgumentException("No hay un ajuste vigente para restaurar.");
            cambios.add(new Cambio(origen,habitual(g,origen,false)));
        }else if("REPOSICION".equals(modo)){
            if(efectiva(g,origen,false)!=null)throw new IllegalArgumentException("Ya existe una sesión ese día; usa Modificar sesión.");
            cambios.add(new Cambio(origen,nueva));
        }else if("SESION".equals(modo)&&req.destino()!=null&&!req.destino().isBlank()&&!origen.equals(LocalDate.parse(req.destino()))){
            LocalDate destino=LocalDate.parse(req.destino());dentro(g,destino);
            if(efectiva(g,origen,false)==null||efectiva(g,destino,false)!=null)throw new IllegalArgumentException("El origen debe tener clase y el destino debe estar libre para el grupo.");
            cambios.add(new Cambio(origen,null));cambios.add(new Cambio(destino,nueva));
        }else if("RANGO".equals(modo)||"PERMANENTE".equals(modo)){
            // Aplica a las ocurrencias del día elegido, no a otros días de la semana.
            for(LocalDate d=origen;!d.isAfter(hasta);d=d.plusWeeks(1))if(efectiva(g,d,false)!=null)cambios.add(new Cambio(d,nueva));
        }else{
            if(efectiva(g,origen,false)==null)throw new IllegalArgumentException("No hay una sesión programada en esa fecha.");
            cambios.add(new Cambio(origen,nueva));
        }
        if(!"RESTAURAR".equals(modo))cambios.removeIf(c->Objects.equals(efectiva(g,c.fecha(),false),c.sesion()));
        if(cambios.isEmpty())throw new IllegalArgumentException("No hay cambios efectivos para guardar.");
        var otros=sql.queryForList(GRUPO+" AND g.id_grupo<>?",grupo);
        for(Cambio c:cambios){libreDeHistorial(grupo,c.fecha());
            if(c.fecha().equals(hoy())){LocalTime ahora=LocalTime.now(ZoneId.of("America/Cancun"));Sesion previo=efectiva(g,c.fecha(),false);if((previo!=null&&!previo.inicio().isAfter(ahora))||(c.sesion()!=null&&!c.sesion().inicio().isAfter(ahora)))throw new IllegalArgumentException("La sesión de hoy ya comenzó o el horario solicitado ya pasó.");}
            if(c.sesion()==null)continue;
            if(c.sesion().lugar()==null||!Integer.valueOf(1).equals(sql.queryForObject("SELECT COUNT(*) FROM dbo.lugar WHERE id_lugar=? AND lugar_activo=1 AND COALESCE(ambito_espacio,N'Interno')=N'Interno'",Integer.class,c.sesion().lugar())))throw new IllegalArgumentException("El lugar de la sesión no está disponible.");
            for(var otro:otros){if(c.fecha().isBefore(dia(otro.get("desde")))||c.fecha().isAfter(dia(otro.get("hasta"))))continue;
                boolean docente=igual(g.get("id_empleado"),otro.get("id_empleado"));
                if(!docente&&!igual(c.sesion().lugar(),otro.get("id_lugar"))&&sql.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente WHERE id_grupo=? AND fecha=? AND id_lugar=? AND tipo=N'PROGRAMADA'",Integer.class,otro.get("id_grupo"),fecha(c.fecha()),c.sesion().lugar())==0)continue;
                // Si no coincide el docente, un ajuste de otro grupo puede haber cambiado su lugar.
                Sesion existente=efectiva(otro,c.fecha(),true);
                if(coincide(c.sesion(),existente)&&(docente||igual(c.sesion().lugar(),existente.lugar())))throw new IllegalArgumentException("Empalme el "+c.fecha()+" con "+otro.get("nombre_actividad")+" / "+otro.get("nombre_grupo"));
            }
        }
        String lote=UUID.randomUUID().toString();int actor=((Number)s.getAttribute("userId")).intValue();
        List<String> resumen=new ArrayList<>();
        for(Cambio c:cambios){Sesion previo=efectiva(g,c.fecha(),false),x=c.sesion();String anterior=descripcion(previo);resumen.add(c.fecha()+" "+anterior+" → "+descripcion(x));
            String tipo="RESTAURAR".equals(modo)?"HABITUAL":x==null?"SUSPENDIDA":"PROGRAMADA";
            Sesion persistida="HABITUAL".equals(tipo)?null:x;
            sql.update("INSERT INTO dbo.sgcc_ajuste_sesion(id_grupo,fecha,tipo,hora_inicio,hora_fin,id_lugar,motivo,horario_anterior,lote,actor) VALUES(?,?,?,CAST(? AS time),CAST(? AS time),?,?,?,CONVERT(uniqueidentifier,?),?)",grupo,fecha(c.fecha()),tipo,persistida==null?null:persistida.inicio().toString(),persistida==null?null:persistida.fin().toString(),persistida==null?null:persistida.lugar(),motivo,anterior,lote,actor);}

        String detalle=String.join("; ",resumen.stream().limit(2).toList());
        String mensaje="Cambio de horario: "+g.get("nombre_actividad")+" / "+g.get("nombre_grupo")+". "+detalle+(cambios.size()>2?" y otras fechas":"")+". "+motivo+". Consulta Mis actividades.";
        int avisos=sql.update("""
          INSERT dbo.sgcc_aviso_horario(id_estudiante,id_grupo,lote,mensaje)
          SELECT DISTINCT i.id_estudiante,i.id_grupo,CONVERT(uniqueidentifier,?),LEFT(?,300) FROM dbo.inscripcion i
          WHERE i.id_grupo=? AND i.estado_inscripcion IN(N'Inscrito',N'Activo')
          """,lote,mensaje,grupo);
        avisarDocente(sql,grupo,lote,mensaje);
        return Map.of("mensaje","Programación guardada y avisos registrados.","sesiones",cambios.size(),"avisos",avisos);
    }
    // GUÍA: Auxiliar de descripcion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Sesion x.
    private static String descripcion(Sesion x){return x==null?"sin sesión":x.inicio()+"–"+x.fin();}
    /** Aviso de corrección del horario habitual (editor legado), sin duplicar si no cambió. */
    // GUÍA: Auxiliar de avisar habitual: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo, actividad, lugar, sgcc_aviso_horario, inscripcion. Llama a: queryForMap, update.
    // Entradas: SqlRepository sql, int grupo, Map<String, Object> anterior.
    public static void avisarHabitual(SqlRepository sql,int grupo,Map<String,Object> anterior){
        if(anterior==null||anterior.isEmpty())return;
        var actual=sql.queryForMap("SELECT g.horario_texto,g.id_lugar,g.nombre_grupo,a.nombre_actividad,l.nombre_lugar,g.estado_grupo FROM dbo.grupo g JOIN dbo.actividad a ON a.id_actividad=g.id_actividad LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar WHERE g.id_grupo=?",grupo);
        if(!"Activo".equals(actual.get("estado_grupo"))||Objects.equals(anterior.get("horario_texto"),actual.get("horario_texto"))&&Objects.equals(anterior.get("id_lugar"),actual.get("id_lugar")))return;
        String mensaje="Horario habitual actualizado: "+actual.get("nombre_actividad")+" / "+actual.get("nombre_grupo")+". Antes: "+anterior.get("horario_texto")+". Ahora: "+actual.get("horario_texto")+". "+actual.get("nombre_lugar")+". Consulta Mis actividades.";
        String lote=UUID.randomUUID().toString();
        sql.update("INSERT dbo.sgcc_aviso_horario(id_estudiante,id_grupo,lote,mensaje) SELECT DISTINCT i.id_estudiante,i.id_grupo,CONVERT(uniqueidentifier,?),LEFT(?,300) FROM dbo.inscripcion i WHERE i.id_grupo=? AND i.estado_inscripcion IN(N'Inscrito',N'Activo')",lote,mensaje,grupo);
        avisarDocente(sql,grupo,lote,mensaje);
    }
    // GUÍA: Auxiliar de avisar docente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_aviso_horario_docente, grupo. Llama a: update.
    // Entradas: SqlRepository sql, int grupo, String lote, String mensaje.
    private static void avisarDocente(SqlRepository sql,int grupo,String lote,String mensaje){
        sql.update("INSERT dbo.sgcc_aviso_horario_docente(id_empleado,id_grupo,lote,mensaje) SELECT id_empleado,id_grupo,CONVERT(uniqueidentifier,?),LEFT(?,300) FROM dbo.grupo WHERE id_grupo=? AND id_empleado IS NOT NULL",lote,mensaje,grupo);
    }
    // GUÍA: Auxiliar de avisos docente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_aviso_horario_docente, grupo, periodo. Llama a: queryForList.
    // Entradas: SqlRepository sql, int grupo.
    public static List<Map<String,Object>> avisosDocente(SqlRepository sql,int grupo){return sql.queryForList("""
      SELECT TOP(15) n.id_aviso,n.mensaje,n.fecha_creacion FROM dbo.sgcc_aviso_horario_docente n JOIN dbo.grupo g ON g.id_grupo=n.id_grupo AND g.id_empleado=n.id_empleado
      JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE g.id_grupo=? AND p.periodo_actual=1 AND p.periodo_activo=1 ORDER BY n.id_aviso DESC
      """,grupo);}
    /** Protege ajustes ya publicados frente al editor habitual y nuevas reservas. */
    // GUÍA: Comprobación de validar edicion habitual. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: sgcc_sesion_vigente, grupo, periodo. Llama a: queryForObject, queryForList.
    // Entradas: SqlRepository sql, Integer grupo, String horario, Object lugar, Object docente.
    public static void validarEdicionHabitual(SqlRepository sql,Integer grupo,String horario,Object lugar,Object docente){
        if(grupo!=null&&sql.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente WHERE id_grupo=? AND fecha>=?",Integer.class,grupo,fecha(hoy()))>0)throw new IllegalArgumentException("Hay ajustes de sesiones vigentes. Usa Horarios y lugares para modificar la programación.");
        var bloques=HorarioSemanal.bloques(horario);
        for(var a:sql.queryForList("""
          SELECT v.fecha,v.hora_inicio,v.hora_fin,v.id_lugar,g.id_empleado,g.nombre_grupo
          FROM dbo.sgcc_sesion_vigente v JOIN dbo.grupo g ON g.id_grupo=v.id_grupo JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
          WHERE v.tipo=N'PROGRAMADA' AND v.fecha>=? AND g.id_grupo<>? AND g.estado_grupo=N'Activo' AND p.periodo_actual=1 AND p.periodo_activo=1
          """,fecha(hoy()),grupo==null?0:grupo)){
            if(!igual(lugar,a.get("id_lugar"))&&!igual(docente,a.get("id_empleado")))continue;
            for(var b:bloques)if(b.dia().equals(nombreDia(dia(a.get("fecha"))))&&b.inicio().isBefore(hora(a.get("hora_fin")))&&hora(a.get("hora_inicio")).isBefore(b.fin()))throw new IllegalArgumentException("El horario choca con una sesión reprogramada del grupo "+a.get("nombre_grupo")+" el "+a.get("fecha"));
        }
    }
}
