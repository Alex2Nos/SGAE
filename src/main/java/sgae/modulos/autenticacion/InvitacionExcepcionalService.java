// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/InvitacionExcepcionalService.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Locale;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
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
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.PlatformTransactionManager;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.TransactionDefinition;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.support.TransactionSynchronization;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.support.TransactionSynchronizationManager;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.support.TransactionTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.slf4j.Logger;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.slf4j.LoggerFactory;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.IdentidadInclusiva;

// [BÁSICO] Clase InvitacionExcepcionalService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class InvitacionExcepcionalService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final Logger log=LoggerFactory.getLogger(InvitacionExcepcionalService.class);
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final TransactionTemplate envioIndependiente;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate jdbc;
    // [BÁSICO] Clase Resultado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public static final class Resultado {
        // [BÁSICO] Prepara un valor llamado estado; se reutiliza en las instrucciones siguientes.
        private String estado, mensaje;
        // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado <init>; se reutiliza en las instrucciones siguientes.
        private Resultado(String estado,String mensaje){this.estado=estado;this.mensaje=mensaje;}
        // [BÁSICO] Función/método getEstado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getEstado; se reutiliza en las instrucciones siguientes.
        public String getEstado(){return estado;}
        // [BÁSICO] Función/método getMensaje: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getMensaje; se reutiliza en las instrucciones siguientes.
        public String getMensaje(){return mensaje;}
        // [BÁSICO] Función/método actualizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado actualizar; se reutiliza en las instrucciones siguientes.
        private void actualizar(String estado,String mensaje){this.estado=estado;this.mensaje=mensaje;}
    }
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SgaeSmsGateway sms;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final ObjectProvider<JavaMailSender> mail;
    // [BÁSICO] Prepara un valor llamado remitente; se reutiliza en las instrucciones siguientes.
    private final String remitente,secret,url,host;
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public InvitacionExcepcionalService(JdbcTemplate jdbc,SgaeSmsGateway sms,
        // [BÁSICO] Prepara un valor llamado mail; se reutiliza en las instrucciones siguientes.
        ObjectProvider<JavaMailSender> mail,@Value("${sgae.mail.from:}") String remitente,
        // [BÁSICO] Prepara un valor llamado secret; se reutiliza en las instrucciones siguientes.
        @Value("${sgae.otp.secret:}") String secret,
        // [BÁSICO] Prepara un valor llamado url; se reutiliza en las instrucciones siguientes.
        @Value("${sgae.public-url:http://localhost:8082}") String url,
        // [BÁSICO] Prepara un valor llamado host; se reutiliza en las instrucciones siguientes.
        @Value("${spring.mail.host:}") String host, PlatformTransactionManager transacciones){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.jdbc=jdbc;this.sms=sms;this.mail=mail;this.remitente=remitente;this.secret=secret;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.url=url.replaceAll("/+$","");this.host=host;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.envioIndependiente=new TransactionTemplate(transacciones);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.envioIndependiente.setPropagationBehavior(TransactionDefinition.PROPAGATION_REQUIRES_NEW);
    }
    // [BÁSICO] Función/método comprobar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private void comprobar(){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(secret.length()<32)throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(host.isBlank()||remitente.isBlank()||mail.getIfAvailable()==null)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CORREO);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!url.startsWith("https://")&&!url.startsWith("http://localhost:")&&!url.startsWith("http://127.0.0.1:"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        sms.comprobarConfiguracion();
    }
    // [BÁSICO] Función/método preparar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public Resultado preparar(int idEstudiante){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!TransactionSynchronizationManager.isActualTransactionActive() ||
           !TransactionSynchronizationManager.isSynchronizationActive())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalStateException("El alta excepcional requiere una transacción activa.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado est; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> est=jdbc.queryForList("""
            SELECT id_estudiante,id_usuario,numero_control,correoEstudiante,
                   telefono_internacional,telefonoEstudiante
            FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?
            """,idEstudiante);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(est.isEmpty())throw new IllegalArgumentException("No se encontró el expediente del estudiante.");
        // [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
        Map<String,Object> e=est.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!sgae.modulos.inscripciones.IdentidadInscripcion.valida(new sgae.comun.persistencia.SqlRepository(jdbc),idEstudiante))throw new IllegalArgumentException("La identidad académica requiere revisión institucional.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(e.get("id_usuario") instanceof Number id){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado vigente; se reut…
            Integer vigente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE id_usuario=? AND usuario_activo=1",Integer.class,id.intValue());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(vigente!=null&&vigente>0)return new Resultado("ACTIVA","Registro guardado. El estudiante ya tiene una cuenta activa.");  
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado pendiente; se reutiliza en las instrucciones siguientes.
            Integer pendiente=jdbc.queryForObject("""
                SELECT (SELECT COUNT(*) FROM dbo.sgcc_invitacion_excepcional WHERE id_usuario=? AND completado=0)
                     + (SELECT COUNT(*) FROM dbo.sgcc_codigo_activacion WHERE id_usuario=? AND consumido=0)
                """,Integer.class,id.intValue(),id.intValue());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(pendiente!=null&&pendiente>0)return new Resultado("PENDIENTE_EXISTENTE","Registro guardado. Ya existe una activación pendiente; no se creó otra cuenta.");
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La cuenta inactiva requiere revisión de Jefatura antes de inscribir.");
        }
        // [BÁSICO] Prepara un valor llamado correo; se reutiliza en las instrucciones siguientes.
        String correo=String.valueOf(e.get("correoEstudiante")==null?"":e.get("correoEstudiante")).trim().toLowerCase(Locale.ROOT);
        // [BÁSICO] Prepara un valor llamado telefono; se reutiliza en las instrucciones siguientes.
        String telefono=String.valueOf(e.get("telefono_internacional")==null?"":e.get("telefono_internacional")).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(telefono.isBlank()&&e.get("telefonoEstudiante")!=null)
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            telefono=IdentidadInclusiva.normalizarTelefono(String.valueOf(e.get("telefonoEstudiante")));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!correo.matches("^[^\\s@]{1,64}@[^\\s@]{1,180}\\.[A-Za-z]{2,24}$"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Para crear la cuenta excepcional, registra un correo válido.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!IdentidadInclusiva.telefonoValido(telefono)||telefono.isBlank())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Para crear la cuenta excepcional, registra un teléfono internacional válido.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado correoEnUso; se reutiliza en las instrucciones siguientes.
        Integer correoEnUso=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK) WHERE LOWER(correo)=? AND verificado=1
            """,Integer.class,correo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(correoEnUso!=null&&correoEnUso>0)throw new IllegalArgumentException("El correo ya está verificado por otra cuenta.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado otroExpediente; se reutiliza en las instrucciones siguientes.
        Integer otroExpediente=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE LOWER(correoEstudiante)=? AND id_estudiante<>?
            """,Integer.class,correo,idEstudiante);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(otroExpediente!=null&&otroExpediente>0)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El correo aparece en otro expediente; revisa duplicados antes de invitar.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado roles; se reutil…
        List<Integer> roles=jdbc.queryForList("SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante' AND rol_activo=1",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(roles.size()!=1)throw new IllegalArgumentException("Se necesita exactamente un rol Estudiante activo. Solicita revisión a Administración.");
        // [BÁSICO] Prepara un valor llamado rol; se reutiliza en las instrucciones siguientes.
        Integer rol=roles.get(0);
        // [BÁSICO] Prepara un valor llamado login; se reutiliza en las instrucciones siguientes.
        String login=String.valueOf(e.get("numero_control"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado ocupados; se reu…
        Integer ocupados=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE usuario_login=?",Integer.class,login);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(ocupados!=null&&ocupados!=0)throw new IllegalArgumentException("La matrícula ya pertenece a otra cuenta; requiere revisión manual.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes.
        Integer usuario=jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,usuario_activo,fecha_creacion)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES(?,?,?,1,0,SYSDATETIME());
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Integer.class,rol,login,bcrypt.encode(SgaeOtp.token()));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado vinculado; se re…
        int vinculado=jdbc.update("UPDATE dbo.estudiante SET id_usuario=? WHERE id_estudiante=? AND id_usuario IS NULL",usuario,idEstudiante);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(vinculado!=1)throw new IllegalStateException("No se pudo vincular la cuenta al expediente.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT dbo.sgcc_invitacion_excepcional(id_estudiante,id_usuario,correo,telefono,
                hash_token,hash_correo,hash_sms,vence,ultimo_envio)
            VALUES(?,?,?,?,?,?,?,SYSUTCDATETIME(),CONVERT(datetime2,'20000101',112))
            """,idEstudiante,usuario,correo,telefono,
            java.util.Base64.getUrlDecoder().decode(SgaeOtp.token()),
            java.util.Base64.getUrlDecoder().decode(SgaeOtp.token()),
            java.util.Base64.getUrlDecoder().decode(SgaeOtp.token()));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Resultado resultado=new Resultado("PREPARADA","Registro guardado. Cuenta inactiva, pendiente de enviar la invitación.");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization(){
            // [BÁSICO] Función/método afterCommit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
            @Override public void afterCommit(){
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                try{
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    envioIndependiente.executeWithoutResult(tx -> {
                        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                        try{
                            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                            reenviar(idEstudiante);
                        }catch(ServicioVerificacionException ex){
                            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                            resultado.actualizar("PENDIENTE_ENVIO","Alumno guardado y cuenta inactiva. "+
                                ex.motivo().mensaje+" Usa Reenviar activación cuando se restablezca el servicio.");
                        }
                    });
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                    if("PREPARADA".equals(resultado.getEstado()))
                        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                        resultado.actualizar("ENVIO_ACEPTADO","Alumno guardado. Solicitudes de correo y SMS aceptadas; cuenta pendiente de verificar ambos códigos.");
                }catch(RuntimeException ex){
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    log.warn("Alta excepcional confirmada; invitación pendiente ({}).",ex.getClass().getSimpleName());
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    resultado.actualizar("PENDIENTE_ENVIO","Alumno guardado y cuenta inactiva. No se completó el envío; revisa Estado de servicios y usa Reenviar activación.");
                }
            }
        });
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return resultado;
    }
    // [BÁSICO] Función/método reenviar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional(noRollbackFor=ServicioVerificacionException.class)
    public boolean reenviar(int estudiante){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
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
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(filas.isEmpty())throw new IllegalArgumentException("No existe una invitación pendiente para este estudiante.");
        // [BÁSICO] Prepara un valor llamado f; se reutiliza en las instrucciones siguientes.
        Map<String,Object> f=filas.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(Boolean.TRUE.equals(f.get("completado")))throw new IllegalArgumentException("La invitación ya se utilizó.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cooldown; se reutiliza en las instrucciones siguientes.
        Integer cooldown=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_invitacion_excepcional
            WHERE id_estudiante=? AND ultimo_envio>DATEADD(MINUTE,-2,SYSUTCDATETIME())
            """,Integer.class,estudiante);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(cooldown!=null&&cooldown>0)throw new IllegalArgumentException("Espera dos minutos para reenviar los códigos.");
        // [BÁSICO] Prepara un valor llamado correo; se reutiliza en las instrucciones siguientes.
        String correo=String.valueOf(f.get("correoEstudiante")==null?"":f.get("correoEstudiante")).trim().toLowerCase(Locale.ROOT);
        // [BÁSICO] Prepara un valor llamado telefono; se reutiliza en las instrucciones siguientes.
        String telefono=String.valueOf(f.get("telefono_internacional")==null?"":f.get("telefono_internacional"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(telefono.isBlank() && f.get("telefonoEstudiante")!=null)
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            telefono=IdentidadInclusiva.normalizarTelefono(String.valueOf(f.get("telefonoEstudiante")));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!correo.matches("^[^\\s@]{1,64}@[^\\s@]{1,180}\\.[A-Za-z]{2,24}$") || telefono.isBlank() || !IdentidadInclusiva.telefonoValido(telefono))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Revisa el correo y teléfono del expediente antes de reenviar.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado repetido; se reu…
        Integer repetido=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE LOWER(correoEstudiante)=? AND id_estudiante<>?",Integer.class,correo,estudiante);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(repetido!=null&&repetido>0)throw new IllegalArgumentException("El correo figura en otro expediente; revisa los duplicados.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado otroCorreo; se reutiliza en las instrucciones siguientes.
        Integer otroCorreo=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE LOWER(correo)=? AND id_usuario<>? AND verificado=1
            """,Integer.class,correo.toLowerCase(Locale.ROOT),f.get("id_usuario"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(otroCorreo!=null&&otroCorreo>0)throw new IllegalArgumentException("Ese correo ya está verificado por otra cuenta; revisa el expediente.");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        comprobar();
        // [BÁSICO] Prepara un valor llamado login; se reutiliza en las instrucciones siguientes.
        String login=String.valueOf(f.get("usuario_login"));
        // [BÁSICO] Prepara un valor llamado urlToken; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String urlToken=SgaeOtp.token(),mailCode=SgaeOtp.codigo(),smsCode=SgaeOtp.codigo();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            UPDATE dbo.sgcc_invitacion_excepcional
            SET hash_token=?,hash_correo=?,hash_sms=?,correo=?,telefono=?,intentos_correo=0,intentos_sms=0,
                vence=DATEADD(MINUTE,10,SYSUTCDATETIME()),ultimo_envio=SYSUTCDATETIME()
            WHERE id_estudiante=? AND completado=0
            """,SgaeOtp.hash(secret,"INVITE-TOKEN","SGCC",urlToken),
            SgaeOtp.hash(secret,"INVITE-CORREO",login,mailCode),
            SgaeOtp.hash(secret,"INVITE-SMS",login,smsCode),correo,telefono,estudiante);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        SimpleMailMessage m=new SimpleMailMessage();m.setFrom(remitente);m.setTo(correo);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        m.setSubject("SGAE · Códigos de activación excepcional");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        m.setText("""
            Código de correo: %s. Vigente 10 minutos.
            Activación: %s/vistas/activacion-excepcional/index.html?token=%s
            Comprueba también el código SMS. Si no solicitaste esto, contacta a Jefatura.
            """.formatted(mailCode,url,urlToken));
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try{mail.getObject().send(m);}catch(RuntimeException ex){throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CORREO);}
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            sms.enviar(telefono,"SGAE: codigo de activacion "+smsCode+". Vigente 10 minutos.");
        }catch(ServicioVerificacionException ex){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_invitacion_excepcional SET vence=SYSUTCDATETIME() WHERE id_estudiante=? AND completado=0",estudiante);
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw ex;
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return true;
    }
    // [BÁSICO] Función/método activar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> activar(Map<String,String> datos){
        // [BÁSICO] Prepara un valor llamado token; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String token=datos==null?"":String.valueOf(datos.getOrDefault("token",""));
        // [BÁSICO] Prepara un valor llamado email; se reutiliza en las instrucciones siguientes.
        String email=datos==null?"":String.valueOf(datos.getOrDefault("codigoCorreo",""));
        // [BÁSICO] Prepara un valor llamado celular; se reutiliza en las instrucciones siguientes.
        String celular=datos==null?"":String.valueOf(datos.getOrDefault("codigoSms",""));
        // [BÁSICO] Prepara un valor llamado clave; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String clave=datos==null?"":String.valueOf(datos.getOrDefault("contrasena",""));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!token.matches("[A-Za-z0-9_-]{43}")||!email.matches("[0-9]{6}")||!celular.matches("[0-9]{6}"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","Enlace o códigos inválidos."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(clave.length()<10||!sgae.comun.validacion.ClaveBcrypt.longitudAdmitida(clave)||!clave.matches("(?s).*[A-Z].*")||
                !clave.matches("(?s).*[a-z].*")||!clave.matches("(?s).*\\d.*"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","La contraseña necesita 10 caracteres como mínimo y máximo 72 bytes UTF-8, mayúsculas, minúsculas y números."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(secret.length()<32)throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.CONFIGURACION);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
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
            """,SgaeOtp.hash(secret,"INVITE-TOKEN","SGCC",token));
        // [BÁSICO] Prepara un valor llamado f; se reutiliza en las instrucciones siguientes.
        Map<String,Object> f=filas.isEmpty()?null:filas.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(f==null)return ResponseEntity.status(400).body(Map.of("mensaje","Enlace no válido o vencido."));
        // [BÁSICO] Prepara un valor llamado telActual; se reutiliza en las instrucciones siguientes.
        String telActual=f.get("telefono_internacional")==null?"":String.valueOf(f.get("telefono_internacional"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(telActual.isBlank()&&f.get("telefonoEstudiante")!=null)
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            telActual=IdentidadInclusiva.normalizarTelefono(String.valueOf(f.get("telefonoEstudiante")));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!String.valueOf(f.get("correo")).equalsIgnoreCase(String.valueOf(f.get("correoEstudiante"))) ||
           !String.valueOf(f.get("telefono")).equals(telActual))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","Los contactos cambiaron. Solicita una nueva invitación a Jefatura."));
        // [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes.
        int uid=((Number)f.get("id_usuario")).intValue();String login=String.valueOf(f.get("usuario_login"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(((Number)f.get("intentos_correo")).intValue()>=5||((Number)f.get("intentos_sms")).intValue()>=5)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(429).body(Map.of("mensaje","Demasiados intentos. Solicita revisión a Jefatura."));
        // [BÁSICO] Prepara un valor llamado emailOk; se reutiliza en las instrucciones siguientes.
        boolean emailOk=SgaeOtp.mismo((byte[])f.get("hash_correo"),SgaeOtp.hash(secret,"INVITE-CORREO",login,email));
        // [BÁSICO] Prepara un valor llamado celularOk; se reutiliza en las instrucciones siguientes.
        boolean celularOk=SgaeOtp.mismo((byte[])f.get("hash_sms"),SgaeOtp.hash(secret,"INVITE-SMS",login,celular));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!emailOk||!celularOk){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.update("""
                UPDATE dbo.sgcc_invitacion_excepcional SET
                intentos_correo=CASE WHEN ?=0 AND intentos_correo<5 THEN intentos_correo+1 ELSE intentos_correo END,
                intentos_sms=CASE WHEN ?=0 AND intentos_sms<5 THEN intentos_sms+1 ELSE intentos_sms END
                WHERE id_usuario=?
                """,emailOk?1:0,celularOk?1:0,uid);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","Código incorrecto, vencido o agotado."));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado otroCorreo; se reutiliza en las instrucciones siguientes.
        Integer otroCorreo=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion WITH(UPDLOCK,HOLDLOCK)
            WHERE LOWER(correo)=? AND id_usuario<>? AND verificado=1
            """,Integer.class,String.valueOf(f.get("correo")).toLowerCase(Locale.ROOT),uid);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(otroCorreo!=null&&otroCorreo>0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","Ese correo ya está verificado por otra cuenta; solicita revisión a Jefatura."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado cambiado; se reu…
        int cambiado=jdbc.update("UPDATE dbo.usuario SET contrasena_hash=?,usuario_activo=1,requiere_cambio_contrasena=0 WHERE id_usuario=? AND usuario_activo=0",
                bcrypt.encode(clave),uid);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cambiado!=1)return ResponseEntity.status(409).body(Map.of("mensaje","La cuenta requiere revisión antes de activarse."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_invitacion_excepcional SET completado=1 WHERE id_usuario=? AND completado=0",uid);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT INTO dbo.sgcc_usuario_recuperacion(id_usuario,correo,metodo,verificado,version_credencial,fecha_actualizacion)
            VALUES(?,?,'CODIGO',1,0,SYSUTCDATETIME())
            """,uid,f.get("correo"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT INTO dbo.sgcc_telefono_verificado(id_usuario,telefono) VALUES(?,?)
            """,uid,f.get("telefono"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.estudiante SET telefono_internacional=? WHERE id_usuario=?",f.get("telefono"),uid);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
            VALUES(?,N'ACTIVACION_EXCEPCIONAL',N'usuario',?,N'Correo y SMS comprobados',SYSDATETIME())
            """,uid,String.valueOf(uid));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Cuenta activada: entra con tu matrícula y la contraseña que acabas de establecer."));
    }
}
