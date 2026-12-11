// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/ProgramacionController.java.md
package sgae.modulos.jefatura;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [BÁSICO] Clase ProgramacionController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/jefe/programacion")
public class ProgramacionController {
 // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
 private final ProgramacionService servicio;
 // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 public ProgramacionController(ProgramacionService servicio){this.servicio=servicio;}
 // [BÁSICO] Función/método historial: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve…
 @GetMapping("/{grupo}") public ResponseEntity<?> historial(@PathVariable int grupo,HttpSession s){try{return ResponseEntity.ok(servicio.historial(grupo,s));}catch(SecurityException e){return ResponseEntity.status(403).body(Map.of("mensaje",e.getMessage()));}}
 // [BÁSICO] Función/método guardar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve e…
 @PostMapping("/{grupo}") public ResponseEntity<?> guardar(@PathVariable int grupo,@RequestBody ProgramacionService.Solicitud req,HttpSession s){try{return ResponseEntity.ok(servicio.guardar(grupo,req,s));}catch(SecurityException e){return ResponseEntity.status(403).body(Map.of("mensaje",e.getMessage()));}catch(IllegalArgumentException|java.time.DateTimeException e){return ResponseEntity.badRequest().body(Map.of("mensaje",e.getMessage()==null?"Datos de programación inválidos.":e.getMessage()));}}
}
