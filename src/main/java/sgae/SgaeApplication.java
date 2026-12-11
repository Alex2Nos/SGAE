// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/SgaeApplication.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.boot.SpringApplication;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.boot.autoconfigure.SpringBootApplication;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.scheduling.annotation.EnableScheduling;

// [BÁSICO] Clase SgaeApplication: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@SpringBootApplication
// [BÁSICO] Instrucción annotation: realiza el paso que aparece en esta línea dentro del bloque.
@EnableScheduling
public class SgaeApplication {
    // [BÁSICO] Función/método main: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado main; se reutiliza en las instrucciones siguientes.
    public static void main(String[] args) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        SpringApplication.run(SgaeApplication.class, args);
    }
}
