// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/dtos/Actividad.java.md
package sgae.comun.dtos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;

// [BÁSICO] Prepara un valor llamado Actividad; se reutiliza en las instrucciones siguientes.
public record Actividad(String name, String category, String discipline, String teacher,
                            // [BÁSICO] Prepara un valor llamado group; se reutiliza en las instrucciones siguientes.
                            String group, String schedule, String location, String type,
                            // [BÁSICO] Prepara un valor llamado capacity; se reutiliza en las instrucciones siguientes.
                            int capacity, LocalDate closeDate, Integer periodoId, Integer turnoId) {}
