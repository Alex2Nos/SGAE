/*
 * GUÍA SGCC UI13.39 | Funciones de manejo de contraseñas mediante BCrypt. No guardar claves en texto plano ni rebajar las comprobaciones para facilitar pruebas.
 * Ubicación: src/main/java/sgcc/comun/validacion/ClaveBcrypt.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ClaveBcrypt, longitudAdmitida.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/validacion/ClaveBcrypt.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ClaveBcrypt, longitudAdmitida
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.comun.validacion;

/** V20.28.8: BCrypt admite como máximo 72 bytes UTF-8 por contraseña.
 * La longitud en caracteres no es equivalente cuando hay acentos o emojis.
 * Se usa para claves NUEVAS; no cambia los hashes ni el inicio de sesión anterior. */
public final class ClaveBcrypt {
    private ClaveBcrypt() {}
    // GUÍA: Auxiliar de longitud admitida: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String valor.
    public static boolean longitudAdmitida(String valor) {
        return valor!=null && valor.getBytes(java.nio.charset.StandardCharsets.UTF_8).length<=72;
    }
}
