// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/RegistroLibreController.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase RegistroLibreController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/autoregistro/abierto")
public class RegistroLibreController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final RegistroLibreService service;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public RegistroLibreController(RegistroLibreService service){this.service=service;}
    // [BÁSICO] Función/método solicitar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/solicitar")
    public ResponseEntity<?> solicitar(@RequestBody Map<String,Object> body,HttpServletRequest request){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(403).body(Map.of("mensaje","El registro ordinario requiere padrón institucional. Para excepciones acude a Jefatura."));
    }
    // [BÁSICO] Función/método confirmar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/confirmar")
    public ResponseEntity<?> confirmar(@RequestBody Map<String,Object> body,HttpServletRequest request){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(403).body(Map.of("mensaje","El registro provisional público está cerrado. Acude a Jefatura para revisar tu expediente."));
    }
    // [BÁSICO] Función/método errorBase: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @ExceptionHandler(org.springframework.dao.DataAccessException.class)
    public ResponseEntity<?> errorBase(org.springframework.dao.DataAccessException ex){
        // [BÁSICO] Prepara un valor llamado causa; se reutiliza en las instrucciones siguientes.
        Throwable causa=ex; int codigo=0;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        while(causa!=null){if(causa instanceof java.sql.SQLException sql){codigo=sql.getErrorCode();break;}causa=causa.getCause();}
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        org.slf4j.LoggerFactory.getLogger(RegistroLibreController.class).warn("Autorregistro: fallo SQL, número {}",codigo);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(503).header("Cache-Control","no-store").body(Map.of(
            "mensaje",ServicioVerificacionException.Motivo.BASE.mensaje,"codigo","REG_BASE"));
    }
}
