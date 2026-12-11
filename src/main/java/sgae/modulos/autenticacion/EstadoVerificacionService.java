// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/EstadoVerificacionService.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.ArrayList;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.beans.factory.ObjectProvider;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.beans.factory.annotation.Value;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.jdbc.core.JdbcTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mail.javamail.JavaMailSender;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mail.javamail.JavaMailSenderImpl;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;

// [BÁSICO] Clase EstadoVerificacionService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class EstadoVerificacionService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SgaeSmsGateway sms;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final ObjectProvider<JavaMailSender> mail;
    // [BÁSICO] Prepara un valor llamado host; se reutiliza en las instrucciones siguientes.
    private final String host,from,usuario,clave,secret,otp,recuperacion;
    // [BÁSICO] Prepara un valor llamado auth; se reutiliza en las instrucciones siguientes.
    private final boolean auth;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public EstadoVerificacionService(JdbcTemplate jdbc,SgaeSmsGateway sms,ObjectProvider<JavaMailSender> mail,
        // [BÁSICO] Prepara un valor llamado host; se reutiliza en las instrucciones siguientes.
        @Value("${spring.mail.host:}") String host,@Value("${sgae.mail.from:}") String from,
        // [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        @Value("${spring.mail.username:}") String usuario,@Value("${spring.mail.password:}") String clave,
        // [BÁSICO] Prepara un valor llamado auth; se reutiliza en las instrucciones siguientes.
        @Value("${spring.mail.properties.mail.smtp.auth:true}") boolean auth,
        // [BÁSICO] Prepara un valor llamado secret; se reutiliza en las instrucciones siguientes.
        @Value("${sgae.autoregistro.secret:}") String secret,@Value("${sgae.otp.secret:}") String otp,
        // [BÁSICO] Prepara un valor llamado recuperacion; se reutiliza en las instrucciones siguientes.
        @Value("${sgae.recovery.secret:}") String recuperacion){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.jdbc=jdbc;this.sms=sms;this.mail=mail;this.host=host;this.from=from;this.usuario=usuario;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.clave=clave;this.auth=auth;this.secret=secret;this.otp=otp;this.recuperacion=recuperacion;
    }
    // [BÁSICO] Prepara un valor llamado TABLAS; se reutiliza en las instrucciones siguientes.
    static final String[] TABLAS={"sgcc_autoregistro_libre","sgcc_autoregistro_limite_ip","sgcc_asignacion_no_control_libre",
        "sgcc_telefono_verificado","sgcc_ventana_activacion","sgcc_usuario_recuperacion","sgcc_padron_aspirante",
        "estudiante","usuario","rol","periodo","carrera","genero_catalogo","auditoria","sgcc_autoregistro_codigo","sgcc_credito_extraescolar","sgcc_credito_evidencia","sgcc_regla_credito"};
    // [BÁSICO] Prepara un valor llamado COLUMNAS; se reutiliza en las instrucciones siguientes.
    static final String[][] COLUMNAS={
        {"sgcc_autoregistro_libre","telefono"},{"sgcc_autoregistro_libre","codigo_sms_hmac"},{"sgcc_autoregistro_libre","intentos_sms"},
        {"sgcc_autoregistro_libre","identificador_provisional"},{"estudiante","telefono_internacional"},
        {"estudiante","numero_control"},{"estudiante","situacion_registro"},{"sgcc_telefono_verificado","telefono"},
        {"sgcc_usuario_recuperacion","version_credencial"}
    };
    // [BÁSICO] Función/método faltantes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado faltantes; se reutiliza en las instrucciones siguientes.
    public static List<String> faltantes(JdbcTemplate jdbc){
        // [BÁSICO] Prepara un valor llamado faltan; se reutiliza en las instrucciones siguientes.
        List<String> faltan=new ArrayList<>();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado datos; se reutil…
        List<Map<String,Object>> datos=jdbc.queryForList("SELECT t.name AS tabla,c.name AS columna FROM sys.tables t JOIN sys.schemas s ON t.schema_id=s.schema_id JOIN sys.columns c ON c.object_id=t.object_id WHERE s.name=N'dbo'");
        // [BÁSICO] Prepara un valor llamado tablas; se reutiliza en las instrucciones siguientes.
        java.util.Set<String> tablas=new java.util.HashSet<>(), columnas=new java.util.HashSet<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var dato:datos){String t=String.valueOf(dato.get("tabla"));tablas.add(t);columnas.add(t+"."+dato.get("columna"));}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(String t:TABLAS)if(!tablas.contains(t))faltan.add(t);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(String[] c:COLUMNAS)if(tablas.contains(c[0])&&!columnas.contains(c[0]+"."+c[1]))faltan.add(c[0]+"."+c[1]);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return faltan;
    }
    // [BÁSICO] Función/método esquemaListo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado esquemaListo; se reutiliza en las instrucciones siguientes.
    public static boolean esquemaListo(JdbcTemplate jdbc){return faltantes(jdbc).isEmpty();}
    // [BÁSICO] Función/método fila: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado fila; se reutiliza en las instrucciones siguientes.
    private static Map<String,String> fila(String nombre,String estado,String detalle){return Map.of("servicio",nombre,"estado",estado,"detalle",detalle);}
    // [BÁSICO] Función/método estado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado estado; se reutiliza en las instrucciones siguientes.
    public Map<String,Object> estado(boolean probar){
        // [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        List<Map<String,String>> filas=new ArrayList<>();
        // [BÁSICO] Prepara un valor llamado bd; se reutiliza en las instrucciones siguientes.
        boolean bd=false;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Prepara un valor llamado faltan; se reutiliza en las instrucciones siguientes.
            List<String> faltan=faltantes(jdbc);bd=faltan.isEmpty();
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado obligatorias; se reutiliza en las instrucciones siguientes.
            List<String> obligatorias=faltan.stream().filter(x->!x.startsWith("sgcc_autoregistro_libre")&&!x.startsWith("sgcc_asignacion_no_control_libre")&&!x.startsWith("sgcc_telefono_verificado")&&!x.equals("estudiante.telefono_internacional")).toList();
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            bd=obligatorias.isEmpty();
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            filas.add(fila("SQL Server",bd?"Correcto":"Incompleto",bd?"Conexión y dependencias del padrón/créditos disponibles.":"Faltan: "+String.join(", ",obligatorias)+". Revisa SQL 07, 19 y el diagnóstico de entrega."));
        }catch(RuntimeException ex){filas.add(fila("SQL Server","No disponible","No se pudo consultar la estructura. Revisa SGCC_DB_URL y permisos."));}
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        JavaMailSender remitente=null;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{remitente=mail.getIfAvailable();}catch(RuntimeException ignored){}
        // [BÁSICO] Prepara un valor llamado correo; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        boolean correo=!host.isBlank()&&!from.isBlank()&&remitente!=null&&(!auth||(!usuario.isBlank()&&!clave.isBlank()));
        // [BÁSICO] Prepara un valor llamado correoEstado; se reutiliza en las instrucciones siguientes.
        String correoEstado=correo?"Configurado":"Falta configurar";
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado correoDetalle; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String correoDetalle=correo?"Configuración presente. No acredita entrega de mensajes.":"Faltantes: "+String.join(", ",java.util.stream.Stream.of(host.isBlank()?"servidor SMTP":null,from.isBlank()?"remitente":null,remitente==null?"componente JavaMailSender":null,auth&&usuario.isBlank()?"usuario SMTP":null,auth&&clave.isBlank()?"contraseña SMTP":null).filter(java.util.Objects::nonNull).toList())+". Revisa el arranque del servidor.";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(probar&&correo){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(remitente instanceof JavaMailSenderImpl smtp){
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                try{smtp.testConnection();correoEstado="Conexión correcta";correoDetalle="SMTP aceptó la conexión/autenticación. No se envió correo.";}
                catch(Exception ex){correoEstado="No disponible";correoDetalle=ex instanceof org.springframework.mail.MailAuthenticationException ? "SMTP rechazó la autenticación. Revisa la contraseña de aplicación." : "No se pudo conectar o autenticar con SMTP. Revisa red, puerto y credenciales.";}
            }else{correoEstado="Sin prueba";correoDetalle="El proveedor de correo no ofrece prueba de conexión en esta implementación.";}
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        filas.add(fila("Correo SMTP",correoEstado,correoDetalle));
        // [BÁSICO] Prepara un valor llamado smsConfigurado; se reutiliza en las instrucciones siguientes.
        boolean smsConfigurado=sms.configurado();
        // [BÁSICO] Prepara un valor llamado smsEstado; se reutiliza en las instrucciones siguientes.
        String smsEstado=smsConfigurado?"Configurado":"Opcional para padrón";
        // [BÁSICO] Prepara un valor llamado smsDetalle; se reutiliza en las instrucciones siguientes.
        String smsDetalle=smsConfigurado?"Credenciales y remitente presentes. No acredita entrega de SMS.":"No se requiere para padrón ordinario. Solo invitaciones excepcionales y contactos con SMS.";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(probar&&smsConfigurado){boolean conectado=sms.comprobarConexion();smsEstado=conectado?"Conexión correcta":"No disponible";
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            smsDetalle=conectado?"Twilio aceptó la consulta de cuenta. No se envió SMS; verifica saldo, remitente y permisos de destino por separado.":"Twilio no aceptó la consulta de cuenta o no respondió.";}
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        filas.add(fila("SMS Twilio",smsEstado,smsDetalle));
        // [BÁSICO] Prepara un valor llamado secreto; se reutiliza en las instrucciones siguientes.
        boolean secreto=secret.length()>=32, otpListo=otp.length()>=32;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        filas.add(fila("Secreto autorregistro",secreto?"Configurado":"Falta configurar","SGCC_AUTOREGISTRO_SECRET: mínimo 32 caracteres; no se muestra el valor."));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        filas.add(fila("Secreto invitaciones y contactos",otpListo?"Configurado":"Falta configurar","SGCC_OTP_SECRET: mínimo 32 caracteres; distinto del secreto de autorregistro."));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        filas.add(fila("Secreto de recuperación",recuperacion.length()>=32?"Configurado":"Falta configurar","SGCC_RECOVERY_SECRET: mínimo 32 caracteres, distinto de los otros secretos."));
        // [BÁSICO] Prepara un valor llamado ventana; se reutiliza en las instrucciones siguientes.
        boolean ventana=false;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(bd)try{
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado activa; se reuti…
            Integer activa=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_ventana_activacion WHERE id_ventana=1 AND habilitado=1 AND ? BETWEEN fecha_inicio AND fecha_fin",Integer.class,java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            ventana=activa!=null&&activa>0;filas.add(fila("Ventana de inscripción",ventana?"Abierta":"Cerrada",ventana?"Hoy está dentro del periodo habilitado.":"Revisa fechas y habilitación en Periodo de inscripciones."));
        }catch(RuntimeException ex){filas.add(fila("Ventana de inscripción","No disponible","No se pudo comprobar el periodo."));}
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return Map.of("servicios",filas,"configuracionLista",bd&&correo&&secreto&&ventana&&(!probar||"Conexión correcta".equals(correoEstado)),"pruebaConexion",probar);
    }
}
