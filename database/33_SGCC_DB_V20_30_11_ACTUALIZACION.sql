-- V20.30.11: selecciona la BD en SSMS, no se cambia de contexto.
DECLARE @Destino sysname=N'SGCC_DB'; -- Selecciona SGCC_DB en SSMS; cambiar solo para una copia QA autorizada.
IF DB_NAME()<>@Destino OR @Destino NOT IN(N'SGCC_QA',N'SGCC_DB') THROW 52900,N'La BD seleccionada no coincide con el destino autorizado.',1;
-- SGCC V20.29.2: ejecución incremental sobre la BD seleccionada. No cambia calificaciones ni constancias históricas.
-- SSMS: respaldar primero; probar en SGCC_QA. El destino se verifica antes de instalar.
IF @@TRANCOUNT<>0 THROW 52900,N'Cierra la transacción anterior antes de instalar SGCC.',1;
SET NOCOUNT ON;
SET XACT_ABORT ON;
SET ANSI_NULLS ON; SET QUOTED_IDENTIFIER ON; SET ANSI_PADDING ON;
SET ANSI_WARNINGS ON; SET CONCAT_NULL_YIELDS_NULL ON; SET ARITHABORT ON;
SET NUMERIC_ROUNDABORT OFF;
IF DB_NAME() NOT IN (N'SGCC_DB',N'SGCC_QA') THROW 52900,N'Selecciona SGCC_DB o SGCC_QA.',1;
-- V20.30.7 J02: diagnóstico bloqueante antes de cualquier DDL o DML.
-- No se elimina ni se elige ninguna fila histórica para resolver duplicados.
DECLARE @Faltan int;
SELECT @Faltan=COUNT(*) FROM (VALUES
 (N'inscripcion',N'id_inscripcion'),(N'inscripcion',N'id_estudiante'),(N'inscripcion',N'id_periodo'),(N'inscripcion',N'id_grupo'),(N'inscripcion',N'estado_inscripcion'),
 (N'grupo',N'id_grupo'),(N'grupo',N'id_periodo'),(N'usuario',N'id_usuario'),(N'usuario',N'contrasena_hash'),
 (N'sgcc_token_recuperacion',N'id_usuario'),(N'sgcc_token_recuperacion',N'tipo'),(N'sgcc_token_recuperacion',N'usado'),
 (N'sgcc_telefono_pendiente',N'id_usuario'),(N'sgcc_telefono_pendiente',N'telefono_nuevo'),(N'sgcc_telefono_pendiente',N'hash_sms'),(N'sgcc_telefono_pendiente',N'intentos'),(N'sgcc_telefono_pendiente',N'vence'),(N'sgcc_telefono_pendiente',N'solicitado'),
 (N'inventario_solicitud_prestamo',N'id_empleado'),(N'inventario_solicitud_prestamo',N'id_articulo'),(N'inventario_solicitud_prestamo',N'estado_solicitud'),
 (N'sgcc_revision_constancia_historica',N'id_inscripcion'),(N'sgcc_revision_constancia_historica',N'id_constancia'),(N'sgcc_revision_constancia_historica',N'fecha_emision'),
 (N'validacion_departamento',N'id_inscripcion'),(N'validacion_departamento',N'resultado'),(N'calificacion',N'id_inscripcion'),(N'calificacion',N'calificacion')
 ) v(tabla,columna) WHERE COL_LENGTH(N'dbo.'+v.tabla,v.columna) IS NULL;
IF @Faltan>0 THROW 52901,N'Faltan columnas prerrequisito. Ejecuta el diagnóstico de solo lectura; no se aplicaron cambios.',1;
-- V20.30.11: confirmar dependencias de las nuevas protecciones antes de DDL.
IF EXISTS(SELECT 1 FROM (VALUES
 (N'estudiante',N'id_estudiante'),(N'estudiante',N'id_usuario'),(N'estudiante',N'numero_control'),(N'estudiante',N'situacion_registro'),
 (N'usuario',N'id_usuario'),(N'usuario',N'usuario_login'),(N'usuario',N'id_rol'),(N'usuario',N'usuario_activo'),
 (N'rol',N'id_rol'),(N'rol',N'nombre_rol'),(N'rol',N'rol_activo'),
 (N'empleado',N'id_empleado'),(N'empleado',N'id_usuario'),(N'empleado',N'EstadoEmpleado'),
 (N'grupo',N'id_grupo'),(N'grupo',N'id_empleado'),(N'grupo',N'tipo_grupo'),(N'grupo',N'cupo_maximo')) v(tabla,columna)
 WHERE COL_LENGTH(N'dbo.'+v.tabla,v.columna) IS NULL)
 THROW 52919,N'Faltan columnas requeridas para proteger la identidad de estudiantes y docentes. Ejecuta el diagnóstico; no se aplicaron cambios.',1;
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
 IF (SELECT COUNT_BIG(*) FROM dbo.sgcc_regla_credito)<>1 OR NOT EXISTS(SELECT 1 FROM dbo.sgcc_regla_credito WHERE id=1 AND misma_disciplina IS NOT NULL)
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

 -- V20.30.6: ambas etapas permanecen en la misma transacción.
 IF OBJECT_ID(N'dbo.sgcc_credito_evidencia',N'U') IS NULL OR OBJECT_ID(N'dbo.validacion_departamento',N'U') IS NULL
    OR OBJECT_ID(N'dbo.sgcc_invitacion_excepcional',N'U') IS NULL OR OBJECT_ID(N'dbo.evaluacion_departamento',N'U') IS NULL
    OR OBJECT_ID(N'dbo.calificacion_tarea',N'U') IS NULL OR OBJECT_ID(N'dbo.asistencia',N'U') IS NULL
    THROW 52901,N'Aplica primero las migraciones previas y SQL 19.',1;
 IF COL_LENGTH(N'dbo.inscripcion',N'motivo_baja') IS NULL ALTER TABLE dbo.inscripcion ADD motivo_baja nvarchar(300) NULL;
 -- Una validación de admisión NO es acreditación académica. La barrera usa estado Acreditado.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_calificacion_v30 ON dbo.calificacion AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    THROW 52917,N''Actividad acreditada: no modificar resultados sin rectificación institucional.'',1;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.calificacion c WITH(UPDLOCK,HOLDLOCK) ON c.id_inscripcion=x.id_inscripcion GROUP BY x.id_inscripcion HAVING COUNT(DISTINCT c.id_calificacion)>1)
    THROW 52917,N''Calificación final duplicada; requiere revisión.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_tarea_v30 ON dbo.calificacion_tarea AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    THROW 52917,N''Actividad acreditada: no modificar resultados sin rectificación institucional.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_asistencia_v30 ON dbo.asistencia AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    THROW 52917,N''Actividad acreditada: no modificar resultados sin rectificación institucional.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_evaluacion_v30 ON dbo.evaluacion_departamento AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'')
    THROW 52917,N''Actividad acreditada: no modificar resultados sin rectificación institucional.'',1;
 END;');
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_inscripcion_v30 ON dbo.inscripcion AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM deleted d LEFT JOIN inserted i ON i.id_inscripcion=d.id_inscripcion WHERE d.estado_inscripcion=N''Acreditado''
     AND (i.id_inscripcion IS NULL OR ISNULL(i.estado_inscripcion,N'''')<>N''Acreditado'' OR i.id_grupo<>d.id_grupo OR i.id_periodo<>d.id_periodo OR i.id_estudiante<>d.id_estudiante))
    THROW 52917,N''No se puede revertir una acreditación por el CRUD ordinario.'',1;
  -- Reinscribir después de cancelación sin participación es admisible; con resultados requiere revisión.
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion
     JOIN dbo.inscripcion previa WITH(UPDLOCK,HOLDLOCK) ON previa.id_estudiante=i.id_estudiante AND previa.id_periodo=i.id_periodo AND previa.id_inscripcion<>i.id_inscripcion
     WHERE i.estado_inscripcion NOT IN(N''Cancelada'',N''Rechazada'') AND (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''Cancelada'',N''Rechazada''))
       AND previa.estado_inscripcion IN(N''Cancelada'',N''Rechazada'')
       AND (EXISTS(SELECT 1 FROM dbo.asistencia a WHERE a.id_inscripcion=previa.id_inscripcion)
         OR EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=previa.id_inscripcion)
         OR EXISTS(SELECT 1 FROM dbo.calificacion_tarea t WHERE t.id_inscripcion=previa.id_inscripcion)
         OR EXISTS(SELECT 1 FROM dbo.evaluacion_departamento e WHERE e.id_inscripcion=previa.id_inscripcion)))
    THROW 52917,N''El estudiante ya participó en otra actividad de este semestre; requiere revisión.'',1;
 END;');
 -- V20.30.6: invalidación de desafíos anteriores en todas las rutas de contraseña.
 IF OBJECT_ID(N'dbo.sgcc_token_recuperacion',N'U') IS NULL OR OBJECT_ID(N'dbo.sgcc_telefono_pendiente',N'U') IS NULL THROW 52901,N'Faltan tablas de recuperación y teléfono.',1;
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_revocar_desafios_v20306 ON dbo.usuario AFTER UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF NOT UPDATE(contrasena_hash) RETURN;
  UPDATE t SET usado=1 FROM dbo.sgcc_token_recuperacion t JOIN inserted i ON i.id_usuario=t.id_usuario JOIN deleted d ON d.id_usuario=i.id_usuario WHERE i.contrasena_hash<>d.contrasena_hash AND t.tipo=N''RECUPERACION'' AND t.usado=0;
  DELETE t FROM dbo.sgcc_telefono_pendiente t JOIN inserted i ON i.id_usuario=t.id_usuario JOIN deleted d ON d.id_usuario=i.id_usuario WHERE i.contrasena_hash<>d.contrasena_hash;
 END;');
 IF COL_LENGTH(N'dbo.auditoria',N'actor_login') IS NULL ALTER TABLE dbo.auditoria ADD actor_login nvarchar(256) NULL;
 IF COL_LENGTH(N'dbo.auditoria',N'actor_rol') IS NULL ALTER TABLE dbo.auditoria ADD actor_rol nvarchar(100) NULL;
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_auditoria_actor_v20306 ON dbo.auditoria AFTER INSERT AS
 BEGIN
  SET NOCOUNT ON;
  UPDATE a SET actor_login=u.usuario_login,actor_rol=r.nombre_rol FROM dbo.auditoria a JOIN inserted i ON i.id_auditoria=a.id_auditoria LEFT JOIN dbo.usuario u ON u.id_usuario=i.id_usuario LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol;
 END;');
 -- No reconstruir el actor histórico por aproximación. Los registros anteriores permanecen NULL.
 -- F02: máximo una fila por cuenta; no persiste nombres arbitrarios de intentos anónimos.
 IF OBJECT_ID(N'dbo.sgcc_login_limite',N'U') IS NULL
  CREATE TABLE dbo.sgcc_login_limite(id_usuario int NOT NULL PRIMARY KEY REFERENCES dbo.usuario(id_usuario) ON DELETE CASCADE,fallidos int NOT NULL CHECK(fallidos>=0),bloqueado_hasta datetime2 NULL,caduca datetime2 NOT NULL);
 -- G06: proteger también en BD; si hay duplicados históricos, abortar sin elegir ni eliminar ninguno.
 IF OBJECT_ID(N'dbo.inventario_solicitud_prestamo',N'U') IS NULL THROW 52901,N'Falta la tabla de solicitudes de préstamo.',1;
 IF EXISTS(SELECT 1 FROM dbo.inventario_solicitud_prestamo WHERE estado_solicitud=N'Pendiente' GROUP BY id_empleado,id_articulo HAVING COUNT(*)>1)
  THROW 52906,N'Hay solicitudes de préstamo pendientes duplicadas. Conciliar antes de migrar; no se modificaron.',1;
 IF NOT EXISTS(SELECT 1 FROM sys.indexes WHERE object_id=OBJECT_ID(N'dbo.inventario_solicitud_prestamo') AND name=N'UX_sgcc_solicitud_pendiente_v20306')
  CREATE UNIQUE INDEX UX_sgcc_solicitud_pendiente_v20306 ON dbo.inventario_solicitud_prestamo(id_empleado,id_articulo) WHERE estado_solicitud=N'Pendiente';
 -- J03: no aceptar objetos homónimos incompatibles.
 IF NOT (NOT EXISTS(SELECT 1 FROM (VALUES (N'id_usuario',N'int',0),(N'fallidos',N'int',0),(N'bloqueado_hasta',N'datetime2',1),(N'caduca',N'datetime2',0)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.sgcc_login_limite') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo)) AND EXISTS(SELECT 1 FROM sys.indexes ix JOIN sys.index_columns ic ON ic.object_id=ix.object_id AND ic.index_id=ix.index_id JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ix.object_id=OBJECT_ID(N'dbo.sgcc_login_limite') AND ix.is_primary_key=1 AND ix.is_disabled=0 AND ic.key_ordinal=1 AND c.name=N'id_usuario' AND (SELECT COUNT(*) FROM sys.index_columns k WHERE k.object_id=ix.object_id AND k.index_id=ix.index_id AND k.key_ordinal>0)=1)) THROW 52904,N'La estructura de sgcc_login_limite no corresponde a SGCC.',1;
 IF NOT EXISTS(SELECT 1 FROM sys.indexes ix WHERE ix.object_id=OBJECT_ID(N'dbo.inventario_solicitud_prestamo')
 AND ix.name=N'UX_sgcc_solicitud_pendiente_v20306' AND ix.is_unique=1 AND ix.is_disabled=0 AND ix.is_hypothetical=0 AND ix.has_filter=1
 AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal>0)=2
 AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=1 AND c.name=N'id_empleado')
 AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=2 AND c.name=N'id_articulo')
 AND UPPER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(ix.filter_definition,N'[',N''),N']',N''),N'(',N''),N')',N''),N' ',N''))=N'ESTADO_SOLICITUD=N''PENDIENTE''') THROW 52904,N'El índice de solicitudes no cumple las condiciones de unicidad y filtro.',1;
 -- J08/E06: fechas y responsables de acreditación independientes; no reconstruir datos anteriores.
 IF COL_LENGTH(N'dbo.inscripcion',N'fecha_acreditacion') IS NULL ALTER TABLE dbo.inscripcion ADD fecha_acreditacion datetime2 NULL;
 IF COL_LENGTH(N'dbo.inscripcion',N'id_usuario_acreditacion') IS NULL ALTER TABLE dbo.inscripcion ADD id_usuario_acreditacion int NULL;
 IF NOT (NOT EXISTS(SELECT 1 FROM (VALUES (N'fecha_acreditacion',N'datetime2',1),(N'id_usuario_acreditacion',N'int',1)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.inscripcion') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo))) THROW 52904,N'Columnas de acreditación incompatibles.',1;
 -- J13: contador independiente del desafío; sin afectar teléfonos verificados.
 IF OBJECT_ID(N'dbo.sgcc_telefono_cuota',N'U') IS NULL
  CREATE TABLE dbo.sgcc_telefono_cuota(id_usuario int NOT NULL PRIMARY KEY REFERENCES dbo.usuario(id_usuario) ON DELETE CASCADE,dia date NOT NULL,envios int NOT NULL CHECK(envios BETWEEN 1 AND 5),ultimo datetime2 NOT NULL);
 IF NOT (NOT EXISTS(SELECT 1 FROM (VALUES (N'id_usuario',N'int',0),(N'dia',N'date',0),(N'envios',N'int',0),(N'ultimo',N'datetime2',0)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.sgcc_telefono_cuota') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo)) AND EXISTS(SELECT 1 FROM sys.indexes ix JOIN sys.index_columns ic ON ic.object_id=ix.object_id AND ic.index_id=ix.index_id JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ix.object_id=OBJECT_ID(N'dbo.sgcc_telefono_cuota') AND ix.is_primary_key=1 AND ix.is_disabled=0 AND ic.key_ordinal=1 AND c.name=N'id_usuario' AND (SELECT COUNT(*) FROM sys.index_columns k WHERE k.object_id=ix.object_id AND k.index_id=ix.index_id AND k.key_ordinal>0)=1)) THROW 52904,N'La estructura de sgcc_telefono_cuota no corresponde a SGCC.',1;
 -- H10: no modificar estados ni fechas anteriores; sólo agregar el calendario de próximos intentos.
 IF OBJECT_ID(N'dbo.sgcc_asignacion_no_control',N'U') IS NULL THROW 52901,N'Falta asignación NoControl.',1;
 IF COL_LENGTH(N'dbo.sgcc_asignacion_no_control',N'reintentar_desde') IS NULL ALTER TABLE dbo.sgcc_asignacion_no_control ADD reintentar_desde datetime2 NULL;
 IF OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NOT NULL AND COL_LENGTH(N'dbo.sgcc_asignacion_no_control_libre',N'reintentar_desde') IS NULL ALTER TABLE dbo.sgcc_asignacion_no_control_libre ADD reintentar_desde datetime2 NULL;
 -- K15: validar las columnas de reintento preexistentes, no convertir datos silenciosamente.
 IF EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id IN(OBJECT_ID(N'dbo.sgcc_asignacion_no_control'),OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre')) AND c.name=N'reintentar_desde' AND (t.name<>N'datetime2' OR c.is_nullable<>1)) THROW 52904,N'Columna reintentar_desde incompatible.',1;
 -- K16: proteger metadatos confirmados; no rellenar los NULL históricos por aproximación.
 -- L07: estado de entrega durable, sin almacenar códigos SMS en claro ni modificar solicitudes anteriores.
 IF COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'estado_envio') IS NULL ALTER TABLE dbo.sgcc_telefono_pendiente ADD estado_envio nvarchar(12) NULL;
 IF NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.sgcc_telefono_pendiente') AND c.name=N'estado_envio' AND t.name=N'nvarchar' AND c.max_length=24 AND c.is_nullable=1) THROW 52904,N'Estado de entrega SMS incompatible.',1;
 -- M10: reinstalar solamente la restricción propia con definición canónica; WITH CHECK verifica todas las filas.
 IF EXISTS(SELECT 1 FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N'dbo.sgcc_telefono_pendiente') AND name=N'CK_sgcc_sms_estado_v20309')
  ALTER TABLE dbo.sgcc_telefono_pendiente DROP CONSTRAINT CK_sgcc_sms_estado_v20309;
 EXEC(N'ALTER TABLE dbo.sgcc_telefono_pendiente WITH CHECK ADD CONSTRAINT CK_sgcc_sms_estado_v20309 CHECK(estado_envio IS NULL OR estado_envio IN(N''Reservado'',N''Aceptado'',N''Incierto'',N''Rechazado''))');
 -- M08: conservar el responsable existente. No inventar ni reasignar los huérfanos previos.
 EXEC(N'IF EXISTS(SELECT 1 FROM dbo.inscripcion i LEFT JOIN dbo.usuario u ON u.id_usuario=i.id_usuario_acreditacion WHERE i.id_usuario_acreditacion IS NOT NULL AND u.id_usuario IS NULL) THROW 52918,N''Existen responsables de acreditación huérfanos; conciliar antes de instalar.'',1;');
 IF EXISTS(SELECT 1 FROM sys.foreign_keys WHERE parent_object_id=OBJECT_ID(N'dbo.inscripcion') AND name=N'FK_sgcc_acreditacion_actor_v20310')
  ALTER TABLE dbo.inscripcion DROP CONSTRAINT FK_sgcc_acreditacion_actor_v20310;
 EXEC(N'ALTER TABLE dbo.inscripcion WITH CHECK ADD CONSTRAINT FK_sgcc_acreditacion_actor_v20310 FOREIGN KEY(id_usuario_acreditacion) REFERENCES dbo.usuario(id_usuario) ON DELETE NO ACTION ON UPDATE NO ACTION');
 -- L08: ningún relleno de metadatos históricos sin rectificación formal. Nuevas acreditaciones requieren actor real.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_metadatos_acreditacion_v20308 ON dbo.inscripcion AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM deleted d JOIN inserted i ON i.id_inscripcion=d.id_inscripcion WHERE d.estado_inscripcion=N''Acreditado'' AND (
   (d.fecha_acreditacion IS NOT NULL AND (i.fecha_acreditacion IS NULL OR i.fecha_acreditacion<>d.fecha_acreditacion)) OR
   (d.fecha_acreditacion IS NULL AND i.fecha_acreditacion IS NOT NULL) OR
   (d.id_usuario_acreditacion IS NOT NULL AND (i.id_usuario_acreditacion IS NULL OR i.id_usuario_acreditacion<>d.id_usuario_acreditacion)) OR
   (d.id_usuario_acreditacion IS NULL AND i.id_usuario_acreditacion IS NOT NULL)))
   THROW 52917,N''No modificar metadatos de acreditación históricos sin rectificación institucional.'',1;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion WHERE i.estado_inscripcion=N''Acreditado'' AND (d.id_inscripcion IS NULL OR d.estado_inscripcion<>N''Acreditado'') AND
   (i.fecha_acreditacion IS NULL OR i.id_usuario_acreditacion IS NULL OR NOT EXISTS(SELECT 1 FROM dbo.usuario u WHERE u.id_usuario=i.id_usuario_acreditacion)))
   THROW 52917,N''Una nueva acreditación requiere fecha y responsable existente.'',1;
 END;');
 -- L09: no permitir eliminar la única configuración institucional ni reemplazarla por otra clave.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_regla_credito_singleton_v20309 ON dbo.sgcc_regla_credito AFTER INSERT,UPDATE,DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF (SELECT COUNT_BIG(*) FROM dbo.sgcc_regla_credito WITH(UPDLOCK,HOLDLOCK))<>1 OR NOT EXISTS(SELECT 1 FROM dbo.sgcc_regla_credito WHERE id=1 AND misma_disciplina IS NOT NULL)
   THROW 52917,N''Debe conservarse una única regla institucional de créditos.'',1;
 END;');
 -- K04: impedir nuevas duplicidades sin borrar las preexistentes.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_validacion_unica_v20308 ON dbo.validacion_departamento AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM dbo.validacion_departamento v WITH(UPDLOCK,HOLDLOCK) JOIN (SELECT DISTINCT id_inscripcion FROM inserted) i ON i.id_inscripcion=v.id_inscripcion GROUP BY v.id_inscripcion HAVING COUNT_BIG(*)>1)
   THROW 52917,N''Validaciones departamentales duplicadas; requiere conciliación institucional.'',1;
 END;');
 -- N11: solo identificador del proveedor, no contenido del mensaje ni OTP en claro.
 IF COL_LENGTH(N'dbo.sgcc_telefono_pendiente',N'proveedor_sid') IS NULL ALTER TABLE dbo.sgcc_telefono_pendiente ADD proveedor_sid varchar(34) NULL;
 IF NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N'dbo.sgcc_telefono_pendiente') AND c.name=N'proveedor_sid' AND t.name=N'varchar' AND c.max_length=34 AND c.is_nullable=1) THROW 52904,N'Identificador de proveedor SMS incompatible.',1;
 -- V20.30.11 U01/U02/U03: nuevas inscripciones y reactivaciones deben corresponder a una identidad académica.
 -- Las filas históricas no se reescriben; los conflictos se localizan con el diagnóstico.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_identidad_inscripcion_v20311 ON dbo.inscripcion AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion
      LEFT JOIN dbo.estudiante e WITH(HOLDLOCK) ON e.id_estudiante=i.id_estudiante
      LEFT JOIN dbo.grupo g WITH(HOLDLOCK) ON g.id_grupo=i.id_grupo
      WHERE i.estado_inscripcion NOT IN(N''Cancelada'',N''Rechazada'') AND
       (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''Cancelada'',N''Rechazada'') OR d.id_grupo<>i.id_grupo OR d.id_estudiante<>i.id_estudiante)
       AND (e.id_estudiante IS NULL OR e.situacion_registro IS NULL OR e.situacion_registro<>N''Activo'' OR e.numero_control IS NULL OR LEN(e.numero_control)<>8 OR e.numero_control LIKE N''%[^0-9]%'' OR g.cupo_maximo IS NULL OR g.cupo_maximo<1 OR
         g.tipo_grupo IS NULL OR g.tipo_grupo NOT IN(N''Extraescolar'',N''Selectivo'') OR
         (e.id_usuario IS NOT NULL AND NOT EXISTS(SELECT 1 FROM dbo.usuario u WITH(HOLDLOCK) JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control AND r.nombre_rol=N''Estudiante'' AND r.rol_activo=1 AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WITH(HOLDLOCK) WHERE em.id_usuario=u.id_usuario) AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WITH(HOLDLOCK) WHERE x.id_usuario=u.id_usuario AND x.id_estudiante<>e.id_estudiante))) OR
         EXISTS(SELECT 1 FROM dbo.usuario u WITH(HOLDLOCK) LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=e.numero_control AND (e.id_usuario IS NULL OR u.id_usuario<>e.id_usuario OR r.nombre_rol IS NULL OR r.nombre_rol<>N''Estudiante''))))
    THROW 52919,N''Inscripción bloqueada: identidad académica o tipo de grupo incompatible.'',1;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
     WHERE (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''Cancelada'',N''Rechazada'')) AND i.estado_inscripcion NOT IN(N''Cancelada'',N''Rechazada'')
     AND ((g.tipo_grupo=N''Selectivo'' AND i.estado_inscripcion<>N''Pendiente'') OR (g.tipo_grupo=N''Extraescolar'' AND i.estado_inscripcion<>N''Inscrito'')))
    THROW 52919,N''Estado inicial incompatible con el tipo de grupo.'',1;
 END;');
 -- U01 recíproco: solo personal Docente activo puede recibir nuevas asignaciones de grupos.
 EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_docente_grupo_v20311 ON dbo.grupo AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_grupo=i.id_grupo
    WHERE i.id_empleado IS NOT NULL AND (d.id_grupo IS NULL OR d.id_empleado IS NULL OR d.id_empleado<>i.id_empleado)
    AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WITH(HOLDLOCK) JOIN dbo.usuario u WITH(HOLDLOCK) ON u.id_usuario=em.id_usuario JOIN dbo.rol r ON r.id_rol=u.id_rol
    WHERE em.id_empleado=i.id_empleado AND em.EstadoEmpleado=N''Activo'' AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N''Docente'' AND NOT EXISTS(SELECT 1 FROM dbo.estudiante es WHERE es.id_usuario=u.id_usuario)))
    THROW 52919,N''Solo puede asignarse un docente activo con cuenta Docente independiente.'',1;
 END;');
 -- N14: los objetos propios se recrean con definición canónica y deben quedar habilitados.
 ENABLE TRIGGER dbo.TR_sgcc_identidad_inscripcion_v20311 ON dbo.inscripcion;
 ENABLE TRIGGER dbo.TR_sgcc_docente_grupo_v20311 ON dbo.grupo;
 COMMIT;
 PRINT N'V20.30.11 aplicada. Datos históricos conservados.';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK;
 THROW;
END CATCH;
