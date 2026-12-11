// [BÁSICO] Código de Java / sistema que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/sistema/VistasWebController.java.md
package sgae.modulos.sistema;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Controller;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.GetMapping;

// [BÁSICO] Clase VistasWebController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Controller
public class VistasWebController {
    // [BÁSICO] Función/método acceso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping({"/", "/index.html"})
    public String acceso() { return "forward:/vistas/acceso/index.html"; }

    // [BÁSICO] Función/método administracion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/admin.html")
    public String administracion() { return "forward:/vistas/administracion/index.html"; }

    // [BÁSICO] Función/método jefatura: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/jefe.html")
    public String jefatura() { return "forward:/vistas/jefatura/index.html"; }

    // [BÁSICO] Función/método secretaria: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/secretaria.html")
    public String secretaria() { return "forward:/vistas/secretaria/index.html"; }

    // [BÁSICO] Función/método docente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/maestro.html")
    public String docente() { return "forward:/vistas/docente/index.html"; }

    // [BÁSICO] Función/método alumno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/alumno.html")
    public String alumno() { return "forward:/vistas/alumno/index.html"; }

    // [BÁSICO] Función/método recuperar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/recuperar.html")
    public String recuperar() { return "forward:/vistas/recuperacion/index.html"; }

    // [BÁSICO] Función/método verificarCorreo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/verificar-correo.html")
    public String verificarCorreo() { return "forward:/vistas/verificacion-correo/index.html"; }
}
