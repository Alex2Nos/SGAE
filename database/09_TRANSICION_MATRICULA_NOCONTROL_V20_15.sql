-- GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
-- ARCHIVO SQL: 09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql. ES UNA MIGRACIÓN DE LA BASE, NO UN TEXTO DE LA PÁGINA.
-- NO lo ejecutes para cambiar un botón, menú, título, color o columna visible.
-- Si el sistema ya tiene estas tablas, evita repetir migraciones sin verificar.
-- Antes de ejecutar sobre SQL Server, haz copia .bak y pruébalo en SGCC_QA.
-- Si aparece un error, NO borres las tablas oficiales para que vuelva a pasar.
-- Pide revisión de un compañero que conozca la base de datos.
-- SGCC V20.22 | MIGRACIÓN CONSERVADA: 09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql
-- NO confundir con código HTML. El frontend usa Controllers Java, que leen estas tablas.
-- Respaldar la base y validar dependencias ANTES de ejecutar. No ejecutar por abrir una pestaña.
-- SGCC V20.18 | Migración SQL documentada dentro del script: 09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql
-- Ejecutar únicamente después de respaldo y sobre la versión correcta de SGCC_DB/SGCC_QA.
-- No eliminar IF OBJECT_ID/COL_LENGTH ni GO: protegen migraciones existentes y lotes de SQL Server.
-- Revisa FKs, CHECK e índices antes de cambiar el esquema; la interfaz Java depende de ellos.
-- SGCC V20.16 | 09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql
-- Responsabilidad: Equivalencias NoControl; interfaces Administracion/Jefatura; Java: sgcc/modulos/matriculas/NoControlController.java.
-- Ubicacion SQL: database/09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql; documentacion: docs/00_LEEME_PRIMERO.md.
-- NO ejecutar sobre SGCC_DB sin respaldo ni prueba previa en SGCC_QA.
/* SGCC V20.15 | Transición matrícula provisional -> NoControl oficial.
   NO genera números oficiales: requiere relación validada y cargada por Jefatura o Administrador.
   No toca inscripciones, contraseñas, calificaciones ni constancias.
   Prueba primero en SGCC_QA y respalda SGCC_DB. */
USE [SGCC_DB];
GO
SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
    BEGIN TRANSACTION;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
    IF OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') IS NULL
       OR OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NULL
       OR OBJECT_ID(N'dbo.usuario',N'U') IS NULL
       OR OBJECT_ID(N'dbo.estudiante',N'U') IS NULL
       THROW 52150, N'Instala primero las migraciones SGCC V20.12 y V20.13.', 1;

    -- Distingue una ventana aún no abierta de un cierre explícito por Jefatura.
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
    IF COL_LENGTH(N'dbo.sgcc_ventana_activacion',N'cierre_confirmado_en') IS NULL
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
        ALTER TABLE dbo.sgcc_ventana_activacion ADD cierre_confirmado_en datetime2(0) NULL;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.

    IF OBJECT_ID(N'dbo.sgcc_asignacion_no_control',N'U') IS NULL
    BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
        CREATE TABLE dbo.sgcc_asignacion_no_control (
            matricula nvarchar(30) NOT NULL,
            no_control char(8) NOT NULL,
            estado nvarchar(12) NOT NULL CONSTRAINT DF_sgcc_nc_estado DEFAULT(N'Pendiente'),
            detalle nvarchar(250) NULL,
            id_usuario_autorizo int NOT NULL,
            registrado_en datetime2(0) NOT NULL CONSTRAINT DF_sgcc_nc_fecha DEFAULT(SYSDATETIME()),
            aplicado_en datetime2(0) NULL,
            CONSTRAINT PK_sgcc_asignacion_no_control PRIMARY KEY(matricula),
            CONSTRAINT UQ_sgcc_asignacion_no_control UNIQUE(no_control),
            CONSTRAINT FK_sgcc_nc_padron FOREIGN KEY(matricula) REFERENCES dbo.sgcc_padron_aspirante(matricula),
            CONSTRAINT FK_sgcc_nc_autorizo FOREIGN KEY(id_usuario_autorizo) REFERENCES dbo.usuario(id_usuario),
            CONSTRAINT CK_sgcc_nc_formato CHECK (LEN(no_control)=8 AND no_control NOT LIKE '%[^0-9]%'),
            CONSTRAINT CK_sgcc_nc_estado CHECK (estado IN (N'Pendiente',N'Aplicado',N'Revision'))
        );
    END;
    COMMIT;
    PRINT 'Migración 09 de NoControl instalada o ya existente. No se alteraron matrículas ni cuentas.';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK;
    THROW;
END CATCH;
GO
SELECT DB_NAME() AS base_actual,
       CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control', N'U') IS NOT NULL THEN 'EXISTE' ELSE 'FALTA' END AS asignaciones;
GO
