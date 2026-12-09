/*
 * GUÍA SGCC UI13.39 | Repositorio de Acceso, padrón y cuentas: consulta o persiste información mediante JDBC. Revisar los parámetros y las tablas referenciadas.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/AuthRepository.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: AuthRepository, usuarioPorId, buscarUsuarioActivo, bloqueoPersistente, registrarFalloPersistente, limpiarFallosPersistentes, estudianteExiste, idRolEstudiante, crearUsuarioEstudiante.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AuthRepository.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: AuthRepository, usuarioPorId, buscarUsuarioActivo, bloqueoPersistente, registrarFalloPersistente, limpiarFallosPersistentes, estudianteExiste, idRolEstudiante, crearUsuarioEstudiante, hashActual, cambiarClavePropia, auditar, registrarUltimoAcceso
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: F02, G08 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AuthRepository.java
 * QUE HACE: Repository: operaciones SQL; NO cambiar nombres de columnas sin migración.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.autenticacion;
import sgcc.comun.persistencia.SqlRepository;

import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;

/** Persistencia de credenciales BCrypt y roles, sin lógica de sesión HTTP. */
@Repository
public class AuthRepository {
    private final SqlRepository sql;
    public AuthRepository(SqlRepository sql) { this.sql = sql; }

    // GUÍA: Auxiliar de usuario por identificador: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForList.
    // Entradas: Object id.
    public List<Map<String,Object>> usuarioPorId(Object id) {
        return sql.queryForList("""
            SELECT u.usuario_login, r.nombre_rol, u.requiere_cambio_contrasena
            FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol = u.id_rol
            WHERE u.id_usuario = ? AND u.usuario_activo = 1 AND r.rol_activo = 1
        """, id);
    }
    // GUÍA: Consulta o preparación de buscar usuario activo. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: usuario, rol, sgcc_usuario_recuperacion. Llama a: queryForList.
    // Entradas: String login.
    public List<Map<String,Object>> buscarUsuarioActivo(String login) {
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
    /** V20.30.6: máximo una fila por cuenta; el bloqueo de usuario se conserva hasta commit. */
    // GUÍA: Auxiliar de bloqueo persistente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_login_limite. Llama a: update, queryForList.
    // Entradas: int id.
    public long bloqueoPersistente(int id){
        sql.update("DELETE dbo.sgcc_login_limite WHERE id_usuario=? AND caduca<=SYSUTCDATETIME()",id);
        var filas=sql.queryForList("SELECT CASE WHEN bloqueado_hasta>SYSUTCDATETIME() THEN DATEDIFF(SECOND,SYSUTCDATETIME(),bloqueado_hasta)+1 ELSE 0 END AS segundos FROM dbo.sgcc_login_limite WHERE id_usuario=?",id);
        return filas.isEmpty()?0:((Number)filas.get(0).get("segundos")).longValue();
    }
    // GUÍA: Operación de registrar fallo persistente. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: sgcc_login_limite. Llama a: update.
    // Entradas: int id.
    public void registrarFalloPersistente(int id){
        int n=sql.update("""
            UPDATE dbo.sgcc_login_limite SET
              fallidos=fallidos+1,
              bloqueado_hasta=CASE WHEN fallidos+1>=5 THEN DATEADD(SECOND,30,SYSUTCDATETIME()) ELSE NULL END,
              caduca=CASE WHEN fallidos+1>=5 THEN DATEADD(SECOND,30,SYSUTCDATETIME()) ELSE DATEADD(MINUTE,15,SYSUTCDATETIME()) END
            WHERE id_usuario=?
            """,id);
        if(n==0)sql.update("INSERT dbo.sgcc_login_limite(id_usuario,fallidos,caduca) VALUES(?,1,DATEADD(MINUTE,15,SYSUTCDATETIME()))",id);
    }
    // GUÍA: Auxiliar de limpiar fallos persistentes: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_login_limite. Llama a: update.
    // Entradas: int id.
    public void limpiarFallosPersistentes(int id){sql.update("DELETE dbo.sgcc_login_limite WHERE id_usuario=?",id);}
    // GUÍA: Comprobación de estudiante existe. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: estudiante. Llama a: queryForList.
    // Entradas: String matricula.
    public boolean estudianteExiste(String matricula) {
        return !sql.queryForList(
            "SELECT id_estudiante FROM dbo.estudiante WHERE numero_control = ?", matricula).isEmpty();
    }
    // GUÍA: Auxiliar de identificador rol estudiante: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: rol. Llama a: query.
    public Integer idRolEstudiante() {
        return sql.query(
            "SELECT id_rol FROM dbo.rol WHERE nombre_rol = N'Estudiante' AND rol_activo = 1",
            rs -> rs.next() ? rs.getInt(1) : null);
    }
    // GUÍA: Operación de crear usuario estudiante. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: usuario. Llama a: queryForObject.
    // Entradas: int roleId, String matricula, String hash.
    public Integer crearUsuarioEstudiante(int roleId, String matricula, String hash) {
        return sql.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.usuario (id_rol, usuario_login, contrasena_hash,
                requiere_cambio_contrasena, usuario_activo, fecha_creacion)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES (?, ?, ?, 0, 1, SYSDATETIME());
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """, Integer.class, roleId, matricula, hash);
    }
    /** Hash vigente de la cuenta activa (para cambiar la contraseña propia). */
    // GUÍA: Comprobación de hash actual. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: usuario. Llama a: query.
    // Entradas: int id.
    public String hashActual(int id) {
        return sql.query("SELECT contrasena_hash FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=? AND usuario_activo=1",
            rs -> rs.next() ? rs.getString(1) : null, id);
    }
    /**
     * Guarda la nueva contraseña, quita el aviso de cambio obligatorio e invalida
     * las demás sesiones (version_credencial + 1). Devuelve la versión nueva.
     */
    // GUÍA: Auxiliar de cambiar clave propia: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, sgcc_usuario_recuperacion. Llama a: update, query.
    // Entradas: int id, String hash.
    public int cambiarClavePropia(int id, String hash) {
        sql.update("UPDATE dbo.usuario SET contrasena_hash=?, requiere_cambio_contrasena=0 WHERE id_usuario=?", hash, id);
        sql.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?", id);
        Integer v = sql.query("SELECT COALESCE(version_credencial,0) FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",
            rs -> rs.next() ? rs.getInt(1) : null, id);
        return v == null ? 0 : v;
    }
    // GUÍA: Auxiliar de auditar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: auditoria. Llama a: update.
    // Entradas: int id, String accion, String detalle, String ip.
    public void auditar(int id, String accion, String detalle, String ip) {
        sql.update("""
            INSERT INTO dbo.auditoria (id_usuario, accion_auditoria, tabla_afectada,
                  id_registro_afectado, detalle, ip_origen, fecha)
            VALUES (?, ?, N'usuario', ?, ?, ?, SYSDATETIME())
            """, id, accion, String.valueOf(id), detalle, ip);
    }
    // GUÍA: Operación de registrar ultimo acceso. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: usuario. Llama a: update.
    // Entradas: Object id.
    public int registrarUltimoAcceso(Object id) {
        return sql.update("""
            UPDATE dbo.usuario
            SET ultimo_acceso = SYSDATETIME()
            WHERE id_usuario = ?
        """, id);
    }
}
