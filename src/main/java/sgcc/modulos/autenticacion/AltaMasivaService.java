/*
 * GUÍA SGCC UI13.39 | Servicio de Acceso, padrón y cuentas: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/AltaMasivaService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: AltaMasivaService, campo, opc, error, hash, codigo, claveInicial, boole, permitidoNombre.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AltaMasivaService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: AltaMasivaService, campo, opc, error, hash, codigo, claveInicial, boole, permitidoNombre, nombreComparable, nombreIgual, actor, migracion, ventana, ventanaBloqueada, fechaJson, abierta, estadoPublico (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AltaMasivaService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.autenticacion;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.sql.Date;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Base64;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Pattern;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Altas por lotes con validación previa y transacción total.
 * Nunca se vinculan personas únicamente por coincidencia de nombres.
 * Un código de activación solo se muestra una vez al personal autorizado y se
 * almacena en SQL Server exclusivamente como SHA-256.
 */
@Service
public class AltaMasivaService {
    private final JdbcTemplate sql;
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();
    private final SecureRandom random=new SecureRandom();
    private static final ZoneId ZONA=ZoneId.of("America/Cancun");
    private static final Pattern NC=Pattern.compile("[0-9]{8}");
    private static final Pattern ANTERIOR=Pattern.compile("[A-Za-z0-9._-]{4,30}");
    private static final Pattern EMAIL=Pattern.compile("^[^\\s@]{1,64}@[^\\s@]{1,110}\\.[A-Za-z]{2,20}$");
    private static final int LIMITE=200;
    public AltaMasivaService(JdbcTemplate sql){this.sql=sql;}
    // GUÍA: Auxiliar de campo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> m, String k.
    private static String campo(Map<String,Object> m,String k){
        Object x=m.get(k);return x==null?"":String.valueOf(x).trim();
    }
    // GUÍA: Auxiliar de opc: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String s.
    private static String opc(String s){return s.isBlank()?null:s;}
    // GUÍA: Auxiliar de error: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String m.
    private static String error(String m){return m.length()>200?m.substring(0,200):m;}
    // GUÍA: Comprobación de hash. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: String value.
    private static byte[] hash(String value){
        try{return MessageDigest.getInstance("SHA-256").digest(value.getBytes(StandardCharsets.UTF_8));}
        catch(NoSuchAlgorithmException ex){throw new IllegalStateException("SHA-256 no disponible",ex);}
    }
    // GUÍA: Auxiliar de codigo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private String codigo(){byte[] b=new byte[24];random.nextBytes(b);return Base64.getUrlEncoder().withoutPadding().encodeToString(b);}
    // GUÍA: Auxiliar de clave inicial: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private String claveInicial(){byte[] b=new byte[32];random.nextBytes(b);return bcrypt.encode(Base64.getUrlEncoder().withoutPadding().encodeToString(b));}
    // GUÍA: Auxiliar de boole: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object v.
    private static boolean boole(Object v){return Boolean.TRUE.equals(v) || "1".equals(String.valueOf(v)) || "true".equalsIgnoreCase(String.valueOf(v));}
    // GUÍA: Auxiliar de permitido nombre: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: [\\p{L}\\p{M} .\.
    // Entradas: String v, int max.
    private static boolean permitidoNombre(String v,int max){return !v.isBlank()&&v.length()<=max && v.matches("[\\p{L}\\p{M} .\'’-]+");}
    // GUÍA: Auxiliar de nombre comparable: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String s.
    private static String nombreComparable(String s){
        return java.text.Normalizer.normalize(s==null?"":s,java.text.Normalizer.Form.NFD)
                .replaceAll("\\p{M}","").replaceAll("\\s+"," ").trim().toUpperCase(Locale.ROOT);
    }
    // GUÍA: Auxiliar de nombre igual: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> e, Fila f.
    private static boolean nombreIgual(Map<String,Object> e,Fila f){
        return nombreComparable(String.valueOf(e.get("nombreLegalEstudiante"))).equals(nombreComparable(f.nombre))
                && nombreComparable((String)e.get("primerApellidoLegalEstudiante")).equals(nombreComparable(f.paterno))
                && nombreComparable((String)e.get("segundoApellidoLegalEstudiante")).equals(nombreComparable(f.materno));
    }
    // GUÍA: Auxiliar de actor: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s.
    private int actor(HttpSession s){
        if(s==null||!(s.getAttribute("userId") instanceof Number n))throw new SecurityException("Sin sesión");
        String r=String.valueOf(s.getAttribute("role"));
        String esperado=switch(r){case "administrador"->"Administrador";case "departamento"->"Jefe de Departamento";default->"";};
        if(esperado.isBlank())throw new SecurityException("Rol no autorizado");
        Integer activo=sql.queryForObject("""
             SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
             WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=?
             """,Integer.class,n.intValue(),esperado);
        if(activo==null||activo!=1)throw new SecurityException("Cuenta no autorizada");
        return n.intValue();
    }
    // GUÍA: Auxiliar de migracion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_ventana_activacion, sgcc_codigo_activacion. Llama a: queryForObject.
    private void migracion(){
        Integer listo=sql.queryForObject("""
           SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NOT NULL
               AND OBJECT_ID(N'dbo.sgcc_codigo_activacion',N'U') IS NOT NULL THEN 1 ELSE 0 END
           """,Integer.class);
        if(listo==null||listo!=1)throw new IllegalArgumentException("Primero ejecuta el SQL 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql en SGCC_DB");
    }
    // GUÍA: Auxiliar de ventana: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_ventana_activacion. Llama a: queryForList.
    private Map<String,Object> ventana(){
        List<Map<String,Object>> r=sql.queryForList("""
           SELECT habilitado,fecha_inicio,fecha_fin,id_usuario_modifico,actualizado_en
           FROM dbo.sgcc_ventana_activacion WHERE id_ventana=1
           """);
        return r.isEmpty()?Map.of():r.get(0);
    }
    /** Serializa el cierre institucional contra una activación que ya comenzó. */
    // GUÍA: Auxiliar de ventana bloqueada: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_ventana_activacion. Llama a: queryForList.
    private Map<String,Object> ventanaBloqueada(){
        List<Map<String,Object>> r=sql.queryForList("""
             SELECT habilitado,fecha_inicio,fecha_fin FROM dbo.sgcc_ventana_activacion WITH (UPDLOCK,HOLDLOCK)
             WHERE id_ventana=1
             """);
        return r.isEmpty()?Map.of():r.get(0);
    }
    // GUÍA: Auxiliar de fecha json: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object fecha.
    private static Object fechaJson(Object fecha){
        if(fecha instanceof java.sql.Date d)return d.toLocalDate().toString();
        if(fecha instanceof java.time.LocalDate d)return d.toString();
        return fecha==null?null:String.valueOf(fecha).substring(0,Math.min(10,String.valueOf(fecha).length()));
    }
    // GUÍA: Auxiliar de abierta: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> v.
    private boolean abierta(Map<String,Object> v){
        if(v.isEmpty()||!boole(v.get("habilitado")))return false;
        LocalDate hoy=LocalDate.now(ZONA);
        LocalDate ini=((Date)v.get("fecha_inicio")).toLocalDate();
        LocalDate fin=((Date)v.get("fecha_fin")).toLocalDate();
        return !hoy.isBefore(ini) && !hoy.isAfter(fin);
    }
    // GUÍA: Comprobación de estado publico. Revisar qué condición permite o impide continuar antes de modificarla.
    public Map<String,Object> estadoPublico(){
        migracion();Map<String,Object> v=ventana();
        Map<String,Object> resp=new LinkedHashMap<>();
        resp.put("abierta",abierta(v));
        resp.put("inicio",fechaJson(v.get("fecha_inicio")));resp.put("fin",fechaJson(v.get("fecha_fin")));
        resp.put("mensaje",abierta(v)?"Activación habilitada por el departamento":"Activación fuera de periodo");
        return resp;
    }
    // GUÍA: Comprobación de estado gestion. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: HttpSession sesion.
    public ResponseEntity<?> estadoGestion(HttpSession sesion){
        actor(sesion);migracion(); Map<String,Object> v=new LinkedHashMap<>(ventana());
        v.put("abierta",abierta(v));v.put("habilitado",boole(v.get("habilitado")));
        v.put("fecha_inicio",fechaJson(v.get("fecha_inicio")));v.put("fecha_fin",fechaJson(v.get("fecha_fin")));
        return ResponseEntity.ok(v);
    }
    // GUÍA: Auxiliar de configurar ventana: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_ventana_activacion.
    // Entradas: Map<String, Object> body, HttpSession sesion, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> configurarVentana(Map<String,Object> body,HttpSession sesion,HttpServletRequest req){
        int id=actor(sesion);migracion();
        if(body==null)throw new IllegalArgumentException("Faltan fechas del periodo");
        LocalDate inicio,fin;
        try{inicio=LocalDate.parse(campo(body,"inicio"));fin=LocalDate.parse(campo(body,"fin"));}
        catch(Exception ex){throw new IllegalArgumentException("Elige fecha inicial y final en formato AAAA-MM-DD");}
        if(fin.isBefore(inicio)||fin.isAfter(inicio.plusDays(120)))
            throw new IllegalArgumentException("La ventana debe durar entre 1 y 121 días, con fin posterior al inicio");
        boolean habilitar=boole(body.get("habilitado"));
        // El cierre siempre debe poder aplicarse, incluso si el periodo empezó hace semanas.
        if(habilitar && inicio.isBefore(LocalDate.now(ZONA).minusDays(120)))
            throw new IllegalArgumentException("El inicio de la ventana abierta es demasiado antiguo");
        sql.update("""
            UPDATE dbo.sgcc_ventana_activacion WITH (UPDLOCK) SET habilitado=?,fecha_inicio=?,fecha_fin=?,
                cierre_confirmado_en=CASE WHEN ?=1 THEN NULL WHEN habilitado=1 THEN SYSDATETIME() ELSE cierre_confirmado_en END,
                id_usuario_modifico=?,actualizado_en=SYSDATETIME() WHERE id_ventana=1
            """,habilitar,Date.valueOf(inicio),Date.valueOf(fin),habilitar,id);
        // El renglón único se instala desde el SQL de migración.
        auditar(id,"VENTANA_ACTIVACION", "Habilitada="+habilitar+"; del "+inicio+" al "+fin,req);
        return ResponseEntity.ok(Map.of("mensaje",habilitar?"Ventana configurada y habilitada":"Ventana cerrada", "abierta",habilitar&&!LocalDate.now(ZONA).isBefore(inicio)&&!LocalDate.now(ZONA).isAfter(fin)));
    }
    // GUÍA: Auxiliar de auditar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: auditoria. Llama a: update.
    // Entradas: Integer actor, String accion, String detalle, HttpServletRequest req.
    private void auditar(Integer actor,String accion,String detalle,HttpServletRequest req){
        sql.update("""
           INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,detalle,ip_origen,fecha)
           VALUES(?,?,N'estudiante',?,?,SYSDATETIME())
           """,actor,accion,detalle,req==null?null:req.getRemoteAddr());
    }
    /** Coincide con los campos visibles del formulario de Registro de estudiantes. */
    private record Fila(int numero,String nc,String anterior,String nombre,String paterno,String materno,
                        String email,String carrera,String genero,Integer semestre,
                        String turno,String periodo,String telefono,String situacion){}
    private record Plan(Fila fila,String accion,Integer idEst,Integer idUser,String anteriorReal,
                        Integer idTurno,Integer idPeriodoIngreso){}
    // GUÍA: Auxiliar de leer: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: [+0-9 ()-]{7,30}.
    // Entradas: Map<String, Object> body.
    private List<Fila> leer(Map<String,Object> body){
        if(body==null || !(body.get("filas") instanceof List<?> l)||l.isEmpty()||l.size()>LIMITE)
            throw new IllegalArgumentException("Envía entre 1 y "+LIMITE+" estudiantes por lote");
        List<Fila> datos=new ArrayList<>();Set<String> ncUsados=new HashSet<>(), viejos=new HashSet<>();
        int linea=1;
        for(Object x:l){
            if(!(x instanceof Map<?,?> m))throw new IllegalArgumentException("Fila "+linea+": formato inválido");
            @SuppressWarnings("unchecked") Map<String,Object> o=(Map<String,Object>)m;
            String nc=campo(o,"noControl"),anterior=campo(o,"matriculaAnterior"),nom=campo(o,"nombres");
            String pat=campo(o,"apellidoPaterno"),mat=campo(o,"apellidoMaterno"),email=campo(o,"correo"),carrera=campo(o,"carrera"),genero=campo(o,"genero"),sem=campo(o,"semestre");
            String turno=campo(o,"turno"),periodo=campo(o,"periodoIngreso"),telefono=campo(o,"telefono"),situacion=campo(o,"situacion");
            if(!NC.matcher(nc).matches())throw new IllegalArgumentException("Fila "+linea+": NoControl requiere 8 dígitos");
            if(!ncUsados.add(nc))throw new IllegalArgumentException("NoControl repetido en el archivo: "+nc);
            if(!anterior.isBlank() && !anterior.equals(nc) && !ANTERIOR.matcher(anterior).matches())
                throw new IllegalArgumentException("Fila "+linea+": matrícula anterior inválida");
            if(anterior.equals(nc))anterior="";
            if(!anterior.isBlank() && !viejos.add(anterior))throw new IllegalArgumentException("Matrícula anterior duplicada en archivo");
            if(!permitidoNombre(nom,100)||(!pat.isBlank()&&!permitidoNombre(pat,80))||(!mat.isBlank()&&!permitidoNombre(mat,80)))
                throw new IllegalArgumentException("Fila "+linea+": nombre o apellidos inválidos");
            if(!email.isBlank()&&(!EMAIL.matcher(email).matches()||email.length()>180))
                throw new IllegalArgumentException("Fila "+linea+": correo inválido");
            if(carrera.length()>30 || genero.length()>30)throw new IllegalArgumentException("Fila "+linea+": clave de catálogo demasiado larga");
            if(turno.length()>40 || periodo.length()>80)throw new IllegalArgumentException("Fila "+linea+": turno o periodo demasiado largo");
            if(!telefono.isBlank() && (telefono.length()>30 || !telefono.matches("[+0-9 ()-]{7,30}")))
                throw new IllegalArgumentException("Fila "+linea+": teléfono inválido (solo números, espacios, +, guiones y paréntesis)");
            // Los nuevos estudiantes se activan a través de un código; jamás importar bajas como cuentas activables.
            if(situacion.isBlank())situacion="Activo";
            if(!Set.of("Activo","Registrado").contains(situacion))
                throw new IllegalArgumentException("Fila "+linea+": para crear cuentas solo se permite situación Activo o Registrado");
            Integer semestreValor=null;
            if(!sem.isBlank()){try{semestreValor=Integer.valueOf(sem);}catch(NumberFormatException ex){throw new IllegalArgumentException("Fila "+linea+": semestre inválido");}
                if(semestreValor<1||semestreValor>12)throw new IllegalArgumentException("Fila "+linea+": semestre entre 1 y 12");}
            datos.add(new Fila(linea++,nc,anterior,nom,pat,mat,email,carrera,genero,semestreValor,turno,periodo,telefono,situacion));
        }
        return datos;
    }
    /** Busca únicamente turnos habilitados. Acepta M/V o Matutino/Vespertino sin asumir ids. */
    // GUÍA: Auxiliar de resolver turno: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: turno. Llama a: queryForList.
    // Entradas: Fila f.
    private Integer resolverTurno(Fila f){
        if(f.turno.isBlank())return null;
        String nombre=f.turno.trim().toUpperCase(Locale.ROOT);
        String alterno=switch(nombre){
            case "MATUTINO"->"M";
            case "M"->"MATUTINO";
            case "VESPERTINO"->"V";
            case "V"->"VESPERTINO";
            default->nombre;
        };
        List<Integer> ids=sql.queryForList("""
            SELECT id_turno FROM dbo.turno WHERE turno_activo=1 AND
                UPPER(LTRIM(RTRIM(nombre_turno))) IN (?,?)
            """,Integer.class,nombre,alterno);
        if(ids.size()!=1)throw new IllegalArgumentException("Fila "+f.numero+": turno inexistente, inactivo o ambiguo: "+error(f.turno));
        return ids.get(0);
    }
    /** El periodo se identifica por nombre y estado, nunca por un id supuesto del archivo. */
    // GUÍA: Auxiliar de resolver periodo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: periodo. Llama a: queryForList.
    // Entradas: Fila f.
    private Integer resolverPeriodo(Fila f){
        if(f.periodo.isBlank())return null;
        List<Integer> ids=sql.queryForList("""
            SELECT id_periodo FROM dbo.periodo WHERE periodo_activo=1 AND
                 UPPER(LTRIM(RTRIM(nombre_periodo)))=UPPER(?)
            """,Integer.class,f.periodo);
        if(ids.size()!=1)throw new IllegalArgumentException("Fila "+f.numero+": periodo inexistente o inactivo: "+error(f.periodo));
        return ids.get(0);
    }
    // GUÍA: Auxiliar de planes: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: carrera, genero_catalogo, estudiante, usuario, rol, sgcc_codigo_activacion. Llama a: queryForObject, queryForList.
    // Entradas: List<Fila> filas, boolean bloquear.
    private List<Plan> planes(List<Fila> filas,boolean bloquear){
        List<Plan> plans=new ArrayList<>();String lock=bloquear?" WITH (UPDLOCK,HOLDLOCK) ":" ";
        for(Fila f:filas){
            Integer idTurno=resolverTurno(f),idPeriodo=resolverPeriodo(f);
            if(!f.carrera.isBlank()){
                Integer existe=sql.queryForObject("SELECT COUNT(*) FROM dbo.carrera WHERE clave_carrera=? AND carrera_activa=1",Integer.class,f.carrera);
                if(existe==null||existe<1)throw new IllegalArgumentException("Fila "+f.numero+": carrera inexistente o inactiva: "+error(f.carrera));
            }
            if(!f.genero.isBlank()){
                Integer existe=sql.queryForObject("SELECT COUNT(*) FROM dbo.genero_catalogo WHERE codigo=? AND activo=1",Integer.class,f.genero);
                if(existe==null||existe<1)throw new IllegalArgumentException("Fila "+f.numero+": género fuera del catálogo: "+error(f.genero));
            }
            List<Map<String,Object>> porNuevo=sql.queryForList("SELECT * FROM dbo.estudiante"+lock+"WHERE numero_control=?",f.nc);
            List<Map<String,Object>> porAnterior=f.anterior.isBlank()?List.of():sql.queryForList("""
                SELECT * FROM dbo.estudiante WHERE numero_control=? OR numero_aspirante=?
                """,f.anterior,f.anterior);
            if(porAnterior.size()>1)throw new IllegalArgumentException("Fila "+f.numero+": matrícula anterior ambigua; revisión manual");
            Map<String,Object> e=porNuevo.isEmpty()?(porAnterior.isEmpty()?null:porAnterior.get(0)):porNuevo.get(0);
            if(!porNuevo.isEmpty()&&!porAnterior.isEmpty()&&!porAnterior.get(0).get("id_estudiante").equals(e.get("id_estudiante")))
                throw new IllegalArgumentException("Fila "+f.numero+": el NoControl y la matrícula anterior pertenecen a personas distintas");
            if(e!=null && Set.of("Baja","Requiere revisión","Cancelado").contains(String.valueOf(e.get("situacion_registro"))))
                throw new IllegalArgumentException("Fila "+f.numero+": expediente en baja o revisión; no se activa automáticamente");
            if(e!=null && !nombreIgual(e,f))
                throw new IllegalArgumentException("Fila "+f.numero+": identidad distinta de la registrada; revisar nombres y apellidos antes de vincular");
            Integer idEst=e==null?null:((Number)e.get("id_estudiante")).intValue();
            String anteriorReal=e==null?null:String.valueOf(e.get("numero_control"));
            Integer idUser=null;
            if(e!=null && e.get("id_usuario") instanceof Number n) idUser=n.intValue();
            List<Map<String,Object>> usuarios=sql.queryForList("""
               SELECT u.id_usuario,u.usuario_login,u.usuario_activo,r.nombre_rol
               FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
               WHERE u.usuario_login=? OR u.usuario_login=? OR u.usuario_login=? OR u.id_usuario=?
               """,f.nc,anteriorReal==null?f.nc:anteriorReal,f.anterior.isBlank()?f.nc:f.anterior,idUser==null?-1:idUser);
            if(usuarios.size()>1){
                Set<Integer> distintos=new HashSet<>();for(Map<String,Object> u:usuarios)distintos.add(((Number)u.get("id_usuario")).intValue());
                if(distintos.size()>1)throw new IllegalArgumentException("Fila "+f.numero+": existen cuentas distintas para la matrícula y el NoControl");
            }
            if(!usuarios.isEmpty()){
                Map<String,Object> u=usuarios.get(0);int id=((Number)u.get("id_usuario")).intValue();
                if(!"Estudiante".equals(u.get("nombre_rol")) || (idUser!=null && id!=idUser))
                    throw new IllegalArgumentException("Fila "+f.numero+": cuenta existente con rol o titular incompatible");
                idUser=id;
                Integer ocupado=sql.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WHERE id_usuario=? AND id_estudiante<>?",Integer.class,id,idEst==null?0:idEst);
                if(ocupado!=null&&ocupado>0)throw new IllegalArgumentException("Fila "+f.numero+": la cuenta ya pertenece a otro estudiante");
                if(e==null)throw new IllegalArgumentException("Fila "+f.numero+": ya existe un usuario sin expediente; revisar manualmente");
                String login=String.valueOf(u.get("usuario_login"));
                if(!login.equals(f.nc) && !login.equals(anteriorReal) && !login.equals(f.anterior))
                    throw new IllegalArgumentException("Fila "+f.numero+": la cuenta vinculada usa otro nombre de acceso; revisar manualmente");
                if(!boole(u.get("usuario_activo"))){
                    Integer conCodigo=sql.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_codigo_activacion WHERE id_usuario=? AND consumido=0",Integer.class,id);
                    if(conCodigo==null||conCodigo==0)throw new IllegalArgumentException("Fila "+f.numero+": cuenta inactiva preexistente; solo Administración puede reactivarla");
                }
            }
            if(e!=null && !f.email.isBlank() && e.get("correoEstudiante")!=null &&
               !f.email.equalsIgnoreCase(String.valueOf(e.get("correoEstudiante"))))
                throw new IllegalArgumentException("Fila "+f.numero+": correo diferente en expediente; corregirlo manualmente antes de importar");
            if(!f.email.isBlank()){
                Integer duplicado=sql.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WHERE LOWER(correoEstudiante)=LOWER(?) AND id_estudiante<>?",Integer.class,f.email,idEst==null?0:idEst);
                if(duplicado!=null&&duplicado>0)throw new IllegalArgumentException("Fila "+f.numero+": correo ya asignado a otra persona");
            }
            String accion=e==null?"ALTA_NUEVA":(!anteriorReal.equals(f.nc)?"CAMBIO_NUMERO_CONTROL":(idUser==null?"CREAR_CUENTA":"YA_EXISTE"));
            plans.add(new Plan(f,accion,idEst,idUser,anteriorReal,idTurno,idPeriodo));
        }
        return plans;
    }
    // GUÍA: Auxiliar de resumen planes: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: List<Plan> plans.
    private List<Map<String,Object>> resumenPlanes(List<Plan> plans){
        List<Map<String,Object>> r=new ArrayList<>();for(Plan p:plans){
            r.add(Map.of("fila",p.fila.numero,"noControl",p.fila.nc,"accion",p.accion));
        }return r;
    }
    // GUÍA: Auxiliar de previsualizar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> body, HttpSession sesion.
    public ResponseEntity<?> previsualizar(Map<String,Object> body,HttpSession sesion){
        actor(sesion);migracion();List<Plan> p=planes(leer(body),false);
        return ResponseEntity.ok(Map.of("cantidad",p.size(),"filas",resumenPlanes(p),"mensaje","Sin cambios guardados"));
    }
    // GUÍA: Auxiliar de importar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: rol, periodo, estudiante, usuario, sgcc_codigo_activacion.
    // Entradas: Map<String, Object> body, HttpSession sesion, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> importar(Map<String,Object> body,HttpSession sesion,HttpServletRequest req){
        int operador=actor(sesion);migracion();List<Plan> planes=planes(leer(body),true);
        Integer rol=sql.queryForObject("SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante' AND rol_activo=1",Integer.class);
        if(rol==null)throw new IllegalArgumentException("No existe rol Estudiante activo");
        List<Integer> periodos=sql.queryForList("SELECT id_periodo FROM dbo.periodo WHERE periodo_actual=1 AND periodo_activo=1",Integer.class);
        if(periodos.size()>1)throw new IllegalArgumentException("Hay más de un periodo actual; corrige el catálogo antes de importar");
        Integer periodoIngreso=periodos.isEmpty()?null:periodos.get(0);
        List<Map<String,Object>> registros=new ArrayList<>();int nuevos=0,renombrados=0,existentes=0;
        for(Plan p:planes){Fila f=p.fila;Integer est=p.idEst,uid=p.idUser;
            if(est==null){
                Integer ingreso=p.idPeriodoIngreso!=null?p.idPeriodoIngreso:periodoIngreso;
                est=sql.queryForObject("""
                  SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                  INSERT INTO dbo.estudiante(numero_control,numero_aspirante,nombreLegalEstudiante,
                     primerApellidoLegalEstudiante,segundoApellidoLegalEstudiante,
                     correoEstudiante,id_carrera,id_genero,id_turno,id_periodo_ingreso,
                     semestre_actual,telefonoEstudiante,situacion_registro)
                  OUTPUT INSERTED.id_estudiante INTO @nuevos VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?);
                  SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                  """,Integer.class,f.nc,opc(f.anterior),f.nombre,opc(f.paterno),opc(f.materno),
                  opc(f.email),opc(f.carrera),opc(f.genero),p.idTurno,ingreso,
                  f.semestre,opc(f.telefono),f.situacion);
                nuevos++;
            }else{
                if(!p.anteriorReal.equals(f.nc)){
                    sql.update("UPDATE dbo.estudiante SET numero_control=?,numero_aspirante=COALESCE(numero_aspirante,?) WHERE id_estudiante=?",
                        f.nc,p.anteriorReal,est);renombrados++;
                }else existentes++;
                // El alta masiva nunca reemplaza datos históricos de identidad o correo en expedientes existentes.
            }
            if(uid==null){
                uid=sql.queryForObject("""
                  SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                  INSERT INTO dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,
                     usuario_activo,fecha_creacion) OUTPUT INSERTED.id_usuario INTO @nuevos
                  VALUES(?,?,?,1,0,SYSDATETIME());
                  SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                  """,Integer.class,rol,f.nc,claveInicial());
            }else{
                sql.update("UPDATE dbo.usuario SET usuario_login=? WHERE id_usuario=? AND usuario_login<>?",f.nc,uid,f.nc);
            }
            sql.update("UPDATE dbo.estudiante SET id_usuario=? WHERE id_estudiante=?",uid,est);
            Map<String,Object> resultado=new LinkedHashMap<>();
            resultado.put("fila",f.numero);resultado.put("noControl",f.nc);resultado.put("accion",p.accion);
            // Códigos nuevos y reemitidos: entrega única a personal habilitado.
            Integer activo=sql.queryForObject("SELECT CAST(usuario_activo AS int) FROM dbo.usuario WHERE id_usuario=?",Integer.class,uid);
            if(activo!=null&&activo==0){
                String secreto=codigo();byte[] hash=hash(secreto);
                int n=sql.update("""
                    UPDATE dbo.sgcc_codigo_activacion SET hash_codigo=?,intentos=0,consumido=0,
                        emitido_en=SYSUTCDATETIME(),vence_en=DATEADD(DAY,180,SYSUTCDATETIME()),id_usuario_emisor=?
                    WHERE id_usuario=?
                    """,hash,operador,uid);
                if(n==0)sql.update("""
                    INSERT INTO dbo.sgcc_codigo_activacion(id_usuario,hash_codigo,intentos,consumido,emitido_en,vence_en,id_usuario_emisor)
                    VALUES(?,?,0,0,SYSUTCDATETIME(),DATEADD(DAY,180,SYSUTCDATETIME()),?)
                    """,uid,hash,operador);
                resultado.put("codigoActivacion",secreto);
                resultado.put("estadoCuenta","PENDIENTE_ACTIVACION");
            }else resultado.put("estadoCuenta","CUENTA_EXISTENTE_SIN_CAMBIOS_DE_CLAVE");
            registros.add(resultado);
        }
        auditar(operador,"IMPORTACION_ESTUDIANTES","Lote "+planes.size()+"; nuevos "+nuevos+"; matrículas actualizadas "+renombrados,req);
        return ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of(
          "mensaje","Importación completa. Descarga y protege los códigos ahora; no se vuelven a mostrar.",
          "nuevos",nuevos,"renombrados",renombrados,"existentes",existentes,"filas",registros));
    }
    // GUÍA: Auxiliar de activar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: usuario, rol, estudiante, sgcc_codigo_activacion, sgcc_padron_aspirante, periodo.
    // Entradas: Map<String, Object> body, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> activar(Map<String,Object> body,HttpServletRequest req){
        migracion();if(!abierta(ventanaBloqueada()))return ResponseEntity.status(403).body(Map.of("mensaje","La activación está cerrada. Consulta al Departamento."));
        if(body==null)throw new IllegalArgumentException("Datos de activación incompletos");
        String nc=campo(body,"noControl"),codigo=campo(body,"codigo");
        String clave=body.get("contrasena") instanceof String c?c:""; // V20.30: no recortar contraseña.
        if(!NC.matcher(nc).matches()||codigo.length()!=32||!codigo.matches("[A-Za-z0-9_-]{32}"))
            return ResponseEntity.status(400).body(Map.of("mensaje","Revisa número de control y código de activación"));
        if(clave.length()<10||!sgcc.comun.validacion.ClaveBcrypt.longitudAdmitida(clave)||!clave.matches("(?s).*[A-Z].*")||!clave.matches("(?s).*[a-z].*")||!clave.matches("(?s).*\\d.*")||clave.equals(nc))
            return ResponseEntity.badRequest().body(Map.of("mensaje","La contraseña requiere 10 caracteres como mínimo y máximo 72 bytes UTF-8, mayúsculas, minúsculas y números, y no puede ser tu NoControl"));
        List<Map<String,Object>> cuentas=sql.queryForList("""
            SELECT u.id_usuario,c.hash_codigo,c.intentos,c.consumido,
               CASE WHEN c.vence_en>SYSUTCDATETIME() THEN 1 ELSE 0 END AS vigente
            FROM dbo.usuario u WITH (UPDLOCK,HOLDLOCK)
            JOIN dbo.rol r ON r.id_rol=u.id_rol AND r.nombre_rol=N'Estudiante'
            JOIN dbo.estudiante e ON e.id_usuario=u.id_usuario AND e.numero_control=u.usuario_login
               AND e.situacion_registro NOT IN(N'Baja',N'Requiere revisión',N'Cancelado')
            JOIN dbo.sgcc_codigo_activacion c WITH (UPDLOCK,HOLDLOCK) ON c.id_usuario=u.id_usuario
            WHERE u.usuario_login=? AND u.usuario_activo=0
            AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_padron_aspirante a JOIN dbo.periodo p ON p.id_periodo=a.id_periodo_ingreso WHERE a.id_estudiante=e.id_estudiante AND a.semestre_actual=1 AND p.periodo_actual=1)
            """,nc);
        if(cuentas.isEmpty())return ResponseEntity.status(401).body(Map.of("mensaje","No se pudo activar la cuenta. Verifica tus datos con el Departamento."));
        Map<String,Object> dato=cuentas.get(0);int id=((Number)dato.get("id_usuario")).intValue();
        boolean valido=!boole(dato.get("consumido"))&&((Number)dato.get("intentos")).intValue()<5
            &&((Number)dato.get("vigente")).intValue()==1
            && MessageDigest.isEqual((byte[])dato.get("hash_codigo"),hash(codigo));
        if(!valido){
            sql.update("UPDATE dbo.sgcc_codigo_activacion SET intentos=CASE WHEN intentos<5 THEN intentos+1 ELSE intentos END WHERE id_usuario=?",id);
            return ResponseEntity.status(401).body(Map.of("mensaje","Código inválido o vencido. Contacta al Departamento si agotaste los intentos."));
        }
        int actualizado=sql.update("""
           UPDATE dbo.usuario SET contrasena_hash=?,usuario_activo=1,requiere_cambio_contrasena=0
           WHERE id_usuario=? AND usuario_activo=0
           """,bcrypt.encode(clave),id);
        if(actualizado!=1)throw new IllegalStateException("La cuenta cambió de estado; intenta de nuevo");
        sql.update("UPDATE dbo.sgcc_codigo_activacion SET consumido=1 WHERE id_usuario=?",id);
        auditar(id,"ACTIVACION_ESTUDIANTE","Activación completada mediante código de un solo uso",req);
        return ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje","Cuenta activada. Ahora inicia sesión con tu número de control y nueva contraseña."));
    }
}
