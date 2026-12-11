// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/dtos/NuevoUsuario.java.md
package sgae.comun.dtos;

// [BÁSICO] Prepara un valor llamado NuevoUsuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
public record NuevoUsuario(String usuario, String nombre, String correo, String contrasena, String rol) {}
