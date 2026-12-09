-- GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
-- ARCHIVO SQL: 07_AUTOREGISTRO_CORREO_V20_13.sql. ES UNA MIGRACIÓN DE LA BASE, NO UN TEXTO DE LA PÁGINA.
-- NO lo ejecutes para cambiar un botón, menú, título, color o columna visible.
-- Si el sistema ya tiene estas tablas, evita repetir migraciones sin verificar.
-- Antes de ejecutar sobre SQL Server, haz copia .bak y pruébalo en SGCC_QA.
-- Si aparece un error, NO borres las tablas oficiales para que vuelva a pasar.
-- Pide revisión de un compañero que conozca la base de datos.
-- SGCC V20.22 | MIGRACIÓN CONSERVADA: 07_AUTOREGISTRO_CORREO_V20_13.sql
-- NO confundir con código HTML. El frontend usa Controllers Java, que leen estas tablas.
-- Respaldar la base y validar dependencias ANTES de ejecutar. No ejecutar por abrir una pestaña.
-- SGCC V20.18 | Migración SQL documentada dentro del script: 07_AUTOREGISTRO_CORREO_V20_13.sql
-- Ejecutar únicamente después de respaldo y sobre la versión correcta de SGCC_DB/SGCC_QA.
-- No eliminar IF OBJECT_ID/COL_LENGTH ni GO: protegen migraciones existentes y lotes de SQL Server.
-- Revisa FKs, CHECK e índices antes de cambiar el esquema; la interfaz Java depende de ellos.
-- SGCC V20.16 | 07_AUTOREGISTRO_CORREO_V20_13.sql
-- Responsabilidad: Padron institucional, tokens y limites; interfaz Acceso; Java: sgcc/modulos/autenticacion/AutorregistroController.java.
-- Ubicacion SQL: database/07_AUTOREGISTRO_CORREO_V20_13.sql; documentacion: docs/00_LEEME_PRIMERO.md.
-- NO ejecutar sobre SGCC_DB sin respaldo ni prueba previa en SGCC_QA.
/* SGCC V20.13 - Autorregistro por correo, SOLO para padron preautorizado.
   Requisitos: SGCC V20.12 / 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql.
   NO crea estudiantes, NO borra registros, NO habilita la ventana.
   Respalda la BD y prueba en SGCC_QA antes de aplicar en SGCC_DB. */
USE [SGCC_DB];
GO
SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
 BEGIN TRANSACTION;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
 IF OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NULL
     THROW 52001,N'Instala primero V20.12 (tabla sgcc_ventana_activacion).',1;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
 IF OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') IS NULL
 BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
     CREATE TABLE dbo.sgcc_padron_aspirante (
         matricula nvarchar(30) NOT NULL CONSTRAINT PK_sgcc_padron_aspirante PRIMARY KEY,
         nombres nvarchar(100) NOT NULL,
         apellido_paterno nvarchar(80) NULL,
         apellido_materno nvarchar(80) NULL,
         correo_autorizado nvarchar(180) NOT NULL,
         clave_carrera nvarchar(30) NULL,
         codigo_genero nvarchar(30) NULL,
         semestre_actual int NULL,
         id_turno int NULL,
         id_periodo_ingreso int NULL,
         habilitado bit NOT NULL CONSTRAINT DF_sgcc_padron_habilitado DEFAULT(1),
         id_estudiante int NULL,
         autorizado_por int NOT NULL,
         autorizado_en datetime2(0) NOT NULL CONSTRAINT DF_sgcc_padron_autorizado DEFAULT(SYSUTCDATETIME()),
         utilizado_en datetime2(0) NULL,
         CONSTRAINT CK_sgcc_padron_semestre CHECK(semestre_actual IS NULL OR semestre_actual BETWEEN 1 AND 12),
         CONSTRAINT FK_sgcc_padron_usuario FOREIGN KEY(autorizado_por) REFERENCES dbo.usuario(id_usuario),
         CONSTRAINT FK_sgcc_padron_estudiante FOREIGN KEY(id_estudiante) REFERENCES dbo.estudiante(id_estudiante),
         CONSTRAINT FK_sgcc_padron_turno FOREIGN KEY(id_turno) REFERENCES dbo.turno(id_turno),
         CONSTRAINT FK_sgcc_padron_periodo FOREIGN KEY(id_periodo_ingreso) REFERENCES dbo.periodo(id_periodo)
     );
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
     CREATE INDEX IX_sgcc_padron_correo ON dbo.sgcc_padron_aspirante(correo_autorizado);
 END;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
 IF OBJECT_ID(N'dbo.sgcc_autoregistro_codigo',N'U') IS NULL
 BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
     CREATE TABLE dbo.sgcc_autoregistro_codigo (
         matricula nvarchar(30) NOT NULL CONSTRAINT PK_sgcc_autoregistro_codigo PRIMARY KEY,
         correo nvarchar(180) NOT NULL,
         codigo_hmac varbinary(32) NOT NULL,
         intentos tinyint NOT NULL CONSTRAINT DF_sgcc_autoreg_intentos DEFAULT(0),
         envios_dia tinyint NOT NULL CONSTRAINT DF_sgcc_autoreg_envios DEFAULT(1),
         creado_en datetime2(0) NOT NULL,
         vence_en datetime2(0) NOT NULL,
         usado bit NOT NULL CONSTRAINT DF_sgcc_autoreg_usado DEFAULT(0),
         CONSTRAINT FK_sgcc_autoreg_padron FOREIGN KEY(matricula) REFERENCES dbo.sgcc_padron_aspirante(matricula),
         CONSTRAINT CK_sgcc_autoreg_intentos CHECK(intentos BETWEEN 0 AND 5),
         CONSTRAINT CK_sgcc_autoreg_envios CHECK(envios_dia BETWEEN 1 AND 5),
         CONSTRAINT CK_sgcc_autoreg_vence CHECK(vence_en>creado_en)
     );
 END;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
 IF OBJECT_ID(N'dbo.sgcc_autoregistro_limite_ip',N'U') IS NULL
 BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
     CREATE TABLE dbo.sgcc_autoregistro_limite_ip (
         ip_hmac varbinary(32) NOT NULL CONSTRAINT PK_sgcc_autoreg_limite PRIMARY KEY,
         inicio_hora datetime2(0) NOT NULL,
         solicitudes int NOT NULL CONSTRAINT DF_sgcc_autoreg_solicitudes DEFAULT(0)
     );
 END;
 COMMIT;
 PRINT 'V20.13 instalado. El padron comienza vacio; importa un CSV autorizado. La ventana NO se abre automaticamente.';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK;
 THROW;
END CATCH;
GO
SELECT DB_NAME() AS base_actual,
 CASE WHEN OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') IS NOT NULL THEN N'EXISTE' ELSE N'FALTA' END AS padron,
 CASE WHEN OBJECT_ID(N'dbo.sgcc_autoregistro_codigo',N'U') IS NOT NULL THEN N'EXISTE' ELSE N'FALTA' END AS codigos,
 CASE WHEN OBJECT_ID(N'dbo.sgcc_autoregistro_limite_ip',N'U') IS NOT NULL THEN N'EXISTE' ELSE N'FALTA' END AS limite_ip;
GO
