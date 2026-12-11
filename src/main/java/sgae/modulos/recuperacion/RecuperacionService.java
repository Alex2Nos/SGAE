// [BÁSICO] Código de Java / recuperacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/recuperacion/RecuperacionService.java.md
package sgae.modulos.recuperacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.nio.charset.StandardCharsets;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.MessageDigest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.SecureRandom;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Locale;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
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
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mail.SimpleMailMessage;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mail.MailAuthenticationException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.ServicioVerificacionException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static sgae.modulos.autenticacion.ServicioVerificacionException.Motivo.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mail.javamail.JavaMailSender;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;

// [BÁSICO] Clase RecuperacionService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class RecuperacionService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(RecuperacionService.class);
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final ObjectProvider<JavaMailSender> mail;
    // [BÁSICO] Prepara un valor llamado remitente; se reutiliza en las instrucciones siguientes.
    private final String remitente, publicUrl, secreto, smtpHost;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final BCryptPasswordEncoder encoder=new BCryptPasswordEncoder();
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SecureRandom rnd=new SecureRandom();
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern CORREO=Pattern.compile("^[A-Za-z0-9._%+\\-]{1,64}@[A-Za-z0-9.-]{1,180}\\.[A-Za-z]{2,24}$");
    // [BÁSICO] Prepara un valor llamado GENERICO; se reutiliza en las instrucciones siguientes.
    private static final String GENERICO="Si existe una cuenta activa con ese usuario o correo verificado, recibirás un código de recuperación. Revisa también correo no deseado.";
    // [BÁSICO] Función/método nuevoCodigo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado nuevoCodigo; se reutiliza en las instrucciones siguientes.
    private String nuevoCodigo(){return String.format(Locale.ROOT,"%06d",rnd.nextInt(1_000_000));}
    // [BÁSICO] Función/método verificado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado verificado; se reutiliza en las instrucciones siguientes.
    private static boolean verificado(Object valor){return Boolean.TRUE.equals(valor)||(valor instanceof Number n&&n.intValue()==1);}
    // [BÁSICO] Función/método idSesion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado idSesion; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static int idSesion(HttpSession sesion){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(sesion==null||!(sesion.getAttribute("userId") instanceof Number n))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Debes iniciar sesión para verificar tu correo.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n.intValue();
    }
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public RecuperacionService(JdbcTemplate jdbc,ObjectProvider<JavaMailSender> mail,
            // [BÁSICO] Prepara un valor llamado remitente; se reutiliza en las instrucciones siguientes.
            @Value("${sgae.mail.from:}") String remitente,
            // [BÁSICO] Prepara un valor llamado smtpHost; se reutiliza en las instrucciones siguientes.
            @Value("${spring.mail.host:}") String smtpHost,
            // [BÁSICO] Prepara un valor llamado publicUrl; se reutiliza en las instrucciones siguientes.
            @Value("${sgae.public-url:http://localhost:8082}") String publicUrl,
            // [BÁSICO] Prepara un valor llamado secreto; se reutiliza en las instrucciones siguientes.
            @Value("${sgae.recovery.secret:}") String secreto) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.jdbc=jdbc;this.mail=mail;this.remitente=remitente;this.smtpHost=smtpHost;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.publicUrl=publicUrl.replaceAll("/+$", "");this.secreto=secreto;
    }
    // [BÁSICO] Función/método smtpListo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private void smtpListo() {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(smtpHost.isBlank() || mail.getIfAvailable()==null || remitente.isBlank())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new ServicioVerificacionException(REC_SMTP_CONFIG);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!publicUrl.startsWith("https://") && !publicUrl.startsWith("http://localhost:") && !publicUrl.startsWith("http://127.0.0.1:"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new ServicioVerificacionException(REC_URL);
    }
    // [BÁSICO] Función/método normalizarCorreo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado normalizarCorreo; se reutiliza en las instrucciones siguientes.
    public String normalizarCorreo(String correo) {
        // [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        String n=correo==null?"":correo.trim().toLowerCase(Locale.ROOT);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(n.length()>254||!CORREO.matcher(n).matches())throw new IllegalArgumentException("El correo electrónico no tiene un formato válido.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n;
    }
    // [BÁSICO] Función/método validarMetodo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validarMetodo; se reutiliza en las instrucciones siguientes.
    public String validarMetodo(String metodo) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!"ENLACE".equals(metodo)&&!"CODIGO".equals(metodo))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Selecciona enlace o código por correo.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(secreto.length()<32)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new ServicioVerificacionException(REC_SECRETO);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "CODIGO";
    }
    // [BÁSICO] Función/método enviar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado enviar; se reutiliza en las instrucciones siguientes.
    private void enviar(String correo,String asunto,String cuerpo) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        smtpListo();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        SimpleMailMessage msg=new SimpleMailMessage();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        msg.setFrom(remitente);msg.setTo(correo);msg.setSubject(asunto);msg.setText(cuerpo);
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{mail.getIfAvailable().send(msg);}catch(MailAuthenticationException ex){
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new ServicioVerificacionException(REC_SMTP_AUTH);
        }catch(Exception ex){
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new ServicioVerificacionException(REC_SMTP_ENVIO);
        }
    }
    // [BÁSICO] Función/método sha256: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado sha256; se reutiliza en la…
    private static byte[] sha256(String s){try{return MessageDigest.getInstance("SHA-256").digest(s.getBytes(StandardCharsets.UTF_8));}
        catch(Exception e){throw new IllegalStateException("SHA-256 no disponible.",e);}}
    // [BÁSICO] Función/método hashCodigo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado hashCodigo; se reutiliza en las instrucciones siguientes.
    private byte[] hashCodigo(int id,String codigo){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{Mac mac=Mac.getInstance("HmacSHA256");mac.init(new SecretKeySpec(secreto.getBytes(StandardCharsets.UTF_8),"HmacSHA256"));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return mac.doFinal((id+":"+codigo).getBytes(StandardCharsets.UTF_8));
        }catch(Exception e){throw new IllegalStateException("No se pudo verificar el código.",e);}
    }
    // [BÁSICO] Función/método string: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado string; se reutiliza en las instrucciones siguientes.
    private static String string(Object o){return o==null?"":String.valueOf(o);}

    // [BÁSICO] Función/método configurar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public void configurar(int id,String correo,String metodo) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        smtpListo();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        guardarConfiguracion(id,normalizarCorreo(correo),validarMetodo(metodo),true);
    }
    // [BÁSICO] Función/método configurarPendienteAlta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public void configurarPendienteAlta(int id,String correo,String metodo) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!"CODIGO".equals(metodo)&&!"ENLACE".equals(metodo))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Selecciona enlace o código por correo.");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        guardarConfiguracion(id,normalizarCorreo(correo),"CODIGO",false);
    }
    // [BÁSICO] Función/método guardarConfiguracion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado guardarConfiguracion; se reutiliza en las instrucciones siguientes.
    private void guardarConfiguracion(int id,String normal,String modo,boolean enviarAhora) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado otros; se reutiliza en las instrucciones siguientes.
        Integer otros=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE LOWER(correo)=? AND id_usuario<>? AND verificado=1
            """,Integer.class,normal,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(otros!=null&&otros>0)throw new IllegalArgumentException("Este correo ya está verificado en otra cuenta. Solicita revisión institucional.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado prev; se reutili…
        List<Map<String,Object>> prev=jdbc.queryForList("SELECT correo,verificado FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!enviarAhora && !prev.isEmpty())throw new IllegalArgumentException("Esta opción solo se permite al crear una cuenta nueva.");
        // [BÁSICO] Prepara un valor llamado mismo; se reutiliza en las instrucciones siguientes.
        boolean mismo=!prev.isEmpty()&&normal.equalsIgnoreCase(string(prev.get(0).get("correo")));
        // [BÁSICO] Prepara un valor llamado yaVerificado; se reutiliza en las instrucciones siguientes.
        boolean yaVerificado=mismo&&verificado(prev.get(0).get("verificado"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(prev.isEmpty())jdbc.update("INSERT INTO dbo.sgcc_usuario_recuperacion(id_usuario,correo,metodo,verificado) VALUES(?,?,?,0)",id,normal,modo);
        else jdbc.update("""
            UPDATE dbo.sgcc_usuario_recuperacion
            SET correo=?,metodo=?,verificado=?,fecha_actualizacion=SYSUTCDATETIME() WHERE id_usuario=?
            """,normal,modo,yaVerificado,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!mismo && !prev.isEmpty()) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND usado=0",id);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?",id);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(enviarAhora&&!yaVerificado)enviarVerificacion(id,normal,!mismo);
    }
    // [BÁSICO] Función/método enviarVerificacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado enviarVerificacion; se reutiliza en las instrucciones siguientes.
    private void enviarVerificacion(int id,String correo,boolean correoCambiado) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(secreto.length()<32)throw new ServicioVerificacionException(REC_SECRETO);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado recientes; se reutiliza en las instrucciones siguientes.
        Integer recientes=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_token_recuperacion
            WHERE id_usuario=? AND tipo='VERIFICACION' AND creado>DATEADD(MINUTE,-2,SYSUTCDATETIME())
            """,Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(recientes!=null&&recientes>0&&!correoCambiado)throw new IllegalArgumentException("Ya se solicitó un código recientemente. Espera dos minutos antes de solicitar otro; revisa correo no deseado.");  
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cantidad; se reutiliza en las instrucciones siguientes.
        Integer cantidad=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_token_recuperacion
            WHERE id_usuario=? AND tipo='VERIFICACION' AND creado>DATEADD(HOUR,-1,SYSUTCDATETIME())
            """,Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(cantidad!=null&&cantidad>=5)throw new IllegalArgumentException("Se alcanzó el límite de códigos de verificación. Intenta más tarde.");
        // [BÁSICO] Prepara un valor llamado codigo; se reutiliza en las instrucciones siguientes.
        String codigo=nuevoCodigo();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND tipo='VERIFICACION' AND usado=0",id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
          INSERT INTO dbo.sgcc_token_recuperacion(id_usuario,tipo,token_hash,expira)
          VALUES(?,'VERIFICACION',?,DATEADD(MINUTE,10,SYSUTCDATETIME()))
          """,id,hashCodigo(id,"VERIFICACION:"+codigo));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        enviar(correo,"SGAE · Verificación de correo electrónico","""
            SGAE · Verificación de correo electrónico

            Hemos recibido una solicitud para verificar el correo asociado a tu cuenta del
            Sistema de Gestión de Actividades Extraescolares.

            Tu código de verificación es:

                %s

            Vigencia: 10 minutos.

            Si no solicitaste esta verificación, ignora este mensaje. Tu correo no quedará
            verificado hasta que ingreses el código desde tu sesión de SGAE.

            Importante: este código demuestra acceso al correo, pero no por sí solo
            la identidad o titularidad de una matrícula. La cuenta requiere credenciales
            y, cuando corresponda, validación institucional del TecNM.

            —
            Sistema de Gestión de Actividades Extraescolares (SGAE)
            Este es un mensaje automático, no respondas a este correo.
            """.formatted(codigo));
    }

    // [BÁSICO] Función/método miCorreo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> miCorreo(HttpSession sesion) {
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        int id=idSesion(sesion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> r=jdbc.queryForList("""
            SELECT rec.correo,rec.verificado FROM dbo.usuario u
            LEFT JOIN dbo.sgcc_usuario_recuperacion rec ON rec.id_usuario=u.id_usuario
            WHERE u.id_usuario=? AND u.usuario_activo=1
            """,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(r.isEmpty())return ResponseEntity.status(401).body(Map.of("mensaje","Cuenta no disponible."));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("correo",string(r.get(0).get("correo")),
            "verificado",verificado(r.get(0).get("verificado"))));
    }
    // [BÁSICO] Función/método configurarPropio: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> configurarPropio(HttpSession sesion,String correo,String claveActual) {
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        int id=idSesion(sesion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado actual; se reuti…
        String actual=jdbc.query("SELECT contrasena_hash FROM dbo.usuario WHERE id_usuario=? AND usuario_activo=1",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs->rs.next()?rs.getString(1):null,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(actual==null||claveActual==null||!encoder.matches(claveActual,actual))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(403).body(Map.of("mensaje","La contraseña actual no es correcta."));
        // [BÁSICO] Prepara un valor llamado normal; se reutiliza en las instrucciones siguientes.
        String normal=normalizarCorreo(correo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado actualCorreo; se…
        List<Map<String,Object>> actualCorreo=jdbc.queryForList("SELECT correo,verificado FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!actualCorreo.isEmpty()&&normal.equalsIgnoreCase(string(actualCorreo.get(0).get("correo")))
                && verificado(actualCorreo.get(0).get("verificado")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok(Map.of("mensaje","Este correo ya está verificado. Puedes usarlo para recuperar tu contraseña."));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        configurar(id,normal,"CODIGO");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado version; se reut…
        Integer version=jdbc.queryForObject("SELECT version_credencial FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(version!=null)sesion.setAttribute("credVersion",version);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","El servidor de correo aceptó el envío del código de seis dígitos. Revisa tu bandeja y correo no deseado; confírmalo aquí para habilitar la recuperación."));
    }
    // [BÁSICO] Función/método confirmarCorreo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> confirmarCorreo(HttpSession sesion,String codigo) {
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        int id=idSesion(sesion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(codigo==null||!codigo.matches("\\d{6}"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","Escribe un código de seis dígitos."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cuentas; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> cuentas=jdbc.queryForList("""
            SELECT correo,verificado FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_usuario=?
            """,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cuentas.isEmpty())return ResponseEntity.status(409).body(Map.of("mensaje","Primero configura tu correo."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(verificado(cuentas.get(0).get("verificado")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok(Map.of("mensaje","El correo ya está verificado."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado t; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> t=jdbc.queryForList("""
            SELECT TOP(1) id_token,token_hash FROM dbo.sgcc_token_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_usuario=? AND tipo='VERIFICACION' AND usado=0
              AND expira>SYSUTCDATETIME() AND intentos<5
            ORDER BY creado DESC,id_token DESC
            """,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(t.isEmpty())return ResponseEntity.badRequest().body(Map.of("mensaje","Código vencido o agotado; solicita uno nuevo."));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long idToken=((Number)t.get(0).get("id_token")).longValue();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!MessageDigest.isEqual((byte[])t.get(0).get("token_hash"),hashCodigo(id,"VERIFICACION:"+codigo))){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET intentos=intentos+1 WHERE id_token=? AND intentos<5",idToken);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","Código incorrecto o agotado."));
        }
        // [BÁSICO] Prepara un valor llamado correo; se reutiliza en las instrucciones siguientes.
        String correo=string(cuentas.get(0).get("correo"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado duplicado; se reutiliza en las instrucciones siguientes.
        Integer duplicado=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE LOWER(correo)=? AND verificado=1 AND id_usuario<>?
            """,Integer.class,correo.toLowerCase(Locale.ROOT),id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(duplicado!=null&&duplicado>0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","Correo asociado a otra cuenta. Solicita revisión institucional."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if("alumno".equals(sesion.getAttribute("role"))) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado enOtroExpediente; se reutiliza en las instrucciones siguientes.
            Integer enOtroExpediente=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK)
                WHERE LOWER(correoEstudiante)=? AND (id_usuario IS NULL OR id_usuario<>?)
                """,Integer.class,correo.toLowerCase(Locale.ROOT),id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(enOtroExpediente!=null&&enOtroExpediente>0)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(409).body(Map.of("mensaje","Ese correo ya aparece en otro expediente; solicita revisión institucional."));
        }

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_token=? AND usado=0 AND intentos<5 AND expira>SYSUTCDATETIME()",idToken)!=1)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","Código utilizado; vuelve a solicitarlo."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET verificado=1,metodo='CODIGO',fecha_actualizacion=SYSUTCDATETIME() WHERE id_usuario=?",id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if("alumno".equals(sesion.getAttribute("role"))) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.estudiante SET correoEstudiante=? WHERE id_usuario=?",correo,id);
        }

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND tipo='VERIFICACION'",id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
            VALUES(?,N'CORREO_VERIFICADO',N'sgcc_usuario_recuperacion',?,N'Verificación de correo mediante código de 6 dígitos',SYSDATETIME())
            """,id,String.valueOf(id));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Correo verificado. Ya puedes usar ¿Olvidaste tu contraseña? con esta cuenta."));
    }

    // [BÁSICO] Función/método verificar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> verificar(String token) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.badRequest().body(Map.of("mensaje","Inicia sesión y verifica tu correo mediante el código de seis dígitos desde Mi cuenta."));
    }
    // [BÁSICO] Función/método solicitar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> solicitar(String identificador,String ip) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {smtpListo(); if(secreto.length()<32)throw new IllegalStateException("Configuración incompleta");}
        catch(IllegalStateException ex){LOG.warn("SGAE recuperación: servicio no disponible ({})", ex instanceof ServicioVerificacionException v ? v.motivo().codigo : "CONFIGURACION");return ResponseEntity.status(503).body(Map.of("mensaje","Recuperación temporalmente no disponible. Contacta a Administración."));}
        // [BÁSICO] Prepara un valor llamado quien; se reutiliza en las instrucciones siguientes.
        String quien=identificador==null?"":identificador.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(quien.length()>254)return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        // [BÁSICO] Prepara un valor llamado origen; se reutiliza en las instrucciones siguientes.
        String origen=ip==null?"":ip.length()>45?ip.substring(0,45):ip;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado peticionesIP; se reutiliza en las instrucciones siguientes.
        Integer peticionesIP=jdbc.queryForObject("""
           SELECT COUNT(*) FROM dbo.sgcc_token_recuperacion WITH(UPDLOCK,HOLDLOCK)
           WHERE tipo='RECUPERACION' AND ip_solicitud=? AND creado>DATEADD(HOUR,-1,SYSUTCDATETIME())
           """,Integer.class,origen);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(peticionesIP!=null&&peticionesIP>=12)return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado u; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> u=jdbc.queryForList("""
          SELECT u.id_usuario,rec.correo,rec.metodo
          FROM dbo.usuario u JOIN dbo.sgcc_usuario_recuperacion rec ON rec.id_usuario=u.id_usuario
          JOIN dbo.rol rol ON rol.id_rol=u.id_rol
          WHERE (u.usuario_login=? OR rec.correo=?) AND u.usuario_activo=1 AND rol.rol_activo=1 AND rec.verificado=1
          """,quien,quien.toLowerCase(Locale.ROOT));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(u.size()!=1){LOG.info("SGAE recuperación: solicitud sin cuenta activa y correo verificado inequívoco");return ResponseEntity.ok(Map.of("mensaje",GENERICO));}
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        int id=((Number)u.get(0).get("id_usuario")).intValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado dueno; se reutiliza en las instrucciones siguientes.
        Integer dueno=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion
            WHERE LOWER(correo)=? AND verificado=1
            """,Integer.class,string(u.get(0).get("correo")).toLowerCase(Locale.ROOT));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(dueno==null||dueno!=1)return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado peticiones; se reutiliza en las instrucciones siguientes.
        Integer peticiones=jdbc.queryForObject("""
          SELECT COUNT(*) FROM dbo.sgcc_token_recuperacion WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?
             AND tipo='RECUPERACION' AND creado>DATEADD(HOUR,-1,SYSUTCDATETIME())
          """,Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(peticiones!=null&&peticiones>=3)return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado recientes; se reutiliza en las instrucciones siguientes.
        Integer recientes=jdbc.queryForObject("""
           SELECT COUNT(*) FROM dbo.sgcc_token_recuperacion WHERE id_usuario=?
             AND tipo='RECUPERACION' AND creado>DATEADD(MINUTE,-2,SYSUTCDATETIME())
          """,Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(recientes!=null&&recientes>0){LOG.info("SGAE recuperación: solicitud limitada por intervalo de reenvío");return ResponseEntity.ok(Map.of("mensaje",GENERICO));}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(secreto.length()<32)throw new ServicioVerificacionException(REC_SECRETO);
        // [BÁSICO] Prepara un valor llamado codigo; se reutiliza en las instrucciones siguientes.
        String codigo=nuevoCodigo();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND tipo='RECUPERACION' AND usado=0",id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
          INSERT INTO dbo.sgcc_token_recuperacion(id_usuario,tipo,token_hash,expira,ip_solicitud)
          VALUES(?,'RECUPERACION',?,DATEADD(MINUTE,10,SYSUTCDATETIME()),?)
          """,id,hashCodigo(id,codigo),origen);
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            enviar(string(u.get(0).get("correo")),"SGAE · Recuperación de contraseña","""
                SGAE · Recuperación de contraseña

                Hemos recibido una solicitud para restablecer la contraseña de tu cuenta
                en el Sistema de Gestión de Actividades Extraescolares.

                Tu código de recuperación es:

                    %s

                Vigencia: 10 minutos.

                Si no solicitaste este cambio, ignora el mensaje. Tu contraseña no se
                cambiará hasta confirmar el código y establecer una contraseña nueva.

                El código confirma acceso al correo verificado; no sustituye la
                validación de identidad institucional del TecNM.

                —
                Sistema de Gestión de Actividades Extraescolares (SGAE)
                Este es un mensaje automático, no respondas a este correo.
                """.formatted(codigo));
        } catch(RuntimeException e) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND tipo='RECUPERACION' AND usado=0",id);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            LOG.warn("SGAE recuperación: envío fallido ({})", e instanceof ServicioVerificacionException v ? v.motivo().codigo : "ERROR_INTERNO");
            // No revelar por el error SMTP si el usuario/correo existía.
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje",GENERICO));
    }
    // [BÁSICO] Función/método restablecer: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> restablecer(String identificador,String token,String codigo,String nueva) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(nueva==null||nueva.length()<10||!sgae.comun.validacion.ClaveBcrypt.longitudAdmitida(nueva)||!nueva.matches("(?s).*[A-Za-z].*")||!nueva.matches("(?s).*\\d.*"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","La contraseña necesita 10 caracteres como mínimo y 72 bytes UTF-8 como máximo, al menos una letra y un número."));
        // [BÁSICO] Prepara un valor llamado validos; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> validos;
        // [BÁSICO] Prepara un valor llamado selector; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String selector=token==null?"":token.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!selector.isBlank()){
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","Solicita un código de seis dígitos por correo para recuperar tu contraseña."));
        }else{
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(codigo==null||!codigo.matches("\\d{6}")||identificador==null||identificador.isBlank())
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.badRequest().body(Map.of("mensaje","Introduce el usuario y el código de seis dígitos."));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado identidades; se reutiliza en las instrucciones siguientes.
            var identidades=jdbc.queryForList("""
                SELECT u.id_usuario FROM dbo.usuario u JOIN dbo.sgcc_usuario_recuperacion r ON r.id_usuario=u.id_usuario JOIN dbo.rol rol ON rol.id_rol=u.id_rol WHERE (u.usuario_login=? OR r.correo=?) AND r.verificado=1 AND u.usuario_activo=1 AND rol.rol_activo=1
                """,identificador.trim(),identificador.trim().toLowerCase(Locale.ROOT));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(identidades.size()!=1)return ResponseEntity.badRequest().body(Map.of("mensaje","Código incorrecto, vencido o agotado."));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            validos=jdbc.queryForList("""
              SELECT TOP(1) t.id_token,t.id_usuario,t.token_hash FROM dbo.sgcc_token_recuperacion t WITH(UPDLOCK,HOLDLOCK)
              JOIN dbo.sgcc_usuario_recuperacion r ON r.id_usuario=t.id_usuario
              JOIN dbo.usuario u ON u.id_usuario=t.id_usuario
              JOIN dbo.rol rol ON rol.id_rol=u.id_rol
              WHERE (u.usuario_login=? OR r.correo=?) AND t.tipo='RECUPERACION'
                AND t.usado=0 AND t.expira>SYSUTCDATETIME() AND t.intentos<5
                AND r.verificado=1 AND u.usuario_activo=1 AND rol.rol_activo=1
                AND (SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion rr WHERE LOWER(rr.correo)=LOWER(r.correo) AND rr.verificado=1)=1
              ORDER BY t.creado DESC,t.id_token DESC
              """,identificador.trim(),identificador.trim().toLowerCase(Locale.ROOT));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!validos.isEmpty()){
                // [BÁSICO] Prepara un valor llamado fila; se reutiliza en las instrucciones siguientes.
                var fila=validos.get(0);int id=((Number)fila.get("id_usuario")).intValue();
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(secreto.length()<32 || !MessageDigest.isEqual((byte[])fila.get("token_hash"),hashCodigo(id,codigo))){
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                    jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET intentos=intentos+1 WHERE id_token=? AND intentos<5",fila.get("id_token"));
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return ResponseEntity.badRequest().body(Map.of("mensaje","Código incorrecto, vencido o agotado."));
                }
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(validos.isEmpty())return ResponseEntity.badRequest().body(Map.of("mensaje","Código o enlace incorrecto, vencido o ya utilizado."));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long tokenId=((Number)validos.get(0).get("id_token")).longValue();
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        int id=((Number)validos.get(0).get("id_usuario")).intValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(jdbc.update("""
              UPDATE dbo.sgcc_token_recuperacion SET usado=1
              WHERE id_token=? AND usado=0 AND expira>SYSUTCDATETIME() AND intentos<5
              """,tokenId)!=1)return ResponseEntity.badRequest().body(Map.of("mensaje","Solicitud ya utilizada."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.usuario SET contrasena_hash=?,requiere_cambio_contrasena=0 WHERE id_usuario=?",encoder.encode(nueva),id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?",id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND tipo='RECUPERACION'",id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
          INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
          VALUES(?,N'RECUPERACION_AUTONOMA',N'usuario',?,N'Contraseña recuperada por el titular mediante correo verificado',SYSDATETIME())
          """,id,String.valueOf(id));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Contraseña actualizada. Inicia sesión nuevamente."));
    }
}
