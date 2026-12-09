/*
 * GUÍA SGCC UI13.39 | Gestiona credenciales relacionadas con los inscritos; conservar la identidad y el expediente existentes al crear o vincular una cuenta.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/CredencialesInscripcionService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: CredencialesInscripcionService, emitir, lote.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/CredencialesInscripcionService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: CredencialesInscripcionService, emitir, lote
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.autenticacion;

import java.security.SecureRandom;
import java.util.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import sgcc.comun.persistencia.SqlRepository;
import sgcc.modulos.inscripciones.IdentidadInscripcion;

/** V20.30.13: contraseñas iniciales únicas entregadas presencialmente por personal autorizado.
 * No se guardan ni se registran contraseñas en claro. La respuesta se muestra una sola vez.
 * Las cuentas anteriores (incluidas las suspendidas) no se reactivan ni se sobrescriben.
 */
@Service
public class CredencialesInscripcionService {
    private final SqlRepository sql;
    private final SecureRandom random=new SecureRandom();
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();
    public CredencialesInscripcionService(SqlRepository sql){this.sql=sql;}
    // GUÍA: Operación de emitir. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: estudiante, rol, usuario, auditoria.
    // Entradas: int est, int actor.
    @Transactional
    public Map<String,Object> emitir(int est,int actor){
        var filas=sql.queryForList("SELECT id_usuario,numero_control,situacion_registro FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",est);
        if(filas.size()!=1||!"Activo".equals(filas.getFirst().get("situacion_registro"))||!IdentidadInscripcion.valida(sql,est))throw new IllegalArgumentException("Expediente o cuenta incompatible; requiere revisión.");
        var e=filas.getFirst();String login=String.valueOf(e.get("numero_control"));
        if(e.get("id_usuario")!=null)return Map.of("usuario",login,"estado","CUENTA_EXISTENTE_SIN_CAMBIOS");
        var roles=sql.queryForList("SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante' AND rol_activo=1",Integer.class);
        if(roles.size()!=1)throw new IllegalStateException("Rol Estudiante no disponible.");
        byte[] bytes=new byte[15];random.nextBytes(bytes);
        String clave="Aa9!"+Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        Integer uid=sql.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,usuario_activo,fecha_creacion)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES(?,?,?,1,1,SYSDATETIME());
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Integer.class,roles.getFirst(),login,bcrypt.encode(clave));
        if(sql.update("UPDATE dbo.estudiante SET id_usuario=? WHERE id_estudiante=? AND id_usuario IS NULL",uid,est)!=1)throw new IllegalStateException("El expediente cambió durante la emisión.");
        sql.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha) VALUES(?,N'EMITIR_CREDENCIAL_INSCRIPCION',N'estudiante',?,N'Credencial temporal emitida sin almacenar el secreto',SYSDATETIME())",actor,String.valueOf(est));
        return Map.of("usuario",login,"contrasenaTemporal",clave,"estado","GENERADA");
    }
    // GUÍA: Auxiliar de lote: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_ventana_activacion, periodo, estudiante, sgcc_padron_aspirante, inscripcion, grupo.
    // Entradas: int actor.
    @Transactional
    public Map<String,Object> lote(int actor){
        // Cierre explícito o por vencimiento. Una ventana futura deshabilitada no autoriza emisión.
        var cerrada=sql.queryForList("SELECT id_ventana FROM dbo.sgcc_ventana_activacion WITH(UPDLOCK,HOLDLOCK) WHERE id_ventana=1 AND (? > fecha_fin OR (habilitado=0 AND cierre_confirmado_en IS NOT NULL))",NuevoIngresoLocalService.hoy());
        if(cerrada.size()!=1)throw new IllegalArgumentException("Primero cierra el periodo de inscripciones.");
        var periodos=sql.queryForList("SELECT id_periodo FROM dbo.periodo WITH(HOLDLOCK) WHERE periodo_actual=1",Integer.class);
        if(periodos.size()!=1)throw new IllegalArgumentException("Debe existir un periodo actual inequívoco.");
        // Lotes pequeños: BCrypt consume CPU. Repetir hasta cero; las ya emitidas no vuelven a salir.
        var ids=sql.queryForList("""
            SELECT DISTINCT TOP(25) e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.sgcc_padron_aspirante a ON a.id_estudiante=e.id_estudiante AND a.matricula=e.numero_aspirante
            JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante AND i.id_periodo=e.id_periodo_ingreso
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            WHERE e.id_periodo_ingreso=? AND a.id_periodo_ingreso=e.id_periodo_ingreso AND a.semestre_actual=1 AND e.semestre_actual=1
            AND a.habilitado=1 AND e.situacion_registro=N'Activo' AND e.id_usuario IS NULL
            AND i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')
            AND g.tipo_grupo IN(N'Extraescolar',N'Selectivo') AND COALESCE(i.estado_admision,N'')<>N'Rechazada'
            ORDER BY e.id_estudiante
            """,Integer.class,periodos.getFirst());
        var filas=new ArrayList<Map<String,Object>>();for(int id:ids)filas.add(emitir(id,actor));
        return Map.of("filas",filas,"generadas",filas.size(),"mensaje","Credenciales temporales: entregar presencialmente. No se mostrarán nuevamente.");
    }
}
