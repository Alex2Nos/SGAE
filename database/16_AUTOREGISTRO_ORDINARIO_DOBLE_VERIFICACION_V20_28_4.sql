-- SGCC V20.28.4 — Inscripción ordinaria sin número de control, verificación doble.
-- Antes: respaldo .bak ACTUAL; ejecutar primero en SGCC_QA.
-- NO ejecuta USE [SGCC_DB]: el usuario debe seleccionar conscientemente la base correcta.
-- No borra registros ni cambia identificadores REG- anteriores.
SET XACT_ABORT ON;
SET NOCOUNT ON;
IF DB_NAME() NOT IN (N'SGCC_DB',N'SGCC_QA')
    THROW 52840,N'Selecciona SGCC_DB o SGCC_QA en SSMS antes de ejecutar este SQL.',1;
IF OBJECT_ID(N'dbo.sgcc_autoregistro_libre',N'U') IS NULL
    OR OBJECT_ID(N'dbo.sgcc_telefono_verificado',N'U') IS NULL
    OR COL_LENGTH(N'dbo.estudiante',N'telefono_internacional') IS NULL
    THROW 52841,N'Faltan SQL 10, SQL 13 o SQL 15. No se modificó nada.',1;
BEGIN TRY
 BEGIN TRANSACTION;
 IF COL_LENGTH(N'dbo.sgcc_autoregistro_libre',N'telefono') IS NULL
     ALTER TABLE dbo.sgcc_autoregistro_libre ADD telefono nvarchar(16) NULL;
 IF COL_LENGTH(N'dbo.sgcc_autoregistro_libre',N'codigo_sms_hmac') IS NULL
     ALTER TABLE dbo.sgcc_autoregistro_libre ADD codigo_sms_hmac varbinary(32) NULL;
 IF COL_LENGTH(N'dbo.sgcc_autoregistro_libre',N'intentos_sms') IS NULL
     ALTER TABLE dbo.sgcc_autoregistro_libre ADD intentos_sms tinyint NOT NULL
        CONSTRAINT DF_sgcc_libre_intentos_sms DEFAULT (0);
 -- Los registros antiguos pueden tener NULL; las solicitudes NUEVAS exigen ambos códigos.
 IF NOT EXISTS (SELECT 1 FROM sys.check_constraints
     WHERE name=N'CK_sgcc_libre_intentos_sms' AND parent_object_id=OBJECT_ID(N'dbo.sgcc_autoregistro_libre'))
     ALTER TABLE dbo.sgcc_autoregistro_libre ADD CONSTRAINT CK_sgcc_libre_intentos_sms
         CHECK (intentos_sms BETWEEN 0 AND 5);
 COMMIT TRANSACTION;
 PRINT N'SGCC V20.28.4: campos SMS instalados. No se modificaron alumnos, inscripciones ni NoControl.';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;
GO
SELECT DB_NAME() AS BaseActual,
 COL_LENGTH(N'dbo.sgcc_autoregistro_libre',N'telefono') AS BytesTelefono,
 COL_LENGTH(N'dbo.sgcc_autoregistro_libre',N'codigo_sms_hmac') AS BytesHashSms,
 COL_LENGTH(N'dbo.sgcc_autoregistro_libre',N'intentos_sms') AS BytesIntentosSms;
