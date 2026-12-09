-- SGCC UI13.25 | Ejecutar primero la migracion 43.
-- SGCC | Fase 4.3 | Propuestas selectivas del cartel Ago-Dic 2025
-- NO es una oferta vigente confirmada. No activa grupos ni libera cupos.
-- Ejecutar primero con @Aplicar=0. Cambiar a 1 solo despues de revisar.
-- Configuracion acordada: 16 propuestas separadas; no autoriza sesiones conjuntas.
-- @SepararBasquetbol / @SepararBeisbolSoftbol / @SepararEscoltaBanda = 1
-- solo si se confirma que deben existir dos registros distintos en cada caso.
-- El lunes de Beisbol/Softbol esta parcialmente cubierto por reflejo; confirmar 18:00.
-- El cartel solo indica Unidad Deportiva para futbol y beisbol/softbol.
-- @ConfirmarCampos=1 usa los campos existentes como ubicaciones PROVISIONALES.
-- Horas por dia = techo de la mayor duracion diaria (campo entero en Java).
-- Turnos por hora de inicio; los horarios posteriores a las 20:00 requieren revision.
USE [SGCC_BD];
GO
SET NOCOUNT ON;
SET XACT_ABORT ON;
DECLARE @Aplicar bit=0;
DECLARE @SepararBasquetbol bit=1, @SepararBeisbolSoftbol bit=1, @SepararEscoltaBanda bit=1;
DECLARE @ConfirmarCampos bit=1;
DECLARE @P TABLE(id_actividad int PRIMARY KEY, actividad nvarchar(150), grupo nvarchar(80), id_empleado int, docente nvarchar(150), id_lugar int, lugar nvarchar(200), combinado int, turno int, horas int, cupo int, texto nvarchar(150));
INSERT @P VALUES
 (2, N'Ajedrez', N'A1', 2, N'Edwin Damián Matú Álvarez', 12, N'Área Cultural – Salón de Ajedrez (Edificio A)', 0, 1, 3, 20, N'Mar 17:00-19:30; Mié 17:00-19:30; Jue 17:00-19:30'),
 (3, N'Básquetbol femenil', N'A1', 14, N'Carmelo E Méndez Delgado', 20, N'Domo ITCH – Cancha (Edificio AD)', 1, 1, 2, 20, N'Lun 21:30-23:00; Mar 21:30-23:00; Mié 21:30-23:00; Jue 21:30-23:00'),
 (4, N'Básquetbol varonil', N'A1', 14, N'Carmelo E Méndez Delgado', 20, N'Domo ITCH – Cancha (Edificio AD)', 1, 1, 2, 20, N'Lun 21:30-23:00; Mar 21:30-23:00; Mié 21:30-23:00; Jue 21:30-23:00'),
 (5, N'Béisbol', N'A1', 4, N'Rafael Atocha Cámara Ortiz', 2, N'Unidad Deportiva – Campo de Béisbol (Unidad Deportiva, UD-01)', 2, 1, 2, 20, N'Lun 18:00-20:00; Mié 18:00-20:00; Jue 18:00-20:00'),
 (6, N'Fútbol Soccer femenil', N'A1', 5, N'Joaquín L Andrade Briceño', 3, N'Unidad Deportiva – Campo de Fútbol (Unidad Deportiva, UD-02)', 0, 1, 2, 20, N'Lun 21:00-23:00; Mar 21:00-23:00; Mié 21:00-23:00; Jue 21:00-23:00'),
 (7, N'Fútbol Soccer varonil', N'A1', 15, N'Jesús Rodríguez Portilla', 3, N'Unidad Deportiva – Campo de Fútbol (Unidad Deportiva, UD-02)', 0, 1, 2, 20, N'Lun 21:00-23:00; Mar 21:00-23:00; Mié 21:00-23:00; Jue 21:00-23:00'),
 (8, N'Karate – Defensa personal', N'A1', 6, N'Héctor Elí Pineda Mejía', 13, N'Área Cultural – Salón de Danza (Edificio A)', 0, 1, 2, 20, N'Lun 14:00-16:00; Mié 14:00-16:00'),
 (9, N'Sóftbol femenil', N'A1', 4, N'Rafael Atocha Cámara Ortiz', 2, N'Unidad Deportiva – Campo de Béisbol (Unidad Deportiva, UD-01)', 2, 1, 2, 20, N'Lun 18:00-20:00; Mié 18:00-20:00; Jue 18:00-20:00'),
 (10, N'Vóleibol femenil', N'A1', 7, N'Henry Alejandro Cabrales Medina', 20, N'Domo ITCH – Cancha (Edificio AD)', 0, 1, 2, 20, N'Lun 18:00-20:00; Mar 18:00-20:00; Vie 18:00-20:00'),
 (11, N'Vóleibol varonil', N'A1', 7, N'Henry Alejandro Cabrales Medina', 20, N'Domo ITCH – Cancha (Edificio AD)', 0, 1, 2, 20, N'Lun 20:00-22:00; Mar 20:00-22:00; Vie 20:00-22:00'),
 (12, N'Bailes modernos', N'A1', 8, N'Rocío López Rivero', 13, N'Área Cultural – Salón de Danza (Edificio A)', 0, 1, 2, 20, N'Lun 18:00-20:00; Mar 18:00-20:00; Mié 18:00-20:00; Vie 18:00-20:00'),
 (13, N'Banda de guerra', N'A1', 9, N'Edgar Aurelio Llanes Torres', 14, N'Área Cultural – Salón de Banda (Edificio A)', 3, 1, 2, 20, N'Lun 21:00-23:00; Mar 21:00-23:00; Mié 21:00-23:00; Vie 21:00-23:00'),
 (14, N'Comunicación digital', N'A1', 10, N'Daniel Jesús García Briceño', 19, N'Departamento de Actividades Extraescolares (Edificio D)', 0, 2, 2, 10, N'Lun 10:00-12:00; Mié 10:00-12:00; Vie 10:00-12:00'),
 (15, N'Danza folclórica', N'A1', 11, N'Carlos Adolfo Cabrera Alcocer', 13, N'Área Cultural – Salón de Danza (Edificio A)', 0, 1, 2, 20, N'Lun 20:00-22:00; Mar 21:00-22:30; Mié 21:00-22:30; Jue 21:00-22:30'),
 (16, N'Escolta', N'A1', 9, N'Edgar Aurelio Llanes Torres', 14, N'Área Cultural – Salón de Banda (Edificio A)', 3, 1, 2, 20, N'Lun 21:00-23:00; Mar 21:00-23:00; Mié 21:00-23:00; Vie 21:00-23:00'),
 (18, N'Música', N'A1', 13, N'Anuar Lenín Morales Álvarez', 15, N'Área Cultural – Salón de Música (Edificio A)', 0, 1, 2, 20, N'Mié 20:00-22:00; Jue 20:00-22:00; Vie 20:00-22:00');
DECLARE @H TABLE(id_actividad int,id_dia int,inicio time(0),fin time(0),PRIMARY KEY(id_actividad,id_dia));
INSERT @H VALUES
 (2,2,'17:00','19:30'),
 (2,3,'17:00','19:30'),
 (2,4,'17:00','19:30'),
 (3,1,'21:30','23:00'),
 (3,2,'21:30','23:00'),
 (3,3,'21:30','23:00'),
 (3,4,'21:30','23:00'),
 (4,1,'21:30','23:00'),
 (4,2,'21:30','23:00'),
 (4,3,'21:30','23:00'),
 (4,4,'21:30','23:00'),
 (5,1,'18:00','20:00'),
 (5,3,'18:00','20:00'),
 (5,4,'18:00','20:00'),
 (6,1,'21:00','23:00'),
 (6,2,'21:00','23:00'),
 (6,3,'21:00','23:00'),
 (6,4,'21:00','23:00'),
 (7,1,'21:00','23:00'),
 (7,2,'21:00','23:00'),
 (7,3,'21:00','23:00'),
 (7,4,'21:00','23:00'),
 (8,1,'14:00','16:00'),
 (8,3,'14:00','16:00'),
 (9,1,'18:00','20:00'),
 (9,3,'18:00','20:00'),
 (9,4,'18:00','20:00'),
 (10,1,'18:00','20:00'),
 (10,2,'18:00','20:00'),
 (10,5,'18:00','20:00'),
 (11,1,'20:00','22:00'),
 (11,2,'20:00','22:00'),
 (11,5,'20:00','22:00'),
 (12,1,'18:00','20:00'),
 (12,2,'18:00','20:00'),
 (12,3,'18:00','20:00'),
 (12,5,'18:00','20:00'),
 (13,1,'21:00','23:00'),
 (13,2,'21:00','23:00'),
 (13,3,'21:00','23:00'),
 (13,5,'21:00','23:00'),
 (14,1,'10:00','12:00'),
 (14,3,'10:00','12:00'),
 (14,5,'10:00','12:00'),
 (15,1,'20:00','22:00'),
 (15,2,'21:00','22:30'),
 (15,3,'21:00','22:30'),
 (15,4,'21:00','22:30'),
 (16,1,'21:00','23:00'),
 (16,2,'21:00','23:00'),
 (16,3,'21:00','23:00'),
 (16,5,'21:00','23:00'),
 (18,3,'20:00','22:00'),
 (18,4,'20:00','22:00'),
 (18,5,'20:00','22:00');
DECLARE @R TABLE(id_actividad int PRIMARY KEY, habilitado bit, id_lugar int NULL, id_grupo int NULL, resultado nvarchar(150));
BEGIN TRY
 BEGIN TRANSACTION;
 DECLARE @periodo int, @ini date, @fin date, @cierre date, @cal date, @lock int;
 EXEC @lock=sys.sp_getapplock @Resource=N'SGCC_HORARIOS_V20303',@LockMode=N'Exclusive',@LockOwner=N'Transaction',@LockTimeout=5000;
 IF NOT EXISTS(SELECT 1 FROM sys.indexes WHERE object_id=OBJECT_ID(N'dbo.grupo') AND name=N'UX_sgcc_grupo_nombre_tipo_ui1325' AND is_unique=1 AND is_disabled=0) THROW 51009,N'Aplica primero la migracion UI13.25.',1;
 IF @lock<0 THROW 51000,N'No se obtuvo el bloqueo de horarios.',1;
 IF (SELECT COUNT(*) FROM dbo.periodo WITH(UPDLOCK,HOLDLOCK) WHERE periodo_actual=1 AND periodo_activo=1)<>1 THROW 51001,N'No hay un unico periodo actual activo.',1;
 SELECT @periodo=id_periodo,@ini=fecha_inicio,@fin=fecha_fin,@cierre=fecha_cierre_inscripcion,@cal=fecha_limite_calificaciones FROM dbo.periodo WHERE periodo_actual=1 AND periodo_activo=1;
 IF @ini IS NULL OR @fin IS NULL OR @ini<>'20260824' OR @fin<>'20261211' THROW 51002,N'El periodo no corresponde a Ago-Dic 2026. Revisar.',1;
 IF COL_LENGTH(N'dbo.grupo',N'sesion_conjunta') IS NULL OR NOT EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N'dbo.TR_sgcc_sesion_conjunta_ui1324',N'TR') AND is_disabled=0) THROW 51003,N'Falta verificar la migracion UI13.24.',1;
 IF EXISTS(SELECT 1 FROM @P p LEFT JOIN dbo.actividad a ON a.id_actividad=p.id_actividad LEFT JOIN dbo.empleado e ON e.id_empleado=p.id_empleado LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol LEFT JOIN dbo.lugar l ON l.id_lugar=p.id_lugar WHERE a.id_actividad IS NULL OR a.nombre_actividad<>p.actividad OR e.id_empleado IS NULL OR CONCAT_WS(N' ',e.nombres,e.primerApellido,e.segundoApellido)<>p.docente OR ISNULL(e.EstadoEmpleado,N'')<>N'Activo' OR ISNULL(u.usuario_activo,0)<>1 OR ISNULL(r.rol_activo,0)<>1 OR ISNULL(r.nombre_rol,N'')<>N'Docente' OR l.id_lugar IS NULL OR l.nombre_lugar<>p.lugar OR ISNULL(l.lugar_activo,0)<>1) THROW 51004,N'Los catalogos no coinciden con la exportacion. No se modifico nada.',1;
 IF NOT EXISTS(SELECT 1 FROM dbo.turno WHERE id_turno=1 AND nombre_turno=N'Vespertino' AND turno_activo=1) OR NOT EXISTS(SELECT 1 FROM dbo.turno WHERE id_turno=2 AND nombre_turno=N'Matutino' AND turno_activo=1) THROW 51005,N'Revisar catalogo de turnos.',1;
 IF EXISTS(SELECT 1 FROM (VALUES(1,N'Lunes'),(2,N'Martes'),(3,N'Miércoles'),(4,N'Jueves'),(5,N'Viernes')) v(id,nombre) LEFT JOIN dbo.dia_semana d ON d.id_dia=v.id AND d.nombre_dia=v.nombre WHERE d.id_dia IS NULL) THROW 51006,N'Revisar catalogo de dias.',1;
 INSERT @R(id_actividad,habilitado,id_lugar,resultado)
 SELECT p.id_actividad,CASE WHEN p.combinado=0 OR (p.combinado=1 AND @SepararBasquetbol=1) OR (p.combinado=2 AND @SepararBeisbolSoftbol=1) OR (p.combinado=3 AND @SepararEscoltaBanda=1) THEN 1 ELSE 0 END,
 CASE WHEN p.id_actividad IN(5,6,7,9) AND @ConfirmarCampos=0 THEN NULL ELSE p.id_lugar END,N'Por insertar' FROM @P p;
 UPDATE @R SET resultado=N'Pendiente: confirmar division de la agrupacion' WHERE habilitado=0;
 -- Si ya existe un selectivo de esa actividad, no se duplica ni se sobrescribe.
 UPDATE r SET resultado=N'Ya existe selectivo: revisar datos',id_grupo=x.id_grupo FROM @R r CROSS APPLY(SELECT MIN(g.id_grupo) id_grupo FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) WHERE g.id_periodo=@periodo AND g.id_actividad=r.id_actividad AND g.tipo_grupo=N'Selectivo') x WHERE x.id_grupo IS NOT NULL;
 UPDATE r SET resultado=N'Nombre ocupado: revisar manualmente' FROM @R r JOIN @P p ON p.id_actividad=r.id_actividad WHERE r.resultado=N'Por insertar' AND EXISTS(SELECT 1 FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) WHERE g.id_periodo=@periodo AND g.id_actividad=p.id_actividad AND g.tipo_grupo=N'Selectivo' AND g.nombre_grupo=p.grupo);
 SELECT p.actividad,p.grupo,p.docente,p.texto AS horario,p.horas AS limite_horas_dia,p.cupo AS capacidad_provisional,0 AS cupos_liberados,COALESCE(l.nombre_lugar,N'Por confirmar (Unidad Deportiva)') AS lugar,r.resultado FROM @P p JOIN @R r ON r.id_actividad=p.id_actividad LEFT JOIN dbo.lugar l ON l.id_lugar=r.id_lugar ORDER BY p.id_actividad;
 DECLARE @Nuevos TABLE(id_actividad int PRIMARY KEY,id_grupo int);
 DECLARE @horarios int=0;
 IF @Aplicar=1
 BEGIN
  INSERT dbo.grupo(id_actividad,id_periodo,id_turno,id_lugar,id_empleado,nombre_grupo,tipo_grupo,fecha_inicio,fecha_fin,fecha_cierre_inscripcion,cupo_maximo,lugares_reservados,horas_por_dia,fecha_limite_calificaciones,estado_grupo,docente_texto,horario_texto,cupo_liberado,sesion_conjunta)
  OUTPUT inserted.id_actividad,inserted.id_grupo INTO @Nuevos
  SELECT p.id_actividad,@periodo,p.turno,r.id_lugar,p.id_empleado,p.grupo,N'Selectivo',@ini,@fin,@cierre,p.cupo,0,p.horas,@cal,N'Planeacion',p.docente,p.texto,0,0 FROM @P p JOIN @R r ON r.id_actividad=p.id_actividad WHERE r.habilitado=1 AND r.resultado=N'Por insertar';
  INSERT dbo.horarioGrupo(id_grupo,id_dia,hora_inicio,hora_fin)
  SELECT n.id_grupo,h.id_dia,h.inicio,h.fin FROM @Nuevos n JOIN @H h ON h.id_actividad=n.id_actividad;
  SET @horarios=@@ROWCOUNT;
  IF EXISTS(SELECT 1 FROM @Nuevos n JOIN @H h ON h.id_actividad=n.id_actividad WHERE NOT EXISTS(SELECT 1 FROM dbo.horarioGrupo hg WHERE hg.id_grupo=n.id_grupo AND hg.id_dia=h.id_dia AND hg.hora_inicio=h.inicio AND hg.hora_fin=h.fin)) THROW 51007,N'Fallo al comprobar horarios estructurados.',1;
  IF EXISTS(SELECT 1 FROM @Nuevos n JOIN dbo.grupo g ON g.id_grupo=n.id_grupo JOIN @R r ON r.id_actividad=n.id_actividad WHERE g.estado_grupo<>N'Planeacion' OR ISNULL(g.cupo_liberado,-1)<>0 OR ISNULL(g.id_lugar,-1)<>ISNULL(r.id_lugar,-1) OR g.sesion_conjunta<>0 OR g.id_empleado IS NULL) THROW 51008,N'Fallo al verificar datos de las propuestas.',1;
  UPDATE r SET resultado=N'Insertado en Planeacion',id_grupo=n.id_grupo FROM @R r JOIN @Nuevos n ON n.id_actividad=r.id_actividad;
 END;
 SELECT @Aplicar AS ModoAplicar,(SELECT COUNT(*) FROM @Nuevos) AS NuevosSelectivos,@horarios AS HorariosInsertados,(SELECT COUNT(*) FROM @R WHERE resultado=N'Por insertar') AS PorInsertar,(SELECT COUNT(*) FROM @R WHERE resultado LIKE N'Pendiente:%') AS RegistrosCondicionados,(SELECT COUNT(*) FROM dbo.grupo WHERE id_periodo=@periodo AND tipo_grupo=N'Extraescolar') AS TotalExtraescolares,(SELECT COUNT(*) FROM dbo.grupo WHERE id_periodo=@periodo AND tipo_grupo=N'Selectivo') AS TotalSelectivos;
 SELECT p.actividad,g.nombre_grupo,g.id_grupo,g.estado_grupo,g.horario_texto,COALESCE(l.nombre_lugar,N'Pendiente') AS lugar,g.cupo_liberado,r.resultado FROM @R r JOIN @P p ON p.id_actividad=r.id_actividad LEFT JOIN dbo.grupo g ON g.id_grupo=r.id_grupo LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar ORDER BY p.id_actividad;
 -- Coincidencias de docente o lugar para revision (incluye propuestas no activas).
 SELECT a.nombre_actividad AS Actividad1,g.nombre_grupo AS Grupo1,b.nombre_actividad AS Actividad2,k.nombre_grupo AS Grupo2,d.nombre_dia,h.hora_inicio,h.hora_fin,j.hora_inicio AS Inicio2,j.hora_fin AS Fin2,CASE WHEN g.id_empleado=k.id_empleado THEN 1 ELSE 0 END AS MismoDocente,CASE WHEN g.id_lugar=k.id_lugar THEN 1 ELSE 0 END AS MismoLugar
 FROM dbo.grupo g JOIN dbo.grupo k ON k.id_periodo=g.id_periodo AND k.id_grupo>g.id_grupo JOIN dbo.actividad a ON a.id_actividad=g.id_actividad JOIN dbo.actividad b ON b.id_actividad=k.id_actividad JOIN dbo.horarioGrupo h ON h.id_grupo=g.id_grupo JOIN dbo.horarioGrupo j ON j.id_grupo=k.id_grupo AND j.id_dia=h.id_dia AND h.hora_inicio<j.hora_fin AND j.hora_inicio<h.hora_fin JOIN dbo.dia_semana d ON d.id_dia=h.id_dia WHERE g.id_periodo=@periodo AND (g.tipo_grupo=N'Selectivo' OR k.tipo_grupo=N'Selectivo') AND g.estado_grupo IN(N'Planeacion',N'Activo') AND k.estado_grupo IN(N'Planeacion',N'Activo') AND (g.id_empleado=k.id_empleado OR g.id_lugar=k.id_lugar);
 COMMIT;
END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK;
 THROW;
END CATCH;
GO
