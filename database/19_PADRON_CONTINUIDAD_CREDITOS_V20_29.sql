-- SGCC V20.29.2: ejecución incremental sobre la BD seleccionada. No cambia calificaciones ni constancias históricas.
-- SSMS: respaldar primero; probar en SGCC_QA. El archivo externo apunta a SGCC_DB.
SET NOCOUNT ON;
SET XACT_ABORT ON;
SET ANSI_NULLS ON; SET QUOTED_IDENTIFIER ON; SET ANSI_PADDING ON;
SET ANSI_WARNINGS ON; SET CONCAT_NULL_YIELDS_NULL ON; SET ARITHABORT ON;
SET NUMERIC_ROUNDABORT OFF;
IF DB_NAME() NOT IN (N'SGCC_DB',N'SGCC_QA') THROW 52900,N'Selecciona SGCC_DB o SGCC_QA.',1;
BEGIN TRY
 BEGIN TRANSACTION;
 IF OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') IS NULL OR OBJECT_ID(N'dbo.sgcc_autoregistro_codigo',N'U') IS NULL
   OR OBJECT_ID(N'dbo.sgcc_autoregistro_limite_ip',N'U') IS NULL
   THROW 52901,N'Falta migración 07 de padrón y códigos. No se aplicaron cambios.',1;
 -- V20.29.2: validar dependencias reales del portal antes de crear objetos.
 IF OBJECT_ID(N'dbo.sgcc_revision_constancia_historica',N'U') IS NULL
 OR OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NULL
 OR OBJECT_ID(N'dbo.sgcc_codigo_activacion',N'U') IS NULL
 OR OBJECT_ID(N'dbo.sgcc_usuario_recuperacion',N'U') IS NULL
 OR OBJECT_ID(N'dbo.asistencia',N'U') IS NULL
 OR OBJECT_ID(N'dbo.calificacion_tarea',N'U') IS NULL
 OR OBJECT_ID(N'dbo.evaluacion_departamento',N'U') IS NULL
 OR COL_LENGTH(N'dbo.estudiante',N'semestre_actual') IS NULL
 OR COL_LENGTH(N'dbo.estudiante',N'situacion_registro') IS NULL
 OR COL_LENGTH(N'dbo.sgcc_revision_constancia_historica',N'fecha_emision') IS NULL
   THROW 52901,N'Faltan dependencias previas (padrón, activación, NoControl o revisión histórica). Ejecuta el diagnóstico; no se aplicaron cambios.',1;
 IF EXISTS(SELECT 1 FROM dbo.inscripcion i LEFT JOIN dbo.grupo g ON g.id_grupo=i.id_grupo WHERE g.id_grupo IS NULL OR i.id_periodo IS NULL OR g.id_periodo IS NULL OR i.id_periodo<>g.id_periodo OR i.estado_inscripcion IS NULL)
   THROW 52903,N'Hay inscripciones con periodo incompatible, grupo faltante o estado nulo. Revisar sin borrar expedientes.',1;

 IF EXISTS(SELECT 1 FROM dbo.inscripcion WHERE estado_inscripcion<>N'Cancelada' AND estado_inscripcion<>N'Rechazada' GROUP BY id_estudiante,id_periodo HAVING COUNT(*)>1)
   THROW 52902,N'Hay inscripciones históricas duplicadas por alumno y periodo. Revisar antes de crear el índice; no borrar registros.',1;
 -- Última barrera incluso con solicitudes simultáneas o rutas administrativas antiguas.
 IF NOT EXISTS(SELECT 1 FROM sys.indexes WHERE object_id=OBJECT_ID(N'dbo.inscripcion') AND name=N'UX_sgcc_inscripcion_periodo_v29')
   CREATE UNIQUE INDEX UX_sgcc_inscripcion_periodo_v29 ON dbo.inscripcion(id_estudiante,id_periodo)
      WHERE estado_inscripcion<>N'Cancelada' AND estado_inscripcion<>N'Rechazada';
 -- V20.29.2: un nombre de índice existente no demuestra que protege el padrón.
 IF NOT EXISTS(SELECT 1 FROM sys.indexes ix WHERE ix.object_id=OBJECT_ID(N'dbo.inscripcion')
      AND ix.name=N'UX_sgcc_inscripcion_periodo_v29' AND ix.is_unique=1 AND ix.is_disabled=0 AND ix.has_filter=1
      AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal>0)=2
      AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
        WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=1 AND c.name=N'id_estudiante')
      AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
        WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=2 AND c.name=N'id_periodo')
      AND UPPER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(ix.filter_definition,N'[',N''),N']',N''),N'(',N''),N')',N''),N' ',N''))
        IN (N'ESTADO_INSCRIPCION<>N''CANCELADA''ANDESTADO_INSCRIPCION<>N''RECHAZADA''',N'ESTADO_INSCRIPCION<>N''RECHAZADA''ANDESTADO_INSCRIPCION<>N''CANCELADA'''))
   THROW 52904,N'El índice de inscripciones existente no cumple la protección esperada. Revisar su definición; no se borró ni reemplazó.',1;
 IF OBJECT_ID(N'dbo.sgcc_regla_credito',N'U') IS NULL
 BEGIN
   CREATE TABLE dbo.sgcc_regla_credito(id tinyint PRIMARY KEY CHECK(id=1), misma_disciplina bit NOT NULL, fecha_cambio datetime2 NOT NULL DEFAULT SYSUTCDATETIME(), modificado_por int NULL REFERENCES dbo.usuario(id_usuario));
   INSERT dbo.sgcc_regla_credito(id,misma_disciplina) VALUES(1,1);
 END;
 IF NOT EXISTS(SELECT 1 FROM dbo.sgcc_regla_credito WHERE id=1)
   THROW 52904,N'Falta la regla institucional de créditos. Recupera la configuración autorizada antes de continuar.',1;
 IF OBJECT_ID(N'dbo.sgcc_credito_extraescolar',N'U') IS NULL
 BEGIN
   CREATE TABLE dbo.sgcc_credito_extraescolar(
     id_credito int IDENTITY(1,1) PRIMARY KEY,
     id_estudiante int NOT NULL REFERENCES dbo.estudiante(id_estudiante),
     numero tinyint NOT NULL CHECK(numero IN (1,2)),
     folio nvarchar(100) NOT NULL UNIQUE,
     misma_disciplina bit NOT NULL,
     fecha_validacion datetime2 NOT NULL DEFAULT SYSUTCDATETIME(),
     validado_por int NOT NULL REFERENCES dbo.usuario(id_usuario),
     id_constancia_historica int NULL REFERENCES dbo.constancia(id_constancia),
     CONSTRAINT UQ_sgcc_credito_numero UNIQUE(id_estudiante,numero),
     CONSTRAINT UQ_sgcc_credito_estudiante UNIQUE(id_credito,id_estudiante)
   );
   CREATE UNIQUE INDEX UX_sgcc_credito_constancia_historica ON dbo.sgcc_credito_extraescolar(id_constancia_historica) WHERE id_constancia_historica IS NOT NULL;
 END;
 IF OBJECT_ID(N'dbo.sgcc_credito_evidencia',N'U') IS NULL
 BEGIN
   CREATE TABLE dbo.sgcc_credito_evidencia(
     id_credito int NOT NULL, id_estudiante int NOT NULL, posicion tinyint NOT NULL CHECK(posicion IN(1,2)),
     id_inscripcion int NOT NULL UNIQUE REFERENCES dbo.inscripcion(id_inscripcion),
     id_periodo int NOT NULL REFERENCES dbo.periodo(id_periodo),
     id_actividad int NOT NULL REFERENCES dbo.actividad(id_actividad),
     actividad nvarchar(250) NOT NULL, periodo nvarchar(100) NOT NULL, calificacion decimal(5,2) NOT NULL CHECK(calificacion BETWEEN 70 AND 100),
     CONSTRAINT PK_sgcc_credito_evidencia PRIMARY KEY(id_credito,posicion),
     CONSTRAINT FK_sgcc_credito_evidencia_estudiante FOREIGN KEY(id_credito,id_estudiante) REFERENCES dbo.sgcc_credito_extraescolar(id_credito,id_estudiante),
     CONSTRAINT UQ_sgcc_credito_evidencia_periodo UNIQUE(id_estudiante,id_periodo)
   );
 END;
 -- Protege evidencia ya validada, sin modificar ni deshabilitar los triggers anteriores.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_inscripcion ON dbo.inscripcion AFTER UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=d.id_inscripcion
     LEFT JOIN inserted i ON i.id_inscripcion=d.id_inscripcion
     WHERE i.id_inscripcion IS NULL OR i.id_estudiante<>d.id_estudiante OR i.id_grupo<>d.id_grupo
       OR i.id_periodo<>d.id_periodo OR ISNULL(i.estado_inscripcion,CHAR(0))<>ISNULL(d.estado_inscripcion,CHAR(0)))
     THROW 52910,N''La inscripción es evidencia de un crédito validado.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_calificacion ON dbo.calificacion AFTER INSERT, UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=d.id_inscripcion)
       OR EXISTS(SELECT 1 FROM inserted i JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=i.id_inscripcion)
     THROW 52911,N''La calificación es evidencia de un crédito validado.'',1;
 END;');
 -- Comprueba coincidencia de evidencias en la BD al insertarlas; conserva bloqueos hasta COMMIT.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_comprobar_evidencia ON dbo.sgcc_credito_evidencia AFTER INSERT AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted ev JOIN dbo.sgcc_credito_extraescolar k ON k.id_credito=ev.id_credito
     WHERE NOT EXISTS(SELECT 1 FROM dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK)
       JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.calificacion c WITH(UPDLOCK,HOLDLOCK) ON c.id_inscripcion=i.id_inscripcion
       WHERE i.id_inscripcion=ev.id_inscripcion AND i.id_estudiante=ev.id_estudiante
       AND i.id_periodo=ev.id_periodo AND g.id_actividad=ev.id_actividad
       AND i.estado_inscripcion=N''Acreditado'' AND c.calificacion=ev.calificacion AND c.calificacion BETWEEN 70 AND 100
       AND (SELECT COUNT(*) FROM dbo.calificacion c2 WITH(HOLDLOCK) WHERE c2.id_inscripcion=i.id_inscripcion)=1))
     THROW 52912,N''La evidencia no corresponde a una inscripción aprobada.'',1;
   IF EXISTS(SELECT 1 FROM inserted ev JOIN dbo.sgcc_credito_extraescolar k ON k.id_credito=ev.id_credito
     JOIN dbo.sgcc_credito_evidencia otra ON otra.id_credito=ev.id_credito AND otra.posicion<>ev.posicion
     WHERE k.misma_disciplina=1 AND otra.id_actividad<>ev.id_actividad)
     THROW 52912,N''La evidencia incumple la regla de disciplina.'',1;
 END;');
 -- V20.29.2: una evidencia confirmada no se edita ni se reutiliza.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_evidencia_inmutable ON dbo.sgcc_credito_evidencia AFTER UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM deleted) THROW 52913,N''La evidencia validada no se modifica ni se elimina.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_libro_inmutable ON dbo.sgcc_credito_extraescolar AFTER UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM deleted) THROW 52913,N''El crédito validado requiere un procedimiento institucional de rectificación.'',1;
 END;');
 -- No cambiar la identidad académica de un grupo que ya tiene historial.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_grupo_identidad_v29 ON dbo.grupo AFTER UPDATE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted i JOIN deleted d ON i.id_grupo=d.id_grupo
      WHERE (ISNULL(i.id_periodo,-1)<>ISNULL(d.id_periodo,-1) OR ISNULL(i.id_actividad,-1)<>ISNULL(d.id_actividad,-1) OR ISNULL(i.tipo_grupo,N'''')<>ISNULL(d.tipo_grupo,N''''))
       AND EXISTS(SELECT 1 FROM dbo.inscripcion x WITH(HOLDLOCK) WHERE x.id_grupo=d.id_grupo))
      THROW 52914,N''El grupo tiene historial; no se cambia su periodo, actividad o tipo.'',1;
 END;');
 -- Cubre rutas antiguas y operaciones directas: no trasladar notas a otra identidad.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_inscripcion_integridad_v29 ON dbo.inscripcion AFTER INSERT, UPDATE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN dbo.grupo g WITH(HOLDLOCK) ON g.id_grupo=i.id_grupo
       WHERE g.id_grupo IS NULL OR g.id_periodo IS NULL OR i.id_periodo IS NULL OR i.id_periodo<>g.id_periodo OR i.estado_inscripcion IS NULL)
     THROW 52914,N''El periodo de la inscripción no corresponde a su grupo.'',1;
   IF EXISTS(SELECT 1 FROM inserted i JOIN deleted d ON i.id_inscripcion=d.id_inscripcion WHERE i.id_estudiante<>d.id_estudiante OR i.id_periodo<>d.id_periodo)
     THROW 52914,N''No se puede reasignar la identidad académica de una inscripción.'',1;
   IF EXISTS(SELECT 1 FROM inserted i JOIN deleted d ON i.id_inscripcion=d.id_inscripcion
      JOIN dbo.grupo ga ON ga.id_grupo=d.id_grupo JOIN dbo.grupo gn ON gn.id_grupo=i.id_grupo
      WHERE i.id_grupo<>d.id_grupo AND (ga.id_actividad<>gn.id_actividad OR ISNULL(ga.tipo_grupo,N'''')<>ISNULL(gn.tipo_grupo,N'''')
       OR EXISTS(SELECT 1 FROM dbo.asistencia a WHERE a.id_inscripcion=d.id_inscripcion)
       OR EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=d.id_inscripcion)
       OR EXISTS(SELECT 1 FROM dbo.evaluacion_departamento ev WHERE ev.id_inscripcion=d.id_inscripcion)
       OR EXISTS(SELECT 1 FROM dbo.calificacion_tarea ct WHERE ct.id_inscripcion=d.id_inscripcion)))
     THROW 52914,N''El cambio de grupo requiere misma actividad y ningún resultado registrado; revisar con Jefatura.'',1;
 END;');
 -- Proteger asistencia y evaluación después de acreditación del crédito.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_asistencia ON dbo.asistencia AFTER INSERT, UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted i JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=i.id_inscripcion)
    OR EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=d.id_inscripcion)
     THROW 52915,N''La asistencia pertenece a una evidencia de crédito validado.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_tarea ON dbo.calificacion_tarea AFTER INSERT, UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted i JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=i.id_inscripcion)
    OR EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=d.id_inscripcion)
     THROW 52915,N''La evaluación pertenece a una evidencia de crédito validado.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_evaluacion ON dbo.evaluacion_departamento AFTER INSERT, UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted i JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=i.id_inscripcion)
    OR EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=d.id_inscripcion)
     THROW 52915,N''La evaluación pertenece a una evidencia de crédito validado.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_constancia ON dbo.constancia AFTER UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_extraescolar k ON k.id_constancia_historica=d.id_constancia
     LEFT JOIN inserted i ON i.id_constancia=d.id_constancia
     WHERE i.id_constancia IS NULL OR i.id_estudiante<>d.id_estudiante OR i.id_actividad<>d.id_actividad
       OR ISNULL(i.folio,N'''')<>ISNULL(d.folio,N'''') OR ISNULL(i.creditos_otorgados,-1)<>ISNULL(d.creditos_otorgados,-1)
       OR i.estado_constancia=N''Cancelada'')
     THROW 52916,N''La constancia histórica vinculada no se cancela ni se cambia de identidad.'',1;
 END;');
 -- Comprobar libro existente (la actualización no inventa ni elimina evidencias).
 IF EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k LEFT JOIN dbo.sgcc_credito_evidencia e ON e.id_credito=k.id_credito GROUP BY k.id_credito HAVING COUNT(e.id_inscripcion)<>2)
    OR EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.numero=2 AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar p WHERE p.id_estudiante=k.id_estudiante AND p.numero=1))
   THROW 52903,N'El libro de créditos existente está incompleto. Se requiere revisión institucional.',1;
 IF EXISTS(SELECT 1 FROM dbo.sgcc_credito_evidencia ev JOIN dbo.sgcc_credito_extraescolar k ON k.id_credito=ev.id_credito
     LEFT JOIN dbo.inscripcion i ON i.id_inscripcion=ev.id_inscripcion
     LEFT JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
     WHERE i.id_inscripcion IS NULL OR i.id_estudiante<>ev.id_estudiante OR i.id_periodo<>ev.id_periodo OR g.id_actividad<>ev.id_actividad
       OR i.estado_inscripcion<>N'Acreditado' OR (SELECT COUNT(*) FROM dbo.calificacion c WHERE c.id_inscripcion=i.id_inscripcion)<>1
       OR NOT EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=i.id_inscripcion AND c.calificacion=ev.calificacion))
   THROW 52903,N'Hay evidencias históricas que no coinciden con su inscripción o calificación. Requieren revisión; no se modificaron.',1;
 IF EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k JOIN dbo.sgcc_credito_evidencia a ON a.id_credito=k.id_credito AND a.posicion=1
     JOIN dbo.sgcc_credito_evidencia b ON b.id_credito=k.id_credito AND b.posicion=2
     WHERE k.misma_disciplina=1 AND a.id_actividad<>b.id_actividad)
   THROW 52903,N'Hay créditos validados incompatibles con su regla histórica de disciplina. No se modificaron.',1;
 -- CREATE OR ALTER conserva el objeto; comprobar que los triggers protectores quedaron activos.
 IF EXISTS(SELECT 1 FROM sys.triggers WHERE name IN (N'TR_sgcc_credito_proteger_inscripcion',N'TR_sgcc_credito_proteger_calificacion',N'TR_sgcc_credito_comprobar_evidencia',N'TR_sgcc_credito_evidencia_inmutable',N'TR_sgcc_credito_libro_inmutable',N'TR_sgcc_grupo_identidad_v29',N'TR_sgcc_inscripcion_integridad_v29',N'TR_sgcc_credito_proteger_asistencia',N'TR_sgcc_credito_proteger_tarea',N'TR_sgcc_credito_proteger_evaluacion',N'TR_sgcc_credito_proteger_constancia') AND is_disabled=1)
   THROW 52904,N'Hay triggers protectores deshabilitados. Revisión DBA requerida.',1;

 COMMIT;
 PRINT N'SGCC V20.29.2: estructura de créditos e índice de inscripción instalados. No se alteraron expedientes históricos.';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK;
 THROW;
END CATCH;
