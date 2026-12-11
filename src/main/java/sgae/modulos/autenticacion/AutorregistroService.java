// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/AutorregistroService.java.md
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
import java.util.HashSet;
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

// [BÁSICO] Clase AutorregistroService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class AutorregistroService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final ObjectProvider<JavaMailSender> sender;
    // [BÁSICO] Prepara un valor llamado from; se reutiliza en las instrucciones siguientes.
    private final String from,host,secret;
    // [BÁSICO] Prepara un valor llamado limiteIpHora; se reutiliza en las instrucciones siguientes.
    private final int limiteIpHora;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final org.springframework.transaction.support.TransactionTemplate transaccion;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SecureRandom random=new SecureRandom();
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final ZoneId CAMPUS=ZoneId.of("America/Cancun");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern MATRICULA=Pattern.compile("[0-9]{8}");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern EMAIL=Pattern.compile("^[A-Za-z0-9._%+\\-]{1,64}@[A-Za-z0-9.-]{1,100}\\.[A-Za-z]{2,24}$");
    // [BÁSICO] Prepara un valor llamado GENERICO; se reutiliza en las instrucciones siguientes.
    private static final String GENERICO="Si tu matrícula y correo están autorizados, recibirás un código de verificación. Revisa también correo no deseado.";
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public AutorregistroService(JdbcTemplate jdbc,ObjectProvider<JavaMailSender> sender,
         // [BÁSICO] Prepara un valor llamado from; se reutiliza en las instrucciones siguientes.
         @Value("${sgae.mail.from:}") String from,@Value("${spring.mail.host:}") String host,
         // [BÁSICO] Prepara un valor llamado secret; se reutiliza en las instrucciones siguientes.
         @Value("${sgae.autoregistro.secret:}") String secret,
         // [BÁSICO] Prepara un valor llamado limiteIpHora; se reutiliza en las instrucciones siguientes.
         @Value("${sgae.padron.limite-ip-hora:60}") int limiteIpHora,
         // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
         org.springframework.transaction.PlatformTransactionManager transactionManager) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.jdbc=jdbc;this.sender=sender;this.from=from;this.host=host;this.secret=secret;this.limiteIpHora=Math.max(15,Math.min(10000,limiteIpHora));this.transaccion=new org.springframework.transaction.support.TransactionTemplate(transactionManager);
    }
    // [BÁSICO] Función/método texto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado texto; se reutiliza en las instrucciones siguientes.
    private static String texto(Map<String,Object> m,String k) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado o; se reutiliza en las instrucciones siguientes.
        Object o=m==null?null:m.get(k); return o==null?"":String.valueOf(o).trim();
    }
    // [BÁSICO] Función/método opc: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado opc; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o segur…
    private static String opc(String s){return s.isBlank()?null:s;}
    // [BÁSICO] Función/método nombre: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado nombre; se reutiliza en las instrucciones siguientes.
    private static String nombre(String s,int max){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(s.length()>max||!s.matches("[\\p{L}\\p{M} .'’-]+"))throw new IllegalArgumentException("Nombre o apellidos inválidos.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return s;
    }
    // [BÁSICO] Función/método bit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado bit; se reutiliza en las instrucciones siguientes.
    private static boolean bit(Object x){return Boolean.TRUE.equals(x)||"1".equals(String.valueOf(x));}
    // [BÁSICO] Función/método email: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado email; se reutiliza en las instrucciones siguientes.
    private static String email(String text){
        // [BÁSICO] Prepara un valor llamado s; se reutiliza en las instrucciones siguientes.
        String s=text.toLowerCase(Locale.ROOT);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(s.length()>180||!EMAIL.matcher(s).matches())throw new IllegalArgumentException("Correo electrónico inválido.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return s;
    }
    // [BÁSICO] Función/método validarMatricula: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor llamado validarMatricula; s…
    private static void validarMatricula(String m){if(!MATRICULA.matcher(m).matches())throw new IllegalArgumentException("El número de control debe contener ocho dígitos.");}
    // [BÁSICO] Función/método listo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private void listo(){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(secret.length()<32)throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(host.isBlank()||from.isBlank()||sender.getIfAvailable()==null)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado migracion; se reutiliza en las instrucciones siguientes.
        Integer migracion=jdbc.queryForObject("""
            SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') IS NOT NULL
               AND OBJECT_ID(N'dbo.sgcc_autoregistro_codigo',N'U') IS NOT NULL
               AND OBJECT_ID(N'dbo.sgcc_autoregistro_limite_ip',N'U') IS NOT NULL THEN 1 ELSE 0 END
            """,Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(migracion==null||migracion!=1)throw new IllegalStateException("Instala primero el SQL 07_AUTOREGISTRO_CORREO_V20_13.sql.");
    }
    // [BÁSICO] Función/método hmac: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado hmac; se reutiliza en las instrucciones siguientes.
    private byte[] hmac(String s){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {Mac mac=Mac.getInstance("HmacSHA256");mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8),"HmacSHA256"));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return mac.doFinal(s.getBytes(StandardCharsets.UTF_8));
        }catch(Exception e){throw new IllegalStateException("No se pudo procesar el código de verificación.",e);}
    }
    // [BÁSICO] Función/método ventana: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado ventana; se reutiliza en las instrucciones siguientes.
    private boolean ventana(){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> r=jdbc.queryForList("""
           SELECT habilitado,fecha_inicio,fecha_fin FROM dbo.sgcc_ventana_activacion WITH(HOLDLOCK)
           WHERE id_ventana=1
           """);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(r.isEmpty()||!bit(r.get(0).get("habilitado")))return false;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate hoy=LocalDate.now(CAMPUS);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate ini=((Date)r.get(0).get("fecha_inicio")).toLocalDate();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate fin=((Date)r.get(0).get("fecha_fin")).toLocalDate();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return !hoy.isBefore(ini)&&!hoy.isAfter(fin);
    }
    // [BÁSICO] Función/método origen: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado origen; se reutiliza en las instrucciones siguientes.
    private static String origen(HttpServletRequest req){return req==null?"sin-origen":String.valueOf(req.getRemoteAddr());}
    // [BÁSICO] Función/método limitarIp: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado limitarIp; se reutiliza en las instrucciones siguientes.
    private boolean limitarIp(HttpServletRequest req){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return limitarClave("ip:"+origen(req),limiteIpHora);
    }
    // [BÁSICO] Función/método limitarClave: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado limitarClave; se reutiliza en las instrucciones siguientes.
    private boolean limitarClave(String clave,int maximo){
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        byte[] ip=hmac(clave);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado r; se reutiliza …
        List<Map<String,Object>> r=jdbc.queryForList("SELECT CASE WHEN inicio_hora<=DATEADD(HOUR,-1,SYSUTCDATETIME()) THEN 1 ELSE 0 END AS vencido,solicitudes FROM dbo.sgcc_autoregistro_limite_ip WITH(UPDLOCK,HOLDLOCK) WHERE ip_hmac=?",ip);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(r.isEmpty()){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.update("INSERT dbo.sgcc_autoregistro_limite_ip(ip_hmac,inicio_hora,solicitudes) VALUES(?,SYSUTCDATETIME(),1)",ip);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return true;
        }
        // [BÁSICO] Prepara un valor llamado count; se reutiliza en las instrucciones siguientes.
        int count=((Number)r.get(0).get("solicitudes")).intValue();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(bit(r.get(0).get("vencido"))){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_autoregistro_limite_ip SET inicio_hora=SYSUTCDATETIME(),solicitudes=1 WHERE ip_hmac=?",ip);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return true;
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(count>=maximo)return false;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_autoregistro_limite_ip SET solicitudes=solicitudes+1 WHERE ip_hmac=?",ip);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return true;
    }
    // [BÁSICO] Función/método enviar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado enviar; se reutiliza en las instrucciones siguientes.
    private void enviar(String destinatario,String codigo){
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        SimpleMailMessage m=new SimpleMailMessage();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        m.setFrom(from);m.setTo(destinatario);m.setSubject("SGAE · Verificación de correo electrónico");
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
            pero no demuestra por sí solo que la matrícula te pertenece. Para
            evitar suplantaciones, la matrícula se validará contra el padrón
            institucional o mediante otro mecanismo autorizado por el TecNM.

            —
            Sistema de Gestión de Actividades Extraescolares (SGAE)
            Este es un mensaje automático, no respondas a este correo.
            """.formatted(codigo));
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{sender.getIfAvailable().send(m);}
        catch(RuntimeException ex){throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CORREO);}
    }
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado SolicitudCorreo; se reutiliza en las instrucciones siguientes.
    private record SolicitudCorreo(ResponseEntity<?> respuesta,String correo,String codigo){}
    // [BÁSICO] Función/método solicitar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado solicitar; se reutiliza en las instrucciones siguientes.
    public ResponseEntity<?> solicitar(Map<String,Object> body,HttpServletRequest req){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        listo();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        SolicitudCorreo solicitud=transaccion.execute(status->reservarCodigo(body,req));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(solicitud==null)throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.BASE);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(solicitud.codigo()!=null){
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try{enviar(solicitud.correo(),solicitud.codigo());}
            catch(ServicioVerificacionException ex){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                org.slf4j.LoggerFactory.getLogger(AutorregistroService.class).warn("No se entregó un código de padrón: {}",ex.motivo().codigo);
            }
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return solicitud.respuesta();
    }
    // [BÁSICO] Función/método sinEnvio: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private SolicitudCorreo sinEnvio(ResponseEntity<?> respuesta){return new SolicitudCorreo(respuesta,null,null);}
    // [BÁSICO] Función/método reservarCodigo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado reservarCodigo; se reutiliza en las instrucciones siguientes.
    private SolicitudCorreo reservarCodigo(Map<String,Object> body,HttpServletRequest req){
        // [BÁSICO] Prepara un valor llamado matricula; se reutiliza en las instrucciones siguientes.
        String matricula=texto(body,"matricula"), correo=texto(body,"correo");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        validarMatricula(matricula);correo=email(correo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!ventana())return sinEnvio(ResponseEntity.status(403).body(Map.of("mensaje","La inscripción ordinaria está cerrada.")));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!limitarIp(req)||!limitarClave("matricula:solicitar:"+matricula,10))return sinEnvio(ResponseEntity.status(429).body(Map.of("mensaje","Demasiadas solicitudes. Intenta de nuevo más tarde.")));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado autorizados; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> autorizados=jdbc.queryForList("""
            SELECT matricula FROM dbo.sgcc_padron_aspirante WITH(UPDLOCK,HOLDLOCK)
            WHERE matricula=? AND correo_autorizado=? AND habilitado=1 AND utilizado_en IS NULL
            """,matricula,correo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(autorizados.isEmpty())return sinEnvio(ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje",GENERICO)));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado activo; se reutiliza en las instrucciones siguientes.
        Integer activo=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.estudiante e JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            WHERE (e.numero_control=? OR e.numero_aspirante=?) AND u.usuario_activo=1
            """,Integer.class,matricula,matricula);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(activo!=null&&activo>0)return sinEnvio(ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje",GENERICO)));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado anteriores; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> anteriores=jdbc.queryForList("""
            SELECT CASE WHEN creado_en>DATEADD(SECOND,-120,SYSUTCDATETIME()) THEN 1 ELSE 0 END AS reciente,
                   CASE WHEN creado_en>=DATEADD(DAY,-1,SYSUTCDATETIME()) THEN 1 ELSE 0 END AS mismoDia,envios_dia FROM dbo.sgcc_autoregistro_codigo WITH(UPDLOCK,HOLDLOCK) WHERE matricula=?
            """,matricula);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!anteriores.isEmpty()){
            // [BÁSICO] Prepara un valor llamado veces; se reutiliza en las instrucciones siguientes.
            int veces=((Number)anteriores.get(0).get("envios_dia")).intValue();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(bit(anteriores.get(0).get("reciente")))return sinEnvio(ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje",GENERICO)));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(bit(anteriores.get(0).get("mismoDia"))&&veces>=5)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return sinEnvio(ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje",GENERICO)));
        }
        // [BÁSICO] Prepara un valor llamado codigo; se reutiliza en las instrucciones siguientes.
        String codigo=String.format(Locale.ROOT,"%06d",random.nextInt(1_000_000));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        byte[] hash=hmac("codigo:"+matricula+":"+correo+":"+codigo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(anteriores.isEmpty())jdbc.update("""
            INSERT dbo.sgcc_autoregistro_codigo(matricula,correo,codigo_hmac,intentos,envios_dia,creado_en,vence_en,usado)
            VALUES(?,?,?,0,1,SYSUTCDATETIME(),DATEADD(MINUTE,10,SYSUTCDATETIME()),0)
            """,matricula,correo,hash);
        else jdbc.update("""
            UPDATE dbo.sgcc_autoregistro_codigo SET correo=?,codigo_hmac=?,intentos=0,
                envios_dia=CASE WHEN creado_en<DATEADD(DAY,-1,SYSUTCDATETIME()) THEN 1 ELSE envios_dia+1 END,
                creado_en=SYSUTCDATETIME(),vence_en=DATEADD(MINUTE,10,SYSUTCDATETIME()),usado=0 WHERE matricula=?
            """,correo,hash,matricula);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return new SolicitudCorreo(ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje",GENERICO)),correo,codigo);
    }
    // [BÁSICO] Función/método claveValida: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado claveValida; se reutiliza en las instrucciones siguientes.
    private static void claveValida(String pass,String matricula){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(pass.length()<10||!sgae.comun.validacion.ClaveBcrypt.longitudAdmitida(pass)||!pass.matches("(?s).*[A-Z].*")
            ||!pass.matches("(?s).*[a-z].*")||!pass.matches("(?s).*\\d.*")||pass.equalsIgnoreCase(matricula))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La contraseña debe tener 10 caracteres como mínimo y 72 bytes UTF-8 como máximo, mayúsculas, minúsculas y números.");
    }
    // [BÁSICO] Función/método normalNombre: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado normalNombre; se reutiliza en las instrucciones siguientes.
    private static String normalNombre(Object v){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return java.text.Normalizer.normalize(v==null?"":String.valueOf(v).trim(),java.text.Normalizer.Form.NFD)
           .replaceAll("\\p{M}","").replaceAll("\\s+"," ").toUpperCase(Locale.ROOT);
    }
    // [BÁSICO] Función/método confirmar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> confirmar(Map<String,Object> body,HttpServletRequest req){
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        listo();String matricula=texto(body,"matricula"),correo=texto(body,"correo"),codigo=texto(body,"codigo");
        // [BÁSICO] Prepara un valor llamado pass; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String pass=body!=null && body.get("contrasena") instanceof String clave ? clave : "";
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        validarMatricula(matricula);correo=email(correo);claveValida(pass,matricula);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!codigo.matches("[0-9]{6}"))throw new IllegalArgumentException("Introduce el código de seis dígitos.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!ventana())return ResponseEntity.status(403).body(Map.of("mensaje","La inscripción ordinaria está cerrada."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!limitarIp(req)||!limitarClave("matricula:confirmar:"+matricula,15))return ResponseEntity.status(429).body(Map.of("mensaje","Demasiados intentos. Intenta más tarde."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado registros; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> registros=jdbc.queryForList("""
            SELECT p.*,c.correo AS correo_codigo,c.codigo_hmac,c.intentos,c.usado,
                   CASE WHEN c.vence_en>SYSUTCDATETIME() THEN 1 ELSE 0 END AS vigente
            FROM dbo.sgcc_padron_aspirante p WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.sgcc_autoregistro_codigo c WITH(UPDLOCK,HOLDLOCK) ON c.matricula=p.matricula
            WHERE p.matricula=? AND p.correo_autorizado=? AND p.habilitado=1 AND p.utilizado_en IS NULL
            """,matricula,correo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(registros.isEmpty())return ResponseEntity.status(401).body(Map.of("mensaje","No se pudo confirmar el código. Verifica los datos o solicita ayuda a Jefatura."));
        // [BÁSICO] Prepara un valor llamado p; se reutiliza en las instrucciones siguientes.
        Map<String,Object> p=registros.get(0);
        // [BÁSICO] Prepara un valor llamado valido; se reutiliza en las instrucciones siguientes.
        boolean valido=correo.equals(p.get("correo_codigo")) && !bit(p.get("usado"))
            && ((Number)p.get("intentos")).intValue()<5 && ((Number)p.get("vigente")).intValue()==1
            && MessageDigest.isEqual((byte[])p.get("codigo_hmac"),hmac("codigo:"+matricula+":"+correo+":"+codigo));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!valido){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_autoregistro_codigo SET intentos=CASE WHEN intentos<5 THEN intentos+1 ELSE 5 END WHERE matricula=?",matricula);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(401).body(Map.of("mensaje","Código incorrecto, caducado o con demasiados intentos."));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(p.get("clave_carrera")==null||String.valueOf(p.get("clave_carrera")).isBlank()||p.get("id_turno")==null||p.get("semestre_actual")==null)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","El padrón carece de datos académicos requeridos. Solicita revisión institucional."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado estudiantes; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> estudiantes=jdbc.queryForList("""
            SELECT e.* FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK)
            WHERE e.numero_control=? OR e.numero_aspirante=?
            """,matricula,matricula);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(estudiantes.size()>1)return ResponseEntity.status(409).body(Map.of("mensaje","La matrícula corresponde a varios expedientes; Jefatura debe revisarlos."));
        // [BÁSICO] Prepara un valor llamado estId; se reutiliza en las instrucciones siguientes.
        Integer estId=null,uid=null;String login=matricula;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!estudiantes.isEmpty()){
            // [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
            Map<String,Object> e=estudiantes.get(0);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!normalNombre(e.get("nombreLegalEstudiante")).equals(normalNombre(p.get("nombres")))
                ||!normalNombre(e.get("primerApellidoLegalEstudiante")).equals(normalNombre(p.get("apellido_paterno")))
                ||!normalNombre(e.get("segundoApellidoLegalEstudiante")).equals(normalNombre(p.get("apellido_materno"))))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(409).body(Map.of("mensaje","Los datos del expediente requieren revisión por Jefatura."));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(e.get("correoEstudiante")!=null && !String.valueOf(e.get("correoEstudiante")).isBlank() && !correo.equalsIgnoreCase(String.valueOf(e.get("correoEstudiante"))))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(409).body(Map.of("mensaje","El correo institucional del expediente requiere revisión."));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!"Activo".equals(e.get("situacion_registro")))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(409).body(Map.of("mensaje","El expediente está restringido. Acude a Jefatura."));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            estId=((Number)e.get("id_estudiante")).intValue();
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            login=String.valueOf(e.get("numero_control"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!login.equals(matricula))return ResponseEntity.status(409).body(Map.of("mensaje","El expediente tiene otra matrícula vinculada. Solicita revisión institucional."));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(e.get("id_periodo_ingreso")!=null&&p.get("id_periodo_ingreso")!=null&&!e.get("id_periodo_ingreso").equals(p.get("id_periodo_ingreso")))return ResponseEntity.status(409).body(Map.of("mensaje","El periodo de ingreso del expediente requiere revisión."));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(e.get("id_usuario") instanceof Number n)uid=n.intValue();
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(p.get("id_estudiante") instanceof Number vinculado && (estId==null||estId.intValue()!=vinculado.intValue()))return ResponseEntity.status(409).body(Map.of("mensaje","El vínculo del padrón requiere revisión institucional."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado usuarios; se reu…
        List<Map<String,Object>> usuarios=jdbc.queryForList("SELECT id_usuario,usuario_activo FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE usuario_login=?",login);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(uid!=null && (usuarios.size()!=1 || ((Number)usuarios.get(0).get("id_usuario")).intValue()!=uid))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","La cuenta requiere revisión institucional."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(uid==null && !usuarios.isEmpty())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","La matrícula ya tiene una cuenta asignada; contacta a Jefatura."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(uid!=null && bit(usuarios.get(0).get("usuario_activo")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","La cuenta ya está activa. Inicia sesión."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(uid!=null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado pendiente; se reutiliza en las instrucciones siguientes.
            Integer pendiente=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.sgcc_codigo_activacion
                WHERE id_usuario=? AND consumido=0
                """,Integer.class,uid);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(pendiente==null||pendiente!=1)return ResponseEntity.status(409)
                .body(Map.of("mensaje","La cuenta inactiva requiere revisión por Jefatura."));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado otrosCorreos; se reutiliza en las instrucciones siguientes.
        Integer otrosCorreos=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.estudiante
            WHERE LOWER(correoEstudiante)=? AND id_estudiante<>?
            """,Integer.class,correo,estId==null?0:estId);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(otrosCorreos!=null&&otrosCorreos>0)return ResponseEntity.status(409)
            .body(Map.of("mensaje","El correo está asociado a otro expediente; acude a Jefatura."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado rol; se reutiliz…
        Integer rol=jdbc.queryForObject("SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante' AND rol_activo=1",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(rol==null)throw new IllegalStateException("No existe el rol Estudiante activo.");
        // [BÁSICO] Prepara un valor llamado hash; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String hash=bcrypt.encode(pass);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(uid==null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            uid=jdbc.queryForObject("""
                SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                INSERT dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,usuario_activo,fecha_creacion)
                OUTPUT INSERTED.id_usuario INTO @nuevos VALUES(?,?,?,0,1,SYSDATETIME()); SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                """,Integer.class,rol,login,hash);
        }else{
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado actualizados; se reutiliza en las instrucciones siguientes.
            int actualizados=jdbc.update("""
                UPDATE dbo.usuario SET contrasena_hash=?,usuario_activo=1,requiere_cambio_contrasena=0
                WHERE id_usuario=? AND usuario_activo=0 AND id_rol=?
                """,hash,uid,rol);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(actualizados!=1)throw new IllegalStateException("No fue posible activar una cuenta restringida.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_codigo_activacion SET consumido=1 WHERE id_usuario=?",uid);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(estId==null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            estId=jdbc.queryForObject("""
                SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                INSERT dbo.estudiante(numero_control,numero_aspirante,situacion_registro,
                   nombreLegalEstudiante,primerApellidoLegalEstudiante,segundoApellidoLegalEstudiante,
                   correoEstudiante,id_carrera,id_genero,id_turno,id_periodo_ingreso,semestre_actual,id_usuario)
                OUTPUT INSERTED.id_estudiante INTO @nuevos VALUES(?,?,N'Activo',?,?,?,?,?,?,?,?,?,?); SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                """,Integer.class,matricula,matricula,p.get("nombres"),p.get("apellido_paterno"),p.get("apellido_materno"),
                correo,p.get("clave_carrera"),p.get("codigo_genero"),p.get("id_turno"),p.get("id_periodo_ingreso"),p.get("semestre_actual"),uid);
        }else jdbc.update("UPDATE dbo.estudiante SET id_usuario=?,correoEstudiante=COALESCE(NULLIF(LTRIM(RTRIM(correoEstudiante)),N''),?),id_carrera=?,id_turno=?,semestre_actual=? WHERE id_estudiante=?",uid,correo,p.get("clave_carrera"),p.get("id_turno"),p.get("semestre_actual"),estId);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado recuperacion; se…
        Integer recuperacion=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",Integer.class,uid);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(recuperacion!=null&&recuperacion==0)jdbc.update("""
            INSERT dbo.sgcc_usuario_recuperacion(id_usuario,correo,metodo,verificado,version_credencial,fecha_actualizacion)
            VALUES(?,?,'CODIGO',1,0,SYSUTCDATETIME())
            """,uid,correo);
        else {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado coincide; se reu…
            Integer coincide=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=? AND LOWER(correo)=?",Integer.class,uid,correo);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(coincide==null||coincide==0)throw new IllegalStateException("La dirección de recuperación requiere revisión por Administración.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET verificado=1,fecha_actualizacion=SYSUTCDATETIME() WHERE id_usuario=?",uid);
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_autoregistro_codigo SET usado=1 WHERE matricula=?",matricula);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_padron_aspirante SET utilizado_en=SYSUTCDATETIME(),id_estudiante=? WHERE matricula=?",estId,matricula);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,detalle,ip_origen,fecha)
            VALUES(?,N'AUTOREGISTRO_CORREO',N'estudiante',N'Verificación con matrícula y correo de padrón preautorizado',?,SYSDATETIME())
            """,uid,origen(req));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().header("Cache-Control","no-store")
             .body(Map.of("mensaje","Cuenta activada. Entra con tu matrícula y contraseña para elegir la actividad.","usuario",login));
    }
    // [BÁSICO] Función/método responsable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado responsable; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private int responsable(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(s==null||!(s.getAttribute("userId") instanceof Number n))throw new SecurityException("Acceso restringido.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor llamado rol; se reutiliza en las instrucciones siguientes.
        String rol=switch(String.valueOf(s.getAttribute("role"))){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "departamento"->"Jefe de Departamento";case "administrador"->"Administrador";default->"";};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(rol.isBlank())throw new SecurityException("Solo Administrador o Jefatura pueden importar el padrón.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado activo; se reutiliza en las instrucciones siguientes.
        Integer activo=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=?
            """,Integer.class,n.intValue(),rol);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(activo==null||activo!=1)throw new SecurityException("Cuenta no autorizada.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n.intValue();
    }
    // [BÁSICO] Función/método previsualizarPadron: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional(readOnly=true)
    public ResponseEntity<?> previsualizarPadron(Map<String,Object> body,HttpSession sesion,HttpServletRequest req){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return procesarPadron(body,sesion,req,true);
    }
    // [BÁSICO] Función/método consultarPadron: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> consultarPadron(HttpSession sesion){
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        responsable(sesion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT p.matricula,p.nombres,p.apellido_paterno,p.apellido_materno,p.correo_autorizado,
                   p.clave_carrera,p.codigo_genero,p.semestre_actual,p.id_turno,p.id_periodo_ingreso,
                   p.habilitado,p.utilizado_en,p.id_estudiante,
                   CASE WHEN u.id_usuario IS NULL THEN N'Sin cuenta' WHEN u.usuario_activo=1 THEN N'Activa' ELSE N'Inactiva' END AS estado_cuenta,
                   e.situacion_registro
            FROM dbo.sgcc_padron_aspirante p
            LEFT JOIN dbo.estudiante e ON e.id_estudiante=p.id_estudiante
            LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            ORDER BY p.matricula
            """));
    }
    // [BÁSICO] Función/método verificarCuentaPadron: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado verificarCuentaPadron; se reutiliza en las instrucciones siguientes.
    private void verificarCuentaPadron(String matricula,String correo,Integer vinculo){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado cuentas; se reut…
        var cuentas=jdbc.queryForList("SELECT u.id_usuario,u.usuario_activo,r.nombre_rol,r.rol_activo FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=?",matricula);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(vinculo==null){if(!cuentas.isEmpty())throw new IllegalArgumentException("Existe una cuenta sin vínculo institucional; revisión manual: "+matricula);return;}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cuentas.size()!=1||!vinculo.equals(((Number)cuentas.get(0).get("id_usuario")).intValue())||!"Estudiante".equals(cuentas.get(0).get("nombre_rol"))||!bit(cuentas.get(0).get("rol_activo")))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Cuenta o rol no coincide con el expediente: "+matricula);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!bit(cuentas.get(0).get("usuario_activo"))){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado pendiente; se re…
            Integer pendiente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_codigo_activacion WHERE id_usuario=? AND consumido=0",Integer.class,vinculo);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!Integer.valueOf(1).equals(pendiente))throw new IllegalArgumentException("Cuenta suspendida; requiere autorización de Jefatura: "+matricula);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado incompatibles; s…
            Integer incompatibles=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=? AND (correo IS NULL OR LOWER(correo)<>?)",Integer.class,vinculo,correo);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(incompatibles!=null&&incompatibles>0)throw new IllegalArgumentException("Correo de recuperación diferente; revisión manual: "+matricula);
        }
    }
    // [BÁSICO] Función/método cargarPadron: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> cargarPadron(Map<String,Object> body,HttpSession sesion,HttpServletRequest req){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return procesarPadron(body,sesion,req,false);
    }
    // [BÁSICO] Función/método procesarPadron: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado procesarPadron; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, se…
    private ResponseEntity<?> procesarPadron(Map<String,Object> body,HttpSession sesion,HttpServletRequest req,boolean previa){
        // [BÁSICO] Prepara un valor llamado errores; se reutiliza en las instrucciones siguientes.
        List<String> errores=new ArrayList<>();
        // [BÁSICO] Prepara un valor llamado bloqueo; se reutiliza en las instrucciones siguientes.
        String bloqueo=previa?"":" WITH(UPDLOCK,HOLDLOCK)";
        // [BÁSICO] Prepara un valor llamado actor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        int actor=responsable(sesion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado migracion; se re…
        Integer migracion=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') IS NOT NULL THEN 1 ELSE 0 END",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(migracion==null||migracion!=1)throw new IllegalArgumentException("Primero ejecuta la migración SQL 07 de V20.13.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(body==null || !(body.get("filas") instanceof List<?> filas)||filas.isEmpty()||filas.size()>1500)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Proporciona entre 1 y 1500 aspirantes autorizados.");
        // [BÁSICO] Prepara un valor llamado autorizados; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> autorizados=new ArrayList<>(); Set<String> repetidos=new HashSet<>(), correos=new HashSet<>();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado p; se reutiliza …
        List<Integer> p=jdbc.queryForList("SELECT id_periodo FROM dbo.periodo WHERE periodo_actual=1 AND periodo_activo=1",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(p.size()!=1)throw new IllegalArgumentException("Configura exactamente un periodo escolar actual y activo.");
        // [BÁSICO] Prepara un valor llamado linea; se reutiliza en las instrucciones siguientes.
        int linea=1;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Object fila:filas){
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            linea++;
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(!(fila instanceof Map<?,?> m))throw new IllegalArgumentException("Fila con formato inválido.");
            // [BÁSICO] Prepara un valor llamado f; se reutiliza en las instrucciones siguientes.
            @SuppressWarnings("unchecked") Map<String,Object> f=(Map<String,Object>)m;
            // [BÁSICO] Prepara un valor llamado matricula; se reutiliza en las instrucciones siguientes.
            String matricula=texto(f,"matricula");validarMatricula(matricula);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(!repetidos.add(matricula))throw new IllegalArgumentException("Matrícula repetida en el CSV: "+matricula);
            // [BÁSICO] Prepara un valor llamado nombres; se reutiliza en las instrucciones siguientes.
            String nombres=nombre(texto(f,"nombres"),100);
            // [BÁSICO] Prepara un valor llamado paterno; se reutiliza en las instrucciones siguientes.
            String paterno=texto(f,"apellidoPaterno"),materno=texto(f,"apellidoMaterno");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!paterno.isBlank())nombre(paterno,80);if(!materno.isBlank())nombre(materno,80);
            // [BÁSICO] Prepara un valor llamado correo; se reutiliza en las instrucciones siguientes.
            String correo=email(texto(f,"correo"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(!correos.add(correo))throw new IllegalArgumentException("Correo duplicado en CSV: "+correo);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado correoExistente;…
            Integer correoExistente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_padron_aspirante WHERE correo_autorizado=? AND matricula<>?",Integer.class,correo,matricula);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(correoExistente!=null&&correoExistente>0)throw new IllegalArgumentException("Correo ya incluido en el padrón. Revisa la titularidad.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado correoOcupado; se reutiliza en las instrucciones siguientes.
            Integer correoOcupado=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.estudiante
                WHERE LOWER(correoEstudiante)=? AND numero_control<>? AND (numero_aspirante IS NULL OR numero_aspirante<>?)
                """,Integer.class,correo,matricula,matricula);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(correoOcupado!=null&&correoOcupado>0)throw new IllegalArgumentException("Correo ya asociado a otro estudiante; revisión manual.");
            // [BÁSICO] Prepara un valor llamado carrera; se reutiliza en las instrucciones siguientes.
            String carrera=texto(f,"carrera"),genero=texto(f,"genero");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(carrera.length()>30||genero.length()>30)throw new IllegalArgumentException("Clave de catálogo demasiado larga.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!carrera.isBlank()){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado n; se reutiliza …
                Integer n=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.carrera WHERE clave_carrera=? AND carrera_activa=1",Integer.class,carrera);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(n==null||n!=1)throw new IllegalArgumentException("Carrera no reconocida para "+matricula);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!genero.isBlank()){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado n; se reutiliza …
                Integer n=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.genero_catalogo WHERE codigo=? AND activo=1",Integer.class,genero);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(n==null||n!=1)throw new IllegalArgumentException("Género no reconocido para "+matricula);
            }
            // [BÁSICO] Prepara un valor llamado semestre; se reutiliza en las instrucciones siguientes.
            Integer semestre=null;String s=texto(f,"semestre");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!s.isBlank()){try{semestre=Integer.valueOf(s);}catch(NumberFormatException ex){throw new IllegalArgumentException("Semestre inválido.");}
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(semestre<1||semestre>12)throw new IllegalArgumentException("Semestre fuera de rango.");}
            // [BÁSICO] Prepara un valor llamado turno; se reutiliza en las instrucciones siguientes.
            Integer turno=null;String turnoTexto=texto(f,"turno");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!turnoTexto.isBlank()){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado turnos; se reuti…
                List<Integer> turnos=jdbc.queryForList("SELECT id_turno FROM dbo.turno WHERE turno_activo=1 AND (nombre_turno=? OR CONVERT(varchar(20),id_turno)=?)",Integer.class,turnoTexto,turnoTexto);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(turnos.size()!=1)throw new IllegalArgumentException("Turno no reconocido para "+matricula);turno=turnos.get(0);
            }
            // [BÁSICO] Prepara un valor llamado ingresoOficial; se reutiliza en las instrucciones siguientes.
            Integer ingresoOficial=null;
            // [BÁSICO] Prepara un valor llamado periodoTexto; se reutiliza en las instrucciones siguientes.
            String periodoTexto=texto(f,"periodoIngreso");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!periodoTexto.isBlank()){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado periodos; se reu…
                List<Integer> periodos=jdbc.queryForList("SELECT id_periodo FROM dbo.periodo WHERE nombre_periodo=? OR CONVERT(varchar(20),id_periodo)=?",Integer.class,periodoTexto,periodoTexto);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(periodos.size()!=1)throw new IllegalArgumentException("Periodo de ingreso no reconocido.");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                ingresoOficial=periodos.get(0);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(carrera.isBlank()||turno==null||semestre==null)throw new IllegalArgumentException("Indica Carrera, Turno y Semestre oficiales.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado identidadOficial…
            List<Map<String,Object>> identidadOficial=jdbc.queryForList("SELECT id_estudiante,id_usuario,numero_control FROM dbo.estudiante"+bloqueo+" WHERE numero_control=? OR numero_aspirante=?",matricula,matricula);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(identidadOficial.size()>1||(!identidadOficial.isEmpty()&&!matricula.equals(String.valueOf(identidadOficial.get(0).get("numero_control")))))throw new IllegalArgumentException("Colisión con matrícula histórica; revisión institucional: "+matricula);
            // [BÁSICO] Prepara un valor llamado vinculo; se reutiliza en las instrucciones siguientes.
            Integer vinculo=identidadOficial.isEmpty()||!(identidadOficial.get(0).get("id_usuario") instanceof Number cuenta)?null:cuenta.intValue();
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            verificarCuentaPadron(matricula,correo,vinculo);
            // [BÁSICO] Prepara un valor llamado situacion; se reutiliza en las instrucciones siguientes.
            String situacion=texto(f,"situacion");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!situacion.isBlank()&&!Set.of("Activo","Registrado").contains(situacion))throw new IllegalArgumentException("Situación no habilitada para inscripción; requiere revisión institucional.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado previo; se reuti…
            List<Map<String,Object>> previo=jdbc.queryForList("SELECT * FROM dbo.sgcc_padron_aspirante"+bloqueo+" WHERE matricula=?",matricula);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!previo.isEmpty()){
                // [BÁSICO] Prepara un valor llamado anterior; se reutiliza en las instrucciones siguientes.
                Map<String,Object> anterior=previo.get(0);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(!bit(anterior.get("habilitado")))throw new IllegalArgumentException("Padrón suspendido; requiere autorización institucional: "+matricula);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(ingresoOficial!=null&&anterior.get("id_periodo_ingreso")!=null&&!ingresoOficial.equals(anterior.get("id_periodo_ingreso")))throw new IllegalArgumentException("Periodo de ingreso distinto del padrón existente; requiere revisión.");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                if(!normalNombre(nombres).equals(normalNombre(anterior.get("nombres")))||!normalNombre(paterno).equals(normalNombre(anterior.get("apellido_paterno")))||!normalNombre(materno).equals(normalNombre(anterior.get("apellido_materno")))||!correo.equalsIgnoreCase(String.valueOf(anterior.get("correo_autorizado"))))
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException("Identidad o correo distinto para matrícula "+matricula+"; revisión manual.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(!previa)jdbc.update("UPDATE dbo.sgcc_padron_aspirante SET clave_carrera=COALESCE(?,clave_carrera),codigo_genero=COALESCE(?,codigo_genero),semestre_actual=COALESCE(?,semestre_actual),id_turno=COALESCE(?,id_turno),id_periodo_ingreso=COALESCE(id_periodo_ingreso,?) WHERE matricula=?",opc(carrera),opc(genero),semestre,turno,ingresoOficial,matricula);
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                Number est=anterior.get("id_estudiante") instanceof Number n?n:identidadOficial.isEmpty()?null:(Number)identidadOficial.get(0).get("id_estudiante");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(est!=null) {
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if(identidadOficial.isEmpty()||est.intValue()!=((Number)identidadOficial.get(0).get("id_estudiante")).intValue())throw new IllegalArgumentException("Vínculo institucional inconsistente: "+matricula);
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado vinculado; se re…
                    var vinculado=jdbc.queryForList("SELECT nombreLegalEstudiante,primerApellidoLegalEstudiante,segundoApellidoLegalEstudiante,correoEstudiante,situacion_registro,id_periodo_ingreso FROM dbo.estudiante"+bloqueo+" WHERE id_estudiante=? AND numero_control=?",est.intValue(),matricula);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if(vinculado.size()!=1)throw new IllegalArgumentException("Expediente vinculado requiere revisión: "+matricula);
                    // [BÁSICO] Prepara un valor llamado v; se reutiliza en las instrucciones siguientes.
                    var v=vinculado.get(0);
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    Object ingresoPadron=anterior.get("id_periodo_ingreso")!=null?anterior.get("id_periodo_ingreso"):ingresoOficial;
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if(ingresoPadron!=null&&v.get("id_periodo_ingreso")!=null&&!ingresoPadron.equals(v.get("id_periodo_ingreso")))throw new IllegalArgumentException("Periodo de ingreso del expediente no coincide; revisión institucional: "+matricula);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                    if(!normalNombre(nombres).equals(normalNombre(v.get("nombreLegalEstudiante")))||!normalNombre(paterno).equals(normalNombre(v.get("primerApellidoLegalEstudiante")))||!normalNombre(materno).equals(normalNombre(v.get("segundoApellidoLegalEstudiante")))||(v.get("correoEstudiante")!=null&&!String.valueOf(v.get("correoEstudiante")).isBlank()&&!correo.equalsIgnoreCase(String.valueOf(v.get("correoEstudiante")))))throw new IllegalArgumentException("Identidad o correo del expediente vinculado cambió: "+matricula);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if(!"Activo".equals(v.get("situacion_registro")))throw new IllegalArgumentException("Expediente vinculado no activo; revisión institucional: "+matricula);
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado cambios; se reut…
                    int cambios=previa?1:jdbc.update("UPDATE dbo.estudiante SET id_carrera=COALESCE(?,id_carrera),id_genero=COALESCE(?,id_genero),semestre_actual=COALESCE(?,semestre_actual),id_turno=COALESCE(?,id_turno) WHERE id_estudiante=? AND numero_control=? AND situacion_registro=N'Activo'",opc(carrera),opc(genero),semestre,turno,est.intValue(),matricula);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if(cambios!=1)throw new IllegalArgumentException("Expediente vinculado no activo o matrícula modificada; revisión manual: "+matricula);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                    if(!previa&&anterior.get("id_estudiante")==null){
                        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado activa; se reuti…
                        Integer activa=vinculo==null?0:jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE id_usuario=? AND usuario_activo=1",Integer.class,vinculo);
                        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor; se reutiliza en las ins…
                        jdbc.update("UPDATE dbo.sgcc_padron_aspirante SET id_estudiante=?,utilizado_en=CASE WHEN ?=1 THEN COALESCE(utilizado_en,SYSUTCDATETIME()) ELSE utilizado_en END WHERE matricula=? AND id_estudiante IS NULL",est.intValue(),Integer.valueOf(1).equals(activa)?1:0,matricula);
                    }
                }
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                autorizados.add(Map.of("matricula",matricula)); continue;
            }
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado oficiales; se re…
            List<Map<String,Object>> oficiales=jdbc.queryForList("SELECT id_estudiante,id_usuario,id_periodo_ingreso,nombreLegalEstudiante,primerApellidoLegalEstudiante,segundoApellidoLegalEstudiante,situacion_registro,correoEstudiante,numero_control FROM dbo.estudiante"+bloqueo+" WHERE numero_control=? OR numero_aspirante=?",matricula,matricula);
            // [BÁSICO] Prepara un valor llamado existente; se reutiliza en las instrucciones siguientes.
            Integer existente=null;boolean activa=false;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!oficiales.isEmpty()){
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                if(oficiales.size()!=1||!matricula.equals(String.valueOf(oficiales.get(0).get("numero_control"))))throw new IllegalArgumentException("Expedientes ambiguos para "+matricula);
                // [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
                var e=oficiales.get(0);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(!normalNombre(nombres).equals(normalNombre(e.get("nombreLegalEstudiante")))||!normalNombre(paterno).equals(normalNombre(e.get("primerApellidoLegalEstudiante")))||!normalNombre(materno).equals(normalNombre(e.get("segundoApellidoLegalEstudiante")))||!"Activo".equals(e.get("situacion_registro")))throw new IllegalArgumentException("Expediente oficial requiere revisión: "+matricula);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                if(e.get("correoEstudiante")!=null&&!String.valueOf(e.get("correoEstudiante")).isBlank()&&!correo.equalsIgnoreCase(String.valueOf(e.get("correoEstudiante"))))throw new IllegalArgumentException("Correo distinto del expediente oficial: "+matricula+"; revisión manual.");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(e.get("id_periodo_ingreso") instanceof Number pi){if(ingresoOficial!=null&&ingresoOficial!=pi.intValue())throw new IllegalArgumentException("Periodo de ingreso distinto del expediente oficial.");ingresoOficial=pi.intValue();}
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                existente=((Number)e.get("id_estudiante")).intValue();
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(e.get("id_usuario") instanceof Number u){Integer cuenta=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE id_usuario=? AND usuario_login=? AND usuario_activo=1",Integer.class,u.intValue(),matricula);activa=cuenta!=null&&cuenta==1;}
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(!previa)jdbc.update("UPDATE dbo.estudiante SET id_carrera=COALESCE(?,id_carrera),id_genero=COALESCE(?,id_genero),semestre_actual=COALESCE(?,semestre_actual),id_turno=COALESCE(?,id_turno) WHERE id_estudiante=?",opc(carrera),opc(genero),semestre,turno,existente);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(ingresoOficial==null&&semestre!=null&&semestre>1)throw new IllegalArgumentException("Para alumnos de continuidad indica PeriodoIngreso oficial.");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            autorizados.add(Map.of("matricula",matricula,"nombres",nombres,"correo",correo));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!previa)jdbc.update("""
                INSERT dbo.sgcc_padron_aspirante(matricula,nombres,apellido_paterno,apellido_materno,
                    correo_autorizado,clave_carrera,codigo_genero,semestre_actual,id_periodo_ingreso,id_turno,autorizado_por,id_estudiante,utilizado_en)
                VALUES(?,?,?,?,?,?,?,?,?,?,?,?,CASE WHEN ?=1 THEN SYSUTCDATETIME() ELSE NULL END)
                """,matricula,nombres,opc(paterno),opc(materno),correo,opc(carrera),opc(genero),semestre,ingresoOficial==null?p.get(0):ingresoOficial,turno,actor,existente,activa?1:0);
            }catch(IllegalArgumentException ex){
                // [BÁSICO] Prepara un valor llamado mensaje; se reutiliza en las instrucciones siguientes.
                String mensaje="Fila "+linea+": "+ex.getMessage();
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(!previa)throw new IllegalArgumentException(mensaje,ex);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                errores.add(mensaje);
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(previa){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!errores.isEmpty())return ResponseEntity.badRequest().body(Map.of("mensaje","Padrón con "+errores.size()+" filas que requieren revisión.","errores",errores));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok(Map.of("mensaje","Validación de lectura superada; no se guardó ningún registro.","cantidad",autorizados.size()));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,detalle,ip_origen,fecha)
            VALUES(?,N'IMPORTAR_PADRON_ASPIRANTES',N'sgcc_padron_aspirante',?, ?,SYSDATETIME())
            """,actor,"Filas autorizadas: "+autorizados.size(),origen(req));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Padrón autorizado importado. Los aspirantes elegibles podrán inscribirse presencialmente con su matrícula durante la ventana abierta; las credenciales se emiten al cierre.","cantidad",autorizados.size()));
    }
}
