-- SGCC V20.28.7: diagnóstico del POST /api/jefe/datos/alumnos.
-- Ejecutar en SSMS conectado a Jess. SOLO LECTURA: no modifica tablas ni alumnos.
USE [SGCC_DB];
GO
SET NOCOUNT ON;
SELECT @@SERVERNAME AS servidor, DB_NAME() AS base_actual;
SELECT x.tabla, CASE WHEN OBJECT_ID(N'dbo.'+x.tabla,N'U') IS NULL THEN N'FALTA' ELSE N'OK' END AS estado
FROM (VALUES(N'estudiante'),(N'usuario'),(N'rol'),(N'auditoria'),(N'sgcc_usuario_recuperacion'),
(N'sgcc_invitacion_excepcional'),(N'sgcc_codigo_activacion'),(N'sgcc_telefono_verificado')) x(tabla);
SELECT OBJECT_NAME(c.object_id) AS tabla,c.name AS columna,TYPE_NAME(c.user_type_id) AS tipo,
 c.max_length AS bytes,c.is_nullable,c.is_identity,CASE WHEN c.default_object_id=0 THEN 0 ELSE 1 END AS tiene_default
FROM sys.columns c WHERE c.object_id IN(OBJECT_ID(N'dbo.estudiante'),OBJECT_ID(N'dbo.usuario'),
OBJECT_ID(N'dbo.sgcc_invitacion_excepcional'),OBJECT_ID(N'dbo.auditoria')) ORDER BY tabla,c.column_id;
SELECT OBJECT_NAME(parent_id) AS tabla,name AS trigger_nombre,is_disabled
FROM sys.triggers WHERE parent_id IN (OBJECT_ID(N'dbo.estudiante'),OBJECT_ID(N'dbo.usuario'),OBJECT_ID(N'dbo.auditoria'));
SELECT OBJECT_NAME(parent_object_id) AS tabla,name AS restriccion,is_disabled,is_not_trusted,definition
FROM sys.check_constraints WHERE parent_object_id IN(OBJECT_ID(N'dbo.estudiante'),OBJECT_ID(N'dbo.usuario'),OBJECT_ID(N'dbo.sgcc_invitacion_excepcional'));
IF COL_LENGTH(N'dbo.rol',N'nombre_rol') IS NOT NULL AND COL_LENGTH(N'dbo.rol',N'rol_activo') IS NOT NULL
 EXEC(N'SELECT COUNT(*) AS roles_estudiante_activos FROM dbo.rol WHERE nombre_rol=N''Estudiante'' AND rol_activo=1;');
