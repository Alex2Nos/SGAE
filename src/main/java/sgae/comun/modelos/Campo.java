// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/modelos/Campo.java.md
package sgae.comun.modelos;

// [BÁSICO] Prepara un valor llamado Campo; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
public record Campo(String name, String label, String type, String ref, boolean required, boolean readonly) {}
