/*
 * GUÍA SGCC UI13.39 | Gestiona autorregistro y datos del padrón institucional. Coordinar importación, validación y vínculo con el estudiante y su periodo; no añadir campos solamente al CSV si el servicio no los persiste.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/AutorregistroService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: AutorregistroService, texto, opc, nombre, bit, email, validarMatricula, listo, hmac.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AutorregistroService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: texto, opc, nombre, bit, email, validarMatricula, listo, hmac, ventana, origen, limitarIp, limitarClave, enviar, SolicitudCorreo, solicitar, sinEnvio, reservarCodigo, claveValida (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AutorregistroService.java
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
import java.security.SecureRandom;
import java.sql.Date;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.HashSet;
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
 * Inscripción autónoma: el correo solamente se envía si matrícula y correo
 * coinciden con un padrón cargado por una cuenta institucional autorizada.
 * El OTP tiene 6 dígitos, HMAC-SHA256 con clave solo del servidor y 10 min.
 * No hay contraseñas iniciales compartidas ni envíos desde JavaScript.
 */
@Service
public class AutorregistroService {
    private final JdbcTemplate jdbc;
    private final ObjectProvider<JavaMailSender> sender;
    private final String from,host,secret;
    private final int limiteIpHora;
    private final org.springframework.transaction.support.TransactionTemplate transaccion;
    private final SecureRandom random=new SecureRandom();
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();
    private static final ZoneId CAMPUS=ZoneId.of("America/Cancun");
    private static final Pattern MATRICULA=Pattern.compile("[0-9]{8}");
    private static final Pattern EMAIL=Pattern.compile("^[A-Za-z0-9._%+\\-]{1,64}@[A-Za-z0-9.-]{1,100}\\.[A-Za-z]{2,24}$");
    private static final String GENERICO="Si tu matrícula y correo están autorizados, recibirás un código de verificación. Revisa también correo no deseado.";
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    public AutorregistroService(JdbcTemplate jdbc,ObjectProvider<JavaMailSender> sender,
         @Value("${sgcc.mail.from:}") String from,@Value("${spring.mail.host:}") String host,
         @Value("${sgcc.autoregistro.secret:}") String secret,
         @Value("${sgcc.padron.limite-ip-hora:60}") int limiteIpHora,
         org.springframework.transaction.PlatformTransactionManager transactionManager) {
        this.jdbc=jdbc;this.sender=sender;this.from=from;this.host=host;this.secret=secret;this.limiteIpHora=Math.max(15,Math.min(10000,limiteIpHora));this.transaccion=new org.springframework.transaction.support.TransactionTemplate(transactionManager);
    }
    // GUÍA: Auxiliar de texto: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> m, String k.
    private static String texto(Map<String,Object> m,String k) {
        Object o=m==null?null:m.get(k); return o==null?"":String.valueOf(o).trim();
    }
    // GUÍA: Auxiliar de opc: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String s.
    private static String opc(String s){return s.isBlank()?null:s;}
    // GUÍA: Auxiliar de nombre: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: [\\p{L}\\p{M} .\.
    // Entradas: String s, int max.
    private static String nombre(String s,int max){
        if(s.length()>max||!s.matches("[\\p{L}\\p{M} .'’-]+"))throw new IllegalArgumentException("Nombre o apellidos inválidos.");
        return s;
    }
    // GUÍA: Auxiliar de bit: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object x.
    private static boolean bit(Object x){return Boolean.TRUE.equals(x)||"1".equals(String.valueOf(x));}
    // GUÍA: Auxiliar de email: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String text.
    private static String email(String text){
        String s=text.toLowerCase(Locale.ROOT);
        if(s.length()>180||!EMAIL.matcher(s).matches())throw new IllegalArgumentException("Correo electrónico inválido.");
        return s;
    }
    // GUÍA: Comprobación de validar matricula. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: String m.
    private static void validarMatricula(String m){if(!MATRICULA.matcher(m).matches())throw new IllegalArgumentException("El número de control debe contener ocho dígitos.");}
    // GUÍA: Auxiliar de listo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_padron_aspirante, sgcc_autoregistro_codigo, sgcc_autoregistro_limite_ip. Llama a: queryForObject.
    private void listo(){
        if(secret.length()<32)throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        if(host.isBlank()||from.isBlank()||sender.getIfAvailable()==null)
            throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        Integer migracion=jdbc.queryForObject("""
            SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') IS NOT NULL
               AND OBJECT_ID(N'dbo.sgcc_autoregistro_codigo',N'U') IS NOT NULL
               AND OBJECT_ID(N'dbo.sgcc_autoregistro_limite_ip',N'U') IS NOT NULL THEN 1 ELSE 0 END
            """,Integer.class);
        if(migracion==null||migracion!=1)throw new IllegalStateException("Instala primero el SQL 07_AUTOREGISTRO_CORREO_V20_13.sql.");
    }
    // GUÍA: Auxiliar de hmac: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String s.
    private byte[] hmac(String s){
        try {Mac mac=Mac.getInstance("HmacSHA256");mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8),"HmacSHA256"));
            return mac.doFinal(s.getBytes(StandardCharsets.UTF_8));
        }catch(Exception e){throw new IllegalStateException("No se pudo procesar el código de verificación.",e);}
    }
    // GUÍA: Auxiliar de ventana: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_ventana_activacion. Llama a: queryForList.
    private boolean ventana(){
        List<Map<String,Object>> r=jdbc.queryForList("""
           SELECT habilitado,fecha_inicio,fecha_fin FROM dbo.sgcc_ventana_activacion WITH(HOLDLOCK)
           WHERE id_ventana=1
           """);
        if(r.isEmpty()||!bit(r.get(0).get("habilitado")))return false;
        LocalDate hoy=LocalDate.now(CAMPUS);
        LocalDate ini=((Date)r.get(0).get("fecha_inicio")).toLocalDate();
        LocalDate fin=((Date)r.get(0).get("fecha_fin")).toLocalDate();
        return !hoy.isBefore(ini)&&!hoy.isAfter(fin);
    }
    // GUÍA: Auxiliar de origen: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpServletRequest req.
    private static String origen(HttpServletRequest req){return req==null?"sin-origen":String.valueOf(req.getRemoteAddr());}
    /** El IP se registra como HMAC; cabeceras X-Forwarded-For no confiables se ignoran. */
    // GUÍA: Auxiliar de limitar ip: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpServletRequest req.
    private boolean limitarIp(HttpServletRequest req){
        return limitarClave("ip:"+origen(req),limiteIpHora);
    }
    // Límite por identidad adicional al de red; no depende de X-Forwarded-For.
    // GUÍA: Auxiliar de limitar clave: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_autoregistro_limite_ip. Llama a: queryForList, update.
    // Entradas: String clave, int maximo.
    private boolean limitarClave(String clave,int maximo){
        byte[] ip=hmac(clave);
        List<Map<String,Object>> r=jdbc.queryForList("SELECT CASE WHEN inicio_hora<=DATEADD(HOUR,-1,SYSUTCDATETIME()) THEN 1 ELSE 0 END AS vencido,solicitudes FROM dbo.sgcc_autoregistro_limite_ip WITH(UPDLOCK,HOLDLOCK) WHERE ip_hmac=?",ip);
        if(r.isEmpty()){
            jdbc.update("INSERT dbo.sgcc_autoregistro_limite_ip(ip_hmac,inicio_hora,solicitudes) VALUES(?,SYSUTCDATETIME(),1)",ip);
            return true;
        }
        int count=((Number)r.get(0).get("solicitudes")).intValue();
        // V20.29.1: datetime2 UTC se compara en SQL, no en la zona local de Java.
        if(bit(r.get(0).get("vencido"))){
            jdbc.update("UPDATE dbo.sgcc_autoregistro_limite_ip SET inicio_hora=SYSUTCDATETIME(),solicitudes=1 WHERE ip_hmac=?",ip);
            return true;
        }
        if(count>=maximo)return false;
        jdbc.update("UPDATE dbo.sgcc_autoregistro_limite_ip SET solicitudes=solicitudes+1 WHERE ip_hmac=?",ip);
        return true;
    }
    // GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
    // Entradas: String destinatario, String codigo.
    private void enviar(String destinatario,String codigo){
        SimpleMailMessage m=new SimpleMailMessage();
        m.setFrom(from);m.setTo(destinatario);m.setSubject("SGCC · Verificación de correo electrónico");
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
            pero no demuestra por sí solo que la matrícula te pertenece. Para
            evitar suplantaciones, la matrícula se validará contra el padrón
            institucional o mediante otro mecanismo autorizado por el TecNM.

            —
            Sistema de Gestión de Créditos Complementarios (SGCC)
            Este es un mensaje automático, no respondas a este correo.
            """.formatted(codigo));
        try{sender.getIfAvailable().send(m);}
        catch(RuntimeException ex){throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CORREO);}
    }
    /** Solicitar correo: nunca devuelve si existe una matrícula, correo o cuenta. */
    private record SolicitudCorreo(ResponseEntity<?> respuesta,String correo,String codigo){}
    // GUÍA: Auxiliar de solicitar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> body, HttpServletRequest req.
    public ResponseEntity<?> solicitar(Map<String,Object> body,HttpServletRequest req){
        listo();
        // V20.29: libera bloqueos SQL antes de conectar a SMTP. Si falla, no revierte límites de seguridad.
        SolicitudCorreo solicitud=transaccion.execute(status->reservarCodigo(body,req));
        if(solicitud==null)throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.BASE);
        if(solicitud.codigo()!=null){
            try{enviar(solicitud.correo(),solicitud.codigo());}
            catch(ServicioVerificacionException ex){
                org.slf4j.LoggerFactory.getLogger(AutorregistroService.class).warn("No se entregó un código de padrón: {}",ex.motivo().codigo);
                // Misma respuesta que una matrícula no autorizada. Diagnóstico real en Administración.
            }
        }
        return solicitud.respuesta();
    }
    // GUÍA: Auxiliar de sin envio: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: ResponseEntity<?> respuesta.
    private SolicitudCorreo sinEnvio(ResponseEntity<?> respuesta){return new SolicitudCorreo(respuesta,null,null);}
    // GUÍA: Auxiliar de reservar codigo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_padron_aspirante, estudiante, usuario, sgcc_autoregistro_codigo. Llama a: queryForList, queryForObject, update.
    // Entradas: Map<String, Object> body, HttpServletRequest req.
    private SolicitudCorreo reservarCodigo(Map<String,Object> body,HttpServletRequest req){
        String matricula=texto(body,"matricula"), correo=texto(body,"correo");
        validarMatricula(matricula);correo=email(correo);
        if(!ventana())return sinEnvio(ResponseEntity.status(403).body(Map.of("mensaje","La inscripción ordinaria está cerrada.")));
        if(!limitarIp(req)||!limitarClave("matricula:solicitar:"+matricula,10))return sinEnvio(ResponseEntity.status(429).body(Map.of("mensaje","Demasiadas solicitudes. Intenta de nuevo más tarde.")));
        List<Map<String,Object>> autorizados=jdbc.queryForList("""
            SELECT matricula FROM dbo.sgcc_padron_aspirante WITH(UPDLOCK,HOLDLOCK)
            WHERE matricula=? AND correo_autorizado=? AND habilitado=1 AND utilizado_en IS NULL
            """,matricula,correo);
        if(autorizados.isEmpty())return sinEnvio(ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje",GENERICO)));
        // No enviar nuevos códigos para una cuenta ya activada (respuesta siempre genérica).
        Integer activo=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.estudiante e JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            WHERE (e.numero_control=? OR e.numero_aspirante=?) AND u.usuario_activo=1
            """,Integer.class,matricula,matricula);
        if(activo!=null&&activo>0)return sinEnvio(ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje",GENERICO)));
        List<Map<String,Object>> anteriores=jdbc.queryForList("""
            SELECT CASE WHEN creado_en>DATEADD(SECOND,-120,SYSUTCDATETIME()) THEN 1 ELSE 0 END AS reciente,
                   CASE WHEN creado_en>=DATEADD(DAY,-1,SYSUTCDATETIME()) THEN 1 ELSE 0 END AS mismoDia,envios_dia FROM dbo.sgcc_autoregistro_codigo WITH(UPDLOCK,HOLDLOCK) WHERE matricula=?
            """,matricula);
        if(!anteriores.isEmpty()){
            int veces=((Number)anteriores.get(0).get("envios_dia")).intValue();
            if(bit(anteriores.get(0).get("reciente")))return sinEnvio(ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje",GENERICO)));
            if(bit(anteriores.get(0).get("mismoDia"))&&veces>=5)
                return sinEnvio(ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje",GENERICO)));
        }
        String codigo=String.format(Locale.ROOT,"%06d",random.nextInt(1_000_000));
        byte[] hash=hmac("codigo:"+matricula+":"+correo+":"+codigo);
        if(anteriores.isEmpty())jdbc.update("""
            INSERT dbo.sgcc_autoregistro_codigo(matricula,correo,codigo_hmac,intentos,envios_dia,creado_en,vence_en,usado)
            VALUES(?,?,?,0,1,SYSUTCDATETIME(),DATEADD(MINUTE,10,SYSUTCDATETIME()),0)
            """,matricula,correo,hash);
        else jdbc.update("""
            UPDATE dbo.sgcc_autoregistro_codigo SET correo=?,codigo_hmac=?,intentos=0,
                envios_dia=CASE WHEN creado_en<DATEADD(DAY,-1,SYSUTCDATETIME()) THEN 1 ELSE envios_dia+1 END,
                creado_en=SYSUTCDATETIME(),vence_en=DATEADD(MINUTE,10,SYSUTCDATETIME()),usado=0 WHERE matricula=?
            """,correo,hash,matricula);
        return new SolicitudCorreo(ResponseEntity.ok().header("Cache-Control","no-store").body(Map.of("mensaje",GENERICO)),correo,codigo);
    }
    // GUÍA: Auxiliar de clave valida: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: (?s).*[A-Z].*, (?s).*[a-z].*, (?s).*\\d.*.
    // Entradas: String pass, String matricula.
    private static void claveValida(String pass,String matricula){
        if(pass.length()<10||!sgcc.comun.validacion.ClaveBcrypt.longitudAdmitida(pass)||!pass.matches("(?s).*[A-Z].*")
            ||!pass.matches("(?s).*[a-z].*")||!pass.matches("(?s).*\\d.*")||pass.equalsIgnoreCase(matricula))
            throw new IllegalArgumentException("La contraseña debe tener 10 caracteres como mínimo y 72 bytes UTF-8 como máximo, mayúsculas, minúsculas y números.");
    }
    // GUÍA: Auxiliar de normal nombre: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object v.
    private static String normalNombre(Object v){
        return java.text.Normalizer.normalize(v==null?"":String.valueOf(v).trim(),java.text.Normalizer.Form.NFD)
           .replaceAll("\\p{M}","").replaceAll("\\s+"," ").toUpperCase(Locale.ROOT);
    }
    /** Confirmar: todos los INSERTs y el consumo del código participan en una transacción. */
    // GUÍA: Operación de confirmar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_padron_aspirante, sgcc_autoregistro_codigo, estudiante, usuario, sgcc_codigo_activacion, rol, sgcc_usuario_recuperacion, auditoria.
    // Entradas: Map<String, Object> body, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> confirmar(Map<String,Object> body,HttpServletRequest req){
        listo();String matricula=texto(body,"matricula"),correo=texto(body,"correo"),codigo=texto(body,"codigo");
        String pass=body!=null && body.get("contrasena") instanceof String clave ? clave : "";
        validarMatricula(matricula);correo=email(correo);claveValida(pass,matricula);
        if(!codigo.matches("[0-9]{6}"))throw new IllegalArgumentException("Introduce el código de seis dígitos.");
        if(!ventana())return ResponseEntity.status(403).body(Map.of("mensaje","La inscripción ordinaria está cerrada."));
        if(!limitarIp(req)||!limitarClave("matricula:confirmar:"+matricula,15))return ResponseEntity.status(429).body(Map.of("mensaje","Demasiados intentos. Intenta más tarde."));
        List<Map<String,Object>> registros=jdbc.queryForList("""
            SELECT p.*,c.correo AS correo_codigo,c.codigo_hmac,c.intentos,c.usado,
                   CASE WHEN c.vence_en>SYSUTCDATETIME() THEN 1 ELSE 0 END AS vigente
            FROM dbo.sgcc_padron_aspirante p WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.sgcc_autoregistro_codigo c WITH(UPDLOCK,HOLDLOCK) ON c.matricula=p.matricula
            WHERE p.matricula=? AND p.correo_autorizado=? AND p.habilitado=1 AND p.utilizado_en IS NULL
            """,matricula,correo);
        if(registros.isEmpty())return ResponseEntity.status(401).body(Map.of("mensaje","No se pudo confirmar el código. Verifica los datos o solicita ayuda a Jefatura."));
        Map<String,Object> p=registros.get(0);
        boolean valido=correo.equals(p.get("correo_codigo")) && !bit(p.get("usado"))
            && ((Number)p.get("intentos")).intValue()<5 && ((Number)p.get("vigente")).intValue()==1
            && MessageDigest.isEqual((byte[])p.get("codigo_hmac"),hmac("codigo:"+matricula+":"+correo+":"+codigo));
        if(!valido){
            jdbc.update("UPDATE dbo.sgcc_autoregistro_codigo SET intentos=CASE WHEN intentos<5 THEN intentos+1 ELSE 5 END WHERE matricula=?",matricula);
            return ResponseEntity.status(401).body(Map.of("mensaje","Código incorrecto, caducado o con demasiados intentos."));
        }
        if(p.get("clave_carrera")==null||String.valueOf(p.get("clave_carrera")).isBlank()||p.get("id_turno")==null||p.get("semestre_actual")==null)
            return ResponseEntity.status(409).body(Map.of("mensaje","El padrón carece de datos académicos requeridos. Solicita revisión institucional."));
        List<Map<String,Object>> estudiantes=jdbc.queryForList("""
            SELECT e.* FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK)
            WHERE e.numero_control=? OR e.numero_aspirante=?
            """,matricula,matricula);
        if(estudiantes.size()>1)return ResponseEntity.status(409).body(Map.of("mensaje","La matrícula corresponde a varios expedientes; Jefatura debe revisarlos."));
        Integer estId=null,uid=null;String login=matricula;
        if(!estudiantes.isEmpty()){
            Map<String,Object> e=estudiantes.get(0);
            if(!normalNombre(e.get("nombreLegalEstudiante")).equals(normalNombre(p.get("nombres")))
                ||!normalNombre(e.get("primerApellidoLegalEstudiante")).equals(normalNombre(p.get("apellido_paterno")))
                ||!normalNombre(e.get("segundoApellidoLegalEstudiante")).equals(normalNombre(p.get("apellido_materno"))))
                return ResponseEntity.status(409).body(Map.of("mensaje","Los datos del expediente requieren revisión por Jefatura."));
            if(e.get("correoEstudiante")!=null && !String.valueOf(e.get("correoEstudiante")).isBlank() && !correo.equalsIgnoreCase(String.valueOf(e.get("correoEstudiante"))))
                return ResponseEntity.status(409).body(Map.of("mensaje","El correo institucional del expediente requiere revisión."));
            if(!"Activo".equals(e.get("situacion_registro")))
                return ResponseEntity.status(409).body(Map.of("mensaje","El expediente está restringido. Acude a Jefatura."));
            estId=((Number)e.get("id_estudiante")).intValue();
            login=String.valueOf(e.get("numero_control"));
            if(!login.equals(matricula))return ResponseEntity.status(409).body(Map.of("mensaje","El expediente tiene otra matrícula vinculada. Solicita revisión institucional."));
            if(e.get("id_periodo_ingreso")!=null&&p.get("id_periodo_ingreso")!=null&&!e.get("id_periodo_ingreso").equals(p.get("id_periodo_ingreso")))return ResponseEntity.status(409).body(Map.of("mensaje","El periodo de ingreso del expediente requiere revisión."));
            if(e.get("id_usuario") instanceof Number n)uid=n.intValue();
        }
        if(p.get("id_estudiante") instanceof Number vinculado && (estId==null||estId.intValue()!=vinculado.intValue()))return ResponseEntity.status(409).body(Map.of("mensaje","El vínculo del padrón requiere revisión institucional."));
        // Rechazar cuentas ajenas, activas o una colisión de login.
        List<Map<String,Object>> usuarios=jdbc.queryForList("SELECT id_usuario,usuario_activo FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE usuario_login=?",login);
        if(uid!=null && (usuarios.size()!=1 || ((Number)usuarios.get(0).get("id_usuario")).intValue()!=uid))
            return ResponseEntity.status(409).body(Map.of("mensaje","La cuenta requiere revisión institucional."));
        if(uid==null && !usuarios.isEmpty())
            return ResponseEntity.status(409).body(Map.of("mensaje","La matrícula ya tiene una cuenta asignada; contacta a Jefatura."));
        if(uid!=null && bit(usuarios.get(0).get("usuario_activo")))
            return ResponseEntity.status(409).body(Map.of("mensaje","La cuenta ya está activa. Inicia sesión."));
        // Una cuenta suspendida no debe reactivarse solo con un correo de padrón.
        // Solo se admite una cuenta pendiente de activación emitida previamente.
        if(uid!=null){
            Integer pendiente=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.sgcc_codigo_activacion
                WHERE id_usuario=? AND consumido=0
                """,Integer.class,uid);
            if(pendiente==null||pendiente!=1)return ResponseEntity.status(409)
                .body(Map.of("mensaje","La cuenta inactiva requiere revisión por Jefatura."));
        }
        Integer otrosCorreos=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.estudiante
            WHERE LOWER(correoEstudiante)=? AND id_estudiante<>?
            """,Integer.class,correo,estId==null?0:estId);
        if(otrosCorreos!=null&&otrosCorreos>0)return ResponseEntity.status(409)
            .body(Map.of("mensaje","El correo está asociado a otro expediente; acude a Jefatura."));
        Integer rol=jdbc.queryForObject("SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante' AND rol_activo=1",Integer.class);
        if(rol==null)throw new IllegalStateException("No existe el rol Estudiante activo.");
        String hash=bcrypt.encode(pass);
        if(uid==null){
            uid=jdbc.queryForObject("""
                SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                INSERT dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,usuario_activo,fecha_creacion)
                OUTPUT INSERTED.id_usuario INTO @nuevos VALUES(?,?,?,0,1,SYSDATETIME()); SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                """,Integer.class,rol,login,hash);
        }else{
            int actualizados=jdbc.update("""
                UPDATE dbo.usuario SET contrasena_hash=?,usuario_activo=1,requiere_cambio_contrasena=0
                WHERE id_usuario=? AND usuario_activo=0 AND id_rol=?
                """,hash,uid,rol);
            if(actualizados!=1)throw new IllegalStateException("No fue posible activar una cuenta restringida.");
            jdbc.update("UPDATE dbo.sgcc_codigo_activacion SET consumido=1 WHERE id_usuario=?",uid);
        }
        if(estId==null){
            estId=jdbc.queryForObject("""
                SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                INSERT dbo.estudiante(numero_control,numero_aspirante,situacion_registro,
                   nombreLegalEstudiante,primerApellidoLegalEstudiante,segundoApellidoLegalEstudiante,
                   correoEstudiante,id_carrera,id_genero,id_turno,id_periodo_ingreso,semestre_actual,id_usuario)
                OUTPUT INSERTED.id_estudiante INTO @nuevos VALUES(?,?,N'Activo',?,?,?,?,?,?,?,?,?,?); SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                """,Integer.class,matricula,matricula,p.get("nombres"),p.get("apellido_paterno"),p.get("apellido_materno"),
                correo,p.get("clave_carrera"),p.get("codigo_genero"),p.get("id_turno"),p.get("id_periodo_ingreso"),p.get("semestre_actual"),uid);
        }else jdbc.update("UPDATE dbo.estudiante SET id_usuario=?,correoEstudiante=COALESCE(NULLIF(LTRIM(RTRIM(correoEstudiante)),N''),?),id_carrera=?,id_turno=?,semestre_actual=? WHERE id_estudiante=?",uid,correo,p.get("clave_carrera"),p.get("id_turno"),p.get("semestre_actual"),estId);
        // Correo validado con OTP: habilitar recuperación sin emitir contraseña por correo.
        Integer recuperacion=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",Integer.class,uid);
        if(recuperacion!=null&&recuperacion==0)jdbc.update("""
            INSERT dbo.sgcc_usuario_recuperacion(id_usuario,correo,metodo,verificado,version_credencial,fecha_actualizacion)
            VALUES(?,?,'CODIGO',1,0,SYSUTCDATETIME())
            """,uid,correo);
        else {
            Integer coincide=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=? AND LOWER(correo)=?",Integer.class,uid,correo);
            if(coincide==null||coincide==0)throw new IllegalStateException("La dirección de recuperación requiere revisión por Administración.");
            jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET verificado=1,fecha_actualizacion=SYSUTCDATETIME() WHERE id_usuario=?",uid);
        }
        jdbc.update("UPDATE dbo.sgcc_autoregistro_codigo SET usado=1 WHERE matricula=?",matricula);
        jdbc.update("UPDATE dbo.sgcc_padron_aspirante SET utilizado_en=SYSUTCDATETIME(),id_estudiante=? WHERE matricula=?",estId,matricula);
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,detalle,ip_origen,fecha)
            VALUES(?,N'AUTOREGISTRO_CORREO',N'estudiante',N'Verificación con matrícula y correo de padrón preautorizado',?,SYSDATETIME())
            """,uid,origen(req));
        return ResponseEntity.ok().header("Cache-Control","no-store")
             .body(Map.of("mensaje","Cuenta activada. Entra con tu matrícula y contraseña para elegir la actividad.","usuario",login));
    }
    // GUÍA: Auxiliar de responsable: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s.
    private int responsable(HttpSession s){
        if(s==null||!(s.getAttribute("userId") instanceof Number n))throw new SecurityException("Acceso restringido.");
        String rol=switch(String.valueOf(s.getAttribute("role"))){
            case "departamento"->"Jefe de Departamento";case "administrador"->"Administrador";default->"";};
        if(rol.isBlank())throw new SecurityException("Solo Administrador o Jefatura pueden importar el padrón.");
        Integer activo=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=?
            """,Integer.class,n.intValue(),rol);
        if(activo==null||activo!=1)throw new SecurityException("Cuenta no autorizada.");
        return n.intValue();
    }
    /** V20.30: comprobar el mismo proceso de carga en una transacción descartada. No envía correos. */
    // V20.30.1: misma validación de identidad, sin escrituras ni triggers durante la vista previa.
    // GUÍA: Auxiliar de previsualizar padron: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: Map<String, Object> body, HttpSession sesion, HttpServletRequest req.
    @Transactional(readOnly=true)
    public ResponseEntity<?> previsualizarPadron(Map<String,Object> body,HttpSession sesion,HttpServletRequest req){
        return procesarPadron(body,sesion,req,true);
    }
    /** V20.30: listado del padrón completo, incluso si todavía no existe cuenta. */
    // GUÍA: Consulta o preparación de consultar padron. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: sgcc_padron_aspirante, estudiante, usuario. Llama a: queryForList.
    // Entradas: HttpSession sesion.
    public ResponseEntity<?> consultarPadron(HttpSession sesion){
        responsable(sesion);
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
    // La vista previa y la carga definitiva comparten este control. No rehabilita cuentas suspendidas.
    // GUÍA: Auxiliar de verificar cuenta padron: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol, sgcc_codigo_activacion, sgcc_usuario_recuperacion. Llama a: queryForList, queryForObject.
    // Entradas: String matricula, String correo, Integer vinculo.
    private void verificarCuentaPadron(String matricula,String correo,Integer vinculo){
        var cuentas=jdbc.queryForList("SELECT u.id_usuario,u.usuario_activo,r.nombre_rol,r.rol_activo FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=?",matricula);
        if(vinculo==null){if(!cuentas.isEmpty())throw new IllegalArgumentException("Existe una cuenta sin vínculo institucional; revisión manual: "+matricula);return;}
        if(cuentas.size()!=1||!vinculo.equals(((Number)cuentas.get(0).get("id_usuario")).intValue())||!"Estudiante".equals(cuentas.get(0).get("nombre_rol"))||!bit(cuentas.get(0).get("rol_activo")))
            throw new IllegalArgumentException("Cuenta o rol no coincide con el expediente: "+matricula);
        if(!bit(cuentas.get(0).get("usuario_activo"))){
            Integer pendiente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_codigo_activacion WHERE id_usuario=? AND consumido=0",Integer.class,vinculo);
            if(!Integer.valueOf(1).equals(pendiente))throw new IllegalArgumentException("Cuenta suspendida; requiere autorización de Jefatura: "+matricula);
            Integer incompatibles=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=? AND (correo IS NULL OR LOWER(correo)<>?)",Integer.class,vinculo,correo);
            if(incompatibles!=null&&incompatibles>0)throw new IllegalArgumentException("Correo de recuperación diferente; revisión manual: "+matricula);
        }
    }
    /** Importar solo personas ya verificadas por la institución; no se confía en apellidos del formulario público. */
    // GUÍA: Consulta o preparación de cargar padron. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: Map<String, Object> body, HttpSession sesion, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> cargarPadron(Map<String,Object> body,HttpSession sesion,HttpServletRequest req){
        return procesarPadron(body,sesion,req,false);
    }
    // GUÍA: Auxiliar de procesar padron: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_padron_aspirante, periodo, estudiante, carrera, genero_catalogo, turno, usuario, auditoria. Llama a: queryForObject, queryForList, update.
    // Entradas: Map<String, Object> body, HttpSession sesion, HttpServletRequest req, boolean previa.
    private ResponseEntity<?> procesarPadron(Map<String,Object> body,HttpSession sesion,HttpServletRequest req,boolean previa){
        List<String> errores=new ArrayList<>();
        String bloqueo=previa?"":" WITH(UPDLOCK,HOLDLOCK)";
        int actor=responsable(sesion);
        Integer migracion=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') IS NOT NULL THEN 1 ELSE 0 END",Integer.class);
        if(migracion==null||migracion!=1)throw new IllegalArgumentException("Primero ejecuta la migración SQL 07 de V20.13.");
        if(body==null || !(body.get("filas") instanceof List<?> filas)||filas.isEmpty()||filas.size()>1500)
            throw new IllegalArgumentException("Proporciona entre 1 y 1500 aspirantes autorizados.");
        List<Map<String,Object>> autorizados=new ArrayList<>(); Set<String> repetidos=new HashSet<>(), correos=new HashSet<>();
        List<Integer> p=jdbc.queryForList("SELECT id_periodo FROM dbo.periodo WHERE periodo_actual=1 AND periodo_activo=1",Integer.class);
        if(p.size()!=1)throw new IllegalArgumentException("Configura exactamente un periodo escolar actual y activo.");
        int linea=1;
        for(Object fila:filas){
            linea++;
            try {
            if(!(fila instanceof Map<?,?> m))throw new IllegalArgumentException("Fila con formato inválido.");
            @SuppressWarnings("unchecked") Map<String,Object> f=(Map<String,Object>)m;
            String matricula=texto(f,"matricula");validarMatricula(matricula);
            if(!repetidos.add(matricula))throw new IllegalArgumentException("Matrícula repetida en el CSV: "+matricula);
            String nombres=nombre(texto(f,"nombres"),100);
            String paterno=texto(f,"apellidoPaterno"),materno=texto(f,"apellidoMaterno");
            if(!paterno.isBlank())nombre(paterno,80);if(!materno.isBlank())nombre(materno,80);
            String correo=email(texto(f,"correo"));
            if(!correos.add(correo))throw new IllegalArgumentException("Correo duplicado en CSV: "+correo);
            Integer correoExistente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_padron_aspirante WHERE correo_autorizado=? AND matricula<>?",Integer.class,correo,matricula);
            if(correoExistente!=null&&correoExistente>0)throw new IllegalArgumentException("Correo ya incluido en el padrón. Revisa la titularidad.");
            Integer correoOcupado=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.estudiante
                WHERE LOWER(correoEstudiante)=? AND numero_control<>? AND (numero_aspirante IS NULL OR numero_aspirante<>?)
                """,Integer.class,correo,matricula,matricula);
            if(correoOcupado!=null&&correoOcupado>0)throw new IllegalArgumentException("Correo ya asociado a otro estudiante; revisión manual.");
            String carrera=texto(f,"carrera"),genero=texto(f,"genero");
            if(carrera.length()>30||genero.length()>30)throw new IllegalArgumentException("Clave de catálogo demasiado larga.");
            if(!carrera.isBlank()){
                Integer n=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.carrera WHERE clave_carrera=? AND carrera_activa=1",Integer.class,carrera);
                if(n==null||n!=1)throw new IllegalArgumentException("Carrera no reconocida para "+matricula);
            }
            if(!genero.isBlank()){
                Integer n=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.genero_catalogo WHERE codigo=? AND activo=1",Integer.class,genero);
                if(n==null||n!=1)throw new IllegalArgumentException("Género no reconocido para "+matricula);
            }
            Integer semestre=null;String s=texto(f,"semestre");
            if(!s.isBlank()){try{semestre=Integer.valueOf(s);}catch(NumberFormatException ex){throw new IllegalArgumentException("Semestre inválido.");}
                if(semestre<1||semestre>12)throw new IllegalArgumentException("Semestre fuera de rango.");}
            Integer turno=null;String turnoTexto=texto(f,"turno");
            if(!turnoTexto.isBlank()){
                List<Integer> turnos=jdbc.queryForList("SELECT id_turno FROM dbo.turno WHERE turno_activo=1 AND (nombre_turno=? OR CONVERT(varchar(20),id_turno)=?)",Integer.class,turnoTexto,turnoTexto);
                if(turnos.size()!=1)throw new IllegalArgumentException("Turno no reconocido para "+matricula);turno=turnos.get(0);
            }
            Integer ingresoOficial=null;
            String periodoTexto=texto(f,"periodoIngreso");
            if(!periodoTexto.isBlank()){
                List<Integer> periodos=jdbc.queryForList("SELECT id_periodo FROM dbo.periodo WHERE nombre_periodo=? OR CONVERT(varchar(20),id_periodo)=?",Integer.class,periodoTexto,periodoTexto);
                if(periodos.size()!=1)throw new IllegalArgumentException("Periodo de ingreso no reconocido.");
                ingresoOficial=periodos.get(0);
            }
            // V20.30.2: los datos académicos esenciales del padrón no pueden quedar vacíos.
            // Apellidos y género siguen siendo opcionales por inclusión.
            if(carrera.isBlank()||turno==null||semestre==null)throw new IllegalArgumentException("Indica Carrera, Turno y Semestre oficiales.");
            List<Map<String,Object>> identidadOficial=jdbc.queryForList("SELECT id_estudiante,id_usuario,numero_control FROM dbo.estudiante"+bloqueo+" WHERE numero_control=? OR numero_aspirante=?",matricula,matricula);
            if(identidadOficial.size()>1||(!identidadOficial.isEmpty()&&!matricula.equals(String.valueOf(identidadOficial.get(0).get("numero_control")))))throw new IllegalArgumentException("Colisión con matrícula histórica; revisión institucional: "+matricula);
            Integer vinculo=identidadOficial.isEmpty()||!(identidadOficial.get(0).get("id_usuario") instanceof Number cuenta)?null:cuenta.intValue();
            verificarCuentaPadron(matricula,correo,vinculo);
            String situacion=texto(f,"situacion");
            if(!situacion.isBlank()&&!Set.of("Activo","Registrado").contains(situacion))throw new IllegalArgumentException("Situación no habilitada para inscripción; requiere revisión institucional.");
            // V20.29: misma matrícula y misma identidad pueden reimportarse; no se reasigna contacto ni expediente.
            List<Map<String,Object>> previo=jdbc.queryForList("SELECT * FROM dbo.sgcc_padron_aspirante"+bloqueo+" WHERE matricula=?",matricula);
            if(!previo.isEmpty()){
                Map<String,Object> anterior=previo.get(0);
                if(!bit(anterior.get("habilitado")))throw new IllegalArgumentException("Padrón suspendido; requiere autorización institucional: "+matricula);
                if(ingresoOficial!=null&&anterior.get("id_periodo_ingreso")!=null&&!ingresoOficial.equals(anterior.get("id_periodo_ingreso")))throw new IllegalArgumentException("Periodo de ingreso distinto del padrón existente; requiere revisión.");
                if(!normalNombre(nombres).equals(normalNombre(anterior.get("nombres")))||!normalNombre(paterno).equals(normalNombre(anterior.get("apellido_paterno")))||!normalNombre(materno).equals(normalNombre(anterior.get("apellido_materno")))||!correo.equalsIgnoreCase(String.valueOf(anterior.get("correo_autorizado"))))
                    throw new IllegalArgumentException("Identidad o correo distinto para matrícula "+matricula+"; revisión manual.");
                if(!previa)jdbc.update("UPDATE dbo.sgcc_padron_aspirante SET clave_carrera=COALESCE(?,clave_carrera),codigo_genero=COALESCE(?,codigo_genero),semestre_actual=COALESCE(?,semestre_actual),id_turno=COALESCE(?,id_turno),id_periodo_ingreso=COALESCE(id_periodo_ingreso,?) WHERE matricula=?",opc(carrera),opc(genero),semestre,turno,ingresoOficial,matricula);
                // V20.30.3: enlazar expediente creado tras la primera importación, solo con identidad exacta.
                Number est=anterior.get("id_estudiante") instanceof Number n?n:identidadOficial.isEmpty()?null:(Number)identidadOficial.get(0).get("id_estudiante");
                if(est!=null) {
                    if(identidadOficial.isEmpty()||est.intValue()!=((Number)identidadOficial.get(0).get("id_estudiante")).intValue())throw new IllegalArgumentException("Vínculo institucional inconsistente: "+matricula);
                    var vinculado=jdbc.queryForList("SELECT nombreLegalEstudiante,primerApellidoLegalEstudiante,segundoApellidoLegalEstudiante,correoEstudiante,situacion_registro,id_periodo_ingreso FROM dbo.estudiante"+bloqueo+" WHERE id_estudiante=? AND numero_control=?",est.intValue(),matricula);
                    if(vinculado.size()!=1)throw new IllegalArgumentException("Expediente vinculado requiere revisión: "+matricula);
                    var v=vinculado.get(0);
                    Object ingresoPadron=anterior.get("id_periodo_ingreso")!=null?anterior.get("id_periodo_ingreso"):ingresoOficial;
                    if(ingresoPadron!=null&&v.get("id_periodo_ingreso")!=null&&!ingresoPadron.equals(v.get("id_periodo_ingreso")))throw new IllegalArgumentException("Periodo de ingreso del expediente no coincide; revisión institucional: "+matricula);
                    if(!normalNombre(nombres).equals(normalNombre(v.get("nombreLegalEstudiante")))||!normalNombre(paterno).equals(normalNombre(v.get("primerApellidoLegalEstudiante")))||!normalNombre(materno).equals(normalNombre(v.get("segundoApellidoLegalEstudiante")))||(v.get("correoEstudiante")!=null&&!String.valueOf(v.get("correoEstudiante")).isBlank()&&!correo.equalsIgnoreCase(String.valueOf(v.get("correoEstudiante")))))throw new IllegalArgumentException("Identidad o correo del expediente vinculado cambió: "+matricula);
                    if(!"Activo".equals(v.get("situacion_registro")))throw new IllegalArgumentException("Expediente vinculado no activo; revisión institucional: "+matricula);
                    int cambios=previa?1:jdbc.update("UPDATE dbo.estudiante SET id_carrera=COALESCE(?,id_carrera),id_genero=COALESCE(?,id_genero),semestre_actual=COALESCE(?,semestre_actual),id_turno=COALESCE(?,id_turno) WHERE id_estudiante=? AND numero_control=? AND situacion_registro=N'Activo'",opc(carrera),opc(genero),semestre,turno,est.intValue(),matricula);
                    if(cambios!=1)throw new IllegalArgumentException("Expediente vinculado no activo o matrícula modificada; revisión manual: "+matricula);
                    if(!previa&&anterior.get("id_estudiante")==null){
                        Integer activa=vinculo==null?0:jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE id_usuario=? AND usuario_activo=1",Integer.class,vinculo);
                        jdbc.update("UPDATE dbo.sgcc_padron_aspirante SET id_estudiante=?,utilizado_en=CASE WHEN ?=1 THEN COALESCE(utilizado_en,SYSUTCDATETIME()) ELSE utilizado_en END WHERE matricula=? AND id_estudiante IS NULL",est.intValue(),Integer.valueOf(1).equals(activa)?1:0,matricula);
                    }
                }
                autorizados.add(Map.of("matricula",matricula)); continue;
            }
            List<Map<String,Object>> oficiales=jdbc.queryForList("SELECT id_estudiante,id_usuario,id_periodo_ingreso,nombreLegalEstudiante,primerApellidoLegalEstudiante,segundoApellidoLegalEstudiante,situacion_registro,correoEstudiante,numero_control FROM dbo.estudiante"+bloqueo+" WHERE numero_control=? OR numero_aspirante=?",matricula,matricula);
            Integer existente=null;boolean activa=false;
            if(!oficiales.isEmpty()){
                if(oficiales.size()!=1||!matricula.equals(String.valueOf(oficiales.get(0).get("numero_control"))))throw new IllegalArgumentException("Expedientes ambiguos para "+matricula);
                var e=oficiales.get(0);
                if(!normalNombre(nombres).equals(normalNombre(e.get("nombreLegalEstudiante")))||!normalNombre(paterno).equals(normalNombre(e.get("primerApellidoLegalEstudiante")))||!normalNombre(materno).equals(normalNombre(e.get("segundoApellidoLegalEstudiante")))||!"Activo".equals(e.get("situacion_registro")))throw new IllegalArgumentException("Expediente oficial requiere revisión: "+matricula);
                // V20.29.1: no autorizar un correo distinto del expediente existente.
                if(e.get("correoEstudiante")!=null&&!String.valueOf(e.get("correoEstudiante")).isBlank()&&!correo.equalsIgnoreCase(String.valueOf(e.get("correoEstudiante"))))throw new IllegalArgumentException("Correo distinto del expediente oficial: "+matricula+"; revisión manual.");
                if(e.get("id_periodo_ingreso") instanceof Number pi){if(ingresoOficial!=null&&ingresoOficial!=pi.intValue())throw new IllegalArgumentException("Periodo de ingreso distinto del expediente oficial.");ingresoOficial=pi.intValue();}
                existente=((Number)e.get("id_estudiante")).intValue();
                if(e.get("id_usuario") instanceof Number u){Integer cuenta=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE id_usuario=? AND usuario_login=? AND usuario_activo=1",Integer.class,u.intValue(),matricula);activa=cuenta!=null&&cuenta==1;}
                if(!previa)jdbc.update("UPDATE dbo.estudiante SET id_carrera=COALESCE(?,id_carrera),id_genero=COALESCE(?,id_genero),semestre_actual=COALESCE(?,semestre_actual),id_turno=COALESCE(?,id_turno) WHERE id_estudiante=?",opc(carrera),opc(genero),semestre,turno,existente);
            }
            if(ingresoOficial==null&&semestre!=null&&semestre>1)throw new IllegalArgumentException("Para alumnos de continuidad indica PeriodoIngreso oficial.");
            autorizados.add(Map.of("matricula",matricula,"nombres",nombres,"correo",correo));
            if(!previa)jdbc.update("""
                INSERT dbo.sgcc_padron_aspirante(matricula,nombres,apellido_paterno,apellido_materno,
                    correo_autorizado,clave_carrera,codigo_genero,semestre_actual,id_periodo_ingreso,id_turno,autorizado_por,id_estudiante,utilizado_en)
                VALUES(?,?,?,?,?,?,?,?,?,?,?,?,CASE WHEN ?=1 THEN SYSUTCDATETIME() ELSE NULL END)
                """,matricula,nombres,opc(paterno),opc(materno),correo,opc(carrera),opc(genero),semestre,ingresoOficial==null?p.get(0):ingresoOficial,turno,actor,existente,activa?1:0);
            }catch(IllegalArgumentException ex){
                String mensaje="Fila "+linea+": "+ex.getMessage();
                if(!previa)throw new IllegalArgumentException(mensaje,ex);
                errores.add(mensaje);
            }
        }
        if(previa){
            if(!errores.isEmpty())return ResponseEntity.badRequest().body(Map.of("mensaje","Padrón con "+errores.size()+" filas que requieren revisión.","errores",errores));
            return ResponseEntity.ok(Map.of("mensaje","Validación de lectura superada; no se guardó ningún registro.","cantidad",autorizados.size()));
        }
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,detalle,ip_origen,fecha)
            VALUES(?,N'IMPORTAR_PADRON_ASPIRANTES',N'sgcc_padron_aspirante',?, ?,SYSDATETIME())
            """,actor,"Filas autorizadas: "+autorizados.size(),origen(req));
        return ResponseEntity.ok(Map.of("mensaje","Padrón autorizado importado. Los aspirantes elegibles podrán inscribirse presencialmente con su matrícula durante la ventana abierta; las credenciales se emiten al cierre.","cantidad",autorizados.size()));
    }
}
