-- SGCC V20.27.2: diagnóstico seguro, SOLO LECTURA.
-- NO incluye USE: ejecuta únicamente sobre la base seleccionada en SSMS.
-- No corrige ni altera tablas; nunca reemplaza un respaldo.
SELECT DB_NAME() AS base_seleccionada, @@SERVERNAME AS servidor, SYSTEM_USER AS usuario_actual;
IF DB_NAME() = N'SGCC_DB'
  PRINT 'ADVERTENCIA: estás consultando la base principal SGCC_DB. No ejecutes migraciones sin respaldo.';
IF OBJECT_ID(N'dbo.estudiante', 'U') IS NOT NULL
  EXEC(N'SELECT COUNT_BIG(*) AS total_estudiantes FROM dbo.estudiante');
ELSE PRINT 'Falta tabla estudiante.';
IF OBJECT_ID(N'dbo.lugar', 'U') IS NOT NULL
BEGIN
  IF COL_LENGTH(N'dbo.lugar',N'ambito_espacio') IS NOT NULL
     EXEC(N'SELECT COALESCE(ambito_espacio,N''Interno (antiguo)'') AS ambito, COUNT_BIG(*) AS total FROM dbo.lugar GROUP BY ambito_espacio');
  ELSE PRINT 'Falta columna lugar.ambito_espacio: revisar V20.26.';
END
ELSE PRINT 'Falta tabla lugar.';
GO
