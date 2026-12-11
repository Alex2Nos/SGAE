// [BÁSICO] Código de Java / usuarios que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/usuarios/UsuarioService.java.md
package sgae.modulos.usuarios;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.NuevoUsuario;

// [BÁSICO] Clase UsuarioService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class UsuarioService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository jdbc;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public UsuarioService(SqlRepository jdbc) { this.jdbc = jdbc; }
    // [BÁSICO] Función/método obtenerUsuarios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> obtenerUsuarios(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!"administrador".equals(session.getAttribute("role")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(403).body(Map.of("mensaje", "Consulta reservada a Administración."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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

    // [BÁSICO] Función/método crearUsuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Deprecated
    public ResponseEntity<Map<String,Object>> crearUsuario(NuevoUsuario d, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!"administrador".equals(session.getAttribute("role")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(403).body(Map.of("mensaje",
                "La creación de cuentas corresponde a Administración."));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(410).body(Map.of("mensaje",
            "Esta ruta antigua fue retirada. Utiliza Administración -> Usuarios y accesos, que verifica correo y método de recuperación."));
    }


}
