// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/AltaMasivaService.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.nio.charset.StandardCharsets;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.MessageDigest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.NoSuchAlgorithmException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.SecureRandom;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.sql.Date;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.ZoneId;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.ArrayList;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Base64;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.HashSet;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Locale;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.regex.Pattern;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.jdbc.core.JdbcTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;

// [BÁSICO] Clase AltaMasivaService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class AltaMasivaService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate sql;
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SecureRandom random=new SecureRandom();
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final ZoneId ZONA=ZoneId.of("America/Cancun");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern NC=Pattern.compile("[0-9]{8}");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern ANTERIOR=Pattern.compile("[A-Za-z0-9._-]{4,30}");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern EMAIL=Pattern.compile("^[^\\s@]{1,64}@[^\\s@]{1,110}\\.[A-Za-z]{2,20}$");
    // [BÁSICO] Prepara un valor llamado LIMITE; se reutiliza en las instrucciones siguientes.
    private static final int LIMITE=200;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public AltaMasivaService(JdbcTemplate sql){this.sql=sql;}
    // [BÁSICO] Función/método campo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado campo; se reutiliza en las instrucciones siguientes.
    private static String campo(Map<String,Object> m,String k){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado x; se reutiliza en las instrucciones siguientes.
        Object x=m.get(k);return x==null?"":String.valueOf(x).trim();
    }
    // [BÁSICO] Función/método opc: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado opc; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o segur…
    private static String opc(String s){return s.isBlank()?null:s;}
    // [BÁSICO] Función/método error: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado error; se reutiliza en las instrucciones siguientes.
    private static String error(String m){return m.length()>200?m.substring(0,200):m;}
    // [BÁSICO] Función/método hash: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado hash; se reutiliza en las instrucciones siguientes.
    private static byte[] hash(String value){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        try{return MessageDigest.getInstance("SHA-256").digest(value.getBytes(StandardCharsets.UTF_8));}
        catch(NoSuchAlgorithmException ex){throw new IllegalStateException("SHA-256 no disponible",ex);}
    }
    // [BÁSICO] Función/método codigo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado codigo; se reutiliza en las instrucciones siguientes.
    private String codigo(){byte[] b=new byte[24];random.nextBytes(b);return Base64.getUrlEncoder().withoutPadding().encodeToString(b);}
    // [BÁSICO] Función/método claveInicial: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado claveInicial; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión…
    private String claveInicial(){byte[] b=new byte[32];random.nextBytes(b);return bcrypt.encode(Base64.getUrlEncoder().withoutPadding().encodeToString(b));}
    // [BÁSICO] Función/método boole: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado boole; se reutiliza en las instrucciones siguientes.
    private static boolean boole(Object v){return Boolean.TRUE.equals(v) || "1".equals(String.valueOf(v)) || "true".equalsIgnoreCase(String.valueOf(v));}
    // [BÁSICO] Función/método permitidoNombre: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado permitidoNombre; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, …
    private static boolean permitidoNombre(String v,int max){return !v.isBlank()&&v.length()<=max && v.matches("[\\p{L}\\p{M} .\'’-]+");}
    // [BÁSICO] Función/método nombreComparable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado nombreComparable; se reutiliza en las instrucciones siguientes.
    private static String nombreComparable(String s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return java.text.Normalizer.normalize(s==null?"":s,java.text.Normalizer.Form.NFD)
                .replaceAll("\\p{M}","").replaceAll("\\s+"," ").trim().toUpperCase(Locale.ROOT);
    }
    // [BÁSICO] Función/método nombreIgual: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado nombreIgual; se reutiliza en las instrucciones siguientes.
    private static boolean nombreIgual(Map<String,Object> e,Fila f){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return nombreComparable(String.valueOf(e.get("nombreLegalEstudiante"))).equals(nombreComparable(f.nombre))
                && nombreComparable((String)e.get("primerApellidoLegalEstudiante")).equals(nombreComparable(f.paterno))
                && nombreComparable((String)e.get("segundoApellidoLegalEstudiante")).equals(nombreComparable(f.materno));
    }
    // [BÁSICO] Función/método actor: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado actor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private int actor(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(s==null||!(s.getAttribute("userId") instanceof Number n))throw new SecurityException("Sin sesión");
        // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        String r=String.valueOf(s.getAttribute("role"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor llamado esperado; se reutiliza en las instrucciones siguientes.
        String esperado=switch(r){case "administrador"->"Administrador";case "departamento"->"Jefe de Departamento";default->"";};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(esperado.isBlank())throw new SecurityException("Rol no autorizado");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado activo; se reutiliza en las instrucciones siguientes.
        Integer activo=sql.queryForObject("""
             SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
             WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=?
             """,Integer.class,n.intValue(),esperado);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(activo==null||activo!=1)throw new SecurityException("Cuenta no autorizada");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n.intValue();
    }
    // [BÁSICO] Función/método migracion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private void migracion(){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado listo; se reutiliza en las instrucciones siguientes.
        Integer listo=sql.queryForObject("""
           SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NOT NULL
               AND OBJECT_ID(N'dbo.sgcc_codigo_activacion',N'U') IS NOT NULL THEN 1 ELSE 0 END
           """,Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(listo==null||listo!=1)throw new IllegalArgumentException("Primero ejecuta el SQL 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql en SGCC_DB");
    }
    // [BÁSICO] Función/método ventana: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado ventana; se reutiliza en las instrucciones siguientes.
    private Map<String,Object> ventana(){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> r=sql.queryForList("""
           SELECT habilitado,fecha_inicio,fecha_fin,id_usuario_modifico,actualizado_en
           FROM dbo.sgcc_ventana_activacion WHERE id_ventana=1
           """);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return r.isEmpty()?Map.of():r.get(0);
    }
    // [BÁSICO] Función/método ventanaBloqueada: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado ventanaBloqueada; se reutiliza en las instrucciones siguientes.
    private Map<String,Object> ventanaBloqueada(){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> r=sql.queryForList("""
             SELECT habilitado,fecha_inicio,fecha_fin FROM dbo.sgcc_ventana_activacion WITH (UPDLOCK,HOLDLOCK)
             WHERE id_ventana=1
             """);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return r.isEmpty()?Map.of():r.get(0);
    }
    // [BÁSICO] Función/método fechaJson: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private static Object fechaJson(Object fecha){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(fecha instanceof java.sql.Date d)return d.toLocalDate().toString();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(fecha instanceof java.time.LocalDate d)return d.toString();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return fecha==null?null:String.valueOf(fecha).substring(0,Math.min(10,String.valueOf(fecha).length()));
    }
    // [BÁSICO] Función/método abierta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado abierta; se reutiliza en las instrucciones siguientes.
    private boolean abierta(Map<String,Object> v){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(v.isEmpty()||!boole(v.get("habilitado")))return false;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate hoy=LocalDate.now(ZONA);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate ini=((Date)v.get("fecha_inicio")).toLocalDate();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate fin=((Date)v.get("fecha_fin")).toLocalDate();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return !hoy.isBefore(ini) && !hoy.isAfter(fin);
    }
    // [BÁSICO] Función/método estadoPublico: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado estadoPublico; se reutiliza en las instrucciones siguientes.
    public Map<String,Object> estadoPublico(){
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        migracion();Map<String,Object> v=ventana();
        // [BÁSICO] Prepara un valor llamado resp; se reutiliza en las instrucciones siguientes.
        Map<String,Object> resp=new LinkedHashMap<>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("abierta",abierta(v));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("inicio",fechaJson(v.get("fecha_inicio")));resp.put("fin",fechaJson(v.get("fecha_fin")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("mensaje",abierta(v)?"Activación habilitada por el departamento":"Activación fuera de periodo");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return resp;
    }
    // [BÁSICO] Función/método estadoGestion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> estadoGestion(HttpSession sesion){
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        actor(sesion);migracion(); Map<String,Object> v=new LinkedHashMap<>(ventana());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        v.put("abierta",abierta(v));v.put("habilitado",boole(v.get("habilitado")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        v.put("fecha_inicio",fechaJson(v.get("fecha_inicio")));v.put("fecha_fin",fechaJson(v.get("fecha_fin")));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(v);
    }
    // [BÁSICO] Función/método configurarVentana: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> configurarVentana(Map<String,Object> body,HttpSession sesion,HttpServletRequest req){
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        int id=actor(sesion);migracion();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(body==null)throw new IllegalArgumentException("Faltan fechas del periodo");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate inicio,fin;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{inicio=LocalDate.parse(campo(body,"inicio"));fin=LocalDate.parse(campo(body,"fin"));}
        catch(Exception ex){throw new IllegalArgumentException("Elige fecha inicial y final en formato AAAA-MM-DD");}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(fin.isBefore(inicio)||fin.isAfter(inicio.plusDays(120)))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La ventana debe durar entre 1 y 121 días, con fin posterior al inicio");
        // [BÁSICO] Prepara un valor llamado habilitar; se reutiliza en las instrucciones siguientes.
        boolean habilitar=boole(body.get("habilitado"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(habilitar && inicio.isBefore(LocalDate.now(ZONA).minusDays(120)))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El inicio de la ventana abierta es demasiado antiguo");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            UPDATE dbo.sgcc_ventana_activacion WITH (UPDLOCK) SET habilitado=?,fecha_inicio=?,fecha_fin=?,
                cierre_confirmado_en=CASE WHEN ?=1 THEN NULL WHEN habilitado=1 THEN SYSDATETIME() ELSE cierre_confirmado_en END,
                id_usuario_modifico=?,actualizado_en=SYSDATETIME() WHERE id_ventana=1
            """,habilitar,Date.valueOf(inicio),Date.valueOf(fin),habilitar,id);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        auditar(id,"VENTANA_ACTIVACION", "Habilitada="+habilitar+"; del "+inicio+" al "+fin,req);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje",habilitar?"Ventana configurada y habilitada":"Ventana cerrada", "abierta",habilitar&&!LocalDate.now(ZONA).isBefore(inicio)&&!LocalDate.now(ZONA).isAfter(fin)));
    }
    // [BÁSICO] Función/método auditar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado auditar; se reutiliza en las instrucciones siguientes.
    private void auditar(Integer actor,String accion,String detalle,HttpServletRequest req){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
           INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,detalle,ip_origen,fecha)
           VALUES(?,?,N'estudiante',?,?,SYSDATETIME())
           """,actor,accion,detalle,req==null?null:req.getRemoteAddr());
    }
    // [BÁSICO] Prepara un valor llamado Fila; se reutiliza en las instrucciones siguientes.
    private record Fila(int numero,String nc,String anterior,String nombre,String paterno,String materno,
                        // [BÁSICO] Prepara un valor llamado email; se reutiliza en las instrucciones siguientes.
                        String email,String carrera,String genero,Integer semestre,
                        // [BÁSICO] Prepara un valor llamado turno; se reutiliza en las instrucciones siguientes.
                        String turno,String periodo,String telefono,String situacion){}
    // [BÁSICO] Prepara un valor llamado Plan; se reutiliza en las instrucciones siguientes.
    private record Plan(Fila fila,String accion,Integer idEst,Integer idUser,String anteriorReal,
                        // [BÁSICO] Prepara un valor llamado idTurno; se reutiliza en las instrucciones siguientes.
                        Integer idTurno,Integer idPeriodoIngreso){}
    // [BÁSICO] Función/método leer: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado leer; se reutiliza en las instrucciones siguientes.
    private List<Fila> leer(Map<String,Object> body){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(body==null || !(body.get("filas") instanceof List<?> l)||l.isEmpty()||l.size()>LIMITE)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Envía entre 1 y "+LIMITE+" estudiantes por lote");
        // [BÁSICO] Prepara un valor llamado datos; se reutiliza en las instrucciones siguientes.
        List<Fila> datos=new ArrayList<>();Set<String> ncUsados=new HashSet<>(), viejos=new HashSet<>();
        // [BÁSICO] Prepara un valor llamado linea; se reutiliza en las instrucciones siguientes.
        int linea=1;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Object x:l){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(!(x instanceof Map<?,?> m))throw new IllegalArgumentException("Fila "+linea+": formato inválido");
            // [BÁSICO] Prepara un valor llamado o; se reutiliza en las instrucciones siguientes.
            @SuppressWarnings("unchecked") Map<String,Object> o=(Map<String,Object>)m;
            // [BÁSICO] Prepara un valor llamado nc; se reutiliza en las instrucciones siguientes.
            String nc=campo(o,"noControl"),anterior=campo(o,"matriculaAnterior"),nom=campo(o,"nombres");
            // [BÁSICO] Prepara un valor llamado pat; se reutiliza en las instrucciones siguientes.
            String pat=campo(o,"apellidoPaterno"),mat=campo(o,"apellidoMaterno"),email=campo(o,"correo"),carrera=campo(o,"carrera"),genero=campo(o,"genero"),sem=campo(o,"semestre");
            // [BÁSICO] Prepara un valor llamado turno; se reutiliza en las instrucciones siguientes.
            String turno=campo(o,"turno"),periodo=campo(o,"periodoIngreso"),telefono=campo(o,"telefono"),situacion=campo(o,"situacion");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(!NC.matcher(nc).matches())throw new IllegalArgumentException("Fila "+linea+": NoControl requiere 8 dígitos");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(!ncUsados.add(nc))throw new IllegalArgumentException("NoControl repetido en el archivo: "+nc);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!anterior.isBlank() && !anterior.equals(nc) && !ANTERIOR.matcher(anterior).matches())
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Fila "+linea+": matrícula anterior inválida");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(anterior.equals(nc))anterior="";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!anterior.isBlank() && !viejos.add(anterior))throw new IllegalArgumentException("Matrícula anterior duplicada en archivo");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!permitidoNombre(nom,100)||(!pat.isBlank()&&!permitidoNombre(pat,80))||(!mat.isBlank()&&!permitidoNombre(mat,80)))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Fila "+linea+": nombre o apellidos inválidos");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!email.isBlank()&&(!EMAIL.matcher(email).matches()||email.length()>180))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Fila "+linea+": correo inválido");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(carrera.length()>30 || genero.length()>30)throw new IllegalArgumentException("Fila "+linea+": clave de catálogo demasiado larga");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(turno.length()>40 || periodo.length()>80)throw new IllegalArgumentException("Fila "+linea+": turno o periodo demasiado largo");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!telefono.isBlank() && (telefono.length()>30 || !telefono.matches("[+0-9 ()-]{7,30}")))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Fila "+linea+": teléfono inválido (solo números, espacios, +, guiones y paréntesis)");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(situacion.isBlank())situacion="Activo";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!Set.of("Activo","Registrado").contains(situacion))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Fila "+linea+": para crear cuentas solo se permite situación Activo o Registrado");
            // [BÁSICO] Prepara un valor llamado semestreValor; se reutiliza en las instrucciones siguientes.
            Integer semestreValor=null;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!sem.isBlank()){try{semestreValor=Integer.valueOf(sem);}catch(NumberFormatException ex){throw new IllegalArgumentException("Fila "+linea+": semestre inválido");}
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(semestreValor<1||semestreValor>12)throw new IllegalArgumentException("Fila "+linea+": semestre entre 1 y 12");}
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            datos.add(new Fila(linea++,nc,anterior,nom,pat,mat,email,carrera,genero,semestreValor,turno,periodo,telefono,situacion));
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return datos;
    }
    // [BÁSICO] Función/método resolverTurno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado resolverTurno; se reutiliza en las instrucciones siguientes.
    private Integer resolverTurno(Fila f){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(f.turno.isBlank())return null;
        // [BÁSICO] Prepara un valor llamado nombre; se reutiliza en las instrucciones siguientes.
        String nombre=f.turno.trim().toUpperCase(Locale.ROOT);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor llamado alterno; se reutiliza en las instrucciones siguientes.
        String alterno=switch(nombre){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "MATUTINO"->"M";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "M"->"MATUTINO";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "VESPERTINO"->"V";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "V"->"VESPERTINO";
            // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
            default->nombre;
        };
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ids; se reutiliza en las instrucciones siguientes.
        List<Integer> ids=sql.queryForList("""
            SELECT id_turno FROM dbo.turno WHERE turno_activo=1 AND
                UPPER(LTRIM(RTRIM(nombre_turno))) IN (?,?)
            """,Integer.class,nombre,alterno);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(ids.size()!=1)throw new IllegalArgumentException("Fila "+f.numero+": turno inexistente, inactivo o ambiguo: "+error(f.turno));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ids.get(0);
    }
    // [BÁSICO] Función/método resolverPeriodo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado resolverPeriodo; se reutiliza en las instrucciones siguientes.
    private Integer resolverPeriodo(Fila f){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(f.periodo.isBlank())return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ids; se reutiliza en las instrucciones siguientes.
        List<Integer> ids=sql.queryForList("""
            SELECT id_periodo FROM dbo.periodo WHERE periodo_activo=1 AND
                 UPPER(LTRIM(RTRIM(nombre_periodo)))=UPPER(?)
            """,Integer.class,f.periodo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(ids.size()!=1)throw new IllegalArgumentException("Fila "+f.numero+": periodo inexistente o inactivo: "+error(f.periodo));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ids.get(0);
    }
    // [BÁSICO] Función/método planes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado planes; se reutiliza en las instrucciones siguientes.
    private List<Plan> planes(List<Fila> filas,boolean bloquear){
        // [BÁSICO] Prepara un valor llamado plans; se reutiliza en las instrucciones siguientes.
        List<Plan> plans=new ArrayList<>();String lock=bloquear?" WITH (UPDLOCK,HOLDLOCK) ":" ";
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Fila f:filas){
            // [BÁSICO] Prepara un valor llamado idTurno; se reutiliza en las instrucciones siguientes.
            Integer idTurno=resolverTurno(f),idPeriodo=resolverPeriodo(f);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!f.carrera.isBlank()){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
                Integer existe=sql.queryForObject("SELECT COUNT(*) FROM dbo.carrera WHERE clave_carrera=? AND carrera_activa=1",Integer.class,f.carrera);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(existe==null||existe<1)throw new IllegalArgumentException("Fila "+f.numero+": carrera inexistente o inactiva: "+error(f.carrera));
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!f.genero.isBlank()){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
                Integer existe=sql.queryForObject("SELECT COUNT(*) FROM dbo.genero_catalogo WHERE codigo=? AND activo=1",Integer.class,f.genero);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(existe==null||existe<1)throw new IllegalArgumentException("Fila "+f.numero+": género fuera del catálogo: "+error(f.genero));
            }
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado porNuevo; se reu…
            List<Map<String,Object>> porNuevo=sql.queryForList("SELECT * FROM dbo.estudiante"+lock+"WHERE numero_control=?",f.nc);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado porAnterior; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            List<Map<String,Object>> porAnterior=f.anterior.isBlank()?List.of():sql.queryForList("""
                SELECT * FROM dbo.estudiante WHERE numero_control=? OR numero_aspirante=?
                """,f.anterior,f.anterior);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(porAnterior.size()>1)throw new IllegalArgumentException("Fila "+f.numero+": matrícula anterior ambigua; revisión manual");
            // [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
            Map<String,Object> e=porNuevo.isEmpty()?(porAnterior.isEmpty()?null:porAnterior.get(0)):porNuevo.get(0);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!porNuevo.isEmpty()&&!porAnterior.isEmpty()&&!porAnterior.get(0).get("id_estudiante").equals(e.get("id_estudiante")))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Fila "+f.numero+": el NoControl y la matrícula anterior pertenecen a personas distintas");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(e!=null && Set.of("Baja","Requiere revisión","Cancelado").contains(String.valueOf(e.get("situacion_registro"))))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Fila "+f.numero+": expediente en baja o revisión; no se activa automáticamente");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(e!=null && !nombreIgual(e,f))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Fila "+f.numero+": identidad distinta de la registrada; revisar nombres y apellidos antes de vincular");
            // [BÁSICO] Prepara un valor llamado idEst; se reutiliza en las instrucciones siguientes.
            Integer idEst=e==null?null:((Number)e.get("id_estudiante")).intValue();
            // [BÁSICO] Prepara un valor llamado anteriorReal; se reutiliza en las instrucciones siguientes.
            String anteriorReal=e==null?null:String.valueOf(e.get("numero_control"));
            // [BÁSICO] Prepara un valor llamado idUser; se reutiliza en las instrucciones siguientes.
            Integer idUser=null;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(e!=null && e.get("id_usuario") instanceof Number n) idUser=n.intValue();
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado usuarios; se reutiliza en las instrucciones siguientes.
            List<Map<String,Object>> usuarios=sql.queryForList("""
               SELECT u.id_usuario,u.usuario_login,u.usuario_activo,r.nombre_rol
               FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
               WHERE u.usuario_login=? OR u.usuario_login=? OR u.usuario_login=? OR u.id_usuario=?
               """,f.nc,anteriorReal==null?f.nc:anteriorReal,f.anterior.isBlank()?f.nc:f.anterior,idUser==null?-1:idUser);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(usuarios.size()>1){
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado distintos; se reutiliza en las instrucciones siguientes.
                Set<Integer> distintos=new HashSet<>();for(Map<String,Object> u:usuarios)distintos.add(((Number)u.get("id_usuario")).intValue());
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(distintos.size()>1)throw new IllegalArgumentException("Fila "+f.numero+": existen cuentas distintas para la matrícula y el NoControl");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!usuarios.isEmpty()){
                // [BÁSICO] Prepara un valor llamado u; se reutiliza en las instrucciones siguientes.
                Map<String,Object> u=usuarios.get(0);int id=((Number)u.get("id_usuario")).intValue();
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(!"Estudiante".equals(u.get("nombre_rol")) || (idUser!=null && id!=idUser))
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException("Fila "+f.numero+": cuenta existente con rol o titular incompatible");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                idUser=id;
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado ocupado; se reut…
                Integer ocupado=sql.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WHERE id_usuario=? AND id_estudiante<>?",Integer.class,id,idEst==null?0:idEst);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(ocupado!=null&&ocupado>0)throw new IllegalArgumentException("Fila "+f.numero+": la cuenta ya pertenece a otro estudiante");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(e==null)throw new IllegalArgumentException("Fila "+f.numero+": ya existe un usuario sin expediente; revisar manualmente");
                // [BÁSICO] Prepara un valor llamado login; se reutiliza en las instrucciones siguientes.
                String login=String.valueOf(u.get("usuario_login"));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(!login.equals(f.nc) && !login.equals(anteriorReal) && !login.equals(f.anterior))
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException("Fila "+f.numero+": la cuenta vinculada usa otro nombre de acceso; revisar manualmente");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(!boole(u.get("usuario_activo"))){
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado conCodigo; se re…
                    Integer conCodigo=sql.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_codigo_activacion WHERE id_usuario=? AND consumido=0",Integer.class,id);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if(conCodigo==null||conCodigo==0)throw new IllegalArgumentException("Fila "+f.numero+": cuenta inactiva preexistente; solo Administración puede reactivarla");
                }
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(e!=null && !f.email.isBlank() && e.get("correoEstudiante")!=null &&
               !f.email.equalsIgnoreCase(String.valueOf(e.get("correoEstudiante"))))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Fila "+f.numero+": correo diferente en expediente; corregirlo manualmente antes de importar");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!f.email.isBlank()){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado duplicado; se re…
                Integer duplicado=sql.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WHERE LOWER(correoEstudiante)=LOWER(?) AND id_estudiante<>?",Integer.class,f.email,idEst==null?0:idEst);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(duplicado!=null&&duplicado>0)throw new IllegalArgumentException("Fila "+f.numero+": correo ya asignado a otra persona");
            }
            // [BÁSICO] Prepara un valor llamado accion; se reutiliza en las instrucciones siguientes.
            String accion=e==null?"ALTA_NUEVA":(!anteriorReal.equals(f.nc)?"CAMBIO_NUMERO_CONTROL":(idUser==null?"CREAR_CUENTA":"YA_EXISTE"));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            plans.add(new Plan(f,accion,idEst,idUser,anteriorReal,idTurno,idPeriodo));
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return plans;
    }
    // [BÁSICO] Función/método resumenPlanes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado resumenPlanes; se reutiliza en las instrucciones siguientes.
    private List<Map<String,Object>> resumenPlanes(List<Plan> plans){
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> r=new ArrayList<>();for(Plan p:plans){
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            r.add(Map.of("fila",p.fila.numero,"noControl",p.fila.nc,"accion",p.accion));
        }return r;
    }
    // [BÁSICO] Función/método previsualizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado previsualizar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesi…
    public ResponseEntity<?> previsualizar(Map<String,Object> body,HttpSession sesion){
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        actor(sesion);migracion();List<Plan> p=planes(leer(body),false);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("cantidad",p.size(),"filas",resumenPlanes(p),"mensaje","Sin cambios guardados"));
    }
    // [BÁSICO] Función/método importar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> importar(Map<String,Object> body,HttpSession sesion,HttpServletRequest req){
        // [BÁSICO] Prepara un valor llamado operador; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        int operador=actor(sesion);migracion();List<Plan> planes=planes(leer(body),true);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado rol; se reutiliz…
        Integer rol=sql.queryForObject("SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante' AND rol_activo=1",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(rol==null)throw new IllegalArgumentException("No existe rol Estudiante activo");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado periodos; se reu…
        List<Integer> periodos=sql.queryForList("SELECT id_periodo FROM dbo.periodo WHERE periodo_actual=1 AND periodo_activo=1",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(periodos.size()>1)throw new IllegalArgumentException("Hay más de un periodo actual; corrige el catálogo antes de importar");
        // [BÁSICO] Prepara un valor llamado periodoIngreso; se reutiliza en las instrucciones siguientes.
        Integer periodoIngreso=periodos.isEmpty()?null:periodos.get(0);
        // [BÁSICO] Prepara un valor llamado registros; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> registros=new ArrayList<>();int nuevos=0,renombrados=0,existentes=0;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(Plan p:planes){Fila f=p.fila;Integer est=p.idEst,uid=p.idUser;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(est==null){
                // [BÁSICO] Prepara un valor llamado ingreso; se reutiliza en las instrucciones siguientes.
                Integer ingreso=p.idPeriodoIngreso!=null?p.idPeriodoIngreso:periodoIngreso;
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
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
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                nuevos++;
            }else{
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(!p.anteriorReal.equals(f.nc)){
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                    sql.update("UPDATE dbo.estudiante SET numero_control=?,numero_aspirante=COALESCE(numero_aspirante,?) WHERE id_estudiante=?",
                        f.nc,p.anteriorReal,est);renombrados++;
                }else existentes++;
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(uid==null){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
                uid=sql.queryForObject("""
                  SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                  INSERT INTO dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,
                     usuario_activo,fecha_creacion) OUTPUT INSERTED.id_usuario INTO @nuevos
                  VALUES(?,?,?,1,0,SYSDATETIME());
                  SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                  """,Integer.class,rol,f.nc,claveInicial());
            }else{
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                sql.update("UPDATE dbo.usuario SET usuario_login=? WHERE id_usuario=? AND usuario_login<>?",f.nc,uid,f.nc);
            }
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            sql.update("UPDATE dbo.estudiante SET id_usuario=? WHERE id_estudiante=?",uid,est);
            // [BÁSICO] Prepara un valor llamado resultado; se reutiliza en las instrucciones siguientes.
            Map<String,Object> resultado=new LinkedHashMap<>();
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            resultado.put("fila",f.numero);resultado.put("noControl",f.nc);resultado.put("accion",p.accion);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado activo; se reuti…
            Integer activo=sql.queryForObject("SELECT CAST(usuario_activo AS int) FROM dbo.usuario WHERE id_usuario=?",Integer.class,uid);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(activo!=null&&activo==0){
                // [BÁSICO] Prepara un valor llamado secreto; se reutiliza en las instrucciones siguientes.
                String secreto=codigo();byte[] hash=hash(secreto);
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
                int n=sql.update("""
                    UPDATE dbo.sgcc_codigo_activacion SET hash_codigo=?,intentos=0,consumido=0,
                        emitido_en=SYSUTCDATETIME(),vence_en=DATEADD(DAY,180,SYSUTCDATETIME()),id_usuario_emisor=?
                    WHERE id_usuario=?
                    """,hash,operador,uid);
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(n==0)sql.update("""
                    INSERT INTO dbo.sgcc_codigo_activacion(id_usuario,hash_codigo,intentos,consumido,emitido_en,vence_en,id_usuario_emisor)
                    VALUES(?,?,0,0,SYSUTCDATETIME(),DATEADD(DAY,180,SYSUTCDATETIME()),?)
                    """,uid,hash,operador);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                resultado.put("codigoActivacion",secreto);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                resultado.put("estadoCuenta","PENDIENTE_ACTIVACION");
            }else resultado.put("estadoCuenta","CUENTA_EXISTENTE_SIN_CAMBIOS_DE_CLAVE");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            registros.add(resultado);
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        auditar(operador,"IMPORTACION_ESTUDIANTES","Lote "+planes.size()+"; nuevos "+nuevos+"; matrículas actualizadas "+renombrados,req);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of(
          "mensaje","Importación completa. Descarga y protege los códigos ahora; no se vuelven a mostrar.",
          "nuevos",nuevos,"renombrados",renombrados,"existentes",existentes,"filas",registros));
    }
    // [BÁSICO] Función/método activar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> activar(Map<String,Object> body,HttpServletRequest req){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        migracion();if(!abierta(ventanaBloqueada()))return ResponseEntity.status(403).body(Map.of("mensaje","La activación está cerrada. Consulta al Departamento."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(body==null)throw new IllegalArgumentException("Datos de activación incompletos");
        // [BÁSICO] Prepara un valor llamado nc; se reutiliza en las instrucciones siguientes.
        String nc=campo(body,"noControl"),codigo=campo(body,"codigo");
        // [BÁSICO] Prepara un valor llamado clave; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String clave=body.get("contrasena") instanceof String c?c:"";  
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!NC.matcher(nc).matches()||codigo.length()!=32||!codigo.matches("[A-Za-z0-9_-]{32}"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(400).body(Map.of("mensaje","Revisa número de control y código de activación"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(clave.length()<10||!sgae.comun.validacion.ClaveBcrypt.longitudAdmitida(clave)||!clave.matches("(?s).*[A-Z].*")||!clave.matches("(?s).*[a-z].*")||!clave.matches("(?s).*\\d.*")||clave.equals(nc))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","La contraseña requiere 10 caracteres como mínimo y máximo 72 bytes UTF-8, mayúsculas, minúsculas y números, y no puede ser tu NoControl"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cuentas; se reutiliza en las instrucciones siguientes.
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
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cuentas.isEmpty())return ResponseEntity.status(401).body(Map.of("mensaje","No se pudo activar la cuenta. Verifica tus datos con el Departamento."));
        // [BÁSICO] Prepara un valor llamado dato; se reutiliza en las instrucciones siguientes.
        Map<String,Object> dato=cuentas.get(0);int id=((Number)dato.get("id_usuario")).intValue();
        // [BÁSICO] Prepara un valor llamado valido; se reutiliza en las instrucciones siguientes.
        boolean valido=!boole(dato.get("consumido"))&&((Number)dato.get("intentos")).intValue()<5
            &&((Number)dato.get("vigente")).intValue()==1
            && MessageDigest.isEqual((byte[])dato.get("hash_codigo"),hash(codigo));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!valido){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            sql.update("UPDATE dbo.sgcc_codigo_activacion SET intentos=CASE WHEN intentos<5 THEN intentos+1 ELSE intentos END WHERE id_usuario=?",id);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(401).body(Map.of("mensaje","Código inválido o vencido. Contacta al Departamento si agotaste los intentos."));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado actualizado; se reutiliza en las instrucciones siguientes.
        int actualizado=sql.update("""
           UPDATE dbo.usuario SET contrasena_hash=?,usuario_activo=1,requiere_cambio_contrasena=0
           WHERE id_usuario=? AND usuario_activo=0
           """,bcrypt.encode(clave),id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(actualizado!=1)throw new IllegalStateException("La cuenta cambió de estado; intenta de nuevo");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("UPDATE dbo.sgcc_codigo_activacion SET consumido=1 WHERE id_usuario=?",id);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        auditar(id,"ACTIVACION_ESTUDIANTE","Activación completada mediante código de un solo uso",req);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje","Cuenta activada. Ahora inicia sesión con tu número de control y nueva contraseña."));
    }
}
