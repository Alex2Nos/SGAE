/*
 * GUÍA SGCC UI13.39 | Servicio de Acceso, padrón y cuentas: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/InvitacionExcepcionalService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: Resultado, getEstado, getMensaje, actualizar, InvitacionExcepcionalService, comprobar, preparar, afterCommit, reenviar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/InvitacionExcepcionalService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: Resultado, getEstado, getMensaje, actualizar, comprobar, preparar, reenviar, activar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.autenticacion;

import java.util.List;
import java.util.Locale;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.TransactionDefinition;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.transaction.support.TransactionTemplate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import sgcc.comun.validacion.IdentidadInclusiva;

/** SGCC V20.28.3 | Registro/inscripción excepcional -> cuenta PENDIENTE.
 * Jefatura y los docentes autorizados solo INVITAN. El estudiante establece
 * su contraseña y activa su cuenta cuando demuestra acceso a correo + teléfono.
 * Nunca enviamos contraseñas por correo ni activamos por el mero conocimiento
 * de la matrícula. Debe instalarse SQL 15 y configurar SMTP, SMS y OTP_SECRET.
 */
@Service
public class InvitacionExcepcionalService {
    private static final Logger log=LoggerFactory.getLogger(InvitacionExcepcionalService.class);
    private final TransactionTemplate envioIndependiente;
    private final JdbcTemplate jdbc;
    /** V20.28.7: resultado de la invitación, separado del alta académica.
     * Spring completa la transacción antes de serializar la respuesta HTTP.
     * El callback actualiza solamente este resultado, nunca habilita la cuenta. */
    public static final class Resultado {
        private String estado, mensaje;
        // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
        // Entradas: String estado, String mensaje.
        private Resultado(String estado,String mensaje){this.estado=estado;this.mensaje=mensaje;}
        public String getEstado(){return estado;}
        public String getMensaje(){return mensaje;}
        // GUÍA: Operación de actualizar. Revisar sus entradas y las comprobaciones que preceden a la operación.
        // Entradas: String estado, String mensaje.
        private void actualizar(String estado,String mensaje){this.estado=estado;this.mensaje=mensaje;}
    }
    private final SgccSmsGateway sms;
    private final ObjectProvider<JavaMailSender> mail;
    private final String remitente,secret,url,host;
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    public InvitacionExcepcionalService(JdbcTemplate jdbc,SgccSmsGateway sms,
        ObjectProvider<JavaMailSender> mail,@Value("${sgcc.mail.from:}") String remitente,
        @Value("${sgcc.otp.secret:}") String secret,
        @Value("${sgcc.public-url:http://localhost:8082}") String url,
        @Value("${spring.mail.host:}") String host, PlatformTransactionManager transacciones){
        this.jdbc=jdbc;this.sms=sms;this.mail=mail;this.remitente=remitente;this.secret=secret;
        this.url=url.replaceAll("/+$","");this.host=host;
        // REQUIRES_NEW: afterCommit todavía puede tener recursos JDBC de la transacción anterior.
        this.envioIndependiente=new TransactionTemplate(transacciones);
        this.envioIndependiente.setPropagationBehavior(TransactionDefinition.PROPAGATION_REQUIRES_NEW);
    }
    // GUÍA: Comprobación de comprobar. Revisar qué condición permite o impide continuar antes de modificarla.
    private void comprobar(){
        if(secret.length()<32)throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        if(host.isBlank()||remitente.isBlank()||mail.getIfAvailable()==null)
            throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CORREO);
        if(!url.startsWith("https://")&&!url.startsWith("http://localhost:")&&!url.startsWith("http://127.0.0.1:"))
            throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        sms.comprobarConfiguracion();
    }
    /** V20.28.7 | Guarda el usuario INACTIVO y una invitación vencida en la misma
     * transacción del expediente. El envío se intenta SOLO tras confirmar el alta.
     * Si falla SMTP/SMS, se conserva el expediente y Jefatura puede reenviar.
     * No se generan códigos utilizables sin el secreto y ambos canales. */
    // GUÍA: Auxiliar de preparar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: estudiante, usuario, sgcc_invitacion_excepcional, sgcc_codigo_activacion, sgcc_usuario_recuperacion, rol.
    // Entradas: int idEstudiante.
    @Transactional
    public Resultado preparar(int idEstudiante){
        if(!TransactionSynchronizationManager.isActualTransactionActive() ||
           !TransactionSynchronizationManager.isSynchronizationActive())
            throw new IllegalStateException("El alta excepcional requiere una transacción activa.");
        List<Map<String,Object>> est=jdbc.queryForList("""
            SELECT id_estudiante,id_usuario,numero_control,correoEstudiante,
                   telefono_internacional,telefonoEstudiante
            FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?
            """,idEstudiante);
        if(est.isEmpty())throw new IllegalArgumentException("No se encontró el expediente del estudiante.");
        Map<String,Object> e=est.get(0);
        // U01: no aceptar una cuenta de personal como cuenta estudiantil.
        if(!sgcc.modulos.inscripciones.IdentidadInscripcion.valida(new sgcc.comun.persistencia.SqlRepository(jdbc),idEstudiante))throw new IllegalArgumentException("La identidad académica requiere revisión institucional.");
        if(e.get("id_usuario") instanceof Number id){
            Integer vigente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE id_usuario=? AND usuario_activo=1",Integer.class,id.intValue());
            if(vigente!=null&&vigente>0)return new Resultado("ACTIVA","Registro guardado. El estudiante ya tiene una cuenta activa."); // No reemplazar.
            Integer pendiente=jdbc.queryForObject("""
                SELECT (SELECT COUNT(*) FROM dbo.sgcc_invitacion_excepcional WHERE id_usuario=? AND completado=0)
                     + (SELECT COUNT(*) FROM dbo.sgcc_codigo_activacion WHERE id_usuario=? AND consumido=0)
                """,Integer.class,id.intValue(),id.intValue());
            if(pendiente!=null&&pendiente>0)return new Resultado("PENDIENTE_EXISTENTE","Registro guardado. Ya existe una activación pendiente; no se creó otra cuenta.");
            throw new IllegalArgumentException("La cuenta inactiva requiere revisión de Jefatura antes de inscribir.");
        }
        String correo=String.valueOf(e.get("correoEstudiante")==null?"":e.get("correoEstudiante")).trim().toLowerCase(Locale.ROOT);
        String telefono=String.valueOf(e.get("telefono_internacional")==null?"":e.get("telefono_internacional")).trim();
        if(telefono.isBlank()&&e.get("telefonoEstudiante")!=null)
            telefono=IdentidadInclusiva.normalizarTelefono(String.valueOf(e.get("telefonoEstudiante")));
        if(!correo.matches("^[^\\s@]{1,64}@[^\\s@]{1,180}\\.[A-Za-z]{2,24}$"))
            throw new IllegalArgumentException("Para crear la cuenta excepcional, registra un correo válido.");
        if(!IdentidadInclusiva.telefonoValido(telefono)||telefono.isBlank())
            throw new IllegalArgumentException("Para crear la cuenta excepcional, registra un teléfono internacional válido.");
        Integer correoEnUso=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK) WHERE LOWER(correo)=? AND verificado=1
            """,Integer.class,correo);
        if(correoEnUso!=null&&correoEnUso>0)throw new IllegalArgumentException("El correo ya está verificado por otra cuenta.");
        // Evitar invitaciones a un correo de otro expediente: la propiedad del correo
        // no se presume por conocer una matrícula y aún no se ha verificado aquí.
        Integer otroExpediente=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE LOWER(correoEstudiante)=? AND id_estudiante<>?
            """,Integer.class,correo,idEstudiante);
        if(otroExpediente!=null&&otroExpediente>0)
            throw new IllegalArgumentException("El correo aparece en otro expediente; revisa duplicados antes de invitar.");
        List<Integer> roles=jdbc.queryForList("SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante' AND rol_activo=1",Integer.class);
        if(roles.size()!=1)throw new IllegalArgumentException("Se necesita exactamente un rol Estudiante activo. Solicita revisión a Administración.");
        Integer rol=roles.get(0);
        String login=String.valueOf(e.get("numero_control"));
        Integer ocupados=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE usuario_login=?",Integer.class,login);
        if(ocupados!=null&&ocupados!=0)throw new IllegalArgumentException("La matrícula ya pertenece a otra cuenta; requiere revisión manual.");
        // Contraseña aleatoria NO conocida por nadie. La persona elegirá la suya al verificar ambos canales.
        Integer usuario=jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,usuario_activo,fecha_creacion)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES(?,?,?,1,0,SYSDATETIME());
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Integer.class,rol,login,bcrypt.encode(SgccOtp.token()));
        int vinculado=jdbc.update("UPDATE dbo.estudiante SET id_usuario=? WHERE id_estudiante=? AND id_usuario IS NULL",usuario,idEstudiante);
        if(vinculado!=1)throw new IllegalStateException("No se pudo vincular la cuenta al expediente.");
        // Hashes aleatorios de relleno: no son códigos y la fila nace vencida.
        // ultimo_envio antiguo permite el primer intento inmediato sin cambiar el esquema SQL 15.
        jdbc.update("""
            INSERT dbo.sgcc_invitacion_excepcional(id_estudiante,id_usuario,correo,telefono,
                hash_token,hash_correo,hash_sms,vence,ultimo_envio)
            VALUES(?,?,?,?,?,?,?,SYSUTCDATETIME(),CONVERT(datetime2,'20000101',112))
            """,idEstudiante,usuario,correo,telefono,
            java.util.Base64.getUrlDecoder().decode(SgccOtp.token()),
            java.util.Base64.getUrlDecoder().decode(SgccOtp.token()),
            java.util.Base64.getUrlDecoder().decode(SgccOtp.token()));
        Resultado resultado=new Resultado("PREPARADA","Registro guardado. Cuenta inactiva, pendiente de enviar la invitación.");
        // No se emite un mensaje si el INSERT de estudiante, usuario o auditoría se revierte.
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization(){
            // GUÍA: Auxiliar de after commit: revisar la transformación de entradas y el resultado utilizado por el módulo.
            @Override public void afterCommit(){
                try{
                    envioIndependiente.executeWithoutResult(tx -> {
                        try{
                            reenviar(idEstudiante);
                        }catch(ServicioVerificacionException ex){
                            // Mantener invalidación y enfriamiento si el proveedor rechazó el envío.
                            resultado.actualizar("PENDIENTE_ENVIO","Alumno guardado y cuenta inactiva. "+
                                ex.motivo().mensaje+" Usa Reenviar activación cuando se restablezca el servicio.");
                        }
                    });
                    // Solo marcar envío aceptado si no hubo un fallo tipado y se confirmó la transacción de envío.
                    if("PREPARADA".equals(resultado.getEstado()))
                        resultado.actualizar("ENVIO_ACEPTADO","Alumno guardado. Solicitudes de correo y SMS aceptadas; cuenta pendiente de verificar ambos códigos.");
                }catch(RuntimeException ex){
                    // El expediente YA está confirmado. No devolver 500 como si se hubiese perdido.
                    log.warn("Alta excepcional confirmada; invitación pendiente ({}).",ex.getClass().getSimpleName());
                    resultado.actualizar("PENDIENTE_ENVIO","Alumno guardado y cuenta inactiva. No se completó el envío; revisa Estado de servicios y usa Reenviar activación.");
                }
            }
        });
        return resultado;
    }
    /** Jefatura puede reenviar una invitación caducada sin crear otra cuenta.
     * Límite: una reemisión cada 2 minutos; ambas vías deben seguir coincidiendo
     * con el expediente, para impedir redirigir códigos a números ajenos.
     */
    // Cuando el proveedor falla, conservar el vencimiento y la espera de dos minutos.
    // Los errores de SQL siguen haciendo rollback normalmente.
    // GUÍA: Auxiliar de reenviar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_invitacion_excepcional, estudiante, usuario, rol, sgcc_usuario_recuperacion.
    // Entradas: int estudiante.
    @Transactional(noRollbackFor=ServicioVerificacionException.class)
    public boolean reenviar(int estudiante){
        List<Map<String,Object>> filas=jdbc.queryForList("""
            SELECT i.id_estudiante,i.id_usuario,i.correo,i.telefono,i.completado,
                   i.ultimo_envio, e.correoEstudiante,e.telefono_internacional,e.telefonoEstudiante,u.usuario_login
            FROM dbo.sgcc_invitacion_excepcional i WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) ON e.id_estudiante=i.id_estudiante AND e.id_usuario=i.id_usuario
            JOIN dbo.usuario u ON u.id_usuario=i.id_usuario
            JOIN dbo.rol r ON r.id_rol=u.id_rol AND r.nombre_rol=N'Estudiante' AND r.rol_activo=1
            WHERE i.id_estudiante=? AND u.usuario_activo=0 AND i.completado=0 AND e.numero_control=u.usuario_login
              AND e.situacion_registro NOT IN(N'Baja',N'Inactivo',N'Cancelado',N'No registrado',N'Requiere revisión')
            """,estudiante);
        if(filas.isEmpty())throw new IllegalArgumentException("No existe una invitación pendiente para este estudiante.");
        Map<String,Object> f=filas.get(0);
        if(Boolean.TRUE.equals(f.get("completado")))throw new IllegalArgumentException("La invitación ya se utilizó.");
        Integer cooldown=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_invitacion_excepcional
            WHERE id_estudiante=? AND ultimo_envio>DATEADD(MINUTE,-2,SYSUTCDATETIME())
            """,Integer.class,estudiante);
        if(cooldown!=null&&cooldown>0)throw new IllegalArgumentException("Espera dos minutos para reenviar los códigos.");
        // V20.28.8: solo la Jefatura autorizada puede reemitir a los contactos corregidos del expediente.
        String correo=String.valueOf(f.get("correoEstudiante")==null?"":f.get("correoEstudiante")).trim().toLowerCase(Locale.ROOT);
        String telefono=String.valueOf(f.get("telefono_internacional")==null?"":f.get("telefono_internacional"));
        if(telefono.isBlank() && f.get("telefonoEstudiante")!=null)
            telefono=IdentidadInclusiva.normalizarTelefono(String.valueOf(f.get("telefonoEstudiante")));
        if(!correo.matches("^[^\\s@]{1,64}@[^\\s@]{1,180}\\.[A-Za-z]{2,24}$") || telefono.isBlank() || !IdentidadInclusiva.telefonoValido(telefono))
            throw new IllegalArgumentException("Revisa el correo y teléfono del expediente antes de reenviar.");
        Integer repetido=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE LOWER(correoEstudiante)=? AND id_estudiante<>?",Integer.class,correo,estudiante);
        if(repetido!=null&&repetido>0)throw new IllegalArgumentException("El correo figura en otro expediente; revisa los duplicados.");
        // No reenviar a un correo que se verificó en otra cuenta después del alta.
        Integer otroCorreo=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE LOWER(correo)=? AND id_usuario<>? AND verificado=1
            """,Integer.class,correo.toLowerCase(Locale.ROOT),f.get("id_usuario"));
        if(otroCorreo!=null&&otroCorreo>0)throw new IllegalArgumentException("Ese correo ya está verificado por otra cuenta; revisa el expediente.");
        comprobar();
        String login=String.valueOf(f.get("usuario_login"));
        String urlToken=SgccOtp.token(),mailCode=SgccOtp.codigo(),smsCode=SgccOtp.codigo();
        jdbc.update("""
            UPDATE dbo.sgcc_invitacion_excepcional
            SET hash_token=?,hash_correo=?,hash_sms=?,correo=?,telefono=?,intentos_correo=0,intentos_sms=0,
                vence=DATEADD(MINUTE,10,SYSUTCDATETIME()),ultimo_envio=SYSUTCDATETIME()
            WHERE id_estudiante=? AND completado=0
            """,SgccOtp.hash(secret,"INVITE-TOKEN","SGCC",urlToken),
            SgccOtp.hash(secret,"INVITE-CORREO",login,mailCode),
            SgccOtp.hash(secret,"INVITE-SMS",login,smsCode),correo,telefono,estudiante);
        SimpleMailMessage m=new SimpleMailMessage();m.setFrom(remitente);m.setTo(correo);
        m.setSubject("SGCC · Códigos de activación excepcional");
        m.setText("""
            Código de correo: %s. Vigente 10 minutos.
            Activación: %s/vistas/activacion-excepcional/index.html?token=%s
            Comprueba también el código SMS. Si no solicitaste esto, contacta a Jefatura.
            """.formatted(mailCode,url,urlToken));
        try{
            try{mail.getObject().send(m);}catch(RuntimeException ex){throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CORREO);}
            sms.enviar(telefono,"SGCC: codigo de activacion "+smsCode+". Vigente 10 minutos.");
        }catch(ServicioVerificacionException ex){
            // Si solo llegó un código, ninguno de los dos podrá activar la cuenta.
            // Mantener ultimo_envio para que los reintentos no saturen los proveedores.
            jdbc.update("UPDATE dbo.sgcc_invitacion_excepcional SET vence=SYSUTCDATETIME() WHERE id_estudiante=? AND completado=0",estudiante);
            throw ex;
        }
        return true;
    }
    /** Ruta pública: ambos OTP, enlace aleatorio y contraseña fuerte son necesarios. */
    // GUÍA: Auxiliar de activar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_invitacion_excepcional, usuario, estudiante, rol, sgcc_usuario_recuperacion, sgcc_telefono_verificado, auditoria.
    // Entradas: Map<String, String> datos.
    @Transactional
    public ResponseEntity<?> activar(Map<String,String> datos){
        String token=datos==null?"":String.valueOf(datos.getOrDefault("token",""));
        String email=datos==null?"":String.valueOf(datos.getOrDefault("codigoCorreo",""));
        String celular=datos==null?"":String.valueOf(datos.getOrDefault("codigoSms",""));
        String clave=datos==null?"":String.valueOf(datos.getOrDefault("contrasena",""));
        if(!token.matches("[A-Za-z0-9_-]{43}")||!email.matches("[0-9]{6}")||!celular.matches("[0-9]{6}"))
            return ResponseEntity.badRequest().body(Map.of("mensaje","Enlace o códigos inválidos."));
        if(clave.length()<10||!sgcc.comun.validacion.ClaveBcrypt.longitudAdmitida(clave)||!clave.matches("(?s).*[A-Z].*")||
                !clave.matches("(?s).*[a-z].*")||!clave.matches("(?s).*\\d.*"))
            return ResponseEntity.badRequest().body(Map.of("mensaje","La contraseña necesita 10 caracteres como mínimo y máximo 72 bytes UTF-8, mayúsculas, minúsculas y números."));
        if(secret.length()<32)throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        // Consulta indexada mediante HMAC del enlace; no recorremos cuentas ajenas.
        List<Map<String,Object>> filas=jdbc.queryForList("""
            SELECT i.id_usuario,i.id_estudiante,i.hash_correo,i.hash_sms,
               i.intentos_correo,i.intentos_sms,i.telefono,i.correo,u.usuario_login,
               e.correoEstudiante,e.telefono_internacional,e.telefonoEstudiante
            FROM dbo.sgcc_invitacion_excepcional i WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.usuario u WITH(UPDLOCK,HOLDLOCK) ON u.id_usuario=i.id_usuario
            JOIN dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) ON e.id_estudiante=i.id_estudiante AND e.id_usuario=u.id_usuario
            JOIN dbo.rol r ON r.id_rol=u.id_rol AND r.nombre_rol=N'Estudiante' AND r.rol_activo=1
            WHERE i.hash_token=? AND i.completado=0 AND i.vence>SYSUTCDATETIME()
              AND u.usuario_activo=0 AND e.numero_control=u.usuario_login
              AND e.situacion_registro NOT IN(N'Baja',N'Inactivo',N'Cancelado',N'No registrado',N'Requiere revisión')
            """,SgccOtp.hash(secret,"INVITE-TOKEN","SGCC",token));
        Map<String,Object> f=filas.isEmpty()?null:filas.get(0);
        if(f==null)return ResponseEntity.status(400).body(Map.of("mensaje","Enlace no válido o vencido."));
        // V20.28.8: un enlace enviado antes de corregir contactos no puede activar la cuenta.
        String telActual=f.get("telefono_internacional")==null?"":String.valueOf(f.get("telefono_internacional"));
        if(telActual.isBlank()&&f.get("telefonoEstudiante")!=null)
            telActual=IdentidadInclusiva.normalizarTelefono(String.valueOf(f.get("telefonoEstudiante")));
        if(!String.valueOf(f.get("correo")).equalsIgnoreCase(String.valueOf(f.get("correoEstudiante"))) ||
           !String.valueOf(f.get("telefono")).equals(telActual))
            return ResponseEntity.status(409).body(Map.of("mensaje","Los contactos cambiaron. Solicita una nueva invitación a Jefatura."));
        int uid=((Number)f.get("id_usuario")).intValue();String login=String.valueOf(f.get("usuario_login"));
        if(((Number)f.get("intentos_correo")).intValue()>=5||((Number)f.get("intentos_sms")).intValue()>=5)
            return ResponseEntity.status(429).body(Map.of("mensaje","Demasiados intentos. Solicita revisión a Jefatura."));
        boolean emailOk=SgccOtp.mismo((byte[])f.get("hash_correo"),SgccOtp.hash(secret,"INVITE-CORREO",login,email));
        boolean celularOk=SgccOtp.mismo((byte[])f.get("hash_sms"),SgccOtp.hash(secret,"INVITE-SMS",login,celular));
        if(!emailOk||!celularOk){
            jdbc.update("""
                UPDATE dbo.sgcc_invitacion_excepcional SET
                intentos_correo=CASE WHEN ?=0 AND intentos_correo<5 THEN intentos_correo+1 ELSE intentos_correo END,
                intentos_sms=CASE WHEN ?=0 AND intentos_sms<5 THEN intentos_sms+1 ELSE intentos_sms END
                WHERE id_usuario=?
                """,emailOk?1:0,celularOk?1:0,uid);
            return ResponseEntity.badRequest().body(Map.of("mensaje","Código incorrecto, vencido o agotado."));
        }
        // El correo podría haber sido verificado por otra cuenta DESPUÉS de emitir
        // esta invitación. Volver a comprobar bajo bloqueo antes de activarla.
        Integer otroCorreo=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE LOWER(correo)=? AND id_usuario<>? AND verificado=1
            """,Integer.class,String.valueOf(f.get("correo")).toLowerCase(Locale.ROOT),uid);
        if(otroCorreo!=null&&otroCorreo>0)
            return ResponseEntity.status(409).body(Map.of("mensaje","Ese correo ya está verificado por otra cuenta; solicita revisión a Jefatura."));
        int cambiado=jdbc.update("UPDATE dbo.usuario SET contrasena_hash=?,usuario_activo=1,requiere_cambio_contrasena=0 WHERE id_usuario=? AND usuario_activo=0",
                bcrypt.encode(clave),uid);
        if(cambiado!=1)return ResponseEntity.status(409).body(Map.of("mensaje","La cuenta requiere revisión antes de activarse."));
        jdbc.update("UPDATE dbo.sgcc_invitacion_excepcional SET completado=1 WHERE id_usuario=? AND completado=0",uid);
        jdbc.update("""
            INSERT INTO dbo.sgcc_usuario_recuperacion(id_usuario,correo,metodo,verificado,version_credencial,fecha_actualizacion)
            VALUES(?,?,'CODIGO',1,0,SYSUTCDATETIME())
            """,uid,f.get("correo"));
        jdbc.update("""
            INSERT INTO dbo.sgcc_telefono_verificado(id_usuario,telefono) VALUES(?,?)
            """,uid,f.get("telefono"));
        jdbc.update("UPDATE dbo.estudiante SET telefono_internacional=? WHERE id_usuario=?",f.get("telefono"),uid);
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
            VALUES(?,N'ACTIVACION_EXCEPCIONAL',N'usuario',?,N'Correo y SMS comprobados',SYSDATETIME())
            """,uid,String.valueOf(uid));
        return ResponseEntity.ok(Map.of("mensaje","Cuenta activada: entra con tu matrícula y la contraseña que acabas de establecer."));
    }
}
