-- No modifica filas ni estructuras. Seleccionar SGCC_QA o SGCC_DB.
SET NOCOUNT ON;
SELECT DB_NAME() AS base_actual;
SELECT name,is_disabled,OBJECT_NAME(parent_id) AS tabla
FROM sys.triggers WHERE name LIKE N'TR_sgcc_validado_%_v30';
SELECT COL_LENGTH(N'dbo.inscripcion',N'motivo_baja') AS longitud_columna_motivo_baja;
SELECT id_inscripcion,COUNT_BIG(*) AS cantidad FROM dbo.calificacion GROUP BY id_inscripcion HAVING COUNT_BIG(*)>1;
SELECT id_inscripcion,fecha_clase,COUNT_BIG(*) AS cantidad FROM dbo.asistencia GROUP BY id_inscripcion,fecha_clase HAVING COUNT_BIG(*)>1;
SELECT id_inscripcion,id_evaluable,COUNT_BIG(*) AS cantidad FROM dbo.calificacion_tarea GROUP BY id_inscripcion,id_evaluable HAVING COUNT_BIG(*)>1;
SELECT id_estudiante,id_periodo,COUNT_BIG(*) AS cantidad FROM dbo.inscripcion WHERE estado_inscripcion NOT IN(N'Cancelada',N'Rechazada') GROUP BY id_estudiante,id_periodo HAVING COUNT_BIG(*)>1;
SELECT name,is_disabled,OBJECT_DEFINITION(object_id) AS definicion FROM sys.triggers WHERE parent_id=OBJECT_ID(N'dbo.sgcc_notificacion');
SELECT fk.name,OBJECT_NAME(fk.referenced_object_id) AS tabla_referida,pc.name AS columna_origen,rc.name AS columna_referida
FROM sys.foreign_keys fk JOIN sys.foreign_key_columns fc ON fc.constraint_object_id=fk.object_id
JOIN sys.columns pc ON pc.object_id=fc.parent_object_id AND pc.column_id=fc.parent_column_id
JOIN sys.columns rc ON rc.object_id=fc.referenced_object_id AND rc.column_id=fc.referenced_column_id
WHERE fk.parent_object_id=OBJECT_ID(N'dbo.sgcc_notificacion');
