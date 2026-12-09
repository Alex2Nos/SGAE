/*
 * GUÍA SGCC UI13.39 | Servicio de Acceso, padrón y cuentas: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/RegistroLibreService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: RegistroLibreService, text, email, nombre, ip, hmac, preparado, abierto, limitarIp.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/RegistroLibreService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: text, email, nombre, ip, hmac, preparado, abierto, limitarIp, emailOcupado, telefono, clave, solicitar, confirmar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/RegistroLibreService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.autenticacion;

import jakarta.servlet.http.HttpServletRequest;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.sql.Date;
import java.sql.Timestamp;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.HexFormat;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Pattern;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * SGCC V20.20 | Autoalta sin padrón de aspirantes.
 * Vista: /vistas/acceso/index.html (#screen-autoregistro).
 * JS: /vistas/acceso/js/autoregistro.js.
 * Controller: RegistroLibreController.java; SQL: database/10_AUTORREGISTRO_SIN_PADRON_V20_20.sql.
 * La verificación del correo NO prueba que la persona es alumna del TecNM.
 * Se registra "Pendiente de validación" y la inscripción conserva estado_admision pendiente.
 * NO cambiar numero_control en el navegador: se genera un identificador técnico REG-...
 * exclusivamente en el servidor; el NoControl oficial se importa después con autorización.
 */
@Service
public class RegistroLibreService {
    private static final ZoneId CAMPUS=ZoneId.of("America/Cancun");
    private static final Pattern EMAIL=Pattern.compile("^[A-Za-z0-9._%+\\-]{1,64}@[A-Za-z0-9.-]{1,100}\\.[A-Za-z]{2,24}$");
    private static final Pattern NOMBRE=Pattern.compile("[\\p{L}\\p{M} .'’-]+");
    private static final String GENERICO="Si el registro puede continuar, recibirás ambos códigos. Revisa correo y SMS; espera al menos dos minutos antes de solicitar otros. Si ya tienes cuenta, usa recuperación de contraseña.";
    private final JdbcTemplate jdbc;
    private final SgccSmsGateway sms; // V20.28.4: verifica el teléfono también en el autorregistro ordinario.
    private final ObjectProvider<JavaMailSender> sender;
    private final String from, host, secret;
    private final SecureRandom random=new SecureRandom();
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();

    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: JdbcTemplate jdbc, SgccSmsGateway sms, ObjectProvider<JavaMailSender> sender, String from, String host, String secret.
    public RegistroLibreService(JdbcTemplate jdbc,SgccSmsGateway sms,ObjectProvider<JavaMailSender> sender,
       @Value("${sgcc.mail.from:}") String from,@Value("${spring.mail.host:}") String host,
       @Value("${sgcc.autoregistro.secret:}") String secret){
        this.jdbc=jdbc;this.sms=sms;this.sender=sender;this.from=from;this.host=host;this.secret=secret;
    }
    // GUÍA: Auxiliar de text: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> x, String key.
    private static String text(Map<String,Object> x,String key){
        Object value=x==null?null:x.get(key);return value==null?"":String.valueOf(value).trim();
    }
    // GUÍA: Auxiliar de email: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String raw.
    private static String email(String raw){
        String normalized=raw.trim().toLowerCase(Locale.ROOT);
        if(normalized.length()>180||!EMAIL.matcher(normalized).matches())
            throw new IllegalArgumentException("Introduce un correo electrónico válido.");
        return normalized;
    }
    // GUÍA: Auxiliar de nombre: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String raw, int max, boolean obligatorio.
    private static String nombre(String raw,int max,boolean obligatorio){
        if(raw.isBlank()){
            if(obligatorio)throw new IllegalArgumentException("El nombre es obligatorio.");
            return null;
        }
        if(raw.length()>max||!NOMBRE.matcher(raw).matches())
            throw new IllegalArgumentException("Revisa el nombre o los apellidos: solo letras y signos habituales.");
        return raw;
    }
    // GUÍA: Auxiliar de ip: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpServletRequest request.
    private static String ip(HttpServletRequest request){return request==null?"sin-ip":request.getRemoteAddr();}
    // GUÍA: Auxiliar de hmac: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String input.
    private byte[] hmac(String input){
        try{
            Mac mac=Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8),"HmacSHA256"));
            return mac.doFinal(input.getBytes(StandardCharsets.UTF_8));
        }catch(Exception ex){throw new IllegalStateException("No se pudo proteger el código.",ex);}
    }
    // GUÍA: Auxiliar de preparado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: boolean necesitaEnviar.
    private void preparado(boolean necesitaEnviar){
        if(secret.length()<32)throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        if(necesitaEnviar && (host.isBlank()||from.isBlank()||sender.getIfAvailable()==null))
            throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CORREO);
        if(necesitaEnviar) sms.comprobarConfiguracion(); // Nunca simular verificación SMS.

        if(!EstadoVerificacionService.esquemaListo(jdbc))
            throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.BASE);
    }
    // GUÍA: Auxiliar de abierto: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_ventana_activacion. Llama a: queryForList.
    // Entradas: boolean bloquear.
    private boolean abierto(boolean bloquear){
        // No retener un bloqueo global mientras se espera a SMTP/Twilio.
        // La confirmación sí bloquea la ventana hasta crear la cuenta.
        List<Map<String,Object>> r=jdbc.queryForList("SELECT habilitado,fecha_inicio,fecha_fin FROM dbo.sgcc_ventana_activacion "
            +(bloquear?"WITH(UPDLOCK,HOLDLOCK) ":"")+"WHERE id_ventana=1");
        if(r.isEmpty()||!Boolean.TRUE.equals(r.get(0).get("habilitado")))return false;
        LocalDate today=LocalDate.now(CAMPUS);
        return !today.isBefore(((Date)r.get(0).get("fecha_inicio")).toLocalDate())
            &&!today.isAfter(((Date)r.get(0).get("fecha_fin")).toLocalDate());
    }
    /** Comparte el limitador HMAC por IP con el antiguo autorregistro: 15 peticiones/hora.
     * V20.28.6: mantener límites hasta diseñar protección antiabuso para redes compartidas. */
    // GUÍA: Auxiliar de limitar ip: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_autoregistro_limite_ip. Llama a: queryForList, update.
    // Entradas: HttpServletRequest request.
    private boolean limitarIp(HttpServletRequest request){
        byte[] key=hmac("ip:"+ip(request));
        List<Map<String,Object>> rows=jdbc.queryForList("""
            SELECT inicio_hora,solicitudes FROM dbo.sgcc_autoregistro_limite_ip WITH(UPDLOCK,HOLDLOCK)
            WHERE ip_hmac=?
            """,key);
        if(rows.isEmpty()){
            jdbc.update("INSERT dbo.sgcc_autoregistro_limite_ip(ip_hmac,inicio_hora,solicitudes) VALUES(?,SYSUTCDATETIME(),1)",key);
            return true;
        }
        Timestamp inicio=(Timestamp)rows.get(0).get("inicio_hora");
        if(inicio.toInstant().isBefore(Instant.now().minusSeconds(3600))){
            jdbc.update("UPDATE dbo.sgcc_autoregistro_limite_ip SET inicio_hora=SYSUTCDATETIME(),solicitudes=1 WHERE ip_hmac=?",key);
            return true;
        }
        if(((Number)rows.get(0).get("solicitudes")).intValue()>=15)return false;
        jdbc.update("UPDATE dbo.sgcc_autoregistro_limite_ip SET solicitudes=solicitudes+1 WHERE ip_hmac=?",key);
        return true;
    }
    // GUÍA: Auxiliar de email ocupado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante, sgcc_usuario_recuperacion, sgcc_padron_aspirante. Llama a: queryForObject.
    // Entradas: String correo.
    private boolean emailOcupado(String correo){
        Integer count=jdbc.queryForObject("""
            SELECT (SELECT COUNT(*) FROM dbo.estudiante WHERE LOWER(correoEstudiante)=?)
                 + (SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WHERE LOWER(correo)=?)
                 + (SELECT COUNT(*) FROM dbo.sgcc_padron_aspirante WHERE LOWER(correo_autorizado)=?)
            """,Integer.class,correo,correo,correo);
        return count!=null&&count>0;
    }
    // GUÍA: Auxiliar de telefono: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: \\+[1-9][0-9]{6,14}.
    // Entradas: String value.
    private static String telefono(String value){
        // El servidor acepta sólo E.164 (+52..., +501..., etc.); el selector de país está en el navegador.
        if(!value.matches("\\+[1-9][0-9]{6,14}"))
            throw new IllegalArgumentException("Escribe un teléfono válido con su prefijo internacional.");
        return value;
    }
    // GUÍA: Auxiliar de clave: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: (?s).*[A-Z].*, (?s).*[a-z].*, (?s).*\\d.*.
    // Entradas: String password, String correo.
    private static void clave(String password,String correo){
        if(password.length()<10||!sgcc.comun.validacion.ClaveBcrypt.longitudAdmitida(password)||!password.matches("(?s).*[A-Z].*")
            ||!password.matches("(?s).*[a-z].*")||!password.matches("(?s).*\\d.*")
            ||password.equalsIgnoreCase(correo))
            throw new IllegalArgumentException("La contraseña necesita 10 caracteres como mínimo y máximo 72 bytes UTF-8, mayúsculas, minúsculas y números.");
    }
    /** Solicitante no registrado: captura nombre y correo libre, valida catálogos activos desde SQL. */
    // V20.28.8: un fallo externo no debe revertir el contador antiabuso.
    // Se invalidan ambos códigos antes de propagar el error de proveedor.
    // GUÍA: Auxiliar de solicitar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: carrera, genero_catalogo, sgcc_autoregistro_libre.
    // Entradas: Map<String, Object> data, HttpServletRequest request.
    @Transactional(noRollbackFor=ServicioVerificacionException.class)
    public ResponseEntity<?> solicitar(Map<String,Object> data,HttpServletRequest request){
        preparado(true);
        String correo=email(text(data,"correo"));
        String celular=telefono(text(data,"telefono"));
        String nombres=nombre(text(data,"nombres"),100,true);
        String paterno=nombre(text(data,"apellidoPaterno"),80,false);
        String materno=nombre(text(data,"apellidoMaterno"),80,false);
        String carrera=text(data,"carrera"),genero=text(data,"genero");
        if(carrera.length()>30||genero.length()>30)throw new IllegalArgumentException("Catálogo inválido.");
        if(!abierto(false))return ResponseEntity.status(403).body(Map.of("mensaje","La inscripción ordinaria está cerrada."));
        if(!limitarIp(request))return ResponseEntity.status(429).body(Map.of("mensaje","Demasiadas solicitudes. Intenta más tarde."));
        if(emailOcupado(correo))return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        if(!carrera.isBlank()){
            Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.carrera WHERE clave_carrera=? AND carrera_activa=1",Integer.class,carrera);
            if(existe==null||existe!=1)throw new IllegalArgumentException("Selecciona una carrera vigente.");
        }
        if(!genero.isBlank()){
            Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.genero_catalogo WHERE codigo=? AND activo=1",Integer.class,genero);
            if(existe==null||existe!=1)throw new IllegalArgumentException("Selecciona un género del catálogo.");
        }
        List<Map<String,Object>> prev=jdbc.queryForList("""
            SELECT creado_en,envios_dia,consumido FROM dbo.sgcc_autoregistro_libre WITH(UPDLOCK,HOLDLOCK)
            WHERE correo=?
            """,correo);
        if(!prev.isEmpty()){
            Map<String,Object> p=prev.get(0);
            if(Boolean.TRUE.equals(p.get("consumido")))return ResponseEntity.ok(Map.of("mensaje",GENERICO));
            Instant fecha=((Timestamp)p.get("creado_en")).toInstant();
            if(fecha.isAfter(Instant.now().minusSeconds(120)))return ResponseEntity.ok(Map.of("mensaje",GENERICO));
            if(fecha.isAfter(Instant.now().minusSeconds(86400))&&((Number)p.get("envios_dia")).intValue()>=5)
                return ResponseEntity.ok(Map.of("mensaje",GENERICO));
        }
        String codigo=String.format(Locale.ROOT,"%06d",random.nextInt(1_000_000));
        String smsCodigo=String.format(Locale.ROOT,"%06d",random.nextInt(1_000_000));
        byte[] digest=hmac("libre:"+correo+":"+codigo);
        byte[] smsDigest=hmac("libre-sms:"+correo+":"+smsCodigo);
        if(prev.isEmpty()){
            // Reservar un identificador técnico para la solicitud; no se crea cuenta antes del OTP.
            byte[] provisionalRandom=new byte[12];random.nextBytes(provisionalRandom);
            String provisional="REG-"+HexFormat.of().formatHex(provisionalRandom).toUpperCase(Locale.ROOT);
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
        SimpleMailMessage m=new SimpleMailMessage();m.setFrom(from);m.setTo(correo);
        m.setSubject("SGCC · Verificación de correo electrónico");
        m.setText("""
            SGCC · Verificación de correo electrónico

            Hemos recibido una solicitud de activación de cuenta para el
            Sistema de Gestión de Créditos Complementarios.

            Tu código de verificación es:

                %s

            Vigencia: 10 minutos.

            Si no solicitaste esta activación, ignora este mensaje. Tu cuenta
            no se activará hasta que se confirme el código.

            Importante: este código confirma que tienes acceso a este correo,
            pero no demuestra por sí solo que eres estudiante del TecNM.
            Tu identidad y NoControl quedarán pendientes de validación institucional.

            —
            Sistema de Gestión de Créditos Complementarios (SGCC)
            Este es un mensaje automático, no respondas a este correo.
            """.formatted(codigo));
        try {
            try{sender.getObject().send(m);}
            catch(RuntimeException ex){throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CORREO);}
            sms.enviar(celular,"SGCC: codigo de verificacion del telefono "+smsCodigo+". Vigente 10 minutos. No lo compartas.");
        } catch(ServicioVerificacionException ex) {
            // El correo pudo haberse enviado aunque fallara SMS: ninguno debe ser utilizable.
            // Conservar creado_en/envios_dia y límite IP evita reintentos ilimitados.
            jdbc.update("UPDATE dbo.sgcc_autoregistro_libre SET vence_en=SYSUTCDATETIME() WHERE correo=? AND consumido=0",correo);
            throw ex;
        }
        return ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of(
            "mensaje",GENERICO));
    }

    /** Confirma correo y teléfono, crea usuario + estudiante provisional en una transacción, SIN matrícula oficial. */
    // GUÍA: Operación de confirmar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_autoregistro_libre, rol, usuario, estudiante, periodo, sgcc_usuario_recuperacion, sgcc_telefono_verificado, auditoria.
    // Entradas: Map<String, Object> data, HttpServletRequest request.
    @Transactional
    public ResponseEntity<?> confirmar(Map<String,Object> data,HttpServletRequest request){
        preparado(false);
        String correo=email(text(data,"correo")),codigo=text(data,"codigo"),smsCodigo=text(data,"codigoSms"),password=data!=null&&data.get("contrasena") instanceof String p?p:"";
        if(!codigo.matches("[0-9]{6}")||!smsCodigo.matches("[0-9]{6}"))
            throw new IllegalArgumentException("Los dos códigos deben tener seis dígitos.");
        clave(password,correo);
        if(!abierto(true))return ResponseEntity.status(403).body(Map.of("mensaje","La inscripción ordinaria está cerrada."));
        if(!limitarIp(request))return ResponseEntity.status(429).body(Map.of("mensaje","Demasiados intentos. Intenta más tarde."));
        List<Map<String,Object>> rows=jdbc.queryForList("""
            SELECT correo,codigo_hmac,intentos,codigo_sms_hmac,intentos_sms,telefono,consumido,
                 CASE WHEN vence_en>SYSUTCDATETIME() THEN 1 ELSE 0 END AS vigente,
                 nombres,apellido_paterno,apellido_materno,clave_carrera,codigo_genero,identificador_provisional
            FROM dbo.sgcc_autoregistro_libre WITH(UPDLOCK,HOLDLOCK) WHERE correo=?
            """,correo);
        if(rows.size()!=1)return ResponseEntity.status(401).body(Map.of("mensaje","Código inválido o caducado."));
        Map<String,Object> r=rows.get(0);
        if(Boolean.TRUE.equals(r.get("consumido")))return ResponseEntity.status(409).body(Map.of("mensaje","Esta solicitud ya fue utilizada."));
        boolean emailOk=((Number)r.get("intentos")).intValue()<5 && ((Number)r.get("vigente")).intValue()==1
            && MessageDigest.isEqual((byte[])r.get("codigo_hmac"),hmac("libre:"+correo+":"+codigo));
        boolean smsOk=((Number)r.get("intentos_sms")).intValue()<5 && ((Number)r.get("vigente")).intValue()==1
            && r.get("codigo_sms_hmac") instanceof byte[] hashSms
            && MessageDigest.isEqual(hashSms,hmac("libre-sms:"+correo+":"+smsCodigo));
        if(!emailOk||!smsOk){
            // Incrementar únicamente los intentos incorrectos, sin indicar qué factor falló.
            jdbc.update("""
                UPDATE dbo.sgcc_autoregistro_libre SET
                intentos=CASE WHEN ?=0 AND intentos<5 THEN intentos+1 ELSE intentos END,
                intentos_sms=CASE WHEN ?=0 AND intentos_sms<5 THEN intentos_sms+1 ELSE intentos_sms END
                WHERE correo=?
                """,emailOk?1:0,smsOk?1:0,correo);
            return ResponseEntity.status(401).body(Map.of("mensaje","Código incorrecto, vencido o demasiados intentos."));
        }
        if(emailOcupado(correo))return ResponseEntity.status(409).body(Map.of("mensaje","El correo ya está vinculado a una cuenta. Usa recuperación de contraseña."));
        Integer rol=jdbc.queryForObject("SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante' AND rol_activo=1",Integer.class);
        if(rol==null)throw new IllegalStateException("No existe el rol Estudiante activo.");
        // Identificador reservado al solicitar; NO es matrícula ni NoControl institucional.
        String temporal=String.valueOf(r.get("identificador_provisional"));
        if(!temporal.matches("REG-[0-9A-F]{24}"))
            throw new IllegalStateException("Identificador provisional inválido. Solicita soporte.");
        Integer uid=jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,usuario_activo,fecha_creacion)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES(?,?,?,0,1,SYSDATETIME());
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Integer.class,rol,temporal,bcrypt.encode(password));
        // Guardar numero_control provisional porque SGCC_DB lo declara NOT NULL, no dar significado oficial.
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
        jdbc.update("""
            INSERT dbo.sgcc_usuario_recuperacion(id_usuario,correo,metodo,verificado,version_credencial,fecha_actualizacion)
            VALUES(?,?,'CODIGO',1,0,SYSUTCDATETIME())
            """,uid,correo);
        jdbc.update("INSERT dbo.sgcc_telefono_verificado(id_usuario,telefono) VALUES(?,?)",uid,r.get("telefono"));
        jdbc.update("""
            UPDATE dbo.sgcc_autoregistro_libre SET consumido=1,id_estudiante=?,identificador_provisional=?
            WHERE correo=? AND consumido=0
            """,estudiante,temporal,correo);
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,ip_origen,fecha)
            VALUES(?,N'AUTOREGISTRO_LIBRE',N'estudiante',?,N'Cuenta provisional: correo y telefono confirmados; identidad institucional pendiente.',?,SYSDATETIME())
            """,uid,String.valueOf(estudiante),ip(request));
        return ResponseEntity.ok().header("Cache-Control","no-store")
            .body(Map.of("mensaje","Cuenta provisional creada con correo y teléfono confirmados. Ya puedes entrar e inscribirte; tu número oficial está pendiente.","usuario",temporal));
    }
}
