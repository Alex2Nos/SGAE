// [BÁSICO] Código de Java / recuperacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/recuperacion/RecuperacionController.java.md
package sgae.modulos.recuperacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase RecuperacionController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/auth")
public class RecuperacionController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final RecuperacionService servicio;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public RecuperacionController(RecuperacionService servicio){this.servicio=servicio;}
    // [BÁSICO] Función/método verificar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/correo/verificar")
    public ResponseEntity<?> verificar(@RequestBody Map<String,String> body){return servicio.verificar(body.get("token"));}
    // [BÁSICO] Función/método miCorreo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/mi-correo")
    public ResponseEntity<?> miCorreo(HttpSession session){return servicio.miCorreo(session);}
    // [BÁSICO] Función/método configurarPropio: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/mi-correo/configurar")
    public ResponseEntity<?> configurarPropio(@RequestBody Map<String,String> body,HttpSession session){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return servicio.configurarPropio(session,body.get("correo"),body.get("actual"));
    }
    // [BÁSICO] Función/método confirmarCorreo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/mi-correo/confirmar")
    public ResponseEntity<?> confirmarCorreo(@RequestBody Map<String,String> body,HttpSession session){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return servicio.confirmarCorreo(session,body.get("codigo"));
    }
    // [BÁSICO] Función/método solicitar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/recuperacion/solicitar")
    public ResponseEntity<?> solicitar(@RequestBody Map<String,String> body,HttpServletRequest request){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return servicio.solicitar(body.get("identificador"),request.getRemoteAddr());
    }
    // [BÁSICO] Función/método restablecer: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/recuperacion/restablecer")
    public ResponseEntity<?> restablecer(@RequestBody Map<String,String> body){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return servicio.restablecer(body.get("identificador"),body.get("token"),body.get("codigo"),body.get("nueva"));
    }
}
