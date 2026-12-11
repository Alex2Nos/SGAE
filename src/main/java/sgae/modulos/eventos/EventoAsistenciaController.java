// [BÁSICO] Código de Java / eventos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/eventos/EventoAsistenciaController.java.md
package sgae.modulos.eventos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase EventoAsistenciaController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/maestro/eventos")
public class EventoAsistenciaController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final EventoAsistenciaService service;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public EventoAsistenciaController(EventoAsistenciaService service){this.service=service;}

    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGR…
    @GetMapping public ResponseEntity<?> listar(HttpSession s){return service.listarEventos(s);}
    // [BÁSICO] Función/método alumnos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/{evento}/alumnos")
    public ResponseEntity<?> alumnos(@PathVariable int evento,HttpSession s){return service.alumnos(evento,s);}
    // [BÁSICO] Función/método confirmar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/{evento}/asistencia")
    public ResponseEntity<?> confirmar(@PathVariable int evento,@RequestBody Map<String,Object> body,HttpSession s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.registrar(evento,body,s);
    }
    // [BÁSICO] Función/método lista: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/{evento}/pase-lista")
    public ResponseEntity<?> lista(@PathVariable int evento,@RequestBody Map<String,Object> body,HttpSession s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.paseLista(evento,body,s);
    }
    // [BÁSICO] Función/método retirar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @DeleteMapping("/{evento}/asistencia/{alumno}")
    public ResponseEntity<?> retirar(@PathVariable int evento,@PathVariable int alumno,HttpSession s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.corregir(evento,alumno,s);
    }
}
