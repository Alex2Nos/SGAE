// [BÁSICO] Código de Java / actividades que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/actividades/OfertaGestionController.java.md
package sgae.modulos.actividades;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;
// [BÁSICO] Clase OfertaGestionController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
public class OfertaGestionController {
 // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
 private final OfertaGestionService service;
 // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 public OfertaGestionController(OfertaGestionService service){this.service=service;}
 // [BÁSICO] Función/método grupos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO…
 @GetMapping("/api/jefe/actividades/{id}/grupos") public ResponseEntity<?> grupos(@PathVariable int id,HttpSession s){return service.grupos(id,s);}
 // [BÁSICO] Función/método horario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 @PutMapping("/api/jefe/actividades/{id}/grupos/{grupo}/horario") public ResponseEntity<?> horario(
       // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
       @PathVariable int id,@PathVariable int grupo,@RequestBody Map<String,Object> body,HttpSession s){return service.actualizar(id,grupo,body,s);}
 // [BÁSICO] Función/método publico: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 @GetMapping("/api/oferta-publica") public ResponseEntity<?> publico(){return service.catalogoPublico();}
 // [BÁSICO] Función/método eventosPublicos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 @GetMapping("/api/eventos-publicos") public ResponseEntity<?> eventosPublicos(){return service.eventosPublicos();}
}
