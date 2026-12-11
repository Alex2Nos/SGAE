// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/ProgramacionService.java.md
package sgae.modulos.jefatura;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase ProgramacionService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class ProgramacionService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public ProgramacionService(SqlRepository sql){this.sql=sql;}
    // [BÁSICO] Función/método hoy: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    static LocalDate hoy(){return LocalDate.now(ZoneId.of("America/Cancun"));}
    // [BÁSICO] Función/método fecha: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    static java.sql.Date fecha(LocalDate d){return java.sql.Date.valueOf(d);}
    // [BÁSICO] Función/método dia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    static LocalDate dia(Object d){return LocalDate.parse(d.toString().substring(0,10));}
    // [BÁSICO] Función/método hora: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    static LocalTime hora(Object h){return h instanceof java.sql.Time t?t.toLocalTime():LocalTime.parse(h.toString());}
    // [BÁSICO] Función/método nombreDia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado nombreDia; se reutiliza en las instrucciones siguientes.
    static String nombreDia(LocalDate d){return List.of("Lun","Mar","Mié","Jue","Vie","Sáb","Dom").get(d.getDayOfWeek().getValue()-1);}
    // [BÁSICO] Prepara un valor llamado Solicitud; se reutiliza en las instrucciones siguientes.
    public record Solicitud(String modo,String fecha,String hasta,String destino,String inicio,String fin,Integer lugar,String motivo){}
    // [BÁSICO] Prepara un valor llamado Sesion; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    record Sesion(LocalTime inicio,LocalTime fin,Integer lugar){}
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    record Cambio(LocalDate fecha,Sesion sesion){}
    // [BÁSICO] Función/método entero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado entero; se reutiliza en las instrucciones siguientes.
    static Integer entero(Object o){return o instanceof Number n?n.intValue():null;}
    // [BÁSICO] Función/método igual: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado igual; se reutiliza en las instrucciones siguientes.
    static boolean igual(Object a,Object b){return a!=null&&b!=null&&a.toString().equals(b.toString());}
    // [BÁSICO] Función/método coincide: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado coincide; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permis…
    static boolean coincide(Sesion a,Sesion b){return a!=null&&b!=null&&a.inicio().isBefore(b.fin())&&b.inicio().isBefore(a.fin());}
    // [BÁSICO] Función/método habitual: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado habitual; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static Sesion habitual(Map<String,Object> g,LocalDate d,boolean conservador){
        // [BÁSICO] Prepara un valor llamado bloques; se reutiliza en las instrucciones siguientes.
        var bloques=conservador?HorarioSemanal.bloquesReserva((String)g.get("horario_texto")):HorarioSemanal.bloques((String)g.get("horario_texto"));
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return bloques.stream().filter(b->b.dia().equals(nombreDia(d))).findFirst().map(b->new Sesion(b.inicio(),b.fin(),entero(g.get("id_lugar")))).orElse(null);
    }
    // [BÁSICO] Función/método efectiva: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado efectiva; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private Sesion efectiva(Map<String,Object> g,LocalDate d,boolean conservador){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado ajuste; se reuti…
        var ajuste=sql.queryForList("SELECT tipo,hora_inicio,hora_fin,id_lugar FROM dbo.sgcc_sesion_vigente WHERE id_grupo=? AND fecha=?",g.get("id_grupo"),fecha(d));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ajuste.isEmpty())return habitual(g,d,conservador);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado a; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        var a=ajuste.getFirst();return "SUSPENDIDA".equals(a.get("tipo"))?null:new Sesion(hora(a.get("hora_inicio")),hora(a.get("hora_fin")),entero(a.get("id_lugar")));
    }
    // [BÁSICO] Función/método jefe: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private void jefe(HttpSession s){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(!"departamento".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n)||!Integer.valueOf(1).equals(sql.queryForObject("SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N'Jefe de Departamento'",Integer.class,n.intValue())))throw new SecurityException("Acceso exclusivo de Jefatura");
    }
    // [BÁSICO] Función/método historial: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [B…
    public List<Map<String,Object>> historial(int grupo,HttpSession s){jefe(s);return sql.queryForList("""
      SELECT a.id_ajuste,CONVERT(varchar(10),a.fecha,23) AS fecha,a.tipo,CONVERT(varchar(5),a.hora_inicio,108) AS inicio,CONVERT(varchar(5),a.hora_fin,108) AS fin,l.nombre_lugar,a.motivo,a.horario_anterior,u.usuario_login AS actor,a.fecha_registro,
      CASE WHEN a.id_ajuste=(SELECT MAX(x.id_ajuste) FROM dbo.sgcc_ajuste_sesion x WHERE x.id_grupo=a.id_grupo AND x.fecha=a.fecha) THEN 1 ELSE 0 END AS vigente
      FROM dbo.sgcc_ajuste_sesion a JOIN dbo.usuario u ON u.id_usuario=a.actor LEFT JOIN dbo.lugar l ON l.id_lugar=a.id_lugar LEFT JOIN dbo.sgcc_sesion_vigente v ON v.id_grupo=a.id_grupo AND v.fecha=a.fecha
      WHERE a.id_grupo=? ORDER BY a.id_ajuste DESC
      """,grupo);}
    // [BÁSICO] Función/método proximas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁ…
    public static List<Map<String,Object>> proximas(SqlRepository sql,int grupo){return sql.queryForList("""
      SELECT CONVERT(varchar(10),v.fecha,23) AS fecha,v.tipo,CONVERT(varchar(5),v.hora_inicio,108) AS inicio,CONVERT(varchar(5),v.hora_fin,108) AS fin,l.nombre_lugar,v.motivo
      FROM dbo.sgcc_sesion_vigente v JOIN dbo.grupo g ON g.id_grupo=v.id_grupo JOIN dbo.periodo p ON p.id_periodo=g.id_periodo LEFT JOIN dbo.lugar l ON l.id_lugar=v.id_lugar
      WHERE v.id_grupo=? AND v.fecha>=? AND v.fecha<=COALESCE(g.fecha_fin,p.fecha_fin) AND g.estado_grupo=N'Activo' AND p.periodo_actual=1 AND p.periodo_activo=1 ORDER BY v.fecha
      """,grupo,fecha(hoy()));}
    // [BÁSICO] Prepara un valor llamado GRUPO; se reutiliza en las instrucciones siguientes.
    private static final String GRUPO="""
      SELECT g.id_grupo,g.id_empleado,g.id_lugar,g.horario_texto,g.tipo_grupo,g.horas_por_dia,g.nombre_grupo,a.nombre_actividad,
      CAST(CASE WHEN g.fecha_inicio>p.fecha_inicio THEN g.fecha_inicio ELSE p.fecha_inicio END AS date) AS desde,
      CAST(CASE WHEN g.fecha_fin<p.fecha_fin THEN g.fecha_fin ELSE p.fecha_fin END AS date) AS hasta
      FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
      WHERE g.estado_grupo=N'Activo' AND p.periodo_actual=1 AND p.periodo_activo=1
      """;
    // [BÁSICO] Función/método dentro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor llamado dentro; se reutiliza en las i…
    private static void dentro(Map<String,Object> g,LocalDate d){if(d.isBefore(hoy())||d.isBefore(dia(g.get("desde")))||d.isAfter(dia(g.get("hasta"))))throw new IllegalArgumentException("Fecha fuera del periodo vigente o anterior a hoy.");}
    // [BÁSICO] Función/método libreDeHistorial: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado libreDeHistorial; se reutiliza en las instrucciones siguientes.
    private void libreDeHistorial(int grupo,LocalDate d){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(sql.queryForObject("SELECT COUNT(*) FROM dbo.asistencia a JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion WHERE i.id_grupo=? AND CAST(a.fecha_clase AS date)=?",Integer.class,grupo,fecha(d))>0)throw new IllegalArgumentException("La fecha "+d+" ya tiene asistencias; no se modifica.");
    }
    // [BÁSICO] Función/método guardar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public Map<String,Object> guardar(int grupo,Solicitud req,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        jefe(s);if(req==null)throw new IllegalArgumentException("Faltan datos.");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        BloqueoHorario.bloquearCambios(sql);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.queryForList("SELECT id_grupo FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",grupo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        var filas=sql.queryForList(GRUPO+" AND g.id_grupo=?",grupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(filas.size()!=1)throw new IllegalArgumentException("Selecciona un grupo activo del periodo actual.");
        // [BÁSICO] Prepara un valor llamado g; se reutiliza en las instrucciones siguientes.
        var g=filas.getFirst();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(sql.queryForObject("SELECT COUNT(*) FROM dbo.calificacion c JOIN dbo.inscripcion i ON i.id_inscripcion=c.id_inscripcion WHERE i.id_grupo=?",Integer.class,grupo)>0)throw new IllegalArgumentException("El grupo ya tiene calificaciones finales.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas co…
        String motivo=req.motivo()==null?"":req.motivo().trim();if(motivo.isBlank()||motivo.length()>200)throw new IllegalArgumentException("Indica el motivo (máximo 200 caracteres).");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor llamado modo; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        String modo=req.modo();if(modo==null||!Set.of("SESION","RANGO","PERMANENTE","SUSPENDER","REPOSICION","RESTAURAR").contains(modo))throw new IllegalArgumentException("Tipo de modificación inválido.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(req.fecha()==null)throw new IllegalArgumentException("Selecciona una fecha.");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate origen=LocalDate.parse(req.fecha());dentro(g,origen);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if("RANGO".equals(modo)&&req.hasta()==null)throw new IllegalArgumentException("Selecciona la fecha final.");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate hasta="PERMANENTE".equals(modo)?dia(g.get("hasta")):"RANGO".equals(modo)?LocalDate.parse(req.hasta()):origen;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        dentro(g,hasta);if(hasta.isBefore(origen)||hasta.isAfter(origen.plusDays(366)))throw new IllegalArgumentException("Intervalo inválido o mayor de un año.");
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Sesion nueva=null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!Set.of("SUSPENDER","RESTAURAR").contains(modo)){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(req.inicio()==null||req.fin()==null)throw new IllegalArgumentException("Indica las dos horas.");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            LocalTime i=LocalTime.parse(req.inicio()),f=LocalTime.parse(req.fin());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(i.getSecond()!=0||f.getSecond()!=0||i.getNano()!=0||f.getNano()!=0||i.isBefore(LocalTime.of(7,0))||f.isAfter(LocalTime.of("Selectivo".equals(g.get("tipo_grupo"))?23:22,0))||!i.isBefore(f)||Duration.between(i,f).toMinutes()>480)throw new IllegalArgumentException("Horario fuera de límites o duración inválida.");
            // [BÁSICO] Prepara un valor llamado lugar; se reutiliza en las instrucciones siguientes.
            Integer lugar=req.lugar()==null?entero(g.get("id_lugar")):req.lugar();
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(lugar==null||!Integer.valueOf(1).equals(sql.queryForObject("SELECT COUNT(*) FROM dbo.lugar WHERE id_lugar=? AND lugar_activo=1 AND COALESCE(ambito_espacio,N'Interno')=N'Interno'",Integer.class,lugar)))throw new IllegalArgumentException("Selecciona un lugar interno activo.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor llamado horas; se reutiliza en las instrucciones siguientes.
            Integer horas=entero(g.get("horas_por_dia"));if(horas!=null&&Duration.between(i,f).toMinutes()>horas*60L)throw new IllegalArgumentException("La sesión supera las horas por día autorizadas del grupo.");
            // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            nueva=new Sesion(i,f,lugar);
        }
        // [BÁSICO] Prepara un valor llamado cambios; se reutiliza en las instrucciones siguientes.
        List<Cambio> cambios=new ArrayList<>();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("RESTAURAR".equals(modo)){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(sql.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente WHERE id_grupo=? AND fecha=?",Integer.class,grupo,fecha(origen))==0)throw new IllegalArgumentException("No hay un ajuste vigente para restaurar.");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            cambios.add(new Cambio(origen,habitual(g,origen,false)));
        }else if("REPOSICION".equals(modo)){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(efectiva(g,origen,false)!=null)throw new IllegalArgumentException("Ya existe una sesión ese día; usa Modificar sesión.");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            cambios.add(new Cambio(origen,nueva));
        }else if("SESION".equals(modo)&&req.destino()!=null&&!req.destino().isBlank()&&!origen.equals(LocalDate.parse(req.destino()))){
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            LocalDate destino=LocalDate.parse(req.destino());dentro(g,destino);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(efectiva(g,origen,false)==null||efectiva(g,destino,false)!=null)throw new IllegalArgumentException("El origen debe tener clase y el destino debe estar libre para el grupo.");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            cambios.add(new Cambio(origen,null));cambios.add(new Cambio(destino,nueva));
        }else if("RANGO".equals(modo)||"PERMANENTE".equals(modo)){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            for(LocalDate d=origen;!d.isAfter(hasta);d=d.plusWeeks(1))if(efectiva(g,d,false)!=null)cambios.add(new Cambio(d,nueva));
        }else{
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(efectiva(g,origen,false)==null)throw new IllegalArgumentException("No hay una sesión programada en esa fecha.");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            cambios.add(new Cambio(origen,nueva));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!"RESTAURAR".equals(modo))cambios.removeIf(c->Objects.equals(efectiva(g,c.fecha(),false),c.sesion()));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(cambios.isEmpty())throw new IllegalArgumentException("No hay cambios efectivos para guardar.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado otros; se reutiliza en las instrucciones siguientes.
        var otros=sql.queryForList(GRUPO+" AND g.id_grupo<>?",grupo);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Cambio c:cambios){libreDeHistorial(grupo,c.fecha());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(c.fecha().equals(hoy())){LocalTime ahora=LocalTime.now(ZoneId.of("America/Cancun"));Sesion previo=efectiva(g,c.fecha(),false);if((previo!=null&&!previo.inicio().isAfter(ahora))||(c.sesion()!=null&&!c.sesion().inicio().isAfter(ahora)))throw new IllegalArgumentException("La sesión de hoy ya comenzó o el horario solicitado ya pasó.");}
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(c.sesion()==null)continue;
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(c.sesion().lugar()==null||!Integer.valueOf(1).equals(sql.queryForObject("SELECT COUNT(*) FROM dbo.lugar WHERE id_lugar=? AND lugar_activo=1 AND COALESCE(ambito_espacio,N'Interno')=N'Interno'",Integer.class,c.sesion().lugar())))throw new IllegalArgumentException("El lugar de la sesión no está disponible.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            for(var otro:otros){if(c.fecha().isBefore(dia(otro.get("desde")))||c.fecha().isAfter(dia(otro.get("hasta"))))continue;
                // [BÁSICO] Prepara un valor llamado docente; se reutiliza en las instrucciones siguientes.
                boolean docente=igual(g.get("id_empleado"),otro.get("id_empleado"));
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(!docente&&!igual(c.sesion().lugar(),otro.get("id_lugar"))&&sql.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente WHERE id_grupo=? AND fecha=? AND id_lugar=? AND tipo=N'PROGRAMADA'",Integer.class,otro.get("id_grupo"),fecha(c.fecha()),c.sesion().lugar())==0)continue;
                // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                Sesion existente=efectiva(otro,c.fecha(),true);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                if(coincide(c.sesion(),existente)&&(docente||igual(c.sesion().lugar(),existente.lugar())))throw new IllegalArgumentException("Empalme el "+c.fecha()+" con "+otro.get("nombre_actividad")+" / "+otro.get("nombre_grupo"));
            }
        }
        // [BÁSICO] Prepara un valor llamado lote; se reutiliza en las instrucciones siguientes.
        String lote=UUID.randomUUID().toString();int actor=((Number)s.getAttribute("userId")).intValue();
        // [BÁSICO] Prepara un valor llamado resumen; se reutiliza en las instrucciones siguientes.
        List<String> resumen=new ArrayList<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        for(Cambio c:cambios){Sesion previo=efectiva(g,c.fecha(),false),x=c.sesion();String anterior=descripcion(previo);resumen.add(c.fecha()+" "+anterior+" → "+descripcion(x));
            // [BÁSICO] Prepara un valor llamado tipo; se reutiliza en las instrucciones siguientes.
            String tipo="RESTAURAR".equals(modo)?"HABITUAL":x==null?"SUSPENDIDA":"PROGRAMADA";
            // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            Sesion persistida="HABITUAL".equals(tipo)?null:x;
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            sql.update("INSERT INTO dbo.sgcc_ajuste_sesion(id_grupo,fecha,tipo,hora_inicio,hora_fin,id_lugar,motivo,horario_anterior,lote,actor) VALUES(?,?,?,CAST(? AS time),CAST(? AS time),?,?,?,CONVERT(uniqueidentifier,?),?)",grupo,fecha(c.fecha()),tipo,persistida==null?null:persistida.inicio().toString(),persistida==null?null:persistida.fin().toString(),persistida==null?null:persistida.lugar(),motivo,anterior,lote,actor);}

        // [BÁSICO] Prepara un valor llamado detalle; se reutiliza en las instrucciones siguientes.
        String detalle=String.join("; ",resumen.stream().limit(2).toList());
        // [BÁSICO] Prepara un valor llamado mensaje; se reutiliza en las instrucciones siguientes.
        String mensaje="Cambio de horario: "+g.get("nombre_actividad")+" / "+g.get("nombre_grupo")+". "+detalle+(cambios.size()>2?" y otras fechas":"")+". "+motivo+". Consulta Mis actividades.";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado avisos; se reutiliza en las instrucciones siguientes.
        int avisos=sql.update("""
          INSERT dbo.sgcc_aviso_horario(id_estudiante,id_grupo,lote,mensaje)
          SELECT DISTINCT i.id_estudiante,i.id_grupo,CONVERT(uniqueidentifier,?),LEFT(?,300) FROM dbo.inscripcion i
          WHERE i.id_grupo=? AND i.estado_inscripcion IN(N'Inscrito',N'Activo')
          """,lote,mensaje,grupo);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        avisarDocente(sql,grupo,lote,mensaje);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return Map.of("mensaje","Programación guardada y avisos registrados.","sesiones",cambios.size(),"avisos",avisos);
    }
    // [BÁSICO] Función/método descripcion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado descripcion; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, …
    private static String descripcion(Sesion x){return x==null?"sin sesión":x.inicio()+"–"+x.fin();}
    // [BÁSICO] Función/método avisarHabitual: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado avisarHabitual; se reutiliza en las instrucciones siguientes.
    public static void avisarHabitual(SqlRepository sql,int grupo,Map<String,Object> anterior){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(anterior==null||anterior.isEmpty())return;
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado actual; se reutiliza en las instrucciones siguientes.
        var actual=sql.queryForMap("SELECT g.horario_texto,g.id_lugar,g.nombre_grupo,a.nombre_actividad,l.nombre_lugar,g.estado_grupo FROM dbo.grupo g JOIN dbo.actividad a ON a.id_actividad=g.id_actividad LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar WHERE g.id_grupo=?",grupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!"Activo".equals(actual.get("estado_grupo"))||Objects.equals(anterior.get("horario_texto"),actual.get("horario_texto"))&&Objects.equals(anterior.get("id_lugar"),actual.get("id_lugar")))return;
        // [BÁSICO] Prepara un valor llamado mensaje; se reutiliza en las instrucciones siguientes.
        String mensaje="Horario habitual actualizado: "+actual.get("nombre_actividad")+" / "+actual.get("nombre_grupo")+". Antes: "+anterior.get("horario_texto")+". Ahora: "+actual.get("horario_texto")+". "+actual.get("nombre_lugar")+". Consulta Mis actividades.";
        // [BÁSICO] Prepara un valor llamado lote; se reutiliza en las instrucciones siguientes.
        String lote=UUID.randomUUID().toString();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("INSERT dbo.sgcc_aviso_horario(id_estudiante,id_grupo,lote,mensaje) SELECT DISTINCT i.id_estudiante,i.id_grupo,CONVERT(uniqueidentifier,?),LEFT(?,300) FROM dbo.inscripcion i WHERE i.id_grupo=? AND i.estado_inscripcion IN(N'Inscrito',N'Activo')",lote,mensaje,grupo);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        avisarDocente(sql,grupo,lote,mensaje);
    }
    // [BÁSICO] Función/método avisarDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado avisarDocente; se reutiliza en las instrucciones siguientes.
    private static void avisarDocente(SqlRepository sql,int grupo,String lote,String mensaje){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("INSERT dbo.sgcc_aviso_horario_docente(id_empleado,id_grupo,lote,mensaje) SELECT id_empleado,id_grupo,CONVERT(uniqueidentifier,?),LEFT(?,300) FROM dbo.grupo WHERE id_grupo=? AND id_empleado IS NOT NULL",lote,mensaje,grupo);
    }
    // [BÁSICO] Función/método avisosDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue…
    public static List<Map<String,Object>> avisosDocente(SqlRepository sql,int grupo){return sql.queryForList("""
      SELECT TOP(15) n.id_aviso,n.mensaje,n.fecha_creacion FROM dbo.sgcc_aviso_horario_docente n JOIN dbo.grupo g ON g.id_grupo=n.id_grupo AND g.id_empleado=n.id_empleado
      JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE g.id_grupo=? AND p.periodo_actual=1 AND p.periodo_activo=1 ORDER BY n.id_aviso DESC
      """,grupo);}
    // [BÁSICO] Función/método validarEdicionHabitual: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validarEdicionHabitual; se reutiliza en las instrucciones siguientes.
    public static void validarEdicionHabitual(SqlRepository sql,Integer grupo,String horario,Object lugar,Object docente){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(grupo!=null&&sql.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente WHERE id_grupo=? AND fecha>=?",Integer.class,grupo,fecha(hoy()))>0)throw new IllegalArgumentException("Hay ajustes de sesiones vigentes. Usa Horarios y lugares para modificar la programación.");
        // [BÁSICO] Prepara un valor llamado bloques; se reutiliza en las instrucciones siguientes.
        var bloques=HorarioSemanal.bloques(horario);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var a:sql.queryForList("""
          SELECT v.fecha,v.hora_inicio,v.hora_fin,v.id_lugar,g.id_empleado,g.nombre_grupo
          FROM dbo.sgcc_sesion_vigente v JOIN dbo.grupo g ON g.id_grupo=v.id_grupo JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
          WHERE v.tipo=N'PROGRAMADA' AND v.fecha>=? AND g.id_grupo<>? AND g.estado_grupo=N'Activo' AND p.periodo_actual=1 AND p.periodo_activo=1
          """,fecha(hoy()),grupo==null?0:grupo)){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!igual(lugar,a.get("id_lugar"))&&!igual(docente,a.get("id_empleado")))continue;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            for(var b:bloques)if(b.dia().equals(nombreDia(dia(a.get("fecha"))))&&b.inicio().isBefore(hora(a.get("hora_fin")))&&hora(a.get("hora_inicio")).isBefore(b.fin()))throw new IllegalArgumentException("El horario choca con una sesión reprogramada del grupo "+a.get("nombre_grupo")+" el "+a.get("fecha"));
        }
    }
}
