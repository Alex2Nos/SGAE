-- SGCC V20.30.7 | Diagnostico previo, SOLO LECTURA.
-- Seleccionar SGCC_DB en SSMS. No crea objetos ni modifica registros.
DECLARE @Destino sysname=N'SGCC_DB';
IF DB_NAME()<>@Destino OR @Destino NOT IN(N'SGCC_DB',N'SGCC_QA') THROW 52900,N'Selecciona el destino autorizado antes de ejecutar este diagnostico.',1;
SELECT DB_NAME() AS base, CAST(SERVERPROPERTY('ProductVersion') AS nvarchar(100)) AS version_sql,
       compatibility_level, state_desc, recovery_model_desc FROM sys.databases WHERE database_id=DB_ID();
-- Objetos imprescindibles; las tablas nuevas pueden faltar antes de migrar.
SELECT v.objeto, CASE WHEN OBJECT_ID(N'dbo.'+v.objeto,N'U') IS NULL THEN N'FALTA' ELSE N'Existe' END AS estado
FROM (VALUES(N'estudiante'),(N'usuario'),(N'rol'),(N'grupo'),(N'periodo'),(N'inscripcion'),(N'calificacion'),(N'asistencia'),(N'constancia'),(N'auditoria'),(N'sgcc_padron_aspirante'),(N'sgcc_autoregistro_codigo'),(N'sgcc_autoregistro_limite_ip'),(N'sgcc_revision_constancia_historica'),(N'sgcc_ventana_activacion'),(N'sgcc_codigo_activacion'),(N'sgcc_usuario_recuperacion'),(N'sgcc_token_recuperacion'),(N'sgcc_invitacion_excepcional'),(N'sgcc_telefono_pendiente'),(N'sgcc_telefono_verificado'),(N'sgcc_permiso_usuario'),(N'sgcc_notificacion'),(N'validacion_departamento'),(N'evaluacion_departamento'),(N'calificacion_tarea'),(N'inventario_solicitud_prestamo'),(N'sgcc_credito_evidencia'),(N'sgcc_credito_extraescolar'),(N'sgcc_regla_credito'),(N'sgcc_login_limite')) v(objeto);
SELECT v.tabla,v.columna,CASE WHEN COL_LENGTH(N'dbo.'+v.tabla,v.columna) IS NULL THEN N'FALTA O SIN PERMISO' ELSE N'Existe' END AS estado
FROM (VALUES(N'estudiante',N'semestre_actual'),(N'estudiante',N'situacion_registro'),(N'sgcc_revision_constancia_historica',N'fecha_emision'),(N'sgcc_revision_constancia_historica',N'id_inscripcion'),(N'sgcc_usuario_recuperacion',N'version_credencial'),(N'inscripcion',N'motivo_baja'),(N'auditoria',N'actor_login'),(N'auditoria',N'actor_rol'),(N'sgcc_login_limite',N'id_usuario'),(N'sgcc_login_limite',N'fallidos'),(N'sgcc_login_limite',N'bloqueado_hasta'),(N'sgcc_login_limite',N'caduca')) v(tabla,columna);
-- Los SELECT condicionales se compilan solo si existen sus columnas.
IF COL_LENGTH(N'dbo.inscripcion',N'id_estudiante') IS NOT NULL AND COL_LENGTH(N'dbo.inscripcion',N'id_periodo') IS NOT NULL AND COL_LENGTH(N'dbo.inscripcion',N'estado_inscripcion') IS NOT NULL
 EXEC(N'SELECT N''Inscripciones duplicadas no canceladas/rechazadas'' AS control,id_estudiante,id_periodo,COUNT(*) AS cantidad FROM dbo.inscripcion WHERE estado_inscripcion NOT IN(N''Cancelada'',N''Rechazada'') GROUP BY id_estudiante,id_periodo HAVING COUNT(*)>1;');
IF COL_LENGTH(N'dbo.inscripcion',N'id_grupo') IS NOT NULL AND COL_LENGTH(N'dbo.inscripcion',N'id_inscripcion') IS NOT NULL AND COL_LENGTH(N'dbo.inscripcion',N'id_periodo') IS NOT NULL AND COL_LENGTH(N'dbo.inscripcion',N'estado_inscripcion') IS NOT NULL AND COL_LENGTH(N'dbo.grupo',N'id_grupo') IS NOT NULL AND COL_LENGTH(N'dbo.grupo',N'id_periodo') IS NOT NULL
 EXEC(N'SELECT N''Periodo incompatible o estado nulo'' AS control,i.id_inscripcion,i.id_periodo,g.id_periodo AS periodo_grupo FROM dbo.inscripcion i LEFT JOIN dbo.grupo g ON g.id_grupo=i.id_grupo WHERE g.id_grupo IS NULL OR i.id_periodo IS NULL OR g.id_periodo IS NULL OR i.id_periodo<>g.id_periodo OR i.estado_inscripcion IS NULL;');
IF COL_LENGTH(N'dbo.inventario_solicitud_prestamo',N'id_empleado') IS NOT NULL AND COL_LENGTH(N'dbo.inventario_solicitud_prestamo',N'id_articulo') IS NOT NULL AND COL_LENGTH(N'dbo.inventario_solicitud_prestamo',N'estado_solicitud') IS NOT NULL
 EXEC(N'SELECT N''Prestamos pendientes duplicados'' AS control,id_empleado,id_articulo,COUNT(*) AS cantidad FROM dbo.inventario_solicitud_prestamo WHERE estado_solicitud=N''Pendiente'' GROUP BY id_empleado,id_articulo HAVING COUNT(*)>1;');
IF COL_LENGTH(N'dbo.calificacion',N'id_inscripcion') IS NOT NULL
 EXEC(N'SELECT N''Calificaciones duplicadas'' AS control,id_inscripcion,COUNT(*) AS cantidad FROM dbo.calificacion GROUP BY id_inscripcion HAVING COUNT(*)>1;');
IF COL_LENGTH(N'dbo.asistencia',N'id_inscripcion') IS NOT NULL AND COL_LENGTH(N'dbo.asistencia',N'fecha_clase') IS NOT NULL AND COL_LENGTH(N'dbo.asistencia',N'estado_asistencia') IS NOT NULL
 EXEC(N'SELECT N''Asistencia contradictoria'' AS control,id_inscripcion,CAST(fecha_clase AS date) AS fecha,COUNT(*) AS filas FROM dbo.asistencia GROUP BY id_inscripcion,CAST(fecha_clase AS date) HAVING COUNT(DISTINCT COALESCE(estado_asistencia,N''''))>1;');
IF COL_LENGTH(N'dbo.sgcc_credito_extraescolar',N'id_credito') IS NOT NULL AND COL_LENGTH(N'dbo.sgcc_credito_evidencia',N'id_credito') IS NOT NULL AND COL_LENGTH(N'dbo.sgcc_credito_evidencia',N'id_inscripcion') IS NOT NULL
 EXEC(N'SELECT N''Creditos con cantidad incorrecta de evidencias'' AS control,k.id_credito,COUNT(e.id_inscripcion) AS cantidad FROM dbo.sgcc_credito_extraescolar k LEFT JOIN dbo.sgcc_credito_evidencia e ON e.id_credito=k.id_credito GROUP BY k.id_credito HAVING COUNT(e.id_inscripcion)<>2;');
IF COL_LENGTH(N'dbo.estudiante',N'id_usuario') IS NOT NULL
 EXEC(N'SELECT N''Cuenta vinculada a multiples expedientes'' AS control,id_usuario,COUNT(*) AS cantidad FROM dbo.estudiante WHERE id_usuario IS NOT NULL GROUP BY id_usuario HAVING COUNT(*)>1;');
IF COL_LENGTH(N'dbo.sgcc_usuario_recuperacion',N'correo') IS NOT NULL AND COL_LENGTH(N'dbo.sgcc_usuario_recuperacion',N'verificado') IS NOT NULL
 EXEC(N'SELECT N''Correo verificado repetido (sin mostrar correo)'' AS control,COUNT(*) AS cantidad FROM dbo.sgcc_usuario_recuperacion WHERE verificado=1 GROUP BY LOWER(correo) HAVING COUNT(*)>1;');
-- Inspeccion de indices y triggers, sin modificar nada.
SELECT OBJECT_NAME(i.object_id) AS tabla,i.name,i.is_unique,i.is_disabled,i.has_filter,i.filter_definition,c.name AS columna,ic.key_ordinal
FROM sys.indexes i LEFT JOIN sys.index_columns ic ON ic.object_id=i.object_id AND ic.index_id=i.index_id AND ic.key_ordinal>0 LEFT JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
WHERE i.name IN(N'UX_sgcc_inscripcion_periodo_v29',N'UX_sgcc_solicitud_pendiente_v20306') ORDER BY i.name,ic.key_ordinal;
SELECT OBJECT_NAME(parent_id) AS tabla,name,is_disabled FROM sys.triggers WHERE name LIKE N'TR_sgcc_%' ORDER BY name;
SELECT OBJECT_NAME(parent_object_id) AS tabla,name,is_disabled,is_not_trusted FROM sys.foreign_keys WHERE is_disabled=1 OR is_not_trusted=1;
SELECT OBJECT_NAME(parent_object_id) AS tabla,name,is_disabled,is_not_trusted FROM sys.check_constraints WHERE is_disabled=1 OR is_not_trusted=1;
-- Un resultado vacio en un control de conflictos significa que ese SELECT no encontro filas.
-- Un control omitido por falta de columnas NO es un resultado correcto. No certifica integridad total.

-- V20.30.7: los objetos nuevos pueden faltar antes de instalar; deben existir después.
SELECT v.tabla,v.columna,CASE WHEN COL_LENGTH(N'dbo.'+v.tabla,v.columna) IS NULL THEN N'FALTA' ELSE N'Existe' END AS estado
FROM (VALUES(N'inscripcion',N'fecha_acreditacion'),(N'inscripcion',N'id_usuario_acreditacion'),(N'sgcc_telefono_cuota',N'id_usuario'),(N'sgcc_telefono_cuota',N'dia'),(N'sgcc_telefono_cuota',N'envios'),(N'sgcc_telefono_cuota',N'ultimo'),(N'sgcc_asignacion_no_control',N'reintentar_desde'),(N'sgcc_asignacion_no_control_libre',N'reintentar_desde')) v(tabla,columna);

-- V20.30.8: diagnóstico adicional, exclusivamente lectura.
IF COL_LENGTH(N'dbo.validacion_departamento',N'id_inscripcion') IS NOT NULL
 EXEC(N'SELECT N''Validaciones duplicadas'' AS control,id_inscripcion,COUNT(*) AS cantidad FROM dbo.validacion_departamento GROUP BY id_inscripcion HAVING COUNT(*)>1;');
IF COL_LENGTH(N'dbo.inscripcion',N'fecha_acreditacion') IS NOT NULL AND COL_LENGTH(N'dbo.inscripcion',N'id_usuario_acreditacion') IS NOT NULL AND COL_LENGTH(N'dbo.usuario',N'id_usuario') IS NOT NULL
 EXEC(N'SELECT N''Metadatos históricos pendientes o actor no encontrado'' AS control,i.id_inscripcion,i.fecha_acreditacion,i.id_usuario_acreditacion FROM dbo.inscripcion i LEFT JOIN dbo.usuario u ON u.id_usuario=i.id_usuario_acreditacion WHERE i.estado_inscripcion=N''Acreditado'' AND (i.fecha_acreditacion IS NULL OR i.id_usuario_acreditacion IS NULL OR u.id_usuario IS NULL);');
IF COL_LENGTH(N'dbo.inscripcion',N'id_estudiante') IS NOT NULL AND COL_LENGTH(N'dbo.inscripcion',N'id_periodo') IS NOT NULL AND COL_LENGTH(N'dbo.inscripcion',N'estado_inscripcion') IS NOT NULL
 EXEC(N'SELECT N''Más de cuatro periodos acreditados (conservar historial)'' AS control,id_estudiante,COUNT(DISTINCT id_periodo) AS cantidad FROM dbo.inscripcion WHERE estado_inscripcion=N''Acreditado'' GROUP BY id_estudiante HAVING COUNT(DISTINCT id_periodo)>4;');
SELECT v.nombre, CASE WHEN t.object_id IS NULL THEN N'FALTA (esperado antes de migrar)' WHEN t.is_disabled=1 THEN N'DESHABILITADO' ELSE N'Activo' END AS estado
FROM (VALUES(N'TR_sgcc_metadatos_acreditacion_v20308'),(N'TR_sgcc_validacion_unica_v20308')) v(nombre) LEFT JOIN sys.triggers t ON t.object_id=OBJECT_ID(N'dbo.'+v.nombre);
SELECT OBJECT_NAME(c.object_id) AS tabla,c.name AS columna,t.name AS tipo,c.is_nullable FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id IN(OBJECT_ID(N'dbo.sgcc_asignacion_no_control'),OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre')) AND c.name=N'reintentar_desde';

-- V20.30.9: sin datos sensibles ni códigos de verificación.
IF COL_LENGTH(N'dbo.sgcc_regla_credito',N'id') IS NOT NULL AND COL_LENGTH(N'dbo.sgcc_regla_credito',N'misma_disciplina') IS NOT NULL
 EXEC(N'SELECT N''Regla institucional'' AS control,COUNT(*) AS filas,COUNT(misma_disciplina) AS reglas_definidas,MIN(id) AS clave_min FROM dbo.sgcc_regla_credito;');
IF COL_LENGTH(N'dbo.constancia',N'folio') IS NOT NULL AND COL_LENGTH(N'dbo.constancia',N'id_constancia') IS NOT NULL
 EXEC(N'SELECT N''Constancia sin folio'' AS control,id_constancia FROM dbo.constancia WHERE NULLIF(LTRIM(RTRIM(folio)),N'''') IS NULL;');
IF COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'estado_envio') IS NOT NULL AND COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'vence') IS NOT NULL
 EXEC(N'SELECT N''Desafios vigentes por estado'' AS control,estado_envio,COUNT(*) AS cantidad FROM dbo.sgcc_telefono_pendiente WHERE vence>SYSUTCDATETIME() GROUP BY estado_envio;');
SELECT name,is_disabled FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_regla_credito_singleton_v20309');

-- V20.30.10: M06/M08/M10, consultas de solo lectura.
IF COL_LENGTH(N'dbo.sgcc_revision_constancia_historica',N'id_constancia') IS NOT NULL
 EXEC(N'SELECT id_constancia,COUNT(*) AS revisiones FROM dbo.sgcc_revision_constancia_historica GROUP BY id_constancia HAVING COUNT(*)>1;');
IF COL_LENGTH(N'dbo.inscripcion',N'id_usuario_acreditacion') IS NOT NULL AND COL_LENGTH(N'dbo.usuario',N'id_usuario') IS NOT NULL
 EXEC(N'SELECT i.id_inscripcion,i.id_usuario_acreditacion FROM dbo.inscripcion i LEFT JOIN dbo.usuario u ON u.id_usuario=i.id_usuario_acreditacion WHERE i.id_usuario_acreditacion IS NOT NULL AND u.id_usuario IS NULL;');
IF COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'estado_envio') IS NOT NULL
 EXEC(N'SELECT estado_envio,COUNT(*) AS cantidad FROM dbo.sgcc_telefono_pendiente WHERE estado_envio IS NOT NULL AND estado_envio NOT IN(N''Reservado'',N''Aceptado'',N''Incierto'',N''Rechazado'') GROUP BY estado_envio;');
SELECT name,definition,is_disabled,is_not_trusted FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N'dbo.sgcc_telefono_pendiente') AND name=N'CK_sgcc_sms_estado_v20309';
SELECT name,is_disabled,is_not_trusted,delete_referential_action_desc,update_referential_action_desc FROM sys.foreign_keys WHERE parent_object_id=OBJECT_ID(N'dbo.inscripcion') AND name=N'FK_sgcc_acreditacion_actor_v20310';

-- V20.30.11 | identidad estudiantil, grupos y definiciones de restricciones; no se corrige ni elimina ninguna fila.
IF COL_LENGTH(N'dbo.estudiante',N'id_usuario') IS NOT NULL AND COL_LENGTH(N'dbo.estudiante',N'numero_control') IS NOT NULL AND COL_LENGTH(N'dbo.empleado',N'id_usuario') IS NOT NULL AND COL_LENGTH(N'dbo.usuario',N'usuario_login') IS NOT NULL AND COL_LENGTH(N'dbo.rol',N'nombre_rol') IS NOT NULL
 EXEC(N'SELECT e.id_estudiante,e.id_usuario FROM dbo.estudiante e LEFT JOIN dbo.usuario u ON e.id_usuario=u.id_usuario LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE (e.id_usuario IS NOT NULL AND (u.id_usuario IS NULL OR r.nombre_rol IS NULL OR r.nombre_rol<>N''Estudiante'' OR u.usuario_login<>e.numero_control OR r.rol_activo<>1 OR EXISTS(SELECT 1 FROM dbo.empleado em WHERE em.id_usuario=e.id_usuario))) OR EXISTS(SELECT 1 FROM dbo.usuario ux LEFT JOIN dbo.rol rx ON rx.id_rol=ux.id_rol WHERE ux.usuario_login=e.numero_control AND (e.id_usuario IS NULL OR ux.id_usuario<>e.id_usuario OR rx.nombre_rol IS NULL OR rx.nombre_rol<>N''Estudiante''));');
IF COL_LENGTH(N'dbo.grupo',N'tipo_grupo') IS NOT NULL
 EXEC(N'SELECT id_grupo,tipo_grupo FROM dbo.grupo WHERE tipo_grupo IS NULL OR tipo_grupo NOT IN(N''Extraescolar'',N''Selectivo'');');
IF COL_LENGTH(N'dbo.grupo',N'id_empleado') IS NOT NULL AND COL_LENGTH(N'dbo.empleado',N'id_usuario') IS NOT NULL
 EXEC(N'SELECT g.id_grupo,g.id_empleado FROM dbo.grupo g WHERE g.id_empleado IS NOT NULL AND NOT EXISTS(SELECT 1 FROM dbo.empleado em JOIN dbo.usuario u ON u.id_usuario=em.id_usuario JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE em.id_empleado=g.id_empleado AND em.EstadoEmpleado=N''Activo'' AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N''Docente'' AND NOT EXISTS(SELECT 1 FROM dbo.estudiante es WHERE es.id_usuario=u.id_usuario));');
SELECT OBJECT_NAME(t.parent_id) AS tabla,t.name,t.is_disabled,OBJECT_DEFINITION(t.object_id) AS definicion FROM sys.triggers t WHERE t.name LIKE N'TR_sgcc_%' ORDER BY t.name;
SELECT OBJECT_NAME(parent_object_id) AS tabla,name,definition,is_disabled,is_not_trusted FROM sys.check_constraints WHERE name LIKE N'%sgcc%' ORDER BY name;

SELECT CASE WHEN COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'proveedor_sid')=34 THEN N'Existe' ELSE N'FALTA o incompatible' END AS proveedor_sid;
