// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/AuthRepository.java.md
package sgae.modulos.autenticacion;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Repository;

// [BÁSICO] Clase AuthRepository: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Repository
public class AuthRepository {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public AuthRepository(SqlRepository sql) { this.sql = sql; }

    // [BÁSICO] Función/método usuarioPorId: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado usuarioPorId; se reutiliza en las instrucciones siguientes.
    public List<Map<String,Object>> usuarioPorId(Object id) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.queryForList("""
            SELECT u.usuario_login, r.nombre_rol, u.requiere_cambio_contrasena
            FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol = u.id_rol
            WHERE u.id_usuario = ? AND u.usuario_activo = 1 AND r.rol_activo = 1
        """, id);
    }

    // [BÁSICO] Función/método perfilPorId: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado perfilPorId; se reutiliza en las instrucciones siguientes.
    public List<Map<String,Object>> perfilPorId(Object id) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.queryForList("""
            SELECT u.id_usuario, u.usuario_login, u.ultimo_acceso, u.requiere_cambio_contrasena,
                   r.nombre_rol,
                   e.nombres AS emp_nombres, e.primerApellido AS emp_paterno, e.segundoApellido AS emp_materno,
                   e.correoInstitucionalEmpleado AS emp_correo, e.telefonoEmpleado AS emp_telefono,
                   est.nombreLegalEstudiante AS est_nombres, est.primerApellidoLegalEstudiante AS est_paterno,
                   est.segundoApellidoLegalEstudiante AS est_materno,
                   est.correoEstudiante AS est_correo,
                   COALESCE(NULLIF(est.telefono_internacional,N''), est.telefonoEstudiante) AS est_telefono
            FROM dbo.usuario u
            JOIN dbo.rol r ON r.id_rol = u.id_rol
            LEFT JOIN dbo.empleado e ON e.id_usuario = u.id_usuario
            LEFT JOIN dbo.estudiante est ON est.id_usuario = u.id_usuario AND est.numero_control = u.usuario_login
            WHERE u.id_usuario = ? AND u.usuario_activo = 1 AND r.rol_activo = 1
        """, id);
    }
    // [BÁSICO] Función/método cuentaPerfilBloqueada: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado cuentaPerfilBloqueada; se reutiliza en las instrucciones siguientes.
    public List<Map<String,Object>> cuentaPerfilBloqueada(Object id) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.queryForList("""
            SELECT r.nombre_rol,u.requiere_cambio_contrasena FROM dbo.usuario u WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
        """, id);
    }

    // [BÁSICO] Función/método actualizarPerfilPersonal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado actualizarPerfilPersonal; se reutiliza en las instrucciones siguientes.
    public int actualizarPerfilPersonal(int id, String nombres, String paterno, String materno, String correo, String telefono, boolean alta) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n = sql.update("""
            UPDATE dbo.empleado SET nombres=?,primerApellido=?,segundoApellido=?,correoInstitucionalEmpleado=?,telefonoEmpleado=?
            WHERE id_usuario=? AND EstadoEmpleado=N'Activo'
        """, nombres,paterno,materno,correo,telefono,id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(n==0 && alta && sql.queryForObject("SELECT COUNT(*) FROM dbo.empleado WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",Integer.class,id)==0){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            n=sql.update("""
                INSERT dbo.empleado(id_usuario,nombres,primerApellido,segundoApellido,correoInstitucionalEmpleado,telefonoEmpleado,EstadoEmpleado)
                VALUES(?,?,?,?,?,?,N'Activo')
            """,id,nombres,paterno,materno,correo,telefono);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n;
    }
    // [BÁSICO] Función/método buscarUsuarioActivo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado buscarUsuarioActivo; se reutiliza en las instrucciones siguientes.
    public List<Map<String,Object>> buscarUsuarioActivo(String login) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.queryForList("""
            SELECT u.id_usuario, u.usuario_login,
                   u.contrasena_hash, u.requiere_cambio_contrasena,
                   COALESCE(rec.version_credencial,0) AS version_credencial,
                   r.nombre_rol
            FROM dbo.usuario u WITH(UPDLOCK,HOLDLOCK)
            INNER JOIN dbo.rol r ON r.id_rol = u.id_rol
            LEFT JOIN dbo.sgcc_usuario_recuperacion rec ON rec.id_usuario=u.id_usuario
            WHERE u.usuario_login = ?
              AND u.usuario_activo = 1
              AND r.rol_activo = 1
        """, login);
    }
    // [BÁSICO] Función/método bloqueoPersistente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado bloqueoPersistente; se reutiliza en las instrucciones siguientes.
    public long bloqueoPersistente(int id){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("DELETE dbo.sgcc_login_limite WHERE id_usuario=? AND caduca<=SYSUTCDATETIME()",id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado filas; se reutil…
        var filas=sql.queryForList("SELECT CASE WHEN bloqueado_hasta>SYSUTCDATETIME() THEN DATEDIFF(SECOND,SYSUTCDATETIME(),bloqueado_hasta)+1 ELSE 0 END AS segundos FROM dbo.sgcc_login_limite WHERE id_usuario=?",id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return filas.isEmpty()?0:((Number)filas.get(0).get("segundos")).longValue();
    }
    // [BÁSICO] Función/método registrarFalloPersistente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado registrarFalloPersistente; se reutiliza en las instrucciones siguientes.
    public void registrarFalloPersistente(int id){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
            UPDATE dbo.sgcc_login_limite SET
              fallidos=fallidos+1,
              bloqueado_hasta=CASE WHEN fallidos+1>=5 THEN DATEADD(SECOND,30,SYSUTCDATETIME()) ELSE NULL END,
              caduca=CASE WHEN fallidos+1>=5 THEN DATEADD(SECOND,30,SYSUTCDATETIME()) ELSE DATEADD(MINUTE,15,SYSUTCDATETIME()) END
            WHERE id_usuario=?
            """,id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(n==0)sql.update("INSERT dbo.sgcc_login_limite(id_usuario,fallidos,caduca) VALUES(?,1,DATEADD(MINUTE,15,SYSUTCDATETIME()))",id);
    }
    // [BÁSICO] Función/método limpiarFallosPersistentes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtr…
    public void limpiarFallosPersistentes(int id){sql.update("DELETE dbo.sgcc_login_limite WHERE id_usuario=?",id);}
    // [BÁSICO] Función/método estudianteExiste: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado estudianteExiste; se reutiliza en las instrucciones siguientes.
    public boolean estudianteExiste(String matricula) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return !sql.queryForList(
            "SELECT id_estudiante FROM dbo.estudiante WHERE numero_control = ?", matricula).isEmpty();
    }
    // [BÁSICO] Función/método idRolEstudiante: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado idRolEstudiante; se reutiliza en las instrucciones siguientes.
    public Integer idRolEstudiante() {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.query(
            "SELECT id_rol FROM dbo.rol WHERE nombre_rol = N'Estudiante' AND rol_activo = 1",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs -> rs.next() ? rs.getInt(1) : null);
    }
    // [BÁSICO] Función/método crearUsuarioEstudiante: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado crearUsuarioEstudiante; se reutiliza en las instrucciones siguientes.
    public Integer crearUsuarioEstudiante(int roleId, String matricula, String hash) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.usuario (id_rol, usuario_login, contrasena_hash,
                requiere_cambio_contrasena, usuario_activo, fecha_creacion)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES (?, ?, ?, 0, 1, SYSDATETIME());
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """, Integer.class, roleId, matricula, hash);
    }
    // [BÁSICO] Función/método hashActual: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado hashActual; se reutiliza en las instrucciones siguientes.
    public String hashActual(int id) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return sql.query("SELECT contrasena_hash FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=? AND usuario_activo=1",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs -> rs.next() ? rs.getString(1) : null, id);
    }
    // [BÁSICO] Función/método cambiarClavePropia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado cambiarClavePropia; se reutiliza en las instrucciones siguientes.
    public int cambiarClavePropia(int id, String hash) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("UPDATE dbo.usuario SET contrasena_hash=?, requiere_cambio_contrasena=0 WHERE id_usuario=?", hash, id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?", id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado v; se reutiliza …
        Integer v = sql.query("SELECT COALESCE(version_credencial,0) FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs -> rs.next() ? rs.getInt(1) : null, id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return v == null ? 0 : v;
    }
    // [BÁSICO] Función/método auditar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado auditar; se reutiliza en las instrucciones siguientes.
    public void auditar(int id, String accion, String detalle, String ip) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            INSERT INTO dbo.auditoria (id_usuario, accion_auditoria, tabla_afectada,
                  id_registro_afectado, detalle, ip_origen, fecha)
            VALUES (?, ?, N'usuario', ?, ?, ?, SYSDATETIME())
            """, id, accion, String.valueOf(id), detalle, ip);
    }
    // [BÁSICO] Función/método registrarUltimoAcceso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado registrarUltimoAcceso; se reutiliza en las instrucciones siguientes.
    public int registrarUltimoAcceso(Object id) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.update("""
            UPDATE dbo.usuario
            SET ultimo_acceso = SYSDATETIME()
            WHERE id_usuario = ?
        """, id);
    }
}
