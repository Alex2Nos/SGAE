/*
 * GUÍA SGCC UI13.39 | Servicio de Acceso, padrón y cuentas: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/EstadoVerificacionService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: EstadoVerificacionService, faltantes, esquemaListo, fila, estado.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/EstadoVerificacionService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: faltantes, esquemaListo, fila, estado
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.autenticacion;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.JavaMailSenderImpl;
import org.springframework.stereotype.Service;

/** V20.28.6 | Estado de servicios. Diagnóstico de solo lectura para Administración.
 * No se envían mensajes, no se imprimen secretos ni se cambia el estado de una cuenta.
 * Las comprobaciones de conexión son opcionales: no garantizan la entrega de códigos.
 */
@Service
public class EstadoVerificacionService {
    private final JdbcTemplate jdbc;
    private final SgccSmsGateway sms;
    private final ObjectProvider<JavaMailSender> mail;
    private final String host,from,usuario,clave,secret,otp,recuperacion;
    private final boolean auth;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    public EstadoVerificacionService(JdbcTemplate jdbc,SgccSmsGateway sms,ObjectProvider<JavaMailSender> mail,
        @Value("${spring.mail.host:}") String host,@Value("${sgcc.mail.from:}") String from,
        @Value("${spring.mail.username:}") String usuario,@Value("${spring.mail.password:}") String clave,
        @Value("${spring.mail.properties.mail.smtp.auth:true}") boolean auth,
        @Value("${sgcc.autoregistro.secret:}") String secret,@Value("${sgcc.otp.secret:}") String otp,
        @Value("${sgcc.recovery.secret:}") String recuperacion){
        this.jdbc=jdbc;this.sms=sms;this.mail=mail;this.host=host;this.from=from;this.usuario=usuario;
        this.clave=clave;this.auth=auth;this.secret=secret;this.otp=otp;this.recuperacion=recuperacion;
    }
    /** Lista de dependencias del autorregistro. Se consulta metadata, nunca datos personales. */
    static final String[] TABLAS={"sgcc_autoregistro_libre","sgcc_autoregistro_limite_ip","sgcc_asignacion_no_control_libre",
        "sgcc_telefono_verificado","sgcc_ventana_activacion","sgcc_usuario_recuperacion","sgcc_padron_aspirante",
        "estudiante","usuario","rol","periodo","carrera","genero_catalogo","auditoria","sgcc_autoregistro_codigo","sgcc_credito_extraescolar","sgcc_credito_evidencia","sgcc_regla_credito"};
    static final String[][] COLUMNAS={
        {"sgcc_autoregistro_libre","telefono"},{"sgcc_autoregistro_libre","codigo_sms_hmac"},{"sgcc_autoregistro_libre","intentos_sms"},
        {"sgcc_autoregistro_libre","identificador_provisional"},{"estudiante","telefono_internacional"},
        {"estudiante","numero_control"},{"estudiante","situacion_registro"},{"sgcc_telefono_verificado","telefono"},
        {"sgcc_usuario_recuperacion","version_credencial"}
    };
    // GUÍA: Auxiliar de faltantes: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForList.
    // Entradas: JdbcTemplate jdbc.
    public static List<String> faltantes(JdbcTemplate jdbc){
        List<String> faltan=new ArrayList<>();
        // Una consulta de metadata evita decenas de viajes a SQL Server por cada aspirante.
        List<Map<String,Object>> datos=jdbc.queryForList("SELECT t.name AS tabla,c.name AS columna FROM sys.tables t JOIN sys.schemas s ON t.schema_id=s.schema_id JOIN sys.columns c ON c.object_id=t.object_id WHERE s.name=N'dbo'");
        java.util.Set<String> tablas=new java.util.HashSet<>(), columnas=new java.util.HashSet<>();
        for(var dato:datos){String t=String.valueOf(dato.get("tabla"));tablas.add(t);columnas.add(t+"."+dato.get("columna"));}
        for(String t:TABLAS)if(!tablas.contains(t))faltan.add(t);
        for(String[] c:COLUMNAS)if(tablas.contains(c[0])&&!columnas.contains(c[0]+"."+c[1]))faltan.add(c[0]+"."+c[1]);
        return faltan;
    }
    // GUÍA: Comprobación de esquema listo. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: JdbcTemplate jdbc.
    public static boolean esquemaListo(JdbcTemplate jdbc){return faltantes(jdbc).isEmpty();}
    // GUÍA: Auxiliar de fila: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String nombre, String estado, String detalle.
    private static Map<String,String> fila(String nombre,String estado,String detalle){return Map.of("servicio",nombre,"estado",estado,"detalle",detalle);}
    // GUÍA: Comprobación de estado. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: sgcc_ventana_activacion. Llama a: queryForObject.
    // Entradas: boolean probar.
    public Map<String,Object> estado(boolean probar){
        List<Map<String,String>> filas=new ArrayList<>();
        boolean bd=false;
        try{
            List<String> faltan=faltantes(jdbc);bd=faltan.isEmpty();
            // El flujo ordinario no depende de las tablas exclusivas de autorregistro libre/SMS.
            List<String> obligatorias=faltan.stream().filter(x->!x.startsWith("sgcc_autoregistro_libre")&&!x.startsWith("sgcc_asignacion_no_control_libre")&&!x.startsWith("sgcc_telefono_verificado")&&!x.equals("estudiante.telefono_internacional")).toList();
            bd=obligatorias.isEmpty();
            filas.add(fila("SQL Server",bd?"Correcto":"Incompleto",bd?"Conexión y dependencias del padrón/créditos disponibles.":"Faltan: "+String.join(", ",obligatorias)+". Revisa SQL 07, 19 y el diagnóstico de entrega."));
        }catch(RuntimeException ex){filas.add(fila("SQL Server","No disponible","No se pudo consultar la estructura. Revisa SGCC_DB_URL y permisos."));}
        JavaMailSender remitente=null;
        try{remitente=mail.getIfAvailable();}catch(RuntimeException ignored){}
        boolean correo=!host.isBlank()&&!from.isBlank()&&remitente!=null&&(!auth||(!usuario.isBlank()&&!clave.isBlank()));
        String correoEstado=correo?"Configurado":"Falta configurar";
        String correoDetalle=correo?"Configuración presente. No acredita entrega de mensajes.":"Faltantes: "+String.join(", ",java.util.stream.Stream.of(host.isBlank()?"servidor SMTP":null,from.isBlank()?"remitente":null,remitente==null?"componente JavaMailSender":null,auth&&usuario.isBlank()?"usuario SMTP":null,auth&&clave.isBlank()?"contraseña SMTP":null).filter(java.util.Objects::nonNull).toList())+". Revisa el arranque del servidor.";
        if(probar&&correo){
            if(remitente instanceof JavaMailSenderImpl smtp){
                try{smtp.testConnection();correoEstado="Conexión correcta";correoDetalle="SMTP aceptó la conexión/autenticación. No se envió correo.";}
                catch(Exception ex){correoEstado="No disponible";correoDetalle=ex instanceof org.springframework.mail.MailAuthenticationException ? "SMTP rechazó la autenticación. Revisa la contraseña de aplicación." : "No se pudo conectar o autenticar con SMTP. Revisa red, puerto y credenciales.";}
            }else{correoEstado="Sin prueba";correoDetalle="El proveedor de correo no ofrece prueba de conexión en esta implementación.";}
        }
        filas.add(fila("Correo SMTP",correoEstado,correoDetalle));
        boolean smsConfigurado=sms.configurado();
        String smsEstado=smsConfigurado?"Configurado":"Opcional para padrón";
        String smsDetalle=smsConfigurado?"Credenciales y remitente presentes. No acredita entrega de SMS.":"No se requiere para padrón ordinario. Solo invitaciones excepcionales y contactos con SMS.";
        if(probar&&smsConfigurado){boolean conectado=sms.comprobarConexion();smsEstado=conectado?"Conexión correcta":"No disponible";
            smsDetalle=conectado?"Twilio aceptó la consulta de cuenta. No se envió SMS; verifica saldo, remitente y permisos de destino por separado.":"Twilio no aceptó la consulta de cuenta o no respondió.";}
        filas.add(fila("SMS Twilio",smsEstado,smsDetalle));
        boolean secreto=secret.length()>=32, otpListo=otp.length()>=32;
        filas.add(fila("Secreto autorregistro",secreto?"Configurado":"Falta configurar","SGCC_AUTOREGISTRO_SECRET: mínimo 32 caracteres; no se muestra el valor."));
        filas.add(fila("Secreto invitaciones y contactos",otpListo?"Configurado":"Falta configurar","SGCC_OTP_SECRET: mínimo 32 caracteres; distinto del secreto de autorregistro."));
        // V20.28.8: el cambio de correo y la recuperación usan un tercer secreto independiente.
        filas.add(fila("Secreto de recuperación",recuperacion.length()>=32?"Configurado":"Falta configurar","SGCC_RECOVERY_SECRET: mínimo 32 caracteres, distinto de los otros secretos."));
        boolean ventana=false;
        if(bd)try{
            Integer activa=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_ventana_activacion WHERE id_ventana=1 AND habilitado=1 AND ? BETWEEN fecha_inicio AND fecha_fin",Integer.class,java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
            ventana=activa!=null&&activa>0;filas.add(fila("Ventana de inscripción",ventana?"Abierta":"Cerrada",ventana?"Hoy está dentro del periodo habilitado.":"Revisa fechas y habilitación en Periodo de inscripciones."));
        }catch(RuntimeException ex){filas.add(fila("Ventana de inscripción","No disponible","No se pudo comprobar el periodo."));}
        return Map.of("servicios",filas,"configuracionLista",bd&&correo&&secreto&&ventana&&(!probar||"Conexión correcta".equals(correoEstado)),"pruebaConexion",probar);
    }
}
