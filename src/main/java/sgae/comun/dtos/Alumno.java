// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/dtos/Alumno.java.md
package sgae.comun.dtos;

// [BÁSICO] Prepara un valor llamado Alumno; se reutiliza en las instrucciones siguientes.
public record Alumno(String nc, String name, String paterno, String materno,
                     // [BÁSICO] Prepara un valor llamado career; se reutiliza en las instrucciones siguientes.
                     String career, String gender, Integer turnoId, Integer periodoId, Integer semestreActual) {}
