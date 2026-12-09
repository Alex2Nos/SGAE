-- SGCC 20.30.13: actualización incremental sobre 20.30.11 aplicada correctamente.
-- Ejecutar en SSMS con la aplicación detenida y un respaldo reciente. No restaura ni borra datos.
USE [SGCC_DB];
GO
SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 IF DB_NAME()<>N'SGCC_DB' THROW 52930,N'Base incorrecta.',1;
 IF OBJECT_ID(N'dbo.TR_sgcc_identidad_inscripcion_v20311',N'TR') IS NULL OR OBJECT_ID(N'dbo.sgcc_credito_evidencia',N'U') IS NULL OR OBJECT_ID(N'dbo.sgcc_padron_aspirante',N'U') IS NULL OR OBJECT_ID(N'dbo.sgcc_ventana_activacion',N'U') IS NULL
 THROW 52931,N'Primero se requiere SGCC_DB 20.30.11 completa.',1;
 IF COL_LENGTH(N'dbo.grupo',N'cupo_liberado') IS NULL ALTER TABLE dbo.grupo ADD cupo_liberado int NULL;
 -- NULL conserva el comportamiento anterior: todo el cupo máximo habilitado.
EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_identidad_inscripcion_v20311 ON dbo.inscripcion AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion
      LEFT JOIN dbo.estudiante e WITH(HOLDLOCK) ON e.id_estudiante=i.id_estudiante
      LEFT JOIN dbo.grupo g WITH(HOLDLOCK) ON g.id_grupo=i.id_grupo
      WHERE i.estado_inscripcion NOT IN(N''Cancelada'',N''Rechazada'') AND
       (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''Cancelada'',N''Rechazada'') OR d.id_grupo<>i.id_grupo OR d.id_estudiante<>i.id_estudiante)
       AND (e.id_estudiante IS NULL OR e.situacion_registro IS NULL OR e.situacion_registro<>N''Activo'' OR e.numero_control IS NULL OR ((LEN(e.numero_control)<>8 OR e.numero_control LIKE N''%[^0-9]%'' OR (i.via_inscripcion=N''Nuevo ingreso presencial'' AND e.id_usuario IS NULL)) AND NOT EXISTS(
           SELECT 1 FROM dbo.sgcc_padron_aspirante a WITH(HOLDLOCK)
           JOIN dbo.periodo p ON p.id_periodo=a.id_periodo_ingreso
           JOIN dbo.sgcc_ventana_activacion w WITH(HOLDLOCK) ON w.id_ventana=1
           WHERE a.id_estudiante=e.id_estudiante AND a.matricula=e.numero_aspirante AND a.habilitado=1
             AND a.semestre_actual=1 AND e.semestre_actual=1 AND e.id_usuario IS NULL
             AND e.id_periodo_ingreso=p.id_periodo AND i.id_periodo=p.id_periodo AND p.periodo_actual=1 AND p.periodo_activo=1
             AND p.fecha_fin>=CAST(DATEADD(HOUR,-5,SYSUTCDATETIME()) AS date)
             AND w.habilitado=1 AND CAST(DATEADD(HOUR,-5,SYSUTCDATETIME()) AS date) BETWEEN w.fecha_inicio AND w.fecha_fin
             AND i.via_inscripcion=N''Nuevo ingreso presencial'')) OR g.cupo_maximo IS NULL OR g.cupo_maximo<1 OR
         g.tipo_grupo IS NULL OR g.tipo_grupo NOT IN(N''Extraescolar'',N''Selectivo'') OR
         (e.id_usuario IS NOT NULL AND NOT EXISTS(SELECT 1 FROM dbo.usuario u WITH(HOLDLOCK) JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control AND r.nombre_rol=N''Estudiante'' AND r.rol_activo=1 AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WITH(HOLDLOCK) WHERE em.id_usuario=u.id_usuario) AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WITH(HOLDLOCK) WHERE x.id_usuario=u.id_usuario AND x.id_estudiante<>e.id_estudiante))) OR
         EXISTS(SELECT 1 FROM dbo.usuario u WITH(HOLDLOCK) LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=e.numero_control AND (e.id_usuario IS NULL OR u.id_usuario<>e.id_usuario OR r.nombre_rol IS NULL OR r.nombre_rol<>N''Estudiante''))))
    THROW 52919,N''Inscripción bloqueada: identidad académica o tipo de grupo incompatible.'',1;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
     WHERE (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''Cancelada'',N''Rechazada'')) AND i.estado_inscripcion NOT IN(N''Cancelada'',N''Rechazada'')
     AND ((g.tipo_grupo=N''Selectivo'' AND i.estado_inscripcion<>N''Pendiente'') OR (g.tipo_grupo=N''Extraescolar'' AND i.estado_inscripcion<>N''Inscrito'')))
    THROW 52919,N''Estado inicial incompatible con el tipo de grupo.'',1;
 END;');
EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_cupos_liberados_v20313 ON dbo.inscripcion AFTER INSERT,UPDATE AS
BEGIN
 SET NOCOUNT ON;
 IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion
 JOIN dbo.grupo g WITH(UPDLOCK,HOLDLOCK) ON g.id_grupo=i.id_grupo
 WHERE i.estado_inscripcion NOT IN(N''Cancelada'',N''Rechazada'')
 AND (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''Cancelada'',N''Rechazada'') OR d.id_grupo<>i.id_grupo)
 AND (SELECT COUNT(*) FROM dbo.inscripcion x WITH(HOLDLOCK) WHERE x.id_grupo=g.id_grupo AND x.estado_inscripcion NOT IN(N''Cancelada'',N''Rechazada''))>COALESCE(g.cupo_liberado,g.cupo_maximo))
 THROW 52932,N''El grupo no tiene cupos liberados disponibles.'',1;
END;');
EXEC(N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_grupo_cupos_liberados_v20313 ON dbo.grupo AFTER INSERT,UPDATE AS
BEGIN
 SET NOCOUNT ON;
 IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_grupo=i.id_grupo
 WHERE (d.id_grupo IS NULL OR i.cupo_maximo<>d.cupo_maximo OR ISNULL(i.cupo_liberado,-1)<>ISNULL(d.cupo_liberado,-1))
 AND (i.cupo_liberado<0 OR i.cupo_liberado>i.cupo_maximo OR COALESCE(i.cupo_liberado,i.cupo_maximo)<(SELECT COUNT(*) FROM dbo.inscripcion x WITH(HOLDLOCK) WHERE x.id_grupo=i.id_grupo AND x.estado_inscripcion NOT IN(N''Cancelada'',N''Rechazada''))))
 THROW 52933,N''Cupos liberados incompatibles con capacidad o inscritos.'',1;
END;');
 ENABLE TRIGGER dbo.TR_sgcc_identidad_inscripcion_v20311 ON dbo.inscripcion;
 ENABLE TRIGGER dbo.TR_sgcc_cupos_liberados_v20313 ON dbo.inscripcion;
 ENABLE TRIGGER dbo.TR_sgcc_grupo_cupos_liberados_v20313 ON dbo.grupo;
 COMMIT TRANSACTION;
 SELECT N'ACTUALIZACION COMPLETADA' AS Resultado, DB_NAME() AS BaseDatos,N'20.30.13' AS Version;
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;
GO
