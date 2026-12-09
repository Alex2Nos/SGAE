/* UI5: excepciones de calendario, historial y avisos. Ejecutar sobre UI4.
   Incluye campos UI4 si faltan; no se alteran horarios ni expedientes existentes. */
USE [SGCC_DB];
GO
SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 IF DB_NAME()<>N'SGCC_DB' OR OBJECT_ID(N'dbo.periodo',N'U') IS NULL OR COL_LENGTH(N'dbo.grupo',N'cupo_liberado') IS NULL
    THROW 53200,N'Requiere SGCC_DB actualizado a V20.30.13.',1;
 -- UI4, aditivo e idempotente; así se necesita ejecutar un solo archivo.
 IF COL_LENGTH(N'dbo.periodo',N'fecha_cierre_inscripcion') IS NULL ALTER TABLE dbo.periodo ADD fecha_cierre_inscripcion date NULL;
 IF COL_LENGTH(N'dbo.periodo',N'fecha_limite_calificaciones') IS NULL ALTER TABLE dbo.periodo ADD fecha_limite_calificaciones date NULL;
 IF COL_LENGTH(N'dbo.periodo',N'cupo_liberado_inicial') IS NULL ALTER TABLE dbo.periodo ADD cupo_liberado_inicial int NULL;
 IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N'dbo.periodo') AND name=N'CK_sgcc_periodo_plazos_ui4')
  EXEC(N'ALTER TABLE dbo.periodo WITH CHECK ADD CONSTRAINT CK_sgcc_periodo_plazos_ui4 CHECK ((fecha_cierre_inscripcion IS NULL OR fecha_cierre_inscripcion<=fecha_fin) AND (fecha_limite_calificaciones IS NULL OR fecha_limite_calificaciones>=fecha_fin) AND (cupo_liberado_inicial IS NULL OR cupo_liberado_inicial BETWEEN 0 AND 5000));');
 IF OBJECT_ID(N'dbo.sgcc_ajuste_sesion',N'U') IS NULL
 BEGIN
  CREATE TABLE dbo.sgcc_ajuste_sesion(
    id_ajuste int IDENTITY(1,1) NOT NULL PRIMARY KEY,
    id_grupo int NOT NULL REFERENCES dbo.grupo(id_grupo),
    fecha date NOT NULL,
    tipo nvarchar(20) NOT NULL,
    hora_inicio time(0) NULL,
    hora_fin time(0) NULL,
    id_lugar int NULL REFERENCES dbo.lugar(id_lugar),
    motivo nvarchar(200) NOT NULL,
    horario_anterior nvarchar(180) NOT NULL,
    lote uniqueidentifier NOT NULL,
    actor int NOT NULL REFERENCES dbo.usuario(id_usuario),
    fecha_registro datetime2(0) NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_sgcc_ajuste_sesion CHECK ((tipo IN(N'SUSPENDIDA',N'HABITUAL') AND hora_inicio IS NULL AND hora_fin IS NULL AND id_lugar IS NULL) OR (tipo=N'PROGRAMADA' AND hora_inicio IS NOT NULL AND hora_fin IS NOT NULL AND id_lugar IS NOT NULL AND hora_inicio>= '07:00' AND hora_fin<='23:00' AND hora_fin>hora_inicio AND DATEDIFF(MINUTE,hora_inicio,hora_fin)<=480))
  );
  CREATE INDEX IX_sgcc_ajuste_grupo_fecha ON dbo.sgcc_ajuste_sesion(id_grupo,fecha,id_ajuste DESC);
 END;
 EXEC(N'CREATE OR ALTER VIEW dbo.sgcc_sesion_vigente AS
  SELECT id_ajuste,id_grupo,fecha,tipo,hora_inicio,hora_fin,id_lugar,motivo,lote,actor,fecha_registro
  FROM (SELECT a.*,ROW_NUMBER() OVER(PARTITION BY id_grupo,fecha ORDER BY id_ajuste DESC) AS rn FROM dbo.sgcc_ajuste_sesion a) x WHERE rn=1 AND tipo<>N''HABITUAL''');
 IF OBJECT_ID(N'dbo.sgcc_aviso_horario',N'U') IS NULL
 BEGIN
  /* Separado de avisos de eventos: no requiere id_evento y no altera sus triggers. */
  CREATE TABLE dbo.sgcc_aviso_horario(
   id_aviso int IDENTITY(1,1) NOT NULL PRIMARY KEY,
   id_estudiante int NOT NULL REFERENCES dbo.estudiante(id_estudiante),
   id_grupo int NOT NULL REFERENCES dbo.grupo(id_grupo),
   lote uniqueidentifier NOT NULL,
   mensaje nvarchar(300) NOT NULL,
   leida bit NOT NULL DEFAULT 0,
   fecha_creacion datetime2(0) NOT NULL DEFAULT SYSDATETIME(),
   CONSTRAINT UQ_sgcc_aviso_horario UNIQUE(id_estudiante,lote)
  );
 END;
 IF OBJECT_ID(N'dbo.sgcc_aviso_horario_docente',N'U') IS NULL
 BEGIN
  CREATE TABLE dbo.sgcc_aviso_horario_docente(
    id_aviso int IDENTITY(1,1) NOT NULL PRIMARY KEY,
    id_empleado int NOT NULL REFERENCES dbo.empleado(id_empleado),
    id_grupo int NOT NULL REFERENCES dbo.grupo(id_grupo),
    lote uniqueidentifier NOT NULL,
    mensaje nvarchar(300) NOT NULL,
    fecha_creacion datetime2(0) NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT UQ_sgcc_aviso_horario_docente UNIQUE(id_empleado,lote)
  );
 END;
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_asistencia_sesion_ui5 ON dbo.asistencia AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted a JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion JOIN dbo.sgcc_sesion_vigente v ON v.id_grupo=i.id_grupo AND v.fecha=CAST(a.fecha_clase AS date) WHERE v.tipo=N''SUSPENDIDA'')
    THROW 53201,N''La sesion fue suspendida o trasladada; no se permiten asistencias.'',1;
 END');
 COMMIT;
 SELECT N'ACTUALIZACION COMPLETADA' AS Resultado, DB_NAME() AS BaseDatos,N'20.30.13-UI5' AS Version;
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK;
 THROW;
END CATCH;
GO
