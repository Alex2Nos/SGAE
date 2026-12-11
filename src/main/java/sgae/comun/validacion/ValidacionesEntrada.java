// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/validacion/ValidacionesEntrada.java.md
package sgae.comun.validacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.math.BigDecimal;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.regex.Pattern;

// [BÁSICO] Clase ValidacionesEntrada: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class ValidacionesEntrada {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private ValidacionesEntrada() {}

    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern EMAIL = Pattern.compile(
        "^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)+$");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern PERSONA = Pattern.compile(
        "^[\\p{L}\\p{M}]+(?:[ .'-][\\p{L}\\p{M}]+)*$");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern CUENTA = Pattern.compile("^[A-Za-z0-9._-]{3,80}$");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern CODIGO = Pattern.compile("^[\\p{L}\\p{M}0-9_-]{1,30}$");
    // [BÁSICO] Función/método validar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public static void validar(String tabla, String campo, Object valor) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (valor == null) return;  
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (valor instanceof Number n) { validarNumero(campo, new BigDecimal(n.toString())); return; }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (valor instanceof Boolean) return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!(valor instanceof String s)) return;  
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (s.isBlank()) return;
        // [BÁSICO] Prepara un valor llamado texto; se reutiliza en las instrucciones siguientes.
        String texto = s.trim();
        // [BÁSICO] Prepara un valor llamado limite; se reutiliza en las instrucciones siguientes.
        int limite = longitudMaxima(tabla, campo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (texto.length() > limite)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo + ": máximo " + limite + " caracteres.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (texto.chars().anyMatch(x -> Character.isISOControl(x) && x != '\n' && x != '\r' && x != '\t')
            || texto.indexOf('<') >= 0 || texto.indexOf('>') >= 0)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo + ": contiene caracteres no permitidos.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("numero_control") && !texto.matches("[0-9]{8}"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La matrícula debe tener exactamente 8 dígitos.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("usuario_login") && !CUENTA.matcher(texto).matches())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El usuario debe tener de 3 a 80 caracteres: letras, números, punto, guion o guion bajo.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("pais_nacionalidad") && !IdentidadInclusiva.paisValido(texto))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("País: selecciona una clave ISO 3166-1 válida.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("telefono_internacional") && !IdentidadInclusiva.telefonoValido(texto))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Teléfono internacional: usa + y de 7 a 15 dígitos.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("idioma_comunicacion") && !IdentidadInclusiva.idiomaValido(texto))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Idioma: usa una etiqueta válida (por ejemplo es-MX, en, yua).");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("codigo") && tabla.equals("genero_catalogo") && !CODIGO.matcher(texto).matches())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El código de género solo admite letras, números, guion y guion bajo (máximo 30).");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (tabla.equals("genero_catalogo") && campo.equals("nombre") && !PERSONA.matcher(texto).matches())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El nombre de género debe contener letras, acentos y espacios válidos.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ((campo.equals("nombreLegalEstudiante") || campo.equals("primerApellidoLegalEstudiante")
            || campo.equals("segundoApellidoLegalEstudiante") || campo.equals("nombres")
            || campo.equals("primerApellido") || campo.equals("segundoApellido"))
            && !PERSONA.matcher(texto).matches())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo + ": escribe solo nombres reales (letras, acentos, espacios, guiones o apóstrofos).");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.toLowerCase().contains("correo") && !EMAIL.matcher(texto).matches())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo + ": introduce una dirección de correo válida.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.toLowerCase().contains("telefono") && !campo.equals("telefono_internacional")) telefono(campo, texto);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("titulo")) titulo(texto);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("municipio") && !sgae.modulos.jefatura.SedeGeografica.nombreValido(texto,100))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Municipio: introduce un nombre válido, no números sueltos.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("institucion") && !sgae.modulos.jefatura.SedeGeografica.nombreValido(texto,160))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Institución: introduce un nombre válido.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("enlace_mapa") && !sgae.modulos.jefatura.SedeGeografica.enlaceMapaValido(texto))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Mapa: se aceptan enlaces HTTPS de Google Maps u OpenStreetMap.");
    }

    // [BÁSICO] Prepara un valor llamado TITULOS; se reutiliza en las instrucciones siguientes.
    public static final java.util.List<String> TITULOS = java.util.List.of(
        "Lic.", "Ing.", "Arq.", "C.P.", "Mtro.", "Mtra.", "Dr.", "Dra.", "Prof.", "Profa.", "Téc.");
    // [BÁSICO] Función/método titulo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado titulo; se reutiliza en las instrucciones siguientes.
    public static String titulo(String valor) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (valor == null || valor.isBlank()) return null;
        // [BÁSICO] Prepara un valor llamado v; se reutiliza en las instrucciones siguientes.
        String v = valor.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!TITULOS.contains(v))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            throw new IllegalArgumentException("Título: elige uno oficial de la lista (" + String.join(", ", TITULOS) + ").");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return v;
    }

    // [BÁSICO] Función/método telefono: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado telefono; se reutiliza en las instrucciones siguientes.
    public static String telefono(String campo, String valor) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (valor == null || valor.isBlank()) return null;
        // [BÁSICO] Prepara un valor llamado texto; se reutiliza en las instrucciones siguientes.
        String texto = valor.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (texto.chars().anyMatch(Character::isLetter))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Teléfono: escribe solo números, sin letras.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!texto.matches("[+0-9 ()-]+"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Teléfono: escribe solo números.");
        // [BÁSICO] Prepara un valor llamado digitos; se reutiliza en las instrucciones siguientes.
        String digitos = texto.replaceAll("[^0-9]", "");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (digitos.length() == 12 && digitos.startsWith("52")) digitos = digitos.substring(2);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (digitos.length() != 10)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Teléfono: debe tener exactamente 10 dígitos (tiene " + digitos.length() + ").");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return digitos;
    }
    // [BÁSICO] Función/método validarNumero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validarNumero; se reutiliza en las instrucciones siguientes.
    public static void validarNumero(String campo, BigDecimal numero) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (numero == null) return;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        BigDecimal minimo = null, maximo = null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.startsWith("id_") && numero.compareTo(BigDecimal.ONE) < 0)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo + ": selecciona un registro válido (ID positivo).");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        switch (campo) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "id_turno", "id_periodo_ingreso", "id_grupo", "id_periodo", "id_estudiante", "id_actividad", "id_empleado", "id_lugar", "id_articulo", "id_categoria", "id_rol", "id_usuario", "id_inscripcion", "id_rubrica", "id_evaluable" -> minimo = BigDecimal.ONE;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "cupo_maximo" -> { minimo = BigDecimal.ONE; maximo = BigDecimal.valueOf(5000); }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "capacidad", "cupo_liberado", "cupo_liberado_inicial" -> { minimo = BigDecimal.ZERO; maximo = BigDecimal.valueOf(5000); }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "semestre_estudiante", "semestre_actual" -> { minimo = BigDecimal.ONE; maximo = BigDecimal.valueOf(12); }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "calificacion", "calificacion_final", "ponderacion" -> { minimo = BigDecimal.ZERO; maximo = BigDecimal.valueOf(100); }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "creditos", "creditos_otorgados" -> { minimo = BigDecimal.ZERO; maximo = BigDecimal.valueOf(100); }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "horas_por_dia" -> { minimo = BigDecimal.ONE; maximo = BigDecimal.valueOf(8); }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "faltas_manual" -> { minimo = BigDecimal.ZERO; maximo = BigDecimal.valueOf(1000); }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "cantidad" -> { minimo = BigDecimal.ONE; maximo = BigDecimal.valueOf(1000000); }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "punto_reorden", "existencia", "existencia_inicial" -> { minimo = BigDecimal.ZERO; maximo = BigDecimal.valueOf(1000000); }
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            default -> { return; }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("creditos") && numero.stripTrailingZeros().scale() > 2)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Créditos: admite hasta dos decimales.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (java.util.Set.of("cantidad", "existencia", "existencia_inicial", "punto_reorden",
                "creditos_otorgados", "calificacion", "calificacion_final",
                "ponderacion", "horas_por_dia", "faltas_manual", "capacidad", "cupo_maximo", "cupo_liberado", "cupo_liberado_inicial", "semestre_estudiante", "semestre_actual").contains(campo)
                && numero.stripTrailingZeros().scale() > 0)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo + ": debe ser un número entero, sin decimales.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (minimo != null && numero.compareTo(minimo) < 0 || maximo != null && numero.compareTo(maximo) > 0)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo + ": valor fuera de rango (" + minimo + " a " + (maximo == null ? "sin máximo" : maximo) + ").");
    }
    // [BÁSICO] Función/método persona: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado persona; se reutiliza en las instrucciones siguientes.
    public static void persona(String campo, String valor, int max) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (valor == null || valor.isBlank()) return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (valor.trim().length() > max) throw new IllegalArgumentException(campo + ": máximo " + max + " caracteres.");
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        validar("empleado", campo, valor);
    }
    // [BÁSICO] Función/método email: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado email; se reutiliza en las instrucciones siguientes.
    public static void email(String campo, String valor, int max) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (valor == null || valor.isBlank()) return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (valor.trim().length() > max || !EMAIL.matcher(valor.trim()).matches())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo + ": correo no válido (máximo " + max + " caracteres).");
    }
    // [BÁSICO] Función/método usuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes.
    public static void usuario(String valor) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (valor == null || !CUENTA.matcher(valor.trim()).matches())
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El usuario debe tener entre 3 y 80 caracteres (letras, números, punto, guion o guion bajo).");
    }
    // [BÁSICO] Función/método simple: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado simple; se reutiliza en las instrucciones siguientes.
    public static void simple(String campo, String valor, int max) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (valor == null || valor.isBlank() || valor.trim().length() > max)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo + ": campo obligatorio (máximo " + max + " caracteres).");
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        validar("", campo, valor);
    }

    // [BÁSICO] Función/método longitudMaxima: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado longitudMaxima; se reutiliza en las instrucciones siguientes.
    public static int longitudMaxima(String tabla, String campo) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (campo.equals("nombre") && tabla.equals("actividad_extraescolar")) return 120;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (campo.equals("nombre") && tabla.equals("genero_catalogo")) return 100;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (campo.equals("descripcion")) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return switch (tabla) {
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                case "categoria_actividad", "lugar" -> 250;
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                case "actividad_extraescolar", "genero_catalogo" -> 300;
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                case "inventario_articulo", "rubrica_departamento" -> 400;
                // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
                default -> 500;
            };
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (campo.equals("observaciones") && tabla.equals("asistencia")) return 300;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (campo.equals("situacion_registro")) return 40;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return switch (campo) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "numero_control" -> 8;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "usuario_login" -> 80;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "nombreLegalEstudiante", "nombres", "nombre_categoria", "nombre_lugar" -> 100;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "nombre_turno" -> 40;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "nombre_periodo" -> 80;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "nombre_actividad" -> 120;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "primerApellidoLegalEstudiante", "segundoApellidoLegalEstudiante", "primerApellido", "segundoApellido", "nombre_grupo", "tipo_reporte" -> 80;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "pais_nacionalidad" -> 2;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "idioma_comunicacion" -> 15;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "pronombres_trato" -> 20;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "telefono_internacional" -> 16;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "id_carrera", "id_genero", "numero_empleado", "titulo", "telefonoEstudiante", "telefonoEmpleado", "unidad", "tipo_grupo", "tipo_movimiento", "estado_publicacion", "EstadoEmpleado", "estado_inscripcion", "via_inscripcion", "estado_admision", "estado_constancia", "estado_reporte" -> 30;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "nombre_criterio", "nombre_evaluable", "nombre_evento", "nombre_articulo" -> 150;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "nombre_plantel", "institucion" -> 160;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "enlace_mapa" -> 500;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "municipio", "localidad" -> 100;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "entidad_federativa", "tipo_plantel" -> 40;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "nombre", "nombre_estado", "situacion_registro" -> 100;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "resultado" -> 30;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "folio" -> 60;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "correoEstudiante", "correoInstitucionalEmpleado" -> 180;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "horario_texto", "docente_texto" -> 150;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "descripcion", "descripcion_actividad", "observaciones", "motivo" -> 500;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "detalle", "contenido_json" -> 20000;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "codigo" -> 30;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "nombre_identidad" -> 100;
            // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
            default -> 250;
        };
    }
}
