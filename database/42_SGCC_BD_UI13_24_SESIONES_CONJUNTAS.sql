-- UI13.24: aplicar una sola vez (se puede repetir sin duplicar datos). No publica grupos.
USE [SGCC_BD];
GO
SET XACT_ABORT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 IF DB_NAME()<>N'SGCC_BD' THROW 52993,N'Base de datos incorrecta.',1;
 IF OBJECT_ID(N'dbo.grupo',N'U') IS NULL THROW 52993,N'No existe dbo.grupo.',1;
 IF COL_LENGTH(N'dbo.grupo',N'sesion_conjunta') IS NULL
  ALTER TABLE dbo.grupo ADD sesion_conjunta bit NOT NULL CONSTRAINT DF_sgcc_grupo_sesion_conjunta DEFAULT(0) WITH VALUES;
 EXEC sys.sp_executesql N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_sesion_conjunta_ui1324 ON dbo.grupo AFTER INSERT,UPDATE AS
BEGIN
 SET NOCOUNT ON;
 -- Solo se revisan activaciones o cambios reales de reservas. Planeacion sigue siendo una propuesta.
 SELECT i.id_grupo,i.id_periodo INTO #sc_cambio FROM inserted i LEFT JOIN deleted d ON d.id_grupo=i.id_grupo
 JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
 WHERE i.estado_grupo=N''Activo'' AND p.periodo_actual=1 AND p.periodo_activo=1
 AND (d.id_grupo IS NULL OR EXISTS(SELECT i.estado_grupo,i.id_periodo,i.id_actividad,i.id_lugar,i.id_empleado,i.horario_texto,i.cupo_maximo,i.sesion_conjunta
 EXCEPT SELECT d.estado_grupo,d.id_periodo,d.id_actividad,d.id_lugar,d.id_empleado,d.horario_texto,d.cupo_maximo,d.sesion_conjunta));
 IF NOT EXISTS(SELECT 1 FROM #sc_cambio) RETURN;
 DECLARE @bloqueo int;
 EXEC @bloqueo=sys.sp_getapplock @Resource=N''SGCC_HORARIOS_V20303'',@LockMode=N''Exclusive'',@LockOwner=N''Transaction'',@LockTimeout=5000;
 IF @bloqueo<0 THROW 52993,N''Otro cambio de horario está en curso.'',1;
 SELECT g.id_grupo,g.id_periodo,g.id_lugar,g.id_empleado,g.horario_texto,g.cupo_maximo,g.sesion_conjunta,l.capacidad,
  CASE WHEN c.nombre_categoria COLLATE Latin1_General_100_CI_AI IN(N''Deportiva'',N''Deportes'',N''Deportivas'',N''Deportivo'') THEN
   CASE WHEN n.nombre LIKE N''% femenil'' OR n.nombre LIKE N''% varonil'' THEN LEFT(n.nombre,LEN(n.nombre)-8)
        WHEN n.nombre LIKE N''% femenino'' THEN LEFT(n.nombre,LEN(n.nombre)-9)
        WHEN n.nombre LIKE N''% masculino'' THEN LEFT(n.nombre,LEN(n.nombre)-10) ELSE n.nombre END ELSE N'''' END AS deporte,
  CASE WHEN REPLACE(REPLACE(l.nombre_lugar,N''–'',N''-''),N''—'',N''-'') COLLATE Latin1_General_100_CI_AI=N''Domo ITCH - Cancha'' THEN 1 ELSE 0 END AS domo
 INTO #sc_grupo FROM dbo.grupo g JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
 LEFT JOIN dbo.categoria_actividad c ON c.id_categoria=a.id_categoria LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar
 CROSS APPLY(SELECT LTRIM(RTRIM(a.nombre_actividad)) COLLATE Latin1_General_100_CI_AI AS nombre) n
 WHERE g.estado_grupo=N''Activo'' AND EXISTS(SELECT 1 FROM #sc_cambio x WHERE x.id_periodo=g.id_periodo);
 SELECT g.id_grupo,LEFT(t.bloque,3) COLLATE Latin1_General_100_CI_AI AS dia,
 TRY_CONVERT(time(0),SUBSTRING(t.bloque,5,5)) AS inicio,TRY_CONVERT(time(0),SUBSTRING(t.bloque,11,5)) AS fin,
 CASE WHEN LEN(t.bloque)=15 AND SUBSTRING(t.bloque,4,1)=N'' '' AND SUBSTRING(t.bloque,10,1)=N''-''
 AND LEFT(t.bloque,3) COLLATE Latin1_General_100_CI_AI IN(N''Lun'',N''Mar'',N''Mié'',N''Jue'',N''Vie'',N''Sáb'',N''Dom'') THEN 1 ELSE 0 END AS formato
 INTO #sc_bloque FROM #sc_grupo g CROSS APPLY STRING_SPLIT(g.horario_texto,N'';'') s CROSS APPLY(SELECT LTRIM(RTRIM(s.value)) AS bloque)t;
 -- Horarios legados ambiguos: no autorizarlos por SQL directo; primero normalizar en Jefatura.
 IF EXISTS(SELECT 1 FROM #sc_grupo a JOIN #sc_grupo b ON a.id_periodo=b.id_periodo AND (a.id_grupo=b.id_grupo OR a.id_lugar=b.id_lugar OR a.id_empleado=b.id_empleado)
 JOIN #sc_cambio x ON x.id_grupo=a.id_grupo WHERE NOT EXISTS(SELECT 1 FROM #sc_bloque z WHERE z.id_grupo=b.id_grupo)
 OR EXISTS(SELECT 1 FROM #sc_bloque z WHERE z.id_grupo=b.id_grupo AND (z.formato=0 OR z.inicio IS NULL OR z.fin IS NULL OR z.inicio>=z.fin)))
 THROW 52993,N''Normaliza los horarios de los grupos relacionados antes de activar o reasignar.'',1;
 SELECT a.id_grupo AS candidato,b.id_grupo AS otro, h.dia,h.inicio AS inicioA,h.fin AS finA,k.inicio AS inicioB,k.fin AS finB,
 CASE WHEN a.id_empleado=b.id_empleado THEN 1 ELSE 0 END AS docente,
 CASE WHEN a.id_lugar=b.id_lugar THEN 1 ELSE 0 END AS lugar,
 CASE WHEN a.id_empleado=b.id_empleado AND a.id_lugar=b.id_lugar AND a.deporte<>N'''' AND a.deporte=b.deporte AND h.inicio=k.inicio AND h.fin=k.fin AND a.sesion_conjunta=1 AND b.sesion_conjunta=1 THEN 1 ELSE 0 END AS conjunta,
 CASE WHEN a.domo=1 AND a.deporte IN(N''Basquetbol'',N''Voleibol'') AND a.deporte=b.deporte THEN 1 ELSE 0 END AS doble,
 a.domo,a.capacidad,a.cupo_maximo AS cupoA,b.cupo_maximo AS cupoB
 INTO #sc_cruce FROM #sc_cambio x JOIN #sc_grupo a ON a.id_grupo=x.id_grupo JOIN #sc_grupo b ON a.id_periodo=b.id_periodo AND a.id_grupo<>b.id_grupo
 AND (a.id_lugar=b.id_lugar OR a.id_empleado=b.id_empleado)
 JOIN #sc_bloque h ON h.id_grupo=a.id_grupo JOIN #sc_bloque k ON k.id_grupo=b.id_grupo AND h.dia=k.dia AND h.inicio<k.fin AND k.inicio<h.fin;
 IF EXISTS(SELECT 1 FROM #sc_cruce WHERE (docente=1 AND conjunta=0) OR (lugar=1 AND NOT((doble=1 AND ISNULL(capacidad,0)>0 AND cupoA>0 AND cupoB>0 AND cupoA<=capacidad AND cupoB<=capacidad) OR (domo=0 AND conjunta=1 AND ISNULL(capacidad,0)>0 AND cupoA>0 AND cupoB>0 AND cupoA+cupoB<=capacidad))))
 THROW 52993,N''Empalme de docente o lugar sin sesión conjunta compatible o sin capacidad.'',1;
 IF EXISTS(SELECT 1 FROM #sc_cruce a JOIN #sc_cruce b ON a.candidato=b.candidato AND a.dia=b.dia AND a.otro<b.otro AND a.inicioB<b.finB AND b.inicioB<a.finB WHERE (a.docente=1 AND b.docente=1) OR (a.lugar=1 AND b.lugar=1))
 THROW 52993,N''Máximo dos grupos simultáneos por docente o espacio compatible.'',1;
END;
';
 COMMIT;
 SELECT N'UI13.24 lista. Ningún grupo fue publicado.' AS Resultado;
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK;
 THROW;
END CATCH;
GO
