-- SGCC V20.27 | DIAGNÓSTICO (SOLO LECTURA, no es una migración).
-- Abre SSMS con SGCC_QA seleccionada. Comprueba que NO estás en SGCC_DB.
-- NO ejecuta INSERT, UPDATE, DELETE, ALTER ni DROP.
SELECT DB_NAME() AS base_actual, SUSER_SNAME() AS usuario_actual, GETDATE() AS fecha_revision;
IF OBJECT_ID(N'dbo.estudiante',N'U') IS NOT NULL
    EXEC(N'SELECT COUNT_BIG(*) AS total_estudiantes FROM dbo.estudiante');
ELSE PRINT 'No existe dbo.estudiante: falta instalar el esquema base.';
IF OBJECT_ID(N'dbo.sgcc_plantel_destino',N'U') IS NOT NULL
    EXEC(N'SELECT COUNT_BIG(*) AS total_destinos_tecnm FROM dbo.sgcc_plantel_destino');
ELSE PRINT 'No existe dbo.sgcc_plantel_destino: revisar migración previa.';
IF OBJECT_ID(N'dbo.lugar',N'U') IS NOT NULL
    EXEC(N'SELECT COUNT_BIG(*) AS total_lugares FROM dbo.lugar');
ELSE PRINT 'No existe dbo.lugar: revisar esquema previo.';
