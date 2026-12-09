-- UI13.25 | Actualizacion independiente. No reinstala SGCC_BD.
-- Crea unicidad por actividad, periodo, tipo y nombre. No renombra ningun grupo.
USE [SGCC_BD];
GO
SET XACT_ABORT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 DECLARE @lock int;
 EXEC @lock=sys.sp_getapplock @Resource=N'SGCC_HORARIOS_V20303',@LockMode=N'Exclusive',@LockOwner=N'Transaction',@LockTimeout=10000;
 IF @lock<0 THROW 51000,N'No se obtuvo bloqueo de horarios.',1;
 -- El esquema entregado no tiene unicidad anterior por actividad/periodo/nombre.
 -- Si una instancia fue personalizada, no eliminar indices o restricciones ajenos.
 IF EXISTS(SELECT 1 FROM sys.indexes i WHERE i.object_id=OBJECT_ID(N'dbo.grupo') AND i.is_unique=1 AND i.is_disabled=0 AND i.has_filter=0 AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=i.object_id AND ic.index_id=i.index_id AND ic.key_ordinal>0)=3 AND NOT EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=i.object_id AND ic.index_id=i.index_id AND ic.key_ordinal>0 AND c.name NOT IN(N'id_actividad',N'id_periodo',N'nombre_grupo'))) THROW 51001,N'Existe un indice unico anterior personalizado. Revisar antes de cambiarlo.',1;
 IF EXISTS(SELECT 1 FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) GROUP BY id_actividad,id_periodo,tipo_grupo,nombre_grupo HAVING COUNT(*)>1) THROW 51002,N'Existen nombres duplicados dentro de un mismo tipo. Revisar sin borrar registros.',1;
 IF NOT EXISTS(SELECT 1 FROM sys.indexes WHERE object_id=OBJECT_ID(N'dbo.grupo') AND name=N'UX_sgcc_grupo_nombre_tipo_ui1325')
  CREATE UNIQUE INDEX UX_sgcc_grupo_nombre_tipo_ui1325 ON dbo.grupo(id_actividad,id_periodo,tipo_grupo,nombre_grupo);
 COMMIT;
 SELECT N'Numeracion independiente por tipo' AS Resultado;
 SELECT tipo_grupo,COUNT(*) AS Grupos FROM dbo.grupo GROUP BY tipo_grupo;
END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK;
 THROW;
END CATCH;
GO
