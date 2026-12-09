-- SGCC V20.28 | 13_INCLUSION_MOVILIDAD.sql
-- INSTRUCCIONES: hacer respaldo .bak y probar primero en SGCC_QA.
-- NO tiene USE: se respeta la base de datos seleccionada en SSMS.
-- Para ejecutar: cambiar @confirmacion a N'APLICAR' y corroborar @baseEsperada.
-- Operación ADITIVA. No borra personas, inscripciones, constancias ni catálogos existentes.
SET NOCOUNT ON;
SET XACT_ABORT ON;
DECLARE @baseEsperada sysname = N'SGCC_QA';
DECLARE @confirmacion nvarchar(20) = N'NO';
IF DB_NAME() <> @baseEsperada
    THROW 50128, N'Base de datos incorrecta. Comprueba @baseEsperada y la base activa antes de seguir.', 1;
IF @confirmacion <> N'APLICAR'
    THROW 50129, N'Migración detenida. Tras respaldar y revisar, cambia @confirmacion a APLICAR.', 1;
IF OBJECT_ID(N'dbo.estudiante', N'U') IS NULL OR OBJECT_ID(N'dbo.genero_catalogo', N'U') IS NULL
    THROW 50130, N'Faltan estudiante o genero_catalogo. Aplica y valida las migraciones previas.', 1;
-- Prechequeo de compatibilidad de columnas: no eliminar ni ampliar columnas históricas a ciegas.
DECLARE @longitudGenero int = (
  SELECT CASE WHEN c.max_length=-1 THEN 1000
              WHEN ty.name IN ('nvarchar','nchar') THEN c.max_length/2 ELSE c.max_length END
  FROM sys.columns c JOIN sys.types ty ON ty.user_type_id=c.user_type_id
  WHERE c.object_id=OBJECT_ID(N'dbo.estudiante') AND c.name=N'id_genero'
);
IF @longitudGenero IS NULL OR @longitudGenero < 4
    THROW 50131, N'La columna estudiante.id_genero no admite el codigo OTRO. Revisar esquema sin eliminar restricciones.', 1;
DECLARE @longitudCatalogo int = (
  SELECT CASE WHEN c.max_length=-1 THEN 1000
              WHEN ty.name IN ('nvarchar','nchar') THEN c.max_length/2 ELSE c.max_length END
  FROM sys.columns c JOIN sys.types ty ON ty.user_type_id=c.user_type_id
  WHERE c.object_id=OBJECT_ID(N'dbo.genero_catalogo') AND c.name=N'codigo'
);
IF @longitudCatalogo IS NULL OR @longitudCatalogo < 4
    THROW 50132, N'La columna genero_catalogo.codigo no admite OTRO. Revisar el esquema real.', 1;
-- Revisar también restricciones CHECK existentes sobre id_genero si el motor rechaza una prueba en QA.
BEGIN TRY
  BEGIN TRANSACTION;
  -- Movilidad: cuatro atributos OPCIONALES; nunca alteran matrícula, claves foráneas o créditos.
  IF COL_LENGTH(N'dbo.estudiante',N'pais_nacionalidad') IS NULL
      ALTER TABLE dbo.estudiante ADD pais_nacionalidad nvarchar(2) NULL;
  IF COL_LENGTH(N'dbo.estudiante',N'idioma_comunicacion') IS NULL
      ALTER TABLE dbo.estudiante ADD idioma_comunicacion nvarchar(15) NULL;
  IF COL_LENGTH(N'dbo.estudiante',N'pronombres_trato') IS NULL
      ALTER TABLE dbo.estudiante ADD pronombres_trato nvarchar(20) NULL;
  IF COL_LENGTH(N'dbo.estudiante',N'telefono_internacional') IS NULL
      ALTER TABLE dbo.estudiante ADD telefono_internacional nvarchar(16) NULL;

  -- Ampliación del catálogo existente. NULL en estudiante.id_genero significa 'sin respuesta'.
  -- Evitar categorías forzadas: los códigos M/F históricos se conservan, no se actualizan.
  IF NOT EXISTS (SELECT 1 FROM dbo.genero_catalogo WITH(UPDLOCK,HOLDLOCK) WHERE codigo=N'NB')
      INSERT dbo.genero_catalogo(codigo,nombre,descripcion,activo)
      VALUES(N'NB',N'No binario',N'Opción voluntaria de identidad de género',1);
  IF NOT EXISTS (SELECT 1 FROM dbo.genero_catalogo WITH(UPDLOCK,HOLDLOCK) WHERE codigo=N'OTRO')
      INSERT dbo.genero_catalogo(codigo,nombre,descripcion,activo)
      VALUES(N'OTRO',N'Otra identidad de género',N'Opción voluntaria; el detalle personal no se recopila',1);
  COMMIT TRANSACTION;
END TRY
BEGIN CATCH
  IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
  THROW;
END CATCH;
SELECT codigo,nombre,activo FROM dbo.genero_catalogo WHERE codigo IN (N'NB',N'OTRO');
SELECT COLUMN_NAME,DATA_TYPE,CHARACTER_MAXIMUM_LENGTH,IS_NULLABLE
FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA='dbo' AND TABLE_NAME='estudiante'
 AND COLUMN_NAME IN ('pais_nacionalidad','idioma_comunicacion','pronombres_trato','telefono_internacional');

-- Diagnóstico solamente de lectura: restricciones CHECK que pueden limitar nuevos códigos.
SELECT cc.name AS restriccion, cc.definition
FROM sys.check_constraints cc
WHERE cc.parent_object_id IN (OBJECT_ID(N'dbo.estudiante'),OBJECT_ID(N'dbo.genero_catalogo'))
  AND cc.definition LIKE N'%genero%';
