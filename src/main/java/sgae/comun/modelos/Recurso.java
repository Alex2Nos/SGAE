// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/modelos/Recurso.java.md
package sgae.comun.modelos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;

// [BÁSICO] Prepara un valor llamado Recurso; se reutiliza en las instrucciones siguientes.
public record Recurso(String key, String title, String table, String pk, String display,
                     // [BÁSICO] Prepara un valor llamado softField; se reutiliza en las instrucciones siguientes.
                     String softField, String softValue, List<Campo> fields) {}
