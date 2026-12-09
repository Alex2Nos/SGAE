/*
 * GUÍA SGCC UI13.39 | Servicio de Recuperación de acceso: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/recuperacion/RecuperacionService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: nuevoCodigo, verificado, idSesion, RecuperacionService, smtpListo, normalizarCorreo, validarMetodo, enviar, sha256.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/recuperacion/RecuperacionService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: nuevoCodigo, verificado, idSesion, smtpListo, normalizarCorreo, validarMetodo, enviar, sha256, hashCodigo, string, configurar, configurarPendienteAlta, guardarConfiguracion, enviarVerificacion, miCorreo, configurarPropio, confirmarCorreo, verificar (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: F04, F05 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/recuperacion/RecuperacionService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.recuperacion;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Pattern;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import jakarta.servlet.http.HttpSession;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.MailAuthenticationException;
import sgcc.modulos.autenticacion.ServicioVerificacionException;
import static sgcc.modulos.autenticacion.ServicioVerificacionException.Motivo.*;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Tokens de un solo uso. Los tokens sin hash nunca se guardan ni se devuelven por HTTP. */
@Service
public class RecuperacionService {
    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(RecuperacionService.class);
    private final JdbcTemplate jdbc;
    private final ObjectProvider<JavaMailSender> mail;
    private final String remitente, publicUrl, secreto, smtpHost;
    private final BCryptPasswordEncoder encoder=new BCryptPasswordEncoder();
    private final SecureRandom rnd=new SecureRandom();
    private static final Pattern CORREO=Pattern.compile("^[A-Za-z0-9._%+\\-]{1,64}@[A-Za-z0-9.-]{1,180}\\.[A-Za-z]{2,24}$");
    private static final String GENERICO="Si existe una cuenta activa con ese usuario o correo verificado, recibirás un código de recuperación. Revisa también correo no deseado.";
    // GUÍA: Auxiliar de nuevo codigo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private String nuevoCodigo(){return String.format(Locale.ROOT,"%06d",rnd.nextInt(1_000_000));}
    // GUÍA: Auxiliar de verificado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object valor.
    private static boolean verificado(Object valor){return Boolean.TRUE.equals(valor)||(valor instanceof Number n&&n.intValue()==1);}
    // GUÍA: Auxiliar de identificador sesion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession sesion.
    private static int idSesion(HttpSession sesion){
        if(sesion==null||!(sesion.getAttribute("userId") instanceof Number n))
            throw new IllegalArgumentException("Debes iniciar sesión para verificar tu correo.");
        return n.intValue();
    }
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: JdbcTemplate jdbc, ObjectProvider<JavaMailSender> mail, String remitente, String smtpHost, String publicUrl, String secreto.
    public RecuperacionService(JdbcTemplate jdbc,ObjectProvider<JavaMailSender> mail,
            @Value("${sgcc.mail.from:}") String remitente,
            @Value("${spring.mail.host:}") String smtpHost,
            @Value("${sgcc.public-url:http://localhost:8082}") String publicUrl,
            @Value("${sgcc.recovery.secret:}") String secreto) {
        this.jdbc=jdbc;this.mail=mail;this.remitente=remitente;this.smtpHost=smtpHost;
        this.publicUrl=publicUrl.replaceAll("/+$", "");this.secreto=secreto;
    }
    // GUÍA: Auxiliar de smtp listo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private void smtpListo() {
        if(smtpHost.isBlank() || mail.getIfAvailable()==null || remitente.isBlank())
            throw new ServicioVerificacionException(REC_SMTP_CONFIG);
        if(!publicUrl.startsWith("https://") && !publicUrl.startsWith("http://localhost:") && !publicUrl.startsWith("http://127.0.0.1:"))
            throw new ServicioVerificacionException(REC_URL);
    }
    // GUÍA: Auxiliar de normalizar correo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String correo.
    public String normalizarCorreo(String correo) {
        String n=correo==null?"":correo.trim().toLowerCase(Locale.ROOT);
        if(n.length()>254||!CORREO.matcher(n).matches())throw new IllegalArgumentException("El correo electrónico no tiene un formato válido.");
        return n;
    }
    // GUÍA: Comprobación de validar metodo. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: String metodo.
    public String validarMetodo(String metodo) {
        if(!"ENLACE".equals(metodo)&&!"CODIGO".equals(metodo))
            throw new IllegalArgumentException("Selecciona enlace o código por correo.");
        if(secreto.length()<32)
            throw new ServicioVerificacionException(REC_SECRETO);
        // V20.14: todas las nuevas verificaciones y recuperaciones son con código.
        // ENLACE sigue aceptado como entrada para no romper integraciones anteriores.
        return "CODIGO";
    }
    // GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
    // Entradas: String correo, String asunto, String cuerpo.
    private void enviar(String correo,String asunto,String cuerpo) {
        smtpListo();
        SimpleMailMessage msg=new SimpleMailMessage();
        msg.setFrom(remitente);msg.setTo(correo);msg.setSubject(asunto);msg.setText(cuerpo);
        try{mail.getIfAvailable().send(msg);}catch(MailAuthenticationException ex){
            throw new ServicioVerificacionException(REC_SMTP_AUTH);
        }catch(Exception ex){
            throw new ServicioVerificacionException(REC_SMTP_ENVIO);
        }
    }
    // GUÍA: Auxiliar de sha256: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String s.
    private static byte[] sha256(String s){try{return MessageDigest.getInstance("SHA-256").digest(s.getBytes(StandardCharsets.UTF_8));}
        catch(Exception e){throw new IllegalStateException("SHA-256 no disponible.",e);}}
    // GUÍA: Comprobación de hash codigo. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: int id, String codigo.
    private byte[] hashCodigo(int id,String codigo){
        try{Mac mac=Mac.getInstance("HmacSHA256");mac.init(new SecretKeySpec(secreto.getBytes(StandardCharsets.UTF_8),"HmacSHA256"));
            return mac.doFinal((id+":"+codigo).getBytes(StandardCharsets.UTF_8));
        }catch(Exception e){throw new IllegalStateException("No se pudo verificar el código.",e);}
    }
    // GUÍA: Auxiliar de string: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object o.
    private static String string(Object o){return o==null?"":String.valueOf(o);}

    /** El correo se considera NO verificado hasta confirmar un código de seis dígitos en sesión. */
    // GUÍA: Auxiliar de configurar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int id, String correo, String metodo.
    @Transactional
    public void configurar(int id,String correo,String metodo) {
        smtpListo();
        guardarConfiguracion(id,normalizarCorreo(correo),validarMetodo(metodo),true);
    }
    /** UI12: alta administrativa explícita sin envío. Solo para una cuenta recién creada.
     * No verifica el correo ni genera tokens. La recuperación permanece bloqueada. */
    // GUÍA: Auxiliar de configurar pendiente alta: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int id, String correo, String metodo.
    @Transactional
    public void configurarPendienteAlta(int id,String correo,String metodo) {
        if(!"CODIGO".equals(metodo)&&!"ENLACE".equals(metodo))
            throw new IllegalArgumentException("Selecciona enlace o código por correo.");
        guardarConfiguracion(id,normalizarCorreo(correo),"CODIGO",false);
    }
    // GUÍA: Operación de guardar configuracion. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: sgcc_usuario_recuperacion, sgcc_token_recuperacion. Llama a: queryForObject, queryForList, update.
    // Entradas: int id, String normal, String modo, boolean enviarAhora.
    private void guardarConfiguracion(int id,String normal,String modo,boolean enviarAhora) {
        Integer otros=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE LOWER(correo)=? AND id_usuario<>? AND verificado=1
            """,Integer.class,normal,id);
        if(otros!=null&&otros>0)throw new IllegalArgumentException("Este correo ya está verificado en otra cuenta. Solicita revisión institucional.");
        List<Map<String,Object>> prev=jdbc.queryForList("SELECT correo,verificado FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",id);
        if(!enviarAhora && !prev.isEmpty())throw new IllegalArgumentException("Esta opción solo se permite al crear una cuenta nueva.");
        boolean mismo=!prev.isEmpty()&&normal.equalsIgnoreCase(string(prev.get(0).get("correo")));
        boolean yaVerificado=mismo&&verificado(prev.get(0).get("verificado"));
        if(prev.isEmpty())jdbc.update("INSERT INTO dbo.sgcc_usuario_recuperacion(id_usuario,correo,metodo,verificado) VALUES(?,?,?,0)",id,normal,modo);
        else jdbc.update("""
            UPDATE dbo.sgcc_usuario_recuperacion
            SET correo=?,metodo=?,verificado=?,fecha_actualizacion=SYSUTCDATETIME() WHERE id_usuario=?
            """,normal,modo,yaVerificado,id);
        // Un cambio de correo invalida todos los enlaces/códigos de recuperación
        // previos y las sesiones activas asociadas a la dirección anterior.
        if(!mismo && !prev.isEmpty()) {
            jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND usado=0",id);
            jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?",id);
        }
        if(enviarAhora&&!yaVerificado)enviarVerificacion(id,normal,!mismo);
    }
    /** Vinculación a correo: código de seis dígitos, 10 min, sesión autenticada para confirmar.
     * Enviar no prueba identidad por sí solo; exige además la contraseña de la cuenta. */
    // GUÍA: Auxiliar de enviar verificacion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_token_recuperacion. Llama a: queryForObject, update.
    // Entradas: int id, String correo, boolean correoCambiado.
    private void enviarVerificacion(int id,String correo,boolean correoCambiado) {
        if(secreto.length()<32)throw new ServicioVerificacionException(REC_SECRETO);
        Integer recientes=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_token_recuperacion
            WHERE id_usuario=? AND tipo='VERIFICACION' AND creado>DATEADD(MINUTE,-2,SYSUTCDATETIME())
            """,Integer.class,id);
        if(recientes!=null&&recientes>0&&!correoCambiado)throw new IllegalArgumentException("Ya se solicitó un código recientemente. Espera dos minutos antes de solicitar otro; revisa correo no deseado."); // UI13: no afirmar un envío nuevo si hay espera.
        Integer cantidad=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_token_recuperacion
            WHERE id_usuario=? AND tipo='VERIFICACION' AND creado>DATEADD(HOUR,-1,SYSUTCDATETIME())
            """,Integer.class,id);
        if(cantidad!=null&&cantidad>=5)throw new IllegalArgumentException("Se alcanzó el límite de códigos de verificación. Intenta más tarde.");
        String codigo=nuevoCodigo();
        jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND tipo='VERIFICACION' AND usado=0",id);
        jdbc.update("""
          INSERT INTO dbo.sgcc_token_recuperacion(id_usuario,tipo,token_hash,expira)
          VALUES(?,'VERIFICACION',?,DATEADD(MINUTE,10,SYSUTCDATETIME()))
          """,id,hashCodigo(id,"VERIFICACION:"+codigo));
        enviar(correo,"SGCC · Verificación de correo electrónico","""
            SGCC · Verificación de correo electrónico

            Hemos recibido una solicitud para verificar el correo asociado a tu cuenta del
            Sistema de Gestión de Créditos Complementarios.

            Tu código de verificación es:

                %s

            Vigencia: 10 minutos.

            Si no solicitaste esta verificación, ignora este mensaje. Tu correo no quedará
            verificado hasta que ingreses el código desde tu sesión de SGCC.

            Importante: este código demuestra acceso al correo, pero no por sí solo
            la identidad o titularidad de una matrícula. La cuenta requiere credenciales
            y, cuando corresponda, validación institucional del TecNM.

            —
            Sistema de Gestión de Créditos Complementarios (SGCC)
            Este es un mensaje automático, no respondas a este correo.
            """.formatted(codigo));
    }

    /** Consulta y actualización del correo personal disponible para TODOS los roles. */
    // GUÍA: Auxiliar de mi correo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, sgcc_usuario_recuperacion. Llama a: queryForList.
    // Entradas: HttpSession sesion.
    public ResponseEntity<?> miCorreo(HttpSession sesion) {
        int id=idSesion(sesion);
        List<Map<String,Object>> r=jdbc.queryForList("""
            SELECT rec.correo,rec.verificado FROM dbo.usuario u
            LEFT JOIN dbo.sgcc_usuario_recuperacion rec ON rec.id_usuario=u.id_usuario
            WHERE u.id_usuario=? AND u.usuario_activo=1
            """,id);
        if(r.isEmpty())return ResponseEntity.status(401).body(Map.of("mensaje","Cuenta no disponible."));
        return ResponseEntity.ok(Map.of("correo",string(r.get(0).get("correo")),
            "verificado",verificado(r.get(0).get("verificado"))));
    }
    // GUÍA: Auxiliar de configurar propio: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: usuario, sgcc_usuario_recuperacion.
    // Entradas: HttpSession sesion, String correo, String claveActual.
    @Transactional
    public ResponseEntity<?> configurarPropio(HttpSession sesion,String correo,String claveActual) {
        int id=idSesion(sesion);
        String actual=jdbc.query("SELECT contrasena_hash FROM dbo.usuario WHERE id_usuario=? AND usuario_activo=1",
            rs->rs.next()?rs.getString(1):null,id);
        if(actual==null||claveActual==null||!encoder.matches(claveActual,actual))
            return ResponseEntity.status(403).body(Map.of("mensaje","La contraseña actual no es correcta."));
        String normal=normalizarCorreo(correo);
        List<Map<String,Object>> actualCorreo=jdbc.queryForList("SELECT correo,verificado FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",id);
        if(!actualCorreo.isEmpty()&&normal.equalsIgnoreCase(string(actualCorreo.get(0).get("correo")))
                && verificado(actualCorreo.get(0).get("verificado")))
            return ResponseEntity.ok(Map.of("mensaje","Este correo ya está verificado. Puedes usarlo para recuperar tu contraseña."));
        configurar(id,normal,"CODIGO");
        Integer version=jdbc.queryForObject("SELECT version_credencial FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",Integer.class,id);
        // El cambio de correo revoca otras sesiones, pero conserva esta sesión después de comprobar la contraseña.
        if(version!=null)sesion.setAttribute("credVersion",version);
        return ResponseEntity.ok(Map.of("mensaje","El servidor de correo aceptó el envío del código de seis dígitos. Revisa tu bandeja y correo no deseado; confírmalo aquí para habilitar la recuperación."));
    }
    // GUÍA: Operación de confirmar correo. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_usuario_recuperacion, sgcc_token_recuperacion, estudiante, auditoria.
    // Entradas: HttpSession sesion, String codigo.
    @Transactional
    public ResponseEntity<?> confirmarCorreo(HttpSession sesion,String codigo) {
        int id=idSesion(sesion);
        if(codigo==null||!codigo.matches("\\d{6}"))
            return ResponseEntity.badRequest().body(Map.of("mensaje","Escribe un código de seis dígitos."));
        List<Map<String,Object>> cuentas=jdbc.queryForList("""
            SELECT correo,verificado FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_usuario=?
            """,id);
        if(cuentas.isEmpty())return ResponseEntity.status(409).body(Map.of("mensaje","Primero configura tu correo."));
        if(verificado(cuentas.get(0).get("verificado")))
            return ResponseEntity.ok(Map.of("mensaje","El correo ya está verificado."));
        List<Map<String,Object>> t=jdbc.queryForList("""
            SELECT TOP(1) id_token,token_hash FROM dbo.sgcc_token_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_usuario=? AND tipo='VERIFICACION' AND usado=0
              AND expira>SYSUTCDATETIME() AND intentos<5
            ORDER BY creado DESC,id_token DESC
            """,id);
        if(t.isEmpty())return ResponseEntity.badRequest().body(Map.of("mensaje","Código vencido o agotado; solicita uno nuevo."));
        long idToken=((Number)t.get(0).get("id_token")).longValue();
        if(!MessageDigest.isEqual((byte[])t.get(0).get("token_hash"),hashCodigo(id,"VERIFICACION:"+codigo))){
            jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET intentos=intentos+1 WHERE id_token=? AND intentos<5",idToken);
            return ResponseEntity.badRequest().body(Map.of("mensaje","Código incorrecto o agotado."));
        }
        String correo=string(cuentas.get(0).get("correo"));
        Integer duplicado=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE LOWER(correo)=? AND verificado=1 AND id_usuario<>?
            """,Integer.class,correo.toLowerCase(Locale.ROOT),id);
        if(duplicado!=null&&duplicado>0)
            return ResponseEntity.status(409).body(Map.of("mensaje","Correo asociado a otra cuenta. Solicita revisión institucional."));
        // V20.28.3: también revisar expedientes antiguos, incluso sin cuenta de recuperación.
        if("alumno".equals(sesion.getAttribute("role"))) {
            Integer enOtroExpediente=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK)
                WHERE LOWER(correoEstudiante)=? AND (id_usuario IS NULL OR id_usuario<>?)
                """,Integer.class,correo.toLowerCase(Locale.ROOT),id);
            if(enOtroExpediente!=null&&enOtroExpediente>0)
                return ResponseEntity.status(409).body(Map.of("mensaje","Ese correo ya aparece en otro expediente; solicita revisión institucional."));
        }

        if(jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_token=? AND usado=0 AND intentos<5 AND expira>SYSUTCDATETIME()",idToken)!=1)
            return ResponseEntity.status(409).body(Map.of("mensaje","Código utilizado; vuelve a solicitarlo."));
        jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET verificado=1,metodo='CODIGO',fecha_actualizacion=SYSUTCDATETIME() WHERE id_usuario=?",id);
        // SGCC V20.28.3 | El expediente académico conserva su correo anterior
        // HASTA confirmar el OTP. Nunca aceptamos un PUT directo de correoEstudiante.
        if("alumno".equals(sesion.getAttribute("role"))) {
            jdbc.update("UPDATE dbo.estudiante SET correoEstudiante=? WHERE id_usuario=?",correo,id);
        }

        jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND tipo='VERIFICACION'",id);
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
            VALUES(?,N'CORREO_VERIFICADO',N'sgcc_usuario_recuperacion',?,N'Verificación de correo mediante código de 6 dígitos',SYSDATETIME())
            """,id,String.valueOf(id));
        return ResponseEntity.ok(Map.of("mensaje","Correo verificado. Ya puedes usar ¿Olvidaste tu contraseña? con esta cuenta."));
    }

    // GUÍA: Auxiliar de verificar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: String token.
    @Transactional
    public ResponseEntity<?> verificar(String token) {
        // UI13: el titular confirma exclusivamente dentro de su sesión con OTP.
        return ResponseEntity.badRequest().body(Map.of("mensaje","Inicia sesión y verifica tu correo mediante el código de seis dígitos desde Mi cuenta."));
    }
    /** Mensaje idéntico para correos y usuarios no existentes. Restricción por cuenta e IP en BD. */
    // GUÍA: Auxiliar de solicitar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_token_recuperacion, usuario, sgcc_usuario_recuperacion, rol.
    // Entradas: String identificador, String ip.
    @Transactional
    public ResponseEntity<?> solicitar(String identificador,String ip) {
        // F05: fallo global de configuración, independiente de si existe la cuenta.
        try {smtpListo(); if(secreto.length()<32)throw new IllegalStateException("Configuración incompleta");}
        catch(IllegalStateException ex){LOG.warn("SGCC recuperación: servicio no disponible ({})", ex instanceof ServicioVerificacionException v ? v.motivo().codigo : "CONFIGURACION");return ResponseEntity.status(503).body(Map.of("mensaje","Recuperación temporalmente no disponible. Contacta a Administración."));}
        String quien=identificador==null?"":identificador.trim();
        if(quien.length()>254)return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        String origen=ip==null?"":ip.length()>45?ip.substring(0,45):ip;
        Integer peticionesIP=jdbc.queryForObject("""
           SELECT COUNT(*) FROM dbo.sgcc_token_recuperacion WITH(UPDLOCK,HOLDLOCK)
           WHERE tipo='RECUPERACION' AND ip_solicitud=? AND creado>DATEADD(HOUR,-1,SYSUTCDATETIME())
           """,Integer.class,origen);
        if(peticionesIP!=null&&peticionesIP>=12)return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        List<Map<String,Object>> u=jdbc.queryForList("""
          SELECT u.id_usuario,rec.correo,rec.metodo
          FROM dbo.usuario u JOIN dbo.sgcc_usuario_recuperacion rec ON rec.id_usuario=u.id_usuario
          JOIN dbo.rol rol ON rol.id_rol=u.id_rol
          WHERE (u.usuario_login=? OR rec.correo=?) AND u.usuario_activo=1 AND rol.rol_activo=1 AND rec.verificado=1
          """,quien,quien.toLowerCase(Locale.ROOT));
        // Correo repetido en datos históricos: no elegir una cuenta arbitrariamente.
        if(u.size()!=1){LOG.info("SGCC recuperación: solicitud sin cuenta activa y correo verificado inequívoco");return ResponseEntity.ok(Map.of("mensaje",GENERICO));}
        int id=((Number)u.get(0).get("id_usuario")).intValue();
        // En bases históricas con el mismo correo verificado en dos cuentas, se bloquea
        // el restablecimiento hasta aclarar titularidad, incluso si se conoce el usuario.
        Integer dueno=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion
            WHERE LOWER(correo)=? AND verificado=1
            """,Integer.class,string(u.get(0).get("correo")).toLowerCase(Locale.ROOT));
        if(dueno==null||dueno!=1)return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        Integer peticiones=jdbc.queryForObject("""
          SELECT COUNT(*) FROM dbo.sgcc_token_recuperacion WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?
             AND tipo='RECUPERACION' AND creado>DATEADD(HOUR,-1,SYSUTCDATETIME())
          """,Integer.class,id);
        if(peticiones!=null&&peticiones>=3)return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        Integer recientes=jdbc.queryForObject("""
           SELECT COUNT(*) FROM dbo.sgcc_token_recuperacion WHERE id_usuario=?
             AND tipo='RECUPERACION' AND creado>DATEADD(MINUTE,-2,SYSUTCDATETIME())
          """,Integer.class,id);
        if(recientes!=null&&recientes>0){LOG.info("SGCC recuperación: solicitud limitada por intervalo de reenvío");return ResponseEntity.ok(Map.of("mensaje",GENERICO));}
        // V20.14: código de 6 dígitos para cualquier rol y método previamente registrado.
        if(secreto.length()<32)throw new ServicioVerificacionException(REC_SECRETO);
        String codigo=nuevoCodigo();
        jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND tipo='RECUPERACION' AND usado=0",id);
        jdbc.update("""
          INSERT INTO dbo.sgcc_token_recuperacion(id_usuario,tipo,token_hash,expira,ip_solicitud)
          VALUES(?,'RECUPERACION',?,DATEADD(MINUTE,10,SYSUTCDATETIME()),?)
          """,id,hashCodigo(id,codigo),origen);
        try {
            enviar(string(u.get(0).get("correo")),"SGCC · Recuperación de contraseña","""
                SGCC · Recuperación de contraseña

                Hemos recibido una solicitud para restablecer la contraseña de tu cuenta
                en el Sistema de Gestión de Créditos Complementarios.

                Tu código de recuperación es:

                    %s

                Vigencia: 10 minutos.

                Si no solicitaste este cambio, ignora el mensaje. Tu contraseña no se
                cambiará hasta confirmar el código y establecer una contraseña nueva.

                El código confirma acceso al correo verificado; no sustituye la
                validación de identidad institucional del TecNM.

                —
                Sistema de Gestión de Créditos Complementarios (SGCC)
                Este es un mensaje automático, no respondas a este correo.
                """.formatted(codigo));
        } catch(RuntimeException e) {
            jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND tipo='RECUPERACION' AND usado=0",id);
            // UI13: motivo técnico fijo solo en consola, nunca dirección, código o respuesta del proveedor.
            LOG.warn("SGCC recuperación: envío fallido ({})", e instanceof ServicioVerificacionException v ? v.motivo().codigo : "ERROR_INTERNO");
            // No revelar por el error SMTP si el usuario/correo existía.
        }
        return ResponseEntity.ok(Map.of("mensaje",GENERICO));
    }
    // GUÍA: Auxiliar de restablecer: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: usuario, sgcc_usuario_recuperacion, rol, sgcc_token_recuperacion, auditoria.
    // Entradas: String identificador, String token, String codigo, String nueva.
    @Transactional
    public ResponseEntity<?> restablecer(String identificador,String token,String codigo,String nueva) {
        if(nueva==null||nueva.length()<10||!sgcc.comun.validacion.ClaveBcrypt.longitudAdmitida(nueva)||!nueva.matches("(?s).*[A-Za-z].*")||!nueva.matches("(?s).*\\d.*"))
            return ResponseEntity.badRequest().body(Map.of("mensaje","La contraseña necesita 10 caracteres como mínimo y 72 bytes UTF-8 como máximo, al menos una letra y un número."));
        List<Map<String,Object>> validos;
        String selector=token==null?"":token.trim();
        if(!selector.isBlank()){
            return ResponseEntity.badRequest().body(Map.of("mensaje","Solicita un código de seis dígitos por correo para recuperar tu contraseña."));
        }else{
            if(codigo==null||!codigo.matches("\\d{6}")||identificador==null||identificador.isBlank())
                return ResponseEntity.badRequest().body(Map.of("mensaje","Introduce el usuario y el código de seis dígitos."));
            var identidades=jdbc.queryForList("""
                SELECT u.id_usuario FROM dbo.usuario u JOIN dbo.sgcc_usuario_recuperacion r ON r.id_usuario=u.id_usuario JOIN dbo.rol rol ON rol.id_rol=u.id_rol WHERE (u.usuario_login=? OR r.correo=?) AND r.verificado=1 AND u.usuario_activo=1 AND rol.rol_activo=1
                """,identificador.trim(),identificador.trim().toLowerCase(Locale.ROOT));
            if(identidades.size()!=1)return ResponseEntity.badRequest().body(Map.of("mensaje","Código incorrecto, vencido o agotado."));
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
            if(!validos.isEmpty()){
                var fila=validos.get(0);int id=((Number)fila.get("id_usuario")).intValue();
                if(secreto.length()<32 || !MessageDigest.isEqual((byte[])fila.get("token_hash"),hashCodigo(id,codigo))){
                    jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET intentos=intentos+1 WHERE id_token=? AND intentos<5",fila.get("id_token"));
                    return ResponseEntity.badRequest().body(Map.of("mensaje","Código incorrecto, vencido o agotado."));
                }
            }
        }
        if(validos.isEmpty())return ResponseEntity.badRequest().body(Map.of("mensaje","Código o enlace incorrecto, vencido o ya utilizado."));
        long tokenId=((Number)validos.get(0).get("id_token")).longValue();
        int id=((Number)validos.get(0).get("id_usuario")).intValue();
        if(jdbc.update("""
              UPDATE dbo.sgcc_token_recuperacion SET usado=1
              WHERE id_token=? AND usado=0 AND expira>SYSUTCDATETIME() AND intentos<5
              """,tokenId)!=1)return ResponseEntity.badRequest().body(Map.of("mensaje","Solicitud ya utilizada."));
        jdbc.update("UPDATE dbo.usuario SET contrasena_hash=?,requiere_cambio_contrasena=0 WHERE id_usuario=?",encoder.encode(nueva),id);
        jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?",id);
        jdbc.update("UPDATE dbo.sgcc_token_recuperacion SET usado=1 WHERE id_usuario=? AND tipo='RECUPERACION'",id);
        jdbc.update("""
          INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
          VALUES(?,N'RECUPERACION_AUTONOMA',N'usuario',?,N'Contraseña recuperada por el titular mediante correo verificado',SYSDATETIME())
          """,id,String.valueOf(id));
        return ResponseEntity.ok(Map.of("mensaje","Contraseña actualizada. Inicia sesión nuevamente."));
    }
}
