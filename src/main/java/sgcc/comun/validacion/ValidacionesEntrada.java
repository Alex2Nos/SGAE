/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar ValidacionesEntrada del área Validación de datos. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/comun/validacion/ValidacionesEntrada.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ValidacionesEntrada, validar, titulo, telefono, validarNumero, persona, email, usuario, simple.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/validacion/ValidacionesEntrada.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ValidacionesEntrada, validar, titulo, telefono, validarNumero, persona, email, usuario, simple, longitudMaxima
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/comun/validacion/ValidacionesEntrada.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.comun.validacion;

import java.math.BigDecimal;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * Contrato de validación de datos enviados a SGCC.
 *
 * Consumidores: JefeDepartamentoService, EstudianteService, UsuarioService,
 * ActividadService y CatalogoService. La validación HTML es complementaria:
 * la API siempre vuelve a comprobar los datos recibidos.
 *
 * Las carreras y géneros no están codificados aquí: se verifican contra
 * dbo.carrera y dbo.genero_catalogo para usar las claves reales de la base configurada.
 */
public final class ValidacionesEntrada {
    private ValidacionesEntrada() {}

    private static final Pattern EMAIL = Pattern.compile(
        "^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)+$");
    private static final Pattern PERSONA = Pattern.compile(
        "^[\\p{L}\\p{M}]+(?:[ .'-][\\p{L}\\p{M}]+)*$");
    private static final Pattern CUENTA = Pattern.compile("^[A-Za-z0-9._-]{3,80}$");
    private static final Pattern CODIGO = Pattern.compile("^[\\p{L}\\p{M}0-9_-]{1,30}$");
    // GUÍA: Comprobación de validar. Revisar qué condición permite o impide continuar antes de modificarla.
    // Busca elementos: [0-9]{8}.
    // Entradas: String tabla, String campo, Object valor.
    public static void validar(String tabla, String campo, Object valor) {
        if (valor == null) return; // La obligatoriedad corresponde al DTO/catálogo/BDD.
        if (valor instanceof Number n) { validarNumero(campo, new BigDecimal(n.toString())); return; }
        if (valor instanceof Boolean) return;
        if (!(valor instanceof String s)) return; // Tipos Date/Time validados por Java.
        if (s.isBlank()) return;
        String texto = s.trim();
        int limite = longitudMaxima(tabla, campo);
        if (texto.length() > limite)
            throw new IllegalArgumentException(campo + ": máximo " + limite + " caracteres.");
        if (texto.chars().anyMatch(x -> Character.isISOControl(x) && x != '\n' && x != '\r' && x != '\t')
            || texto.indexOf('<') >= 0 || texto.indexOf('>') >= 0)
            throw new IllegalArgumentException(campo + ": contiene caracteres no permitidos.");
        if (campo.equals("numero_control") && !texto.matches("[0-9]{8}"))
            throw new IllegalArgumentException("La matrícula debe tener exactamente 8 dígitos.");
        if (campo.equals("usuario_login") && !CUENTA.matcher(texto).matches())
            throw new IllegalArgumentException("El usuario debe tener de 3 a 80 caracteres: letras, números, punto, guion o guion bajo.");
        // V20.28 | Validar en backend aunque el navegador ofrezca un selector ISO.
        if (campo.equals("pais_nacionalidad") && !IdentidadInclusiva.paisValido(texto))
            throw new IllegalArgumentException("País: selecciona una clave ISO 3166-1 válida.");
        if (campo.equals("telefono_internacional") && !IdentidadInclusiva.telefonoValido(texto))
            throw new IllegalArgumentException("Teléfono internacional: usa + y de 7 a 15 dígitos.");
        if (campo.equals("idioma_comunicacion") && !IdentidadInclusiva.idiomaValido(texto))
            throw new IllegalArgumentException("Idioma: usa una etiqueta válida (por ejemplo es-MX, en, yua).");
        if (campo.equals("codigo") && tabla.equals("genero_catalogo") && !CODIGO.matcher(texto).matches())
            throw new IllegalArgumentException("El código de género solo admite letras, números, guion y guion bajo (máximo 30).");
        if (tabla.equals("genero_catalogo") && campo.equals("nombre") && !PERSONA.matcher(texto).matches())
            throw new IllegalArgumentException("El nombre de género debe contener letras, acentos y espacios válidos.");
        if ((campo.equals("nombreLegalEstudiante") || campo.equals("primerApellidoLegalEstudiante")
            || campo.equals("segundoApellidoLegalEstudiante") || campo.equals("nombres")
            || campo.equals("primerApellido") || campo.equals("segundoApellido"))
            && !PERSONA.matcher(texto).matches())
            throw new IllegalArgumentException(campo + ": escribe solo nombres reales (letras, acentos, espacios, guiones o apóstrofos).");
        if (campo.toLowerCase().contains("correo") && !EMAIL.matcher(texto).matches())
            throw new IllegalArgumentException(campo + ": introduce una dirección de correo válida.");
        if (campo.toLowerCase().contains("telefono") && !campo.equals("telefono_internacional")) telefono(campo, texto);
        if (campo.equals("titulo")) titulo(texto);
        if (campo.equals("municipio") && !sgcc.modulos.jefatura.SedeGeografica.nombreValido(texto,100))
            throw new IllegalArgumentException("Municipio: introduce un nombre válido, no números sueltos.");
        if (campo.equals("institucion") && !sgcc.modulos.jefatura.SedeGeografica.nombreValido(texto,160))
            throw new IllegalArgumentException("Institución: introduce un nombre válido.");
        if (campo.equals("enlace_mapa") && !sgcc.modulos.jefatura.SedeGeografica.enlaceMapaValido(texto))
            throw new IllegalArgumentException("Mapa: se aceptan enlaces HTTPS de Google Maps u OpenStreetMap.");
    }

    /** V20.7: solo títulos profesionales oficiales, guardados como abreviatura. */
    public static final java.util.List<String> TITULOS = java.util.List.of(
        "Lic.", "Ing.", "Arq.", "C.P.", "Mtro.", "Mtra.", "Dr.", "Dra.", "Prof.", "Profa.", "Téc.");
    // GUÍA: Auxiliar de titulo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String valor.
    public static String titulo(String valor) {
        if (valor == null || valor.isBlank()) return null;
        String v = valor.trim();
        if (!TITULOS.contains(v))
            throw new IllegalArgumentException("Título: elige uno oficial de la lista (" + String.join(", ", TITULOS) + ").");
        return v;
    }

    /**
     * Teléfono de México: exactamente 10 dígitos, sin letras.
     * Acepta espacios, guiones o paréntesis de captura anterior y la lada +52; devuelve solo los 10 dígitos.
     */
    // GUÍA: Auxiliar de telefono: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: [+0-9 ()-]+.
    // Entradas: String campo, String valor.
    public static String telefono(String campo, String valor) {
        if (valor == null || valor.isBlank()) return null;
        String texto = valor.trim();
        if (texto.chars().anyMatch(Character::isLetter))
            throw new IllegalArgumentException("Teléfono: escribe solo números, sin letras.");
        if (!texto.matches("[+0-9 ()-]+"))
            throw new IllegalArgumentException("Teléfono: escribe solo números.");
        String digitos = texto.replaceAll("[^0-9]", "");
        if (digitos.length() == 12 && digitos.startsWith("52")) digitos = digitos.substring(2);
        if (digitos.length() != 10)
            throw new IllegalArgumentException("Teléfono: debe tener exactamente 10 dígitos (tiene " + digitos.length() + ").");
        return digitos;
    }
    // GUÍA: Comprobación de validar numero. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: String campo, BigDecimal numero.
    public static void validarNumero(String campo, BigDecimal numero) {
        if (numero == null) return;
        BigDecimal minimo = null, maximo = null;
        // Toda referencia numérica debe ser positiva. Los catálogos de carrera/género
        // tienen identificadores de texto y se validan por otro mecanismo.
        if (campo.startsWith("id_") && numero.compareTo(BigDecimal.ONE) < 0)
            throw new IllegalArgumentException(campo + ": selecciona un registro válido (ID positivo).");
        switch (campo) {
            case "id_turno", "id_periodo_ingreso", "id_grupo", "id_periodo", "id_estudiante", "id_actividad", "id_empleado", "id_lugar", "id_articulo", "id_categoria", "id_rol", "id_usuario", "id_inscripcion", "id_rubrica", "id_evaluable" -> minimo = BigDecimal.ONE;
            case "cupo_maximo" -> { minimo = BigDecimal.ONE; maximo = BigDecimal.valueOf(5000); }
            case "capacidad", "cupo_liberado", "cupo_liberado_inicial" -> { minimo = BigDecimal.ZERO; maximo = BigDecimal.valueOf(5000); }
            case "semestre_estudiante", "semestre_actual" -> { minimo = BigDecimal.ONE; maximo = BigDecimal.valueOf(12); }
            case "calificacion", "calificacion_final", "ponderacion" -> { minimo = BigDecimal.ZERO; maximo = BigDecimal.valueOf(100); }
            case "creditos", "creditos_otorgados" -> { minimo = BigDecimal.ZERO; maximo = BigDecimal.valueOf(100); }
            case "horas_por_dia" -> { minimo = BigDecimal.ONE; maximo = BigDecimal.valueOf(8); }
            case "faltas_manual" -> { minimo = BigDecimal.ZERO; maximo = BigDecimal.valueOf(1000); }
            case "cantidad" -> { minimo = BigDecimal.ONE; maximo = BigDecimal.valueOf(1000000); }
            case "punto_reorden", "existencia", "existencia_inicial" -> { minimo = BigDecimal.ZERO; maximo = BigDecimal.valueOf(1000000); }
            default -> { return; }
        }
        // UI13.14: únicamente el crédito nominal del catálogo admite dos decimales.
        // Las constancias y demás cantidades conservan su regla anterior.
        if (campo.equals("creditos") && numero.stripTrailingZeros().scale() > 2)
            throw new IllegalArgumentException("Créditos: admite hasta dos decimales.");
        if (java.util.Set.of("cantidad", "existencia", "existencia_inicial", "punto_reorden",
                "creditos_otorgados", "calificacion", "calificacion_final",
                "ponderacion", "horas_por_dia", "faltas_manual", "capacidad", "cupo_maximo", "cupo_liberado", "cupo_liberado_inicial", "semestre_estudiante", "semestre_actual").contains(campo)
                && numero.stripTrailingZeros().scale() > 0)
            throw new IllegalArgumentException(campo + ": debe ser un número entero, sin decimales.");
        if (minimo != null && numero.compareTo(minimo) < 0 || maximo != null && numero.compareTo(maximo) > 0)
            throw new IllegalArgumentException(campo + ": valor fuera de rango (" + minimo + " a " + (maximo == null ? "sin máximo" : maximo) + ").");
    }
    // GUÍA: Auxiliar de persona: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String campo, String valor, int max.
    public static void persona(String campo, String valor, int max) {
        if (valor == null || valor.isBlank()) return;
        if (valor.trim().length() > max) throw new IllegalArgumentException(campo + ": máximo " + max + " caracteres.");
        validar("empleado", campo, valor);
    }
    // GUÍA: Auxiliar de email: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String campo, String valor, int max.
    public static void email(String campo, String valor, int max) {
        if (valor == null || valor.isBlank()) return;
        if (valor.trim().length() > max || !EMAIL.matcher(valor.trim()).matches())
            throw new IllegalArgumentException(campo + ": correo no válido (máximo " + max + " caracteres).");
    }
    // GUÍA: Auxiliar de usuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String valor.
    public static void usuario(String valor) {
        if (valor == null || !CUENTA.matcher(valor.trim()).matches())
            throw new IllegalArgumentException("El usuario debe tener entre 3 y 80 caracteres (letras, números, punto, guion o guion bajo).");
    }
    // GUÍA: Auxiliar de simple: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String campo, String valor, int max.
    public static void simple(String campo, String valor, int max) {
        if (valor == null || valor.isBlank() || valor.trim().length() > max)
            throw new IllegalArgumentException(campo + ": campo obligatorio (máximo " + max + " caracteres).");
        validar("", campo, valor);
    }

    /** Longitudes ajustadas a las columnas de la base configurada; no modificar el esquema automáticamente. */
    // GUÍA: Auxiliar de longitud maxima: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String tabla, String campo.
    public static int longitudMaxima(String tabla, String campo) {
        // Campos compartidos con diferentes tamaños según la tabla real.
        if (campo.equals("nombre") && tabla.equals("actividad_extraescolar")) return 120;
        if (campo.equals("nombre") && tabla.equals("genero_catalogo")) return 100;
        if (campo.equals("descripcion")) {
            return switch (tabla) {
                case "categoria_actividad", "lugar" -> 250;
                case "actividad_extraescolar", "genero_catalogo" -> 300;
                case "inventario_articulo", "rubrica_departamento" -> 400;
                default -> 500;
            };
        }
        if (campo.equals("observaciones") && tabla.equals("asistencia")) return 300;
        if (campo.equals("situacion_registro")) return 40;
        return switch (campo) {
            case "numero_control" -> 8;
            case "usuario_login" -> 80;
            case "nombreLegalEstudiante", "nombres", "nombre_categoria", "nombre_lugar" -> 100;
            case "nombre_turno" -> 40;
            case "nombre_periodo" -> 80;
            case "nombre_actividad" -> 120;
            case "primerApellidoLegalEstudiante", "segundoApellidoLegalEstudiante", "primerApellido", "segundoApellido", "nombre_grupo", "tipo_reporte" -> 80;
            case "pais_nacionalidad" -> 2;
            case "idioma_comunicacion" -> 15;
            case "pronombres_trato" -> 20;
            case "telefono_internacional" -> 16;
            case "id_carrera", "id_genero", "numero_empleado", "titulo", "telefonoEstudiante", "telefonoEmpleado", "unidad", "tipo_grupo", "tipo_movimiento", "estado_publicacion", "EstadoEmpleado", "estado_inscripcion", "via_inscripcion", "estado_admision", "estado_constancia", "estado_reporte" -> 30;
            case "nombre_criterio", "nombre_evaluable", "nombre_evento", "nombre_articulo" -> 150;
            case "nombre_plantel", "institucion" -> 160;
            case "enlace_mapa" -> 500;
            case "municipio", "localidad" -> 100;
            case "entidad_federativa", "tipo_plantel" -> 40;
            case "nombre", "nombre_estado", "situacion_registro" -> 100;
            case "resultado" -> 30;
            case "folio" -> 60;
            case "correoEstudiante", "correoInstitucionalEmpleado" -> 180;
            case "horario_texto", "docente_texto" -> 150;
            case "descripcion", "descripcion_actividad", "observaciones", "motivo" -> 500;
            case "detalle", "contenido_json" -> 20000;
            case "codigo" -> 30;
            case "nombre_identidad" -> 100;
            default -> 250;
        };
    }
}
