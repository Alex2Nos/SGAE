/*
 * GUÍA SGCC UI13.39 | Servicio de Servicios del sistema: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/sistema/HealthService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: HealthService, health, esquemaAcademicoCompleto.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/sistema/HealthService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: HealthService, health, esquemaAcademicoCompleto
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: F02, F03, G06, I01, I02, I10, I15 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/sistema/HealthService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.sistema;

import org.springframework.stereotype.Service;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

import java.util.Map;
import sgcc.comun.persistencia.SqlRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@Service
public class HealthService {

    public static final String VERSION="20.30.13-UI13";
    private final SqlRepository jdbc;
    public HealthService(SqlRepository jdbc) {
        this.jdbc = jdbc;
    }

    // GUÍA: Auxiliar de health: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForObject.
    public Map<String, String> health() {
        String db=jdbc.queryForObject("SELECT DB_NAME()",String.class);
        boolean listo=esquemaAcademicoCompleto(jdbc);
        boolean ok=("SGCC_BD".equalsIgnoreCase(db)||"SGCC_DB".equalsIgnoreCase(db)||"SGCC_QA".equalsIgnoreCase(db))&&listo;
        return Map.of("status",ok?"ok":"migracion_pendiente","database",ok||"SGCC_BD".equalsIgnoreCase(db)||"SGCC_DB".equalsIgnoreCase(db)||"SGCC_QA".equalsIgnoreCase(db)?db:"otra","version",VERSION);
    }

    // GUÍA: Comprobación de esquema academico completo. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: sgcc_regla_credito, sgcc_credito_extraescolar, sgcc_credito_evidencia, sgcc_padron_aspirante, grupo, periodo, sgcc_ventana_activacion, TR_sgcc_cupos_liberados_v20313, inscripcion, TR_sgcc_grupo_cupos_liberados_v20313, sgcc_autoregistro_codigo, sgcc_autoregistro_limite_ip. Llama a: queryForObject.
    // Entradas: SqlRepository jdbc.
    public static boolean esquemaAcademicoCompleto(SqlRepository jdbc){
        Integer listo=jdbc.queryForObject("""
            SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_regla_credito',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_credito_extraescolar',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_credito_evidencia',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') IS NOT NULL
             AND COL_LENGTH(N'dbo.grupo',N'cupo_liberado') IS NOT NULL
             AND COL_LENGTH(N'dbo.periodo',N'fecha_cierre_inscripcion') IS NOT NULL
             AND COL_LENGTH(N'dbo.periodo',N'fecha_limite_calificaciones') IS NOT NULL
             AND COL_LENGTH(N'dbo.periodo',N'cupo_liberado_inicial') IS NOT NULL
             AND COL_LENGTH(N'dbo.sgcc_ventana_activacion',N'cierre_confirmado_en') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_cupos_liberados_v20313') AND parent_id=OBJECT_ID(N'dbo.inscripcion') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_grupo_cupos_liberados_v20313') AND parent_id=OBJECT_ID(N'dbo.grupo') AND is_disabled=0)
             AND OBJECT_ID(N'dbo.sgcc_autoregistro_codigo',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_autoregistro_limite_ip',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_usuario_recuperacion',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_token_recuperacion',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_invitacion_excepcional',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_telefono_verificado',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_codigo_activacion',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_permiso_usuario',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_revision_constancia_historica',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_notificacion',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_ajuste_sesion',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_aviso_horario',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_aviso_horario_docente',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_sesion_vigente',N'V') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_asistencia_sesion_ui5') AND is_disabled=0)
             AND OBJECT_ID(N'dbo.sgcc_login_limite',N'U') IS NOT NULL
             AND OBJECT_ID(N'dbo.sgcc_telefono_pendiente',N'U') IS NOT NULL
             AND COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'id_usuario') IS NOT NULL
             AND COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'telefono_nuevo') IS NOT NULL
             AND COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'hash_sms') IS NOT NULL
             AND COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'intentos') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.sgcc_telefono_pendiente') AND c.name=N'proveedor_sid' AND t.name=N'varchar' AND c.max_length=34 AND c.is_nullable=1)
             AND COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'vence') IS NOT NULL
             AND COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'solicitado') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.sgcc_telefono_pendiente') AND c.name=N'estado_envio' AND t.name=N'nvarchar' AND c.max_length=24 AND c.is_nullable=1)
             AND EXISTS(SELECT 1 FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N'dbo.sgcc_telefono_pendiente') AND name=N'CK_sgcc_sms_estado_v20309' AND is_disabled=0 AND is_not_trusted=0)
             AND EXISTS(SELECT 1 FROM sys.foreign_keys f JOIN sys.foreign_key_columns k ON k.constraint_object_id=f.object_id WHERE f.name=N'FK_sgcc_acreditacion_actor_v20310' AND f.parent_object_id=OBJECT_ID(N'dbo.inscripcion') AND f.referenced_object_id=OBJECT_ID(N'dbo.usuario') AND f.is_disabled=0 AND f.is_not_trusted=0 AND f.delete_referential_action=0 AND f.update_referential_action=0 AND COL_NAME(k.parent_object_id,k.parent_column_id)=N'id_usuario_acreditacion' AND COL_NAME(k.referenced_object_id,k.referenced_column_id)=N'id_usuario')
             AND COL_LENGTH(N'dbo.sgcc_regla_credito',N'id') IS NOT NULL
             AND COL_LENGTH(N'dbo.sgcc_regla_credito',N'misma_disciplina') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_regla_credito_singleton_v20309') AND parent_id=OBJECT_ID(N'dbo.sgcc_regla_credito') AND is_disabled=0)
             AND OBJECT_ID(N'dbo.sgcc_telefono_cuota',N'U') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_metadatos_acreditacion_v20308') AND parent_id=OBJECT_ID(N'dbo.inscripcion') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_validacion_unica_v20308') AND parent_id=OBJECT_ID(N'dbo.validacion_departamento') AND is_disabled=0)
             AND NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id IN(OBJECT_ID(N'dbo.sgcc_asignacion_no_control'),OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre')) AND c.name=N'reintentar_desde' AND (t.name<>N'datetime2' OR c.is_nullable<>1))
             AND COL_LENGTH(N'dbo.sgcc_asignacion_no_control',N'reintentar_desde') IS NOT NULL
             AND (OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NULL OR COL_LENGTH(N'dbo.sgcc_asignacion_no_control_libre',N'reintentar_desde') IS NOT NULL)
             AND NOT EXISTS(SELECT 1 FROM (VALUES (N'id_usuario',N'int',0),(N'fallidos',N'int',0),(N'bloqueado_hasta',N'datetime2',1),(N'caduca',N'datetime2',0)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.sgcc_login_limite') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo)) AND EXISTS(SELECT 1 FROM sys.indexes ix JOIN sys.index_columns ic ON ic.object_id=ix.object_id AND ic.index_id=ix.index_id JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ix.object_id=OBJECT_ID(N'dbo.sgcc_login_limite') AND ix.is_primary_key=1 AND ix.is_disabled=0 AND ic.key_ordinal=1 AND c.name=N'id_usuario' AND (SELECT COUNT(*) FROM sys.index_columns k WHERE k.object_id=ix.object_id AND k.index_id=ix.index_id AND k.key_ordinal>0)=1)
             AND NOT EXISTS(SELECT 1 FROM (VALUES (N'id_usuario',N'int',0),(N'dia',N'date',0),(N'envios',N'int',0),(N'ultimo',N'datetime2',0)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.sgcc_telefono_cuota') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo)) AND EXISTS(SELECT 1 FROM sys.indexes ix JOIN sys.index_columns ic ON ic.object_id=ix.object_id AND ic.index_id=ix.index_id JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ix.object_id=OBJECT_ID(N'dbo.sgcc_telefono_cuota') AND ix.is_primary_key=1 AND ix.is_disabled=0 AND ic.key_ordinal=1 AND c.name=N'id_usuario' AND (SELECT COUNT(*) FROM sys.index_columns k WHERE k.object_id=ix.object_id AND k.index_id=ix.index_id AND k.key_ordinal>0)=1)
             AND NOT EXISTS(SELECT 1 FROM (VALUES (N'fecha_acreditacion',N'datetime2',1),(N'id_usuario_acreditacion',N'int',1)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.inscripcion') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo))
             AND COL_LENGTH(N'dbo.auditoria',N'actor_login') IS NOT NULL AND COL_LENGTH(N'dbo.auditoria',N'actor_rol') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_revocar_desafios_v20306') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_auditoria_actor_v20306') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.indexes ix WHERE ix.object_id=OBJECT_ID(N'dbo.inventario_solicitud_prestamo')
 AND ix.name=N'UX_sgcc_solicitud_pendiente_v20306' AND ix.is_unique=1 AND ix.is_disabled=0 AND ix.is_hypothetical=0 AND ix.has_filter=1
 AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal>0)=2
 AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=1 AND c.name=N'id_empleado')
 AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=2 AND c.name=N'id_articulo')
 AND UPPER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(ix.filter_definition,N'[',N''),N']',N''),N'(',N''),N')',N''),N' ',N''))=N'ESTADO_SOLICITUD=N''PENDIENTE''')
             AND COL_LENGTH(N'dbo.inscripcion',N'motivo_baja') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_validado_calificacion_v30') AND parent_id=OBJECT_ID(N'dbo.calificacion') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_validado_tarea_v30') AND parent_id=OBJECT_ID(N'dbo.calificacion_tarea') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_validado_asistencia_v30') AND parent_id=OBJECT_ID(N'dbo.asistencia') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_identidad_inscripcion_v20311') AND parent_id=OBJECT_ID(N'dbo.inscripcion') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_docente_grupo_v20311') AND parent_id=OBJECT_ID(N'dbo.grupo') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_validado_inscripcion_v30') AND parent_id=OBJECT_ID(N'dbo.inscripcion') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_validado_evaluacion_v30') AND parent_id=OBJECT_ID(N'dbo.evaluacion_departamento') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_credito_proteger_inscripcion') AND parent_id=OBJECT_ID(N'dbo.inscripcion') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_credito_proteger_calificacion') AND parent_id=OBJECT_ID(N'dbo.calificacion') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_credito_comprobar_evidencia') AND parent_id=OBJECT_ID(N'dbo.sgcc_credito_evidencia') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_credito_evidencia_inmutable') AND parent_id=OBJECT_ID(N'dbo.sgcc_credito_evidencia') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_credito_libro_inmutable') AND parent_id=OBJECT_ID(N'dbo.sgcc_credito_extraescolar') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_grupo_identidad_v29') AND parent_id=OBJECT_ID(N'dbo.grupo') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_inscripcion_integridad_v29') AND parent_id=OBJECT_ID(N'dbo.inscripcion') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_credito_proteger_asistencia') AND parent_id=OBJECT_ID(N'dbo.asistencia') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_credito_proteger_tarea') AND parent_id=OBJECT_ID(N'dbo.calificacion_tarea') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_credito_proteger_evaluacion') AND parent_id=OBJECT_ID(N'dbo.evaluacion_departamento') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_credito_proteger_constancia') AND parent_id=OBJECT_ID(N'dbo.constancia') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.indexes ix WHERE ix.object_id=OBJECT_ID(N'dbo.inscripcion')
      AND ix.name=N'UX_sgcc_inscripcion_periodo_v29' AND ix.is_unique=1 AND ix.is_disabled=0 AND ix.has_filter=1
      AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal>0)=2
      AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
        WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=1 AND c.name=N'id_estudiante')
      AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
        WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=2 AND c.name=N'id_periodo')
      AND UPPER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(ix.filter_definition,N'[',N''),N']',N''),N'(',N''),N')',N''),N' ',N''))
        IN (N'ESTADO_INSCRIPCION<>N''CANCELADA''ANDESTADO_INSCRIPCION<>N''RECHAZADA''',N'ESTADO_INSCRIPCION<>N''RECHAZADA''ANDESTADO_INSCRIPCION<>N''CANCELADA'''))
             THEN 1 ELSE 0 END
            """,Integer.class);
        // L09: comprobar la fila institucional sólo después de comprobar que existe la tabla.
        if(!Integer.valueOf(1).equals(listo))return false;
        return Integer.valueOf(1).equals(jdbc.queryForObject("SELECT CASE WHEN COUNT(*)=1 AND COUNT(misma_disciplina)=1 AND MIN(id)=1 THEN 1 ELSE 0 END FROM dbo.sgcc_regla_credito",Integer.class));
    }
}
