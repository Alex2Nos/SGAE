-- SGCC V20.9 — Migración aditiva, idempotente, con transacción.
-- IMPRESCINDIBLE: respaldo .bak verificado y ejecutar primero en SGCC_QA.
-- Para SGCC_QA: sustituir USE [SGCC_DB] explícitamente antes de ejecutar.
-- No incluye un catálogo ficticio de 254 planteles: los nombres se incorporan desde una fuente oficial validada.
USE [SGCC_DB];
GO
SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 IF OBJECT_ID(N'dbo.lugar',N'U') IS NULL OR OBJECT_ID(N'dbo.inventario_detalle',N'U') IS NULL
     THROW 54001,N'Falta esquema previo de lugares/inventario: aplica primero las migraciones necesarias.',1;
 IF OBJECT_ID(N'dbo.sgcc_plantel_destino',N'U') IS NULL
 EXEC(N'CREATE TABLE dbo.sgcc_plantel_destino(
   id_plantel INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_sgcc_plantel_destino PRIMARY KEY,
   nombre_plantel NVARCHAR(160) NOT NULL,
   entidad_federativa NVARCHAR(40) NOT NULL,
   municipio NVARCHAR(100) NOT NULL,
   tipo_plantel NVARCHAR(40) NOT NULL,
   activo BIT NOT NULL CONSTRAINT DF_sgcc_plantel_activo DEFAULT(1),
   fecha_registro DATETIME2(0) NOT NULL CONSTRAINT DF_sgcc_plantel_fecha DEFAULT(SYSDATETIME()),
   CONSTRAINT CK_sgcc_plantel_tipo CHECK(tipo_plantel IN (N''TecNM'',N''Otro tecnológico'',N''Otra institución''))
 );');
 IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name=N'UX_sgcc_plantel_identidad'
                AND object_id=OBJECT_ID(N'dbo.sgcc_plantel_destino'))
 EXEC(N'CREATE UNIQUE INDEX UX_sgcc_plantel_identidad
    ON dbo.sgcc_plantel_destino(nombre_plantel,entidad_federativa,municipio);');
 IF COL_LENGTH(N'dbo.lugar',N'ambito_espacio') IS NULL
 EXEC(N'ALTER TABLE dbo.lugar ADD ambito_espacio NVARCHAR(10) NOT NULL
   CONSTRAINT DF_sgcc_lugar_ambito DEFAULT(N''Interno'');');
 IF COL_LENGTH(N'dbo.lugar',N'entidad_federativa') IS NULL
 EXEC(N'ALTER TABLE dbo.lugar ADD entidad_federativa NVARCHAR(40) NULL;');
 IF COL_LENGTH(N'dbo.lugar',N'municipio') IS NULL
 EXEC(N'ALTER TABLE dbo.lugar ADD municipio NVARCHAR(100) NULL;');
 IF COL_LENGTH(N'dbo.lugar',N'institucion') IS NULL
 EXEC(N'ALTER TABLE dbo.lugar ADD institucion NVARCHAR(160) NULL;');
 IF COL_LENGTH(N'dbo.lugar',N'direccion_externa') IS NULL
 EXEC(N'ALTER TABLE dbo.lugar ADD direccion_externa NVARCHAR(250) NULL;');
 IF COL_LENGTH(N'dbo.lugar',N'enlace_mapa') IS NULL
 EXEC(N'ALTER TABLE dbo.lugar ADD enlace_mapa NVARCHAR(500) NULL;');
 IF COL_LENGTH(N'dbo.lugar',N'id_plantel_destino') IS NULL
 EXEC(N'ALTER TABLE dbo.lugar ADD id_plantel_destino INT NULL;');
 IF NOT EXISTS(SELECT 1 FROM sys.foreign_keys WHERE name=N'FK_sgcc_lugar_plantel')
 EXEC(N'ALTER TABLE dbo.lugar WITH CHECK ADD CONSTRAINT FK_sgcc_lugar_plantel
   FOREIGN KEY(id_plantel_destino) REFERENCES dbo.sgcc_plantel_destino(id_plantel);');
 IF NOT EXISTS(SELECT 1 FROM sys.check_constraints WHERE name=N'CK_sgcc_lugar_ambito')
 EXEC(N'ALTER TABLE dbo.lugar WITH CHECK ADD CONSTRAINT CK_sgcc_lugar_ambito
   CHECK (ambito_espacio IN (N''Interno'',N''Externo''));');
 -- Datos anteriores se preservan como Interno. El personal revisará si existe alguna sede histórica externa.
 IF COL_LENGTH(N'dbo.inventario_detalle',N'piezas_otro_detalle') IS NULL
 EXEC(N'ALTER TABLE dbo.inventario_detalle ADD piezas_otro_detalle NVARCHAR(250) NULL;');
 -- No inventar el formato de los folios, ni cambiar las cantidades históricas.
 COMMIT TRANSACTION;
 PRINT N'SGCC V20.9: espacios, planteles y piezas instalados sin borrar datos.';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;
GO
SELECT COL_LENGTH(N'dbo.lugar',N'ambito_espacio') AS columna_ambito,
       COL_LENGTH(N'dbo.lugar',N'id_plantel_destino') AS columna_plantel,
       OBJECT_ID(N'dbo.sgcc_plantel_destino') AS tabla_planteles,
       COL_LENGTH(N'dbo.inventario_detalle',N'piezas_otro_detalle') AS columna_piezas;
GO
