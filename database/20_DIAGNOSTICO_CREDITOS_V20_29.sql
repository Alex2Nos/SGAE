-- Solo lectura. Ejecutar en SGCC_DB o SGCC_QA seleccionada en SSMS. No borra registros.
IF DB_NAME() NOT IN (N'SGCC_DB',N'SGCC_QA') THROW 52900,N'Selecciona la base SGCC correcta.',1;
SELECT id_estudiante,id_periodo,COUNT(*) AS inscripciones_vigentes
FROM dbo.inscripcion WHERE estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
GROUP BY id_estudiante,id_periodo HAVING COUNT(*)>1;
SELECT i.id_inscripcion,i.id_estudiante,i.id_periodo,i.estado_inscripcion
FROM dbo.inscripcion i JOIN (SELECT id_estudiante,id_periodo FROM dbo.inscripcion WHERE estado_inscripcion NOT IN(N'Cancelada',N'Rechazada') GROUP BY id_estudiante,id_periodo HAVING COUNT(*)>1) d ON d.id_estudiante=i.id_estudiante AND d.id_periodo=i.id_periodo
WHERE i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada') ORDER BY i.id_estudiante,i.id_periodo,i.id_inscripcion;
SELECT OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') AS padron,OBJECT_ID(N'dbo.sgcc_autoregistro_codigo',N'U') AS codigos,OBJECT_ID(N'dbo.sgcc_credito_extraescolar',N'U') AS creditos,OBJECT_ID(N'dbo.sgcc_credito_evidencia',N'U') AS evidencias;

-- V20.29.1: dependencias y coherencia académica (sin modificaciones).
SELECT v.nombre AS tabla,CASE WHEN OBJECT_ID(N'dbo.'+v.nombre,N'U') IS NULL THEN N'FALTA' ELSE N'OK' END AS estado
FROM (VALUES(N'sgcc_padron_aspirante'),(N'sgcc_autoregistro_codigo'),(N'sgcc_autoregistro_limite_ip'),(N'sgcc_revision_constancia_historica'),(N'sgcc_ventana_activacion'),(N'sgcc_codigo_activacion'),(N'sgcc_usuario_recuperacion'),(N'asistencia'),(N'calificacion_tarea'),(N'evaluacion_departamento')) v(nombre);
SELECT i.id_inscripcion,i.id_estudiante,i.id_grupo,i.id_periodo,g.id_periodo AS periodo_grupo,i.estado_inscripcion
FROM dbo.inscripcion i LEFT JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
WHERE g.id_grupo IS NULL OR i.id_periodo IS NULL OR g.id_periodo IS NULL OR i.id_periodo<>g.id_periodo OR i.estado_inscripcion IS NULL;
SELECT id_inscripcion,COUNT(*) AS calificaciones_finales FROM dbo.calificacion GROUP BY id_inscripcion HAVING COUNT(*)>1;
IF OBJECT_ID(N'dbo.sgcc_credito_extraescolar',N'U') IS NOT NULL AND OBJECT_ID(N'dbo.sgcc_credito_evidencia',N'U') IS NOT NULL
 EXEC(N'SELECT k.id_credito,k.id_estudiante,k.numero,COUNT(e.id_inscripcion) AS evidencias FROM dbo.sgcc_credito_extraescolar k LEFT JOIN dbo.sgcc_credito_evidencia e ON e.id_credito=k.id_credito GROUP BY k.id_credito,k.id_estudiante,k.numero HAVING COUNT(e.id_inscripcion)<>2;');
SELECT name,is_disabled FROM sys.triggers WHERE name LIKE N'TR_sgcc_credito_%' OR name LIKE N'TR_sgcc_%_v29';

-- Incidencia historica de recordatorios: mostrar los triggers reales sin alterarlos.
SELECT t.name,t.is_disabled,OBJECT_DEFINITION(t.object_id) AS definicion FROM sys.triggers t WHERE t.parent_id=OBJECT_ID(N'dbo.sgcc_notificacion');
