-- SGCC 20.30.13-UI3 | Regularización de datos, no es una migración de estructura.
-- Ejecutar una vez en SSMS con la página detenida y un respaldo reciente.
-- Solo inscripciones ordinarias del padrón autorizado del periodo vigente.
-- No cambia grupos, horarios, créditos, calificaciones, asistencias ni cuentas.
USE [SGCC_DB];
GO
SET XACT_ABORT ON;
SET NOCOUNT ON;
DECLARE @Hoy date=CONVERT(date,DATEADD(HOUR,-5,SYSUTCDATETIME()));
BEGIN TRY
 BEGIN TRANSACTION;
 IF DB_NAME()<>N'SGCC_DB' THROW 53030,N'Base incorrecta.',1;
 IF (SELECT COUNT(*) FROM dbo.periodo WITH(HOLDLOCK) WHERE periodo_actual=1 AND periodo_activo=1 AND fecha_fin>=@Hoy)<>1
    THROW 53031,N'Debe existir un periodo actual activo inequívoco; no se modificaron datos.',1;
 DECLARE @Corregidas TABLE(id_inscripcion int PRIMARY KEY);
 -- No inferir identidad por nombre ni modificar un dictamen existente. La vía debe
 -- ser la que escribe el acceso presencial y el padrón debe apuntar al mismo expediente.
 UPDATE i SET estado_admision=N'Validada',fecha_validacion=SYSDATETIME()
 OUTPUT INSERTED.id_inscripcion INTO @Corregidas
 FROM dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK)
 JOIN dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) ON e.id_estudiante=i.id_estudiante
 JOIN dbo.grupo g WITH(HOLDLOCK) ON g.id_grupo=i.id_grupo AND g.id_periodo=i.id_periodo
 JOIN dbo.periodo p WITH(HOLDLOCK) ON p.id_periodo=i.id_periodo
 WHERE i.via_inscripcion=N'Nuevo ingreso presencial'
   AND i.estado_inscripcion=N'Inscrito' AND i.estado_admision=N'Pendiente'
   AND i.fecha_validacion IS NULL AND i.id_usuario_validacion IS NULL
   AND g.tipo_grupo=N'Extraescolar' AND g.estado_grupo=N'Activo'
   AND p.periodo_actual=1 AND p.periodo_activo=1 AND p.fecha_fin>=@Hoy
   AND (g.fecha_fin IS NULL OR g.fecha_fin>=@Hoy)
   AND e.situacion_registro=N'Activo' AND e.semestre_actual=1 AND i.semestre_estudiante=1
   AND e.id_periodo_ingreso=p.id_periodo AND e.id_usuario IS NULL
   AND EXISTS(SELECT 1 FROM dbo.sgcc_padron_aspirante a WITH(HOLDLOCK)
       WHERE a.id_estudiante=e.id_estudiante AND a.matricula=e.numero_aspirante
         AND a.habilitado=1 AND a.semestre_actual=1 AND a.id_periodo_ingreso=p.id_periodo
         AND a.clave_carrera=e.id_carrera AND a.id_turno=e.id_turno AND a.autorizado_por IS NOT NULL)
   AND NOT EXISTS(SELECT 1 FROM dbo.usuario u WHERE u.usuario_login IN(e.numero_control,e.numero_aspirante))
   AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WHERE x.id_estudiante<>e.id_estudiante
       AND (x.numero_control IN(e.numero_control,e.numero_aspirante) OR x.numero_aspirante IN(e.numero_control,e.numero_aspirante)))
   AND NOT EXISTS(SELECT 1 FROM dbo.validacion_departamento v WITH(HOLDLOCK) WHERE v.id_inscripcion=i.id_inscripcion)
   AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_evidencia ev WHERE ev.id_inscripcion=i.id_inscripcion)
   AND NOT EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=i.id_inscripcion)
   AND NOT EXISTS(SELECT 1 FROM dbo.asistencia a WHERE a.id_inscripcion=i.id_inscripcion);
 -- No fabricar un usuario validador: el actor NULL representa una corrección de sistema.
 INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
 SELECT NULL,N'REGULARIZAR_ADMISION_PADRON',N'inscripcion',CONVERT(nvarchar(100),id_inscripcion),
        N'Admisión ordinaria por padrón autorizado. No implica acreditación ni crédito.',SYSDATETIME()
 FROM @Corregidas;
 SELECT i.id_inscripcion,e.numero_control,g.nombre_grupo,i.estado_inscripcion,i.estado_admision
 FROM @Corregidas c JOIN dbo.inscripcion i ON i.id_inscripcion=c.id_inscripcion
 JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante JOIN dbo.grupo g ON g.id_grupo=i.id_grupo;
 COMMIT TRANSACTION;
 SELECT N'REGULARIZACION COMPLETADA' AS Resultado,COUNT(*) AS AdmisionesCorregidas FROM @Corregidas;
 -- Diagnóstico de la matrícula de la prueba, incluso si no era elegible para corregirse.
 SELECT i.id_inscripcion,e.numero_control,g.nombre_grupo,g.tipo_grupo,i.estado_inscripcion,i.estado_admision,i.via_inscripcion
 FROM dbo.inscripcion i JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
 JOIN dbo.grupo g ON g.id_grupo=i.id_grupo WHERE e.numero_control=N'26999008';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;
GO
