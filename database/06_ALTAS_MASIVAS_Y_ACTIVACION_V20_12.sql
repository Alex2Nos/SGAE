-- GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
-- ARCHIVO SQL: 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql. ES UNA MIGRACIÓN DE LA BASE, NO UN TEXTO DE LA PÁGINA.
-- NO lo ejecutes para cambiar un botón, menú, título, color o columna visible.
-- Si el sistema ya tiene estas tablas, evita repetir migraciones sin verificar.
-- Antes de ejecutar sobre SQL Server, haz copia .bak y pruébalo en SGCC_QA.
-- Si aparece un error, NO borres las tablas oficiales para que vuelva a pasar.
-- Pide revisión de un compañero que conozca la base de datos.
-- SGCC V20.22 | MIGRACIÓN CONSERVADA: 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql
-- NO confundir con código HTML. El frontend usa Controllers Java, que leen estas tablas.
-- Respaldar la base y validar dependencias ANTES de ejecutar. No ejecutar por abrir una pestaña.
-- SGCC V20.18 | Migración SQL documentada dentro del script: 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql
-- Ejecutar únicamente después de respaldo y sobre la versión correcta de SGCC_DB/SGCC_QA.
-- No eliminar IF OBJECT_ID/COL_LENGTH ni GO: protegen migraciones existentes y lotes de SQL Server.
-- Revisa FKs, CHECK e índices antes de cambiar el esquema; la interfaz Java depende de ellos.
-- SGCC V20.16 | 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql
-- Responsabilidad: Alta masiva, cuentas pendientes, ventana controlada; interfaces: Administracion/Jefatura; Java: sgcc/modulos/autenticacion/AltaMasivaController.java.
-- Ubicacion SQL: database/06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql; documentacion: docs/00_LEEME_PRIMERO.md.
-- NO ejecutar sobre SGCC_DB sin respaldo ni prueba previa en SGCC_QA.
/* SGCC V20.12 · Ejecutar una sola vez desde SSMS tras respaldar SGCC_DB.
   No elimina alumnos, cuentas ni inscripciones existentes. Se puede reejecutar.
   Una sola ventana controlada por Admin/Jefatura; los códigos SOLO se guardan como hash.
   Para ensayar con copia, sustituye USE [SGCC_DB] por USE [SGCC_QA]. */
USE [SGCC_DB];
GO
SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
    BEGIN TRANSACTION;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.

    IF OBJECT_ID(N'dbo.estudiante',N'U') IS NULL OR OBJECT_ID(N'dbo.usuario',N'U') IS NULL
       OR OBJECT_ID(N'dbo.rol',N'U') IS NULL OR OBJECT_ID(N'dbo.auditoria',N'U') IS NULL
       THROW 51001, N'Es necesario contar con el esquema SGCC_DB de V20.11 antes de aplicar V20.12.', 1;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.

    IF OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NULL
    BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
        CREATE TABLE dbo.sgcc_ventana_activacion (
            id_ventana tinyint NOT NULL CONSTRAINT PK_sgcc_ventana_activacion PRIMARY KEY,
            habilitado bit NOT NULL CONSTRAINT DF_sgcc_ventana_habilitado DEFAULT(0),
            fecha_inicio date NOT NULL,
            fecha_fin date NOT NULL,
            id_usuario_modifico int NULL,
            actualizado_en datetime2(0) NOT NULL CONSTRAINT DF_sgcc_ventana_fecha DEFAULT(SYSDATETIME()),
            CONSTRAINT CK_sgcc_ventana_unica CHECK(id_ventana=1),
            CONSTRAINT CK_sgcc_ventana_fechas CHECK(fecha_fin>=fecha_inicio),
            CONSTRAINT FK_sgcc_ventana_usuario FOREIGN KEY(id_usuario_modifico) REFERENCES dbo.usuario(id_usuario)
        );
    END;

    IF NOT EXISTS(SELECT 1 FROM dbo.sgcc_ventana_activacion WITH (UPDLOCK,HOLDLOCK) WHERE id_ventana=1)
        INSERT dbo.sgcc_ventana_activacion(id_ventana,habilitado,fecha_inicio,fecha_fin)
        VALUES(1,0,CONVERT(date,SYSDATETIME()),CONVERT(date,SYSDATETIME()));
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.

    IF OBJECT_ID(N'dbo.sgcc_codigo_activacion',N'U') IS NULL
    BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
        CREATE TABLE dbo.sgcc_codigo_activacion (
            id_usuario int NOT NULL CONSTRAINT PK_sgcc_codigo_activacion PRIMARY KEY,
            hash_codigo varbinary(32) NOT NULL,
            intentos smallint NOT NULL CONSTRAINT DF_sgcc_codigo_intentos DEFAULT(0),
            consumido bit NOT NULL CONSTRAINT DF_sgcc_codigo_consumido DEFAULT(0),
            emitido_en datetime2(0) NOT NULL,
            vence_en datetime2(0) NOT NULL,
            id_usuario_emisor int NOT NULL,
            CONSTRAINT CK_sgcc_codigo_intentos CHECK(intentos BETWEEN 0 AND 5),
            CONSTRAINT CK_sgcc_codigo_vencimiento CHECK(vence_en>emitido_en),
            CONSTRAINT FK_sgcc_codigo_usuario FOREIGN KEY(id_usuario) REFERENCES dbo.usuario(id_usuario),
            CONSTRAINT FK_sgcc_codigo_emisor FOREIGN KEY(id_usuario_emisor) REFERENCES dbo.usuario(id_usuario)
        );
    END;

    COMMIT TRANSACTION;
    PRINT 'SGCC V20.12: migración instalada o ya existente. La ventana queda cerrada por defecto.';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;
GO
SELECT DB_NAME() AS base_actual,
       CASE WHEN OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NOT NULL THEN N'EXISTE' ELSE N'FALTA' END AS ventana,
       CASE WHEN OBJECT_ID(N'dbo.sgcc_codigo_activacion',N'U') IS NOT NULL THEN N'EXISTE' ELSE N'FALTA' END AS codigos;
GO
