// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/dtos/Periodo.java.md
package sgae.comun.dtos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;

// [BÁSICO] Prepara un valor llamado Periodo; se reutiliza en las instrucciones siguientes.
public record Periodo(String nombre, LocalDate inicio, LocalDate fin, boolean actual) {}
