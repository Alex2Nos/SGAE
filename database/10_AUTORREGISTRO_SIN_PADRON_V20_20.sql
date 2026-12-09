-- GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
-- ARCHIVO SQL: 10_AUTORREGISTRO_SIN_PADRON_V20_20.sql. ES UNA MIGRACIÓN DE LA BASE, NO UN TEXTO DE LA PÁGINA.
-- NO lo ejecutes para cambiar un botón, menú, título, color o columna visible.
-- Si el sistema ya tiene estas tablas, evita repetir migraciones sin verificar.
-- Antes de ejecutar sobre SQL Server, haz copia .bak y pruébalo en SGCC_QA.
-- Si aparece un error, NO borres las tablas oficiales para que vuelva a pasar.
-- Pide revisión de un compañero que conozca la base de datos.
-- SGCC V20.22 | MIGRACIÓN CONSERVADA: 10_AUTORREGISTRO_SIN_PADRON_V20_20.sql
-- NO confundir con código HTML. El frontend usa Controllers Java, que leen estas tablas.
-- Respaldar la base y validar dependencias ANTES de ejecutar. No ejecutar por abrir una pestaña.
/*
 SGCC V20.20 — NUEVO INGRESO SIN MATRÍCULA NI PADRÓN PREVIO
 Archivo: database/10_AUTORREGISTRO_SIN_PADRON_V20_20.sql
 Controlador: RegistroLibreController.java; servicio: RegistroLibreService.java
 Vista: static/vistas/acceso/index.html; JS: static/vistas/acceso/js/autoregistro.js
 Transición oficial: NoControlService.java. La identidad académica NO se verifica por SMTP.

 REQUISITOS: migraciones 06, 07 y 09 instaladas sobre SGCC_DB.
 Prueba primero en SGCC_QA y respalda antes de ejecutar en SGCC_DB.
 Es idempotente, no elimina alumnos ni cambia datos existentes.
*/
USE [SGCC_DB];
GO
SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    IF OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NULL
      OR OBJECT_ID(N'dbo.sgcc_autoregistro_limite_ip',N'U') IS NULL
      OR OBJECT_ID(N'dbo.sgcc_asignacion_no_control',N'U') IS NULL
      OR OBJECT_ID(N'dbo.estudiante',N'U') IS NULL
      OR OBJECT_ID(N'dbo.usuario',N'U') IS NULL
      THROW 52200,N'Faltan las migraciones 06, 07 o 09 de SGCC. No se hizo ningún cambio.',1;

    IF OBJECT_ID(N'dbo.sgcc_autoregistro_libre',N'U') IS NULL
    BEGIN
      CREATE TABLE dbo.sgcc_autoregistro_libre (
        correo nvarchar(180) NOT NULL CONSTRAINT PK_sgcc_autoregistro_libre PRIMARY KEY,
        nombres nvarchar(100) NOT NULL,
        apellido_paterno nvarchar(80) NULL,
        apellido_materno nvarchar(80) NULL,
        clave_carrera nvarchar(30) NULL,
        codigo_genero nvarchar(30) NULL,
        codigo_hmac varbinary(32) NOT NULL,
        intentos tinyint NOT NULL CONSTRAINT DF_sgcc_libre_intentos DEFAULT (0),
        envios_dia tinyint NOT NULL CONSTRAINT DF_sgcc_libre_envios DEFAULT (1),
        creado_en datetime2(0) NOT NULL,
        vence_en datetime2(0) NOT NULL,
        consumido bit NOT NULL CONSTRAINT DF_sgcc_libre_consumido DEFAULT (0),
        id_estudiante int NULL,
        identificador_provisional nvarchar(30) NOT NULL,
        CONSTRAINT CK_sgcc_libre_intentos CHECK (intentos BETWEEN 0 AND 5),
        CONSTRAINT CK_sgcc_libre_envios CHECK (envios_dia BETWEEN 1 AND 5),
        CONSTRAINT CK_sgcc_libre_vence CHECK (vence_en > creado_en),
        CONSTRAINT FK_sgcc_libre_estudiante FOREIGN KEY (id_estudiante) REFERENCES dbo.estudiante(id_estudiante),
        CONSTRAINT UQ_sgcc_libre_identificador UNIQUE (identificador_provisional)
      );
    END;

    /* Equivalencias oficiales separadas porque estos alumnos NO pertenecen al padrón previo.
       Una relación la carga exclusivamente Jefatura/Administrador desde CSV autorizado. */
    IF OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NULL
    BEGIN
      CREATE TABLE dbo.sgcc_asignacion_no_control_libre (
        identificador_provisional nvarchar(30) NOT NULL CONSTRAINT PK_sgcc_nc_libre PRIMARY KEY,
        no_control char(8) NOT NULL,
        estado nvarchar(12) NOT NULL CONSTRAINT DF_sgcc_nc_libre_estado DEFAULT (N'Pendiente'),
        detalle nvarchar(250) NULL,
        id_usuario_autorizo int NOT NULL,
        registrado_en datetime2(0) NOT NULL CONSTRAINT DF_sgcc_nc_libre_registro DEFAULT (SYSDATETIME()),
        aplicado_en datetime2(0) NULL,
        CONSTRAINT UQ_sgcc_nc_libre_control UNIQUE (no_control),
        CONSTRAINT FK_sgcc_nc_libre_origen FOREIGN KEY (identificador_provisional)
            REFERENCES dbo.sgcc_autoregistro_libre(identificador_provisional),
        CONSTRAINT FK_sgcc_nc_libre_autorizo FOREIGN KEY (id_usuario_autorizo)
            REFERENCES dbo.usuario(id_usuario),
        CONSTRAINT CK_sgcc_nc_libre_formato CHECK (LEN(no_control)=8 AND no_control NOT LIKE '%[^0-9]%'),
        CONSTRAINT CK_sgcc_nc_libre_estado CHECK (estado IN (N'Pendiente',N'Aplicado',N'Revision'))
      );
    END;
    COMMIT TRANSACTION;
    PRINT N'V20.20 — tablas de autoalta libre y cambio a NoControl instaladas; inscripción sigue cerrada si la ventana no está habilitada.';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT>0 ROLLBACK;
    THROW;
END CATCH;
GO
SELECT DB_NAME() AS base_actual,
 CASE WHEN OBJECT_ID(N'dbo.sgcc_autoregistro_libre',N'U') IS NOT NULL THEN N'EXISTE' ELSE N'FALTA' END AS solicitudes_sin_padron,
 CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NOT NULL THEN N'EXISTE' ELSE N'FALTA' END AS asignaciones_oficiales;
GO
