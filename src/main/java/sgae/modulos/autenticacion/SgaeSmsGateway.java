// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/SgaeSmsGateway.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.net.URI;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.net.URLEncoder;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.net.http.HttpClient;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.net.http.HttpRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.net.http.HttpResponse;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.nio.charset.StandardCharsets;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.Duration;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Base64;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.beans.factory.annotation.Value;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;

// [BÁSICO] Clase SgaeSmsGateway: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class SgaeSmsGateway {
    // [BÁSICO] Prepara un valor llamado sid; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private final String sid,token,desde;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final HttpClient cliente=HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado <init>; se reutiliza en las instrucciones siguientes.
    public SgaeSmsGateway(@Value("${sgae.sms.account-sid:}") String sid,
            // [BÁSICO] Prepara un valor llamado token; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            @Value("${sgae.sms.auth-token:}") String token,
            // [BÁSICO] Prepara un valor llamado desde; se reutiliza en las instrucciones siguientes.
            @Value("${sgae.sms.from:}") String desde){
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        this.sid=sid;this.token=token;this.desde=desde;
    }
    // [BÁSICO] Función/método configurado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado configurado; se reutiliza en las instrucciones siguientes.
    public boolean configurado(){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return sid.matches("AC[a-fA-F0-9]{32}") && !token.isBlank() && desde.matches("\\+[1-9][0-9]{6,14}");
    }
    // [BÁSICO] Función/método comprobarConfiguracion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public void comprobarConfiguracion(){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!configurado())throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.SMS);
    }
    // [BÁSICO] Función/método comprobarConexion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado comprobarConexion; se reutiliza en las instrucciones siguientes.
    public boolean comprobarConexion(){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!configurado())return false;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Prepara un valor llamado auth; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            String auth=Base64.getEncoder().encodeToString((sid+":"+token).getBytes(StandardCharsets.UTF_8));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            HttpRequest req=HttpRequest.newBuilder(URI.create("https://api.twilio.com/2010-04-01/Accounts/"+sid+".json"))
                .timeout(Duration.ofSeconds(12)).header("Authorization","Basic "+auth).GET().build();
            // [BÁSICO] Prepara un valor llamado status; se reutiliza en las instrucciones siguientes.
            int status=cliente.send(req,HttpResponse.BodyHandlers.discarding()).statusCode();
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return status>=200&&status<300;
        }catch(InterruptedException ex){Thread.currentThread().interrupt();return false;}
        catch(java.io.IOException|RuntimeException ex){return false;}
    }
    // [BÁSICO] Prepara un valor llamado ResultadoEnvio; se reutiliza en las instrucciones siguientes.
    public record ResultadoEnvio(String estado,String referencia) {}
    // [BÁSICO] Función/método enviar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado enviar; se reutiliza en las instrucciones siguientes.
    public void enviar(String telefono,String mensaje){
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        ResultadoEnvio resultado=enviarConResultado(telefono,mensaje);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!"Aceptado".equals(resultado.estado()))throw new ServicioVerificacionException(ServicioVerificacionException.Motivo.SMS);
    }
    // [BÁSICO] Función/método enviarConResultado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado enviarConResultado; se reutiliza en las instrucciones siguientes.
    public ResultadoEnvio enviarConResultado(String telefono,String mensaje){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        comprobarConfiguracion();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(telefono==null||!telefono.matches("\\+[1-9][0-9]{6,14}"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El teléfono debe incluir el prefijo internacional.");
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Prepara un valor llamado cuerpo; se reutiliza en las instrucciones siguientes.
            String cuerpo="To="+form(telefono)+"&From="+form(desde)+"&Body="+form(mensaje);
            // [BÁSICO] Prepara un valor llamado auth; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            String auth=Base64.getEncoder().encodeToString((sid+":"+token).getBytes(StandardCharsets.UTF_8));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            HttpRequest req=HttpRequest.newBuilder(URI.create("https://api.twilio.com/2010-04-01/Accounts/"+sid+"/Messages.json"))
                .timeout(Duration.ofSeconds(12)).header("Authorization","Basic "+auth)
                .header("Content-Type","application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(cuerpo)).build();
            // [BÁSICO] Prepara un valor llamado resp; se reutiliza en las instrucciones siguientes.
            HttpResponse<String> resp=cliente.send(req,HttpResponse.BodyHandlers.ofString());
            // [BÁSICO] Prepara un valor llamado status; se reutiliza en las instrucciones siguientes.
            int status=resp.statusCode();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(status>=200&&status<300){
                // [BÁSICO] Prepara un valor llamado m; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                var m=java.util.regex.Pattern.compile("\"sid\"\\s*:\\s*\"(SM[a-fA-F0-9]{32})\"").matcher(resp.body());
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return new ResultadoEnvio("Aceptado",m.find()?m.group(1):null);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(status>=400&&status<500&&status!=408)return new ResultadoEnvio("Rechazado",null);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return new ResultadoEnvio("Incierto",null);
        }catch(InterruptedException ex){
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            Thread.currentThread().interrupt();return new ResultadoEnvio("Incierto",null);
        }catch(java.io.IOException ex){return new ResultadoEnvio("Incierto",null);}
    }
    // [BÁSICO] Función/método form: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado form; se reutiliza en las instrucciones siguientes.
    private static String form(String texto){return URLEncoder.encode(texto,StandardCharsets.UTF_8);}
}
