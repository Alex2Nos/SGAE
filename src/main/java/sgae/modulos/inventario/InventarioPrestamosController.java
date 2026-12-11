// [BÁSICO] Código de Java / inventario que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java.md
package sgae.modulos.inventario;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.inventario.InventarioPrestamosService;

// [BÁSICO] Clase InventarioPrestamosController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/jefe/inventario")
public class InventarioPrestamosController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final InventarioPrestamosService service;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SolicitudDevolucionService devoluciones;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public InventarioPrestamosController(InventarioPrestamosService service,SolicitudDevolucionService devoluciones){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.service=service;this.devoluciones=devoluciones;}
    // [BÁSICO] Función/método detalles: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELI…
    @GetMapping("/detalles") public ResponseEntity<?> detalles(HttpSession session){return service.detalles(session);}
    // [BÁSICO] Función/método prestatarios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. […
    @GetMapping("/prestatarios") public ResponseEntity<?> prestatarios(HttpSession session){return service.prestatarios(session);}
    // [BÁSICO] Función/método prestamos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PEL…
    @GetMapping("/prestamos") public ResponseEntity<?> prestamos(HttpSession session){return service.prestamos(session);}
    // [BÁSICO] Función/método prestar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSIC…
    @PostMapping("/prestamos") public ResponseEntity<?> prestar(@RequestBody Map<String,Object> datos,HttpSession session){return service.prestar(datos,session);}
    // [BÁSICO] Función/método devolver: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSI…
    @PostMapping("/prestamos/{id}/devolver") public ResponseEntity<?> devolver(@PathVariable int id,@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return service.devolver(id,datos,session);}
    // [BÁSICO] Función/método estado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGR…
    @GetMapping("/estado") public ResponseEntity<?> estado(HttpSession session){return service.estado(session);}
    // [BÁSICO] Función/método opciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELI…
    @GetMapping("/opciones") public ResponseEntity<?> opciones(HttpSession session){return service.opciones(session);}
    // [BÁSICO] Función/método solicitudes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [P…
    @GetMapping("/solicitudes") public ResponseEntity<?> solicitudes(HttpSession session){return service.solicitudes(session);}
    // [BÁSICO] Función/método autorizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁS…
    @PostMapping("/solicitudes/{id}/autorizar") public ResponseEntity<?> autorizar(@PathVariable int id,@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return service.autorizarSolicitud(id,datos,session);}
    // [BÁSICO] Función/método rechazar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSI…
    @PostMapping("/solicitudes/{id}/rechazar") public ResponseEntity<?> rechazar(@PathVariable int id,@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return service.rechazarSolicitud(id,datos,session);}
    // [BÁSICO] Función/método devoluciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. […
    @GetMapping("/devoluciones-solicitadas") public ResponseEntity<?> devoluciones(HttpSession session){return devoluciones.pendientes(session);}
    // [BÁSICO] Función/método confirmarDevolucion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que s…
    @PostMapping("/devoluciones-solicitadas/{id}/confirmar") public ResponseEntity<?> confirmarDevolucion(@PathVariable int id,@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return devoluciones.confirmar(id,datos,session);}
    // [BÁSICO] Función/método rechazarDevolucion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que si…
    @PostMapping("/devoluciones-solicitadas/{id}/rechazar") public ResponseEntity<?> rechazarDevolucion(@PathVariable int id,@RequestBody(required=false) Map<String,Object> datos,HttpSession session){return devoluciones.rechazar(id,datos,session);}
}
