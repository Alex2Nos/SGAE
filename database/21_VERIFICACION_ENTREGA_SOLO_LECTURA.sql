-- SGCC V20.29.2 | Diagnóstico posterior a SQL 19. Solo lectura. Ejecutar en SSMS.
SET NOCOUNT ON;
IF DB_NAME() NOT IN(N'SGCC_DB',N'SGCC_QA') THROW 52900,N'Selecciona la base SGCC correcta.',1;
SELECT DB_NAME() AS base_real,CONVERT(nvarchar(128),SERVERPROPERTY('ProductVersion')) AS version_sql;
SELECT v.tabla,CASE WHEN OBJECT_ID(N'dbo.'+v.tabla,N'U') IS NULL THEN N'FALTA' ELSE N'OK' END AS estado
FROM (VALUES(N'estudiante'),(N'usuario'),(N'rol'),(N'grupo'),(N'periodo'),(N'inscripcion'),(N'actividad'),(N'calificacion'),(N'asistencia'),(N'constancia'),(N'sgcc_regla_credito'),(N'sgcc_credito_extraescolar'),(N'sgcc_credito_evidencia'),(N'sgcc_padron_aspirante'),(N'sgcc_autoregistro_codigo'),(N'sgcc_autoregistro_limite_ip'),(N'sgcc_ventana_activacion'),(N'sgcc_codigo_activacion'),(N'sgcc_usuario_recuperacion'),(N'sgcc_revision_constancia_historica'),(N'sgcc_permiso_usuario'),(N'sgcc_notificacion')) v(tabla);
SELECT name,is_unique,is_disabled,filter_definition FROM sys.indexes WHERE object_id=OBJECT_ID(N'dbo.inscripcion') AND name=N'UX_sgcc_inscripcion_periodo_v29';
SELECT v.nombre,CASE WHEN t.object_id IS NULL THEN N'FALTA' WHEN t.is_disabled=1 THEN N'DESHABILITADO' ELSE N'OK' END AS estado
FROM (VALUES(N'TR_sgcc_credito_proteger_inscripcion'),(N'TR_sgcc_credito_proteger_calificacion'),(N'TR_sgcc_credito_comprobar_evidencia'),(N'TR_sgcc_credito_evidencia_inmutable'),(N'TR_sgcc_credito_libro_inmutable'),(N'TR_sgcc_grupo_identidad_v29'),(N'TR_sgcc_inscripcion_integridad_v29'),(N'TR_sgcc_credito_proteger_asistencia'),(N'TR_sgcc_credito_proteger_tarea'),(N'TR_sgcc_credito_proteger_evaluacion'),(N'TR_sgcc_credito_proteger_constancia')) v(nombre)
LEFT JOIN sys.triggers t ON t.name=v.nombre;
SELECT COUNT(*) AS periodos_actuales,COALESCE(SUM(CASE WHEN periodo_activo=1 THEN 1 ELSE 0 END),0) AS actuales_activos FROM dbo.periodo WHERE periodo_actual=1;
SELECT id_estudiante,id_periodo,COUNT(*) AS inscripciones_vigentes FROM dbo.inscripcion WHERE estado_inscripcion NOT IN(N'Cancelada',N'Rechazada') GROUP BY id_estudiante,id_periodo HAVING COUNT(*)>1;
SELECT i.id_inscripcion,i.id_periodo,g.id_periodo AS periodo_grupo FROM dbo.inscripcion i LEFT JOIN dbo.grupo g ON g.id_grupo=i.id_grupo WHERE i.id_periodo IS NULL OR g.id_periodo IS NULL OR g.id_grupo IS NULL OR i.id_periodo<>g.id_periodo;
SELECT g.id_grupo,g.nombre_grupo,g.cupo_maximo,g.lugares_reservados,c.ocupados FROM dbo.grupo g CROSS APPLY(SELECT COUNT(*) AS ocupados FROM dbo.inscripcion i WHERE i.id_grupo=g.id_grupo AND i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')) c WHERE c.ocupados>g.cupo_maximo OR ISNULL(g.lugares_reservados,-1)<>c.ocupados;
SELECT id_inscripcion,COUNT(*) AS calificaciones FROM dbo.calificacion GROUP BY id_inscripcion HAVING COUNT(*)>1;
IF OBJECT_ID(N'dbo.sgcc_credito_extraescolar',N'U') IS NOT NULL AND OBJECT_ID(N'dbo.sgcc_credito_evidencia',N'U') IS NOT NULL
 EXEC(N'SELECT k.id_credito,k.id_estudiante,k.numero,COUNT(e.id_inscripcion) AS evidencias FROM dbo.sgcc_credito_extraescolar k LEFT JOIN dbo.sgcc_credito_evidencia e ON e.id_credito=k.id_credito GROUP BY k.id_credito,k.id_estudiante,k.numero HAVING COUNT(e.id_inscripcion)<>2;');
IF OBJECT_ID(N'dbo.sgcc_regla_credito',N'U') IS NOT NULL EXEC(N'SELECT id,misma_disciplina FROM dbo.sgcc_regla_credito WHERE id=1;');
IF OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NOT NULL EXEC(N'SELECT habilitado,fecha_inicio,fecha_fin FROM dbo.sgcc_ventana_activacion WHERE id_ventana=1;');
-- Para soporte: muestra definición de triggers de recordatorios, nunca los desactiva.
SELECT name,is_disabled,OBJECT_DEFINITION(object_id) AS definicion FROM sys.triggers WHERE parent_id=OBJECT_ID(N'dbo.sgcc_notificacion');
