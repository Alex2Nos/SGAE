/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar CredencialesSesion del área Seguridad del servidor. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/comun/seguridad/CredencialesSesion.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: CredencialesSesion, huella, registrar, corresponde.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/seguridad/CredencialesSesion.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: CredencialesSesion, huella, registrar, corresponde
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/comun/seguridad/CredencialesSesion.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.comun.seguridad;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import jakarta.servlet.http.HttpSession;

/**
 * Huella de la credencial BCrypt guardada SOLO en la sesión del servidor.
 * Depende de: HttpSession/JDK; no utiliza datos del cliente ni modifica la base configurada.
 * Invalida sesiones antiguas al cambiar la contraseña aunque no exista registro
 * en sgcc_usuario_recuperacion. Ninguna huella se devuelve a la interfaz.
 */
public final class CredencialesSesion {
    public static final String ATRIBUTO = "sgccCredencialHuella";
    private CredencialesSesion() {}
    // GUÍA: Auxiliar de huella: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String hashBCrypt.
    public static String huella(String hashBCrypt) {
        if (hashBCrypt == null || hashBCrypt.isBlank()) return null;
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                .digest(hashBCrypt.getBytes(StandardCharsets.UTF_8));
            return java.util.HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 no disponible", ex);
        }
    }
    // GUÍA: Operación de registrar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Entradas: HttpSession sesion, String hashBCrypt.
    public static void registrar(HttpSession sesion, String hashBCrypt) {
        String h = huella(hashBCrypt);
        if (h == null) throw new IllegalArgumentException("La credencial no está disponible");
        sesion.setAttribute(ATRIBUTO, h);
    }
    // GUÍA: Auxiliar de corresponde: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object valorSesion, String hashBCrypt.
    public static boolean corresponde(Object valorSesion, String hashBCrypt) {
        String esperado = huella(hashBCrypt);
        if (!(valorSesion instanceof String valor) || esperado == null) return false;
        return MessageDigest.isEqual(valor.getBytes(StandardCharsets.US_ASCII),
            esperado.getBytes(StandardCharsets.US_ASCII));
    }
}
