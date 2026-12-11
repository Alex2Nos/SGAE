// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/RegistroLibreService.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.nio.charset.StandardCharsets;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.MessageDigest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.SecureRandom;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.sql.Date;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.sql.Timestamp;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.Instant;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.ZoneId;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.HexFormat;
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
import javax.crypto.Mac;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import javax.crypto.spec.SecretKeySpec;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.beans.factory.ObjectProvider;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.beans.factory.annotation.Value;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.jdbc.core.JdbcTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mail.SimpleMailMessage;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mail.javamail.JavaMailSender;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;

// [BÁSICO] Clase RegistroLibreService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class RegistroLibreService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final ZoneId CAMPUS=ZoneId.of("America/Cancun");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern EMAIL=Pattern.compile("^[A-Za-z0-9._%+\\-]{1,64}@[A-Za-z0-9.-]{1,100}\\.[A-Za-z]{2,24}$");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern NOMBRE=Pattern.compile("[\\p{L}\\p{M} .'’-]+");
    // [BÁSICO] Prepara un valor llamado GENERICO; se reutiliza en las instrucciones siguientes.
    private static final String GENERICO="Si el registro puede continuar, recibirás ambos códigos. Revisa correo y SMS; espera al menos dos minutos antes de solicitar otros. Si ya tienes cuenta, usa recuperación de contraseña.";
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SgaeSmsGateway sms;  
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final ObjectProvider<JavaMailSender> sender;
    // [BÁSICO] Prepara un valor llamado from; se reutiliza en las instrucciones siguientes.
    private final String from, host, secret;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SecureRandom random=new SecureRandom();
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();

    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public RegistroLibreService(JdbcTemplate jdbc,SgaeSmsGateway sms,ObjectProvider<JavaMailSender> sender,
       // [BÁSICO] Prepara un valor llamado from; se reutiliza en las instrucciones siguientes.
       @Value("${sgae.mail.from:}") String from,@Value("${spring.mail.host:}") String host,
       // [BÁSICO] Prepara un valor llamado secret; se reutiliza en las instrucciones siguientes.
       @Value("${sgae.autoregistro.secret:}") String secret){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.jdbc=jdbc;this.sms=sms;this.sender=sender;this.from=from;this.host=host;this.secret=secret;
    }
    // [BÁSICO] Función/método text: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado text; se reutiliza en las instrucciones siguientes.
    private static String text(Map<String,Object> x,String key){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado value; se reutiliza en las instrucciones siguientes.
        Object value=x==null?null:x.get(key);return value==null?"":String.valueOf(value).trim();
    }
    // [BÁSICO] Función/método email: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado email; se reutiliza en las instrucciones siguientes.
    private static String email(String raw){
        // [BÁSICO] Prepara un valor llamado normalized; se reutiliza en las instrucciones siguientes.
        String normalized=raw.trim().toLowerCase(Locale.ROOT);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(normalized.length()>180||!EMAIL.matcher(normalized).matches())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Introduce un correo electrónico válido.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return normalized;
    }
    // [BÁSICO] Función/método nombre: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado nombre; se reutiliza en las instrucciones siguientes.
    private static String nombre(String raw,int max,boolean obligatorio){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(raw.isBlank()){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(obligatorio)throw new IllegalArgumentException("El nombre es obligatorio.");
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return null;
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(raw.length()>max||!NOMBRE.matcher(raw).matches())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Revisa el nombre o los apellidos: solo letras y signos habituales.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return raw;
    }
    // [BÁSICO] Función/método ip: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado ip; se reutiliza en las instrucciones siguientes.
    private static String ip(HttpServletRequest request){return request==null?"sin-ip":request.getRemoteAddr();}
    // [BÁSICO] Función/método hmac: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado hmac; se reutiliza en las instrucciones siguientes.
    private byte[] hmac(String input){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Mac mac=Mac.getInstance("HmacSHA256");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8),"HmacSHA256"));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return mac.doFinal(input.getBytes(StandardCharsets.UTF_8));
        }catch(Exception ex){throw new IllegalStateException("No se pudo proteger el código.",ex);}
    }
    // [BÁSICO] Función/método preparado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado preparado; se reutiliza en las instrucciones siguientes.
    private void preparado(boolean necesitaEnviar){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(secret.length()<32)throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(necesitaEnviar && (host.isBlank()||from.isBlank()||sender.getIfAvailable()==null))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CORREO);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(necesitaEnviar) sms.comprobarConfiguracion();  

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!EstadoVerificacionService.esquemaListo(jdbc))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.BASE);
    }
    // [BÁSICO] Función/método abierto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado abierto; se reutiliza en las instrucciones siguientes.
    private boolean abierto(boolean bloquear){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado r; se reutiliza …
        List<Map<String,Object>> r=jdbc.queryForList("SELECT habilitado,fecha_inicio,fecha_fin FROM dbo.sgcc_ventana_activacion "
            +(bloquear?"WITH(UPDLOCK,HOLDLOCK) ":"")+"WHERE id_ventana=1");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(r.isEmpty()||!Boolean.TRUE.equals(r.get(0).get("habilitado")))return false;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate today=LocalDate.now(CAMPUS);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return !today.isBefore(((Date)r.get(0).get("fecha_inicio")).toLocalDate())
            &&!today.isAfter(((Date)r.get(0).get("fecha_fin")).toLocalDate());
    }
    // [BÁSICO] Función/método limitarIp: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado limitarIp; se reutiliza en las instrucciones siguientes.
    private boolean limitarIp(HttpServletRequest request){
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        byte[] key=hmac("ip:"+ip(request));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> rows=jdbc.queryForList("""
            SELECT inicio_hora,solicitudes FROM dbo.sgcc_autoregistro_limite_ip WITH(UPDLOCK,HOLDLOCK)
            WHERE ip_hmac=?
            """,key);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(rows.isEmpty()){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.update("INSERT dbo.sgcc_autoregistro_limite_ip(ip_hmac,inicio_hora,solicitudes) VALUES(?,SYSUTCDATETIME(),1)",key);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return true;
        }
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Timestamp inicio=(Timestamp)rows.get(0).get("inicio_hora");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(inicio.toInstant().isBefore(Instant.now().minusSeconds(3600))){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_autoregistro_limite_ip SET inicio_hora=SYSUTCDATETIME(),solicitudes=1 WHERE ip_hmac=?",key);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return true;
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(((Number)rows.get(0).get("solicitudes")).intValue()>=15)return false;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_autoregistro_limite_ip SET solicitudes=solicitudes+1 WHERE ip_hmac=?",key);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return true;
    }
    // [BÁSICO] Función/método emailOcupado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado emailOcupado; se reutiliza en las instrucciones siguientes.
    private boolean emailOcupado(String correo){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado count; se reutiliza en las instrucciones siguientes.
        Integer count=jdbc.queryForObject("""
            SELECT (SELECT COUNT(*) FROM dbo.estudiante WHERE LOWER(correoEstudiante)=?)
                 + (SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WHERE LOWER(correo)=?)
                 + (SELECT COUNT(*) FROM dbo.sgcc_padron_aspirante WHERE LOWER(correo_autorizado)=?)
            """,Integer.class,correo,correo,correo);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return count!=null&&count>0;
    }
    // [BÁSICO] Función/método telefono: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado telefono; se reutiliza en las instrucciones siguientes.
    private static String telefono(String value){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!value.matches("\\+[1-9][0-9]{6,14}"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Escribe un teléfono válido con su prefijo internacional.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return value;
    }
    // [BÁSICO] Función/método clave: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado clave; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static void clave(String password,String correo){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(password.length()<10||!sgae.comun.validacion.ClaveBcrypt.longitudAdmitida(password)||!password.matches("(?s).*[A-Z].*")
            ||!password.matches("(?s).*[a-z].*")||!password.matches("(?s).*\\d.*")
            ||password.equalsIgnoreCase(correo))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La contraseña necesita 10 caracteres como mínimo y máximo 72 bytes UTF-8, mayúsculas, minúsculas y números.");
    }
    // [BÁSICO] Función/método solicitar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional(noRollbackFor=ServicioVerificacionException.class)
    public ResponseEntity<?> solicitar(Map<String,Object> data,HttpServletRequest request){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        preparado(true);
        // [BÁSICO] Prepara un valor llamado correo; se reutiliza en las instrucciones siguientes.
        String correo=email(text(data,"correo"));
        // [BÁSICO] Prepara un valor llamado celular; se reutiliza en las instrucciones siguientes.
        String celular=telefono(text(data,"telefono"));
        // [BÁSICO] Prepara un valor llamado nombres; se reutiliza en las instrucciones siguientes.
        String nombres=nombre(text(data,"nombres"),100,true);
        // [BÁSICO] Prepara un valor llamado paterno; se reutiliza en las instrucciones siguientes.
        String paterno=nombre(text(data,"apellidoPaterno"),80,false);
        // [BÁSICO] Prepara un valor llamado materno; se reutiliza en las instrucciones siguientes.
        String materno=nombre(text(data,"apellidoMaterno"),80,false);
        // [BÁSICO] Prepara un valor llamado carrera; se reutiliza en las instrucciones siguientes.
        String carrera=text(data,"carrera"),genero=text(data,"genero");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(carrera.length()>30||genero.length()>30)throw new IllegalArgumentException("Catálogo inválido.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!abierto(false))return ResponseEntity.status(403).body(Map.of("mensaje","La inscripción ordinaria está cerrada."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!limitarIp(request))return ResponseEntity.status(429).body(Map.of("mensaje","Demasiadas solicitudes. Intenta más tarde."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(emailOcupado(correo))return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!carrera.isBlank()){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
            Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.carrera WHERE clave_carrera=? AND carrera_activa=1",Integer.class,carrera);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(existe==null||existe!=1)throw new IllegalArgumentException("Selecciona una carrera vigente.");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!genero.isBlank()){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
            Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.genero_catalogo WHERE codigo=? AND activo=1",Integer.class,genero);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(existe==null||existe!=1)throw new IllegalArgumentException("Selecciona un género del catálogo.");
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado prev; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> prev=jdbc.queryForList("""
            SELECT creado_en,envios_dia,consumido FROM dbo.sgcc_autoregistro_libre WITH(UPDLOCK,HOLDLOCK)
            WHERE correo=?
            """,correo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!prev.isEmpty()){
            // [BÁSICO] Prepara un valor llamado p; se reutiliza en las instrucciones siguientes.
            Map<String,Object> p=prev.get(0);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(Boolean.TRUE.equals(p.get("consumido")))return ResponseEntity.ok(Map.of("mensaje",GENERICO));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Instant fecha=((Timestamp)p.get("creado_en")).toInstant();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(fecha.isAfter(Instant.now().minusSeconds(120)))return ResponseEntity.ok(Map.of("mensaje",GENERICO));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(fecha.isAfter(Instant.now().minusSeconds(86400))&&((Number)p.get("envios_dia")).intValue()>=5)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        }
        // [BÁSICO] Prepara un valor llamado codigo; se reutiliza en las instrucciones siguientes.
        String codigo=String.format(Locale.ROOT,"%06d",random.nextInt(1_000_000));
        // [BÁSICO] Prepara un valor llamado smsCodigo; se reutiliza en las instrucciones siguientes.
        String smsCodigo=String.format(Locale.ROOT,"%06d",random.nextInt(1_000_000));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        byte[] digest=hmac("libre:"+correo+":"+codigo);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        byte[] smsDigest=hmac("libre-sms:"+correo+":"+smsCodigo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(prev.isEmpty()){
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            byte[] provisionalRandom=new byte[12];random.nextBytes(provisionalRandom);
            // [BÁSICO] Prepara un valor llamado provisional; se reutiliza en las instrucciones siguientes.
            String provisional="REG-"+HexFormat.of().formatHex(provisionalRandom).toUpperCase(Locale.ROOT);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.update("""
                INSERT dbo.sgcc_autoregistro_libre(correo,nombres,apellido_paterno,apellido_materno,
                    clave_carrera,codigo_genero,codigo_hmac,telefono,codigo_sms_hmac,intentos_sms,
                    intentos,envios_dia,creado_en,vence_en,consumido,identificador_provisional)
                VALUES(?,?,?,?,?,?,?,?,?,0,0,1,SYSUTCDATETIME(),DATEADD(MINUTE,10,SYSUTCDATETIME()),0,?)
                """,correo,nombres,paterno,materno,carrera.isBlank()?null:carrera,genero.isBlank()?null:genero,
                digest,celular,smsDigest,provisional);
        }
        else jdbc.update("""
            UPDATE dbo.sgcc_autoregistro_libre SET nombres=?,apellido_paterno=?,apellido_materno=?,
                clave_carrera=?,codigo_genero=?,codigo_hmac=?,telefono=?,codigo_sms_hmac=?,
                intentos=0,intentos_sms=0,
                envios_dia=CASE WHEN creado_en<DATEADD(DAY,-1,SYSUTCDATETIME()) THEN 1 ELSE envios_dia+1 END,
                creado_en=SYSUTCDATETIME(),vence_en=DATEADD(MINUTE,10,SYSUTCDATETIME())
            WHERE correo=? AND consumido=0
            """,nombres,paterno,materno,carrera.isBlank()?null:carrera,genero.isBlank()?null:genero,digest,celular,smsDigest,correo);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        SimpleMailMessage m=new SimpleMailMessage();m.setFrom(from);m.setTo(correo);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        m.setSubject("SGAE · Verificación de correo electrónico");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        m.setText("""
            SGAE · Verificación de correo electrónico

            Hemos recibido una solicitud de activación de cuenta para el
            Sistema de Gestión de Actividades Extraescolares.

            Tu código de verificación es:

                %s

            Vigencia: 10 minutos.

            Si no solicitaste esta activación, ignora este mensaje. Tu cuenta
            no se activará hasta que se confirme el código.

            Importante: este código confirma que tienes acceso a este correo,
            pero no demuestra por sí solo que eres estudiante del TecNM.
            Tu identidad y NoControl quedarán pendientes de validación institucional.

            —
            Sistema de Gestión de Actividades Extraescolares (SGAE)
            Este es un mensaje automático, no respondas a este correo.
            """.formatted(codigo));
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try{sender.getObject().send(m);}
            catch(RuntimeException ex){throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CORREO);}
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            sms.enviar(celular,"SGAE: codigo de verificacion del telefono "+smsCodigo+". Vigente 10 minutos. No lo compartas.");
        } catch(ServicioVerificacionException ex) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_autoregistro_libre SET vence_en=SYSUTCDATETIME() WHERE correo=? AND consumido=0",correo);
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw ex;
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of(
            "mensaje",GENERICO));
    }

    // [BÁSICO] Función/método confirmar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> confirmar(Map<String,Object> data,HttpServletRequest request){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        preparado(false);
        // [BÁSICO] Prepara un valor llamado correo; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String correo=email(text(data,"correo")),codigo=text(data,"codigo"),smsCodigo=text(data,"codigoSms"),password=data!=null&&data.get("contrasena") instanceof String p?p:"";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!codigo.matches("[0-9]{6}")||!smsCodigo.matches("[0-9]{6}"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Los dos códigos deben tener seis dígitos.");
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        clave(password,correo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!abierto(true))return ResponseEntity.status(403).body(Map.of("mensaje","La inscripción ordinaria está cerrada."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!limitarIp(request))return ResponseEntity.status(429).body(Map.of("mensaje","Demasiados intentos. Intenta más tarde."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> rows=jdbc.queryForList("""
            SELECT correo,codigo_hmac,intentos,codigo_sms_hmac,intentos_sms,telefono,consumido,
                 CASE WHEN vence_en>SYSUTCDATETIME() THEN 1 ELSE 0 END AS vigente,
                 nombres,apellido_paterno,apellido_materno,clave_carrera,codigo_genero,identificador_provisional
            FROM dbo.sgcc_autoregistro_libre WITH(UPDLOCK,HOLDLOCK) WHERE correo=?
            """,correo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(rows.size()!=1)return ResponseEntity.status(401).body(Map.of("mensaje","Código inválido o caducado."));
        // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        Map<String,Object> r=rows.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(Boolean.TRUE.equals(r.get("consumido")))return ResponseEntity.status(409).body(Map.of("mensaje","Esta solicitud ya fue utilizada."));
        // [BÁSICO] Prepara un valor llamado emailOk; se reutiliza en las instrucciones siguientes.
        boolean emailOk=((Number)r.get("intentos")).intValue()<5 && ((Number)r.get("vigente")).intValue()==1
            && MessageDigest.isEqual((byte[])r.get("codigo_hmac"),hmac("libre:"+correo+":"+codigo));
        // [BÁSICO] Prepara un valor llamado smsOk; se reutiliza en las instrucciones siguientes.
        boolean smsOk=((Number)r.get("intentos_sms")).intValue()<5 && ((Number)r.get("vigente")).intValue()==1
            && r.get("codigo_sms_hmac") instanceof byte[] hashSms
            && MessageDigest.isEqual(hashSms,hmac("libre-sms:"+correo+":"+smsCodigo));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!emailOk||!smsOk){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.update("""
                UPDATE dbo.sgcc_autoregistro_libre SET
                intentos=CASE WHEN ?=0 AND intentos<5 THEN intentos+1 ELSE intentos END,
                intentos_sms=CASE WHEN ?=0 AND intentos_sms<5 THEN intentos_sms+1 ELSE intentos_sms END
                WHERE correo=?
                """,emailOk?1:0,smsOk?1:0,correo);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(401).body(Map.of("mensaje","Código incorrecto, vencido o demasiados intentos."));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(emailOcupado(correo))return ResponseEntity.status(409).body(Map.of("mensaje","El correo ya está vinculado a una cuenta. Usa recuperación de contraseña."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado rol; se reutiliz…
        Integer rol=jdbc.queryForObject("SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante' AND rol_activo=1",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(rol==null)throw new IllegalStateException("No existe el rol Estudiante activo.");
        // [BÁSICO] Prepara un valor llamado temporal; se reutiliza en las instrucciones siguientes.
        String temporal=String.valueOf(r.get("identificador_provisional"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!temporal.matches("REG-[0-9A-F]{24}"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalStateException("Identificador provisional inválido. Solicita soporte.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes.
        Integer uid=jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,usuario_activo,fecha_creacion)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES(?,?,?,0,1,SYSDATETIME());
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Integer.class,rol,temporal,bcrypt.encode(password));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado estudiante; se reutiliza en las instrucciones siguientes.
        Integer estudiante=jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT dbo.estudiante(id_usuario,numero_control,numero_aspirante,situacion_registro,
               nombreLegalEstudiante,primerApellidoLegalEstudiante,segundoApellidoLegalEstudiante,
               id_carrera,id_genero,correoEstudiante,telefono_internacional,fecha_registro,semestre_actual,id_periodo_ingreso)
            OUTPUT INSERTED.id_estudiante INTO @nuevos
            VALUES(?,?,NULL,N'Pendiente de validación',?,?,?,?,?, ?,?,SYSDATETIME(),1,
               (SELECT TOP (1) id_periodo FROM dbo.periodo WHERE periodo_actual=1 ORDER BY id_periodo DESC));
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Integer.class,uid,temporal,r.get("nombres"),r.get("apellido_paterno"),r.get("apellido_materno"),
                r.get("clave_carrera"),r.get("codigo_genero"),correo,r.get("telefono"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT dbo.sgcc_usuario_recuperacion(id_usuario,correo,metodo,verificado,version_credencial,fecha_actualizacion)
            VALUES(?,?,'CODIGO',1,0,SYSUTCDATETIME())
            """,uid,correo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("INSERT dbo.sgcc_telefono_verificado(id_usuario,telefono) VALUES(?,?)",uid,r.get("telefono"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            UPDATE dbo.sgcc_autoregistro_libre SET consumido=1,id_estudiante=?,identificador_provisional=?
            WHERE correo=? AND consumido=0
            """,estudiante,temporal,correo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,ip_origen,fecha)
            VALUES(?,N'AUTOREGISTRO_LIBRE',N'estudiante',?,N'Cuenta provisional: correo y telefono confirmados; identidad institucional pendiente.',?,SYSDATETIME())
            """,uid,String.valueOf(estudiante),ip(request));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().header("Cache-Control","no-store")
            .body(Map.of("mensaje","Cuenta provisional creada con correo y teléfono confirmados. Ya puedes entrar e inscribirte; tu número oficial está pendiente.","usuario",temporal));
    }
}
