/* SGCC UI4: ejecutar despues de V20.30.13/UI3. No elimina registros.
   Los nuevos plazos quedan NULL hasta que Jefatura configure el periodo.
   No se alteran fechas ni cupos anteriores durante la instalación. */
USE [SGCC_DB];
GO
SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 IF DB_NAME()<>N'SGCC_DB' OR OBJECT_ID(N'dbo.periodo',N'U') IS NULL OR COL_LENGTH(N'dbo.grupo',N'cupo_liberado') IS NULL
  THROW 53040,N'Requiere SGCC_DB actualizado a V20.30.13.',1;
 IF COL_LENGTH(N'dbo.periodo',N'fecha_cierre_inscripcion') IS NULL
  ALTER TABLE dbo.periodo ADD fecha_cierre_inscripcion date NULL;
 IF COL_LENGTH(N'dbo.periodo',N'fecha_limite_calificaciones') IS NULL
  ALTER TABLE dbo.periodo ADD fecha_limite_calificaciones date NULL;
 IF COL_LENGTH(N'dbo.periodo',N'cupo_liberado_inicial') IS NULL
  ALTER TABLE dbo.periodo ADD cupo_liberado_inicial int NULL;
 IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N'dbo.periodo') AND name=N'CK_sgcc_periodo_plazos_ui4')
  EXEC(N'ALTER TABLE dbo.periodo WITH CHECK ADD CONSTRAINT CK_sgcc_periodo_plazos_ui4 CHECK ((fecha_cierre_inscripcion IS NULL OR fecha_cierre_inscripcion<=fecha_fin) AND (fecha_limite_calificaciones IS NULL OR fecha_limite_calificaciones>=fecha_fin) AND (cupo_liberado_inicial IS NULL OR cupo_liberado_inicial BETWEEN 0 AND 5000));');
 COMMIT TRANSACTION;
 SELECT N'ACTUALIZACION COMPLETADA' AS Resultado, DB_NAME() AS BaseDatos,N'20.30.13-UI4' AS Version;
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;
GO
