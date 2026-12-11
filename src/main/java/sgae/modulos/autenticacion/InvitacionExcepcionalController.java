// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/InvitacionExcepcionalController.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase InvitacionExcepcionalController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/activacion-excepcional")
public class InvitacionExcepcionalController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final InvitacionExcepcionalService service;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public InvitacionExcepcionalController(InvitacionExcepcionalService service){this.service=service;}
    // [BÁSICO] Función/método activar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/confirmar")
    public ResponseEntity<?> activar(@RequestBody Map<String,String> body){return service.activar(body);}
}
