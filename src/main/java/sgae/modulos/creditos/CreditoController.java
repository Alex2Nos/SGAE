// [BÁSICO] Código de Java / creditos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/creditos/CreditoController.java.md
package sgae.modulos.creditos;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;
// [BÁSICO] Clase CreditoController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
public class CreditoController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final CreditoService service;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public CreditoController(CreditoService service){this.service=service;}
    // [BÁSICO] Función/método propios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIG…
    @GetMapping("/api/alumno/creditos") public ResponseEntity<?> propios(HttpSession s){return service.propio(s);}
    // [BÁSICO] Función/método listado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSIC…
    @GetMapping("/api/secretaria/creditos") public ResponseEntity<?> listado(@RequestParam(defaultValue="") String q,@RequestParam(defaultValue="1") int pagina,HttpSession s){return service.listado(q,pagina,s);}
    // [BÁSICO] Función/método acreditar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁS…
    @PostMapping("/api/secretaria/creditos/{id}") public ResponseEntity<?> acreditar(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession s){return service.acreditar(id,body,s);}
    // [BÁSICO] Función/método regla: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Ma…
    @PutMapping("/api/jefe/regla-creditos") public ResponseEntity<?> regla(@RequestBody Map<String,Object> body,HttpSession s){if(!(body.get("mismaDisciplina") instanceof Boolean misma))throw new IllegalArgumentException("Selecciona la regla.");return service.regla(misma,s);}
}
