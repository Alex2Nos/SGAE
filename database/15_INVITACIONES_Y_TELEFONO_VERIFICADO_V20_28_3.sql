-- SGCC V20.28.3 | Ejecutar primero sobre una copia de SGCC_DB.
-- No contiene INSERT de alumnos ni modifica columnas académicas existentes.
-- Crear un respaldo .bak ANTES de ejecutar. No ejecutar sobre master.
USE [SGCC_DB];
GO
SET XACT_ABORT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 IF OBJECT_ID(N'dbo.sgcc_invitacion_excepcional',N'U') IS NULL
 BEGIN
  CREATE TABLE dbo.sgcc_invitacion_excepcional (
   id_estudiante int NOT NULL PRIMARY KEY REFERENCES dbo.estudiante(id_estudiante),
   id_usuario int NOT NULL UNIQUE REFERENCES dbo.usuario(id_usuario),
   correo nvarchar(254) NOT NULL,
   telefono nvarchar(16) NOT NULL,
   hash_token varbinary(32) NOT NULL,
   hash_correo varbinary(32) NOT NULL,
   hash_sms varbinary(32) NOT NULL,
   intentos_correo tinyint NOT NULL CONSTRAINT DF_sgcc_inv_intentos_correo DEFAULT 0,
   intentos_sms tinyint NOT NULL CONSTRAINT DF_sgcc_inv_intentos_sms DEFAULT 0,
   vence datetime2 NOT NULL,
   completado bit NOT NULL CONSTRAINT DF_sgcc_inv_completado DEFAULT 0,
   creado datetime2 NOT NULL CONSTRAINT DF_sgcc_inv_creado DEFAULT SYSUTCDATETIME(),
   ultimo_envio datetime2 NOT NULL CONSTRAINT DF_sgcc_inv_ultimo DEFAULT SYSUTCDATETIME()
  );
  CREATE INDEX IX_sgcc_inv_token ON dbo.sgcc_invitacion_excepcional(hash_token);
 END;
 IF OBJECT_ID(N'dbo.sgcc_telefono_pendiente',N'U') IS NULL
 BEGIN
  CREATE TABLE dbo.sgcc_telefono_pendiente (
   id_usuario int NOT NULL PRIMARY KEY REFERENCES dbo.usuario(id_usuario),
   telefono_nuevo nvarchar(16) NOT NULL,
   hash_sms varbinary(32) NOT NULL,
   intentos tinyint NOT NULL CONSTRAINT DF_sgcc_tel_intentos DEFAULT 0,
   vence datetime2 NOT NULL,
   solicitado datetime2 NOT NULL CONSTRAINT DF_sgcc_tel_solicitado DEFAULT SYSUTCDATETIME()
  );
 END;
 IF OBJECT_ID(N'dbo.sgcc_telefono_verificado',N'U') IS NULL
 BEGIN
  CREATE TABLE dbo.sgcc_telefono_verificado (
   id_usuario int NOT NULL PRIMARY KEY REFERENCES dbo.usuario(id_usuario),
   telefono nvarchar(16) NOT NULL,
   confirmado datetime2 NOT NULL CONSTRAINT DF_sgcc_tel_conf DEFAULT SYSUTCDATETIME()
  );
 END;
 COMMIT TRANSACTION;
 PRINT 'SGCC V20.28.3: tablas de verificación disponibles; no se alteraron expedientes.';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;
GO
