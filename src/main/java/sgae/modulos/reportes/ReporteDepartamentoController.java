// [BÁSICO] Código de Java / reportes que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java.md
package sgae.modulos.reportes;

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

// [BÁSICO] Clase ReporteDepartamentoController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/jefe")
public class ReporteDepartamentoController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final ReporteDepartamentoService service;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public ReporteDepartamentoController(ReporteDepartamentoService service) { this.service = service; }

    // [BÁSICO] Función/método grupos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/grupos/clasificados")
    public ResponseEntity<?> grupos(HttpSession s) { return service.gruposClasificados(s); }

    // [BÁSICO] Función/método datos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/reportes/datos")
    public ResponseEntity<?> datos(HttpSession s) { return service.datosReporte(s); }
}
