-- V20.30: incremental, no reescribe datos históricos. Ejecutar después de SQL 19.
SET NOCOUNT ON;
SET XACT_ABORT ON;
IF DB_NAME() NOT IN(N'SGCC_DB',N'SGCC_QA') THROW 52900,N'Selecciona SGCC_DB o SGCC_QA.',1;
BEGIN TRY
 BEGIN TRANSACTION;
 IF OBJECT_ID(N'dbo.sgcc_credito_evidencia',N'U') IS NULL OR OBJECT_ID(N'dbo.validacion_departamento',N'U') IS NULL
    OR OBJECT_ID(N'dbo.sgcc_invitacion_excepcional',N'U') IS NULL OR OBJECT_ID(N'dbo.evaluacion_departamento',N'U') IS NULL
    OR OBJECT_ID(N'dbo.calificacion_tarea',N'U') IS NULL OR OBJECT_ID(N'dbo.asistencia',N'U') IS NULL
    THROW 52901,N'Aplica primero las migraciones previas y SQL 19.',1;
 IF COL_LENGTH(N'dbo.inscripcion',N'motivo_baja') IS NULL ALTER TABLE dbo.inscripcion ADD motivo_baja nvarchar(300) NULL;
 -- Una validación de admisión NO es acreditación académica. La barrera usa estado Acreditado.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_calificacion_v30 ON dbo.calificacion AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    THROW 52917,N''Actividad acreditada: no modificar resultados sin rectificación institucional.'',1;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.calificacion c WITH(UPDLOCK,HOLDLOCK) ON c.id_inscripcion=x.id_inscripcion GROUP BY x.id_inscripcion HAVING COUNT(DISTINCT c.id_calificacion)>1)
    THROW 52917,N''Calificación final duplicada; requiere revisión.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_tarea_v30 ON dbo.calificacion_tarea AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    THROW 52917,N''Actividad acreditada: no modificar resultados sin rectificación institucional.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_asistencia_v30 ON dbo.asistencia AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    THROW 52917,N''Actividad acreditada: no modificar resultados sin rectificación institucional.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_evaluacion_v30 ON dbo.evaluacion_departamento AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    THROW 52917,N''Actividad acreditada: no modificar resultados sin rectificación institucional.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_inscripcion_v30 ON dbo.inscripcion AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM deleted d LEFT JOIN inserted i ON i.id_inscripcion=d.id_inscripcion WHERE d.estado_inscripcion=N''Acreditado''
     AND (i.id_inscripcion IS NULL OR ISNULL(i.estado_inscripcion,N'''')<>N''Acreditado'' OR i.id_grupo<>d.id_grupo OR i.id_periodo<>d.id_periodo OR i.id_estudiante<>d.id_estudiante))
    THROW 52917,N''No se puede revertir una acreditación por el CRUD ordinario.'',1;
  -- Reinscribir después de cancelación sin participación es admisible; con resultados requiere revisión.
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion
     JOIN dbo.inscripcion previa WITH(UPDLOCK,HOLDLOCK) ON previa.id_estudiante=i.id_estudiante AND previa.id_periodo=i.id_periodo AND previa.id_inscripcion<>i.id_inscripcion
     WHERE i.estado_inscripcion NOT IN(N''Cancelada'',N''Rechazada'') AND (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''Cancelada'',N''Rechazada''))
       AND previa.estado_inscripcion IN(N''Cancelada'',N''Rechazada'')
       AND (EXISTS(SELECT 1 FROM dbo.asistencia a WHERE a.id_inscripcion=previa.id_inscripcion)
         OR EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=previa.id_inscripcion)
         OR EXISTS(SELECT 1 FROM dbo.calificacion_tarea t WHERE t.id_inscripcion=previa.id_inscripcion)
         OR EXISTS(SELECT 1 FROM dbo.evaluacion_departamento e WHERE e.id_inscripcion=previa.id_inscripcion)))
    THROW 52917,N''El estudiante ya participó en otra actividad de este semestre; requiere revisión.'',1;
 END;');
 COMMIT;
 PRINT N'V20.30 aplicada. Datos históricos conservados.';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK;
 THROW;
END CATCH;
