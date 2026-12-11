// [BÁSICO] Código de Java / alumnos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java.md
package sgae.modulos.alumnos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.GetMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RequestMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RestController;

// [BÁSICO] Clase PortalAlumnoController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/alumno")
public class PortalAlumnoController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final PortalAlumnoService service;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final DatosPersonalesAlumnoService datos;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public PortalAlumnoController(PortalAlumnoService service, DatosPersonalesAlumnoService datos) { this.service = service; this.datos = datos; }
    // [BÁSICO] Función/método misDatos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/mis-datos")
    public ResponseEntity<?> misDatos(HttpSession sesion){return datos.propios(sesion);}
    // [BÁSICO] Función/método solicitarTelefono: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @org.springframework.web.bind.annotation.PostMapping("/mis-datos/telefono/solicitar")
    public ResponseEntity<?> solicitarTelefono(@org.springframework.web.bind.annotation.RequestBody java.util.Map<String,String> body,HttpSession sesion){return datos.solicitarTelefono(sesion,body);}
    // [BÁSICO] Función/método confirmarTelefono: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @org.springframework.web.bind.annotation.PostMapping("/mis-datos/telefono/confirmar")
    public ResponseEntity<?> confirmarTelefono(@org.springframework.web.bind.annotation.RequestBody java.util.Map<String,String> body,HttpSession sesion){return datos.confirmarTelefono(sesion,body.get("codigo"));}
    // [BÁSICO] Función/método expediente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/expediente")
    public ResponseEntity<?> expediente(HttpSession session) { return service.expediente(session); }
}
