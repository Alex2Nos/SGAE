/*
 * GUÍA SGCC UI13.39 | Utilidad Java de verificación: verificar telefono unico. Se ejecuta aparte del servidor; consultar tools/README.md.
 * Ubicación: tools/verificacion/VerificarTelefonoUnico.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: main.
 */
import sgcc.modulos.jefatura.JefeDepartamentoCatalogo;

/** Prueba aislada del catálogo que genera el formulario de estudiantes. */
public class VerificarTelefonoUnico {
    public static void main(String[] args) {
        var campos = JefeDepartamentoCatalogo.recursos().get("alumnos").fields();
        var telefonos = campos.stream().filter(c -> c.name().toLowerCase(java.util.Locale.ROOT).contains("telefono")).toList();
        if (telefonos.size() != 1 || !telefonos.getFirst().name().equals("telefono_internacional")
                || !telefonos.getFirst().label().equals("Teléfono de contacto") || telefonos.getFirst().readonly()) {
            throw new AssertionError("Debe existir exactamente un teléfono editable de contacto: " + telefonos);
        }
        System.out.println("OK: un único campo de contacto; telefonoEstudiante no pertenece al catálogo.");
    }
}
