/*
 * GUÍA SGCC UI13.39 | Servicio de Usuarios y cuentas: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/usuarios/UsuarioService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: UsuarioService, obtenerUsuarios, crearUsuario.
 * Segmentos API: /api/jefe/docentes, /api/admin/usuarios.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/usuarios/UsuarioService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: UsuarioService, obtenerUsuarios, crearUsuario
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/usuarios/UsuarioService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.usuarios;

import org.springframework.stereotype.Service;
import org.springframework.http.ResponseEntity;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import sgcc.comun.persistencia.SqlRepository;
import sgcc.comun.dtos.NuevoUsuario;

@Service
public class UsuarioService {
    private final SqlRepository jdbc;
    public UsuarioService(SqlRepository jdbc) { this.jdbc = jdbc; }
    // GUÍA: Consulta o preparación de obtener usuarios. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: usuario, rol, empleado.
    // Entradas: HttpSession session.
    public ResponseEntity<?> obtenerUsuarios(HttpSession session) {
        // Endpoint de compatibilidad: el padrón de cuentas completo es técnico,
        // no un recurso de Jefatura. Personal docente usa /api/jefe/docentes/*.
        if (!"administrador".equals(session.getAttribute("role")))
            return ResponseEntity.status(403).body(Map.of("mensaje", "Consulta reservada a Administración."));
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT u.id_usuario AS idSql, u.usuario_login AS usuario,
                   u.id_rol AS idRol, r.nombre_rol AS rol,
                   u.usuario_activo AS usuarioActivo,
                   u.requiere_cambio_contrasena AS requiereCambioContrasena,
                   e.id_empleado AS idEmpleado, e.numero_empleado AS numeroEmpleado,
                   e.titulo AS titulo, e.nombres AS nombres,
                   e.primerApellido AS primerApellido, e.segundoApellido AS segundoApellido,
                   e.correoInstitucionalEmpleado AS correo, e.telefonoEmpleado AS telefono,
                   e.EstadoEmpleado AS estadoEmpleado, u.fecha_creacion AS fechaCreacion
            FROM dbo.usuario u
            INNER JOIN dbo.rol r ON r.id_rol = u.id_rol
            LEFT JOIN dbo.empleado e ON e.id_usuario = u.id_usuario
            ORDER BY u.id_usuario DESC
            """));
    }

    /**
     * V20.3.3: ruta de alta V13 retirada por seguridad.
     * La creación de cuentas se hace exclusivamente por /api/admin/usuarios:
     * requiere correo de recuperación, método y verificación del titular.
     * Este endpoint antiguo se mantiene únicamente para devolver un error
     * explícito a clientes antiguos; no crea empleado ni credenciales.
     */
    // GUÍA: Operación de crear usuario. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente.
    // Entradas: NuevoUsuario d, HttpSession session.
    @Deprecated
    public ResponseEntity<Map<String,Object>> crearUsuario(NuevoUsuario d, HttpSession session) {
        if (!"administrador".equals(session.getAttribute("role")))
            return ResponseEntity.status(403).body(Map.of("mensaje",
                "La creación de cuentas corresponde a Administración."));
        return ResponseEntity.status(410).body(Map.of("mensaje",
            "Esta ruta antigua fue retirada. Utiliza Administración -> Usuarios y accesos, que verifica correo y método de recuperación."));
    }


}
