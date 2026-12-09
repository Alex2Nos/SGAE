/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar IdentidadInclusiva del área Validación de datos. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/comun/validacion/IdentidadInclusiva.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: IdentidadInclusiva, paisValido, normalizarTelefono, telefonoValido, idiomaValido.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/validacion/IdentidadInclusiva.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: IdentidadInclusiva, paisValido, normalizarTelefono, telefonoValido, idiomaValido
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.comun.validacion;

import java.util.Arrays;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Pattern;

/** SGCC V20.28: reglas para datos opcionales de movilidad.
 * Pais: codigo ISO 3166-1 alfa-2. Idioma: etiqueta simple IETF (es-MX, en, yua).
 * Importante: estos campos NO sirven para verificar identidad ni condicionan creditos.
 * El numero de control oficial mantiene su propio proceso institucional.
 */
public final class IdentidadInclusiva {
    private IdentidadInclusiva() {}
    private static final Set<String> PAISES = Set.copyOf(Arrays.asList(Locale.getISOCountries()));
    private static final Pattern IDIOMA = Pattern.compile("^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})*$");

    // GUÍA: Auxiliar de pais valido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String codigo.
    public static boolean paisValido(String codigo) {
        return codigo == null || codigo.isBlank() ||
            PAISES.contains(codigo.trim().toUpperCase(Locale.ROOT));
    }
    /** SGCC V20.28.1 | NORMALIZACIÓN DEL TELÉFONO (SIN CAMBIAR LA COLUMNA SQL).
     * Si se escriben 10 dígitos sin prefijo se interpretan como número local
     * mexicano (+52), porque el campus está en México. Para teléfonos de otros
     * países se exige explícitamente +código. NO usar nacionalidad para adivinar
     * el código: una persona extranjera puede tener un teléfono mexicano.
     * Esta normalización se ejecuta ANTES de ValidacionesEntrada.validar().
     * Al cambiar este comportamiento, revisar JefeDepartamentoService.datos()
     * y el formulario de Jefatura (10-render-inscripcion-form.js).
     */
    // GUÍA: Auxiliar de normalizar telefono: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: [0-9]{10}.
    // Entradas: String numero.
    public static String normalizarTelefono(String numero) {
        if (numero == null || numero.isBlank()) return numero;
        String valor = numero.trim();
        if (valor.matches("[0-9]{10}")) return "+52" + valor;
        return valor;
    }

    /** Formato E.164: prefijo +, código internacional, 7 a 15 dígitos en total. */
    // GUÍA: Auxiliar de telefono valido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: \\+[1-9][0-9]{6,14}.
    // Entradas: String numero.
    public static boolean telefonoValido(String numero) {
        return numero == null || numero.isBlank() || numero.trim().matches("\\+[1-9][0-9]{6,14}");
    }
    // GUÍA: Auxiliar de idioma valido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String codigo.
    public static boolean idiomaValido(String codigo) {
        return codigo == null || codigo.isBlank() ||
            (codigo.trim().length() <= 15 && IDIOMA.matcher(codigo.trim()).matches());
    }
}
