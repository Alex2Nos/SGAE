// [BÁSICO] Código de Java / inventario que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/inventario/SolicitudPrestamoDocenteController.java.md
package sgae.modulos.inventario;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase SolicitudPrestamoDocenteController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/maestro/inventario")
public class SolicitudPrestamoDocenteController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SolicitudPrestamoDocenteService service;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SolicitudDevolucionService devoluciones;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public SolicitudPrestamoDocenteController(SolicitudPrestamoDocenteService service,SolicitudDevolucionService devoluciones){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.service=service;this.devoluciones=devoluciones;}
    // [BÁSICO] Función/método articulos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PEL…
    @GetMapping("/articulos") public ResponseEntity<?> articulos(HttpSession session){return service.articulos(session);}
    // [BÁSICO] Función/método solicitudes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [P…
    @GetMapping("/solicitudes") public ResponseEntity<?> solicitudes(HttpSession session){return service.misSolicitudes(session);}
    // [BÁSICO] Función/método solicitar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁS…
    @PostMapping("/solicitudes") public ResponseEntity<?> solicitar(@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return service.solicitar(datos,session);}
    // [BÁSICO] Función/método cancelar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSI…
    @PostMapping("/solicitudes/{id}/cancelar") public ResponseEntity<?> cancelar(@PathVariable int id,HttpSession session){return service.cancelar(id,session);}
    // [BÁSICO] Función/método misDevoluciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue…
    @GetMapping("/devoluciones") public ResponseEntity<?> misDevoluciones(HttpSession session){return devoluciones.misSolicitudes(session);}
    // [BÁSICO] Función/método solicitarDevolucion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que s…
    @PostMapping("/devoluciones") public ResponseEntity<?> solicitarDevolucion(@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return devoluciones.solicitar(datos,session);}
    // [BÁSICO] Función/método cancelarDevolucion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que si…
    @PostMapping("/devoluciones/{id}/cancelar") public ResponseEntity<?> cancelarDevolucion(@PathVariable int id,HttpSession session){return devoluciones.cancelar(id,session);}
}
