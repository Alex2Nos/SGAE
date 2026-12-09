-- Solo si se ejecuto el INSERT de 16 selectivos anterior a UI13.25.
-- Primero diagnostico. Solo cambia nombres de propuestas conocidas, sin inscripciones.
USE [SGCC_BD];
GO
SET XACT_ABORT ON;
DECLARE @Aplicar bit=0;
DECLARE @P TABLE(id_actividad int PRIMARY KEY, anterior nvarchar(80));
INSERT @P VALUES (2,N'D1'),(3,N'C1'),(4,N'D1'),(5,N'B1'),(6,N'B1'),(7,N'D1'),(8,N'D1'),(9,N'B1'),(10,N'C1'),(11,N'C1'),(12,N'C1'),(13,N'B1'),(14,N'B1'),(15,N'C1'),(16,N'B1'),(18,N'C1');
BEGIN TRY
 BEGIN TRANSACTION;
 DECLARE @lock int;
 EXEC @lock=sys.sp_getapplock @Resource=N'SGCC_HORARIOS_V20303',@LockMode=N'Exclusive',@LockOwner=N'Transaction',@LockTimeout=10000;
 IF @lock<0 THROW 51000,N'No se obtuvo bloqueo.',1;
 IF NOT EXISTS(SELECT 1 FROM sys.indexes WHERE object_id=OBJECT_ID(N'dbo.grupo') AND name=N'UX_sgcc_grupo_nombre_tipo_ui1325' AND is_unique=1 AND is_disabled=0) THROW 51001,N'Aplica primero migracion 43.',1;
 DECLARE @C TABLE(id_grupo int PRIMARY KEY, nombre nvarchar(80));
 INSERT @C SELECT g.id_grupo,g.nombre_grupo FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN @P v ON v.id_actividad=g.id_actividad AND v.anterior=g.nombre_grupo JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE p.periodo_actual=1 AND p.periodo_activo=1 AND p.fecha_inicio='20260824' AND p.fecha_fin='20261211' AND g.tipo_grupo=N'Selectivo' AND g.estado_grupo=N'Planeacion' AND g.lugares_reservados=0 AND NOT EXISTS(SELECT 1 FROM dbo.inscripcion i WHERE i.id_grupo=g.id_grupo) AND NOT EXISTS(SELECT 1 FROM dbo.grupo x WHERE x.id_periodo=g.id_periodo AND x.id_actividad=g.id_actividad AND x.tipo_grupo=g.tipo_grupo AND x.id_grupo<>g.id_grupo);
 SELECT a.nombre_actividad,c.id_grupo,c.nombre AS NombreAnterior,N'A1' AS NombrePropuesto FROM @C c JOIN dbo.grupo g ON g.id_grupo=c.id_grupo JOIN dbo.actividad a ON a.id_actividad=g.id_actividad;
 DECLARE @n int=0;
 IF @Aplicar=1 BEGIN
  UPDATE g SET nombre_grupo=N'A1' FROM dbo.grupo g JOIN @C c ON c.id_grupo=g.id_grupo;
  SET @n=@@ROWCOUNT;
 END;
 COMMIT;
 SELECT @Aplicar AS Aplicar,@n AS Renombrados;
END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK;
 THROW;
END CATCH;
GO
