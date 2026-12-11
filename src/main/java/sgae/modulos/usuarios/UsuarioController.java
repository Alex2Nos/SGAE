// [BÁSICO] Código de Java / usuarios que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/usuarios/UsuarioController.java.md
package sgae.modulos.usuarios;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.regex.Matcher;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.regex.Pattern;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.HttpStatus;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.GetMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.PostMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RequestBody;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RequestMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RestController;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.usuarios.UsuarioService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.*;

// [BÁSICO] Clase UsuarioController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/usuarios")
public class UsuarioController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final UsuarioService service;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public UsuarioController(UsuarioService service) { this.service = service; }

    // [BÁSICO] Función/método obtenerUsuarios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping
    public ResponseEntity<?> obtenerUsuarios(HttpSession session) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.obtenerUsuarios(session);
    }

    // [BÁSICO] Función/método crearUsuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping
    public ResponseEntity<Map<String, Object>> crearUsuario(@RequestBody NuevoUsuario d, HttpSession session) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.crearUsuario(d, session);
    }
}
