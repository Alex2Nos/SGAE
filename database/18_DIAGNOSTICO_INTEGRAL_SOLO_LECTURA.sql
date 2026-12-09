-- SGCC V20.28.8 | Diagnostico estructural. SOLO LECTURA.
-- Ejecutar en Jess, SSMS, con acceso a los metadatos de SGCC_DB.
-- No crea tablas, no elimina datos, no deshabilita triggers, no muestra contactos ni claves.
USE [SGCC_DB];
GO
SET NOCOUNT ON;
IF DB_NAME()<>N'SGCC_DB' THROW 52880,N'Base de datos incorrecta.',1;
SELECT @@SERVERNAME AS servidor,DB_NAME() AS base_actual;
SELECT x.tabla, CASE WHEN OBJECT_ID(N'dbo.'+x.tabla,N'U') IS NULL THEN N'FALTA' ELSE N'OK' END AS estado
FROM (VALUES(N'estudiante'),(N'usuario'),(N'rol'),(N'grupo'),(N'inscripcion'),(N'asistencia'),(N'calificacion'),(N'constancia'),(N'auditoria'),(N'actividad'),(N'lugar'),(N'inventario_prestamo'),(N'genero_catalogo'),(N'sgcc_usuario_recuperacion'),(N'sgcc_ventana_activacion'),(N'sgcc_autoregistro_libre'),(N'sgcc_asignacion_no_control_libre'),(N'sgcc_invitacion_excepcional'),(N'sgcc_codigo_activacion'),(N'sgcc_telefono_verificado')) x(tabla);
-- Tipos y longitudes: nvarchar usa dos bytes por carácter. -1 indica MAX.
SELECT OBJECT_NAME(c.object_id) AS tabla,c.name AS columna,TYPE_NAME(c.user_type_id) AS tipo,
 c.max_length AS bytes,c.is_nullable,c.is_identity,c.is_computed,CASE WHEN c.default_object_id=0 THEN 0 ELSE 1 END AS tiene_default
FROM sys.columns c JOIN sys.tables t ON t.object_id=c.object_id
WHERE SCHEMA_NAME(t.schema_id)=N'dbo' AND (t.name LIKE N'sgcc[_]%' OR t.name IN(N'estudiante',N'usuario',N'rol',N'inscripcion',N'grupo',N'genero_catalogo',N'auditoria')) ORDER BY tabla,c.column_id;
-- Un OUTPUT INSERTED directo puede fallar con error SQL Server 334 si hay triggers activos.
-- No desactivar los triggers para evitarlo: revisar y probar la consulta concreta.
SELECT OBJECT_SCHEMA_NAME(parent_id) AS esquema,OBJECT_NAME(parent_id) AS tabla,name AS trigger_nombre,is_disabled,is_instead_of_trigger
FROM sys.triggers WHERE parent_class=1 ORDER BY tabla,name;
SELECT OBJECT_NAME(parent_object_id) AS tabla,name AS restriccion,is_disabled,is_not_trusted,definition
FROM sys.check_constraints ORDER BY tabla,name;
SELECT OBJECT_NAME(parent_object_id) AS tabla,name AS clave_foranea,OBJECT_NAME(referenced_object_id) AS tabla_referenciada,is_disabled,is_not_trusted
FROM sys.foreign_keys ORDER BY tabla,name;
SELECT OBJECT_NAME(c.object_id) AS tabla,c.name AS columna_obligatoria_sin_default
FROM sys.columns c WHERE c.object_id=OBJECT_ID(N'dbo.estudiante') AND c.is_nullable=0 AND c.is_identity=0 AND c.is_computed=0 AND c.default_object_id=0 AND c.system_type_id<>189 ORDER BY c.column_id;
IF COL_LENGTH(N'dbo.rol',N'nombre_rol') IS NOT NULL AND COL_LENGTH(N'dbo.rol',N'rol_activo') IS NOT NULL
 EXEC(N'SELECT COUNT(*) AS roles_estudiante_activos FROM dbo.rol WHERE nombre_rol=N''Estudiante'' AND rol_activo=1;');
IF COL_LENGTH(N'dbo.estudiante',N'numero_control') IS NOT NULL
 EXEC(N'SELECT COUNT(*) AS total_alumnos, SUM(CASE WHEN numero_control LIKE N''REG-%'' THEN 1 ELSE 0 END) AS provisionales FROM dbo.estudiante;');
PRINT N'Diagnostico finalizado. No se modificaron registros.';
