-- SGCC V20.30.11 | VERIFICACIÓN POSTERIOR DE SOLO LECTURA
-- Selecciona SGCC_DB. Si usas QA, cambia @Destino conscientemente.
DECLARE @Destino sysname=N'SGCC_DB';
IF DB_NAME()<>@Destino OR @Destino NOT IN(N'SGCC_DB',N'SGCC_QA') THROW 52900,N'Base incorrecta.',1;
SELECT DB_NAME() AS base, v.nombre, CASE WHEN t.object_id IS NULL THEN N'FALTA' WHEN t.is_disabled=1 THEN N'DESHABILITADO' WHEN t.parent_id<>OBJECT_ID(v.tabla) THEN N'TABLA INCORRECTA' ELSE N'ACTIVO' END AS estado
FROM (VALUES(N'TR_sgcc_identidad_inscripcion_v20311',N'dbo.inscripcion'),(N'TR_sgcc_docente_grupo_v20311',N'dbo.grupo'),(N'TR_sgcc_metadatos_acreditacion_v20308',N'dbo.inscripcion'),(N'TR_sgcc_validacion_unica_v20308',N'dbo.validacion_departamento')) v(nombre,tabla)
LEFT JOIN sys.triggers t ON t.object_id=OBJECT_ID(N'dbo.'+v.nombre);
SELECT c.name,t.name AS tipo,c.max_length,c.is_nullable FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.sgcc_telefono_pendiente') AND c.name IN(N'proveedor_sid',N'estado_envio');
SELECT name,is_disabled,is_not_trusted,definition FROM sys.check_constraints WHERE name=N'CK_sgcc_sms_estado_v20309';
SELECT name,is_disabled,is_not_trusted FROM sys.foreign_keys WHERE name=N'FK_sgcc_acreditacion_actor_v20310';
SELECT v.tabla,COALESCE(SUM(p.rows),0) AS filas FROM (VALUES(N'estudiante'),(N'usuario'),(N'empleado'),(N'actividad'),(N'grupo'),(N'inscripcion'),(N'asistencia'),(N'calificacion'),(N'constancia'),(N'inventario_articulo'),(N'sgcc_credito_extraescolar'),(N'sgcc_credito_evidencia')) v(tabla) LEFT JOIN sys.partitions p ON p.object_id=OBJECT_ID(N'dbo.'+v.tabla) AND p.index_id IN(0,1) GROUP BY v.tabla ORDER BY v.tabla;
-- Comparar conteos con respaldo; no es comprobación exhaustiva de integridad.
