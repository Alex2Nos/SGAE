// [BÁSICO] Código de Java / administracion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/administracion/AdministracionService.java.md
package sgae.modulos.administracion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.ValidacionesEntrada;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.lang.management.ManagementFactory;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDateTime;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.format.DateTimeFormatter;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.ArrayList;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.TreeSet;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.boot.SpringApplication;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.HttpStatus;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.jdbc.core.JdbcTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.GetMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.PathVariable;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.PostMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.PutMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RequestBody;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RequestMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RequestParam;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RestController;

// [BÁSICO] Clase AdministracionService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@org.springframework.stereotype.Service
public class AdministracionService {

    // [BÁSICO] Prepara un valor llamado respaldosHabilitados; se reutiliza en las instrucciones siguientes.
    private final boolean respaldosHabilitados = Boolean.parseBoolean(
        System.getenv().getOrDefault("SGCC_ADMIN_BACKUPS_ENABLED", "false"));

    // [BÁSICO] Prepara un valor llamado ROL_ADMIN; se reutiliza en las instrucciones siguientes.
    private static final String ROL_ADMIN = "Administrador";
    // [BÁSICO] Prepara un valor llamado LOGIN_VALIDO; se reutiliza en las instrucciones siguientes.
    private static final String LOGIN_VALIDO = "^[A-Za-z0-9._@-]{3,80}$";
    // [BÁSICO] Prepara un valor llamado MIN_CLAVE; se reutiliza en las instrucciones siguientes.
    private static final int MIN_CLAVE = 10;
    // [BÁSICO] Función/método claveSegura: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado claveSegura; se reutiliza en las instrucciones siguientes.
    private static boolean claveSegura(String clave) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return clave != null && clave.length() >= MIN_CLAVE && sgae.comun.validacion.ClaveBcrypt.longitudAdmitida(clave)
            && clave.matches("(?s).*[A-Za-z].*") && clave.matches("(?s).*\\d.*");
    }

    // [BÁSICO] Prepara un valor llamado TABLAS_ESPERADAS; se reutiliza en las instrucciones siguientes.
    private static final List<String> TABLAS_ESPERADAS = List.of(
        "actividad", "actividad_evaluable_departamento", "actividad_extraescolar", "asistencia", "auditoria",
        "calificacion", "calificacion_tarea", "carrera", "categoria_actividad", "causa_abandono", "constancia",
        "dia_semana", "empleado", "estado_articulo", "estado_estudiante", "estudiante", "evaluacion_departamento",
        "evento_departamento", "genero_catalogo", "grupo", "historial_estado_estudiante", "horario_academico",
        "horarioGrupo", "incidencia", "inscripcion", "inventario_articulo", "inventario_movimiento", "lugar",
        "medida_estudiante", "inventario_detalle", "inventario_prestamo", "parametro_sistema", "periodo", "registro_abandono", "reporte", "rol",
        "rubrica_departamento", "solicitud_cambio", "tipo_articulo", "tipo_incidencia", "turno", "usuario",
        "validacion_departamento");

    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final AdministracionRepository jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.recuperacion.RecuperacionService recuperacion;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public AdministracionService(AdministracionRepository jdbc, sgae.modulos.recuperacion.RecuperacionService recuperacion) { this.jdbc = jdbc; this.recuperacion=recuperacion; }

    // [BÁSICO] Función/método adminId: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado adminId; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    Integer adminId(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(s==null)return null;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object role = s.getAttribute("role");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object uid = s.getAttribute("userId");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!"administrador".equals(role) || !(uid instanceof Number n)) return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ok; se reutiliza en las instrucciones siguientes.
        Integer ok = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol = u.id_rol
            WHERE u.id_usuario = ? AND u.usuario_activo = 1 AND r.rol_activo = 1 AND r.nombre_rol = N'Administrador'
            """, Integer.class, n.intValue());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ok != null && ok > 0 ? n.intValue() : null;
    }
    // [BÁSICO] Función/método prohibido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> prohibido() {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("mensaje", "Se requiere sesión de Administrador del sistema."));
    }
    // [BÁSICO] Función/método invalido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado invalido; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> invalido(String m) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.badRequest().body(Map.of("mensaje", m));
    }

    // [BÁSICO] Función/método auditar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado auditar; se reutiliza en las instrucciones siguientes.
    private void auditar(int idUsuario, String accion, String tabla, Object idRegistro, String detalle, HttpServletRequest req) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT INTO dbo.auditoria (id_usuario, accion_auditoria, tabla_afectada,
                  id_registro_afectado, detalle, ip_origen, fecha)
            VALUES (?, ?, ?, ?, ?, ?, SYSDATETIME())
            """, idUsuario, accion, tabla,
            idRegistro == null ? null : String.valueOf(idRegistro), detalle,
            req == null ? null : req.getRemoteAddr());
    }
    // [BÁSICO] Función/método causa: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado causa; se reutiliza en las instrucciones siguientes.
    private static String causa(Throwable e) {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Throwable c = e;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        while (c.getCause() != null && c.getCause() != c) c = c.getCause();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return String.valueOf(c.getMessage());
    }
    // [BÁSICO] Función/método adminsActivos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado adminsActivos; se reutiliza en las instrucciones siguientes.
    private int adminsActivos() {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        Integer n = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol = u.id_rol
            WHERE u.usuario_activo = 1 AND r.rol_activo = 1 AND r.nombre_rol = N'Administrador'
            """, Integer.class);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n == null ? 0 : n;
    }
    // [BÁSICO] Función/método nombreRol: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado nombreRol; se reutiliza en las instrucciones siguientes.
    private String nombreRol(Object idRol) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idRol == null) return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado r; se reutiliza …
        List<String> r = jdbc.queryForList("SELECT nombre_rol FROM dbo.rol WHERE id_rol = ?", String.class, idRol);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return r.isEmpty() ? null : r.get(0);
    }
    // [BÁSICO] Función/método entero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado entero; se reutiliza en las instrucciones siguientes.
    private static Integer entero(Object v) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        if (v == null || String.valueOf(v).isBlank()) return null;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        try { return Integer.valueOf(String.valueOf(v).trim()); } catch (NumberFormatException e) { return null; }
    }

    // [BÁSICO] Función/método texto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado texto; se reutiliza en las instrucciones siguientes.
    private static String texto(Object v, int max) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (v == null) return null;
        // [BÁSICO] Prepara un valor llamado s; se reutiliza en las instrucciones siguientes.
        String s = String.valueOf(v).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (s.isEmpty()) return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (s.length() > max || s.contains("<") || s.contains(">")) throw new IllegalArgumentException("Dato demasiado largo o con caracteres no permitidos.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return s;
    }

    // [BÁSICO] Función/método empleadosSinCuenta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> empleadosSinCuenta(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (adminId(s) == null) return prohibido();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT id_empleado AS id, numero_empleado AS numero, titulo, nombres, primerApellido, segundoApellido,
                   correoInstitucionalEmpleado AS correo
            FROM dbo.empleado WHERE id_usuario IS NULL AND EstadoEmpleado=N'Activo'
            ORDER BY primerApellido, nombres
            """));
    }
    // [BÁSICO] Función/método booleano: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private static Boolean booleano(Object v) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (v == null) return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (v instanceof Boolean b) return b;
        // [BÁSICO] Prepara un valor llamado s; se reutiliza en las instrucciones siguientes.
        String s = String.valueOf(v).trim();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "true".equalsIgnoreCase(s) || "1".equals(s);
    }

    // [BÁSICO] Función/método usuarios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> usuarios(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (adminId(s) == null) return prohibido();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT u.id_usuario AS id, u.usuario_login AS usuario, u.id_rol AS idRol, r.nombre_rol AS rol,
                   u.usuario_activo AS activo, u.requiere_cambio_contrasena AS requiereCambio,
                   u.fecha_creacion AS creado, u.ultimo_acceso AS ultimoAcceso,
                   rec.correo AS correo,rec.metodo AS metodo,rec.verificado AS correoVerificado,
                   COALESCE(NULLIF(LTRIM(RTRIM(CONCAT(e.nombres, N' ', e.primerApellido, N' ', e.segundoApellido))), N''),
                            NULLIF(LTRIM(RTRIM(CONCAT(es.nombreLegalEstudiante, N' ', es.primerApellidoLegalEstudiante, N' ', es.segundoApellidoLegalEstudiante))), N'')) AS nombre,
                   CASE WHEN e.id_empleado IS NOT NULL THEN N'Empleado'
                        WHEN es.id_estudiante IS NOT NULL THEN N'Estudiante' ELSE N'—' END AS vinculo
            FROM dbo.usuario u
            JOIN dbo.rol r ON r.id_rol = u.id_rol
            LEFT JOIN dbo.empleado e ON e.id_usuario = u.id_usuario
            LEFT JOIN dbo.estudiante es ON es.id_usuario = u.id_usuario
            LEFT JOIN dbo.sgcc_usuario_recuperacion rec ON rec.id_usuario=u.id_usuario
            ORDER BY u.usuario_activo DESC, r.nombre_rol, u.usuario_login
            """));
    }
    // [BÁSICO] Función/método roles: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> roles(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (adminId(s) == null) return prohibido();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT r.id_rol AS id, r.nombre_rol AS nombre, r.descripcion, r.rol_activo AS activo,
                   (SELECT COUNT(*) FROM dbo.usuario u WHERE u.id_rol = r.id_rol AND u.usuario_activo = 1) AS cuentasActivas
            FROM dbo.rol r ORDER BY r.id_rol
            """));
    }

    // [BÁSICO] Función/método crearUsuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> crearUsuario(@RequestBody Map<String, Object> body, HttpSession s, HttpServletRequest req) {
        // [BÁSICO] Prepara un valor llamado yo; se reutiliza en las instrucciones siguientes.
        Integer yo = adminId(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (yo == null) return prohibido();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (body == null) return invalido("No se recibieron datos.");
        // [BÁSICO] Prepara un valor llamado login; se reutiliza en las instrucciones siguientes.
        String login = String.valueOf(body.getOrDefault("usuario", "")).trim();
        // [BÁSICO] Prepara un valor llamado idRol; se reutiliza en las instrucciones siguientes.
        Integer idRol = entero(body.get("idRol"));
        // [BÁSICO] Prepara un valor llamado clave; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String clave = body.get("contrasena") == null ? "" : String.valueOf(body.get("contrasena"));
        // [BÁSICO] Prepara un valor llamado correo; se reutiliza en las instrucciones siguientes.
        String correo = String.valueOf(body.getOrDefault("correo", ""));
        // [BÁSICO] Prepara un valor llamado metodo; se reutiliza en las instrucciones siguientes.
        String metodo = String.valueOf(body.getOrDefault("metodo", "CODIGO"));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Boolean cambio = booleano(body.getOrDefault("requiereCambio", true));

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!login.matches(LOGIN_VALIDO))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El usuario debe tener de 3 a 80 caracteres: letras, números, punto, guion, guion bajo o @.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idRol == null) return invalido("Elige un rol.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado rolActivo; se re…
        Integer rolActivo = jdbc.queryForObject("SELECT COUNT(*) FROM dbo.rol WHERE id_rol = ? AND rol_activo = 1", Integer.class, idRol);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (rolActivo == null || rolActivo == 0) return invalido("El rol elegido no existe o está deshabilitado.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("Estudiante".equals(nombreRol(idRol)))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Las cuentas de estudiantes requieren matrícula validada y vinculación con su expediente. Usa el flujo de estudiantes.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!claveSegura(clave)) return invalido("La contraseña inicial debe tener 10 caracteres como mínimo y máximo 72 bytes UTF-8, con letras y números.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
        Integer existe = jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE usuario_login = ?", Integer.class, login);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (existe != null && existe > 0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("mensaje", "Ya existe una cuenta con ese usuario."));

        // [BÁSICO] Prepara un valor llamado docente; se reutiliza en las instrucciones siguientes.
        boolean docente = "Docente".equals(nombreRol(idRol));
        // [BÁSICO] Prepara un valor llamado idEmpleado; se reutiliza en las instrucciones siguientes.
        Integer idEmpleado = docente ? entero(body.get("idEmpleado")) : null;
        // [BÁSICO] Prepara un valor llamado nombres; se reutiliza en las instrucciones siguientes.
        String nombres = texto(body.get("nombres"), 100), primerAp = texto(body.get("primerApellido"), 60);
        // [BÁSICO] Prepara un valor llamado telefono; se reutiliza en las instrucciones siguientes.
        String telefono;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (docente && idEmpleado == null) {
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                ValidacionesEntrada.persona("nombres", nombres, 100);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                ValidacionesEntrada.persona("primerApellido", primerAp, 60);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                ValidacionesEntrada.persona("segundoApellido", texto(body.get("segundoApellido"), 60), 60);
            }
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            telefono = ValidacionesEntrada.telefono("telefono", texto(body.get("telefono"), 20));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (docente && idEmpleado == null) ValidacionesEntrada.titulo(texto(body.get("titulo"), 15));
        } catch (IllegalArgumentException e) { return invalido(e.getMessage()); }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (docente) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (idEmpleado != null) {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado libre; se reutiliza en las instrucciones siguientes.
                Integer libre = jdbc.queryForObject(
                    "SELECT COUNT(*) FROM dbo.empleado WHERE id_empleado=? AND id_usuario IS NULL AND EstadoEmpleado=N'Activo'",
                    Integer.class, idEmpleado);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if (libre == null || libre != 1) return invalido("El empleado elegido no está activo o ya tiene una cuenta.");
            } else if (nombres == null || primerAp == null) {
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("Para una cuenta Docente indica nombre(s) y primer apellido, o elige un empleado existente sin cuenta.");
            }
        }

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        Integer id = jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.usuario (id_rol, usuario_login, contrasena_hash, requiere_cambio_contrasena, usuario_activo)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES (?, ?, ?, ?, 1);
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """, Integer.class, idRol, login, encoder.encode(clave), Boolean.TRUE.equals(cambio));
        // [BÁSICO] Prepara un valor llamado detallePersonal; se reutiliza en las instrucciones siguientes.
        String detallePersonal = "";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (docente && idEmpleado != null) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.empleado SET id_usuario=?, correoInstitucionalEmpleado=COALESCE(correoInstitucionalEmpleado,?) WHERE id_empleado=? AND id_usuario IS NULL",
                id, correo.trim(), idEmpleado);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            detallePersonal = " · vinculada al empleado " + idEmpleado;
        } else if (docente) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            idEmpleado = jdbc.queryForObject("""
                SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                INSERT INTO dbo.empleado(id_usuario,numero_empleado,titulo,nombres,primerApellido,
                    segundoApellido,correoInstitucionalEmpleado,telefonoEmpleado,EstadoEmpleado)
                OUTPUT INSERTED.id_empleado INTO @nuevos VALUES(?,?,?,?,?,?,?,?,N'Activo');
                SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                """, Integer.class, id, texto(body.get("numeroEmpleado"), 20), texto(body.get("titulo"), 15),
                nombres, primerAp, texto(body.get("segundoApellido"), 60), correo.trim(), telefono);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            detallePersonal = " · empleado " + idEmpleado + " (" + nombres + " " + primerAp + ")";
        }
        // [BÁSICO] Prepara un valor llamado diferirCorreo; se reutiliza en las instrucciones siguientes.
        boolean diferirCorreo = !Boolean.FALSE.equals(body.get("diferirCorreo"));  
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(diferirCorreo) recuperacion.configurarPendienteAlta(id,correo,metodo);
        else recuperacion.configurar(id,correo,metodo);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        auditar(yo, "ADMIN_CREAR_CUENTA", "usuario", id, "Cuenta " + login + " · rol " + nombreRol(idRol) + detallePersonal
            + (diferirCorreo ? " · correo pendiente sin envío" : " · verificación solicitada"), req);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("mensaje", diferirCorreo
            ? "Cuenta creada. Correo pendiente de verificación; recuperación deshabilitada hasta verificarlo."
            : "Cuenta creada. Se solicitó el envío del código de verificación.", "id", id, "correoDiferido", diferirCorreo));
    }

    // [BÁSICO] Función/método modificarUsuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> modificarUsuario(@PathVariable int id, @RequestBody Map<String, Object> body,
                              // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                              HttpSession s, HttpServletRequest req) {
        // [BÁSICO] Prepara un valor llamado yo; se reutiliza en las instrucciones siguientes.
        Integer yo = adminId(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (yo == null) return prohibido();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (body == null) return invalido("No se recibieron datos.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.queryForList("SELECT id_rol FROM dbo.rol WITH(UPDLOCK,HOLDLOCK) WHERE nombre_rol IN(N'Administrador',N'Jefe de Departamento') ORDER BY id_rol");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        List<Map<String, Object>> filas = jdbc.queryForList("""
            SELECT u.usuario_login, u.id_rol, u.usuario_activo, r.nombre_rol
            FROM dbo.usuario u WITH(UPDLOCK,HOLDLOCK) JOIN dbo.rol r ON r.id_rol = u.id_rol WHERE u.id_usuario = ?
            """, id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (filas.isEmpty()) return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensaje", "No existe la cuenta."));
        // [BÁSICO] Prepara un valor llamado actual; se reutiliza en las instrucciones siguientes.
        Map<String, Object> actual = filas.get(0);
        // [BÁSICO] Prepara un valor llamado eraAdminActivo; se reutiliza en las instrucciones siguientes.
        boolean eraAdminActivo = ROL_ADMIN.equals(actual.get("nombre_rol")) && Boolean.TRUE.equals(booleano(actual.get("usuario_activo")));

        // [BÁSICO] Prepara un valor llamado nuevoRol; se reutiliza en las instrucciones siguientes.
        Integer nuevoRol = body.containsKey("idRol") ? entero(body.get("idRol")) : null;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Boolean nuevoActivo = body.containsKey("activo") ? booleano(body.get("activo")) : null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (nuevoRol == null && nuevoActivo == null) return invalido("No hay cambios que guardar.");

        // [BÁSICO] Prepara un valor llamado nombreNuevoRol; se reutiliza en las instrucciones siguientes.
        String nombreNuevoRol = nuevoRol == null ? (String) actual.get("nombre_rol") : nombreRol(nuevoRol);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (nuevoRol != null && nombreNuevoRol == null) return invalido("El rol elegido no existe.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (nuevoRol != null && !actual.get("id_rol").equals(nuevoRol)
                && ("Estudiante".equals(actual.get("nombre_rol")) || "Estudiante".equals(nombreNuevoRol)))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El rol Estudiante no puede convertirse desde/hacia cuentas de personal sin vincular el expediente.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (nuevoRol != null && jdbc.queryForObject(
                "SELECT COUNT(*) FROM dbo.rol WHERE id_rol = ? AND rol_activo = 1", Integer.class, nuevoRol) != 1)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El rol solicitado está inactivo.");
        // [BÁSICO] Prepara un valor llamado quedaAdminActivo; se reutiliza en las instrucciones siguientes.
        boolean quedaAdminActivo = ROL_ADMIN.equals(nombreNuevoRol)
            && (nuevoActivo == null ? eraAdminActivo || Boolean.TRUE.equals(booleano(actual.get("usuario_activo"))) : nuevoActivo);

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (id == yo && Boolean.FALSE.equals(nuevoActivo)) return invalido("No puedes desactivar tu propia cuenta.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (id == yo && !ROL_ADMIN.equals(nombreNuevoRol)) return invalido("No puedes quitarte a ti mismo el rol de Administrador.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (eraAdminActivo && !quedaAdminActivo && adminsActivos() <= 1)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Debe quedar al menos un Administrador activo en el sistema.");

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("Jefe de Departamento".equals(actual.get("nombre_rol")) && Boolean.TRUE.equals(booleano(actual.get("usuario_activo")))
            && (!"Jefe de Departamento".equals(nombreNuevoRol) || Boolean.FALSE.equals(nuevoActivo))) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado quedan; se reuti…
            Integer quedan=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE r.nombre_rol=N'Jefe de Departamento' AND r.rol_activo=1 AND u.usuario_activo=1 AND u.id_usuario<>?",Integer.class,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(quedan==null||quedan<1)return invalido("Debe quedar al menos una Jefatura activa.");
        }
        // [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes.
        String motivo = body.get("motivo") == null ? "" : String.valueOf(body.get("motivo")).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (Boolean.FALSE.equals(nuevoActivo) && motivo.isBlank()) return invalido("Indica el motivo de la desactivación.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (motivo.length() > 200) motivo = motivo.substring(0, 200);

        // [BÁSICO] Prepara un valor llamado cambios; se reutiliza en las instrucciones siguientes.
        List<String> cambios = new ArrayList<>();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (nuevoRol != null) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.usuario SET id_rol = ? WHERE id_usuario = ?", nuevoRol, id);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            cambios.add("rol " + actual.get("nombre_rol") + " → " + nombreNuevoRol);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (nuevoActivo != null) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.usuario SET usuario_activo = ? WHERE id_usuario = ?", nuevoActivo, id);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            cambios.add(nuevoActivo ? "activada" : "desactivada");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (Boolean.TRUE.equals(booleano(body.get("actualizarEmpleado")))) {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado n; se reutiliza …
                int n = jdbc.update("UPDATE dbo.empleado SET EstadoEmpleado = ? WHERE id_usuario = ?", nuevoActivo ? "Activo" : "Inactivo", id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (n > 0) cambios.add("personal " + (nuevoActivo ? "Activo" : "Inactivo"));
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!motivo.isBlank()) cambios.add("motivo: " + motivo);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        auditar(yo, "ADMIN_MODIFICAR_CUENTA", "usuario", id, actual.get("usuario_login") + ": " + String.join(", ", cambios), req);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Cuenta actualizada."));
    }


    // [BÁSICO] Función/método relevo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> relevo(@PathVariable int id, @RequestBody Map<String, Object> body,
                              // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                    HttpSession s, HttpServletRequest req) {
        // [BÁSICO] Prepara un valor llamado yo; se reutiliza en las instrucciones siguientes.
        Integer yo = adminId(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (yo == null) return prohibido();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (body == null) return invalido("No se recibieron datos.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.queryForList("SELECT id_rol FROM dbo.rol WITH(UPDLOCK,HOLDLOCK) WHERE nombre_rol IN(N'Administrador',N'Jefe de Departamento') ORDER BY id_rol");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        List<Map<String, Object>> filas = jdbc.queryForList("""
            SELECT u.usuario_login, u.id_rol, u.usuario_activo, r.nombre_rol
            FROM dbo.usuario u WITH(UPDLOCK,HOLDLOCK) JOIN dbo.rol r ON r.id_rol = u.id_rol WHERE u.id_usuario = ?
            """, id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (filas.isEmpty()) return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensaje", "No existe la cuenta."));
        // [BÁSICO] Prepara un valor llamado anterior; se reutiliza en las instrucciones siguientes.
        Map<String, Object> anterior = filas.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!Boolean.TRUE.equals(booleano(anterior.get("usuario_activo"))))return invalido("La cuenta anterior ya está inactiva.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if ("Estudiante".equals(anterior.get("nombre_rol"))) return invalido("El relevo aplica a personal, no a cuentas de estudiantes.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (id == yo) return invalido("Para relevarte a ti mismo, pide a otro Administrador que haga el relevo.");

        // [BÁSICO] Prepara un valor llamado login; se reutiliza en las instrucciones siguientes.
        String login = String.valueOf(body.getOrDefault("usuario", "")).trim();
        // [BÁSICO] Prepara un valor llamado clave; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String clave = body.get("contrasena") == null ? "" : String.valueOf(body.get("contrasena"));
        // [BÁSICO] Prepara un valor llamado correo; se reutiliza en las instrucciones siguientes.
        String correo = String.valueOf(body.getOrDefault("correo", ""));
        // [BÁSICO] Prepara un valor llamado metodo; se reutiliza en las instrucciones siguientes.
        String metodo = String.valueOf(body.getOrDefault("metodo", ""));
        // [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes.
        String motivo = body.get("motivo") == null ? "" : String.valueOf(body.get("motivo")).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!login.matches(LOGIN_VALIDO))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El usuario nuevo debe tener de 3 a 80 caracteres: letras, números, punto, guion, guion bajo o @.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!claveSegura(clave)) return invalido("La contraseña inicial debe tener 10 caracteres como mínimo y máximo 72 bytes UTF-8, con letras y números.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (motivo.isBlank()) return invalido("Indica el motivo del relevo.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (motivo.length() > 200) motivo = motivo.substring(0, 200);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
        Integer existe = jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE usuario_login = ?", Integer.class, login);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (existe != null && existe > 0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("mensaje", "Ya existe una cuenta con ese usuario."));

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado nuevo; se reutiliza en las instrucciones siguientes.
        Integer nuevo = jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.usuario (id_rol, usuario_login, contrasena_hash, requiere_cambio_contrasena, usuario_activo)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES (?, ?, ?, 1, 1);
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """, Integer.class, anterior.get("id_rol"), login, encoder.encode(clave));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        recuperacion.configurar(nuevo,correo,metodo);  
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(jdbc.update("UPDATE dbo.usuario SET usuario_activo = 0 WHERE id_usuario = ? AND usuario_activo=1", id)!=1)throw new IllegalStateException("El cargo ya fue relevado; operación revertida.");
        // [BÁSICO] Prepara un valor llamado personal; se reutiliza en las instrucciones siguientes.
        int personal = Boolean.FALSE.equals(booleano(body.getOrDefault("actualizarEmpleado", true))) ? 0
            : jdbc.update("UPDATE dbo.empleado SET EstadoEmpleado = N'Inactivo' WHERE id_usuario = ?", id);

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        auditar(yo, "ADMIN_RELEVO", "usuario", id, "Sale " + anterior.get("usuario_login") + " → entra " + login
            + " (" + anterior.get("nombre_rol") + "). Motivo: " + motivo + (personal > 0 ? ". Personal marcado Inactivo" : ""), req);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        auditar(yo, "ADMIN_CREAR_CUENTA", "usuario", nuevo, "Cuenta " + login + " · rol " + anterior.get("nombre_rol") + " (relevo de " + anterior.get("usuario_login") + ")", req);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Relevo registrado: " + anterior.get("usuario_login") + " quedó desactivada y se creó " + login + ".", "id", nuevo));
    }

    // [BÁSICO] Función/método restablecer: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> restablecer(@PathVariable int id, @RequestBody Map<String, Object> body,
                              // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                         HttpSession s, HttpServletRequest req) {
        // [BÁSICO] Prepara un valor llamado yo; se reutiliza en las instrucciones siguientes.
        Integer yo = adminId(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (yo == null) return prohibido();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado login; se reutil…
        List<String> login = jdbc.queryForList("SELECT usuario_login FROM dbo.usuario WHERE id_usuario = ?", String.class, id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (login.isEmpty()) return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensaje", "No existe la cuenta."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (body != null && Boolean.TRUE.equals(booleano(body.get("generica"))))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("La contraseña igual al usuario o matrícula no es segura. Genera una clave temporal distinta.");
        // [BÁSICO] Prepara un valor llamado clave; se reutiliza en las instrucciones siguientes.
        String clave = body == null || body.get("nueva") == null ? "" : String.valueOf(body.get("nueva"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!claveSegura(clave) || clave.equals(login.get(0)))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("La contraseña temporal debe tener 10 caracteres como mínimo y máximo 72 bytes UTF-8, letras y números, y ser distinta del usuario.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.usuario SET contrasena_hash = ?, requiere_cambio_contrasena = 1 WHERE id_usuario = ?",
            encoder.encode(clave), id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?",id);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        auditar(yo, "ADMIN_RESTABLECER_CLAVE", "usuario", id, "Contraseña temporal segura asignada a " + login.get(0), req);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Contraseña temporal actualizada. Se pedirá cambiarla al iniciar sesión."));
    }

    // [BÁSICO] Función/método actualizarRecuperacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> actualizarRecuperacion(int id, Map<String,Object> body,HttpSession s,HttpServletRequest req) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado yo; se reutiliza en las instrucciones siguientes.
        Integer yo=adminId(s);if(yo==null)return prohibido();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(body==null)return invalido("Se requiere correo y método.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
        Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE id_usuario=?",Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(existe==null||existe==0)return ResponseEntity.status(404).body(Map.of("mensaje","Usuario inexistente."));
        // [BÁSICO] Prepara un valor llamado correo; se reutiliza en las instrucciones siguientes.
        String correo=String.valueOf(body.getOrDefault("correo",""));
        // [BÁSICO] Prepara un valor llamado metodo; se reutiliza en las instrucciones siguientes.
        String metodo=String.valueOf(body.getOrDefault("metodo",""));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        recuperacion.configurar(id,correo,metodo);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        auditar(yo,"ADMIN_CONFIGURAR_RECUPERACION","sgcc_usuario_recuperacion",id,
            "Configuración de correo de recuperación (se requiere verificación del titular)",req);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Correo configurado. La recuperación se activará cuando el titular confirme el código desde Mi cuenta."));
    }

    // [BÁSICO] Función/método bitacora: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado bitacora; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permis…
    public ResponseEntity<?> bitacora(@RequestParam(required = false) String usuario,
                              // [BÁSICO] Prepara un valor llamado accion; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                      @RequestParam(required = false) String accion,
                              // [BÁSICO] Prepara un valor llamado tabla; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                      @RequestParam(required = false) String tabla,
                              // [BÁSICO] Prepara un valor llamado desde; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                      @RequestParam(required = false) String desde,
                              // [BÁSICO] Prepara un valor llamado hasta; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                      @RequestParam(required = false) String hasta,
                              // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                      HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (adminId(s) == null) return prohibido();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        StringBuilder sql = new StringBuilder("""
            SELECT a.id_auditoria AS id, a.fecha, COALESCE(a.actor_login, CONCAT(N'Actor no capturado #',a.id_usuario)) AS usuario, a.actor_rol AS rol,
                   a.accion_auditoria AS accion, a.tabla_afectada AS tabla, a.id_registro_afectado AS registro,
                   a.detalle, a.ip_origen AS ip
            FROM dbo.auditoria a
            LEFT JOIN dbo.usuario u ON u.id_usuario = a.id_usuario
            LEFT JOIN dbo.rol r ON r.id_rol = u.id_rol
            WHERE 1 = 1
            """);
        // [BÁSICO] Prepara un valor llamado args; se reutiliza en las instrucciones siguientes.
        List<Object> args = new ArrayList<>();
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas …
        if (usuario != null && !usuario.isBlank()) { sql.append(" AND (a.actor_login LIKE ? OR (a.actor_login IS NULL AND (CONCAT(N'Actor no capturado #',a.id_usuario) LIKE ? OR CONVERT(nvarchar(20),a.id_usuario)=?)))"); args.add("%" + usuario.trim() + "%"); args.add("%" + usuario.trim() + "%"); args.add(usuario.trim()); }
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas …
        if (accion != null && !accion.isBlank()) { sql.append(" AND a.accion_auditoria LIKE ?"); args.add("%" + accion.trim() + "%"); }
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas …
        if (tabla != null && !tabla.isBlank()) { sql.append(" AND a.tabla_afectada = ?"); args.add(tabla.trim()); }
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas …
            if (desde != null && !desde.isBlank()) { sql.append(" AND a.fecha >= ?"); args.add(java.sql.Date.valueOf(LocalDate.parse(desde))); }
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas …
            if (hasta != null && !hasta.isBlank()) { sql.append(" AND a.fecha < ?"); args.add(java.sql.Date.valueOf(LocalDate.parse(hasta).plusDays(1))); }
        } catch (RuntimeException e) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Las fechas deben tener el formato AAAA-MM-DD.");
        }
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        sql.append(" ORDER BY a.fecha DESC, a.id_auditoria DESC");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForList(sql.toString(), args.toArray()));
    }
    // [BÁSICO] Función/método filtrosBitacora: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> filtrosBitacora(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (adminId(s) == null) return prohibido();
        // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        Map<String, Object> r = new LinkedHashMap<>();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor; se reutiliza en las ins…
        r.put("tablas", jdbc.queryForList("SELECT DISTINCT tabla_afectada FROM dbo.auditoria WHERE tabla_afectada IS NOT NULL ORDER BY tabla_afectada", String.class));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor; se reutiliza en las ins…
        r.put("acciones", jdbc.queryForList("SELECT DISTINCT accion_auditoria FROM dbo.auditoria ORDER BY accion_auditoria", String.class));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(r);
    }

    // [BÁSICO] Función/método estado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> estado(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (adminId(s) == null) return prohibido();
        // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        Map<String, Object> r = new LinkedHashMap<>();

        // [BÁSICO] Prepara un valor llamado app; se reutiliza en las instrucciones siguientes.
        Map<String, Object> app = new LinkedHashMap<>();
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        app.put("springBoot", String.valueOf(SpringApplication.class.getPackage().getImplementationVersion()));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        app.put("java", System.getProperty("java.version"));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long seg = ManagementFactory.getRuntimeMXBean().getUptime() / 1000;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        app.put("tiempoActivo", String.format("%d h %02d min", seg / 3600, (seg % 3600) / 60));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        app.put("horaServidor", LocalDateTime.now().withNano(0).toString().replace('T', ' '));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        r.put("aplicacion", app);

        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Prepara un valor llamado bd; se reutiliza en las instrucciones siguientes.
            Map<String, Object> bd = jdbc.queryForMap("""
                SELECT DB_NAME() AS base, @@SERVERNAME AS servidor,
                       CAST(SERVERPROPERTY('ProductVersion') AS nvarchar(40)) AS version,
                       CAST(SERVERPROPERTY('Edition') AS nvarchar(120)) AS edicion,
                       CAST((SELECT SUM(CAST(size AS bigint)) * 8 / 1024.0 FROM sys.database_files) AS decimal(12,2)) AS tamanoMB,
                       (SELECT COUNT(*) FROM sys.tables) AS tablas
                """);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            bd.put("conectada", true);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            r.put("baseDatos", bd);
        } catch (RuntimeException e) {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            r.put("baseDatos", Map.of("conectada", false, "error", String.valueOf(e.getMessage())));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok(r);
        }

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        r.put("cuentas", jdbc.queryForList("""
            SELECT r.nombre_rol AS rol,
                   SUM(CASE WHEN u.usuario_activo = 1 THEN 1 ELSE 0 END) AS activas,
                   SUM(CASE WHEN u.usuario_activo = 0 THEN 1 ELSE 0 END) AS inactivas
            FROM dbo.rol r LEFT JOIN dbo.usuario u ON u.id_rol = r.id_rol
            GROUP BY r.id_rol, r.nombre_rol ORDER BY r.id_rol
            """));

        // [BÁSICO] Prepara un valor llamado existentes; se reutiliza en las instrucciones siguientes.
        Set<String> existentes = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor; se reutiliza en las ins…
        existentes.addAll(jdbc.queryForList("SELECT name FROM sys.tables WHERE schema_id = SCHEMA_ID('dbo')", String.class));
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado faltantes; se reutiliza en las instrucciones siguientes.
        List<String> faltantes = TABLAS_ESPERADAS.stream().filter(t -> !existentes.contains(t)).toList();
        // [BÁSICO] Prepara un valor llamado columnasFaltantes; se reutiliza en las instrucciones siguientes.
        List<String> columnasFaltantes = new ArrayList<>();
        // [BÁSICO] Prepara un valor llamado diag; se reutiliza en las instrucciones siguientes.
        Map<String, Object> diag = new LinkedHashMap<>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        diag.put("tablasEsperadas", TABLAS_ESPERADAS.size());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        diag.put("tablasFaltantes", faltantes);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        diag.put("columnasFaltantes", columnasFaltantes);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        diag.put("correcto", faltantes.isEmpty() && columnasFaltantes.isEmpty());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        r.put("diagnostico", diag);

        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            r.put("ultimoRespaldo", jdbc.queryForList("""
                SELECT TOP 1 backup_finish_date FROM msdb.dbo.backupset
                WHERE database_name = DB_NAME() AND type = 'D' ORDER BY backup_finish_date DESC
                """).stream().findFirst().map(m -> m.get("backup_finish_date")).orElse(null));
        } catch (RuntimeException e) {
            // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            r.put("ultimoRespaldo", "Sin permiso para consultar msdb");
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(r);
    }

    // [BÁSICO] Función/método respaldos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> respaldos(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (adminId(s) == null) return prohibido();
        // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        Map<String, Object> r = new LinkedHashMap<>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        r.put("habilitado", respaldosHabilitados);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor; se reutiliza en las ins…
        r.put("carpeta", jdbc.queryForObject("SELECT CAST(SERVERPROPERTY('InstanceDefaultBackupPath') AS nvarchar(400))", String.class));
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            r.put("historial", jdbc.queryForList("""
                SELECT TOP (30) b.backup_finish_date AS fecha,
                       CASE b.type WHEN 'D' THEN N'Completo' WHEN 'I' THEN N'Diferencial' WHEN 'L' THEN N'Registro' ELSE b.type END AS tipo,
                       CAST(b.backup_size / 1048576.0 AS decimal(12,2)) AS tamanoMB,
                       b.is_copy_only AS copiaIndependiente, m.physical_device_name AS archivo, b.user_name AS usuarioSql
                FROM msdb.dbo.backupset b
                JOIN msdb.dbo.backupmediafamily m ON m.media_set_id = b.media_set_id
                WHERE b.database_name = DB_NAME()
                ORDER BY b.backup_finish_date DESC
                """));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            r.put("historialDisponible", true);
        } catch (RuntimeException e) {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            r.put("historial", List.of());
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            r.put("historialDisponible", false);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(r);
    }

    // [BÁSICO] Función/método respaldar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public synchronized ResponseEntity<?> respaldar(HttpSession s, HttpServletRequest req) {
        // [BÁSICO] Prepara un valor llamado yo; se reutiliza en las instrucciones siguientes.
        Integer yo = adminId(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (yo == null) return prohibido();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!respaldosHabilitados) return ResponseEntity.status(HttpStatus.FORBIDDEN)
            .body(Map.of("mensaje", "El respaldo web está deshabilitado. Configura SGCC_ADMIN_BACKUPS_ENABLED=true solo con permiso de operación."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado base; se reutili…
        String base = jdbc.queryForObject("SELECT DB_NAME()", String.class);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado carpeta; se reut…
        String carpeta = jdbc.queryForObject("SELECT CAST(SERVERPROPERTY('InstanceDefaultBackupPath') AS nvarchar(400))", String.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (base == null || !base.matches("^[A-Za-z0-9_]+$")) return invalido("Nombre de base de datos no válido para respaldo.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (carpeta == null || carpeta.isBlank()) return invalido("SQL Server no reporta una carpeta de respaldos.");
        // [BÁSICO] Prepara un valor llamado sep; se reutiliza en las instrucciones siguientes.
        String sep = carpeta.endsWith("\\") || carpeta.endsWith("/") ? "" : "\\";
        // [BÁSICO] Prepara un valor llamado archivo; se reutiliza en las instrucciones siguientes.
        String archivo = carpeta + sep + base + "_" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss")) + "_" + java.util.UUID.randomUUID() + ".bak";
        // [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = "BACKUP DATABASE [" + base + "] TO DISK = N'" + archivo.replace("'", "''")
            + "' WITH COPY_ONLY, NOINIT, CHECKSUM, NAME = N'" + base + " - respaldo desde SGAE'";
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.execute(sql);
        } catch (RuntimeException e) {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            auditar(yo, "ADMIN_RESPALDO_FALLIDO", null, null, causa(e), req);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("mensaje",
                "No fue posible generar el respaldo. Verifica permisos db_backupoperator, espacio en disco y la carpeta de SQL Server. Consulta el registro del servidor."));
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        auditar(yo, "ADMIN_RESPALDO", null, null, "Respaldo generado: " + archivo, req);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Respaldo generado en el servidor.", "archivo", archivo));
    }

    // [BÁSICO] Función/método cuenta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> cuenta(HttpSession s) {
        // [BÁSICO] Prepara un valor llamado yo; se reutiliza en las instrucciones siguientes.
        Integer yo = adminId(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (yo == null) return prohibido();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForMap("""
            SELECT u.usuario_login AS usuario, r.nombre_rol AS rol, u.fecha_creacion AS creado,
                   u.ultimo_acceso AS ultimoAcceso, u.requiere_cambio_contrasena AS requiereCambio
            FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol = u.id_rol WHERE u.id_usuario = ?
            """, yo));
    }

    // [BÁSICO] Función/método cambiarMiClave: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> cambiarMiClave(@RequestBody Map<String, Object> body, HttpSession s, HttpServletRequest req) {
        // [BÁSICO] Prepara un valor llamado yo; se reutiliza en las instrucciones siguientes.
        Integer yo = adminId(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (yo == null) return prohibido();
        // [BÁSICO] Prepara un valor llamado actual; se reutiliza en las instrucciones siguientes.
        String actual = body == null || body.get("actual") == null ? "" : String.valueOf(body.get("actual"));
        // [BÁSICO] Prepara un valor llamado nueva; se reutiliza en las instrucciones siguientes.
        String nueva = body == null || body.get("nueva") == null ? "" : String.valueOf(body.get("nueva"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado hash; se reutili…
        String hash = jdbc.queryForObject("SELECT contrasena_hash FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario = ?", String.class, yo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (hash == null || !encoder.matches(actual, hash)) return invalido("La contraseña actual no es correcta.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!claveSegura(nueva)) return invalido("La nueva contraseña debe tener 10 caracteres como mínimo y máximo 72 bytes UTF-8, letras y números.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (nueva.equals(actual)) return invalido("La nueva contraseña debe ser distinta de la actual.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!nueva.matches(".*[A-Za-z].*") || !nueva.matches(".*\\d.*"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("La nueva contraseña debe combinar letras y números.");
        // [BÁSICO] Prepara un valor llamado nuevoHash; se reutiliza en las instrucciones siguientes.
        String nuevoHash = encoder.encode(nueva);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.usuario SET contrasena_hash = ?, requiere_cambio_contrasena = 0 WHERE id_usuario = ?",
            nuevoHash, yo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?",yo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado versionActual; s…
        Integer versionActual=jdbc.queryForObject("SELECT COALESCE((SELECT version_credencial FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?),0)",Integer.class,yo);
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        org.springframework.transaction.support.TransactionSynchronizationManager.registerSynchronization(new org.springframework.transaction.support.TransactionSynchronization(){public void afterCommit(){try{sgae.comun.seguridad.CredencialesSesion.registrar(s,nuevoHash);s.setAttribute("credVersion",versionActual==null?0:versionActual);}catch(IllegalStateException ignored){}}});  
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        auditar(yo, "ADMIN_CAMBIO_CLAVE_PROPIA", "usuario", yo, "El administrador cambió su contraseña", req);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Tu contraseña se actualizó."));
    }

    // [BÁSICO] Función/método permisos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> permisos(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (adminId(s) == null) return prohibido();
        // [BÁSICO] Prepara un valor llamado matriz; se reutiliza en las instrucciones siguientes.
        String[][] matriz = {
            {"Cuentas de usuario (crear, rol, activar, restablecer clave)", "Sí", "Sin Administrador", "—", "—", "—"},
            {"Bitácora del sistema", "Consulta", "Consulta", "—", "—", "—"},
            {"Estado del sistema y respaldos", "Sí", "Diagnóstico", "—", "—", "—"},
            {"Catálogos académicos (carreras, géneros, periodos, turnos, lugares)", "—", "Sí", "—", "—", "—"},
            {"Actividades y grupos", "—", "Sí", "Consulta", "Sus grupos", "Consulta"},
            {"Inscripciones", "—", "Sí", "Sí", "Consulta", "Propias"},
            {"Asistencias y calificaciones", "—", "Sí", "Consulta", "Sus grupos", "Propias"},
            {"Validación de expedientes y constancias", "—", "Sí", "Sí", "—", "Propias"},
            {"Inventario", "—", "Sí", "—", "Su disciplina", "—"},
            {"Reportes académicos", "—", "Sí", "Sí", "Sus grupos", "—"},
            {"Mi cuenta (cambiar contraseña)", "Sí", "Sí", "Sí", "Sí", "Sí"}
        };
        // [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        List<Map<String, Object>> filas = new ArrayList<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (String[] f : matriz) {
            // [BÁSICO] Prepara un valor llamado m; se reutiliza en las instrucciones siguientes.
            Map<String, Object> m = new LinkedHashMap<>();
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            m.put("funcion", f[0]); m.put("administrador", f[1]); m.put("jefe", f[2]);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            m.put("secretaria", f[3]); m.put("docente", f[4]); m.put("estudiante", f[5]);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            filas.add(m);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of(
            "nota", "Los roles son fijos. El Administrador es soporte técnico: no consulta ni modifica información académica.",
            "matriz", filas));
    }
}
