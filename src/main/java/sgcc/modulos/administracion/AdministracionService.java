/*
 * GUÍA SGCC UI13.39 | Servicio de Administración: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/administracion/AdministracionService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: claveSegura, AdministracionService, adminId, prohibido, invalido, auditar, causa, adminsActivos, nombreRol.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/administracion/AdministracionService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: claveSegura, AdministracionService, prohibido, invalido, auditar, causa, adminsActivos, nombreRol, entero, texto, empleadosSinCuenta, booleano, usuarios, roles, crearUsuario, actualizarRecuperacion, filtrosBitacora, estado (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: F06, F08, G08, I15 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/administracion/AdministracionService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.administracion;

import sgcc.comun.validacion.ValidacionesEntrada;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

import java.lang.management.ManagementFactory;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;

import org.springframework.boot.SpringApplication;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * Portal del ADMINISTRADOR TÉCNICO del sistema.
 * Alcance: cuentas y accesos, bitácora, estado del sistema, respaldos,
 * su propia cuenta y consulta de permisos. NO consulta ni modifica
 * información académica (actividades, inscripciones, calificaciones, constancias).
 */
@org.springframework.stereotype.Service
public class AdministracionService {

    /** Respaldo desde web desactivado salvo autorización explícita del operador. */
    private final boolean respaldosHabilitados = Boolean.parseBoolean(
        System.getenv().getOrDefault("SGCC_ADMIN_BACKUPS_ENABLED", "false"));

    private static final String ROL_ADMIN = "Administrador";
    private static final String LOGIN_VALIDO = "^[A-Za-z0-9._@-]{3,80}$";
    private static final int MIN_CLAVE = 10;
    // GUÍA: Auxiliar de clave segura: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: (?s).*[A-Za-z].*, (?s).*\\d.*.
    // Entradas: String clave.
    private static boolean claveSegura(String clave) {
        return clave != null && clave.length() >= MIN_CLAVE && sgcc.comun.validacion.ClaveBcrypt.longitudAdmitida(clave)
            && clave.matches("(?s).*[A-Za-z].*") && clave.matches("(?s).*\\d.*");
    }

    /** Tablas que la versión actual del sistema necesita en SGCC_DB. */
    private static final List<String> TABLAS_ESPERADAS = List.of(
        "actividad", "actividad_evaluable_departamento", "actividad_extraescolar", "asistencia", "auditoria",
        "calificacion", "calificacion_tarea", "carrera", "categoria_actividad", "causa_abandono", "constancia",
        "dia_semana", "empleado", "estado_articulo", "estado_estudiante", "estudiante", "evaluacion_departamento",
        "evento_departamento", "genero_catalogo", "grupo", "historial_estado_estudiante", "horario_academico",
        "horarioGrupo", "incidencia", "inscripcion", "inventario_articulo", "inventario_movimiento", "lugar",
        "medida_estudiante", "inventario_detalle", "inventario_prestamo", "parametro_sistema", "periodo", "registro_abandono", "reporte", "rol",
        "rubrica_departamento", "solicitud_cambio", "tipo_articulo", "tipo_incidencia", "turno", "usuario",
        "validacion_departamento");

    private final AdministracionRepository jdbc;
    private final sgcc.modulos.recuperacion.RecuperacionService recuperacion;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: AdministracionRepository jdbc, sgcc.modulos.recuperacion.RecuperacionService recuperacion.
    public AdministracionService(AdministracionRepository jdbc, sgcc.modulos.recuperacion.RecuperacionService recuperacion) { this.jdbc = jdbc; this.recuperacion=recuperacion; }

    /* ===================================================================
       Seguridad: sesión de Administrador activa (se comprueba en la BD)
       =================================================================== */
    // V20.28.6: compartido con el controlador de diagnóstico, sin cambiar la verificación del rol.
    // GUÍA: Auxiliar de admin identificador: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s.
    Integer adminId(HttpSession s) {
        if(s==null)return null;
        Object role = s.getAttribute("role");
        Object uid = s.getAttribute("userId");
        if (!"administrador".equals(role) || !(uid instanceof Number n)) return null;
        Integer ok = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol = u.id_rol
            WHERE u.id_usuario = ? AND u.usuario_activo = 1 AND r.rol_activo = 1 AND r.nombre_rol = N'Administrador'
            """, Integer.class, n.intValue());
        return ok != null && ok > 0 ? n.intValue() : null;
    }
    // GUÍA: Auxiliar de prohibido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> prohibido() {
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("mensaje", "Se requiere sesión de Administrador del sistema."));
    }
    // GUÍA: Auxiliar de invalido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String m.
    private ResponseEntity<?> invalido(String m) {
        return ResponseEntity.badRequest().body(Map.of("mensaje", m));
    }

    /** Auditoría obligatoria: dentro de @Transactional, cualquier fallo revierte el cambio. */
    // GUÍA: Auxiliar de auditar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: auditoria. Llama a: update.
    // Entradas: int idUsuario, String accion, String tabla, Object idRegistro, String detalle, HttpServletRequest req.
    private void auditar(int idUsuario, String accion, String tabla, Object idRegistro, String detalle, HttpServletRequest req) {
        jdbc.update("""
            INSERT INTO dbo.auditoria (id_usuario, accion_auditoria, tabla_afectada,
                  id_registro_afectado, detalle, ip_origen, fecha)
            VALUES (?, ?, ?, ?, ?, ?, SYSDATETIME())
            """, idUsuario, accion, tabla,
            idRegistro == null ? null : String.valueOf(idRegistro), detalle,
            req == null ? null : req.getRemoteAddr());
    }
    // GUÍA: Auxiliar de causa: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Throwable e.
    private static String causa(Throwable e) {
        Throwable c = e;
        while (c.getCause() != null && c.getCause() != c) c = c.getCause();
        return String.valueOf(c.getMessage());
    }
    // GUÍA: Auxiliar de admins activos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    private int adminsActivos() {
        Integer n = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol = u.id_rol
            WHERE u.usuario_activo = 1 AND r.rol_activo = 1 AND r.nombre_rol = N'Administrador'
            """, Integer.class);
        return n == null ? 0 : n;
    }
    // GUÍA: Auxiliar de nombre rol: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: rol. Llama a: queryForList.
    // Entradas: Object idRol.
    private String nombreRol(Object idRol) {
        if (idRol == null) return null;
        List<String> r = jdbc.queryForList("SELECT nombre_rol FROM dbo.rol WHERE id_rol = ?", String.class, idRol);
        return r.isEmpty() ? null : r.get(0);
    }
    // GUÍA: Auxiliar de entero: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object v.
    private static Integer entero(Object v) {
        if (v == null || String.valueOf(v).isBlank()) return null;
        try { return Integer.valueOf(String.valueOf(v).trim()); } catch (NumberFormatException e) { return null; }
    }

    /** Texto opcional recortado; null si viene vacío. Rechaza < > para evitar HTML en nombres. */
    // GUÍA: Auxiliar de texto: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object v, int max.
    private static String texto(Object v, int max) {
        if (v == null) return null;
        String s = String.valueOf(v).trim();
        if (s.isEmpty()) return null;
        if (s.length() > max || s.contains("<") || s.contains(">")) throw new IllegalArgumentException("Dato demasiado largo o con caracteres no permitidos.");
        return s;
    }

    /** Personal activo SIN cuenta: Administración puede darle acceso como Docente. */
    // GUÍA: Auxiliar de empleados sin cuenta: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: empleado. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> empleadosSinCuenta(HttpSession s) {
        if (adminId(s) == null) return prohibido();
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT id_empleado AS id, numero_empleado AS numero, titulo, nombres, primerApellido, segundoApellido,
                   correoInstitucionalEmpleado AS correo
            FROM dbo.empleado WHERE id_usuario IS NULL AND EstadoEmpleado=N'Activo'
            ORDER BY primerApellido, nombres
            """));
    }
    // GUÍA: Auxiliar de booleano: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object v.
    private static Boolean booleano(Object v) {
        if (v == null) return null;
        if (v instanceof Boolean b) return b;
        String s = String.valueOf(v).trim();
        return "true".equalsIgnoreCase(s) || "1".equals(s);
    }

    /* ===================================================================
       1) CUENTAS Y ACCESOS
       =================================================================== */
    // GUÍA: Auxiliar de usuarios: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol, empleado, estudiante, sgcc_usuario_recuperacion. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> usuarios(HttpSession s) {
        if (adminId(s) == null) return prohibido();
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
    // GUÍA: Auxiliar de roles: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> roles(HttpSession s) {
        if (adminId(s) == null) return prohibido();
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT r.id_rol AS id, r.nombre_rol AS nombre, r.descripcion, r.rol_activo AS activo,
                   (SELECT COUNT(*) FROM dbo.usuario u WHERE u.id_rol = r.id_rol AND u.usuario_activo = 1) AS cuentasActivas
            FROM dbo.rol r ORDER BY r.id_rol
            """));
    }

    // GUÍA: Operación de crear usuario. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: rol, usuario, empleado.
    // Entradas: Map<String, Object> body, HttpSession s, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> crearUsuario(@RequestBody Map<String, Object> body, HttpSession s, HttpServletRequest req) {
        Integer yo = adminId(s);
        if (yo == null) return prohibido();
        if (body == null) return invalido("No se recibieron datos.");
        String login = String.valueOf(body.getOrDefault("usuario", "")).trim();
        Integer idRol = entero(body.get("idRol"));
        String clave = body.get("contrasena") == null ? "" : String.valueOf(body.get("contrasena"));
        String correo = String.valueOf(body.getOrDefault("correo", ""));
        String metodo = String.valueOf(body.getOrDefault("metodo", "CODIGO"));
        Boolean cambio = booleano(body.getOrDefault("requiereCambio", true));

        if (!login.matches(LOGIN_VALIDO))
            return invalido("El usuario debe tener de 3 a 80 caracteres: letras, números, punto, guion, guion bajo o @.");
        if (idRol == null) return invalido("Elige un rol.");
        Integer rolActivo = jdbc.queryForObject("SELECT COUNT(*) FROM dbo.rol WHERE id_rol = ? AND rol_activo = 1", Integer.class, idRol);
        if (rolActivo == null || rolActivo == 0) return invalido("El rol elegido no existe o está deshabilitado.");
        if ("Estudiante".equals(nombreRol(idRol)))
            return invalido("Las cuentas de estudiantes requieren matrícula validada y vinculación con su expediente. Usa el flujo de estudiantes.");
        if (!claveSegura(clave)) return invalido("La contraseña inicial debe tener 10 caracteres como mínimo y máximo 72 bytes UTF-8, con letras y números.");
        Integer existe = jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE usuario_login = ?", Integer.class, login);
        if (existe != null && existe > 0)
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("mensaje", "Ya existe una cuenta con ese usuario."));

        // Docente: la cuenta siempre queda ligada a un registro de personal (dbo.empleado);
        // sin él, Jefatura no puede asignarle grupos y el docente no vería nada en su portal.
        boolean docente = "Docente".equals(nombreRol(idRol));
        Integer idEmpleado = docente ? entero(body.get("idEmpleado")) : null;
        String nombres = texto(body.get("nombres"), 100), primerAp = texto(body.get("primerApellido"), 60);
        String telefono;
        try {
            if (docente && idEmpleado == null) {
                ValidacionesEntrada.persona("nombres", nombres, 100);
                ValidacionesEntrada.persona("primerApellido", primerAp, 60);
                ValidacionesEntrada.persona("segundoApellido", texto(body.get("segundoApellido"), 60), 60);
            }
            telefono = ValidacionesEntrada.telefono("telefono", texto(body.get("telefono"), 20));
            if (docente && idEmpleado == null) ValidacionesEntrada.titulo(texto(body.get("titulo"), 15));
        } catch (IllegalArgumentException e) { return invalido(e.getMessage()); }
        if (docente) {
            if (idEmpleado != null) {
                Integer libre = jdbc.queryForObject(
                    "SELECT COUNT(*) FROM dbo.empleado WHERE id_empleado=? AND id_usuario IS NULL AND EstadoEmpleado=N'Activo'",
                    Integer.class, idEmpleado);
                if (libre == null || libre != 1) return invalido("El empleado elegido no está activo o ya tiene una cuenta.");
            } else if (nombres == null || primerAp == null) {
                return invalido("Para una cuenta Docente indica nombre(s) y primer apellido, o elige un empleado existente sin cuenta.");
            }
        }

        Integer id = jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.usuario (id_rol, usuario_login, contrasena_hash, requiere_cambio_contrasena, usuario_activo)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES (?, ?, ?, ?, 1);
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """, Integer.class, idRol, login, encoder.encode(clave), Boolean.TRUE.equals(cambio));
        String detallePersonal = "";
        if (docente && idEmpleado != null) {
            jdbc.update("UPDATE dbo.empleado SET id_usuario=?, correoInstitucionalEmpleado=COALESCE(correoInstitucionalEmpleado,?) WHERE id_empleado=? AND id_usuario IS NULL",
                id, correo.trim(), idEmpleado);
            detallePersonal = " · vinculada al empleado " + idEmpleado;
        } else if (docente) {
            idEmpleado = jdbc.queryForObject("""
                SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                INSERT INTO dbo.empleado(id_usuario,numero_empleado,titulo,nombres,primerApellido,
                    segundoApellido,correoInstitucionalEmpleado,telefonoEmpleado,EstadoEmpleado)
                OUTPUT INSERTED.id_empleado INTO @nuevos VALUES(?,?,?,?,?,?,?,?,N'Activo');
                SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                """, Integer.class, id, texto(body.get("numeroEmpleado"), 20), texto(body.get("titulo"), 15),
                nombres, primerAp, texto(body.get("segundoApellido"), 60), correo.trim(), telefono);
            detallePersonal = " · empleado " + idEmpleado + " (" + nombres + " " + primerAp + ")";
        }
        // UI12: el administrador elige explícitamente si difiere el envío. El flujo normal
        // conserva la transacción y revierte el alta si falla SMTP; no hay fallback silencioso.
        boolean diferirCorreo = !Boolean.FALSE.equals(body.get("diferirCorreo")); // UI13: por defecto verifica el titular.
        if(diferirCorreo) recuperacion.configurarPendienteAlta(id,correo,metodo);
        else recuperacion.configurar(id,correo,metodo);
        auditar(yo, "ADMIN_CREAR_CUENTA", "usuario", id, "Cuenta " + login + " · rol " + nombreRol(idRol) + detallePersonal
            + (diferirCorreo ? " · correo pendiente sin envío" : " · verificación solicitada"), req);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("mensaje", diferirCorreo
            ? "Cuenta creada. Correo pendiente de verificación; recuperación deshabilitada hasta verificarlo."
            : "Cuenta creada. Se solicitó el envío del código de verificación.", "id", id, "correoDiferido", diferirCorreo));
    }

    // GUÍA: Operación de modificar usuario. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: rol, usuario, empleado.
    // Entradas: int id, Map<String, Object> body, HttpSession s, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> modificarUsuario(@PathVariable int id, @RequestBody Map<String, Object> body,
                                              HttpSession s, HttpServletRequest req) {
        Integer yo = adminId(s);
        if (yo == null) return prohibido();
        if (body == null) return invalido("No se recibieron datos.");
        // V20.30.7 J09/J10: serializar cambios de responsables antes de bloquear cuentas.
        jdbc.queryForList("SELECT id_rol FROM dbo.rol WITH(UPDLOCK,HOLDLOCK) WHERE nombre_rol IN(N'Administrador',N'Jefe de Departamento') ORDER BY id_rol");
        List<Map<String, Object>> filas = jdbc.queryForList("""
            SELECT u.usuario_login, u.id_rol, u.usuario_activo, r.nombre_rol
            FROM dbo.usuario u WITH(UPDLOCK,HOLDLOCK) JOIN dbo.rol r ON r.id_rol = u.id_rol WHERE u.id_usuario = ?
            """, id);
        if (filas.isEmpty()) return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensaje", "No existe la cuenta."));
        Map<String, Object> actual = filas.get(0);
        boolean eraAdminActivo = ROL_ADMIN.equals(actual.get("nombre_rol")) && Boolean.TRUE.equals(booleano(actual.get("usuario_activo")));

        Integer nuevoRol = body.containsKey("idRol") ? entero(body.get("idRol")) : null;
        Boolean nuevoActivo = body.containsKey("activo") ? booleano(body.get("activo")) : null;
        if (nuevoRol == null && nuevoActivo == null) return invalido("No hay cambios que guardar.");

        String nombreNuevoRol = nuevoRol == null ? (String) actual.get("nombre_rol") : nombreRol(nuevoRol);
        if (nuevoRol != null && nombreNuevoRol == null) return invalido("El rol elegido no existe.");
        if (nuevoRol != null && !actual.get("id_rol").equals(nuevoRol)
                && ("Estudiante".equals(actual.get("nombre_rol")) || "Estudiante".equals(nombreNuevoRol)))
            return invalido("El rol Estudiante no puede convertirse desde/hacia cuentas de personal sin vincular el expediente.");
        if (nuevoRol != null && jdbc.queryForObject(
                "SELECT COUNT(*) FROM dbo.rol WHERE id_rol = ? AND rol_activo = 1", Integer.class, nuevoRol) != 1)
            return invalido("El rol solicitado está inactivo.");
        boolean quedaAdminActivo = ROL_ADMIN.equals(nombreNuevoRol)
            && (nuevoActivo == null ? eraAdminActivo || Boolean.TRUE.equals(booleano(actual.get("usuario_activo"))) : nuevoActivo);

        if (id == yo && Boolean.FALSE.equals(nuevoActivo)) return invalido("No puedes desactivar tu propia cuenta.");
        if (id == yo && !ROL_ADMIN.equals(nombreNuevoRol)) return invalido("No puedes quitarte a ti mismo el rol de Administrador.");
        if (eraAdminActivo && !quedaAdminActivo && adminsActivos() <= 1)
            return invalido("Debe quedar al menos un Administrador activo en el sistema.");

        // J09: no retirar la última Jefatura activa.
        if ("Jefe de Departamento".equals(actual.get("nombre_rol")) && Boolean.TRUE.equals(booleano(actual.get("usuario_activo")))
            && (!"Jefe de Departamento".equals(nombreNuevoRol) || Boolean.FALSE.equals(nuevoActivo))) {
            Integer quedan=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE r.nombre_rol=N'Jefe de Departamento' AND r.rol_activo=1 AND u.usuario_activo=1 AND u.id_usuario<>?",Integer.class,id);
            if(quedan==null||quedan<1)return invalido("Debe quedar al menos una Jefatura activa.");
        }
        String motivo = body.get("motivo") == null ? "" : String.valueOf(body.get("motivo")).trim();
        if (Boolean.FALSE.equals(nuevoActivo) && motivo.isBlank()) return invalido("Indica el motivo de la desactivación.");
        if (motivo.length() > 200) motivo = motivo.substring(0, 200);

        List<String> cambios = new ArrayList<>();
        if (nuevoRol != null) {
            jdbc.update("UPDATE dbo.usuario SET id_rol = ? WHERE id_usuario = ?", nuevoRol, id);
            cambios.add("rol " + actual.get("nombre_rol") + " → " + nombreNuevoRol);
        }
        if (nuevoActivo != null) {
            jdbc.update("UPDATE dbo.usuario SET usuario_activo = ? WHERE id_usuario = ?", nuevoActivo, id);
            cambios.add(nuevoActivo ? "activada" : "desactivada");
            // El registro de personal acompaña a la cuenta (no se borra, solo cambia de estado)
            if (Boolean.TRUE.equals(booleano(body.get("actualizarEmpleado")))) {
                int n = jdbc.update("UPDATE dbo.empleado SET EstadoEmpleado = ? WHERE id_usuario = ?", nuevoActivo ? "Activo" : "Inactivo", id);
                if (n > 0) cambios.add("personal " + (nuevoActivo ? "Activo" : "Inactivo"));
            }
        }
        if (!motivo.isBlank()) cambios.add("motivo: " + motivo);
        auditar(yo, "ADMIN_MODIFICAR_CUENTA", "usuario", id, actual.get("usuario_login") + ": " + String.join(", ", cambios), req);
        return ResponseEntity.ok(Map.of("mensaje", "Cuenta actualizada."));
    }

    /**
     * RELEVO DE CARGO: crea la cuenta personal de quien llega, con el mismo rol,
     * y desactiva la de quien se va. Todo o nada. El historial de la cuenta
     * anterior se conserva (no se borra) y queda en la bitácora.
     */

    // GUÍA: Auxiliar de relevo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: rol, usuario, empleado.
    // Entradas: int id, Map<String, Object> body, HttpSession s, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> relevo(@PathVariable int id, @RequestBody Map<String, Object> body,
                                    HttpSession s, HttpServletRequest req) {
        Integer yo = adminId(s);
        if (yo == null) return prohibido();
        if (body == null) return invalido("No se recibieron datos.");
        // V20.30.7 J09/J10: serializar cambios de responsables antes de bloquear cuentas.
        jdbc.queryForList("SELECT id_rol FROM dbo.rol WITH(UPDLOCK,HOLDLOCK) WHERE nombre_rol IN(N'Administrador',N'Jefe de Departamento') ORDER BY id_rol");
        List<Map<String, Object>> filas = jdbc.queryForList("""
            SELECT u.usuario_login, u.id_rol, u.usuario_activo, r.nombre_rol
            FROM dbo.usuario u WITH(UPDLOCK,HOLDLOCK) JOIN dbo.rol r ON r.id_rol = u.id_rol WHERE u.id_usuario = ?
            """, id);
        if (filas.isEmpty()) return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensaje", "No existe la cuenta."));
        Map<String, Object> anterior = filas.get(0);
        if(!Boolean.TRUE.equals(booleano(anterior.get("usuario_activo"))))return invalido("La cuenta anterior ya está inactiva.");
        if ("Estudiante".equals(anterior.get("nombre_rol"))) return invalido("El relevo aplica a personal, no a cuentas de estudiantes.");
        if (id == yo) return invalido("Para relevarte a ti mismo, pide a otro Administrador que haga el relevo.");

        String login = String.valueOf(body.getOrDefault("usuario", "")).trim();
        String clave = body.get("contrasena") == null ? "" : String.valueOf(body.get("contrasena"));
        String correo = String.valueOf(body.getOrDefault("correo", ""));
        String metodo = String.valueOf(body.getOrDefault("metodo", ""));
        String motivo = body.get("motivo") == null ? "" : String.valueOf(body.get("motivo")).trim();
        if (!login.matches(LOGIN_VALIDO))
            return invalido("El usuario nuevo debe tener de 3 a 80 caracteres: letras, números, punto, guion, guion bajo o @.");
        if (!claveSegura(clave)) return invalido("La contraseña inicial debe tener 10 caracteres como mínimo y máximo 72 bytes UTF-8, con letras y números.");
        if (motivo.isBlank()) return invalido("Indica el motivo del relevo.");
        if (motivo.length() > 200) motivo = motivo.substring(0, 200);
        Integer existe = jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE usuario_login = ?", Integer.class, login);
        if (existe != null && existe > 0)
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("mensaje", "Ya existe una cuenta con ese usuario."));

        Integer nuevo = jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.usuario (id_rol, usuario_login, contrasena_hash, requiere_cambio_contrasena, usuario_activo)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES (?, ?, ?, 1, 1);
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """, Integer.class, anterior.get("id_rol"), login, encoder.encode(clave));
        recuperacion.configurar(nuevo,correo,metodo); // Un relevo también requiere correo verificado.
        if(jdbc.update("UPDATE dbo.usuario SET usuario_activo = 0 WHERE id_usuario = ? AND usuario_activo=1", id)!=1)throw new IllegalStateException("El cargo ya fue relevado; operación revertida.");
        int personal = Boolean.FALSE.equals(booleano(body.getOrDefault("actualizarEmpleado", true))) ? 0
            : jdbc.update("UPDATE dbo.empleado SET EstadoEmpleado = N'Inactivo' WHERE id_usuario = ?", id);

        auditar(yo, "ADMIN_RELEVO", "usuario", id, "Sale " + anterior.get("usuario_login") + " → entra " + login
            + " (" + anterior.get("nombre_rol") + "). Motivo: " + motivo + (personal > 0 ? ". Personal marcado Inactivo" : ""), req);
        auditar(yo, "ADMIN_CREAR_CUENTA", "usuario", nuevo, "Cuenta " + login + " · rol " + anterior.get("nombre_rol") + " (relevo de " + anterior.get("usuario_login") + ")", req);
        return ResponseEntity.ok(Map.of("mensaje", "Relevo registrado: " + anterior.get("usuario_login") + " quedó desactivada y se creó " + login + ".", "id", nuevo));
    }

    // GUÍA: Auxiliar de restablecer: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: usuario, sgcc_usuario_recuperacion.
    // Entradas: int id, Map<String, Object> body, HttpSession s, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> restablecer(@PathVariable int id, @RequestBody Map<String, Object> body,
                                         HttpSession s, HttpServletRequest req) {
        Integer yo = adminId(s);
        if (yo == null) return prohibido();
        List<String> login = jdbc.queryForList("SELECT usuario_login FROM dbo.usuario WHERE id_usuario = ?", String.class, id);
        if (login.isEmpty()) return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("mensaje", "No existe la cuenta."));
        // Nunca usar el usuario/matrícula como contraseña; es predecible.
        if (body != null && Boolean.TRUE.equals(booleano(body.get("generica"))))
            return invalido("La contraseña igual al usuario o matrícula no es segura. Genera una clave temporal distinta.");
        String clave = body == null || body.get("nueva") == null ? "" : String.valueOf(body.get("nueva"));
        if (!claveSegura(clave) || clave.equals(login.get(0)))
            return invalido("La contraseña temporal debe tener 10 caracteres como mínimo y máximo 72 bytes UTF-8, letras y números, y ser distinta del usuario.");
        jdbc.update("UPDATE dbo.usuario SET contrasena_hash = ?, requiere_cambio_contrasena = 1 WHERE id_usuario = ?",
            encoder.encode(clave), id);
        jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?",id);
        auditar(yo, "ADMIN_RESTABLECER_CLAVE", "usuario", id, "Contraseña temporal segura asignada a " + login.get(0), req);
        return ResponseEntity.ok(Map.of("mensaje", "Contraseña temporal actualizada. Se pedirá cambiarla al iniciar sesión."));
    }

    /** El correo nuevo no habilita recuperación hasta que su titular lo verifique. */
    // GUÍA: Operación de actualizar recuperacion. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: usuario.
    // Entradas: int id, Map<String, Object> body, HttpSession s, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> actualizarRecuperacion(int id, Map<String,Object> body,HttpSession s,HttpServletRequest req) {
        Integer yo=adminId(s);if(yo==null)return prohibido();
        if(body==null)return invalido("Se requiere correo y método.");
        Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WHERE id_usuario=?",Integer.class,id);
        if(existe==null||existe==0)return ResponseEntity.status(404).body(Map.of("mensaje","Usuario inexistente."));
        String correo=String.valueOf(body.getOrDefault("correo",""));
        String metodo=String.valueOf(body.getOrDefault("metodo",""));
        recuperacion.configurar(id,correo,metodo);
        auditar(yo,"ADMIN_CONFIGURAR_RECUPERACION","sgcc_usuario_recuperacion",id,
            "Configuración de correo de recuperación (se requiere verificación del titular)",req);
        return ResponseEntity.ok(Map.of("mensaje","Correo configurado. La recuperación se activará cuando el titular confirme el código desde Mi cuenta."));
    }

    /* ===================================================================
       2) BITÁCORA (solo lectura)
       =================================================================== */
    // GUÍA: Auxiliar de bitacora: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: auditoria, usuario, rol. Llama a: append, queryForList, toString.
    // Entradas: String usuario, String accion, String tabla, String desde, String hasta, HttpSession s.
    public ResponseEntity<?> bitacora(@RequestParam(required = false) String usuario,
                                      @RequestParam(required = false) String accion,
                                      @RequestParam(required = false) String tabla,
                                      @RequestParam(required = false) String desde,
                                      @RequestParam(required = false) String hasta,
                                      HttpSession s) {
        if (adminId(s) == null) return prohibido();
        StringBuilder sql = new StringBuilder("""
            SELECT a.id_auditoria AS id, a.fecha, COALESCE(a.actor_login, CONCAT(N'Actor no capturado #',a.id_usuario)) AS usuario, a.actor_rol AS rol,
                   a.accion_auditoria AS accion, a.tabla_afectada AS tabla, a.id_registro_afectado AS registro,
                   a.detalle, a.ip_origen AS ip
            FROM dbo.auditoria a
            LEFT JOIN dbo.usuario u ON u.id_usuario = a.id_usuario
            LEFT JOIN dbo.rol r ON r.id_rol = u.id_rol
            WHERE 1 = 1
            """);
        List<Object> args = new ArrayList<>();
        if (usuario != null && !usuario.isBlank()) { sql.append(" AND (a.actor_login LIKE ? OR (a.actor_login IS NULL AND (CONCAT(N'Actor no capturado #',a.id_usuario) LIKE ? OR CONVERT(nvarchar(20),a.id_usuario)=?)))"); args.add("%" + usuario.trim() + "%"); args.add("%" + usuario.trim() + "%"); args.add(usuario.trim()); }
        if (accion != null && !accion.isBlank()) { sql.append(" AND a.accion_auditoria LIKE ?"); args.add("%" + accion.trim() + "%"); }
        if (tabla != null && !tabla.isBlank()) { sql.append(" AND a.tabla_afectada = ?"); args.add(tabla.trim()); }
        try {
            if (desde != null && !desde.isBlank()) { sql.append(" AND a.fecha >= ?"); args.add(java.sql.Date.valueOf(LocalDate.parse(desde))); }
            if (hasta != null && !hasta.isBlank()) { sql.append(" AND a.fecha < ?"); args.add(java.sql.Date.valueOf(LocalDate.parse(hasta).plusDays(1))); }
        } catch (RuntimeException e) {
            return invalido("Las fechas deben tener el formato AAAA-MM-DD.");
        }
        sql.append(" ORDER BY a.fecha DESC, a.id_auditoria DESC");
        return ResponseEntity.ok(jdbc.queryForList(sql.toString(), args.toArray()));
    }
    // GUÍA: Auxiliar de filtros bitacora: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: auditoria. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> filtrosBitacora(HttpSession s) {
        if (adminId(s) == null) return prohibido();
        Map<String, Object> r = new LinkedHashMap<>();
        r.put("tablas", jdbc.queryForList("SELECT DISTINCT tabla_afectada FROM dbo.auditoria WHERE tabla_afectada IS NOT NULL ORDER BY tabla_afectada", String.class));
        r.put("acciones", jdbc.queryForList("SELECT DISTINCT accion_auditoria FROM dbo.auditoria ORDER BY accion_auditoria", String.class));
        return ResponseEntity.ok(r);
    }

    /* ===================================================================
       3) ESTADO DEL SISTEMA
       =================================================================== */
    // GUÍA: Comprobación de estado. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: rol, usuario, backupset. Llama a: queryForMap, queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> estado(HttpSession s) {
        if (adminId(s) == null) return prohibido();
        Map<String, Object> r = new LinkedHashMap<>();

        Map<String, Object> app = new LinkedHashMap<>();
        app.put("springBoot", String.valueOf(SpringApplication.class.getPackage().getImplementationVersion()));
        app.put("java", System.getProperty("java.version"));
        long seg = ManagementFactory.getRuntimeMXBean().getUptime() / 1000;
        app.put("tiempoActivo", String.format("%d h %02d min", seg / 3600, (seg % 3600) / 60));
        app.put("horaServidor", LocalDateTime.now().withNano(0).toString().replace('T', ' '));
        r.put("aplicacion", app);

        try {
            Map<String, Object> bd = jdbc.queryForMap("""
                SELECT DB_NAME() AS base, @@SERVERNAME AS servidor,
                       CAST(SERVERPROPERTY('ProductVersion') AS nvarchar(40)) AS version,
                       CAST(SERVERPROPERTY('Edition') AS nvarchar(120)) AS edicion,
                       CAST((SELECT SUM(CAST(size AS bigint)) * 8 / 1024.0 FROM sys.database_files) AS decimal(12,2)) AS tamanoMB,
                       (SELECT COUNT(*) FROM sys.tables) AS tablas
                """);
            bd.put("conectada", true);
            r.put("baseDatos", bd);
        } catch (RuntimeException e) {
            r.put("baseDatos", Map.of("conectada", false, "error", String.valueOf(e.getMessage())));
            return ResponseEntity.ok(r);
        }

        r.put("cuentas", jdbc.queryForList("""
            SELECT r.nombre_rol AS rol,
                   SUM(CASE WHEN u.usuario_activo = 1 THEN 1 ELSE 0 END) AS activas,
                   SUM(CASE WHEN u.usuario_activo = 0 THEN 1 ELSE 0 END) AS inactivas
            FROM dbo.rol r LEFT JOIN dbo.usuario u ON u.id_rol = r.id_rol
            GROUP BY r.id_rol, r.nombre_rol ORDER BY r.id_rol
            """));

        Set<String> existentes = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);
        existentes.addAll(jdbc.queryForList("SELECT name FROM sys.tables WHERE schema_id = SCHEMA_ID('dbo')", String.class));
        List<String> faltantes = TABLAS_ESPERADAS.stream().filter(t -> !existentes.contains(t)).toList();
        List<String> columnasFaltantes = new ArrayList<>();
        // Las columnas opcionales de otras versiones no se declaran obligatorias para V13.
        Map<String, Object> diag = new LinkedHashMap<>();
        diag.put("tablasEsperadas", TABLAS_ESPERADAS.size());
        diag.put("tablasFaltantes", faltantes);
        diag.put("columnasFaltantes", columnasFaltantes);
        diag.put("correcto", faltantes.isEmpty() && columnasFaltantes.isEmpty());
        r.put("diagnostico", diag);

        try {
            r.put("ultimoRespaldo", jdbc.queryForList("""
                SELECT TOP 1 backup_finish_date FROM msdb.dbo.backupset
                WHERE database_name = DB_NAME() AND type = 'D' ORDER BY backup_finish_date DESC
                """).stream().findFirst().map(m -> m.get("backup_finish_date")).orElse(null));
        } catch (RuntimeException e) {
            r.put("ultimoRespaldo", "Sin permiso para consultar msdb");
        }
        return ResponseEntity.ok(r);
    }

    /* ===================================================================
       4) RESPALDOS
       =================================================================== */
    // GUÍA: Auxiliar de respaldos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: backupset, backupmediafamily. Llama a: queryForObject, queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> respaldos(HttpSession s) {
        if (adminId(s) == null) return prohibido();
        Map<String, Object> r = new LinkedHashMap<>();
        r.put("habilitado", respaldosHabilitados);
        r.put("carpeta", jdbc.queryForObject("SELECT CAST(SERVERPROPERTY('InstanceDefaultBackupPath') AS nvarchar(400))", String.class));
        try {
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
            r.put("historialDisponible", true);
        } catch (RuntimeException e) {
            r.put("historial", List.of());
            r.put("historialDisponible", false);
        }
        return ResponseEntity.ok(r);
    }

    /** Respaldo completo de solo copia (no altera la cadena de respaldos del servidor). */
    // GUÍA: Auxiliar de respaldar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForObject, execute. Busca elementos: ^[A-Za-z0-9_]+$.
    // Entradas: HttpSession s, HttpServletRequest req.
    public synchronized ResponseEntity<?> respaldar(HttpSession s, HttpServletRequest req) {
        Integer yo = adminId(s);
        if (yo == null) return prohibido();
        if (!respaldosHabilitados) return ResponseEntity.status(HttpStatus.FORBIDDEN)
            .body(Map.of("mensaje", "El respaldo web está deshabilitado. Configura SGCC_ADMIN_BACKUPS_ENABLED=true solo con permiso de operación."));
        String base = jdbc.queryForObject("SELECT DB_NAME()", String.class);
        String carpeta = jdbc.queryForObject("SELECT CAST(SERVERPROPERTY('InstanceDefaultBackupPath') AS nvarchar(400))", String.class);
        if (base == null || !base.matches("^[A-Za-z0-9_]+$")) return invalido("Nombre de base de datos no válido para respaldo.");
        if (carpeta == null || carpeta.isBlank()) return invalido("SQL Server no reporta una carpeta de respaldos.");
        String sep = carpeta.endsWith("\\") || carpeta.endsWith("/") ? "" : "\\";
        String archivo = carpeta + sep + base + "_" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss")) + "_" + java.util.UUID.randomUUID() + ".bak";
        String sql = "BACKUP DATABASE [" + base + "] TO DISK = N'" + archivo.replace("'", "''")
            + "' WITH COPY_ONLY, NOINIT, CHECKSUM, NAME = N'" + base + " - respaldo desde SGCC'";
        try {
            jdbc.execute(sql);
        } catch (RuntimeException e) {
            auditar(yo, "ADMIN_RESPALDO_FALLIDO", null, null, causa(e), req);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("mensaje",
                "No fue posible generar el respaldo. Verifica permisos db_backupoperator, espacio en disco y la carpeta de SQL Server. Consulta el registro del servidor."));
        }
        auditar(yo, "ADMIN_RESPALDO", null, null, "Respaldo generado: " + archivo, req);
        return ResponseEntity.ok(Map.of("mensaje", "Respaldo generado en el servidor.", "archivo", archivo));
    }

    /* ===================================================================
       5) MI CUENTA
       =================================================================== */
    // GUÍA: Auxiliar de cuenta: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForMap.
    // Entradas: HttpSession s.
    public ResponseEntity<?> cuenta(HttpSession s) {
        Integer yo = adminId(s);
        if (yo == null) return prohibido();
        return ResponseEntity.ok(jdbc.queryForMap("""
            SELECT u.usuario_login AS usuario, r.nombre_rol AS rol, u.fecha_creacion AS creado,
                   u.ultimo_acceso AS ultimoAcceso, u.requiere_cambio_contrasena AS requiereCambio
            FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol = u.id_rol WHERE u.id_usuario = ?
            """, yo));
    }

    // GUÍA: Auxiliar de cambiar mi clave: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: usuario, sgcc_usuario_recuperacion.
    // Entradas: Map<String, Object> body, HttpSession s, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> cambiarMiClave(@RequestBody Map<String, Object> body, HttpSession s, HttpServletRequest req) {
        Integer yo = adminId(s);
        if (yo == null) return prohibido();
        String actual = body == null || body.get("actual") == null ? "" : String.valueOf(body.get("actual"));
        String nueva = body == null || body.get("nueva") == null ? "" : String.valueOf(body.get("nueva"));
        String hash = jdbc.queryForObject("SELECT contrasena_hash FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario = ?", String.class, yo);
        if (hash == null || !encoder.matches(actual, hash)) return invalido("La contraseña actual no es correcta.");
        if (!claveSegura(nueva)) return invalido("La nueva contraseña debe tener 10 caracteres como mínimo y máximo 72 bytes UTF-8, letras y números.");
        if (nueva.equals(actual)) return invalido("La nueva contraseña debe ser distinta de la actual.");
        if (!nueva.matches(".*[A-Za-z].*") || !nueva.matches(".*\\d.*"))
            return invalido("La nueva contraseña debe combinar letras y números.");
        String nuevoHash = encoder.encode(nueva);
        jdbc.update("UPDATE dbo.usuario SET contrasena_hash = ?, requiere_cambio_contrasena = 0 WHERE id_usuario = ?",
            nuevoHash, yo);
        jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?",yo);
        Integer versionActual=jdbc.queryForObject("SELECT COALESCE((SELECT version_credencial FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?),0)",Integer.class,yo);
        org.springframework.transaction.support.TransactionSynchronizationManager.registerSynchronization(new org.springframework.transaction.support.TransactionSynchronization(){public void afterCommit(){try{sgcc.comun.seguridad.CredencialesSesion.registrar(s,nuevoHash);s.setAttribute("credVersion",versionActual==null?0:versionActual);}catch(IllegalStateException ignored){}}}); // conserva esta sesión y expulsa las demás
        auditar(yo, "ADMIN_CAMBIO_CLAVE_PROPIA", "usuario", yo, "El administrador cambió su contraseña", req);
        return ResponseEntity.ok(Map.of("mensaje", "Tu contraseña se actualizó."));
    }

    /* ===================================================================
       6) ROLES Y PERMISOS (consulta)
       =================================================================== */
    // GUÍA: Auxiliar de permisos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession s.
    public ResponseEntity<?> permisos(HttpSession s) {
        if (adminId(s) == null) return prohibido();
        // Columnas: Administrador, Jefe de Departamento, Secretaria, Docente, Estudiante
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
        List<Map<String, Object>> filas = new ArrayList<>();
        for (String[] f : matriz) {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("funcion", f[0]); m.put("administrador", f[1]); m.put("jefe", f[2]);
            m.put("secretaria", f[3]); m.put("docente", f[4]); m.put("estudiante", f[5]);
            filas.add(m);
        }
        return ResponseEntity.ok(Map.of(
            "nota", "Los roles son fijos. El Administrador es soporte técnico: no consulta ni modifica información académica.",
            "matriz", filas));
    }
}
