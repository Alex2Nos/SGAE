/* UI13.14 — Ajustar SOLO las 19 actividades capturadas con 0 provisional.
   Ejecutar en SSMS después de respaldar SGCC_BD. No reinstala ni cambia tablas.
   Si un nombre no coincide, hay duplicados o un crédito distinto de 0/0.50,
   se cancela todo para revisión manual. Ejecutable de nuevo sin duplicar datos. */
USE [SGCC_BD];
GO
SET NOCOUNT ON;
SET XACT_ABORT ON;
IF DB_NAME() <> N'SGCC_BD' THROW 52981, N'Base de datos incorrecta.', 1;
IF @@TRANCOUNT <> 0 THROW 52981, N'Cierra primero la transacción abierta.', 1;
DECLARE @nombres TABLE (nombre nvarchar(120) PRIMARY KEY);
INSERT INTO @nombres(nombre) VALUES
(N'Activación física – Step Aeróbics'),(N'Ajedrez'),(N'Básquetbol femenil'),
(N'Básquetbol varonil'),(N'Béisbol'),(N'Fútbol Soccer femenil'),
(N'Fútbol Soccer varonil'),(N'Karate – Defensa personal'),(N'Sóftbol femenil'),
(N'Vóleibol femenil'),(N'Vóleibol varonil'),(N'Bailes modernos'),
(N'Banda de guerra'),(N'Comunicación digital'),(N'Danza folclórica'),
(N'Escolta'),(N'Fomento a la lectura'),(N'Música'),(N'Pintura');
BEGIN TRY
 BEGIN TRAN;
 -- Mantener identificadores y relaciones existentes; bloquear durante la revisión.
 DECLARE @coincidencias TABLE (id_actividad int PRIMARY KEY, nombre nvarchar(120), creditos decimal(5,2));
 INSERT INTO @coincidencias
 SELECT a.id_actividad,n.nombre,a.creditos
 FROM dbo.actividad a WITH (UPDLOCK,HOLDLOCK)
 JOIN @nombres n ON a.nombre_actividad COLLATE Modern_Spanish_CI_AS = n.nombre COLLATE Modern_Spanish_CI_AS;
 IF EXISTS (SELECT n.nombre FROM @nombres n LEFT JOIN @coincidencias c ON c.nombre=n.nombre GROUP BY n.nombre HAVING COUNT(c.id_actividad)<>1)
 BEGIN
  SELECT n.nombre AS nombre_esperado, COUNT(c.id_actividad) AS coincidencias FROM @nombres n LEFT JOIN @coincidencias c ON c.nombre=n.nombre GROUP BY n.nombre HAVING COUNT(c.id_actividad)<>1;
  THROW 52981,N'Hay nombres faltantes o duplicados. No se modificó ninguna actividad.',1;
 END;
 IF EXISTS (SELECT 1 FROM @coincidencias WHERE creditos NOT IN (0,0.50) OR creditos IS NULL)
 BEGIN
  SELECT * FROM @coincidencias WHERE creditos NOT IN (0,0.50) OR creditos IS NULL;
  THROW 52981,N'Hay créditos distintos de 0 y 0.50. Revisión manual; sin cambios.',1;
 END;
 UPDATE a SET a.creditos=0.50
 FROM dbo.actividad a JOIN @coincidencias c ON c.id_actividad=a.id_actividad
 WHERE a.creditos=0;
 DECLARE @actualizadas int=@@ROWCOUNT;
 COMMIT;
 SELECT @actualizadas AS actividades_actualizadas, 19 AS actividades_verificadas;
 SELECT a.id_actividad,a.nombre_actividad,a.creditos,a.estado_publicacion
 FROM dbo.actividad a JOIN @coincidencias c ON a.id_actividad=c.id_actividad ORDER BY a.nombre_actividad;
END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK;
 THROW;
END CATCH;
