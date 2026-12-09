/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar SgccSmsGateway del área Acceso, padrón y cuentas. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/SgccSmsGateway.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: SgccSmsGateway, configurado, comprobarConfiguracion, comprobarConexion, enviar, enviarConResultado, form.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/SgccSmsGateway.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: configurado, comprobarConfiguracion, comprobarConexion, ResultadoEnvio, enviar, enviarConResultado, form
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.autenticacion;

import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.Base64;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/** SGCC V20.28.3 | Integración REAL SMS (Twilio): sin credenciales no hay envío ficticio.
 * Configuración: SGCC_SMS_ACCOUNT_SID / SGCC_SMS_AUTH_TOKEN / SGCC_SMS_FROM.
 * Nunca guardar tokens en código, SQL o bitácora. No incluir códigos en respuestas HTTP.
 */
@Service
public class SgccSmsGateway {
    private final String sid,token,desde;
    private final HttpClient cliente=HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: String sid, String token, String desde.
    public SgccSmsGateway(@Value("${sgcc.sms.account-sid:}") String sid,
            @Value("${sgcc.sms.auth-token:}") String token,
            @Value("${sgcc.sms.from:}") String desde){
        this.sid=sid;this.token=token;this.desde=desde;
    }
    /** V20.28.6: comprobación compartida con Administración. Solo devuelve un booleano. */
    // GUÍA: Auxiliar de configurado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: AC[a-fA-F0-9]{32}, \\+[1-9][0-9]{6,14}.
    public boolean configurado(){
        return sid.matches("AC[a-fA-F0-9]{32}") && !token.isBlank() && desde.matches("\\+[1-9][0-9]{6,14}");
    }
    // GUÍA: Comprobación de comprobar configuracion. Revisar qué condición permite o impide continuar antes de modificarla.
    public void comprobarConfiguracion(){
        if(!configurado())throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.SMS);
    }
    /** Prueba de autenticación sin enviar SMS ni devolver el cuerpo de la respuesta. */
    // GUÍA: Comprobación de comprobar conexion. Revisar qué condición permite o impide continuar antes de modificarla.
    public boolean comprobarConexion(){
        if(!configurado())return false;
        try{
            String auth=Base64.getEncoder().encodeToString((sid+":"+token).getBytes(StandardCharsets.UTF_8));
            HttpRequest req=HttpRequest.newBuilder(URI.create("https://api.twilio.com/2010-04-01/Accounts/"+sid+".json"))
                .timeout(Duration.ofSeconds(12)).header("Authorization","Basic "+auth).GET().build();
            int status=cliente.send(req,HttpResponse.BodyHandlers.discarding()).statusCode();
            return status>=200&&status<300;
        }catch(InterruptedException ex){Thread.currentThread().interrupt();return false;}
        catch(java.io.IOException|RuntimeException ex){return false;}
    }
    /** V20.30.11 N11: resultado de la petición al proveedor, NO confirmación de entrega. */
    public record ResultadoEnvio(String estado,String referencia) {}
    // GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
    // Entradas: String telefono, String mensaje.
    public void enviar(String telefono,String mensaje){
        ResultadoEnvio resultado=enviarConResultado(telefono,mensaje);
        if(!"Aceptado".equals(resultado.estado()))throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.SMS);
    }
    // GUÍA: Auxiliar de enviar con resultado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: \\+[1-9][0-9]{6,14}.
    // Entradas: String telefono, String mensaje.
    public ResultadoEnvio enviarConResultado(String telefono,String mensaje){
        comprobarConfiguracion();
        if(telefono==null||!telefono.matches("\\+[1-9][0-9]{6,14}"))
            throw new IllegalArgumentException("El teléfono debe incluir el prefijo internacional.");
        try {
            String cuerpo="To="+form(telefono)+"&From="+form(desde)+"&Body="+form(mensaje);
            String auth=Base64.getEncoder().encodeToString((sid+":"+token).getBytes(StandardCharsets.UTF_8));
            HttpRequest req=HttpRequest.newBuilder(URI.create("https://api.twilio.com/2010-04-01/Accounts/"+sid+"/Messages.json"))
                .timeout(Duration.ofSeconds(12)).header("Authorization","Basic "+auth)
                .header("Content-Type","application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(cuerpo)).build();
            HttpResponse<String> resp=cliente.send(req,HttpResponse.BodyHandlers.ofString());
            int status=resp.statusCode();
            if(status>=200&&status<300){
                // Guardar únicamente el SID de mensaje reconocido. Nunca cuerpo, código ni teléfono.
                var m=java.util.regex.Pattern.compile("\"sid\"\\s*:\\s*\"(SM[a-fA-F0-9]{32})\"").matcher(resp.body());
                return new ResultadoEnvio("Aceptado",m.find()?m.group(1):null);
            }
            if(status>=400&&status<500&&status!=408)return new ResultadoEnvio("Rechazado",null);
            return new ResultadoEnvio("Incierto",null);
        }catch(InterruptedException ex){
            Thread.currentThread().interrupt();return new ResultadoEnvio("Incierto",null);
        }catch(java.io.IOException ex){return new ResultadoEnvio("Incierto",null);}
    }
    // GUÍA: Auxiliar de formulario: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String texto.
    private static String form(String texto){return URLEncoder.encode(texto,StandardCharsets.UTF_8);}
}
