/* SGCC_BD | Instalación independiente desde cero | 20.30.13-UI13.25 + inventario V20.5.
   Abrir este archivo completo en SSMS y ejecutar F5 una sola vez.
   No requiere bases anteriores, respaldos, restauraciones ni migraciones externas.
   No renombra, copia, desconecta, lee ni modifica otras bases de SGCC.
   Si SGCC_BD ya existe, se detiene sin sobrescribirla.
   Incluye esquema UI11, sesiones conjuntas UI13.24 y unicidad por tipo UI13.25.
   29/11/2026: incorpora la restricción de inventario exigida por EsquemaInventario de UI13.28.
   No modifica los INSERT ni los datos de operación del archivo recibido.
   Datos de operación: exportación Texto pegado(3).txt del 27/11/2026, con los 36 horarios e identificadores reales.
   Incluye cuentas y hashes existentes, datos de contacto y recuperación: archivo confidencial.
   No incluye auditoría histórica ni tokens de recuperación de la exportación; no es un respaldo íntegro.
   No incluye selectivos aún no registrados. Los 36 extraescolares permanecen en Planeacion.
   No resuelve la vigencia de selectivos, docente pendiente, ni diferencias de reconocimiento del Domo.
   Si hay un error, las tablas y datos de la instalación se revierten; puede quedar
   el contenedor vacío SGCC_BD creado, porque CREATE DATABASE no es transaccional.
   No se elimina automáticamente ninguna base de datos.
*/
USE [master];
GO
SET NOCOUNT ON;
SET XACT_ABORT ON;
SET ANSI_NULLS ON; SET QUOTED_IDENTIFIER ON; SET ANSI_PADDING ON;
SET ANSI_WARNINGS ON; SET CONCAT_NULL_YIELDS_NULL ON; SET ARITHABORT ON;
SET NUMERIC_ROUNDABORT OFF;
IF @@TRANCOUNT<>0 THROW 52980,N'Cierra la transacción previa.',1;
IF DB_ID(N'SGCC_BD') IS NOT NULL
 THROW 52980,N'Ya existe SGCC_BD. No se sobrescribe ninguna base.',1;
DECLARE @fase nvarchar(200)=N'Crear SGCC_BD', @sql nvarchar(max);
BEGIN TRY
 EXEC(N'CREATE DATABASE [SGCC_BD] COLLATE Modern_Spanish_CI_AS');
 EXEC(N'ALTER DATABASE [SGCC_BD] SET AUTO_CLOSE OFF; ALTER DATABASE [SGCC_BD] SET AUTO_SHRINK OFF; ALTER DATABASE [SGCC_BD] SET RECOVERY SIMPLE;');
 BEGIN TRANSACTION;

 -- 001 | Esquema base
 SET @fase=N'001 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[actividad](
	[id_actividad] [int] IDENTITY(1,1) NOT NULL,
	[nombre_actividad] [nvarchar](120) NOT NULL,
	[id_categoria] [int] NULL,
	[id_actividad_extraescolar] [int] NULL,
	[descripcion_actividad] [nvarchar](500) NULL,
	[creditos] [decimal](5, 2) NOT NULL,
	[estado_publicacion] [nvarchar](30) NOT NULL,
 CONSTRAINT [PK_actividad] PRIMARY KEY CLUSTERED 
(
	[id_actividad] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 002 | Esquema base
 SET @fase=N'002 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[actividad_evaluable_departamento](
	[id_evaluable] [int] IDENTITY(1,1) NOT NULL,
	[id_grupo] [int] NOT NULL,
	[id_rubrica] [int] NULL,
	[nombre_evaluable] [nvarchar](150) NOT NULL,
	[descripcion] [nvarchar](500) NULL,
	[fecha_entrega] [date] NULL,
	[ponderacion] [decimal](5, 2) NOT NULL,
	[evaluable_activa] [bit] NOT NULL,
 CONSTRAINT [PK_evaluable_departamento] PRIMARY KEY CLUSTERED 
(
	[id_evaluable] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 003 | Esquema base
 SET @fase=N'003 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[actividad_extraescolar](
	[id_actividad_extraescolar] [int] IDENTITY(1,1) NOT NULL,
	[nombre] [nvarchar](120) NOT NULL,
	[descripcion] [nvarchar](300) NULL,
	[activa] [bit] NOT NULL,
 CONSTRAINT [PK_actividad_extraescolar] PRIMARY KEY CLUSTERED 
(
	[id_actividad_extraescolar] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_actividad_extraescolar_nombre] UNIQUE NONCLUSTERED 
(
	[nombre] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 004 | Esquema base
 SET @fase=N'004 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[asistencia](
	[id_asistencia] [int] IDENTITY(1,1) NOT NULL,
	[id_inscripcion] [int] NOT NULL,
	[fecha_clase] [date] NOT NULL,
	[estado_asistencia] [nvarchar](20) NOT NULL,
	[observaciones] [nvarchar](300) NULL,
	[id_usuario_registro] [int] NULL,
	[fecha_registro] [datetime2](0) NOT NULL,
 CONSTRAINT [PK_asistencia] PRIMARY KEY CLUSTERED 
(
	[id_asistencia] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_asistencia_inscripcion_clase] UNIQUE NONCLUSTERED 
(
	[id_inscripcion] ASC,
	[fecha_clase] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 005 | Esquema base
 SET @fase=N'005 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[auditoria](
	[id_auditoria] [bigint] IDENTITY(1,1) NOT NULL,
	[id_usuario] [int] NULL,
	[accion_auditoria] [nvarchar](100) NOT NULL,
	[tabla_afectada] [nvarchar](128) NULL,
	[id_registro_afectado] [nvarchar](100) NULL,
	[detalle] [nvarchar](max) NULL,
	[ip_origen] [nvarchar](45) NULL,
	[fecha] [datetime2](0) NOT NULL,
 CONSTRAINT [PK_auditoria] PRIMARY KEY CLUSTERED 
(
	[id_auditoria] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY] TEXTIMAGE_ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 006 | Esquema base
 SET @fase=N'006 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[calificacion](
	[id_calificacion] [int] IDENTITY(1,1) NOT NULL,
	[id_inscripcion] [int] NOT NULL,
	[calificacion] [decimal](5, 2) NULL,
	[faltas_manual] [int] NOT NULL,
	[observaciones] [nvarchar](500) NULL,
	[id_usuario_registro] [int] NULL,
	[fecha_registro] [datetime2](0) NOT NULL,
 CONSTRAINT [PK_calificacion] PRIMARY KEY CLUSTERED 
(
	[id_calificacion] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_calificacion_inscripcion] UNIQUE NONCLUSTERED 
(
	[id_inscripcion] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 007 | Esquema base
 SET @fase=N'007 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[carrera](
	[id_carrera] [int] IDENTITY(1,1) NOT NULL,
	[clave_carrera] [nvarchar](30) NOT NULL,
	[nombre_carrera] [nvarchar](120) NOT NULL,
	[carrera_activa] [bit] NOT NULL,
 CONSTRAINT [PK_unif_carrera] PRIMARY KEY CLUSTERED 
(
	[id_carrera] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_unif_carrera_clave] UNIQUE NONCLUSTERED 
(
	[clave_carrera] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_unif_carrera_nombre] UNIQUE NONCLUSTERED 
(
	[nombre_carrera] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 008 | Esquema base
 SET @fase=N'008 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[categoria_actividad](
	[id_categoria] [int] IDENTITY(1,1) NOT NULL,
	[nombre_categoria] [nvarchar](100) NOT NULL,
	[descripcion] [nvarchar](250) NULL,
	[categoria_activa] [bit] NOT NULL,
 CONSTRAINT [PK_categoria_actividad] PRIMARY KEY CLUSTERED 
(
	[id_categoria] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_categoria_nombre] UNIQUE NONCLUSTERED 
(
	[nombre_categoria] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 009 | Esquema base
 SET @fase=N'009 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[causa_abandono](
	[id_causa] [int] IDENTITY(1,1) NOT NULL,
	[clave_causa] [nvarchar](10) NOT NULL,
	[tipo_causa] [nvarchar](60) NOT NULL,
	[descripcion_causa] [nvarchar](200) NULL,
	[causa_activa] [bit] NOT NULL,
 CONSTRAINT [PK_unif_causa_abandono] PRIMARY KEY CLUSTERED 
(
	[id_causa] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_unif_causa_abandono_clave] UNIQUE NONCLUSTERED 
(
	[clave_causa] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 010 | Esquema base
 SET @fase=N'010 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[constancia](
	[id_constancia] [int] IDENTITY(1,1) NOT NULL,
	[id_estudiante] [int] NOT NULL,
	[id_actividad] [int] NOT NULL,
	[folio] [nvarchar](60) NOT NULL,
	[creditos_otorgados] [decimal](5, 2) NOT NULL,
	[calificacion_final] [decimal](5, 2) NULL,
	[fecha_terminacion] [date] NULL,
	[fecha_generacion] [datetime2](0) NOT NULL,
	[estado_constancia] [nvarchar](30) NOT NULL,
	[fecha_copia_enviada] [datetime2](0) NULL,
	[fecha_vencimiento_descarga] [datetime2](0) NULL,
	[ruta_pdf_copia] [nvarchar](500) NULL,
	[ruta_pdf_original] [nvarchar](500) NULL,
	[id_usuario_genero] [int] NULL,
	[observaciones] [nvarchar](500) NULL,
 CONSTRAINT [PK_constancia] PRIMARY KEY CLUSTERED 
(
	[id_constancia] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_constancia_folio] UNIQUE NONCLUSTERED 
(
	[folio] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 011 | Esquema base
 SET @fase=N'011 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[dia_semana](
	[id_dia] [int] NOT NULL,
	[nombre_dia] [nvarchar](15) NOT NULL,
 CONSTRAINT [PK_unif_dia_semana] PRIMARY KEY CLUSTERED 
(
	[id_dia] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_unif_dia_semana_nombre] UNIQUE NONCLUSTERED 
(
	[nombre_dia] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 012 | Esquema base
 SET @fase=N'012 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[empleado](
	[id_empleado] [int] IDENTITY(1,1) NOT NULL,
	[id_usuario] [int] NULL,
	[numero_empleado] [nvarchar](30) NULL,
	[titulo] [nvarchar](30) NULL,
	[nombres] [nvarchar](100) NOT NULL,
	[primerApellido] [nvarchar](80) NULL,
	[segundoApellido] [nvarchar](80) NULL,
	[correoInstitucionalEmpleado] [nvarchar](180) NULL,
	[telefonoEmpleado] [nvarchar](30) NULL,
	[EstadoEmpleado] [nvarchar](30) NOT NULL,
 CONSTRAINT [PK_empleado] PRIMARY KEY CLUSTERED 
(
	[id_empleado] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 013 | Esquema base
 SET @fase=N'013 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[estado_articulo](
	[id_estado_articulo] [int] IDENTITY(1,1) NOT NULL,
	[nombre_estado] [nvarchar](30) NOT NULL,
 CONSTRAINT [PK_unif_estado_articulo] PRIMARY KEY CLUSTERED 
(
	[id_estado_articulo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_unif_estado_articulo] UNIQUE NONCLUSTERED 
(
	[nombre_estado] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 014 | Esquema base
 SET @fase=N'014 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[estado_estudiante](
	[id_estado_estudiante] [int] IDENTITY(1,1) NOT NULL,
	[nombre_estado] [nvarchar](40) NOT NULL,
 CONSTRAINT [PK_unif_estado_estudiante] PRIMARY KEY CLUSTERED 
(
	[id_estado_estudiante] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_unif_estado_estudiante_nombre] UNIQUE NONCLUSTERED 
(
	[nombre_estado] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 015 | Esquema base
 SET @fase=N'015 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[estudiante](
	[id_estudiante] [int] IDENTITY(1,1) NOT NULL,
	[id_usuario] [int] NULL,
	[numero_aspirante] [nvarchar](30) NULL,
	[numero_control] [nvarchar](30) NOT NULL,
	[situacion_registro] [nvarchar](40) NOT NULL,
	[nombreLegalEstudiante] [nvarchar](100) NOT NULL,
	[primerApellidoLegalEstudiante] [nvarchar](80) NULL,
	[segundoApellidoLegalEstudiante] [nvarchar](80) NULL,
	[nombre_identidad] [nvarchar](100) NULL,
	[id_genero] [nvarchar](30) NULL,
	[id_carrera] [nvarchar](30) NULL,
	[id_turno] [int] NULL,
	[id_periodo_ingreso] [int] NULL,
	[correoEstudiante] [nvarchar](180) NULL,
	[telefonoEstudiante] [nvarchar](30) NULL,
	[id_estado_estudiante] [nvarchar](40) NULL,
	[fecha_registro] [datetime2](0) NOT NULL,
 CONSTRAINT [PK_estudiante] PRIMARY KEY CLUSTERED 
(
	[id_estudiante] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_estudiante_numero_control] UNIQUE NONCLUSTERED 
(
	[numero_control] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 016 | Esquema base
 SET @fase=N'016 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[evaluacion_departamento](
	[id_evaluacion] [int] IDENTITY(1,1) NOT NULL,
	[id_inscripcion] [int] NOT NULL,
	[id_evaluable] [int] NOT NULL,
	[calificacion] [decimal](5, 2) NOT NULL,
	[observaciones] [nvarchar](500) NULL,
	[fecha_evaluacion] [datetime2](0) NOT NULL,
 CONSTRAINT [PK_evaluacion_departamento] PRIMARY KEY CLUSTERED 
(
	[id_evaluacion] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_evaluacion_alumno_evaluable] UNIQUE NONCLUSTERED 
(
	[id_inscripcion] ASC,
	[id_evaluable] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 017 | Esquema base
 SET @fase=N'017 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[evento_departamento](
	[id_evento] [int] IDENTITY(1,1) NOT NULL,
	[nombre_evento] [nvarchar](150) NOT NULL,
	[descripcion] [nvarchar](500) NULL,
	[fecha_inicio] [datetime2](0) NOT NULL,
	[fecha_fin] [datetime2](0) NOT NULL,
	[id_lugar] [int] NULL,
	[publico] [bit] NOT NULL,
	[estado_evento] [nvarchar](30) NOT NULL,
 CONSTRAINT [PK_evento_departamento] PRIMARY KEY CLUSTERED 
(
	[id_evento] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 018 | Esquema base
 SET @fase=N'018 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[genero_catalogo](
	[id_genero_catalogo] [int] IDENTITY(1,1) NOT NULL,
	[codigo] [nvarchar](30) NOT NULL,
	[nombre] [nvarchar](100) NOT NULL,
	[descripcion] [nvarchar](300) NULL,
	[activo] [bit] NOT NULL,
 CONSTRAINT [PK_genero_catalogo] PRIMARY KEY CLUSTERED 
(
	[id_genero_catalogo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_genero_catalogo_codigo] UNIQUE NONCLUSTERED 
(
	[codigo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 019 | Esquema base
 SET @fase=N'019 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[grupo](
	[id_grupo] [int] IDENTITY(1,1) NOT NULL,
	[id_actividad] [int] NOT NULL,
	[id_periodo] [int] NOT NULL,
	[id_turno] [int] NULL,
	[id_lugar] [int] NULL,
	[id_empleado] [int] NULL,
	[nombre_grupo] [nvarchar](80) NOT NULL,
	[tipo_grupo] [nvarchar](30) NOT NULL,
	[fecha_inicio] [date] NULL,
	[fecha_fin] [date] NULL,
	[fecha_cierre_inscripcion] [date] NULL,
	[cupo_maximo] [int] NOT NULL,
	[lugares_reservados] [int] NOT NULL,
	[horas_por_dia] [decimal](4, 2) NULL,
	[fecha_limite_calificaciones] [date] NULL,
	[estado_grupo] [nvarchar](30) NOT NULL,
	[docente_texto] [nvarchar](150) NULL,
	[horario_texto] [nvarchar](150) NULL,
 [sesion_conjunta] bit NOT NULL CONSTRAINT DF_sgcc_grupo_sesion_conjunta DEFAULT(0),
 CONSTRAINT [PK_grupo] PRIMARY KEY CLUSTERED 
(
	[id_grupo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 020 | Esquema base
 SET @fase=N'020 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[historial_estado_estudiante](
	[id_historial] [int] IDENTITY(1,1) NOT NULL,
	[id_estudiante] [int] NOT NULL,
	[estado_anterior] [nvarchar](40) NULL,
	[estado_nuevo] [nvarchar](40) NOT NULL,
	[motivo_cambio] [nvarchar](300) NULL,
	[id_usuario_cambio] [int] NULL,
	[fecha_cambio] [datetime2](0) NOT NULL,
 CONSTRAINT [PK_unif_historial_estado] PRIMARY KEY CLUSTERED 
(
	[id_historial] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 021 | Esquema base
 SET @fase=N'021 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[horario_academico](
	[id_horario_academico] [int] IDENTITY(1,1) NOT NULL,
	[id_estudiante] [int] NOT NULL,
	[id_periodo] [int] NOT NULL,
	[id_dia] [int] NOT NULL,
	[hora_inicio] [time](0) NOT NULL,
	[hora_fin] [time](0) NOT NULL,
	[nombre_materia] [nvarchar](100) NULL,
 CONSTRAINT [PK_unif_horario_academico] PRIMARY KEY CLUSTERED 
(
	[id_horario_academico] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 022 | Esquema base
 SET @fase=N'022 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[horarioGrupo](
	[id_horario] [int] IDENTITY(1,1) NOT NULL,
	[id_grupo] [int] NOT NULL,
	[id_dia] [int] NOT NULL,
	[hora_inicio] [time](0) NOT NULL,
	[hora_fin] [time](0) NOT NULL,
 CONSTRAINT [PK_unif_horario_grupo] PRIMARY KEY CLUSTERED 
(
	[id_horario] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_unif_horario_grupo] UNIQUE NONCLUSTERED 
(
	[id_grupo] ASC,
	[id_dia] ASC,
	[hora_inicio] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 023 | Esquema base
 SET @fase=N'023 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[incidencia](
	[id_incidencia] [int] IDENTITY(1,1) NOT NULL,
	[id_grupo] [int] NOT NULL,
	[id_estudiante] [int] NULL,
	[id_tipo_incidencia] [int] NOT NULL,
	[fecha_incidencia] [date] NOT NULL,
	[descripcion] [nvarchar](500) NOT NULL,
	[estado_incidencia] [nvarchar](10) NOT NULL,
	[respuesta] [nvarchar](500) NULL,
	[id_usuario_reporta] [int] NULL,
	[id_usuario_atiende] [int] NULL,
	[fecha_atencion] [datetime2](0) NULL,
 CONSTRAINT [PK_unif_incidencia] PRIMARY KEY CLUSTERED 
(
	[id_incidencia] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 024 | Esquema base
 SET @fase=N'024 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[inscripcion](
	[id_inscripcion] [int] IDENTITY(1,1) NOT NULL,
	[id_estudiante] [int] NOT NULL,
	[id_grupo] [int] NOT NULL,
	[id_periodo] [int] NOT NULL,
	[fecha_inscripcion] [datetime2](0) NOT NULL,
	[estado_inscripcion] [nvarchar](30) NOT NULL,
	[estado_admision] [nvarchar](30) NULL,
	[via_inscripcion] [nvarchar](30) NULL,
	[id_usuario_registro] [int] NULL,
	[semestre_estudiante] [tinyint] NULL,
	[fecha_validacion] [datetime2](0) NULL,
	[id_usuario_validacion] [int] NULL,
 CONSTRAINT [PK_inscripcion] PRIMARY KEY CLUSTERED 
(
	[id_inscripcion] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_inscripcion_estudiante_grupo] UNIQUE NONCLUSTERED 
(
	[id_estudiante] ASC,
	[id_grupo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 025 | Esquema base
 SET @fase=N'025 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[inventario_articulo](
	[id_articulo] [int] IDENTITY(1,1) NOT NULL,
	[nombre_articulo] [nvarchar](150) NOT NULL,
	[descripcion] [nvarchar](400) NULL,
	[unidad] [nvarchar](30) NOT NULL,
	[existencia] [decimal](12, 2) NOT NULL,
	[punto_reorden] [decimal](12, 2) NOT NULL,
	[articulo_activo] [bit] NOT NULL,
	[codigo] [nvarchar](30) NULL,
	[id_tipo_articulo] [int] NULL,
	[id_estado_articulo] [int] NULL,
	[id_actividad_extraescolar] [int] NULL,
	[cantidad_requerida] [int] NOT NULL,
 CONSTRAINT [PK_inventario_articulo] PRIMARY KEY CLUSTERED 
(
	[id_articulo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 026 | Esquema base
 SET @fase=N'026 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[inventario_movimiento](
	[id_movimiento] [bigint] IDENTITY(1,1) NOT NULL,
	[id_articulo] [int] NOT NULL,
	[tipo_movimiento] [nvarchar](10) NOT NULL,
	[cantidad] [decimal](12, 2) NOT NULL,
	[motivo] [nvarchar](250) NOT NULL,
	[id_usuario] [int] NULL,
	[fecha_movimiento] [datetime2](0) NOT NULL,
 CONSTRAINT [PK_inventario_movimiento] PRIMARY KEY CLUSTERED 
(
	[id_movimiento] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 027 | Esquema base
 SET @fase=N'027 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[lugar](
	[id_lugar] [int] IDENTITY(1,1) NOT NULL,
	[nombre_lugar] [nvarchar](100) NOT NULL,
	[descripcion] [nvarchar](250) NULL,
	[capacidad] [int] NULL,
	[lugar_activo] [bit] NOT NULL,
 CONSTRAINT [PK_lugar] PRIMARY KEY CLUSTERED 
(
	[id_lugar] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 028 | Esquema base
 SET @fase=N'028 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[medida_estudiante](
	[id_medida] [int] IDENTITY(1,1) NOT NULL,
	[id_estudiante] [int] NOT NULL,
	[id_periodo] [int] NOT NULL,
	[altura_cm] [decimal](5, 2) NULL,
	[peso_kg] [decimal](5, 2) NULL,
	[talla_playera] [nvarchar](10) NULL,
	[talla_pantalon] [nvarchar](10) NULL,
	[fecha_registro] [datetime2](0) NOT NULL,
 CONSTRAINT [PK_unif_medida_estudiante] PRIMARY KEY CLUSTERED 
(
	[id_medida] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_unif_medida_estudiante_periodo] UNIQUE NONCLUSTERED 
(
	[id_estudiante] ASC,
	[id_periodo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 029 | Esquema base
 SET @fase=N'029 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[parametro_sistema](
	[clave] [nvarchar](50) NOT NULL,
	[valor] [nvarchar](100) NOT NULL,
	[descripcion] [nvarchar](200) NULL,
 CONSTRAINT [PK_unif_parametro_sistema] PRIMARY KEY CLUSTERED 
(
	[clave] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 030 | Esquema base
 SET @fase=N'030 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[periodo](
	[id_periodo] [int] IDENTITY(1,1) NOT NULL,
	[nombre_periodo] [nvarchar](80) NOT NULL,
	[fecha_inicio] [date] NOT NULL,
	[fecha_fin] [date] NOT NULL,
	[fecha_limite_cambios] [date] NULL,
	[periodo_actual] [bit] NOT NULL,
	[periodo_activo] [bit] NOT NULL,
 CONSTRAINT [PK_periodo] PRIMARY KEY CLUSTERED 
(
	[id_periodo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_periodo_nombre] UNIQUE NONCLUSTERED 
(
	[nombre_periodo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 031 | Esquema base
 SET @fase=N'031 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[registro_abandono](
	[id_registro_abandono] [int] IDENTITY(1,1) NOT NULL,
	[id_inscripcion] [int] NOT NULL,
	[id_causa] [int] NOT NULL,
	[fecha_abandono] [date] NOT NULL,
	[observaciones] [nvarchar](500) NULL,
	[id_usuario_registro] [int] NULL,
	[estado_registro] [nvarchar](20) NOT NULL,
 CONSTRAINT [PK_unif_registro_abandono] PRIMARY KEY CLUSTERED 
(
	[id_registro_abandono] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 032 | Esquema base
 SET @fase=N'032 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[reporte](
	[id_reporte] [int] IDENTITY(1,1) NOT NULL,
	[folio] [nvarchar](60) NOT NULL,
	[id_periodo] [int] NULL,
	[tipo_reporte] [nvarchar](80) NOT NULL,
	[fecha_generacion] [datetime2](0) NOT NULL,
	[contenido_json] [nvarchar](max) NULL,
	[ruta_pdf] [nvarchar](500) NULL,
	[ruta_excel] [nvarchar](500) NULL,
	[id_usuario_genero] [int] NULL,
	[estado_reporte] [nvarchar](30) NOT NULL,
 CONSTRAINT [PK_reporte] PRIMARY KEY CLUSTERED 
(
	[id_reporte] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_reporte_folio] UNIQUE NONCLUSTERED 
(
	[folio] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY] TEXTIMAGE_ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 033 | Esquema base
 SET @fase=N'033 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[rol](
	[id_rol] [int] IDENTITY(1,1) NOT NULL,
	[nombre_rol] [nvarchar](60) NOT NULL,
	[descripcion] [nvarchar](250) NULL,
	[rol_activo] [bit] NOT NULL,
 CONSTRAINT [PK_rol] PRIMARY KEY CLUSTERED 
(
	[id_rol] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_rol_nombre] UNIQUE NONCLUSTERED 
(
	[nombre_rol] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 034 | Esquema base
 SET @fase=N'034 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[rubrica_departamento](
	[id_rubrica] [int] IDENTITY(1,1) NOT NULL,
	[id_grupo] [int] NOT NULL,
	[nombre_criterio] [nvarchar](150) NOT NULL,
	[ponderacion] [decimal](5, 2) NOT NULL,
	[descripcion] [nvarchar](400) NULL,
	[rubrica_activa] [bit] NOT NULL,
 CONSTRAINT [PK_rubrica_departamento] PRIMARY KEY CLUSTERED 
(
	[id_rubrica] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 035 | Esquema base
 SET @fase=N'035 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[solicitud_cambio](
	[id_solicitud] [int] IDENTITY(1,1) NOT NULL,
	[id_inscripcion] [int] NOT NULL,
	[id_grupo_nuevo] [int] NOT NULL,
	[motivo] [nvarchar](300) NOT NULL,
	[fecha_solicitud] [datetime2](0) NOT NULL,
	[estado_solicitud] [nvarchar](15) NOT NULL,
	[respuesta] [nvarchar](300) NULL,
	[id_usuario_resuelve] [int] NULL,
	[fecha_resolucion] [datetime2](0) NULL,
 CONSTRAINT [PK_unif_solicitud] PRIMARY KEY CLUSTERED 
(
	[id_solicitud] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 036 | Esquema base
 SET @fase=N'036 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[tipo_articulo](
	[id_tipo_articulo] [int] IDENTITY(1,1) NOT NULL,
	[nombre_tipo] [nvarchar](50) NOT NULL,
 CONSTRAINT [PK_unif_tipo_articulo] PRIMARY KEY CLUSTERED 
(
	[id_tipo_articulo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_unif_tipo_articulo] UNIQUE NONCLUSTERED 
(
	[nombre_tipo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 037 | Esquema base
 SET @fase=N'037 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[tipo_incidencia](
	[id_tipo_incidencia] [int] IDENTITY(1,1) NOT NULL,
	[nombre_tipo] [nvarchar](60) NOT NULL,
 CONSTRAINT [PK_unif_tipo_incidencia] PRIMARY KEY CLUSTERED 
(
	[id_tipo_incidencia] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_unif_tipo_incidencia_nombre] UNIQUE NONCLUSTERED 
(
	[nombre_tipo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 038 | Esquema base
 SET @fase=N'038 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[turno](
	[id_turno] [int] IDENTITY(1,1) NOT NULL,
	[nombre_turno] [nvarchar](40) NOT NULL,
	[hora_inicio] [time](0) NULL,
	[hora_fin] [time](0) NULL,
	[turno_activo] [bit] NOT NULL,
 CONSTRAINT [PK_turno] PRIMARY KEY CLUSTERED 
(
	[id_turno] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_turno_nombre] UNIQUE NONCLUSTERED 
(
	[nombre_turno] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 039 | Esquema base
 SET @fase=N'039 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[usuario](
	[id_usuario] [int] IDENTITY(1,1) NOT NULL,
	[id_rol] [int] NOT NULL,
	[usuario_login] [nvarchar](80) NOT NULL,
	[contrasena_hash] [nvarchar](255) NOT NULL,
	[requiere_cambio_contrasena] [bit] NOT NULL,
	[usuario_activo] [bit] NOT NULL,
	[fecha_creacion] [datetime2](0) NOT NULL,
	[ultimo_acceso] [datetime2](0) NULL,
 CONSTRAINT [PK_usuario] PRIMARY KEY CLUSTERED 
(
	[id_usuario] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT [UQ_usuario_login] UNIQUE NONCLUSTERED 
(
	[usuario_login] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 040 | Esquema base
 SET @fase=N'040 | Esquema base';
 SET @sql=N'CREATE TABLE [dbo].[validacion_departamento](
	[id_validacion] [bigint] IDENTITY(1,1) NOT NULL,
	[id_inscripcion] [int] NOT NULL,
	[resultado] [nvarchar](30) NOT NULL,
	[observaciones] [nvarchar](500) NULL,
	[id_usuario] [int] NOT NULL,
	[fecha_validacion] [datetime2](0) NOT NULL,
 CONSTRAINT [PK_validacion_departamento] PRIMARY KEY CLUSTERED 
(
	[id_validacion] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 041 | Esquema base
 SET @fase=N'041 | Esquema base';
 SET @sql=N'CREATE NONCLUSTERED INDEX [IX_asistencia_fecha] ON [dbo].[asistencia]
(
	[fecha_clase] ASC,
	[estado_asistencia] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 042 | Esquema base
 SET @fase=N'042 | Esquema base';
 SET @sql=N'CREATE NONCLUSTERED INDEX [IX_calificacion_fecha] ON [dbo].[calificacion]
(
	[fecha_registro] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 043 | Esquema base
 SET @fase=N'043 | Esquema base';
 SET @sql=N'CREATE UNIQUE NONCLUSTERED INDEX [UQ_empleado_numero] ON [dbo].[empleado]
(
	[numero_empleado] ASC
)
WHERE ([numero_empleado] IS NOT NULL)
WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, IGNORE_DUP_KEY = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 044 | Esquema base
 SET @fase=N'044 | Esquema base';
 SET @sql=N'CREATE UNIQUE NONCLUSTERED INDEX [UQ_empleado_usuario] ON [dbo].[empleado]
(
	[id_usuario] ASC
)
WHERE ([id_usuario] IS NOT NULL)
WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, IGNORE_DUP_KEY = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 045 | Esquema base
 SET @fase=N'045 | Esquema base';
 SET @sql=N'CREATE UNIQUE NONCLUSTERED INDEX [UQ_estudiante_usuario] ON [dbo].[estudiante]
(
	[id_usuario] ASC
)
WHERE ([id_usuario] IS NOT NULL)
WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, IGNORE_DUP_KEY = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 046 | Esquema base
 SET @fase=N'046 | Esquema base';
 SET @sql=N'CREATE NONCLUSTERED INDEX [IX_grupo_periodo_estado] ON [dbo].[grupo]
(
	[id_periodo] ASC,
	[estado_grupo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 047 | Esquema base
 SET @fase=N'047 | Esquema base';
 SET @sql=N'CREATE NONCLUSTERED INDEX [IX_inscripcion_estado] ON [dbo].[inscripcion]
(
	[estado_inscripcion] ASC,
	[id_periodo] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 048 | Esquema base
 SET @fase=N'048 | Esquema base';
 SET @sql=N'CREATE NONCLUSTERED INDEX [IX_jefe_inscripcion_alumno_periodo] ON [dbo].[inscripcion]
(
	[id_estudiante] ASC,
	[id_periodo] ASC,
	[estado_inscripcion] ASC
)
INCLUDE([id_grupo]) WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 049 | Esquema base
 SET @fase=N'049 | Esquema base';
 SET @sql=N'CREATE NONCLUSTERED INDEX [IX_jefe_inscripcion_grupo_estado] ON [dbo].[inscripcion]
(
	[id_grupo] ASC,
	[estado_inscripcion] ASC
)
INCLUDE([id_estudiante],[id_periodo]) WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, SORT_IN_TEMPDB = OFF, DROP_EXISTING = OFF, ONLINE = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 050 | Esquema base
 SET @fase=N'050 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad] ADD  CONSTRAINT [DF_actividad_creditos]  DEFAULT ((0)) FOR [creditos]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 051 | Esquema base
 SET @fase=N'051 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad] ADD  CONSTRAINT [DF_actividad_publicacion]  DEFAULT (N''Borrador'') FOR [estado_publicacion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 052 | Esquema base
 SET @fase=N'052 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad_evaluable_departamento] ADD  CONSTRAINT [DF_evaluable_peso]  DEFAULT ((0)) FOR [ponderacion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 053 | Esquema base
 SET @fase=N'053 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad_evaluable_departamento] ADD  CONSTRAINT [DF_evaluable_activa]  DEFAULT ((1)) FOR [evaluable_activa]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 054 | Esquema base
 SET @fase=N'054 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad_extraescolar] ADD  CONSTRAINT [DF_actividad_extraescolar_activa]  DEFAULT ((1)) FOR [activa]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 055 | Esquema base
 SET @fase=N'055 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[asistencia] ADD  CONSTRAINT [DF_asistencia_fecha]  DEFAULT (sysdatetime()) FOR [fecha_registro]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 056 | Esquema base
 SET @fase=N'056 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[auditoria] ADD  CONSTRAINT [DF_auditoria_fecha]  DEFAULT (sysdatetime()) FOR [fecha]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 057 | Esquema base
 SET @fase=N'057 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[calificacion] ADD  CONSTRAINT [DF_calificacion_faltas]  DEFAULT ((0)) FOR [faltas_manual]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 058 | Esquema base
 SET @fase=N'058 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[calificacion] ADD  CONSTRAINT [DF_calificacion_fecha]  DEFAULT (sysdatetime()) FOR [fecha_registro]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 059 | Esquema base
 SET @fase=N'059 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[carrera] ADD  CONSTRAINT [DF_unif_carrera_activa]  DEFAULT ((1)) FOR [carrera_activa]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 060 | Esquema base
 SET @fase=N'060 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[categoria_actividad] ADD  CONSTRAINT [DF_categoria_activa]  DEFAULT ((1)) FOR [categoria_activa]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 061 | Esquema base
 SET @fase=N'061 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[causa_abandono] ADD  CONSTRAINT [DF_unif_causa_activa]  DEFAULT ((1)) FOR [causa_activa]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 062 | Esquema base
 SET @fase=N'062 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia] ADD  CONSTRAINT [DF_constancia_creditos]  DEFAULT ((0)) FOR [creditos_otorgados]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 063 | Esquema base
 SET @fase=N'063 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia] ADD  CONSTRAINT [DF_constancia_generacion]  DEFAULT (sysdatetime()) FOR [fecha_generacion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 064 | Esquema base
 SET @fase=N'064 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia] ADD  CONSTRAINT [DF_constancia_estado]  DEFAULT (N''Generada'') FOR [estado_constancia]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 065 | Esquema base
 SET @fase=N'065 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[empleado] ADD  CONSTRAINT [DF_empleado_estado]  DEFAULT (N''Activo'') FOR [EstadoEmpleado]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 066 | Esquema base
 SET @fase=N'066 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[estudiante] ADD  CONSTRAINT [DF_estudiante_situacion]  DEFAULT (N''Activo'') FOR [situacion_registro]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 067 | Esquema base
 SET @fase=N'067 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[estudiante] ADD  CONSTRAINT [DF_estudiante_fecha]  DEFAULT (sysdatetime()) FOR [fecha_registro]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 068 | Esquema base
 SET @fase=N'068 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evaluacion_departamento] ADD  CONSTRAINT [DF_evaluacion_fecha]  DEFAULT (sysdatetime()) FOR [fecha_evaluacion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 069 | Esquema base
 SET @fase=N'069 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evento_departamento] ADD  CONSTRAINT [DF_evento_publico]  DEFAULT ((1)) FOR [publico]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 070 | Esquema base
 SET @fase=N'070 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evento_departamento] ADD  CONSTRAINT [DF_evento_estado]  DEFAULT (N''Programado'') FOR [estado_evento]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 071 | Esquema base
 SET @fase=N'071 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[genero_catalogo] ADD  CONSTRAINT [DF_genero_catalogo_activo]  DEFAULT ((1)) FOR [activo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 072 | Esquema base
 SET @fase=N'072 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] ADD  CONSTRAINT [DF_grupo_tipo]  DEFAULT (N''Extraescolar'') FOR [tipo_grupo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 073 | Esquema base
 SET @fase=N'073 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] ADD  CONSTRAINT [DF_grupo_cupo]  DEFAULT ((0)) FOR [cupo_maximo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 074 | Esquema base
 SET @fase=N'074 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] ADD  CONSTRAINT [DF_grupo_reservados]  DEFAULT ((0)) FOR [lugares_reservados]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 075 | Esquema base
 SET @fase=N'075 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] ADD  CONSTRAINT [DF_grupo_estado]  DEFAULT (N''Planeacion'') FOR [estado_grupo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 076 | Esquema base
 SET @fase=N'076 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[historial_estado_estudiante] ADD  CONSTRAINT [DF_unif_historial_fecha]  DEFAULT (sysdatetime()) FOR [fecha_cambio]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 077 | Esquema base
 SET @fase=N'077 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia] ADD  CONSTRAINT [DF_unif_incidencia_estado]  DEFAULT (N''Abierta'') FOR [estado_incidencia]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 078 | Esquema base
 SET @fase=N'078 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion] ADD  CONSTRAINT [DF_inscripcion_fecha]  DEFAULT (sysdatetime()) FOR [fecha_inscripcion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 079 | Esquema base
 SET @fase=N'079 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion] ADD  CONSTRAINT [DF_inscripcion_estado]  DEFAULT (N''Pendiente'') FOR [estado_inscripcion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 080 | Esquema base
 SET @fase=N'080 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo] ADD  CONSTRAINT [DF_articulo_unidad]  DEFAULT (N''pieza'') FOR [unidad]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 081 | Esquema base
 SET @fase=N'081 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo] ADD  CONSTRAINT [DF_articulo_existencia]  DEFAULT ((0)) FOR [existencia]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 082 | Esquema base
 SET @fase=N'082 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo] ADD  CONSTRAINT [DF_articulo_reorden]  DEFAULT ((0)) FOR [punto_reorden]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 083 | Esquema base
 SET @fase=N'083 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo] ADD  CONSTRAINT [DF_articulo_activo]  DEFAULT ((1)) FOR [articulo_activo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 084 | Esquema base
 SET @fase=N'084 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo] ADD  CONSTRAINT [DF_unif_cantidad_requerida]  DEFAULT ((0)) FOR [cantidad_requerida]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 085 | Esquema base
 SET @fase=N'085 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_movimiento] ADD  CONSTRAINT [DF_mov_fecha]  DEFAULT (sysdatetime()) FOR [fecha_movimiento]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 086 | Esquema base
 SET @fase=N'086 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[lugar] ADD  CONSTRAINT [DF_lugar_activo]  DEFAULT ((1)) FOR [lugar_activo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 087 | Esquema base
 SET @fase=N'087 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[medida_estudiante] ADD  CONSTRAINT [DF_unif_medida_fecha]  DEFAULT (sysdatetime()) FOR [fecha_registro]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 088 | Esquema base
 SET @fase=N'088 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[periodo] ADD  CONSTRAINT [DF_periodo_actual]  DEFAULT ((0)) FOR [periodo_actual]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 089 | Esquema base
 SET @fase=N'089 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[periodo] ADD  CONSTRAINT [DF_unif_periodo_activo]  DEFAULT ((1)) FOR [periodo_activo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 090 | Esquema base
 SET @fase=N'090 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[registro_abandono] ADD  CONSTRAINT [DF_unif_abandono_estado]  DEFAULT (N''Activo'') FOR [estado_registro]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 091 | Esquema base
 SET @fase=N'091 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[reporte] ADD  CONSTRAINT [DF_reporte_fecha]  DEFAULT (sysdatetime()) FOR [fecha_generacion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 092 | Esquema base
 SET @fase=N'092 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[reporte] ADD  CONSTRAINT [DF_unif_reporte_estado]  DEFAULT (N''Vigente'') FOR [estado_reporte]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 093 | Esquema base
 SET @fase=N'093 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[rol] ADD  CONSTRAINT [DF_rol_activo]  DEFAULT ((1)) FOR [rol_activo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 094 | Esquema base
 SET @fase=N'094 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[rubrica_departamento] ADD  CONSTRAINT [DF_rubrica_activa]  DEFAULT ((1)) FOR [rubrica_activa]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 095 | Esquema base
 SET @fase=N'095 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[solicitud_cambio] ADD  CONSTRAINT [DF_unif_solicitud_fecha]  DEFAULT (sysdatetime()) FOR [fecha_solicitud]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 096 | Esquema base
 SET @fase=N'096 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[solicitud_cambio] ADD  CONSTRAINT [DF_unif_solicitud_estado]  DEFAULT (N''Pendiente'') FOR [estado_solicitud]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 097 | Esquema base
 SET @fase=N'097 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[turno] ADD  CONSTRAINT [DF_turno_activo]  DEFAULT ((1)) FOR [turno_activo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 098 | Esquema base
 SET @fase=N'098 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[usuario] ADD  CONSTRAINT [DF_usuario_cambio]  DEFAULT ((1)) FOR [requiere_cambio_contrasena]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 099 | Esquema base
 SET @fase=N'099 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[usuario] ADD  CONSTRAINT [DF_usuario_activo]  DEFAULT ((1)) FOR [usuario_activo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 100 | Esquema base
 SET @fase=N'100 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[usuario] ADD  CONSTRAINT [DF_usuario_fecha]  DEFAULT (sysdatetime()) FOR [fecha_creacion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 101 | Esquema base
 SET @fase=N'101 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[validacion_departamento] ADD  CONSTRAINT [DF_val_fecha]  DEFAULT (sysdatetime()) FOR [fecha_validacion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 102 | Esquema base
 SET @fase=N'102 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad]  WITH CHECK ADD  CONSTRAINT [FK_actividad_categoria] FOREIGN KEY([id_categoria])
REFERENCES [dbo].[categoria_actividad] ([id_categoria])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 103 | Esquema base
 SET @fase=N'103 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad] CHECK CONSTRAINT [FK_actividad_categoria]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 104 | Esquema base
 SET @fase=N'104 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad]  WITH CHECK ADD  CONSTRAINT [FK_actividad_extraescolar] FOREIGN KEY([id_actividad_extraescolar])
REFERENCES [dbo].[actividad_extraescolar] ([id_actividad_extraescolar])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 105 | Esquema base
 SET @fase=N'105 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad] CHECK CONSTRAINT [FK_actividad_extraescolar]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 106 | Esquema base
 SET @fase=N'106 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad_evaluable_departamento]  WITH CHECK ADD  CONSTRAINT [FK_evaluable_grupo] FOREIGN KEY([id_grupo])
REFERENCES [dbo].[grupo] ([id_grupo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 107 | Esquema base
 SET @fase=N'107 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad_evaluable_departamento] CHECK CONSTRAINT [FK_evaluable_grupo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 108 | Esquema base
 SET @fase=N'108 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad_evaluable_departamento]  WITH CHECK ADD  CONSTRAINT [FK_evaluable_rubrica] FOREIGN KEY([id_rubrica])
REFERENCES [dbo].[rubrica_departamento] ([id_rubrica])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 109 | Esquema base
 SET @fase=N'109 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad_evaluable_departamento] CHECK CONSTRAINT [FK_evaluable_rubrica]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 110 | Esquema base
 SET @fase=N'110 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[asistencia]  WITH CHECK ADD  CONSTRAINT [FK_asistencia_inscripcion] FOREIGN KEY([id_inscripcion])
REFERENCES [dbo].[inscripcion] ([id_inscripcion])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 111 | Esquema base
 SET @fase=N'111 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[asistencia] CHECK CONSTRAINT [FK_asistencia_inscripcion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 112 | Esquema base
 SET @fase=N'112 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[asistencia]  WITH CHECK ADD  CONSTRAINT [FK_asistencia_usuario] FOREIGN KEY([id_usuario_registro])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 113 | Esquema base
 SET @fase=N'113 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[asistencia] CHECK CONSTRAINT [FK_asistencia_usuario]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 114 | Esquema base
 SET @fase=N'114 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[auditoria]  WITH CHECK ADD  CONSTRAINT [FK_auditoria_usuario] FOREIGN KEY([id_usuario])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 115 | Esquema base
 SET @fase=N'115 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[auditoria] CHECK CONSTRAINT [FK_auditoria_usuario]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 116 | Esquema base
 SET @fase=N'116 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[calificacion]  WITH CHECK ADD  CONSTRAINT [FK_calificacion_inscripcion] FOREIGN KEY([id_inscripcion])
REFERENCES [dbo].[inscripcion] ([id_inscripcion])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 117 | Esquema base
 SET @fase=N'117 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[calificacion] CHECK CONSTRAINT [FK_calificacion_inscripcion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 118 | Esquema base
 SET @fase=N'118 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[calificacion]  WITH CHECK ADD  CONSTRAINT [FK_calificacion_usuario] FOREIGN KEY([id_usuario_registro])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 119 | Esquema base
 SET @fase=N'119 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[calificacion] CHECK CONSTRAINT [FK_calificacion_usuario]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 120 | Esquema base
 SET @fase=N'120 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia]  WITH CHECK ADD  CONSTRAINT [FK_constancia_actividad] FOREIGN KEY([id_actividad])
REFERENCES [dbo].[actividad] ([id_actividad])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 121 | Esquema base
 SET @fase=N'121 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia] CHECK CONSTRAINT [FK_constancia_actividad]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 122 | Esquema base
 SET @fase=N'122 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia]  WITH CHECK ADD  CONSTRAINT [FK_constancia_estudiante] FOREIGN KEY([id_estudiante])
REFERENCES [dbo].[estudiante] ([id_estudiante])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 123 | Esquema base
 SET @fase=N'123 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia] CHECK CONSTRAINT [FK_constancia_estudiante]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 124 | Esquema base
 SET @fase=N'124 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia]  WITH CHECK ADD  CONSTRAINT [FK_constancia_usuario] FOREIGN KEY([id_usuario_genero])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 125 | Esquema base
 SET @fase=N'125 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia] CHECK CONSTRAINT [FK_constancia_usuario]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 126 | Esquema base
 SET @fase=N'126 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[empleado]  WITH CHECK ADD  CONSTRAINT [FK_empleado_usuario] FOREIGN KEY([id_usuario])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 127 | Esquema base
 SET @fase=N'127 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[empleado] CHECK CONSTRAINT [FK_empleado_usuario]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 128 | Esquema base
 SET @fase=N'128 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[estudiante]  WITH CHECK ADD  CONSTRAINT [FK_estudiante_periodo] FOREIGN KEY([id_periodo_ingreso])
REFERENCES [dbo].[periodo] ([id_periodo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 129 | Esquema base
 SET @fase=N'129 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[estudiante] CHECK CONSTRAINT [FK_estudiante_periodo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 130 | Esquema base
 SET @fase=N'130 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[estudiante]  WITH CHECK ADD  CONSTRAINT [FK_estudiante_turno] FOREIGN KEY([id_turno])
REFERENCES [dbo].[turno] ([id_turno])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 131 | Esquema base
 SET @fase=N'131 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[estudiante] CHECK CONSTRAINT [FK_estudiante_turno]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 132 | Esquema base
 SET @fase=N'132 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[estudiante]  WITH CHECK ADD  CONSTRAINT [FK_estudiante_usuario] FOREIGN KEY([id_usuario])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 133 | Esquema base
 SET @fase=N'133 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[estudiante] CHECK CONSTRAINT [FK_estudiante_usuario]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 134 | Esquema base
 SET @fase=N'134 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evaluacion_departamento]  WITH CHECK ADD  CONSTRAINT [FK_evaluacion_evaluable] FOREIGN KEY([id_evaluable])
REFERENCES [dbo].[actividad_evaluable_departamento] ([id_evaluable])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 135 | Esquema base
 SET @fase=N'135 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evaluacion_departamento] CHECK CONSTRAINT [FK_evaluacion_evaluable]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 136 | Esquema base
 SET @fase=N'136 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evaluacion_departamento]  WITH CHECK ADD  CONSTRAINT [FK_evaluacion_inscripcion] FOREIGN KEY([id_inscripcion])
REFERENCES [dbo].[inscripcion] ([id_inscripcion])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 137 | Esquema base
 SET @fase=N'137 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evaluacion_departamento] CHECK CONSTRAINT [FK_evaluacion_inscripcion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 138 | Esquema base
 SET @fase=N'138 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evento_departamento]  WITH CHECK ADD  CONSTRAINT [FK_evento_lugar] FOREIGN KEY([id_lugar])
REFERENCES [dbo].[lugar] ([id_lugar])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 139 | Esquema base
 SET @fase=N'139 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evento_departamento] CHECK CONSTRAINT [FK_evento_lugar]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 140 | Esquema base
 SET @fase=N'140 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo]  WITH CHECK ADD  CONSTRAINT [FK_grupo_actividad] FOREIGN KEY([id_actividad])
REFERENCES [dbo].[actividad] ([id_actividad])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 141 | Esquema base
 SET @fase=N'141 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] CHECK CONSTRAINT [FK_grupo_actividad]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 142 | Esquema base
 SET @fase=N'142 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo]  WITH CHECK ADD  CONSTRAINT [FK_grupo_empleado] FOREIGN KEY([id_empleado])
REFERENCES [dbo].[empleado] ([id_empleado])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 143 | Esquema base
 SET @fase=N'143 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] CHECK CONSTRAINT [FK_grupo_empleado]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 144 | Esquema base
 SET @fase=N'144 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo]  WITH CHECK ADD  CONSTRAINT [FK_grupo_lugar] FOREIGN KEY([id_lugar])
REFERENCES [dbo].[lugar] ([id_lugar])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 145 | Esquema base
 SET @fase=N'145 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] CHECK CONSTRAINT [FK_grupo_lugar]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 146 | Esquema base
 SET @fase=N'146 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo]  WITH CHECK ADD  CONSTRAINT [FK_grupo_periodo] FOREIGN KEY([id_periodo])
REFERENCES [dbo].[periodo] ([id_periodo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 147 | Esquema base
 SET @fase=N'147 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] CHECK CONSTRAINT [FK_grupo_periodo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 148 | Esquema base
 SET @fase=N'148 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo]  WITH CHECK ADD  CONSTRAINT [FK_grupo_turno] FOREIGN KEY([id_turno])
REFERENCES [dbo].[turno] ([id_turno])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 149 | Esquema base
 SET @fase=N'149 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] CHECK CONSTRAINT [FK_grupo_turno]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 150 | Esquema base
 SET @fase=N'150 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[historial_estado_estudiante]  WITH CHECK ADD  CONSTRAINT [FK_unif_historial_est] FOREIGN KEY([id_estudiante])
REFERENCES [dbo].[estudiante] ([id_estudiante])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 151 | Esquema base
 SET @fase=N'151 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[historial_estado_estudiante] CHECK CONSTRAINT [FK_unif_historial_est]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 152 | Esquema base
 SET @fase=N'152 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[historial_estado_estudiante]  WITH CHECK ADD  CONSTRAINT [FK_unif_historial_usu] FOREIGN KEY([id_usuario_cambio])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 153 | Esquema base
 SET @fase=N'153 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[historial_estado_estudiante] CHECK CONSTRAINT [FK_unif_historial_usu]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 154 | Esquema base
 SET @fase=N'154 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horario_academico]  WITH CHECK ADD  CONSTRAINT [FK_unif_ha_dia] FOREIGN KEY([id_dia])
REFERENCES [dbo].[dia_semana] ([id_dia])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 155 | Esquema base
 SET @fase=N'155 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horario_academico] CHECK CONSTRAINT [FK_unif_ha_dia]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 156 | Esquema base
 SET @fase=N'156 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horario_academico]  WITH CHECK ADD  CONSTRAINT [FK_unif_ha_est] FOREIGN KEY([id_estudiante])
REFERENCES [dbo].[estudiante] ([id_estudiante])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 157 | Esquema base
 SET @fase=N'157 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horario_academico] CHECK CONSTRAINT [FK_unif_ha_est]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 158 | Esquema base
 SET @fase=N'158 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horario_academico]  WITH CHECK ADD  CONSTRAINT [FK_unif_ha_periodo] FOREIGN KEY([id_periodo])
REFERENCES [dbo].[periodo] ([id_periodo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 159 | Esquema base
 SET @fase=N'159 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horario_academico] CHECK CONSTRAINT [FK_unif_ha_periodo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 160 | Esquema base
 SET @fase=N'160 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horarioGrupo]  WITH CHECK ADD  CONSTRAINT [FK_unif_horario_dia] FOREIGN KEY([id_dia])
REFERENCES [dbo].[dia_semana] ([id_dia])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 161 | Esquema base
 SET @fase=N'161 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horarioGrupo] CHECK CONSTRAINT [FK_unif_horario_dia]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 162 | Esquema base
 SET @fase=N'162 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horarioGrupo]  WITH CHECK ADD  CONSTRAINT [FK_unif_horario_grupo] FOREIGN KEY([id_grupo])
REFERENCES [dbo].[grupo] ([id_grupo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 163 | Esquema base
 SET @fase=N'163 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horarioGrupo] CHECK CONSTRAINT [FK_unif_horario_grupo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 164 | Esquema base
 SET @fase=N'164 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia]  WITH CHECK ADD  CONSTRAINT [FK_unif_incidencia_atiende] FOREIGN KEY([id_usuario_atiende])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 165 | Esquema base
 SET @fase=N'165 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia] CHECK CONSTRAINT [FK_unif_incidencia_atiende]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 166 | Esquema base
 SET @fase=N'166 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia]  WITH CHECK ADD  CONSTRAINT [FK_unif_incidencia_est] FOREIGN KEY([id_estudiante])
REFERENCES [dbo].[estudiante] ([id_estudiante])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 167 | Esquema base
 SET @fase=N'167 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia] CHECK CONSTRAINT [FK_unif_incidencia_est]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 168 | Esquema base
 SET @fase=N'168 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia]  WITH CHECK ADD  CONSTRAINT [FK_unif_incidencia_grupo] FOREIGN KEY([id_grupo])
REFERENCES [dbo].[grupo] ([id_grupo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 169 | Esquema base
 SET @fase=N'169 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia] CHECK CONSTRAINT [FK_unif_incidencia_grupo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 170 | Esquema base
 SET @fase=N'170 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia]  WITH CHECK ADD  CONSTRAINT [FK_unif_incidencia_reporta] FOREIGN KEY([id_usuario_reporta])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 171 | Esquema base
 SET @fase=N'171 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia] CHECK CONSTRAINT [FK_unif_incidencia_reporta]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 172 | Esquema base
 SET @fase=N'172 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia]  WITH CHECK ADD  CONSTRAINT [FK_unif_incidencia_tipo] FOREIGN KEY([id_tipo_incidencia])
REFERENCES [dbo].[tipo_incidencia] ([id_tipo_incidencia])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 173 | Esquema base
 SET @fase=N'173 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia] CHECK CONSTRAINT [FK_unif_incidencia_tipo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 174 | Esquema base
 SET @fase=N'174 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion]  WITH CHECK ADD  CONSTRAINT [FK_inscripcion_estudiante] FOREIGN KEY([id_estudiante])
REFERENCES [dbo].[estudiante] ([id_estudiante])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 175 | Esquema base
 SET @fase=N'175 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion] CHECK CONSTRAINT [FK_inscripcion_estudiante]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 176 | Esquema base
 SET @fase=N'176 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion]  WITH CHECK ADD  CONSTRAINT [FK_inscripcion_grupo] FOREIGN KEY([id_grupo])
REFERENCES [dbo].[grupo] ([id_grupo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 177 | Esquema base
 SET @fase=N'177 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion] CHECK CONSTRAINT [FK_inscripcion_grupo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 178 | Esquema base
 SET @fase=N'178 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion]  WITH CHECK ADD  CONSTRAINT [FK_inscripcion_periodo] FOREIGN KEY([id_periodo])
REFERENCES [dbo].[periodo] ([id_periodo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 179 | Esquema base
 SET @fase=N'179 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion] CHECK CONSTRAINT [FK_inscripcion_periodo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 180 | Esquema base
 SET @fase=N'180 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion]  WITH CHECK ADD  CONSTRAINT [FK_inscripcion_usuario_registro] FOREIGN KEY([id_usuario_registro])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 181 | Esquema base
 SET @fase=N'181 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion] CHECK CONSTRAINT [FK_inscripcion_usuario_registro]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 182 | Esquema base
 SET @fase=N'182 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion]  WITH CHECK ADD  CONSTRAINT [FK_inscripcion_usuario_validacion] FOREIGN KEY([id_usuario_validacion])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 183 | Esquema base
 SET @fase=N'183 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inscripcion] CHECK CONSTRAINT [FK_inscripcion_usuario_validacion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 184 | Esquema base
 SET @fase=N'184 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo]  WITH CHECK ADD  CONSTRAINT [FK_unif_inventario_disciplina] FOREIGN KEY([id_actividad_extraescolar])
REFERENCES [dbo].[actividad_extraescolar] ([id_actividad_extraescolar])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 185 | Esquema base
 SET @fase=N'185 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo] CHECK CONSTRAINT [FK_unif_inventario_disciplina]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 186 | Esquema base
 SET @fase=N'186 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo]  WITH CHECK ADD  CONSTRAINT [FK_unif_inventario_estado] FOREIGN KEY([id_estado_articulo])
REFERENCES [dbo].[estado_articulo] ([id_estado_articulo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 187 | Esquema base
 SET @fase=N'187 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo] CHECK CONSTRAINT [FK_unif_inventario_estado]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 188 | Esquema base
 SET @fase=N'188 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo]  WITH CHECK ADD  CONSTRAINT [FK_unif_inventario_tipo] FOREIGN KEY([id_tipo_articulo])
REFERENCES [dbo].[tipo_articulo] ([id_tipo_articulo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 189 | Esquema base
 SET @fase=N'189 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo] CHECK CONSTRAINT [FK_unif_inventario_tipo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 190 | Esquema base
 SET @fase=N'190 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_movimiento]  WITH CHECK ADD  CONSTRAINT [FK_mov_art] FOREIGN KEY([id_articulo])
REFERENCES [dbo].[inventario_articulo] ([id_articulo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 191 | Esquema base
 SET @fase=N'191 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_movimiento] CHECK CONSTRAINT [FK_mov_art]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 192 | Esquema base
 SET @fase=N'192 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_movimiento]  WITH CHECK ADD  CONSTRAINT [FK_mov_usuario] FOREIGN KEY([id_usuario])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 193 | Esquema base
 SET @fase=N'193 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_movimiento] CHECK CONSTRAINT [FK_mov_usuario]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 194 | Esquema base
 SET @fase=N'194 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[medida_estudiante]  WITH CHECK ADD  CONSTRAINT [FK_unif_medida_estudiante] FOREIGN KEY([id_estudiante])
REFERENCES [dbo].[estudiante] ([id_estudiante])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 195 | Esquema base
 SET @fase=N'195 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[medida_estudiante] CHECK CONSTRAINT [FK_unif_medida_estudiante]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 196 | Esquema base
 SET @fase=N'196 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[medida_estudiante]  WITH CHECK ADD  CONSTRAINT [FK_unif_medida_periodo] FOREIGN KEY([id_periodo])
REFERENCES [dbo].[periodo] ([id_periodo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 197 | Esquema base
 SET @fase=N'197 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[medida_estudiante] CHECK CONSTRAINT [FK_unif_medida_periodo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 198 | Esquema base
 SET @fase=N'198 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[registro_abandono]  WITH CHECK ADD  CONSTRAINT [FK_unif_abandono_causa] FOREIGN KEY([id_causa])
REFERENCES [dbo].[causa_abandono] ([id_causa])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 199 | Esquema base
 SET @fase=N'199 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[registro_abandono] CHECK CONSTRAINT [FK_unif_abandono_causa]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 200 | Esquema base
 SET @fase=N'200 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[registro_abandono]  WITH CHECK ADD  CONSTRAINT [FK_unif_abandono_ins] FOREIGN KEY([id_inscripcion])
REFERENCES [dbo].[inscripcion] ([id_inscripcion])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 201 | Esquema base
 SET @fase=N'201 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[registro_abandono] CHECK CONSTRAINT [FK_unif_abandono_ins]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 202 | Esquema base
 SET @fase=N'202 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[registro_abandono]  WITH CHECK ADD  CONSTRAINT [FK_unif_abandono_usu] FOREIGN KEY([id_usuario_registro])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 203 | Esquema base
 SET @fase=N'203 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[registro_abandono] CHECK CONSTRAINT [FK_unif_abandono_usu]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 204 | Esquema base
 SET @fase=N'204 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[reporte]  WITH CHECK ADD  CONSTRAINT [FK_reporte_periodo] FOREIGN KEY([id_periodo])
REFERENCES [dbo].[periodo] ([id_periodo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 205 | Esquema base
 SET @fase=N'205 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[reporte] CHECK CONSTRAINT [FK_reporte_periodo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 206 | Esquema base
 SET @fase=N'206 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[reporte]  WITH CHECK ADD  CONSTRAINT [FK_reporte_usuario] FOREIGN KEY([id_usuario_genero])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 207 | Esquema base
 SET @fase=N'207 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[reporte] CHECK CONSTRAINT [FK_reporte_usuario]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 208 | Esquema base
 SET @fase=N'208 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[rubrica_departamento]  WITH CHECK ADD  CONSTRAINT [FK_rubrica_grupo] FOREIGN KEY([id_grupo])
REFERENCES [dbo].[grupo] ([id_grupo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 209 | Esquema base
 SET @fase=N'209 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[rubrica_departamento] CHECK CONSTRAINT [FK_rubrica_grupo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 210 | Esquema base
 SET @fase=N'210 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[solicitud_cambio]  WITH CHECK ADD  CONSTRAINT [FK_unif_solicitud_grupo] FOREIGN KEY([id_grupo_nuevo])
REFERENCES [dbo].[grupo] ([id_grupo])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 211 | Esquema base
 SET @fase=N'211 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[solicitud_cambio] CHECK CONSTRAINT [FK_unif_solicitud_grupo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 212 | Esquema base
 SET @fase=N'212 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[solicitud_cambio]  WITH CHECK ADD  CONSTRAINT [FK_unif_solicitud_ins] FOREIGN KEY([id_inscripcion])
REFERENCES [dbo].[inscripcion] ([id_inscripcion])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 213 | Esquema base
 SET @fase=N'213 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[solicitud_cambio] CHECK CONSTRAINT [FK_unif_solicitud_ins]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 214 | Esquema base
 SET @fase=N'214 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[solicitud_cambio]  WITH CHECK ADD  CONSTRAINT [FK_unif_solicitud_usuario] FOREIGN KEY([id_usuario_resuelve])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 215 | Esquema base
 SET @fase=N'215 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[solicitud_cambio] CHECK CONSTRAINT [FK_unif_solicitud_usuario]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 216 | Esquema base
 SET @fase=N'216 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[usuario]  WITH CHECK ADD  CONSTRAINT [FK_usuario_rol] FOREIGN KEY([id_rol])
REFERENCES [dbo].[rol] ([id_rol])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 217 | Esquema base
 SET @fase=N'217 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[usuario] CHECK CONSTRAINT [FK_usuario_rol]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 218 | Esquema base
 SET @fase=N'218 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[validacion_departamento]  WITH CHECK ADD  CONSTRAINT [FK_val_inscripcion] FOREIGN KEY([id_inscripcion])
REFERENCES [dbo].[inscripcion] ([id_inscripcion])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 219 | Esquema base
 SET @fase=N'219 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[validacion_departamento] CHECK CONSTRAINT [FK_val_inscripcion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 220 | Esquema base
 SET @fase=N'220 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[validacion_departamento]  WITH CHECK ADD  CONSTRAINT [FK_val_usuario] FOREIGN KEY([id_usuario])
REFERENCES [dbo].[usuario] ([id_usuario])';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 221 | Esquema base
 SET @fase=N'221 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[validacion_departamento] CHECK CONSTRAINT [FK_val_usuario]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 222 | Esquema base
 SET @fase=N'222 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad]  WITH CHECK ADD  CONSTRAINT [CK_actividad_creditos] CHECK  (([creditos]>=(0)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 223 | Esquema base
 SET @fase=N'223 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad] CHECK CONSTRAINT [CK_actividad_creditos]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 224 | Esquema base
 SET @fase=N'224 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad_evaluable_departamento]  WITH CHECK ADD  CONSTRAINT [CK_evaluable_peso] CHECK  (([ponderacion]>=(0) AND [ponderacion]<=(100)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 225 | Esquema base
 SET @fase=N'225 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[actividad_evaluable_departamento] CHECK CONSTRAINT [CK_evaluable_peso]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 226 | Esquema base
 SET @fase=N'226 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[calificacion]  WITH CHECK ADD  CONSTRAINT [CK_calificacion_faltas] CHECK  (([faltas_manual]>=(0)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 227 | Esquema base
 SET @fase=N'227 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[calificacion] CHECK CONSTRAINT [CK_calificacion_faltas]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 228 | Esquema base
 SET @fase=N'228 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[calificacion]  WITH CHECK ADD  CONSTRAINT [CK_calificacion_rango] CHECK  (([calificacion] IS NULL OR [calificacion]>=(0) AND [calificacion]<=(100)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 229 | Esquema base
 SET @fase=N'229 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[calificacion] CHECK CONSTRAINT [CK_calificacion_rango]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 230 | Esquema base
 SET @fase=N'230 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia]  WITH CHECK ADD  CONSTRAINT [CK_constancia_calificacion] CHECK  (([calificacion_final] IS NULL OR [calificacion_final]>=(0) AND [calificacion_final]<=(100)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 231 | Esquema base
 SET @fase=N'231 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia] CHECK CONSTRAINT [CK_constancia_calificacion]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 232 | Esquema base
 SET @fase=N'232 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia]  WITH CHECK ADD  CONSTRAINT [CK_constancia_creditos] CHECK  (([creditos_otorgados]>=(0)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 233 | Esquema base
 SET @fase=N'233 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[constancia] CHECK CONSTRAINT [CK_constancia_creditos]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 234 | Esquema base
 SET @fase=N'234 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evaluacion_departamento]  WITH CHECK ADD  CONSTRAINT [CK_evaluacion_nota] CHECK  (([calificacion]>=(0) AND [calificacion]<=(100)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 235 | Esquema base
 SET @fase=N'235 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evaluacion_departamento] CHECK CONSTRAINT [CK_evaluacion_nota]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 236 | Esquema base
 SET @fase=N'236 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evento_departamento]  WITH CHECK ADD  CONSTRAINT [CK_evento_fechas] CHECK  (([fecha_fin]>=[fecha_inicio]))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 237 | Esquema base
 SET @fase=N'237 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[evento_departamento] CHECK CONSTRAINT [CK_evento_fechas]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 238 | Esquema base
 SET @fase=N'238 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo]  WITH CHECK ADD  CONSTRAINT [CK_grupo_cupo] CHECK  (([cupo_maximo]>=(0) AND [lugares_reservados]>=(0) AND [lugares_reservados]<=[cupo_maximo]))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 239 | Esquema base
 SET @fase=N'239 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] CHECK CONSTRAINT [CK_grupo_cupo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 240 | Esquema base
 SET @fase=N'240 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo]  WITH CHECK ADD  CONSTRAINT [CK_grupo_fechas] CHECK  (([fecha_fin] IS NULL OR [fecha_inicio] IS NULL OR [fecha_fin]>=[fecha_inicio]))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 241 | Esquema base
 SET @fase=N'241 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[grupo] CHECK CONSTRAINT [CK_grupo_fechas]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 242 | Esquema base
 SET @fase=N'242 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horario_academico]  WITH CHECK ADD  CONSTRAINT [CK_unif_ha_horas] CHECK  (([hora_fin]>[hora_inicio]))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 243 | Esquema base
 SET @fase=N'243 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horario_academico] CHECK CONSTRAINT [CK_unif_ha_horas]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 244 | Esquema base
 SET @fase=N'244 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horarioGrupo]  WITH CHECK ADD  CONSTRAINT [CK_unif_horario_horas] CHECK  (([hora_fin]>[hora_inicio]))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 245 | Esquema base
 SET @fase=N'245 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[horarioGrupo] CHECK CONSTRAINT [CK_unif_horario_horas]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 246 | Esquema base
 SET @fase=N'246 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia]  WITH CHECK ADD  CONSTRAINT [CK_unif_incidencia_estado] CHECK  (([estado_incidencia]=N''Abierta'' OR [estado_incidencia]=N''Atendida''))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 247 | Esquema base
 SET @fase=N'247 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[incidencia] CHECK CONSTRAINT [CK_unif_incidencia_estado]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 248 | Esquema base
 SET @fase=N'248 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo]  WITH CHECK ADD  CONSTRAINT [CK_articulo_stock] CHECK  (([existencia]>=(0) AND [punto_reorden]>=(0)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 249 | Esquema base
 SET @fase=N'249 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_articulo] CHECK CONSTRAINT [CK_articulo_stock]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 250 | Esquema base
 SET @fase=N'250 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_movimiento]  WITH CHECK ADD  CONSTRAINT [CK_mov_cant] CHECK  (([cantidad]>(0)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 251 | Esquema base
 SET @fase=N'251 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_movimiento] CHECK CONSTRAINT [CK_mov_cant]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 252 | Esquema base
 SET @fase=N'252 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_movimiento]  WITH CHECK ADD  CONSTRAINT [CK_mov_tipo] CHECK  (([tipo_movimiento]=N''Entrada'' OR [tipo_movimiento]=N''Salida''))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 253 | Esquema base
 SET @fase=N'253 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[inventario_movimiento] CHECK CONSTRAINT [CK_mov_tipo]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 254 | Esquema base
 SET @fase=N'254 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[lugar]  WITH CHECK ADD  CONSTRAINT [CK_lugar_capacidad] CHECK  (([capacidad] IS NULL OR [capacidad]>=(0)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 255 | Esquema base
 SET @fase=N'255 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[lugar] CHECK CONSTRAINT [CK_lugar_capacidad]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 256 | Esquema base
 SET @fase=N'256 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[medida_estudiante]  WITH CHECK ADD  CONSTRAINT [CK_unif_altura] CHECK  (([altura_cm] IS NULL OR [altura_cm]>(0)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 257 | Esquema base
 SET @fase=N'257 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[medida_estudiante] CHECK CONSTRAINT [CK_unif_altura]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 258 | Esquema base
 SET @fase=N'258 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[medida_estudiante]  WITH CHECK ADD  CONSTRAINT [CK_unif_peso] CHECK  (([peso_kg] IS NULL OR [peso_kg]>(0)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 259 | Esquema base
 SET @fase=N'259 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[medida_estudiante] CHECK CONSTRAINT [CK_unif_peso]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 260 | Esquema base
 SET @fase=N'260 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[periodo]  WITH CHECK ADD  CONSTRAINT [CK_periodo_fechas] CHECK  (([fecha_fin]>=[fecha_inicio]))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 261 | Esquema base
 SET @fase=N'261 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[periodo] CHECK CONSTRAINT [CK_periodo_fechas]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 262 | Esquema base
 SET @fase=N'262 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[registro_abandono]  WITH CHECK ADD  CONSTRAINT [CK_unif_abandono_estado] CHECK  (([estado_registro]=N''Activo'' OR [estado_registro]=N''En revisión'' OR [estado_registro]=N''Cerrado''))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 263 | Esquema base
 SET @fase=N'263 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[registro_abandono] CHECK CONSTRAINT [CK_unif_abandono_estado]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 264 | Esquema base
 SET @fase=N'264 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[reporte]  WITH CHECK ADD  CONSTRAINT [CK_reporte_json] CHECK  (([contenido_json] IS NULL OR isjson([contenido_json])=(1)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 265 | Esquema base
 SET @fase=N'265 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[reporte] CHECK CONSTRAINT [CK_reporte_json]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 266 | Esquema base
 SET @fase=N'266 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[rubrica_departamento]  WITH CHECK ADD  CONSTRAINT [CK_rubrica_peso] CHECK  (([ponderacion]>=(0) AND [ponderacion]<=(100)))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 267 | Esquema base
 SET @fase=N'267 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[rubrica_departamento] CHECK CONSTRAINT [CK_rubrica_peso]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 268 | Esquema base
 SET @fase=N'268 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[solicitud_cambio]  WITH CHECK ADD  CONSTRAINT [CK_unif_solicitud_estado] CHECK  (([estado_solicitud]=N''Pendiente'' OR [estado_solicitud]=N''Autorizada'' OR [estado_solicitud]=N''Rechazada''))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 269 | Esquema base
 SET @fase=N'269 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[solicitud_cambio] CHECK CONSTRAINT [CK_unif_solicitud_estado]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 270 | Esquema base
 SET @fase=N'270 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[validacion_departamento]  WITH CHECK ADD  CONSTRAINT [CK_val_resultado] CHECK  (([resultado]=N''Validada'' OR [resultado]=N''Rechazada'' OR [resultado]=N''Pendiente''))';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 271 | Esquema base
 SET @fase=N'271 | Esquema base';
 SET @sql=N'ALTER TABLE [dbo].[validacion_departamento] CHECK CONSTRAINT [CK_val_resultado]';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 272 | Catálogo rol
 SET @fase=N'272 | Catálogo rol';
 SET @sql=N'SET IDENTITY_INSERT dbo.[rol] ON;
INSERT [dbo].[rol] ([id_rol], [nombre_rol], [descripcion], [rol_activo]) VALUES (1, N''Jefe de Departamento'', N''Supervision general y reportes del Departamento'', 1);
INSERT [dbo].[rol] ([id_rol], [nombre_rol], [descripcion], [rol_activo]) VALUES (2, N''Docente'', N''Gestion academica de los grupos asignados'', 1);
INSERT [dbo].[rol] ([id_rol], [nombre_rol], [descripcion], [rol_activo]) VALUES (3, N''Estudiante'', N''Consulta de actividades e inscripciones propias'', 1);
INSERT [dbo].[rol] ([id_rol], [nombre_rol], [descripcion], [rol_activo]) VALUES (4, N''Administrador'', N''Administración técnica, cuentas y seguridad del sistema'', 1);
INSERT [dbo].[rol] ([id_rol], [nombre_rol], [descripcion], [rol_activo]) VALUES (5, N''Secretaria'', N''Gestión de constancias, validación y reportes'', 1);
SET IDENTITY_INSERT dbo.[rol] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 273 | Catálogo carrera
 SET @fase=N'273 | Catálogo carrera';
 SET @sql=N'SET IDENTITY_INSERT dbo.[carrera] ON;
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (1, N''ARQ'', N''Arquitectura'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (2, N''CP'', N''Contador Público'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (3, N''IA'', N''Ingeniería en Administración'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (4, N''ICIV'', N''Ingeniería Civil'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (5, N''IDA'', N''Ingeniería en Desarrollo de Aplicaciones'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (6, N''IELE'', N''Ingeniería Eléctrica'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (7, N''IEM'', N''Ingeniería Electromecánica'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (8, N''IGE'', N''Ingeniería en Gestión Empresarial'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (9, N''ISC'', N''Ingeniería en Sistemas Computacionales'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (10, N''ITICS'', N''Ingeniería en Tecnologías de la Información y Comunicaciones'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (11, N''LA'', N''Licenciatura en Administración'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (12, N''LBIO'', N''Licenciatura en Biología'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (13, N''LTUR'', N''Licenciatura en Turismo'', 1);
INSERT [dbo].[carrera] ([id_carrera], [clave_carrera], [nombre_carrera], [carrera_activa]) VALUES (14, N''PAUB'', N''Profesional Asociado Universitario en Buceo'', 1);
SET IDENTITY_INSERT dbo.[carrera] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 274 | Catálogo categoria_actividad
 SET @fase=N'274 | Catálogo categoria_actividad';
 SET @sql=N'SET IDENTITY_INSERT dbo.[categoria_actividad] ON;
INSERT [dbo].[categoria_actividad] ([id_categoria], [nombre_categoria], [descripcion], [categoria_activa]) VALUES (1, N''Deportiva'', N''Actividades físicas y deportivas que fomentan la salud, la disciplina, el trabajo en equipo y el desarrollo de habilidades motrices.'', 1);
INSERT [dbo].[categoria_actividad] ([id_categoria], [nombre_categoria], [descripcion], [categoria_activa]) VALUES (2, N''Cultural'', N''Actividades que promueven la expresión artística, la creatividad, la identidad cultural y el desarrollo integral del estudiante.'', 1);
INSERT [dbo].[categoria_actividad] ([id_categoria], [nombre_categoria], [descripcion], [categoria_activa]) VALUES (3, N''Académica'', N''Actividades complementarias que fortalecen los conocimientos, las habilidades intelectuales y las competencias de formación profesional del estudiante.'', 1);
INSERT [dbo].[categoria_actividad] ([id_categoria], [nombre_categoria], [descripcion], [categoria_activa]) VALUES (4, N''Cívica'', N''Actividades orientadas al fortalecimiento de los valores cívicos, el respeto a los símbolos patrios, la disciplina y la identidad institucional.'', 1);
SET IDENTITY_INSERT dbo.[categoria_actividad] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 275 | Catálogo dia_semana
 SET @fase=N'275 | Catálogo dia_semana';
 SET @sql=N'INSERT [dbo].[dia_semana] ([id_dia], [nombre_dia]) VALUES (7, N''Domingo'');
INSERT [dbo].[dia_semana] ([id_dia], [nombre_dia]) VALUES (4, N''Jueves'');
INSERT [dbo].[dia_semana] ([id_dia], [nombre_dia]) VALUES (1, N''Lunes'');
INSERT [dbo].[dia_semana] ([id_dia], [nombre_dia]) VALUES (2, N''Martes'');
INSERT [dbo].[dia_semana] ([id_dia], [nombre_dia]) VALUES (3, N''Miércoles'');
INSERT [dbo].[dia_semana] ([id_dia], [nombre_dia]) VALUES (6, N''Sábado'');
INSERT [dbo].[dia_semana] ([id_dia], [nombre_dia]) VALUES (5, N''Viernes'');';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 276 | Catálogo estado_articulo
 SET @fase=N'276 | Catálogo estado_articulo';
 SET @sql=N'SET IDENTITY_INSERT dbo.[estado_articulo] ON;
INSERT [dbo].[estado_articulo] ([id_estado_articulo], [nombre_estado]) VALUES (1, N''Bueno'');
INSERT [dbo].[estado_articulo] ([id_estado_articulo], [nombre_estado]) VALUES (3, N''Malo'');
INSERT [dbo].[estado_articulo] ([id_estado_articulo], [nombre_estado]) VALUES (2, N''Regular'');
INSERT [dbo].[estado_articulo] ([id_estado_articulo], [nombre_estado]) VALUES (4, N''Requiere reemplazo'');
SET IDENTITY_INSERT dbo.[estado_articulo] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 277 | Catálogo estado_estudiante
 SET @fase=N'277 | Catálogo estado_estudiante';
 SET @sql=N'SET IDENTITY_INSERT dbo.[estado_estudiante] ON;
INSERT [dbo].[estado_estudiante] ([id_estado_estudiante], [nombre_estado]) VALUES (1, N''Activo'');
INSERT [dbo].[estado_estudiante] ([id_estado_estudiante], [nombre_estado]) VALUES (4, N''Baja'');
INSERT [dbo].[estado_estudiante] ([id_estado_estudiante], [nombre_estado]) VALUES (2, N''En espera'');
INSERT [dbo].[estado_estudiante] ([id_estado_estudiante], [nombre_estado]) VALUES (3, N''Liberado'');
SET IDENTITY_INSERT dbo.[estado_estudiante] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 278 | Catálogo genero_catalogo
 SET @fase=N'278 | Catálogo genero_catalogo';
 SET @sql=N'SET IDENTITY_INSERT dbo.[genero_catalogo] ON;
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (1, N''M'', N''Masculino'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (2, N''F'', N''Femenino'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (3, N''NB'', N''No binario'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (4, N''Otro'', N''Otro / Autodescripcion'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (5, N''No especificado'', N''No especificado'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (6, N''Prefiero no decirlo'', N''Prefiero no decirlo'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (8, N''AG'', N''Agénero'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (9, N''BG'', N''Bigénero'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (10, N''DG'', N''Demigénero'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (11, N''EXPL'', N''En exploración / cuestionamiento'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (12, N''GF'', N''Género fluido'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (13, N''GQ'', N''Género queer'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (14, N''HMTR'', N''Hombre trans'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (15, N''INTERG'', N''Intergénero'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (16, N''MJTR'', N''Mujer trans'', NULL, 1);
INSERT [dbo].[genero_catalogo] ([id_genero_catalogo], [codigo], [nombre], [descripcion], [activo]) VALUES (17, N''PG'', N''Pangénero'', NULL, 1);
SET IDENTITY_INSERT dbo.[genero_catalogo] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 279 | Catálogo turno
 SET @fase=N'279 | Catálogo turno';
 SET @sql=N'SET IDENTITY_INSERT dbo.[turno] ON;
INSERT [dbo].[turno] ([id_turno], [nombre_turno], [hora_inicio], [hora_fin], [turno_activo]) VALUES (1, N''Vespertino'', CAST(N''14:00:00'' AS Time), CAST(N''20:00:00'' AS Time), 1);
INSERT [dbo].[turno] ([id_turno], [nombre_turno], [hora_inicio], [hora_fin], [turno_activo]) VALUES (2, N''Matutino'', CAST(N''07:00:00'' AS Time), CAST(N''14:00:00'' AS Time), 1);
SET IDENTITY_INSERT dbo.[turno] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 280 | Catálogo tipo_articulo
 SET @fase=N'280 | Catálogo tipo_articulo';
 SET @sql=N'SET IDENTITY_INSERT dbo.[tipo_articulo] ON;
INSERT [dbo].[tipo_articulo] ([id_tipo_articulo], [nombre_tipo]) VALUES (3, N''Equipo deportivo'');
INSERT [dbo].[tipo_articulo] ([id_tipo_articulo], [nombre_tipo]) VALUES (1, N''Instrumental'');
INSERT [dbo].[tipo_articulo] ([id_tipo_articulo], [nombre_tipo]) VALUES (4, N''Material didáctico'');
INSERT [dbo].[tipo_articulo] ([id_tipo_articulo], [nombre_tipo]) VALUES (5, N''Otro'');
INSERT [dbo].[tipo_articulo] ([id_tipo_articulo], [nombre_tipo]) VALUES (2, N''Vestuario'');
SET IDENTITY_INSERT dbo.[tipo_articulo] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 281 | Catálogo tipo_incidencia
 SET @fase=N'281 | Catálogo tipo_incidencia';
 SET @sql=N'SET IDENTITY_INSERT dbo.[tipo_incidencia] ON;
INSERT [dbo].[tipo_incidencia] ([id_tipo_incidencia], [nombre_tipo]) VALUES (4, N''Conducta'');
INSERT [dbo].[tipo_incidencia] ([id_tipo_incidencia], [nombre_tipo]) VALUES (2, N''Inasistencias repetidas'');
INSERT [dbo].[tipo_incidencia] ([id_tipo_incidencia], [nombre_tipo]) VALUES (3, N''Lesión'');
INSERT [dbo].[tipo_incidencia] ([id_tipo_incidencia], [nombre_tipo]) VALUES (1, N''Material dañado o faltante'');
INSERT [dbo].[tipo_incidencia] ([id_tipo_incidencia], [nombre_tipo]) VALUES (5, N''Otro'');
SET IDENTITY_INSERT dbo.[tipo_incidencia] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 282 | Catálogo causa_abandono
 SET @fase=N'282 | Catálogo causa_abandono';
 SET @sql=N'SET IDENTITY_INSERT dbo.[causa_abandono] ON;
INSERT [dbo].[causa_abandono] ([id_causa], [clave_causa], [tipo_causa], [descripcion_causa], [causa_activa]) VALUES (1, N''CAU01'', N''Horario incompatible'', NULL, 1);
INSERT [dbo].[causa_abandono] ([id_causa], [clave_causa], [tipo_causa], [descripcion_causa], [causa_activa]) VALUES (2, N''CAU02'', N''Carga académica'', NULL, 1);
INSERT [dbo].[causa_abandono] ([id_causa], [clave_causa], [tipo_causa], [descripcion_causa], [causa_activa]) VALUES (3, N''CAU03'', N''Trabajo'', NULL, 1);
INSERT [dbo].[causa_abandono] ([id_causa], [clave_causa], [tipo_causa], [descripcion_causa], [causa_activa]) VALUES (4, N''CAU04'', N''Cambio de actividad'', NULL, 1);
INSERT [dbo].[causa_abandono] ([id_causa], [clave_causa], [tipo_causa], [descripcion_causa], [causa_activa]) VALUES (5, N''CAU05'', N''Salud'', NULL, 1);
INSERT [dbo].[causa_abandono] ([id_causa], [clave_causa], [tipo_causa], [descripcion_causa], [causa_activa]) VALUES (6, N''CAU06'', N''Motivos personales'', NULL, 1);
INSERT [dbo].[causa_abandono] ([id_causa], [clave_causa], [tipo_causa], [descripcion_causa], [causa_activa]) VALUES (7, N''CAU07'', N''Falta de interés'', NULL, 1);
INSERT [dbo].[causa_abandono] ([id_causa], [clave_causa], [tipo_causa], [descripcion_causa], [causa_activa]) VALUES (8, N''CAU08'', N''Otro'', NULL, 1);
SET IDENTITY_INSERT dbo.[causa_abandono] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 283 | Catálogo parametro_sistema
 SET @fase=N'283 | Catálogo parametro_sistema';
 SET @sql=N'INSERT [dbo].[parametro_sistema] ([clave], [valor], [descripcion]) VALUES (N''calificacion_minima'', N''70'', N''Calificación mínima'');
INSERT [dbo].[parametro_sistema] ([clave], [valor], [descripcion]) VALUES (N''creditos_maximos_por_actividad'', N''2'', N''Máximo de créditos por actividad'');
INSERT [dbo].[parametro_sistema] ([clave], [valor], [descripcion]) VALUES (N''dias_vigencia_aspirante'', N''20'', N''Días de vigencia de aspirantes'');
INSERT [dbo].[parametro_sistema] ([clave], [valor], [descripcion]) VALUES (N''faltas_maximas'', N''3'', N''Máximo de faltas'');
INSERT [dbo].[parametro_sistema] ([clave], [valor], [descripcion]) VALUES (N''semestres_requeridos'', N''2'', N''Semestres acreditados para constancia'');';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 284 | Tipos de actividad iniciales
 SET @fase=N'284 | Tipos de actividad iniciales';
 SET @sql=N'SET IDENTITY_INSERT dbo.[actividad_extraescolar] ON;
INSERT [dbo].[actividad_extraescolar] ([id_actividad_extraescolar], [nombre], [descripcion], [activa]) VALUES (1, N''Taller deportivo'', NULL, 1);
INSERT [dbo].[actividad_extraescolar] ([id_actividad_extraescolar], [nombre], [descripcion], [activa]) VALUES (2, N''Taller cultural'', NULL, 1);
INSERT [dbo].[actividad_extraescolar] ([id_actividad_extraescolar], [nombre], [descripcion], [activa]) VALUES (3, N''Recreativa'', NULL, 1);
SET IDENTITY_INSERT dbo.[actividad_extraescolar] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 285 | Semestre y rúbricas
 SET @fase=N'285 | Semestre y rúbricas';
 SET @sql=N'ALTER TABLE dbo.estudiante ADD semestre_actual int NULL CONSTRAINT CK_limpia_semestre CHECK(semestre_actual BETWEEN 1 AND 12);
ALTER TABLE dbo.rubrica_departamento ADD tipo_criterio nvarchar(20) NOT NULL CONSTRAINT DF_limpia_rubrica_tipo DEFAULT(N''actividades'') CONSTRAINT CK_limpia_rubrica_tipo CHECK(tipo_criterio IN(N''actividades'',N''asistencia''));';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 286 | Tabla calificacion_tarea
 SET @fase=N'286 | Tabla calificacion_tarea';
 SET @sql=N'CREATE TABLE dbo.calificacion_tarea(
 [id_calificacion_tarea] int IDENTITY(1,1) NOT NULL,
 [id_evaluable] int NOT NULL,
 [id_inscripcion] int NOT NULL,
 [calificacion] decimal(5,2) NULL,
 [observaciones] nvarchar(300) NULL,
 [id_usuario_registro] int NULL,
 [fecha_registro] datetime2(7) NOT NULL DEFAULT(SYSDATETIME()),
 CONSTRAINT PK_limpia_calificacion_tarea PRIMARY KEY(id_calificacion_tarea),
 FOREIGN KEY([id_evaluable]) REFERENCES dbo.actividad_evaluable_departamento(id_evaluable),
 FOREIGN KEY([id_inscripcion]) REFERENCES dbo.inscripcion(id_inscripcion),
 FOREIGN KEY([id_usuario_registro]) REFERENCES dbo.usuario(id_usuario),
 UNIQUE(id_evaluable,id_inscripcion),
 CHECK(calificacion BETWEEN 0 AND 100)
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 287 | Tabla inventario_detalle
 SET @fase=N'287 | Tabla inventario_detalle';
 SET @sql=N'CREATE TABLE dbo.inventario_detalle(
 [id_articulo] int NOT NULL,
 [tipo_articulo] nvarchar(40) NOT NULL,
 [tipo_baile] nvarchar(40) NULL,
 [estilo_vestuario] nvarchar(40) NULL,
 [tipo_conjunto] nvarchar(12) NULL,
 [numero_piezas] int NULL,
 [tipo_tablero] nvarchar(40) NULL,
 [detalle_variante] nvarchar(150) NULL,
 [tipo_otro] nvarchar(60) NULL,
 [piezas_otro_detalle] nvarchar(250) NULL,
 CONSTRAINT PK_limpia_inventario_detalle PRIMARY KEY(id_articulo),
 FOREIGN KEY([id_articulo]) REFERENCES dbo.inventario_articulo(id_articulo),
 CHECK(numero_piezas IS NULL OR numero_piezas>=0),
 CONSTRAINT CK_sgcc_inv_tipo_conjunto CHECK(tipo_conjunto IS NULL OR tipo_conjunto IN (N''Masculino'', N''Femenino'', N''Genérico'', N''Otro''))
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 288 | Tabla inventario_prestamo
 SET @fase=N'288 | Tabla inventario_prestamo';
 SET @sql=N'CREATE TABLE dbo.inventario_prestamo(
 [id_prestamo] int IDENTITY(1,1) NOT NULL,
 [id_articulo] int NOT NULL,
 [cantidad] int NOT NULL,
 [prestatario] nvarchar(120) NOT NULL,
 [numero_control] char(8) NULL,
 [fecha_prestamo] date NOT NULL DEFAULT(CONVERT(date,SYSDATETIME())),
 [fecha_prevista] date NULL,
 [fecha_devolucion] date NULL,
 [observaciones] nvarchar(400) NULL,
 [id_usuario_presta] int NOT NULL,
 [id_usuario_recibe] int NULL,
 [id_movimiento_salida] bigint NULL,
 [id_movimiento_entrada] bigint NULL,
 [id_empleado] int NULL,
 [cantidad_devuelta] int NOT NULL DEFAULT(0),
 [cantidad_faltante] int NOT NULL DEFAULT(0),
 CONSTRAINT PK_limpia_inventario_prestamo PRIMARY KEY(id_prestamo),
 FOREIGN KEY([id_articulo]) REFERENCES dbo.inventario_articulo(id_articulo),
 FOREIGN KEY([id_usuario_presta]) REFERENCES dbo.usuario(id_usuario),
 FOREIGN KEY([id_usuario_recibe]) REFERENCES dbo.usuario(id_usuario),
 FOREIGN KEY([id_movimiento_salida]) REFERENCES dbo.inventario_movimiento(id_movimiento),
 FOREIGN KEY([id_movimiento_entrada]) REFERENCES dbo.inventario_movimiento(id_movimiento),
 FOREIGN KEY([id_empleado]) REFERENCES dbo.empleado(id_empleado),
 CHECK(cantidad>0),
 CONSTRAINT CK_sgcc_prestamo_saldo CHECK(cantidad_devuelta>=0 AND cantidad_faltante>=0 AND cantidad_devuelta+cantidad_faltante<=cantidad)
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 289 | Tabla inventario_devolucion
 SET @fase=N'289 | Tabla inventario_devolucion';
 SET @sql=N'CREATE TABLE dbo.inventario_devolucion(
 [id_devolucion] int IDENTITY(1,1) NOT NULL,
 [id_prestamo] int NOT NULL,
 [cantidad_devuelta] int NOT NULL,
 [cantidad_faltante] int NOT NULL,
 [observaciones] nvarchar(400) NULL,
 [id_usuario] int NOT NULL,
 [id_movimiento] bigint NULL,
 [fecha] datetime2(0) NOT NULL DEFAULT(SYSDATETIME()),
 CONSTRAINT PK_limpia_inventario_devolucion PRIMARY KEY(id_devolucion),
 FOREIGN KEY([id_prestamo]) REFERENCES dbo.inventario_prestamo(id_prestamo),
 FOREIGN KEY([id_usuario]) REFERENCES dbo.usuario(id_usuario),
 FOREIGN KEY([id_movimiento]) REFERENCES dbo.inventario_movimiento(id_movimiento),
 CHECK(cantidad_devuelta>=0 AND cantidad_faltante>=0 AND cantidad_devuelta+cantidad_faltante>=1)
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 290 | Tabla inventario_solicitud_prestamo
 SET @fase=N'290 | Tabla inventario_solicitud_prestamo';
 SET @sql=N'CREATE TABLE dbo.inventario_solicitud_prestamo(
 [id_solicitud] int IDENTITY(1,1) NOT NULL,
 [id_articulo] int NOT NULL,
 [id_empleado] int NOT NULL,
 [cantidad] int NOT NULL,
 [fecha_prevista] date NULL,
 [motivo] nvarchar(400) NULL,
 [estado_solicitud] nvarchar(20) NOT NULL DEFAULT(N''Pendiente''),
 [respuesta] nvarchar(400) NULL,
 [id_prestamo] int NULL,
 [id_usuario_resuelve] int NULL,
 [fecha_solicitud] datetime2(0) NOT NULL DEFAULT(SYSDATETIME()),
 [fecha_resolucion] datetime2(0) NULL,
 CONSTRAINT PK_limpia_inventario_solicitud_prestamo PRIMARY KEY(id_solicitud),
 FOREIGN KEY([id_articulo]) REFERENCES dbo.inventario_articulo(id_articulo),
 FOREIGN KEY([id_empleado]) REFERENCES dbo.empleado(id_empleado),
 FOREIGN KEY([id_prestamo]) REFERENCES dbo.inventario_prestamo(id_prestamo),
 FOREIGN KEY([id_usuario_resuelve]) REFERENCES dbo.usuario(id_usuario),
 CHECK(cantidad>=1),
 CHECK(estado_solicitud IN(N''Pendiente'',N''Autorizada'',N''Rechazada'',N''Cancelada''))
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 291 | Tabla inventario_solicitud_devolucion
 SET @fase=N'291 | Tabla inventario_solicitud_devolucion';
 SET @sql=N'CREATE TABLE dbo.inventario_solicitud_devolucion(
 [id_solicitud_devolucion] int IDENTITY(1,1) NOT NULL,
 [id_prestamo] int NOT NULL,
 [id_empleado] int NOT NULL,
 [cantidad] int NOT NULL,
 [observaciones] nvarchar(400) NULL,
 [estado_solicitud] nvarchar(20) NOT NULL DEFAULT(N''Pendiente''),
 [respuesta] nvarchar(400) NULL,
 [cantidad_confirmada] int NULL,
 [id_usuario_resuelve] int NULL,
 [fecha_solicitud] datetime2(0) NOT NULL DEFAULT(SYSDATETIME()),
 [fecha_resolucion] datetime2(0) NULL,
 CONSTRAINT PK_limpia_inventario_solicitud_devolucion PRIMARY KEY(id_solicitud_devolucion),
 FOREIGN KEY([id_prestamo]) REFERENCES dbo.inventario_prestamo(id_prestamo),
 FOREIGN KEY([id_empleado]) REFERENCES dbo.empleado(id_empleado),
 FOREIGN KEY([id_usuario_resuelve]) REFERENCES dbo.usuario(id_usuario),
 CHECK(cantidad>=1),
 CHECK(cantidad_confirmada IS NULL OR cantidad_confirmada BETWEEN 0 AND cantidad)
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 292 | Tabla sgcc_evento_asistencia
 SET @fase=N'292 | Tabla sgcc_evento_asistencia';
 SET @sql=N'CREATE TABLE dbo.sgcc_evento_asistencia(
 [id_asistencia_evento] int IDENTITY(1,1) NOT NULL,
 [id_evento] int NOT NULL,
 [id_estudiante] int NOT NULL,
 [id_usuario_docente] int NOT NULL,
 [metodo] nvarchar(20) NOT NULL,
 [fecha_confirmacion] datetime2(0) NOT NULL DEFAULT(SYSDATETIME()),
 CONSTRAINT PK_limpia_sgcc_evento_asistencia PRIMARY KEY(id_asistencia_evento),
 FOREIGN KEY([id_evento]) REFERENCES dbo.evento_departamento(id_evento),
 FOREIGN KEY([id_estudiante]) REFERENCES dbo.estudiante(id_estudiante),
 FOREIGN KEY([id_usuario_docente]) REFERENCES dbo.usuario(id_usuario),
 UNIQUE(id_evento,id_estudiante)
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 293 | Tabla sgcc_notificacion
 SET @fase=N'293 | Tabla sgcc_notificacion';
 SET @sql=N'CREATE TABLE dbo.sgcc_notificacion(
 [id_notificacion] int IDENTITY(1,1) NOT NULL,
 [id_estudiante] int NOT NULL,
 [id_grupo] int NULL,
 [tipo] nvarchar(40) NOT NULL,
 [mensaje] nvarchar(300) NOT NULL,
 [leida] bit NOT NULL DEFAULT(0),
 [fecha_creacion] datetime2(7) NOT NULL DEFAULT(SYSDATETIME()),
 [id_evento] int NULL,
 CONSTRAINT PK_limpia_sgcc_notificacion PRIMARY KEY(id_notificacion),
 FOREIGN KEY([id_estudiante]) REFERENCES dbo.estudiante(id_estudiante),
 FOREIGN KEY([id_grupo]) REFERENCES dbo.grupo(id_grupo),
 FOREIGN KEY([id_evento]) REFERENCES dbo.evento_departamento(id_evento)
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 294 | Tabla sgcc_permiso_usuario
 SET @fase=N'294 | Tabla sgcc_permiso_usuario';
 SET @sql=N'CREATE TABLE dbo.sgcc_permiso_usuario(
 [id_usuario] int NOT NULL,
 [recurso] varchar(40) NOT NULL,
 [accion] varchar(15) NOT NULL,
 [permitido] bit NOT NULL,
 [actualizado_por] int NOT NULL,
 [actualizado_en] datetime2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
 CONSTRAINT PK_limpia_sgcc_permiso_usuario PRIMARY KEY(id_usuario,recurso,accion),
 FOREIGN KEY([id_usuario]) REFERENCES dbo.usuario(id_usuario),
 FOREIGN KEY([actualizado_por]) REFERENCES dbo.usuario(id_usuario)
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 295 | Tabla sgcc_revision_constancia_historica
 SET @fase=N'295 | Tabla sgcc_revision_constancia_historica';
 SET @sql=N'CREATE TABLE dbo.sgcc_revision_constancia_historica(
 [id_revision] int IDENTITY(1,1) NOT NULL,
 [id_constancia] int NOT NULL,
 [id_inscripcion] int NOT NULL,
 [id_usuario_autorizo] int NOT NULL,
 [referencia_evidencia] nvarchar(200) NOT NULL,
 [justificacion] nvarchar(1000) NOT NULL,
 [fecha_autorizacion] datetime2(7) NOT NULL DEFAULT(SYSUTCDATETIME()),
 [id_usuario_emision] int NULL,
 [fecha_emision] datetime2(7) NULL,
 CONSTRAINT PK_limpia_sgcc_revision_constancia_historica PRIMARY KEY(id_revision),
 FOREIGN KEY([id_constancia]) REFERENCES dbo.constancia(id_constancia),
 FOREIGN KEY([id_inscripcion]) REFERENCES dbo.inscripcion(id_inscripcion),
 FOREIGN KEY([id_usuario_autorizo]) REFERENCES dbo.usuario(id_usuario),
 FOREIGN KEY([id_usuario_emision]) REFERENCES dbo.usuario(id_usuario)
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 296 | Tabla sgcc_token_recuperacion
 SET @fase=N'296 | Tabla sgcc_token_recuperacion';
 SET @sql=N'CREATE TABLE dbo.sgcc_token_recuperacion(
 [id_token] bigint IDENTITY(1,1) NOT NULL,
 [id_usuario] int NOT NULL,
 [tipo] varchar(15) NOT NULL,
 [token_hash] varbinary(32) NOT NULL,
 [creado] datetime2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
 [expira] datetime2(0) NOT NULL,
 [usado] bit NOT NULL DEFAULT(0),
 [intentos] tinyint NOT NULL DEFAULT(0),
 [ip_solicitud] varchar(45) NULL,
 CONSTRAINT PK_limpia_sgcc_token_recuperacion PRIMARY KEY(id_token),
 FOREIGN KEY([id_usuario]) REFERENCES dbo.usuario(id_usuario),
 CHECK(tipo IN(''RECUPERACION'',''VERIFICACION'')),
 CHECK(intentos BETWEEN 0 AND 5),
 CHECK(expira>creado)
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 297 | Tabla sgcc_usuario_recuperacion
 SET @fase=N'297 | Tabla sgcc_usuario_recuperacion';
 SET @sql=N'CREATE TABLE dbo.sgcc_usuario_recuperacion(
 [id_usuario] int NOT NULL,
 [correo] nvarchar(254) NOT NULL,
 [metodo] varchar(12) NOT NULL,
 [verificado] bit NOT NULL DEFAULT(0),
 [version_credencial] int NOT NULL DEFAULT(1),
 [fecha_actualizacion] datetime2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
 CONSTRAINT PK_limpia_sgcc_usuario_recuperacion PRIMARY KEY(id_usuario),
 FOREIGN KEY([id_usuario]) REFERENCES dbo.usuario(id_usuario),
 CHECK(version_credencial>=0)
);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 298 | Índices de módulos
 SET @fase=N'298 | Índices de módulos';
 SET @sql=N'CREATE INDEX IX_sgcc_inv_solicitud_estado ON dbo.inventario_solicitud_prestamo(estado_solicitud,fecha_solicitud);
CREATE INDEX IX_limpia_notificacion ON dbo.sgcc_notificacion(id_estudiante,fecha_creacion);
CREATE INDEX IX_limpia_recuperacion ON dbo.sgcc_token_recuperacion(id_usuario,tipo,creado);
CREATE INDEX IX_limpia_prestamo ON dbo.inventario_prestamo(id_articulo,id_empleado);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 299 | Módulo 05
 SET @fase=N'299 | Módulo 05';
 SET @sql=N'-- SGCC V20.9 — Migración aditiva, idempotente, con transacción.
-- IMPRESCINDIBLE: respaldo .bak verificado y ejecutar primero en SGCC_BD.
-- Para SGCC_BD: sustituir USE [SGCC_BD] explícitamente antes de ejecutar.
-- No incluye un catálogo ficticio de 254 planteles: los nombres se incorporan desde una fuente oficial validada.

SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 IF OBJECT_ID(N''dbo.lugar'',N''U'') IS NULL OR OBJECT_ID(N''dbo.inventario_detalle'',N''U'') IS NULL
     THROW 54001,N''Falta esquema previo de lugares/inventario: aplica primero las migraciones necesarias.'',1;
 IF OBJECT_ID(N''dbo.sgcc_plantel_destino'',N''U'') IS NULL
 EXEC(N''CREATE TABLE dbo.sgcc_plantel_destino(
   id_plantel INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_sgcc_plantel_destino PRIMARY KEY,
   nombre_plantel NVARCHAR(160) NOT NULL,
   entidad_federativa NVARCHAR(40) NOT NULL,
   municipio NVARCHAR(100) NOT NULL,
   tipo_plantel NVARCHAR(40) NOT NULL,
   activo BIT NOT NULL CONSTRAINT DF_sgcc_plantel_activo DEFAULT(1),
   fecha_registro DATETIME2(0) NOT NULL CONSTRAINT DF_sgcc_plantel_fecha DEFAULT(SYSDATETIME()),
   CONSTRAINT CK_sgcc_plantel_tipo CHECK(tipo_plantel IN (N''''TecNM'''',N''''Otro tecnológico'''',N''''Otra institución''''))
 );'');
 IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name=N''UX_sgcc_plantel_identidad''
                AND object_id=OBJECT_ID(N''dbo.sgcc_plantel_destino''))
 EXEC(N''CREATE UNIQUE INDEX UX_sgcc_plantel_identidad
    ON dbo.sgcc_plantel_destino(nombre_plantel,entidad_federativa,municipio);'');
 IF COL_LENGTH(N''dbo.lugar'',N''ambito_espacio'') IS NULL
 EXEC(N''ALTER TABLE dbo.lugar ADD ambito_espacio NVARCHAR(10) NOT NULL
   CONSTRAINT DF_sgcc_lugar_ambito DEFAULT(N''''Interno'''');'');
 IF COL_LENGTH(N''dbo.lugar'',N''entidad_federativa'') IS NULL
 EXEC(N''ALTER TABLE dbo.lugar ADD entidad_federativa NVARCHAR(40) NULL;'');
 IF COL_LENGTH(N''dbo.lugar'',N''municipio'') IS NULL
 EXEC(N''ALTER TABLE dbo.lugar ADD municipio NVARCHAR(100) NULL;'');
 IF COL_LENGTH(N''dbo.lugar'',N''institucion'') IS NULL
 EXEC(N''ALTER TABLE dbo.lugar ADD institucion NVARCHAR(160) NULL;'');
 IF COL_LENGTH(N''dbo.lugar'',N''direccion_externa'') IS NULL
 EXEC(N''ALTER TABLE dbo.lugar ADD direccion_externa NVARCHAR(250) NULL;'');
 IF COL_LENGTH(N''dbo.lugar'',N''enlace_mapa'') IS NULL
 EXEC(N''ALTER TABLE dbo.lugar ADD enlace_mapa NVARCHAR(500) NULL;'');
 IF COL_LENGTH(N''dbo.lugar'',N''id_plantel_destino'') IS NULL
 EXEC(N''ALTER TABLE dbo.lugar ADD id_plantel_destino INT NULL;'');
 IF NOT EXISTS(SELECT 1 FROM sys.foreign_keys WHERE name=N''FK_sgcc_lugar_plantel'')
 EXEC(N''ALTER TABLE dbo.lugar WITH CHECK ADD CONSTRAINT FK_sgcc_lugar_plantel
   FOREIGN KEY(id_plantel_destino) REFERENCES dbo.sgcc_plantel_destino(id_plantel);'');
 IF NOT EXISTS(SELECT 1 FROM sys.check_constraints WHERE name=N''CK_sgcc_lugar_ambito'')
 EXEC(N''ALTER TABLE dbo.lugar WITH CHECK ADD CONSTRAINT CK_sgcc_lugar_ambito
   CHECK (ambito_espacio IN (N''''Interno'''',N''''Externo''''));'');
 -- Datos anteriores se preservan como Interno. El personal revisará si existe alguna sede histórica externa.
 IF COL_LENGTH(N''dbo.inventario_detalle'',N''piezas_otro_detalle'') IS NULL
 EXEC(N''ALTER TABLE dbo.inventario_detalle ADD piezas_otro_detalle NVARCHAR(250) NULL;'');
 -- No inventar el formato de los folios, ni cambiar las cantidades históricas.
 COMMIT TRANSACTION;
 PRINT N''SGCC V20.9: espacios, planteles y piezas instalados sin borrar datos.'';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 300 | Módulo 06
 SET @fase=N'300 | Módulo 06';
 SET @sql=N'-- GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
-- ARCHIVO SQL: 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql. ES UNA MIGRACIÓN DE LA BASE, NO UN TEXTO DE LA PÁGINA.
-- NO lo ejecutes para cambiar un botón, menú, título, color o columna visible.
-- Si el sistema ya tiene estas tablas, evita repetir migraciones sin verificar.
-- Antes de ejecutar sobre SQL Server, haz copia .bak y pruébalo en SGCC_BD.
-- Si aparece un error, NO borres las tablas oficiales para que vuelva a pasar.
-- Pide revisión de un compañero que conozca la base de datos.
-- SGCC V20.22 | MIGRACIÓN CONSERVADA: 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql
-- NO confundir con código HTML. El frontend usa Controllers Java, que leen estas tablas.
-- Respaldar la base y validar dependencias ANTES de ejecutar. No ejecutar por abrir una pestaña.
-- SGCC V20.18 | Migración SQL documentada dentro del script: 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql
-- Ejecutar únicamente después de respaldo y sobre la versión correcta de SGCC_BD/SGCC_BD.
-- No eliminar IF OBJECT_ID/COL_LENGTH ni GO: protegen migraciones existentes y lotes de SQL Server.
-- Revisa FKs, CHECK e índices antes de cambiar el esquema; la interfaz Java depende de ellos.
-- SGCC V20.16 | 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql
-- Responsabilidad: Alta masiva, cuentas pendientes, ventana controlada; interfaces: Administracion/Jefatura; Java: sgcc/modulos/autenticacion/AltaMasivaController.java.
-- Ubicacion SQL: database/06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql; documentacion: docs/00_LEEME_PRIMERO.md.
-- NO ejecutar sobre SGCC_BD sin respaldo ni prueba previa en SGCC_BD.
/* SGCC V20.12 · Ejecutar una sola vez desde SSMS tras respaldar SGCC_BD.
   No elimina alumnos, cuentas ni inscripciones existentes. Se puede reejecutar.
   Una sola ventana controlada por Admin/Jefatura; los códigos SOLO se guardan como hash.
   Para ensayar con copia, sustituye USE [SGCC_BD] por USE [SGCC_BD]. */

SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
    BEGIN TRANSACTION;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.

    IF OBJECT_ID(N''dbo.estudiante'',N''U'') IS NULL OR OBJECT_ID(N''dbo.usuario'',N''U'') IS NULL
       OR OBJECT_ID(N''dbo.rol'',N''U'') IS NULL OR OBJECT_ID(N''dbo.auditoria'',N''U'') IS NULL
       THROW 51001, N''Es necesario contar con el esquema SGCC_BD de V20.11 antes de aplicar V20.12.'', 1;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.

    IF OBJECT_ID(N''dbo.sgcc_ventana_activacion'',N''U'') IS NULL
    BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
        CREATE TABLE dbo.sgcc_ventana_activacion (
            id_ventana tinyint NOT NULL CONSTRAINT PK_sgcc_ventana_activacion PRIMARY KEY,
            habilitado bit NOT NULL CONSTRAINT DF_sgcc_ventana_habilitado DEFAULT(0),
            fecha_inicio date NOT NULL,
            fecha_fin date NOT NULL,
            id_usuario_modifico int NULL,
            actualizado_en datetime2(0) NOT NULL CONSTRAINT DF_sgcc_ventana_fecha DEFAULT(SYSDATETIME()),
            CONSTRAINT CK_sgcc_ventana_unica CHECK(id_ventana=1),
            CONSTRAINT CK_sgcc_ventana_fechas CHECK(fecha_fin>=fecha_inicio),
            CONSTRAINT FK_sgcc_ventana_usuario FOREIGN KEY(id_usuario_modifico) REFERENCES dbo.usuario(id_usuario)
        );
    END;

    IF NOT EXISTS(SELECT 1 FROM dbo.sgcc_ventana_activacion WITH (UPDLOCK,HOLDLOCK) WHERE id_ventana=1)
        INSERT dbo.sgcc_ventana_activacion(id_ventana,habilitado,fecha_inicio,fecha_fin)
        VALUES(1,0,CONVERT(date,SYSDATETIME()),CONVERT(date,SYSDATETIME()));
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.

    IF OBJECT_ID(N''dbo.sgcc_codigo_activacion'',N''U'') IS NULL
    BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
        CREATE TABLE dbo.sgcc_codigo_activacion (
            id_usuario int NOT NULL CONSTRAINT PK_sgcc_codigo_activacion PRIMARY KEY,
            hash_codigo varbinary(32) NOT NULL,
            intentos smallint NOT NULL CONSTRAINT DF_sgcc_codigo_intentos DEFAULT(0),
            consumido bit NOT NULL CONSTRAINT DF_sgcc_codigo_consumido DEFAULT(0),
            emitido_en datetime2(0) NOT NULL,
            vence_en datetime2(0) NOT NULL,
            id_usuario_emisor int NOT NULL,
            CONSTRAINT CK_sgcc_codigo_intentos CHECK(intentos BETWEEN 0 AND 5),
            CONSTRAINT CK_sgcc_codigo_vencimiento CHECK(vence_en>emitido_en),
            CONSTRAINT FK_sgcc_codigo_usuario FOREIGN KEY(id_usuario) REFERENCES dbo.usuario(id_usuario),
            CONSTRAINT FK_sgcc_codigo_emisor FOREIGN KEY(id_usuario_emisor) REFERENCES dbo.usuario(id_usuario)
        );
    END;

    COMMIT TRANSACTION;
    PRINT ''SGCC V20.12: migración instalada o ya existente. La ventana queda cerrada por defecto.'';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 301 | Módulo 07
 SET @fase=N'301 | Módulo 07';
 SET @sql=N'-- GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
-- ARCHIVO SQL: 07_AUTOREGISTRO_CORREO_V20_13.sql. ES UNA MIGRACIÓN DE LA BASE, NO UN TEXTO DE LA PÁGINA.
-- NO lo ejecutes para cambiar un botón, menú, título, color o columna visible.
-- Si el sistema ya tiene estas tablas, evita repetir migraciones sin verificar.
-- Antes de ejecutar sobre SQL Server, haz copia .bak y pruébalo en SGCC_BD.
-- Si aparece un error, NO borres las tablas oficiales para que vuelva a pasar.
-- Pide revisión de un compañero que conozca la base de datos.
-- SGCC V20.22 | MIGRACIÓN CONSERVADA: 07_AUTOREGISTRO_CORREO_V20_13.sql
-- NO confundir con código HTML. El frontend usa Controllers Java, que leen estas tablas.
-- Respaldar la base y validar dependencias ANTES de ejecutar. No ejecutar por abrir una pestaña.
-- SGCC V20.18 | Migración SQL documentada dentro del script: 07_AUTOREGISTRO_CORREO_V20_13.sql
-- Ejecutar únicamente después de respaldo y sobre la versión correcta de SGCC_BD/SGCC_BD.
-- No eliminar IF OBJECT_ID/COL_LENGTH ni GO: protegen migraciones existentes y lotes de SQL Server.
-- Revisa FKs, CHECK e índices antes de cambiar el esquema; la interfaz Java depende de ellos.
-- SGCC V20.16 | 07_AUTOREGISTRO_CORREO_V20_13.sql
-- Responsabilidad: Padron institucional, tokens y limites; interfaz Acceso; Java: sgcc/modulos/autenticacion/AutorregistroController.java.
-- Ubicacion SQL: database/07_AUTOREGISTRO_CORREO_V20_13.sql; documentacion: docs/00_LEEME_PRIMERO.md.
-- NO ejecutar sobre SGCC_BD sin respaldo ni prueba previa en SGCC_BD.
/* SGCC V20.13 - Autorregistro por correo, SOLO para padron preautorizado.
   Requisitos: SGCC V20.12 / 06_ALTAS_MASIVAS_Y_ACTIVACION_V20_12.sql.
   NO crea estudiantes, NO borra registros, NO habilita la ventana.
   Respalda la BD y prueba en SGCC_BD antes de aplicar en SGCC_BD. */

SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
 BEGIN TRANSACTION;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
 IF OBJECT_ID(N''dbo.sgcc_ventana_activacion'',N''U'') IS NULL
     THROW 52001,N''Instala primero V20.12 (tabla sgcc_ventana_activacion).'',1;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
 IF OBJECT_ID(N''dbo.sgcc_padron_aspirante'',N''U'') IS NULL
 BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
     CREATE TABLE dbo.sgcc_padron_aspirante (
         matricula nvarchar(30) NOT NULL CONSTRAINT PK_sgcc_padron_aspirante PRIMARY KEY,
         nombres nvarchar(100) NOT NULL,
         apellido_paterno nvarchar(80) NULL,
         apellido_materno nvarchar(80) NULL,
         correo_autorizado nvarchar(180) NOT NULL,
         clave_carrera nvarchar(30) NULL,
         codigo_genero nvarchar(30) NULL,
         semestre_actual int NULL,
         id_turno int NULL,
         id_periodo_ingreso int NULL,
         habilitado bit NOT NULL CONSTRAINT DF_sgcc_padron_habilitado DEFAULT(1),
         id_estudiante int NULL,
         autorizado_por int NOT NULL,
         autorizado_en datetime2(0) NOT NULL CONSTRAINT DF_sgcc_padron_autorizado DEFAULT(SYSUTCDATETIME()),
         utilizado_en datetime2(0) NULL,
         CONSTRAINT CK_sgcc_padron_semestre CHECK(semestre_actual IS NULL OR semestre_actual BETWEEN 1 AND 12),
         CONSTRAINT FK_sgcc_padron_usuario FOREIGN KEY(autorizado_por) REFERENCES dbo.usuario(id_usuario),
         CONSTRAINT FK_sgcc_padron_estudiante FOREIGN KEY(id_estudiante) REFERENCES dbo.estudiante(id_estudiante),
         CONSTRAINT FK_sgcc_padron_turno FOREIGN KEY(id_turno) REFERENCES dbo.turno(id_turno),
         CONSTRAINT FK_sgcc_padron_periodo FOREIGN KEY(id_periodo_ingreso) REFERENCES dbo.periodo(id_periodo)
     );
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
     CREATE INDEX IX_sgcc_padron_correo ON dbo.sgcc_padron_aspirante(correo_autorizado);
 END;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
 IF OBJECT_ID(N''dbo.sgcc_autoregistro_codigo'',N''U'') IS NULL
 BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
     CREATE TABLE dbo.sgcc_autoregistro_codigo (
         matricula nvarchar(30) NOT NULL CONSTRAINT PK_sgcc_autoregistro_codigo PRIMARY KEY,
         correo nvarchar(180) NOT NULL,
         codigo_hmac varbinary(32) NOT NULL,
         intentos tinyint NOT NULL CONSTRAINT DF_sgcc_autoreg_intentos DEFAULT(0),
         envios_dia tinyint NOT NULL CONSTRAINT DF_sgcc_autoreg_envios DEFAULT(1),
         creado_en datetime2(0) NOT NULL,
         vence_en datetime2(0) NOT NULL,
         usado bit NOT NULL CONSTRAINT DF_sgcc_autoreg_usado DEFAULT(0),
         CONSTRAINT FK_sgcc_autoreg_padron FOREIGN KEY(matricula) REFERENCES dbo.sgcc_padron_aspirante(matricula),
         CONSTRAINT CK_sgcc_autoreg_intentos CHECK(intentos BETWEEN 0 AND 5),
         CONSTRAINT CK_sgcc_autoreg_envios CHECK(envios_dia BETWEEN 1 AND 5),
         CONSTRAINT CK_sgcc_autoreg_vence CHECK(vence_en>creado_en)
     );
 END;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
 IF OBJECT_ID(N''dbo.sgcc_autoregistro_limite_ip'',N''U'') IS NULL
 BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
     CREATE TABLE dbo.sgcc_autoregistro_limite_ip (
         ip_hmac varbinary(32) NOT NULL CONSTRAINT PK_sgcc_autoreg_limite PRIMARY KEY,
         inicio_hora datetime2(0) NOT NULL,
         solicitudes int NOT NULL CONSTRAINT DF_sgcc_autoreg_solicitudes DEFAULT(0)
     );
 END;
 COMMIT;
 PRINT ''V20.13 instalado. El padron comienza vacio; importa un CSV autorizado. La ventana NO se abre automaticamente.'';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK;
 THROW;
END CATCH;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 302 | Módulo 09
 SET @fase=N'302 | Módulo 09';
 SET @sql=N'-- GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
-- ARCHIVO SQL: 09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql. ES UNA MIGRACIÓN DE LA BASE, NO UN TEXTO DE LA PÁGINA.
-- NO lo ejecutes para cambiar un botón, menú, título, color o columna visible.
-- Si el sistema ya tiene estas tablas, evita repetir migraciones sin verificar.
-- Antes de ejecutar sobre SQL Server, haz copia .bak y pruébalo en SGCC_BD.
-- Si aparece un error, NO borres las tablas oficiales para que vuelva a pasar.
-- Pide revisión de un compañero que conozca la base de datos.
-- SGCC V20.22 | MIGRACIÓN CONSERVADA: 09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql
-- NO confundir con código HTML. El frontend usa Controllers Java, que leen estas tablas.
-- Respaldar la base y validar dependencias ANTES de ejecutar. No ejecutar por abrir una pestaña.
-- SGCC V20.18 | Migración SQL documentada dentro del script: 09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql
-- Ejecutar únicamente después de respaldo y sobre la versión correcta de SGCC_BD/SGCC_BD.
-- No eliminar IF OBJECT_ID/COL_LENGTH ni GO: protegen migraciones existentes y lotes de SQL Server.
-- Revisa FKs, CHECK e índices antes de cambiar el esquema; la interfaz Java depende de ellos.
-- SGCC V20.16 | 09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql
-- Responsabilidad: Equivalencias NoControl; interfaces Administracion/Jefatura; Java: sgcc/modulos/matriculas/NoControlController.java.
-- Ubicacion SQL: database/09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql; documentacion: docs/00_LEEME_PRIMERO.md.
-- NO ejecutar sobre SGCC_BD sin respaldo ni prueba previa en SGCC_BD.
/* SGCC V20.15 | Transición matrícula provisional -> NoControl oficial.
   NO genera números oficiales: requiere relación validada y cargada por Jefatura o Administrador.
   No toca inscripciones, contraseñas, calificaciones ni constancias.
   Prueba primero en SGCC_BD y respalda SGCC_BD. */

SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
    BEGIN TRANSACTION;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
    IF OBJECT_ID(N''dbo.sgcc_padron_aspirante'',N''U'') IS NULL
       OR OBJECT_ID(N''dbo.sgcc_ventana_activacion'',N''U'') IS NULL
       OR OBJECT_ID(N''dbo.usuario'',N''U'') IS NULL
       OR OBJECT_ID(N''dbo.estudiante'',N''U'') IS NULL
       THROW 52150, N''Instala primero las migraciones SGCC V20.12 y V20.13.'', 1;

    -- Distingue una ventana aún no abierta de un cierre explícito por Jefatura.
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
    IF COL_LENGTH(N''dbo.sgcc_ventana_activacion'',N''cierre_confirmado_en'') IS NULL
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
        ALTER TABLE dbo.sgcc_ventana_activacion ADD cierre_confirmado_en datetime2(0) NULL;
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.

    IF OBJECT_ID(N''dbo.sgcc_asignacion_no_control'',N''U'') IS NULL
    BEGIN
-- Esquema/datos SGCC: conserva llaves, integridad y compatibilidad con los servicios Java.
        CREATE TABLE dbo.sgcc_asignacion_no_control (
            matricula nvarchar(30) NOT NULL,
            no_control char(8) NOT NULL,
            estado nvarchar(12) NOT NULL CONSTRAINT DF_sgcc_nc_estado DEFAULT(N''Pendiente''),
            detalle nvarchar(250) NULL,
            id_usuario_autorizo int NOT NULL,
            registrado_en datetime2(0) NOT NULL CONSTRAINT DF_sgcc_nc_fecha DEFAULT(SYSDATETIME()),
            aplicado_en datetime2(0) NULL,
            CONSTRAINT PK_sgcc_asignacion_no_control PRIMARY KEY(matricula),
            CONSTRAINT UQ_sgcc_asignacion_no_control UNIQUE(no_control),
            CONSTRAINT FK_sgcc_nc_padron FOREIGN KEY(matricula) REFERENCES dbo.sgcc_padron_aspirante(matricula),
            CONSTRAINT FK_sgcc_nc_autorizo FOREIGN KEY(id_usuario_autorizo) REFERENCES dbo.usuario(id_usuario),
            CONSTRAINT CK_sgcc_nc_formato CHECK (LEN(no_control)=8 AND no_control NOT LIKE ''%[^0-9]%''),
            CONSTRAINT CK_sgcc_nc_estado CHECK (estado IN (N''Pendiente'',N''Aplicado'',N''Revision''))
        );
    END;
    COMMIT;
    PRINT ''Migración 09 de NoControl instalada o ya existente. No se alteraron matrículas ni cuentas.'';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK;
    THROW;
END CATCH;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 303 | Módulo 10
 SET @fase=N'303 | Módulo 10';
 SET @sql=N'-- GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
-- ARCHIVO SQL: 10_AUTORREGISTRO_SIN_PADRON_V20_20.sql. ES UNA MIGRACIÓN DE LA BASE, NO UN TEXTO DE LA PÁGINA.
-- NO lo ejecutes para cambiar un botón, menú, título, color o columna visible.
-- Si el sistema ya tiene estas tablas, evita repetir migraciones sin verificar.
-- Antes de ejecutar sobre SQL Server, haz copia .bak y pruébalo en SGCC_BD.
-- Si aparece un error, NO borres las tablas oficiales para que vuelva a pasar.
-- Pide revisión de un compañero que conozca la base de datos.
-- SGCC V20.22 | MIGRACIÓN CONSERVADA: 10_AUTORREGISTRO_SIN_PADRON_V20_20.sql
-- NO confundir con código HTML. El frontend usa Controllers Java, que leen estas tablas.
-- Respaldar la base y validar dependencias ANTES de ejecutar. No ejecutar por abrir una pestaña.
/*
 SGCC V20.20 — NUEVO INGRESO SIN MATRÍCULA NI PADRÓN PREVIO
 Archivo: database/10_AUTORREGISTRO_SIN_PADRON_V20_20.sql
 Controlador: RegistroLibreController.java; servicio: RegistroLibreService.java
 Vista: static/vistas/acceso/index.html; JS: static/vistas/acceso/js/autoregistro.js
 Transición oficial: NoControlService.java. La identidad académica NO se verifica por SMTP.

 REQUISITOS: migraciones 06, 07 y 09 instaladas sobre SGCC_BD.
 Prueba primero en SGCC_BD y respalda antes de ejecutar en SGCC_BD.
 Es idempotente, no elimina alumnos ni cambia datos existentes.
*/

SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    IF OBJECT_ID(N''dbo.sgcc_ventana_activacion'',N''U'') IS NULL
      OR OBJECT_ID(N''dbo.sgcc_autoregistro_limite_ip'',N''U'') IS NULL
      OR OBJECT_ID(N''dbo.sgcc_asignacion_no_control'',N''U'') IS NULL
      OR OBJECT_ID(N''dbo.estudiante'',N''U'') IS NULL
      OR OBJECT_ID(N''dbo.usuario'',N''U'') IS NULL
      THROW 52200,N''Faltan las migraciones 06, 07 o 09 de SGCC. No se hizo ningún cambio.'',1;

    IF OBJECT_ID(N''dbo.sgcc_autoregistro_libre'',N''U'') IS NULL
    BEGIN
      CREATE TABLE dbo.sgcc_autoregistro_libre (
        correo nvarchar(180) NOT NULL CONSTRAINT PK_sgcc_autoregistro_libre PRIMARY KEY,
        nombres nvarchar(100) NOT NULL,
        apellido_paterno nvarchar(80) NULL,
        apellido_materno nvarchar(80) NULL,
        clave_carrera nvarchar(30) NULL,
        codigo_genero nvarchar(30) NULL,
        codigo_hmac varbinary(32) NOT NULL,
        intentos tinyint NOT NULL CONSTRAINT DF_sgcc_libre_intentos DEFAULT (0),
        envios_dia tinyint NOT NULL CONSTRAINT DF_sgcc_libre_envios DEFAULT (1),
        creado_en datetime2(0) NOT NULL,
        vence_en datetime2(0) NOT NULL,
        consumido bit NOT NULL CONSTRAINT DF_sgcc_libre_consumido DEFAULT (0),
        id_estudiante int NULL,
        identificador_provisional nvarchar(30) NOT NULL,
        CONSTRAINT CK_sgcc_libre_intentos CHECK (intentos BETWEEN 0 AND 5),
        CONSTRAINT CK_sgcc_libre_envios CHECK (envios_dia BETWEEN 1 AND 5),
        CONSTRAINT CK_sgcc_libre_vence CHECK (vence_en > creado_en),
        CONSTRAINT FK_sgcc_libre_estudiante FOREIGN KEY (id_estudiante) REFERENCES dbo.estudiante(id_estudiante),
        CONSTRAINT UQ_sgcc_libre_identificador UNIQUE (identificador_provisional)
      );
    END;

    /* Equivalencias oficiales separadas porque estos alumnos NO pertenecen al padrón previo.
       Una relación la carga exclusivamente Jefatura/Administrador desde CSV autorizado. */
    IF OBJECT_ID(N''dbo.sgcc_asignacion_no_control_libre'',N''U'') IS NULL
    BEGIN
      CREATE TABLE dbo.sgcc_asignacion_no_control_libre (
        identificador_provisional nvarchar(30) NOT NULL CONSTRAINT PK_sgcc_nc_libre PRIMARY KEY,
        no_control char(8) NOT NULL,
        estado nvarchar(12) NOT NULL CONSTRAINT DF_sgcc_nc_libre_estado DEFAULT (N''Pendiente''),
        detalle nvarchar(250) NULL,
        id_usuario_autorizo int NOT NULL,
        registrado_en datetime2(0) NOT NULL CONSTRAINT DF_sgcc_nc_libre_registro DEFAULT (SYSDATETIME()),
        aplicado_en datetime2(0) NULL,
        CONSTRAINT UQ_sgcc_nc_libre_control UNIQUE (no_control),
        CONSTRAINT FK_sgcc_nc_libre_origen FOREIGN KEY (identificador_provisional)
            REFERENCES dbo.sgcc_autoregistro_libre(identificador_provisional),
        CONSTRAINT FK_sgcc_nc_libre_autorizo FOREIGN KEY (id_usuario_autorizo)
            REFERENCES dbo.usuario(id_usuario),
        CONSTRAINT CK_sgcc_nc_libre_formato CHECK (LEN(no_control)=8 AND no_control NOT LIKE ''%[^0-9]%''),
        CONSTRAINT CK_sgcc_nc_libre_estado CHECK (estado IN (N''Pendiente'',N''Aplicado'',N''Revision''))
      );
    END;
    COMMIT TRANSACTION;
    PRINT N''V20.20 — tablas de autoalta libre y cambio a NoControl instaladas; inscripción sigue cerrada si la ventana no está habilitada.'';
END TRY
BEGIN CATCH
    IF @@TRANCOUNT>0 ROLLBACK;
    THROW;
END CATCH;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 304 | Módulo 11
 SET @fase=N'304 | Módulo 11';
 SET @sql=N'-- SGCC V20.26 | 11_LUGARES_EXTERNOS_V20_26.sql
-- DOCUMENTACIÓN PARA NO PROGRAMADORES:
-- 1. NO es necesario ejecutar este SQL para cambiar el texto de una pestaña.
-- 2. Se ejecuta una sola vez por base, pero admite reejecución sin duplicar.
-- 3. Antes: copia .bak de SGCC_BD y prueba sobre SGCC_BD (cambia USE).
-- 4. Preserva alumnos, actividades, lugares, sedes previas y sus referencias.
-- 5. PRERREQUISITO: V20.9 ya aplicada (dbo.sgcc_plantel_destino).
-- 6. Fuente de directorio: Anexo 1 institucional TecNM, relación 2026
--    https://acapulco.tecnm.mx/wp-content/uploads/normateca/M00.2.3_370_2026-REGLAMENTO-GRAL-CI.pdf
--    El anexo enumera 225 registros de 30 estados; el TecNM declara 254
--    instituciones en su red. No se inventan las 29 entradas restantes.
-- 7. Estados (32), municipios y localidades: se consultan en INEGI v2 desde
--    Java al seleccionar un estado/municipio; NO se cargan localidades falsas.

SET NOCOUNT ON;
SET XACT_ABORT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 IF OBJECT_ID(N''dbo.sgcc_plantel_destino'',N''U'') IS NULL OR OBJECT_ID(N''dbo.lugar'',N''U'') IS NULL
  THROW 52600, N''Falta dbo.sgcc_plantel_destino: instalar primero migración de lugares V20.9.'', 1;
 IF OBJECT_ID(N''dbo.sgcc_directorio_tecnm_2026'',N''U'') IS NULL
  EXEC(N''CREATE TABLE dbo.sgcc_directorio_tecnm_2026 (
     id_directorio INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_sgcc_directorio_tecnm_2026 PRIMARY KEY,
     nombre_plantel NVARCHAR(160) NOT NULL,
     entidad_federativa NVARCHAR(40) NOT NULL,
     region_numero TINYINT NOT NULL,
     CONSTRAINT CK_sgcc_directorio_region_2026 CHECK(region_numero BETWEEN 1 AND 7),
     CONSTRAINT UQ_sgcc_directorio_plantel_2026 UNIQUE (entidad_federativa,nombre_plantel)
   );'');
 -- Agrega ciudad/localidad sin alterar los destinos anteriores.
 IF COL_LENGTH(N''dbo.sgcc_plantel_destino'',N''localidad'') IS NULL
  EXEC(N''ALTER TABLE dbo.sgcc_plantel_destino ADD localidad NVARCHAR(100) NULL;'');
 IF COL_LENGTH(N''dbo.lugar'',N''localidad'') IS NULL
  EXEC(N''ALTER TABLE dbo.lugar ADD localidad NVARCHAR(100) NULL;'');
 -- Amplía de forma explícita las categorías de destino, conservando los 3 valores anteriores.
 IF EXISTS (SELECT 1 FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N''dbo.sgcc_plantel_destino'') AND name=N''CK_sgcc_plantel_tipo'')
  ALTER TABLE dbo.sgcc_plantel_destino DROP CONSTRAINT CK_sgcc_plantel_tipo;
 ALTER TABLE dbo.sgcc_plantel_destino WITH CHECK ADD CONSTRAINT CK_sgcc_plantel_tipo CHECK (
  tipo_plantel IN (N''TecNM'',N''Otro tecnológico'',N''Otra institución'',
  N''Museo o centro cultural'',N''Espacio natural'',N''Empresa'',N''Centro de investigación'',N''Sitio turístico'',N''Otro destino''));

 -- Carga nacional del anexo institucional; solo agrega entradas que falten.
 IF EXISTS(SELECT 1 FROM dbo.sgcc_directorio_tecnm_2026) THROW 52998,N''Directorio inicial inesperado.'',1;
 SET IDENTITY_INSERT dbo.[sgcc_directorio_tecnm_2026] ON;
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (1, N''Instituto Tecnológico de Ensenada'', N''Baja California'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (2, N''Instituto Tecnológico de Mexicali'', N''Baja California'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (3, N''Instituto Tecnológico de Tijuana'', N''Baja California'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (4, N''Centro Regional de Optimización y Desarrollo de Equipo de Chihuahua'', N''Chihuahua'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (5, N''Instituto Tecnológico de Cd. Cuauhtémoc'', N''Chihuahua'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (6, N''Instituto Tecnológico de Cd. Jiménez'', N''Chihuahua'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (7, N''Instituto Tecnológico de Cd. Juárez'', N''Chihuahua'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (8, N''Instituto Tecnológico de Chihuahua'', N''Chihuahua'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (9, N''Instituto Tecnológico de Chihuahua II'', N''Chihuahua'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (10, N''Instituto Tecnológico de Delicias'', N''Chihuahua'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (11, N''Instituto Tecnológico de Parral'', N''Chihuahua'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (12, N''Instituto Tecnológico Superior de Nuevo Casas Grandes'', N''Chihuahua'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (13, N''Instituto Tecnológico de Agua Prieta'', N''Sonora'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (14, N''Instituto Tecnológico de Guaymas'', N''Sonora'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (15, N''Instituto Tecnológico de Hermosillo'', N''Sonora'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (16, N''Instituto Tecnológico de Huatabampo'', N''Sonora'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (17, N''Instituto Tecnológico de Nogales'', N''Sonora'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (18, N''Instituto Tecnológico de Valle del Yaqui'', N''Sonora'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (19, N''Instituto Tecnológico Superior de Cajeme'', N''Sonora'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (20, N''Instituto Tecnológico Superior de Cananea'', N''Sonora'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (21, N''Instituto Tecnológico Superior de Puerto Peñasco'', N''Sonora'', 1);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (22, N''Instituto Tecnológico de Estudios Superiores de La Región Carbonífera'', N''Coahuila'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (23, N''Instituto Tecnológico de La Laguna'', N''Coahuila'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (24, N''Instituto Tecnológico de Piedras Negras'', N''Coahuila'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (25, N''Instituto Tecnológico de Saltillo'', N''Coahuila'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (26, N''Instituto Tecnológico de Torreón'', N''Coahuila'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (27, N''Instituto Tecnológico Superior de Cd. Acuña'', N''Coahuila'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (28, N''Instituto Tecnológico Superior de Monclova'', N''Coahuila'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (29, N''Instituto Tecnológico Superior de Múzquiz'', N''Coahuila'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (30, N''Instituto Tecnológico Superior de San Pedro de las Colonias'', N''Coahuila'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (31, N''Instituto Tecnológico de Linares'', N''Nuevo León'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (32, N''Instituto Tecnológico de Nuevo León'', N''Nuevo León'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (33, N''Instituto Tecnológico de Cd. Valles'', N''San Luis Potosí'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (34, N''Instituto Tecnológico de Matehuala'', N''San Luis Potosí'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (35, N''Instituto Tecnológico de San Luis Potosí'', N''San Luis Potosí'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (36, N''Instituto Tecnológico Superior de Ébano'', N''San Luis Potosí'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (37, N''Instituto Tecnológico Superior de Rioverde'', N''San Luis Potosí'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (38, N''Instituto Tecnológico Superior de San Luis Potosí Capital'', N''San Luis Potosí'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (39, N''Instituto Tecnológico Superior de Tamazunchale'', N''San Luis Potosí'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (40, N''Instituto Tecnológico de Altamira'', N''Tamaulipas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (41, N''Instituto Tecnológico de Cd. Madero'', N''Tamaulipas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (42, N''Instituto Tecnológico de Cd. Victoria'', N''Tamaulipas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (43, N''Instituto Tecnológico de Matamoros'', N''Tamaulipas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (44, N''Instituto Tecnológico de Nuevo Laredo'', N''Tamaulipas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (45, N''Instituto Tecnológico de Reynosa'', N''Tamaulipas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (46, N''Instituto Tecnológico Superior de Mante'', N''Tamaulipas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (47, N''Instituto Tecnológico de Zacatecas'', N''Zacatecas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (48, N''Instituto Tecnológico Superior de Fresnillo'', N''Zacatecas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (49, N''Instituto Tecnológico Superior de Jerez'', N''Zacatecas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (50, N''Instituto Tecnológico Superior de Loreto'', N''Zacatecas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (51, N''Instituto Tecnológico Superior de Nochistlán'', N''Zacatecas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (52, N''Instituto Tecnológico Superior de Zacatecas Norte'', N''Zacatecas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (53, N''Instituto Tecnológico Superior de Zacatecas Occidente'', N''Zacatecas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (54, N''Instituto Tecnológico Superior de Zacatecas Sur'', N''Zacatecas'', 2);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (55, N''Instituto Tecnológico de Estudios Superiores de Los Cabos'', N''Baja California Sur'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (56, N''Instituto Tecnológico de La Paz'', N''Baja California Sur'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (57, N''Instituto Tecnológico Superior de Cd. Constitución'', N''Baja California Sur'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (58, N''Instituto Tecnológico Superior de Mulegé'', N''Baja California Sur'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (59, N''Instituto Tecnológico de Durango'', N''Durango'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (60, N''Instituto Tecnológico de El Salto'', N''Durango'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (61, N''Instituto Tecnológico de Valle del Guadiana'', N''Durango'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (62, N''Instituto Tecnológico Superior de La Región de los Llanos'', N''Durango'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (63, N''Instituto Tecnológico Superior de Lerdo'', N''Durango'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (64, N''Instituto Tecnológico Superior de Santa María del Oro'', N''Durango'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (65, N''Instituto Tecnológico Superior de Santiago Papasquiaro'', N''Durango'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (66, N''Instituto Tecnológico de Bahía de Banderas'', N''Nayarit'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (67, N''Instituto Tecnológico de Norte de Nayarit'', N''Nayarit'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (68, N''Instituto Tecnológico de Sur de Nayarit'', N''Nayarit'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (69, N''Instituto Tecnológico de Tepic'', N''Nayarit'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (70, N''Instituto Tecnológico de Culiacán'', N''Sinaloa'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (71, N''Instituto Tecnológico de Los Mochis'', N''Sinaloa'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (72, N''Instituto Tecnológico de Mazatlán'', N''Sinaloa'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (73, N''Instituto Tecnológico de Sinaloa de Leyva'', N''Sinaloa'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (74, N''Instituto Tecnológico Superior de El Dorado'', N''Sinaloa'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (75, N''Instituto Tecnológico Superior de Guasave'', N''Sinaloa'', 3);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (76, N''Instituto Tecnológico de Aguascalientes'', N''Aguascalientes'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (77, N''Instituto Tecnológico de Pabellón de Arteaga'', N''Aguascalientes'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (78, N''Instituto Tecnológico El Llano Aguascalientes'', N''Aguascalientes'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (79, N''Instituto Tecnológico de Colima'', N''Colima'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (80, N''Centro Regional de Optimización y Desarrollo de Equipo de Celaya'', N''Guanajuato'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (81, N''Instituto Tecnológico de Celaya'', N''Guanajuato'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (82, N''Instituto Tecnológico de León'', N''Guanajuato'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (83, N''Instituto Tecnológico de Roque'', N''Guanajuato'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (84, N''Instituto Tecnológico Superior de Abasolo'', N''Guanajuato'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (85, N''Instituto Tecnológico Superior de Guanajuato'', N''Guanajuato'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (86, N''Instituto Tecnológico Superior de Irapuato'', N''Guanajuato'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (87, N''Instituto Tecnológico Superior de Purísima Del Rincón'', N''Guanajuato'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (88, N''Instituto Tecnológico Superior de Salvatierra'', N''Guanajuato'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (89, N''Instituto Tecnológico Superior de Sur de Guanajuato'', N''Guanajuato'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (90, N''Instituto Tecnológico de Cd. Guzmán'', N''Jalisco'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (91, N''Instituto Tecnológico de Ocotlán'', N''Jalisco'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (92, N''Instituto Tecnológico de Tlajomulco'', N''Jalisco'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (93, N''Instituto Tecnológico José Mario Molina Pasquel y Henríquez'', N''Jalisco'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (94, N''Instituto Tecnológico de Estudios Superiores de Zamora'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (95, N''Instituto Tecnológico de Jiquilpan'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (96, N''Instituto Tecnológico de La Piedad'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (97, N''Instituto Tecnológico de Lázaro Cárdenas'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (98, N''Instituto Tecnológico de Morelia'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (99, N''Instituto Tecnológico de Valle de Morelia'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (100, N''Instituto Tecnológico de Zitácuaro'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (101, N''Instituto Tecnológico Superior de Apatzingán'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (102, N''Instituto Tecnológico Superior de Cd. Hidalgo'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (103, N''Instituto Tecnológico Superior de Coalcomán'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (104, N''Instituto Tecnológico Superior de Huetamo'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (105, N''Instituto Tecnológico Superior de Los Reyes'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (106, N''Instituto Tecnológico Superior de Pátzcuaro'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (107, N''Instituto Tecnológico Superior de P''''urhépecha'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (108, N''Instituto Tecnológico Superior de Puruándiro'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (109, N''Instituto Tecnológico Superior de Tacámbaro'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (110, N''Instituto Tecnológico Superior de Uruapan'', N''Michoacán'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (111, N''Centro Interdisciplinario de Investigación y Docencia en Educación Técnica'', N''Querétaro'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (112, N''Instituto Tecnológico de Querétaro'', N''Querétaro'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (113, N''Instituto Tecnológico de San Juan del Río'', N''Querétaro'', 4);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (114, N''Instituto Tecnológico de Acapulco'', N''Guerrero'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (115, N''Instituto Tecnológico de Cd. Altamirano'', N''Guerrero'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (116, N''Instituto Tecnológico de Chilpancingo'', N''Guerrero'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (117, N''Instituto Tecnológico de Costa Grande'', N''Guerrero'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (118, N''Instituto Tecnológico de Iguala'', N''Guerrero'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (119, N''Instituto Tecnológico de San Marcos'', N''Guerrero'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (120, N''Instituto Tecnológico Superior de La Costa Chica'', N''Guerrero'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (121, N''Instituto Tecnológico Superior de La Montaña'', N''Guerrero'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (122, N''Instituto Tecnológico de Comitancillo'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (123, N''Instituto Tecnológico de Istmo'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (124, N''Instituto Tecnológico de La Cuenca del Papaloapan'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (125, N''Instituto Tecnológico de Oaxaca'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (126, N''Instituto Tecnológico de Pinotepa'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (127, N''Instituto Tecnológico de Pochutla'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (128, N''Instituto Tecnológico de Salina Cruz'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (129, N''Instituto Tecnológico de Tlaxiaco'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (130, N''Instituto Tecnológico de Tuxtepec'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (131, N''Instituto Tecnológico de Valle de Etla'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (132, N''Instituto Tecnológico de Valle de Oaxaca'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (133, N''Instituto Tecnológico Superior de San Miguel el Grande'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (134, N''Instituto Tecnológico Superior de Teposcolula'', N''Oaxaca'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (135, N''Centro Nacional de Investigación y Desarrollo Tecnológico'', N''Morelos'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (136, N''Instituto Tecnológico de Cuautla'', N''Morelos'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (137, N''Instituto Tecnológico de Zacatepec'', N''Morelos'', 5);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (138, N''Instituto Tecnológico de Campeche'', N''Campeche'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (139, N''Instituto Tecnológico de Chiná'', N''Campeche'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (140, N''Instituto Tecnológico de Lerma'', N''Campeche'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (141, N''Instituto Tecnológico Superior de Calkiní'', N''Campeche'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (142, N''Instituto Tecnológico Superior de Champotón'', N''Campeche'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (143, N''Instituto Tecnológico Superior de Escárcega'', N''Campeche'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (144, N''Instituto Tecnológico Superior de Hopelchén'', N''Campeche'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (145, N''Instituto Tecnológico de Comitán'', N''Chiapas'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (146, N''Instituto Tecnológico de Frontera Comalapa'', N''Chiapas'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (147, N''Instituto Tecnológico de Tapachula'', N''Chiapas'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (148, N''Instituto Tecnológico de Tuxtla Gutiérrez'', N''Chiapas'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (149, N''Instituto Tecnológico Superior de Cintalapa'', N''Chiapas'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (150, N''Instituto Tecnológico de Cancún'', N''Quintana Roo'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (151, N''Instituto Tecnológico de Chetumal'', N''Quintana Roo'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (152, N''Instituto Tecnológico de La Zona Maya'', N''Quintana Roo'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (153, N''Instituto Tecnológico Superior de Felipe Carrillo Puerto'', N''Quintana Roo'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (154, N''Instituto Tecnológico de Huimanguillo'', N''Tabasco'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (155, N''Instituto Tecnológico de La Chontalpa'', N''Tabasco'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (156, N''Instituto Tecnológico de La Zona Olmeca'', N''Tabasco'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (157, N''Instituto Tecnológico de Villahermosa'', N''Tabasco'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (158, N''Instituto Tecnológico Superior de Centla'', N''Tabasco'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (159, N''Instituto Tecnológico Superior de Comalcalco'', N''Tabasco'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (160, N''Instituto Tecnológico Superior de La Región Sierra'', N''Tabasco'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (161, N''Instituto Tecnológico Superior de Los Ríos'', N''Tabasco'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (162, N''Instituto Tecnológico Superior de Macuspana'', N''Tabasco'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (163, N''Instituto Tecnológico Superior de Villa La Venta'', N''Tabasco'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (164, N''Centro Regional de Optimización y Desarrollo de Equipo de Mérida'', N''Yucatán'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (165, N''Instituto Tecnológico de Conkal'', N''Yucatán'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (166, N''Instituto Tecnológico de Mérida'', N''Yucatán'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (167, N''Instituto Tecnológico de Tizimín'', N''Yucatán'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (168, N''Instituto Tecnológico Superior de Motul'', N''Yucatán'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (169, N''Instituto Tecnológico Superior de Progreso'', N''Yucatán'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (170, N''Instituto Tecnológico Superior de Sur del Estado de Yucatán'', N''Yucatán'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (171, N''Instituto Tecnológico Superior de Valladolid'', N''Yucatán'', 6);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (172, N''Instituto Tecnológico de Atitalaquia'', N''Hidalgo'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (173, N''Instituto Tecnológico de Huejutla'', N''Hidalgo'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (174, N''Instituto Tecnológico de Pachuca'', N''Hidalgo'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (175, N''Instituto Tecnológico Superior de Huichapan'', N''Hidalgo'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (176, N''Instituto Tecnológico Superior de Occidente del Estado de Hidalgo'', N''Hidalgo'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (177, N''Instituto Tecnológico Superior de Oriente del Estado de Hidalgo'', N''Hidalgo'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (178, N''Instituto Tecnológico de Puebla'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (179, N''Instituto Tecnológico de Tecamtlán'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (180, N''Instituto Tecnológico de Tehuacán'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (181, N''Instituto Tecnológico Superior de Acatlán de Osorio'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (182, N''Instituto Tecnológico Superior de Atlixco'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (183, N''Instituto Tecnológico Superior de Cd. Serdán'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (184, N''Instituto Tecnológico Superior de Huauchinango'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (185, N''Instituto Tecnológico Superior de La Sierra Negra de Ajalpan'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (186, N''Instituto Tecnológico Superior de La Sierra Norte de Puebla'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (187, N''Instituto Tecnológico Superior de Libres'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (188, N''Instituto Tecnológico Superior de San Martín Texmelucan'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (189, N''Instituto Tecnológico Superior de Tepeaca'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (190, N''Instituto Tecnológico Superior de Tepexi de Rodríguez'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (191, N''Instituto Tecnológico Superior de Teziutlán'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (192, N''Instituto Tecnológico Superior de Tlatlauquitepec'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (193, N''Instituto Tecnológico Superior de Venustiano Carranza'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (194, N''Instituto Tecnológico Superior de Zacapoaxtla'', N''Puebla'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (195, N''Instituto Tecnológico de Altiplano de Tlaxcala'', N''Tlaxcala'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (196, N''Instituto Tecnológico de Apizaco'', N''Tlaxcala'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (197, N''Instituto Tecnológico Superior de Tlaxco'', N''Tlaxcala'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (198, N''Centro Regional de Optimización y Desarrollo de Equipo de Orizaba'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (199, N''Instituto Tecnológico de Boca del Río'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (200, N''Instituto Tecnológico de Cerro Azul'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (201, N''Instituto Tecnológico de Minatitlán'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (202, N''Instituto Tecnológico de Orizaba'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (203, N''Instituto Tecnológico de Úrsulo Galván'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (204, N''Instituto Tecnológico de Veracruz'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (205, N''Instituto Tecnológico Superior de Acayucan'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (206, N''Instituto Tecnológico Superior de Álamo Temapache'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (207, N''Instituto Tecnológico Superior de Alvarado'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (208, N''Instituto Tecnológico Superior de Chicontepec'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (209, N''Instituto Tecnológico Superior de Coatzacoalcos'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (210, N''Instituto Tecnológico Superior de Cosamaloapan'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (211, N''Instituto Tecnológico Superior de Huatusco'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (212, N''Instituto Tecnológico Superior de Jesús Carranza'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (213, N''Instituto Tecnológico Superior de Juan Rodríguez Clara'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (214, N''Instituto Tecnológico Superior de Las Choapas'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (215, N''Instituto Tecnológico Superior de Martínez de la Torre'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (216, N''Instituto Tecnológico Superior de Misantla'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (217, N''Instituto Tecnológico Superior de Naranjos'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (218, N''Instituto Tecnológico Superior de Pánuco'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (219, N''Instituto Tecnológico Superior de Perote'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (220, N''Instituto Tecnológico Superior de Poza Rica'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (221, N''Instituto Tecnológico Superior de San Andrés Tuxtla'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (222, N''Instituto Tecnológico Superior de Tantoyuca'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (223, N''Instituto Tecnológico Superior de Tierra Blanca'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (224, N''Instituto Tecnológico Superior de Xalapa'', N''Veracruz'', 7);
INSERT [dbo].[sgcc_directorio_tecnm_2026] ([id_directorio], [nombre_plantel], [entidad_federativa], [region_numero]) VALUES (225, N''Instituto Tecnológico Superior de Zongolica'', N''Veracruz'', 7);
SET IDENTITY_INSERT dbo.[sgcc_directorio_tecnm_2026] OFF;
 COMMIT;
 PRINT N''SGCC V20.26: Lugares externos actualizado, sin borrar destinos previos.'';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK;
 THROW;
END CATCH;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 305 | Módulo 13
 SET @fase=N'305 | Módulo 13';
 SET @sql=N'-- SGCC V20.28 | 13_INCLUSION_MOVILIDAD.sql
-- INSTRUCCIONES: hacer respaldo .bak y probar primero en SGCC_BD.
-- NO tiene USE: se respeta la base de datos seleccionada en SSMS.
-- Para ejecutar: cambiar @confirmacion a N''APLICAR'' y corroborar @baseEsperada.
-- Operación ADITIVA. No borra personas, inscripciones, constancias ni catálogos existentes.
SET NOCOUNT ON;
SET XACT_ABORT ON;
DECLARE @baseEsperada sysname = N''SGCC_BD'';
DECLARE @confirmacion nvarchar(20) = N''APLICAR'';
IF DB_NAME() <> @baseEsperada
    THROW 50128, N''Base de datos incorrecta. Comprueba @baseEsperada y la base activa antes de seguir.'', 1;
IF @confirmacion <> N''APLICAR''
    THROW 50129, N''Migración detenida. Tras respaldar y revisar, cambia @confirmacion a APLICAR.'', 1;
IF OBJECT_ID(N''dbo.estudiante'', N''U'') IS NULL OR OBJECT_ID(N''dbo.genero_catalogo'', N''U'') IS NULL
    THROW 50130, N''Faltan estudiante o genero_catalogo. Aplica y valida las migraciones previas.'', 1;
-- Prechequeo de compatibilidad de columnas: no eliminar ni ampliar columnas históricas a ciegas.
DECLARE @longitudGenero int = (
  SELECT CASE WHEN c.max_length=-1 THEN 1000
              WHEN ty.name IN (''nvarchar'',''nchar'') THEN c.max_length/2 ELSE c.max_length END
  FROM sys.columns c JOIN sys.types ty ON ty.user_type_id=c.user_type_id
  WHERE c.object_id=OBJECT_ID(N''dbo.estudiante'') AND c.name=N''id_genero''
);
IF @longitudGenero IS NULL OR @longitudGenero < 4
    THROW 50131, N''La columna estudiante.id_genero no admite el codigo OTRO. Revisar esquema sin eliminar restricciones.'', 1;
DECLARE @longitudCatalogo int = (
  SELECT CASE WHEN c.max_length=-1 THEN 1000
              WHEN ty.name IN (''nvarchar'',''nchar'') THEN c.max_length/2 ELSE c.max_length END
  FROM sys.columns c JOIN sys.types ty ON ty.user_type_id=c.user_type_id
  WHERE c.object_id=OBJECT_ID(N''dbo.genero_catalogo'') AND c.name=N''codigo''
);
IF @longitudCatalogo IS NULL OR @longitudCatalogo < 4
    THROW 50132, N''La columna genero_catalogo.codigo no admite OTRO. Revisar el esquema real.'', 1;
-- Revisar también restricciones CHECK existentes sobre id_genero si el motor rechaza una prueba en QA.
BEGIN TRY
  BEGIN TRANSACTION;
  -- Movilidad: cuatro atributos OPCIONALES; nunca alteran matrícula, claves foráneas o créditos.
  IF COL_LENGTH(N''dbo.estudiante'',N''pais_nacionalidad'') IS NULL
      ALTER TABLE dbo.estudiante ADD pais_nacionalidad nvarchar(2) NULL;
  IF COL_LENGTH(N''dbo.estudiante'',N''idioma_comunicacion'') IS NULL
      ALTER TABLE dbo.estudiante ADD idioma_comunicacion nvarchar(15) NULL;
  IF COL_LENGTH(N''dbo.estudiante'',N''pronombres_trato'') IS NULL
      ALTER TABLE dbo.estudiante ADD pronombres_trato nvarchar(20) NULL;
  IF COL_LENGTH(N''dbo.estudiante'',N''telefono_internacional'') IS NULL
      ALTER TABLE dbo.estudiante ADD telefono_internacional nvarchar(16) NULL;

  -- Ampliación del catálogo existente. NULL en estudiante.id_genero significa ''sin respuesta''.
  -- Evitar categorías forzadas: los códigos M/F históricos se conservan, no se actualizan.
  IF NOT EXISTS (SELECT 1 FROM dbo.genero_catalogo WITH(UPDLOCK,HOLDLOCK) WHERE codigo=N''NB'')
      INSERT dbo.genero_catalogo(codigo,nombre,descripcion,activo)
      VALUES(N''NB'',N''No binario'',N''Opción voluntaria de identidad de género'',1);
  IF NOT EXISTS (SELECT 1 FROM dbo.genero_catalogo WITH(UPDLOCK,HOLDLOCK) WHERE codigo=N''OTRO'')
      INSERT dbo.genero_catalogo(codigo,nombre,descripcion,activo)
      VALUES(N''OTRO'',N''Otra identidad de género'',N''Opción voluntaria; el detalle personal no se recopila'',1);
  COMMIT TRANSACTION;
END TRY
BEGIN CATCH
  IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
  THROW;
END CATCH;
SELECT codigo,nombre,activo FROM dbo.genero_catalogo WHERE codigo IN (N''NB'',N''OTRO'');
SELECT COLUMN_NAME,DATA_TYPE,CHARACTER_MAXIMUM_LENGTH,IS_NULLABLE
FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA=''dbo'' AND TABLE_NAME=''estudiante''
 AND COLUMN_NAME IN (''pais_nacionalidad'',''idioma_comunicacion'',''pronombres_trato'',''telefono_internacional'');

-- Diagnóstico solamente de lectura: restricciones CHECK que pueden limitar nuevos códigos.
SELECT cc.name AS restriccion, cc.definition
FROM sys.check_constraints cc
WHERE cc.parent_object_id IN (OBJECT_ID(N''dbo.estudiante''),OBJECT_ID(N''dbo.genero_catalogo''))
  AND cc.definition LIKE N''%genero%'';';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 306 | Módulo 15
 SET @fase=N'306 | Módulo 15';
 SET @sql=N'-- SGCC V20.28.3 | Ejecutar primero sobre una copia de SGCC_BD.
-- No contiene INSERT de alumnos ni modifica columnas académicas existentes.
-- Crear un respaldo .bak ANTES de ejecutar. No ejecutar sobre master.

SET XACT_ABORT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 IF OBJECT_ID(N''dbo.sgcc_invitacion_excepcional'',N''U'') IS NULL
 BEGIN
  CREATE TABLE dbo.sgcc_invitacion_excepcional (
   id_estudiante int NOT NULL PRIMARY KEY REFERENCES dbo.estudiante(id_estudiante),
   id_usuario int NOT NULL UNIQUE REFERENCES dbo.usuario(id_usuario),
   correo nvarchar(254) NOT NULL,
   telefono nvarchar(16) NOT NULL,
   hash_token varbinary(32) NOT NULL,
   hash_correo varbinary(32) NOT NULL,
   hash_sms varbinary(32) NOT NULL,
   intentos_correo tinyint NOT NULL CONSTRAINT DF_sgcc_inv_intentos_correo DEFAULT 0,
   intentos_sms tinyint NOT NULL CONSTRAINT DF_sgcc_inv_intentos_sms DEFAULT 0,
   vence datetime2 NOT NULL,
   completado bit NOT NULL CONSTRAINT DF_sgcc_inv_completado DEFAULT 0,
   creado datetime2 NOT NULL CONSTRAINT DF_sgcc_inv_creado DEFAULT SYSUTCDATETIME(),
   ultimo_envio datetime2 NOT NULL CONSTRAINT DF_sgcc_inv_ultimo DEFAULT SYSUTCDATETIME()
  );
  CREATE INDEX IX_sgcc_inv_token ON dbo.sgcc_invitacion_excepcional(hash_token);
 END;
 IF OBJECT_ID(N''dbo.sgcc_telefono_pendiente'',N''U'') IS NULL
 BEGIN
  CREATE TABLE dbo.sgcc_telefono_pendiente (
   id_usuario int NOT NULL PRIMARY KEY REFERENCES dbo.usuario(id_usuario),
   telefono_nuevo nvarchar(16) NOT NULL,
   hash_sms varbinary(32) NOT NULL,
   intentos tinyint NOT NULL CONSTRAINT DF_sgcc_tel_intentos DEFAULT 0,
   vence datetime2 NOT NULL,
   solicitado datetime2 NOT NULL CONSTRAINT DF_sgcc_tel_solicitado DEFAULT SYSUTCDATETIME()
  );
 END;
 IF OBJECT_ID(N''dbo.sgcc_telefono_verificado'',N''U'') IS NULL
 BEGIN
  CREATE TABLE dbo.sgcc_telefono_verificado (
   id_usuario int NOT NULL PRIMARY KEY REFERENCES dbo.usuario(id_usuario),
   telefono nvarchar(16) NOT NULL,
   confirmado datetime2 NOT NULL CONSTRAINT DF_sgcc_tel_conf DEFAULT SYSUTCDATETIME()
  );
 END;
 COMMIT TRANSACTION;
 PRINT ''SGCC V20.28.3: tablas de verificación disponibles; no se alteraron expedientes.'';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 307 | Módulo 16
 SET @fase=N'307 | Módulo 16';
 SET @sql=N'-- SGCC V20.28.4 — Inscripción ordinaria sin número de control, verificación doble.
-- Antes: respaldo .bak ACTUAL; ejecutar primero en SGCC_BD.
-- NO ejecuta USE [SGCC_BD]: el usuario debe seleccionar conscientemente la base correcta.
-- No borra registros ni cambia identificadores REG- anteriores.
SET XACT_ABORT ON;
SET NOCOUNT ON;
IF DB_NAME() NOT IN (N''SGCC_BD'',N''SGCC_BD'')
    THROW 52840,N''Selecciona SGCC_BD o SGCC_BD en SSMS antes de ejecutar este SQL.'',1;
IF OBJECT_ID(N''dbo.sgcc_autoregistro_libre'',N''U'') IS NULL
    OR OBJECT_ID(N''dbo.sgcc_telefono_verificado'',N''U'') IS NULL
    OR COL_LENGTH(N''dbo.estudiante'',N''telefono_internacional'') IS NULL
    THROW 52841,N''Faltan SQL 10, SQL 13 o SQL 15. No se modificó nada.'',1;
BEGIN TRY
 BEGIN TRANSACTION;
 -- R3: cada ALTER se compila después de ejecutar el anterior, no al inicio del lote.
 IF COL_LENGTH(N''dbo.sgcc_autoregistro_libre'',N''telefono'') IS NULL
     EXEC sys.sp_executesql N''ALTER TABLE dbo.sgcc_autoregistro_libre ADD telefono nvarchar(16) NULL;'';
 IF COL_LENGTH(N''dbo.sgcc_autoregistro_libre'',N''codigo_sms_hmac'') IS NULL
     EXEC sys.sp_executesql N''ALTER TABLE dbo.sgcc_autoregistro_libre ADD codigo_sms_hmac varbinary(32) NULL;'';
 IF COL_LENGTH(N''dbo.sgcc_autoregistro_libre'',N''intentos_sms'') IS NULL
     EXEC sys.sp_executesql N''ALTER TABLE dbo.sgcc_autoregistro_libre ADD intentos_sms tinyint NOT NULL CONSTRAINT DF_sgcc_libre_intentos_sms DEFAULT (0);'';
 IF COL_LENGTH(N''dbo.sgcc_autoregistro_libre'',N''intentos_sms'') IS NULL
     THROW 52842,N''No se creó la columna intentos_sms; no se continúa con las restricciones.'',1;
 -- Los registros antiguos pueden tener NULL; las solicitudes NUEVAS exigen ambos códigos.
 IF NOT EXISTS (SELECT 1 FROM sys.check_constraints
     WHERE name=N''CK_sgcc_libre_intentos_sms'' AND parent_object_id=OBJECT_ID(N''dbo.sgcc_autoregistro_libre''))
     EXEC sys.sp_executesql N''ALTER TABLE dbo.sgcc_autoregistro_libre WITH CHECK ADD CONSTRAINT CK_sgcc_libre_intentos_sms CHECK (intentos_sms BETWEEN 0 AND 5);'';
 IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE name=N''CK_sgcc_libre_intentos_sms''
     AND parent_object_id=OBJECT_ID(N''dbo.sgcc_autoregistro_libre'') AND is_disabled=0 AND is_not_trusted=0)
     THROW 52843,N''No se instaló una restricción SMS activa y confiable.'',1;
 COMMIT TRANSACTION;
 PRINT N''SGCC V20.28.4: campos SMS instalados. No se modificaron alumnos, inscripciones ni NoControl.'';
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 308 | Protecciones académicas y seguridad 20.30.11
 SET @fase=N'308 | Protecciones académicas y seguridad 20.30.11';
 SET @sql=N'-- SGCC V20.30.11 | ACTUALIZACION UNICA ADAPTADA AL ESQUEMA REAL 24/11/2026
-- Fuente: 55 objetos y 519 columnas reportadas por SGCC_LOCALIZAR_ERROR_208,
-- y migracion 33 original de SGCC V20.30.11. Ejecutar TODO con F5 en SSMS.
-- Detener la aplicacion y respaldar antes. No borrar datos ni ejecutar scripts anteriores.
-- La regla inicial misma_disciplina=1 se conserva de la migracion original; confirmar con Jefatura.
-- El script no concilia datos historicos ambiguos. Si hay conflicto, devuelve sus IDs y revierte.
SET NOCOUNT ON;
SET XACT_ABORT ON;
SET ANSI_NULLS ON; SET QUOTED_IDENTIFIER ON; SET ANSI_PADDING ON;
SET ANSI_WARNINGS ON; SET CONCAT_NULL_YIELDS_NULL ON; SET ARITHABORT ON;
SET NUMERIC_ROUNDABORT OFF;
IF DB_NAME()<>N''SGCC_BD'' THROW 52900,N''Selecciona SGCC_BD en SSMS y ejecuta el archivo completo.'',1;
DECLARE @fase nvarchar(100)=N''Comprobacion previa'';
DECLARE @lock int;
BEGIN TRY
 BEGIN TRANSACTION;
 EXEC @lock=sys.sp_getapplock @Resource=N''SGCC_actualizacion_esquema'',@LockMode=N''Exclusive'',@LockOwner=N''Transaction'',@LockTimeout=10000;
 IF @lock<0 THROW 52900,N''Otra actualizacion esta en curso.'',1;
 DECLARE @Faltantes TABLE(nombre sysname);
 INSERT @Faltantes(nombre) SELECT v.nombre FROM (VALUES
 (N''actividad''),
 (N''actividad_evaluable_departamento''),
 (N''actividad_extraescolar''),
 (N''asistencia''),
 (N''auditoria''),
 (N''calificacion''),
 (N''calificacion_tarea''),
 (N''carrera''),
 (N''categoria_actividad''),
 (N''constancia''),
 (N''empleado''),
 (N''estudiante''),
 (N''evaluacion_departamento''),
 (N''evento_departamento''),
 (N''genero_catalogo''),
 (N''grupo''),
 (N''inscripcion''),
 (N''inventario_articulo''),
 (N''inventario_detalle''),
 (N''inventario_devolucion''),
 (N''inventario_movimiento''),
 (N''inventario_prestamo''),
 (N''inventario_solicitud_devolucion''),
 (N''inventario_solicitud_prestamo''),
 (N''lugar''),
 (N''periodo''),
 (N''rol''),
 (N''rubrica_departamento''),
 (N''sgcc_asignacion_no_control''),
 (N''sgcc_asignacion_no_control_libre''),
 (N''sgcc_autoregistro_codigo''),
 (N''sgcc_autoregistro_libre''),
 (N''sgcc_autoregistro_limite_ip''),
 (N''sgcc_codigo_activacion''),
 (N''sgcc_directorio_tecnm_2026''),
 (N''sgcc_evento_asistencia''),
 (N''sgcc_invitacion_excepcional''),
 (N''sgcc_notificacion''),
 (N''sgcc_padron_aspirante''),
 (N''sgcc_permiso_usuario''),
 (N''sgcc_plantel_destino''),
 (N''sgcc_revision_constancia_historica''),
 (N''sgcc_telefono_pendiente''),
 (N''sgcc_telefono_verificado''),
 (N''sgcc_token_recuperacion''),
 (N''sgcc_usuario_recuperacion''),
 (N''sgcc_ventana_activacion''),
 (N''turno''),
 (N''usuario''),
 (N''validacion_departamento'')
 ) v(nombre) WHERE OBJECT_ID(N''dbo.''+v.nombre,N''U'') IS NULL;
 IF EXISTS(SELECT 1 FROM @Faltantes) BEGIN
  SELECT nombre AS tabla_prerrequisito_faltante FROM @Faltantes;
  THROW 52901,N''La estructura actual difiere del diagnostico enviado. No se aplicaron cambios.'',1;
 END;
 SET @fase=N''Validacion de datos para indices'';
EXEC sys.sp_executesql N''IF EXISTS(SELECT 1 FROM dbo.inscripcion i LEFT JOIN dbo.grupo g ON g.id_grupo=i.id_grupo WHERE g.id_grupo IS NULL OR i.id_periodo IS NULL OR g.id_periodo IS NULL OR i.id_periodo<>g.id_periodo OR i.estado_inscripcion IS NULL)
BEGIN
 SELECT i.id_inscripcion,i.id_estudiante,i.id_grupo,i.id_periodo,g.id_periodo AS periodo_grupo FROM dbo.inscripcion i LEFT JOIN dbo.grupo g ON g.id_grupo=i.id_grupo WHERE g.id_grupo IS NULL OR i.id_periodo IS NULL OR g.id_periodo IS NULL OR i.id_periodo<>g.id_periodo OR i.estado_inscripcion IS NULL;
 THROW 52903,N''''Inscripciones con periodo incompatible: enviar resultados; no se alteraron datos.'''',1;
END;
IF EXISTS(SELECT 1 FROM dbo.inscripcion WHERE estado_inscripcion<>N''''Cancelada'''' AND estado_inscripcion<>N''''Rechazada'''' GROUP BY id_estudiante,id_periodo HAVING COUNT(*)>1)
BEGIN
 SELECT id_estudiante,id_periodo,COUNT(*) AS inscripciones FROM dbo.inscripcion WHERE estado_inscripcion<>N''''Cancelada'''' AND estado_inscripcion<>N''''Rechazada'''' GROUP BY id_estudiante,id_periodo HAVING COUNT(*)>1;
 THROW 52902,N''''Inscripciones duplicadas: enviar resultados para conciliar; no se alteraron datos.'''',1;
END;
IF EXISTS(SELECT 1 FROM dbo.inventario_solicitud_prestamo WHERE estado_solicitud=N''''Pendiente'''' GROUP BY id_empleado,id_articulo HAVING COUNT(*)>1)
BEGIN
 SELECT id_empleado,id_articulo,COUNT(*) AS solicitudes FROM dbo.inventario_solicitud_prestamo WHERE estado_solicitud=N''''Pendiente'''' GROUP BY id_empleado,id_articulo HAVING COUNT(*)>1;
 THROW 52906,N''''Solicitudes de prestamo duplicadas: enviar resultados para conciliar.'''',1;
END;'';
 SET @fase=N''Prerrequisitos e indice academico'';
EXEC sys.sp_executesql N''-- V20.30.7 J02: diagnóstico bloqueante antes de cualquier DDL o DML.
-- No se elimina ni se elige ninguna fila histórica para resolver duplicados.
DECLARE @Faltan int;
SELECT @Faltan=COUNT(*) FROM (VALUES
 (N''''inscripcion'''',N''''id_inscripcion''''),(N''''inscripcion'''',N''''id_estudiante''''),(N''''inscripcion'''',N''''id_periodo''''),(N''''inscripcion'''',N''''id_grupo''''),(N''''inscripcion'''',N''''estado_inscripcion''''),
 (N''''grupo'''',N''''id_grupo''''),(N''''grupo'''',N''''id_periodo''''),(N''''usuario'''',N''''id_usuario''''),(N''''usuario'''',N''''contrasena_hash''''),
 (N''''sgcc_token_recuperacion'''',N''''id_usuario''''),(N''''sgcc_token_recuperacion'''',N''''tipo''''),(N''''sgcc_token_recuperacion'''',N''''usado''''),
 (N''''sgcc_telefono_pendiente'''',N''''id_usuario''''),(N''''sgcc_telefono_pendiente'''',N''''telefono_nuevo''''),(N''''sgcc_telefono_pendiente'''',N''''hash_sms''''),(N''''sgcc_telefono_pendiente'''',N''''intentos''''),(N''''sgcc_telefono_pendiente'''',N''''vence''''),(N''''sgcc_telefono_pendiente'''',N''''solicitado''''),
 (N''''inventario_solicitud_prestamo'''',N''''id_empleado''''),(N''''inventario_solicitud_prestamo'''',N''''id_articulo''''),(N''''inventario_solicitud_prestamo'''',N''''estado_solicitud''''),
 (N''''sgcc_revision_constancia_historica'''',N''''id_inscripcion''''),(N''''sgcc_revision_constancia_historica'''',N''''id_constancia''''),(N''''sgcc_revision_constancia_historica'''',N''''fecha_emision''''),
 (N''''validacion_departamento'''',N''''id_inscripcion''''),(N''''validacion_departamento'''',N''''resultado''''),(N''''calificacion'''',N''''id_inscripcion''''),(N''''calificacion'''',N''''calificacion'''')
 ) v(tabla,columna) WHERE COL_LENGTH(N''''dbo.''''+v.tabla,v.columna) IS NULL;
IF @Faltan>0 THROW 52901,N''''Faltan columnas prerrequisito. Ejecuta el diagnóstico de solo lectura; no se aplicaron cambios.'''',1;
-- V20.30.11: confirmar dependencias de las nuevas protecciones antes de DDL.
IF EXISTS(SELECT 1 FROM (VALUES
 (N''''estudiante'''',N''''id_estudiante''''),(N''''estudiante'''',N''''id_usuario''''),(N''''estudiante'''',N''''numero_control''''),(N''''estudiante'''',N''''situacion_registro''''),
 (N''''usuario'''',N''''id_usuario''''),(N''''usuario'''',N''''usuario_login''''),(N''''usuario'''',N''''id_rol''''),(N''''usuario'''',N''''usuario_activo''''),
 (N''''rol'''',N''''id_rol''''),(N''''rol'''',N''''nombre_rol''''),(N''''rol'''',N''''rol_activo''''),
 (N''''empleado'''',N''''id_empleado''''),(N''''empleado'''',N''''id_usuario''''),(N''''empleado'''',N''''EstadoEmpleado''''),
 (N''''grupo'''',N''''id_grupo''''),(N''''grupo'''',N''''id_empleado''''),(N''''grupo'''',N''''tipo_grupo''''),(N''''grupo'''',N''''cupo_maximo'''')) v(tabla,columna)
 WHERE COL_LENGTH(N''''dbo.''''+v.tabla,v.columna) IS NULL)
 THROW 52919,N''''Faltan columnas requeridas para proteger la identidad de estudiantes y docentes. Ejecuta el diagnóstico; no se aplicaron cambios.'''',1;

 IF OBJECT_ID(N''''dbo.sgcc_padron_aspirante'''',N''''U'''') IS NULL OR OBJECT_ID(N''''dbo.sgcc_autoregistro_codigo'''',N''''U'''') IS NULL
   OR OBJECT_ID(N''''dbo.sgcc_autoregistro_limite_ip'''',N''''U'''') IS NULL
   THROW 52901,N''''Falta migración 07 de padrón y códigos. No se aplicaron cambios.'''',1;
 -- V20.29.2: validar dependencias reales del portal antes de crear objetos.
 IF OBJECT_ID(N''''dbo.sgcc_revision_constancia_historica'''',N''''U'''') IS NULL
 OR OBJECT_ID(N''''dbo.sgcc_ventana_activacion'''',N''''U'''') IS NULL
 OR OBJECT_ID(N''''dbo.sgcc_codigo_activacion'''',N''''U'''') IS NULL
 OR OBJECT_ID(N''''dbo.sgcc_usuario_recuperacion'''',N''''U'''') IS NULL
 OR OBJECT_ID(N''''dbo.asistencia'''',N''''U'''') IS NULL
 OR OBJECT_ID(N''''dbo.calificacion_tarea'''',N''''U'''') IS NULL
 OR OBJECT_ID(N''''dbo.evaluacion_departamento'''',N''''U'''') IS NULL
 OR COL_LENGTH(N''''dbo.estudiante'''',N''''semestre_actual'''') IS NULL
 OR COL_LENGTH(N''''dbo.estudiante'''',N''''situacion_registro'''') IS NULL
 OR COL_LENGTH(N''''dbo.sgcc_revision_constancia_historica'''',N''''fecha_emision'''') IS NULL
   THROW 52901,N''''Faltan dependencias previas (padrón, activación, NoControl o revisión histórica). Ejecuta el diagnóstico; no se aplicaron cambios.'''',1;
 IF EXISTS(SELECT 1 FROM dbo.inscripcion i LEFT JOIN dbo.grupo g ON g.id_grupo=i.id_grupo WHERE g.id_grupo IS NULL OR i.id_periodo IS NULL OR g.id_periodo IS NULL OR i.id_periodo<>g.id_periodo OR i.estado_inscripcion IS NULL)
   THROW 52903,N''''Hay inscripciones con periodo incompatible, grupo faltante o estado nulo. Revisar sin borrar expedientes.'''',1;

 IF EXISTS(SELECT 1 FROM dbo.inscripcion WHERE estado_inscripcion<>N''''Cancelada'''' AND estado_inscripcion<>N''''Rechazada'''' GROUP BY id_estudiante,id_periodo HAVING COUNT(*)>1)
   THROW 52902,N''''Hay inscripciones históricas duplicadas por alumno y periodo. Revisar antes de crear el índice; no borrar registros.'''',1;
 -- Última barrera incluso con solicitudes simultáneas o rutas administrativas antiguas.
 IF NOT EXISTS(SELECT 1 FROM sys.indexes WHERE object_id=OBJECT_ID(N''''dbo.inscripcion'''') AND name=N''''UX_sgcc_inscripcion_periodo_v29'''')
   CREATE UNIQUE INDEX UX_sgcc_inscripcion_periodo_v29 ON dbo.inscripcion(id_estudiante,id_periodo)
      WHERE estado_inscripcion<>N''''Cancelada'''' AND estado_inscripcion<>N''''Rechazada'''';
 -- V20.29.2: un nombre de índice existente no demuestra que protege el padrón.
 IF NOT EXISTS(SELECT 1 FROM sys.indexes ix WHERE ix.object_id=OBJECT_ID(N''''dbo.inscripcion'''')
      AND ix.name=N''''UX_sgcc_inscripcion_periodo_v29'''' AND ix.is_unique=1 AND ix.is_disabled=0 AND ix.has_filter=1
      AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal>0)=2
      AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
        WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=1 AND c.name=N''''id_estudiante'''')
      AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
        WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=2 AND c.name=N''''id_periodo'''')
      AND UPPER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(ix.filter_definition,N''''['''',N''''''''),N'''']'''',N''''''''),N''''('''',N''''''''),N'''')'''',N''''''''),N'''' '''',N''''''''))
        IN (N''''ESTADO_INSCRIPCION<>N''''''''CANCELADA''''''''ANDESTADO_INSCRIPCION<>N''''''''RECHAZADA'''''''''''',N''''ESTADO_INSCRIPCION<>N''''''''RECHAZADA''''''''ANDESTADO_INSCRIPCION<>N''''''''CANCELADA''''''''''''))
   THROW 52904,N''''El índice de inscripciones existente no cumple la protección esperada. Revisar su definición; no se borró ni reemplazó.'''',1;
'';
 SET @fase=N''Crear cinco tablas faltantes'';
 IF OBJECT_ID(N''dbo.sgcc_regla_credito'',N''U'') IS NULL
 BEGIN
  EXEC sys.sp_executesql N''CREATE TABLE dbo.sgcc_regla_credito(id tinyint PRIMARY KEY CHECK(id=1), misma_disciplina bit NOT NULL, fecha_cambio datetime2 NOT NULL DEFAULT SYSUTCDATETIME(), modificado_por int NULL REFERENCES dbo.usuario(id_usuario));'';
  EXEC sys.sp_executesql N''INSERT dbo.sgcc_regla_credito(id,misma_disciplina) VALUES(1,1);'';
 END;
 IF OBJECT_ID(N''dbo.sgcc_credito_extraescolar'',N''U'') IS NULL
 BEGIN
  EXEC sys.sp_executesql N''CREATE TABLE dbo.sgcc_credito_extraescolar(
     id_credito int IDENTITY(1,1) PRIMARY KEY,
     id_estudiante int NOT NULL REFERENCES dbo.estudiante(id_estudiante),
     numero tinyint NOT NULL CHECK(numero IN (1,2)),
     folio nvarchar(100) NOT NULL UNIQUE,
     misma_disciplina bit NOT NULL,
     fecha_validacion datetime2 NOT NULL DEFAULT SYSUTCDATETIME(),
     validado_por int NOT NULL REFERENCES dbo.usuario(id_usuario),
     id_constancia_historica int NULL REFERENCES dbo.constancia(id_constancia),
     CONSTRAINT UQ_sgcc_credito_numero UNIQUE(id_estudiante,numero),
     CONSTRAINT UQ_sgcc_credito_estudiante UNIQUE(id_credito,id_estudiante)
   );'';
 END;
 IF OBJECT_ID(N''dbo.sgcc_credito_evidencia'',N''U'') IS NULL
 BEGIN
  EXEC sys.sp_executesql N''CREATE TABLE dbo.sgcc_credito_evidencia(
     id_credito int NOT NULL, id_estudiante int NOT NULL, posicion tinyint NOT NULL CHECK(posicion IN(1,2)),
     id_inscripcion int NOT NULL UNIQUE REFERENCES dbo.inscripcion(id_inscripcion),
     id_periodo int NOT NULL REFERENCES dbo.periodo(id_periodo),
     id_actividad int NOT NULL REFERENCES dbo.actividad(id_actividad),
     actividad nvarchar(250) NOT NULL, periodo nvarchar(100) NOT NULL, calificacion decimal(5,2) NOT NULL CHECK(calificacion BETWEEN 70 AND 100),
     CONSTRAINT PK_sgcc_credito_evidencia PRIMARY KEY(id_credito,posicion),
     CONSTRAINT FK_sgcc_credito_evidencia_estudiante FOREIGN KEY(id_credito,id_estudiante) REFERENCES dbo.sgcc_credito_extraescolar(id_credito,id_estudiante),
     CONSTRAINT UQ_sgcc_credito_evidencia_periodo UNIQUE(id_estudiante,id_periodo)
   );'';
 END;
 IF OBJECT_ID(N''dbo.sgcc_login_limite'',N''U'') IS NULL
 BEGIN
  EXEC sys.sp_executesql N''CREATE TABLE dbo.sgcc_login_limite(id_usuario int NOT NULL PRIMARY KEY REFERENCES dbo.usuario(id_usuario) ON DELETE CASCADE,fallidos int NOT NULL CHECK(fallidos>=0),bloqueado_hasta datetime2 NULL,caduca datetime2 NOT NULL);'';
 END;
 IF OBJECT_ID(N''dbo.sgcc_telefono_cuota'',N''U'') IS NULL
 BEGIN
  EXEC sys.sp_executesql N''CREATE TABLE dbo.sgcc_telefono_cuota(id_usuario int NOT NULL PRIMARY KEY REFERENCES dbo.usuario(id_usuario) ON DELETE CASCADE,dia date NOT NULL,envios int NOT NULL CHECK(envios BETWEEN 1 AND 5),ultimo datetime2 NOT NULL);'';
 END;
 IF NOT EXISTS(SELECT 1 FROM sys.indexes WHERE object_id=OBJECT_ID(N''dbo.sgcc_credito_extraescolar'') AND name=N''UX_sgcc_credito_constancia_historica'')
  EXEC sys.sp_executesql N''CREATE UNIQUE INDEX UX_sgcc_credito_constancia_historica ON dbo.sgcc_credito_extraescolar(id_constancia_historica) WHERE id_constancia_historica IS NOT NULL;'';
 SET @fase=N''Agregar nueve columnas sin alterar filas historicas'';
 IF COL_LENGTH(N''dbo.inscripcion'',N''motivo_baja'') IS NULL
  EXEC sys.sp_executesql N''ALTER TABLE dbo.inscripcion ADD motivo_baja nvarchar(300) NULL;'';
 IF COL_LENGTH(N''dbo.inscripcion'',N''fecha_acreditacion'') IS NULL
  EXEC sys.sp_executesql N''ALTER TABLE dbo.inscripcion ADD fecha_acreditacion datetime2 NULL;'';
 IF COL_LENGTH(N''dbo.inscripcion'',N''id_usuario_acreditacion'') IS NULL
  EXEC sys.sp_executesql N''ALTER TABLE dbo.inscripcion ADD id_usuario_acreditacion int NULL;'';
 IF COL_LENGTH(N''dbo.auditoria'',N''actor_login'') IS NULL
  EXEC sys.sp_executesql N''ALTER TABLE dbo.auditoria ADD actor_login nvarchar(256) NULL;'';
 IF COL_LENGTH(N''dbo.auditoria'',N''actor_rol'') IS NULL
  EXEC sys.sp_executesql N''ALTER TABLE dbo.auditoria ADD actor_rol nvarchar(100) NULL;'';
 IF COL_LENGTH(N''dbo.sgcc_asignacion_no_control'',N''reintentar_desde'') IS NULL
  EXEC sys.sp_executesql N''ALTER TABLE dbo.sgcc_asignacion_no_control ADD reintentar_desde datetime2 NULL;'';
 IF COL_LENGTH(N''dbo.sgcc_asignacion_no_control_libre'',N''reintentar_desde'') IS NULL
  EXEC sys.sp_executesql N''ALTER TABLE dbo.sgcc_asignacion_no_control_libre ADD reintentar_desde datetime2 NULL;'';
 IF COL_LENGTH(N''dbo.sgcc_telefono_pendiente'',N''estado_envio'') IS NULL
  EXEC sys.sp_executesql N''ALTER TABLE dbo.sgcc_telefono_pendiente ADD estado_envio nvarchar(12) NULL;'';
 IF COL_LENGTH(N''dbo.sgcc_telefono_pendiente'',N''proveedor_sid'') IS NULL
  EXEC sys.sp_executesql N''ALTER TABLE dbo.sgcc_telefono_pendiente ADD proveedor_sid varchar(34) NULL;'';
 SET @fase=N''Instalar protecciones e indices V20.30.11'';
EXEC sys.sp_executesql N'' IF (SELECT COUNT_BIG(*) FROM dbo.sgcc_regla_credito)<>1 OR NOT EXISTS(SELECT 1 FROM dbo.sgcc_regla_credito WHERE id=1 AND misma_disciplina IS NOT NULL)
   THROW 52904,N''''Falta la regla institucional de créditos. Recupera la configuración autorizada antes de continuar.'''',1;
 -- Protege evidencia ya validada, sin modificar ni deshabilitar los triggers anteriores.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_inscripcion ON dbo.inscripcion AFTER UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=d.id_inscripcion
     LEFT JOIN inserted i ON i.id_inscripcion=d.id_inscripcion
     WHERE i.id_inscripcion IS NULL OR i.id_estudiante<>d.id_estudiante OR i.id_grupo<>d.id_grupo
       OR i.id_periodo<>d.id_periodo OR ISNULL(i.estado_inscripcion,CHAR(0))<>ISNULL(d.estado_inscripcion,CHAR(0)))
     THROW 52910,N''''''''La inscripción es evidencia de un crédito validado.'''''''',1;
 END;'''');
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_calificacion ON dbo.calificacion AFTER INSERT, UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=d.id_inscripcion)
       OR EXISTS(SELECT 1 FROM inserted i JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=i.id_inscripcion)
     THROW 52911,N''''''''La calificación es evidencia de un crédito validado.'''''''',1;
 END;'''');
 -- Comprueba coincidencia de evidencias en la BD al insertarlas; conserva bloqueos hasta COMMIT.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_comprobar_evidencia ON dbo.sgcc_credito_evidencia AFTER INSERT AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted ev JOIN dbo.sgcc_credito_extraescolar k ON k.id_credito=ev.id_credito
     WHERE NOT EXISTS(SELECT 1 FROM dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK)
       JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.calificacion c WITH(UPDLOCK,HOLDLOCK) ON c.id_inscripcion=i.id_inscripcion
       WHERE i.id_inscripcion=ev.id_inscripcion AND i.id_estudiante=ev.id_estudiante
       AND i.id_periodo=ev.id_periodo AND g.id_actividad=ev.id_actividad
       AND i.estado_inscripcion=N''''''''Acreditado'''''''' AND c.calificacion=ev.calificacion AND c.calificacion BETWEEN 70 AND 100
       AND (SELECT COUNT(*) FROM dbo.calificacion c2 WITH(HOLDLOCK) WHERE c2.id_inscripcion=i.id_inscripcion)=1))
     THROW 52912,N''''''''La evidencia no corresponde a una inscripción aprobada.'''''''',1;
   IF EXISTS(SELECT 1 FROM inserted ev JOIN dbo.sgcc_credito_extraescolar k ON k.id_credito=ev.id_credito
     JOIN dbo.sgcc_credito_evidencia otra ON otra.id_credito=ev.id_credito AND otra.posicion<>ev.posicion
     WHERE k.misma_disciplina=1 AND otra.id_actividad<>ev.id_actividad)
     THROW 52912,N''''''''La evidencia incumple la regla de disciplina.'''''''',1;
 END;'''');
 -- V20.29.2: una evidencia confirmada no se edita ni se reutiliza.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_evidencia_inmutable ON dbo.sgcc_credito_evidencia AFTER UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM deleted) THROW 52913,N''''''''La evidencia validada no se modifica ni se elimina.'''''''',1;
 END;'''');
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_libro_inmutable ON dbo.sgcc_credito_extraescolar AFTER UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM deleted) THROW 52913,N''''''''El crédito validado requiere un procedimiento institucional de rectificación.'''''''',1;
 END;'''');
 -- No cambiar la identidad académica de un grupo que ya tiene historial.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_grupo_identidad_v29 ON dbo.grupo AFTER UPDATE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted i JOIN deleted d ON i.id_grupo=d.id_grupo
      WHERE (ISNULL(i.id_periodo,-1)<>ISNULL(d.id_periodo,-1) OR ISNULL(i.id_actividad,-1)<>ISNULL(d.id_actividad,-1) OR ISNULL(i.tipo_grupo,N'''''''''''''''')<>ISNULL(d.tipo_grupo,N''''''''''''''''))
       AND EXISTS(SELECT 1 FROM dbo.inscripcion x WITH(HOLDLOCK) WHERE x.id_grupo=d.id_grupo))
      THROW 52914,N''''''''El grupo tiene historial; no se cambia su periodo, actividad o tipo.'''''''',1;
 END;'''');
 -- Cubre rutas antiguas y operaciones directas: no trasladar notas a otra identidad.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_inscripcion_integridad_v29 ON dbo.inscripcion AFTER INSERT, UPDATE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN dbo.grupo g WITH(HOLDLOCK) ON g.id_grupo=i.id_grupo
       WHERE g.id_grupo IS NULL OR g.id_periodo IS NULL OR i.id_periodo IS NULL OR i.id_periodo<>g.id_periodo OR i.estado_inscripcion IS NULL)
     THROW 52914,N''''''''El periodo de la inscripción no corresponde a su grupo.'''''''',1;
   IF EXISTS(SELECT 1 FROM inserted i JOIN deleted d ON i.id_inscripcion=d.id_inscripcion WHERE i.id_estudiante<>d.id_estudiante OR i.id_periodo<>d.id_periodo)
     THROW 52914,N''''''''No se puede reasignar la identidad académica de una inscripción.'''''''',1;
   IF EXISTS(SELECT 1 FROM inserted i JOIN deleted d ON i.id_inscripcion=d.id_inscripcion
      JOIN dbo.grupo ga ON ga.id_grupo=d.id_grupo JOIN dbo.grupo gn ON gn.id_grupo=i.id_grupo
      WHERE i.id_grupo<>d.id_grupo AND (ga.id_actividad<>gn.id_actividad OR ISNULL(ga.tipo_grupo,N'''''''''''''''')<>ISNULL(gn.tipo_grupo,N'''''''''''''''')
       OR EXISTS(SELECT 1 FROM dbo.asistencia a WHERE a.id_inscripcion=d.id_inscripcion)
       OR EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=d.id_inscripcion)
       OR EXISTS(SELECT 1 FROM dbo.evaluacion_departamento ev WHERE ev.id_inscripcion=d.id_inscripcion)
       OR EXISTS(SELECT 1 FROM dbo.calificacion_tarea ct WHERE ct.id_inscripcion=d.id_inscripcion)))
     THROW 52914,N''''''''El cambio de grupo requiere misma actividad y ningún resultado registrado; revisar con Jefatura.'''''''',1;
 END;'''');
 -- Proteger asistencia y evaluación después de acreditación del crédito.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_asistencia ON dbo.asistencia AFTER INSERT, UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted i JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=i.id_inscripcion)
    OR EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=d.id_inscripcion)
     THROW 52915,N''''''''La asistencia pertenece a una evidencia de crédito validado.'''''''',1;
 END;'''');
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_tarea ON dbo.calificacion_tarea AFTER INSERT, UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted i JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=i.id_inscripcion)
    OR EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=d.id_inscripcion)
     THROW 52915,N''''''''La evaluación pertenece a una evidencia de crédito validado.'''''''',1;
 END;'''');
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_evaluacion ON dbo.evaluacion_departamento AFTER INSERT, UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM inserted i JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=i.id_inscripcion)
    OR EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=d.id_inscripcion)
     THROW 52915,N''''''''La evaluación pertenece a una evidencia de crédito validado.'''''''',1;
 END;'''');
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_credito_proteger_constancia ON dbo.constancia AFTER UPDATE, DELETE AS
 BEGIN
   SET NOCOUNT ON;
   IF EXISTS(SELECT 1 FROM deleted d JOIN dbo.sgcc_credito_extraescolar k ON k.id_constancia_historica=d.id_constancia
     LEFT JOIN inserted i ON i.id_constancia=d.id_constancia
     WHERE i.id_constancia IS NULL OR i.id_estudiante<>d.id_estudiante OR i.id_actividad<>d.id_actividad
       OR ISNULL(i.folio,N'''''''''''''''')<>ISNULL(d.folio,N'''''''''''''''') OR ISNULL(i.creditos_otorgados,-1)<>ISNULL(d.creditos_otorgados,-1)
       OR i.estado_constancia=N''''''''Cancelada'''''''')
     THROW 52916,N''''''''La constancia histórica vinculada no se cancela ni se cambia de identidad.'''''''',1;
 END;'''');
 -- Comprobar libro existente (la actualización no inventa ni elimina evidencias).
 IF EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k LEFT JOIN dbo.sgcc_credito_evidencia e ON e.id_credito=k.id_credito GROUP BY k.id_credito HAVING COUNT(e.id_inscripcion)<>2)
    OR EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.numero=2 AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar p WHERE p.id_estudiante=k.id_estudiante AND p.numero=1))
   THROW 52903,N''''El libro de créditos existente está incompleto. Se requiere revisión institucional.'''',1;
 IF EXISTS(SELECT 1 FROM dbo.sgcc_credito_evidencia ev JOIN dbo.sgcc_credito_extraescolar k ON k.id_credito=ev.id_credito
     LEFT JOIN dbo.inscripcion i ON i.id_inscripcion=ev.id_inscripcion
     LEFT JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
     WHERE i.id_inscripcion IS NULL OR i.id_estudiante<>ev.id_estudiante OR i.id_periodo<>ev.id_periodo OR g.id_actividad<>ev.id_actividad
       OR i.estado_inscripcion<>N''''Acreditado'''' OR (SELECT COUNT(*) FROM dbo.calificacion c WHERE c.id_inscripcion=i.id_inscripcion)<>1
       OR NOT EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=i.id_inscripcion AND c.calificacion=ev.calificacion))
   THROW 52903,N''''Hay evidencias históricas que no coinciden con su inscripción o calificación. Requieren revisión; no se modificaron.'''',1;
 IF EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k JOIN dbo.sgcc_credito_evidencia a ON a.id_credito=k.id_credito AND a.posicion=1
     JOIN dbo.sgcc_credito_evidencia b ON b.id_credito=k.id_credito AND b.posicion=2
     WHERE k.misma_disciplina=1 AND a.id_actividad<>b.id_actividad)
   THROW 52903,N''''Hay créditos validados incompatibles con su regla histórica de disciplina. No se modificaron.'''',1;
 -- CREATE OR ALTER conserva el objeto; comprobar que los triggers protectores quedaron activos.
 IF EXISTS(SELECT 1 FROM sys.triggers WHERE name IN (N''''TR_sgcc_credito_proteger_inscripcion'''',N''''TR_sgcc_credito_proteger_calificacion'''',N''''TR_sgcc_credito_comprobar_evidencia'''',N''''TR_sgcc_credito_evidencia_inmutable'''',N''''TR_sgcc_credito_libro_inmutable'''',N''''TR_sgcc_grupo_identidad_v29'''',N''''TR_sgcc_inscripcion_integridad_v29'''',N''''TR_sgcc_credito_proteger_asistencia'''',N''''TR_sgcc_credito_proteger_tarea'''',N''''TR_sgcc_credito_proteger_evaluacion'''',N''''TR_sgcc_credito_proteger_constancia'''') AND is_disabled=1)
   THROW 52904,N''''Hay triggers protectores deshabilitados. Revisión DBA requerida.'''',1;

 -- V20.30.6: ambas etapas permanecen en la misma transacción.
 IF OBJECT_ID(N''''dbo.sgcc_credito_evidencia'''',N''''U'''') IS NULL OR OBJECT_ID(N''''dbo.validacion_departamento'''',N''''U'''') IS NULL
    OR OBJECT_ID(N''''dbo.sgcc_invitacion_excepcional'''',N''''U'''') IS NULL OR OBJECT_ID(N''''dbo.evaluacion_departamento'''',N''''U'''') IS NULL
    OR OBJECT_ID(N''''dbo.calificacion_tarea'''',N''''U'''') IS NULL OR OBJECT_ID(N''''dbo.asistencia'''',N''''U'''') IS NULL
    THROW 52901,N''''Aplica primero las migraciones previas y SQL 19.'''',1;
 -- Una validación de admisión NO es acreditación académica. La barrera usa estado Acreditado.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_calificacion_v30 ON dbo.calificacion AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''''''''Acreditado'''''''')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''''''''Acreditado'''''''')
    THROW 52917,N''''''''Actividad acreditada: no modificar resultados sin rectificación institucional.'''''''',1;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.calificacion c WITH(UPDLOCK,HOLDLOCK) ON c.id_inscripcion=x.id_inscripcion GROUP BY x.id_inscripcion HAVING COUNT(DISTINCT c.id_calificacion)>1)
    THROW 52917,N''''''''Calificación final duplicada; requiere revisión.'''''''',1;
 END;'''');
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_tarea_v30 ON dbo.calificacion_tarea AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''''''''Acreditado'''''''')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''''''''Acreditado'''''''')
    THROW 52917,N''''''''Actividad acreditada: no modificar resultados sin rectificación institucional.'''''''',1;
 END;'''');
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_asistencia_v30 ON dbo.asistencia AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''''''''Acreditado'''''''')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''''''''Acreditado'''''''')
    THROW 52917,N''''''''Actividad acreditada: no modificar resultados sin rectificación institucional.'''''''',1;
 END;'''');
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_evaluacion_v30 ON dbo.evaluacion_departamento AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''''''''Acreditado'''''''')
    OR EXISTS(SELECT 1 FROM deleted x JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=x.id_inscripcion WHERE i.estado_inscripcion=N''''''''Acreditado'''''''')
    THROW 52917,N''''''''Actividad acreditada: no modificar resultados sin rectificación institucional.'''''''',1;
 END;'''');
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_validado_inscripcion_v30 ON dbo.inscripcion AFTER INSERT, UPDATE, DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM deleted d LEFT JOIN inserted i ON i.id_inscripcion=d.id_inscripcion WHERE d.estado_inscripcion=N''''''''Acreditado''''''''
     AND (i.id_inscripcion IS NULL OR ISNULL(i.estado_inscripcion,N'''''''''''''''')<>N''''''''Acreditado'''''''' OR i.id_grupo<>d.id_grupo OR i.id_periodo<>d.id_periodo OR i.id_estudiante<>d.id_estudiante))
    THROW 52917,N''''''''No se puede revertir una acreditación por el CRUD ordinario.'''''''',1;
  -- Reinscribir después de cancelación sin participación es admisible; con resultados requiere revisión.
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion
     JOIN dbo.inscripcion previa WITH(UPDLOCK,HOLDLOCK) ON previa.id_estudiante=i.id_estudiante AND previa.id_periodo=i.id_periodo AND previa.id_inscripcion<>i.id_inscripcion
     WHERE i.estado_inscripcion NOT IN(N''''''''Cancelada'''''''',N''''''''Rechazada'''''''') AND (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''''''''Cancelada'''''''',N''''''''Rechazada''''''''))
       AND previa.estado_inscripcion IN(N''''''''Cancelada'''''''',N''''''''Rechazada'''''''')
       AND (EXISTS(SELECT 1 FROM dbo.asistencia a WHERE a.id_inscripcion=previa.id_inscripcion)
         OR EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=previa.id_inscripcion)
         OR EXISTS(SELECT 1 FROM dbo.calificacion_tarea t WHERE t.id_inscripcion=previa.id_inscripcion)
         OR EXISTS(SELECT 1 FROM dbo.evaluacion_departamento e WHERE e.id_inscripcion=previa.id_inscripcion)))
    THROW 52917,N''''''''El estudiante ya participó en otra actividad de este semestre; requiere revisión.'''''''',1;
 END;'''');
 -- V20.30.6: invalidación de desafíos anteriores en todas las rutas de contraseña.
 IF OBJECT_ID(N''''dbo.sgcc_token_recuperacion'''',N''''U'''') IS NULL OR OBJECT_ID(N''''dbo.sgcc_telefono_pendiente'''',N''''U'''') IS NULL THROW 52901,N''''Faltan tablas de recuperación y teléfono.'''',1;
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_revocar_desafios_v20306 ON dbo.usuario AFTER UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF NOT UPDATE(contrasena_hash) RETURN;
  UPDATE t SET usado=1 FROM dbo.sgcc_token_recuperacion t JOIN inserted i ON i.id_usuario=t.id_usuario JOIN deleted d ON d.id_usuario=i.id_usuario WHERE i.contrasena_hash<>d.contrasena_hash AND t.tipo=N''''''''RECUPERACION'''''''' AND t.usado=0;
  DELETE t FROM dbo.sgcc_telefono_pendiente t JOIN inserted i ON i.id_usuario=t.id_usuario JOIN deleted d ON d.id_usuario=i.id_usuario WHERE i.contrasena_hash<>d.contrasena_hash;
 END;'''');
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_auditoria_actor_v20306 ON dbo.auditoria AFTER INSERT AS
 BEGIN
  SET NOCOUNT ON;
  UPDATE a SET actor_login=u.usuario_login,actor_rol=r.nombre_rol FROM dbo.auditoria a JOIN inserted i ON i.id_auditoria=a.id_auditoria LEFT JOIN dbo.usuario u ON u.id_usuario=i.id_usuario LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol;
 END;'''');
 -- No reconstruir el actor histórico por aproximación. Los registros anteriores permanecen NULL.
 -- F02: máximo una fila por cuenta; no persiste nombres arbitrarios de intentos anónimos.
 -- G06: proteger también en BD; si hay duplicados históricos, abortar sin elegir ni eliminar ninguno.
 IF OBJECT_ID(N''''dbo.inventario_solicitud_prestamo'''',N''''U'''') IS NULL THROW 52901,N''''Falta la tabla de solicitudes de préstamo.'''',1;
 IF EXISTS(SELECT 1 FROM dbo.inventario_solicitud_prestamo WHERE estado_solicitud=N''''Pendiente'''' GROUP BY id_empleado,id_articulo HAVING COUNT(*)>1)
  THROW 52906,N''''Hay solicitudes de préstamo pendientes duplicadas. Conciliar antes de migrar; no se modificaron.'''',1;
 IF NOT EXISTS(SELECT 1 FROM sys.indexes WHERE object_id=OBJECT_ID(N''''dbo.inventario_solicitud_prestamo'''') AND name=N''''UX_sgcc_solicitud_pendiente_v20306'''')
  CREATE UNIQUE INDEX UX_sgcc_solicitud_pendiente_v20306 ON dbo.inventario_solicitud_prestamo(id_empleado,id_articulo) WHERE estado_solicitud=N''''Pendiente'''';
 -- J03: no aceptar objetos homónimos incompatibles.
 IF NOT (NOT EXISTS(SELECT 1 FROM (VALUES (N''''id_usuario'''',N''''int'''',0),(N''''fallidos'''',N''''int'''',0),(N''''bloqueado_hasta'''',N''''datetime2'''',1),(N''''caduca'''',N''''datetime2'''',0)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''''dbo.sgcc_login_limite'''') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo)) AND EXISTS(SELECT 1 FROM sys.indexes ix JOIN sys.index_columns ic ON ic.object_id=ix.object_id AND ic.index_id=ix.index_id JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ix.object_id=OBJECT_ID(N''''dbo.sgcc_login_limite'''') AND ix.is_primary_key=1 AND ix.is_disabled=0 AND ic.key_ordinal=1 AND c.name=N''''id_usuario'''' AND (SELECT COUNT(*) FROM sys.index_columns k WHERE k.object_id=ix.object_id AND k.index_id=ix.index_id AND k.key_ordinal>0)=1)) THROW 52904,N''''La estructura de sgcc_login_limite no corresponde a SGCC.'''',1;
 IF NOT EXISTS(SELECT 1 FROM sys.indexes ix WHERE ix.object_id=OBJECT_ID(N''''dbo.inventario_solicitud_prestamo'''')
 AND ix.name=N''''UX_sgcc_solicitud_pendiente_v20306'''' AND ix.is_unique=1 AND ix.is_disabled=0 AND ix.is_hypothetical=0 AND ix.has_filter=1
 AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal>0)=2
 AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=1 AND c.name=N''''id_empleado'''')
 AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=2 AND c.name=N''''id_articulo'''')
 AND UPPER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(ix.filter_definition,N''''['''',N''''''''),N'''']'''',N''''''''),N''''('''',N''''''''),N'''')'''',N''''''''),N'''' '''',N''''''''))=N''''ESTADO_SOLICITUD=N''''''''PENDIENTE'''''''''''') THROW 52904,N''''El índice de solicitudes no cumple las condiciones de unicidad y filtro.'''',1;
 -- J08/E06: fechas y responsables de acreditación independientes; no reconstruir datos anteriores.
 IF NOT (NOT EXISTS(SELECT 1 FROM (VALUES (N''''fecha_acreditacion'''',N''''datetime2'''',1),(N''''id_usuario_acreditacion'''',N''''int'''',1)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''''dbo.inscripcion'''') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo))) THROW 52904,N''''Columnas de acreditación incompatibles.'''',1;
 -- J13: contador independiente del desafío; sin afectar teléfonos verificados.
 IF NOT (NOT EXISTS(SELECT 1 FROM (VALUES (N''''id_usuario'''',N''''int'''',0),(N''''dia'''',N''''date'''',0),(N''''envios'''',N''''int'''',0),(N''''ultimo'''',N''''datetime2'''',0)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''''dbo.sgcc_telefono_cuota'''') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo)) AND EXISTS(SELECT 1 FROM sys.indexes ix JOIN sys.index_columns ic ON ic.object_id=ix.object_id AND ic.index_id=ix.index_id JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ix.object_id=OBJECT_ID(N''''dbo.sgcc_telefono_cuota'''') AND ix.is_primary_key=1 AND ix.is_disabled=0 AND ic.key_ordinal=1 AND c.name=N''''id_usuario'''' AND (SELECT COUNT(*) FROM sys.index_columns k WHERE k.object_id=ix.object_id AND k.index_id=ix.index_id AND k.key_ordinal>0)=1)) THROW 52904,N''''La estructura de sgcc_telefono_cuota no corresponde a SGCC.'''',1;
 -- H10: no modificar estados ni fechas anteriores; sólo agregar el calendario de próximos intentos.
 IF OBJECT_ID(N''''dbo.sgcc_asignacion_no_control'''',N''''U'''') IS NULL THROW 52901,N''''Falta asignación NoControl.'''',1;
 -- K15: validar las columnas de reintento preexistentes, no convertir datos silenciosamente.
 IF EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id IN(OBJECT_ID(N''''dbo.sgcc_asignacion_no_control''''),OBJECT_ID(N''''dbo.sgcc_asignacion_no_control_libre'''')) AND c.name=N''''reintentar_desde'''' AND (t.name<>N''''datetime2'''' OR c.is_nullable<>1)) THROW 52904,N''''Columna reintentar_desde incompatible.'''',1;
 -- K16: proteger metadatos confirmados; no rellenar los NULL históricos por aproximación.
 -- L07: estado de entrega durable, sin almacenar códigos SMS en claro ni modificar solicitudes anteriores.
 IF NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''''dbo.sgcc_telefono_pendiente'''') AND c.name=N''''estado_envio'''' AND t.name=N''''nvarchar'''' AND c.max_length=24 AND c.is_nullable=1) THROW 52904,N''''Estado de entrega SMS incompatible.'''',1;
 -- M10: reinstalar solamente la restricción propia con definición canónica; WITH CHECK verifica todas las filas.
 IF EXISTS(SELECT 1 FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N''''dbo.sgcc_telefono_pendiente'''') AND name=N''''CK_sgcc_sms_estado_v20309'''')
  ALTER TABLE dbo.sgcc_telefono_pendiente DROP CONSTRAINT CK_sgcc_sms_estado_v20309;
 EXEC(N''''ALTER TABLE dbo.sgcc_telefono_pendiente WITH CHECK ADD CONSTRAINT CK_sgcc_sms_estado_v20309 CHECK(estado_envio IS NULL OR estado_envio IN(N''''''''Reservado'''''''',N''''''''Aceptado'''''''',N''''''''Incierto'''''''',N''''''''Rechazado''''''''))'''');
 -- M08: conservar el responsable existente. No inventar ni reasignar los huérfanos previos.
 EXEC(N''''IF EXISTS(SELECT 1 FROM dbo.inscripcion i LEFT JOIN dbo.usuario u ON u.id_usuario=i.id_usuario_acreditacion WHERE i.id_usuario_acreditacion IS NOT NULL AND u.id_usuario IS NULL) THROW 52918,N''''''''Existen responsables de acreditación huérfanos; conciliar antes de instalar.'''''''',1;'''');
 IF EXISTS(SELECT 1 FROM sys.foreign_keys WHERE parent_object_id=OBJECT_ID(N''''dbo.inscripcion'''') AND name=N''''FK_sgcc_acreditacion_actor_v20310'''')
  ALTER TABLE dbo.inscripcion DROP CONSTRAINT FK_sgcc_acreditacion_actor_v20310;
 EXEC(N''''ALTER TABLE dbo.inscripcion WITH CHECK ADD CONSTRAINT FK_sgcc_acreditacion_actor_v20310 FOREIGN KEY(id_usuario_acreditacion) REFERENCES dbo.usuario(id_usuario) ON DELETE NO ACTION ON UPDATE NO ACTION'''');
 -- L08: ningún relleno de metadatos históricos sin rectificación formal. Nuevas acreditaciones requieren actor real.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_metadatos_acreditacion_v20308 ON dbo.inscripcion AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM deleted d JOIN inserted i ON i.id_inscripcion=d.id_inscripcion WHERE d.estado_inscripcion=N''''''''Acreditado'''''''' AND (
   (d.fecha_acreditacion IS NOT NULL AND (i.fecha_acreditacion IS NULL OR i.fecha_acreditacion<>d.fecha_acreditacion)) OR
   (d.fecha_acreditacion IS NULL AND i.fecha_acreditacion IS NOT NULL) OR
   (d.id_usuario_acreditacion IS NOT NULL AND (i.id_usuario_acreditacion IS NULL OR i.id_usuario_acreditacion<>d.id_usuario_acreditacion)) OR
   (d.id_usuario_acreditacion IS NULL AND i.id_usuario_acreditacion IS NOT NULL)))
   THROW 52917,N''''''''No modificar metadatos de acreditación históricos sin rectificación institucional.'''''''',1;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion WHERE i.estado_inscripcion=N''''''''Acreditado'''''''' AND (d.id_inscripcion IS NULL OR d.estado_inscripcion<>N''''''''Acreditado'''''''') AND
   (i.fecha_acreditacion IS NULL OR i.id_usuario_acreditacion IS NULL OR NOT EXISTS(SELECT 1 FROM dbo.usuario u WHERE u.id_usuario=i.id_usuario_acreditacion)))
   THROW 52917,N''''''''Una nueva acreditación requiere fecha y responsable existente.'''''''',1;
 END;'''');
 -- L09: no permitir eliminar la única configuración institucional ni reemplazarla por otra clave.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_regla_credito_singleton_v20309 ON dbo.sgcc_regla_credito AFTER INSERT,UPDATE,DELETE AS
 BEGIN
  SET NOCOUNT ON;
  IF (SELECT COUNT_BIG(*) FROM dbo.sgcc_regla_credito WITH(UPDLOCK,HOLDLOCK))<>1 OR NOT EXISTS(SELECT 1 FROM dbo.sgcc_regla_credito WHERE id=1 AND misma_disciplina IS NOT NULL)
   THROW 52917,N''''''''Debe conservarse una única regla institucional de créditos.'''''''',1;
 END;'''');
 -- K04: impedir nuevas duplicidades sin borrar las preexistentes.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_validacion_unica_v20308 ON dbo.validacion_departamento AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM dbo.validacion_departamento v WITH(UPDLOCK,HOLDLOCK) JOIN (SELECT DISTINCT id_inscripcion FROM inserted) i ON i.id_inscripcion=v.id_inscripcion GROUP BY v.id_inscripcion HAVING COUNT_BIG(*)>1)
   THROW 52917,N''''''''Validaciones departamentales duplicadas; requiere conciliación institucional.'''''''',1;
 END;'''');
 -- N11: solo identificador del proveedor, no contenido del mensaje ni OTP en claro.
 IF NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''''dbo.sgcc_telefono_pendiente'''') AND c.name=N''''proveedor_sid'''' AND t.name=N''''varchar'''' AND c.max_length=34 AND c.is_nullable=1) THROW 52904,N''''Identificador de proveedor SMS incompatible.'''',1;
 -- V20.30.11 U01/U02/U03: nuevas inscripciones y reactivaciones deben corresponder a una identidad académica.
 -- Las filas históricas no se reescriben; los conflictos se localizan con el diagnóstico.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_identidad_inscripcion_v20311 ON dbo.inscripcion AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion
      LEFT JOIN dbo.estudiante e WITH(HOLDLOCK) ON e.id_estudiante=i.id_estudiante
      LEFT JOIN dbo.grupo g WITH(HOLDLOCK) ON g.id_grupo=i.id_grupo
      WHERE i.estado_inscripcion NOT IN(N''''''''Cancelada'''''''',N''''''''Rechazada'''''''') AND
       (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''''''''Cancelada'''''''',N''''''''Rechazada'''''''') OR d.id_grupo<>i.id_grupo OR d.id_estudiante<>i.id_estudiante)
       AND (e.id_estudiante IS NULL OR e.situacion_registro IS NULL OR e.situacion_registro<>N''''''''Activo'''''''' OR e.numero_control IS NULL OR LEN(e.numero_control)<>8 OR e.numero_control LIKE N''''''''%[^0-9]%'''''''' OR g.cupo_maximo IS NULL OR g.cupo_maximo<1 OR
         g.tipo_grupo IS NULL OR g.tipo_grupo NOT IN(N''''''''Extraescolar'''''''',N''''''''Selectivo'''''''') OR
         (e.id_usuario IS NOT NULL AND NOT EXISTS(SELECT 1 FROM dbo.usuario u WITH(HOLDLOCK) JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control AND r.nombre_rol=N''''''''Estudiante'''''''' AND r.rol_activo=1 AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WITH(HOLDLOCK) WHERE em.id_usuario=u.id_usuario) AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WITH(HOLDLOCK) WHERE x.id_usuario=u.id_usuario AND x.id_estudiante<>e.id_estudiante))) OR
         EXISTS(SELECT 1 FROM dbo.usuario u WITH(HOLDLOCK) LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=e.numero_control AND (e.id_usuario IS NULL OR u.id_usuario<>e.id_usuario OR r.nombre_rol IS NULL OR r.nombre_rol<>N''''''''Estudiante''''''''))))
    THROW 52919,N''''''''Inscripción bloqueada: identidad académica o tipo de grupo incompatible.'''''''',1;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
     WHERE (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''''''''Cancelada'''''''',N''''''''Rechazada'''''''')) AND i.estado_inscripcion NOT IN(N''''''''Cancelada'''''''',N''''''''Rechazada'''''''')
     AND ((g.tipo_grupo=N''''''''Selectivo'''''''' AND i.estado_inscripcion<>N''''''''Pendiente'''''''') OR (g.tipo_grupo=N''''''''Extraescolar'''''''' AND i.estado_inscripcion<>N''''''''Inscrito'''''''')))
    THROW 52919,N''''''''Estado inicial incompatible con el tipo de grupo.'''''''',1;
 END;'''');
 -- U01 recíproco: solo personal Docente activo puede recibir nuevas asignaciones de grupos.
 EXEC(N''''CREATE OR ALTER TRIGGER dbo.TR_sgcc_docente_grupo_v20311 ON dbo.grupo AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_grupo=i.id_grupo
    WHERE i.id_empleado IS NOT NULL AND (d.id_grupo IS NULL OR d.id_empleado IS NULL OR d.id_empleado<>i.id_empleado)
    AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WITH(HOLDLOCK) JOIN dbo.usuario u WITH(HOLDLOCK) ON u.id_usuario=em.id_usuario JOIN dbo.rol r ON r.id_rol=u.id_rol
    WHERE em.id_empleado=i.id_empleado AND em.EstadoEmpleado=N''''''''Activo'''''''' AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N''''''''Docente'''''''' AND NOT EXISTS(SELECT 1 FROM dbo.estudiante es WHERE es.id_usuario=u.id_usuario)))
    THROW 52919,N''''''''Solo puede asignarse un docente activo con cuenta Docente independiente.'''''''',1;
 END;'''');
 -- N14: los objetos propios se recrean con definición canónica y deben quedar habilitados.
 ENABLE TRIGGER dbo.TR_sgcc_identidad_inscripcion_v20311 ON dbo.inscripcion;
 ENABLE TRIGGER dbo.TR_sgcc_docente_grupo_v20311 ON dbo.grupo;
'';
 SET @fase=N''Verificar antes de confirmar'';
 IF EXISTS(SELECT 1 FROM (VALUES
 (N''sgcc_credito_evidencia''),
 (N''sgcc_credito_extraescolar''),
 (N''sgcc_login_limite''),
 (N''sgcc_regla_credito''),
 (N''sgcc_telefono_cuota''),
 (N''actividad''),
 (N''actividad_evaluable_departamento''),
 (N''actividad_extraescolar''),
 (N''asistencia''),
 (N''auditoria''),
 (N''calificacion''),
 (N''calificacion_tarea''),
 (N''carrera''),
 (N''categoria_actividad''),
 (N''constancia''),
 (N''empleado''),
 (N''estudiante''),
 (N''evaluacion_departamento''),
 (N''evento_departamento''),
 (N''genero_catalogo''),
 (N''grupo''),
 (N''inscripcion''),
 (N''inventario_articulo''),
 (N''inventario_detalle''),
 (N''inventario_devolucion''),
 (N''inventario_movimiento''),
 (N''inventario_prestamo''),
 (N''inventario_solicitud_devolucion''),
 (N''inventario_solicitud_prestamo''),
 (N''lugar''),
 (N''periodo''),
 (N''rol''),
 (N''rubrica_departamento''),
 (N''sgcc_asignacion_no_control''),
 (N''sgcc_asignacion_no_control_libre''),
 (N''sgcc_autoregistro_codigo''),
 (N''sgcc_autoregistro_libre''),
 (N''sgcc_autoregistro_limite_ip''),
 (N''sgcc_codigo_activacion''),
 (N''sgcc_directorio_tecnm_2026''),
 (N''sgcc_evento_asistencia''),
 (N''sgcc_invitacion_excepcional''),
 (N''sgcc_notificacion''),
 (N''sgcc_padron_aspirante''),
 (N''sgcc_permiso_usuario''),
 (N''sgcc_plantel_destino''),
 (N''sgcc_revision_constancia_historica''),
 (N''sgcc_telefono_pendiente''),
 (N''sgcc_telefono_verificado''),
 (N''sgcc_token_recuperacion''),
 (N''sgcc_usuario_recuperacion''),
 (N''sgcc_ventana_activacion''),
 (N''turno''),
 (N''usuario''),
 (N''validacion_departamento'')
 ) v(nombre) WHERE OBJECT_ID(N''dbo.''+v.nombre,N''U'') IS NULL) THROW 52901,N''Todavia faltan tablas de la aplicacion.'',1;
 IF EXISTS(SELECT 1 FROM (VALUES
 (N''inscripcion'',N''motivo_baja''),
 (N''inscripcion'',N''fecha_acreditacion''),
 (N''inscripcion'',N''id_usuario_acreditacion''),
 (N''auditoria'',N''actor_login''),
 (N''auditoria'',N''actor_rol''),
 (N''sgcc_asignacion_no_control'',N''reintentar_desde''),
 (N''sgcc_asignacion_no_control_libre'',N''reintentar_desde''),
 (N''sgcc_telefono_pendiente'',N''estado_envio''),
 (N''sgcc_telefono_pendiente'',N''proveedor_sid'')
 ) v(tabla,columna) WHERE COL_LENGTH(N''dbo.''+v.tabla,v.columna) IS NULL) THROW 52901,N''Todavia faltan columnas de la aplicacion.'',1;
 DECLARE @salud TABLE(listo int);
 INSERT @salud EXEC sys.sp_executesql N''SELECT CASE WHEN OBJECT_ID(N''''dbo.sgcc_regla_credito'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_credito_extraescolar'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_credito_evidencia'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_padron_aspirante'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_autoregistro_codigo'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_ventana_activacion'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_autoregistro_limite_ip'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_usuario_recuperacion'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_token_recuperacion'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_invitacion_excepcional'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_telefono_verificado'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_codigo_activacion'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_permiso_usuario'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_revision_constancia_historica'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_notificacion'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_login_limite'''',N''''U'''') IS NOT NULL
             AND OBJECT_ID(N''''dbo.sgcc_telefono_pendiente'''',N''''U'''') IS NOT NULL
             AND COL_LENGTH(N''''dbo.sgcc_telefono_pendiente'''',N''''id_usuario'''') IS NOT NULL
             AND COL_LENGTH(N''''dbo.sgcc_telefono_pendiente'''',N''''telefono_nuevo'''') IS NOT NULL
             AND COL_LENGTH(N''''dbo.sgcc_telefono_pendiente'''',N''''hash_sms'''') IS NOT NULL
             AND COL_LENGTH(N''''dbo.sgcc_telefono_pendiente'''',N''''intentos'''') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''''dbo.sgcc_telefono_pendiente'''') AND c.name=N''''proveedor_sid'''' AND t.name=N''''varchar'''' AND c.max_length=34 AND c.is_nullable=1)
             AND COL_LENGTH(N''''dbo.sgcc_telefono_pendiente'''',N''''vence'''') IS NOT NULL
             AND COL_LENGTH(N''''dbo.sgcc_telefono_pendiente'''',N''''solicitado'''') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''''dbo.sgcc_telefono_pendiente'''') AND c.name=N''''estado_envio'''' AND t.name=N''''nvarchar'''' AND c.max_length=24 AND c.is_nullable=1)
             AND EXISTS(SELECT 1 FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N''''dbo.sgcc_telefono_pendiente'''') AND name=N''''CK_sgcc_sms_estado_v20309'''' AND is_disabled=0 AND is_not_trusted=0)
             AND EXISTS(SELECT 1 FROM sys.foreign_keys f JOIN sys.foreign_key_columns k ON k.constraint_object_id=f.object_id WHERE f.name=N''''FK_sgcc_acreditacion_actor_v20310'''' AND f.parent_object_id=OBJECT_ID(N''''dbo.inscripcion'''') AND f.referenced_object_id=OBJECT_ID(N''''dbo.usuario'''') AND f.is_disabled=0 AND f.is_not_trusted=0 AND f.delete_referential_action=0 AND f.update_referential_action=0 AND COL_NAME(k.parent_object_id,k.parent_column_id)=N''''id_usuario_acreditacion'''' AND COL_NAME(k.referenced_object_id,k.referenced_column_id)=N''''id_usuario'''')
             AND COL_LENGTH(N''''dbo.sgcc_regla_credito'''',N''''id'''') IS NOT NULL
             AND COL_LENGTH(N''''dbo.sgcc_regla_credito'''',N''''misma_disciplina'''') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_regla_credito_singleton_v20309'''') AND parent_id=OBJECT_ID(N''''dbo.sgcc_regla_credito'''') AND is_disabled=0)
             AND OBJECT_ID(N''''dbo.sgcc_telefono_cuota'''',N''''U'''') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_metadatos_acreditacion_v20308'''') AND parent_id=OBJECT_ID(N''''dbo.inscripcion'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_validacion_unica_v20308'''') AND parent_id=OBJECT_ID(N''''dbo.validacion_departamento'''') AND is_disabled=0)
             AND NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id IN(OBJECT_ID(N''''dbo.sgcc_asignacion_no_control''''),OBJECT_ID(N''''dbo.sgcc_asignacion_no_control_libre'''')) AND c.name=N''''reintentar_desde'''' AND (t.name<>N''''datetime2'''' OR c.is_nullable<>1))
             AND COL_LENGTH(N''''dbo.sgcc_asignacion_no_control'''',N''''reintentar_desde'''') IS NOT NULL
             AND (OBJECT_ID(N''''dbo.sgcc_asignacion_no_control_libre'''',N''''U'''') IS NULL OR COL_LENGTH(N''''dbo.sgcc_asignacion_no_control_libre'''',N''''reintentar_desde'''') IS NOT NULL)
             AND NOT EXISTS(SELECT 1 FROM (VALUES (N''''id_usuario'''',N''''int'''',0),(N''''fallidos'''',N''''int'''',0),(N''''bloqueado_hasta'''',N''''datetime2'''',1),(N''''caduca'''',N''''datetime2'''',0)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''''dbo.sgcc_login_limite'''') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo)) AND EXISTS(SELECT 1 FROM sys.indexes ix JOIN sys.index_columns ic ON ic.object_id=ix.object_id AND ic.index_id=ix.index_id JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ix.object_id=OBJECT_ID(N''''dbo.sgcc_login_limite'''') AND ix.is_primary_key=1 AND ix.is_disabled=0 AND ic.key_ordinal=1 AND c.name=N''''id_usuario'''' AND (SELECT COUNT(*) FROM sys.index_columns k WHERE k.object_id=ix.object_id AND k.index_id=ix.index_id AND k.key_ordinal>0)=1)
             AND NOT EXISTS(SELECT 1 FROM (VALUES (N''''id_usuario'''',N''''int'''',0),(N''''dia'''',N''''date'''',0),(N''''envios'''',N''''int'''',0),(N''''ultimo'''',N''''datetime2'''',0)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''''dbo.sgcc_telefono_cuota'''') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo)) AND EXISTS(SELECT 1 FROM sys.indexes ix JOIN sys.index_columns ic ON ic.object_id=ix.object_id AND ic.index_id=ix.index_id JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ix.object_id=OBJECT_ID(N''''dbo.sgcc_telefono_cuota'''') AND ix.is_primary_key=1 AND ix.is_disabled=0 AND ic.key_ordinal=1 AND c.name=N''''id_usuario'''' AND (SELECT COUNT(*) FROM sys.index_columns k WHERE k.object_id=ix.object_id AND k.index_id=ix.index_id AND k.key_ordinal>0)=1)
             AND NOT EXISTS(SELECT 1 FROM (VALUES (N''''fecha_acreditacion'''',N''''datetime2'''',1),(N''''id_usuario_acreditacion'''',N''''int'''',1)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''''dbo.inscripcion'''') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo))
             AND COL_LENGTH(N''''dbo.auditoria'''',N''''actor_login'''') IS NOT NULL AND COL_LENGTH(N''''dbo.auditoria'''',N''''actor_rol'''') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_revocar_desafios_v20306'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_auditoria_actor_v20306'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.indexes ix WHERE ix.object_id=OBJECT_ID(N''''dbo.inventario_solicitud_prestamo'''')
 AND ix.name=N''''UX_sgcc_solicitud_pendiente_v20306'''' AND ix.is_unique=1 AND ix.is_disabled=0 AND ix.is_hypothetical=0 AND ix.has_filter=1
 AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal>0)=2
 AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=1 AND c.name=N''''id_empleado'''')
 AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=2 AND c.name=N''''id_articulo'''')
 AND UPPER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(ix.filter_definition,N''''['''',N''''''''),N'''']'''',N''''''''),N''''('''',N''''''''),N'''')'''',N''''''''),N'''' '''',N''''''''))=N''''ESTADO_SOLICITUD=N''''''''PENDIENTE'''''''''''')
             AND COL_LENGTH(N''''dbo.inscripcion'''',N''''motivo_baja'''') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_validado_calificacion_v30'''') AND parent_id=OBJECT_ID(N''''dbo.calificacion'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_validado_tarea_v30'''') AND parent_id=OBJECT_ID(N''''dbo.calificacion_tarea'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_validado_asistencia_v30'''') AND parent_id=OBJECT_ID(N''''dbo.asistencia'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_identidad_inscripcion_v20311'''') AND parent_id=OBJECT_ID(N''''dbo.inscripcion'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_docente_grupo_v20311'''') AND parent_id=OBJECT_ID(N''''dbo.grupo'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_validado_inscripcion_v30'''') AND parent_id=OBJECT_ID(N''''dbo.inscripcion'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_validado_evaluacion_v30'''') AND parent_id=OBJECT_ID(N''''dbo.evaluacion_departamento'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_credito_proteger_inscripcion'''') AND parent_id=OBJECT_ID(N''''dbo.inscripcion'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_credito_proteger_calificacion'''') AND parent_id=OBJECT_ID(N''''dbo.calificacion'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_credito_comprobar_evidencia'''') AND parent_id=OBJECT_ID(N''''dbo.sgcc_credito_evidencia'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_credito_evidencia_inmutable'''') AND parent_id=OBJECT_ID(N''''dbo.sgcc_credito_evidencia'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_credito_libro_inmutable'''') AND parent_id=OBJECT_ID(N''''dbo.sgcc_credito_extraescolar'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_grupo_identidad_v29'''') AND parent_id=OBJECT_ID(N''''dbo.grupo'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_inscripcion_integridad_v29'''') AND parent_id=OBJECT_ID(N''''dbo.inscripcion'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_credito_proteger_asistencia'''') AND parent_id=OBJECT_ID(N''''dbo.asistencia'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_credito_proteger_tarea'''') AND parent_id=OBJECT_ID(N''''dbo.calificacion_tarea'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_credito_proteger_evaluacion'''') AND parent_id=OBJECT_ID(N''''dbo.evaluacion_departamento'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''''dbo.TR_sgcc_credito_proteger_constancia'''') AND parent_id=OBJECT_ID(N''''dbo.constancia'''') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.indexes ix WHERE ix.object_id=OBJECT_ID(N''''dbo.inscripcion'''')
      AND ix.name=N''''UX_sgcc_inscripcion_periodo_v29'''' AND ix.is_unique=1 AND ix.is_disabled=0 AND ix.has_filter=1
      AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal>0)=2
      AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
        WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=1 AND c.name=N''''id_estudiante'''')
      AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
        WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=2 AND c.name=N''''id_periodo'''')
      AND UPPER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(ix.filter_definition,N''''['''',N''''''''),N'''']'''',N''''''''),N''''('''',N''''''''),N'''')'''',N''''''''),N'''' '''',N''''''''))
        IN (N''''ESTADO_INSCRIPCION<>N''''''''CANCELADA''''''''ANDESTADO_INSCRIPCION<>N''''''''RECHAZADA'''''''''''',N''''ESTADO_INSCRIPCION<>N''''''''RECHAZADA''''''''ANDESTADO_INSCRIPCION<>N''''''''CANCELADA''''''''''''))
             THEN 1 ELSE 0 END'';
 IF NOT EXISTS(SELECT 1 FROM @salud WHERE listo=1) THROW 52904,N''No se cumple el contrato de HealthService. Se revierte la actualizacion.'',1;
EXEC sys.sp_executesql N''IF (SELECT COUNT_BIG(*) FROM dbo.sgcc_regla_credito)<>1 OR NOT EXISTS(SELECT 1 FROM dbo.sgcc_regla_credito WHERE id=1 AND misma_disciplina IS NOT NULL) THROW 52904,N''''Configuracion institucional incorrecta.'''',1;'';
 COMMIT TRANSACTION;

END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK TRANSACTION;
 SELECT N''ACTUALIZACION NO APLICADA'' AS resultado,@fase AS fase,ERROR_NUMBER() AS numero,ERROR_LINE() AS linea,ERROR_PROCEDURE() AS objeto,ERROR_MESSAGE() AS mensaje;
 THROW;
END CATCH;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 309 | Inscripción presencial y cupos 20.30.13
 SET @fase=N'309 | Inscripción presencial y cupos 20.30.13';
 SET @sql=N'-- SGCC 20.30.13: actualización incremental sobre 20.30.11 aplicada correctamente.
-- Ejecutar en SSMS con la aplicación detenida y un respaldo reciente. No restaura ni borra datos.
SET XACT_ABORT ON;
SET NOCOUNT ON;
BEGIN TRY
 BEGIN TRANSACTION;
 IF DB_NAME()<>N''SGCC_BD'' THROW 52930,N''Base incorrecta.'',1;
 IF OBJECT_ID(N''dbo.TR_sgcc_identidad_inscripcion_v20311'',N''TR'') IS NULL OR OBJECT_ID(N''dbo.sgcc_credito_evidencia'',N''U'') IS NULL OR OBJECT_ID(N''dbo.sgcc_padron_aspirante'',N''U'') IS NULL OR OBJECT_ID(N''dbo.sgcc_ventana_activacion'',N''U'') IS NULL
 THROW 52931,N''Primero se requiere SGCC_BD 20.30.11 completa.'',1;
 IF COL_LENGTH(N''dbo.grupo'',N''cupo_liberado'') IS NULL ALTER TABLE dbo.grupo ADD cupo_liberado int NULL;
 -- NULL conserva el comportamiento anterior: todo el cupo máximo habilitado.
EXEC(N''CREATE OR ALTER TRIGGER dbo.TR_sgcc_identidad_inscripcion_v20311 ON dbo.inscripcion AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion
      LEFT JOIN dbo.estudiante e WITH(HOLDLOCK) ON e.id_estudiante=i.id_estudiante
      LEFT JOIN dbo.grupo g WITH(HOLDLOCK) ON g.id_grupo=i.id_grupo
      WHERE i.estado_inscripcion NOT IN(N''''Cancelada'''',N''''Rechazada'''') AND
       (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''''Cancelada'''',N''''Rechazada'''') OR d.id_grupo<>i.id_grupo OR d.id_estudiante<>i.id_estudiante)
       AND (e.id_estudiante IS NULL OR e.situacion_registro IS NULL OR e.situacion_registro<>N''''Activo'''' OR e.numero_control IS NULL OR ((LEN(e.numero_control)<>8 OR e.numero_control LIKE N''''%[^0-9]%'''' OR (i.via_inscripcion=N''''Nuevo ingreso presencial'''' AND e.id_usuario IS NULL)) AND NOT EXISTS(
           SELECT 1 FROM dbo.sgcc_padron_aspirante a WITH(HOLDLOCK)
           JOIN dbo.periodo p ON p.id_periodo=a.id_periodo_ingreso
           JOIN dbo.sgcc_ventana_activacion w WITH(HOLDLOCK) ON w.id_ventana=1
           WHERE a.id_estudiante=e.id_estudiante AND a.matricula=e.numero_aspirante AND a.habilitado=1
             AND a.semestre_actual=1 AND e.semestre_actual=1 AND e.id_usuario IS NULL
             AND e.id_periodo_ingreso=p.id_periodo AND i.id_periodo=p.id_periodo AND p.periodo_actual=1 AND p.periodo_activo=1
             AND p.fecha_fin>=CAST(DATEADD(HOUR,-5,SYSUTCDATETIME()) AS date)
             AND w.habilitado=1 AND CAST(DATEADD(HOUR,-5,SYSUTCDATETIME()) AS date) BETWEEN w.fecha_inicio AND w.fecha_fin
             AND i.via_inscripcion=N''''Nuevo ingreso presencial'''')) OR g.cupo_maximo IS NULL OR g.cupo_maximo<1 OR
         g.tipo_grupo IS NULL OR g.tipo_grupo NOT IN(N''''Extraescolar'''',N''''Selectivo'''') OR
         (e.id_usuario IS NOT NULL AND NOT EXISTS(SELECT 1 FROM dbo.usuario u WITH(HOLDLOCK) JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control AND r.nombre_rol=N''''Estudiante'''' AND r.rol_activo=1 AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WITH(HOLDLOCK) WHERE em.id_usuario=u.id_usuario) AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WITH(HOLDLOCK) WHERE x.id_usuario=u.id_usuario AND x.id_estudiante<>e.id_estudiante))) OR
         EXISTS(SELECT 1 FROM dbo.usuario u WITH(HOLDLOCK) LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=e.numero_control AND (e.id_usuario IS NULL OR u.id_usuario<>e.id_usuario OR r.nombre_rol IS NULL OR r.nombre_rol<>N''''Estudiante''''))))
    THROW 52919,N''''Inscripción bloqueada: identidad académica o tipo de grupo incompatible.'''',1;
  IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
     WHERE (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''''Cancelada'''',N''''Rechazada'''')) AND i.estado_inscripcion NOT IN(N''''Cancelada'''',N''''Rechazada'''')
     AND ((g.tipo_grupo=N''''Selectivo'''' AND i.estado_inscripcion<>N''''Pendiente'''') OR (g.tipo_grupo=N''''Extraescolar'''' AND i.estado_inscripcion<>N''''Inscrito'''')))
    THROW 52919,N''''Estado inicial incompatible con el tipo de grupo.'''',1;
 END;'');
EXEC(N''CREATE OR ALTER TRIGGER dbo.TR_sgcc_cupos_liberados_v20313 ON dbo.inscripcion AFTER INSERT,UPDATE AS
BEGIN
 SET NOCOUNT ON;
 IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_inscripcion=i.id_inscripcion
 JOIN dbo.grupo g WITH(UPDLOCK,HOLDLOCK) ON g.id_grupo=i.id_grupo
 WHERE i.estado_inscripcion NOT IN(N''''Cancelada'''',N''''Rechazada'''')
 AND (d.id_inscripcion IS NULL OR d.estado_inscripcion IN(N''''Cancelada'''',N''''Rechazada'''') OR d.id_grupo<>i.id_grupo)
 AND (SELECT COUNT(*) FROM dbo.inscripcion x WITH(HOLDLOCK) WHERE x.id_grupo=g.id_grupo AND x.estado_inscripcion NOT IN(N''''Cancelada'''',N''''Rechazada''''))>COALESCE(g.cupo_liberado,g.cupo_maximo))
 THROW 52932,N''''El grupo no tiene cupos liberados disponibles.'''',1;
END;'');
EXEC(N''CREATE OR ALTER TRIGGER dbo.TR_sgcc_grupo_cupos_liberados_v20313 ON dbo.grupo AFTER INSERT,UPDATE AS
BEGIN
 SET NOCOUNT ON;
 IF EXISTS(SELECT 1 FROM inserted i LEFT JOIN deleted d ON d.id_grupo=i.id_grupo
 WHERE (d.id_grupo IS NULL OR i.cupo_maximo<>d.cupo_maximo OR ISNULL(i.cupo_liberado,-1)<>ISNULL(d.cupo_liberado,-1))
 AND (i.cupo_liberado<0 OR i.cupo_liberado>i.cupo_maximo OR COALESCE(i.cupo_liberado,i.cupo_maximo)<(SELECT COUNT(*) FROM dbo.inscripcion x WITH(HOLDLOCK) WHERE x.id_grupo=i.id_grupo AND x.estado_inscripcion NOT IN(N''''Cancelada'''',N''''Rechazada''''))))
 THROW 52933,N''''Cupos liberados incompatibles con capacidad o inscritos.'''',1;
END;'');
 ENABLE TRIGGER dbo.TR_sgcc_identidad_inscripcion_v20311 ON dbo.inscripcion;
 ENABLE TRIGGER dbo.TR_sgcc_cupos_liberados_v20313 ON dbo.inscripcion;
 ENABLE TRIGGER dbo.TR_sgcc_grupo_cupos_liberados_v20313 ON dbo.grupo;
 COMMIT TRANSACTION;

END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 THROW;
END CATCH;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 310 | Administrador inicial
 SET @fase=N'310 | Administrador inicial';
 SET @sql=N'INSERT dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,usuario_activo,fecha_creacion)
SELECT id_rol,N''admin.inicial'',N''$2a$12$SVsHaYgqtSaMeE00bLUpHeLFXJ2vorSIuliUZ.RTv0V/Z/C268n.u'',1,1,SYSDATETIME() FROM dbo.rol WHERE nombre_rol=N''Administrador'' AND rol_activo=1;
IF @@ROWCOUNT<>1 THROW 52981,N''No se pudo crear el administrador inicial.'',1;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;


 SET @fase=N'Programación de sesiones UI5';
 SET @sql=N'
 IF DB_NAME()<>N''SGCC_BD'' OR OBJECT_ID(N''dbo.periodo'',N''U'') IS NULL OR COL_LENGTH(N''dbo.grupo'',N''cupo_liberado'') IS NULL
    THROW 53200,N''Requiere SGCC_BD actualizado a V20.30.13.'',1;
 -- UI4, aditivo e idempotente; así se necesita ejecutar un solo archivo.
 IF COL_LENGTH(N''dbo.periodo'',N''fecha_cierre_inscripcion'') IS NULL ALTER TABLE dbo.periodo ADD fecha_cierre_inscripcion date NULL;
 IF COL_LENGTH(N''dbo.periodo'',N''fecha_limite_calificaciones'') IS NULL ALTER TABLE dbo.periodo ADD fecha_limite_calificaciones date NULL;
 IF COL_LENGTH(N''dbo.periodo'',N''cupo_liberado_inicial'') IS NULL ALTER TABLE dbo.periodo ADD cupo_liberado_inicial int NULL;
 IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N''dbo.periodo'') AND name=N''CK_sgcc_periodo_plazos_ui4'')
  EXEC(N''ALTER TABLE dbo.periodo WITH CHECK ADD CONSTRAINT CK_sgcc_periodo_plazos_ui4 CHECK ((fecha_cierre_inscripcion IS NULL OR fecha_cierre_inscripcion<=fecha_fin) AND (fecha_limite_calificaciones IS NULL OR fecha_limite_calificaciones>=fecha_fin) AND (cupo_liberado_inicial IS NULL OR cupo_liberado_inicial BETWEEN 0 AND 5000));'');
 IF OBJECT_ID(N''dbo.sgcc_ajuste_sesion'',N''U'') IS NULL
 BEGIN
  CREATE TABLE dbo.sgcc_ajuste_sesion(
    id_ajuste int IDENTITY(1,1) NOT NULL PRIMARY KEY,
    id_grupo int NOT NULL REFERENCES dbo.grupo(id_grupo),
    fecha date NOT NULL,
    tipo nvarchar(20) NOT NULL,
    hora_inicio time(0) NULL,
    hora_fin time(0) NULL,
    id_lugar int NULL REFERENCES dbo.lugar(id_lugar),
    motivo nvarchar(200) NOT NULL,
    horario_anterior nvarchar(180) NOT NULL,
    lote uniqueidentifier NOT NULL,
    actor int NOT NULL REFERENCES dbo.usuario(id_usuario),
    fecha_registro datetime2(0) NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_sgcc_ajuste_sesion CHECK ((tipo IN(N''SUSPENDIDA'',N''HABITUAL'') AND hora_inicio IS NULL AND hora_fin IS NULL AND id_lugar IS NULL) OR (tipo=N''PROGRAMADA'' AND hora_inicio IS NOT NULL AND hora_fin IS NOT NULL AND id_lugar IS NOT NULL AND hora_inicio>= ''07:00'' AND hora_fin<=''23:00'' AND hora_fin>hora_inicio AND DATEDIFF(MINUTE,hora_inicio,hora_fin)<=480))
  );
  CREATE INDEX IX_sgcc_ajuste_grupo_fecha ON dbo.sgcc_ajuste_sesion(id_grupo,fecha,id_ajuste DESC);
 END;
 EXEC(N''CREATE OR ALTER VIEW dbo.sgcc_sesion_vigente AS
  SELECT id_ajuste,id_grupo,fecha,tipo,hora_inicio,hora_fin,id_lugar,motivo,lote,actor,fecha_registro
  FROM (SELECT a.*,ROW_NUMBER() OVER(PARTITION BY id_grupo,fecha ORDER BY id_ajuste DESC) AS rn FROM dbo.sgcc_ajuste_sesion a) x WHERE rn=1 AND tipo<>N''''HABITUAL'''''');
 IF OBJECT_ID(N''dbo.sgcc_aviso_horario'',N''U'') IS NULL
 BEGIN
  /* Separado de avisos de eventos: no requiere id_evento y no altera sus triggers. */
  CREATE TABLE dbo.sgcc_aviso_horario(
   id_aviso int IDENTITY(1,1) NOT NULL PRIMARY KEY,
   id_estudiante int NOT NULL REFERENCES dbo.estudiante(id_estudiante),
   id_grupo int NOT NULL REFERENCES dbo.grupo(id_grupo),
   lote uniqueidentifier NOT NULL,
   mensaje nvarchar(300) NOT NULL,
   leida bit NOT NULL DEFAULT 0,
   fecha_creacion datetime2(0) NOT NULL DEFAULT SYSDATETIME(),
   CONSTRAINT UQ_sgcc_aviso_horario UNIQUE(id_estudiante,lote)
  );
 END;
 IF OBJECT_ID(N''dbo.sgcc_aviso_horario_docente'',N''U'') IS NULL
 BEGIN
  CREATE TABLE dbo.sgcc_aviso_horario_docente(
    id_aviso int IDENTITY(1,1) NOT NULL PRIMARY KEY,
    id_empleado int NOT NULL REFERENCES dbo.empleado(id_empleado),
    id_grupo int NOT NULL REFERENCES dbo.grupo(id_grupo),
    lote uniqueidentifier NOT NULL,
    mensaje nvarchar(300) NOT NULL,
    fecha_creacion datetime2(0) NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT UQ_sgcc_aviso_horario_docente UNIQUE(id_empleado,lote)
  );
 END;
 EXEC(N''CREATE OR ALTER TRIGGER dbo.TR_sgcc_asistencia_sesion_ui5 ON dbo.asistencia AFTER INSERT,UPDATE AS
 BEGIN
  SET NOCOUNT ON;
  IF EXISTS(SELECT 1 FROM inserted a JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion JOIN dbo.sgcc_sesion_vigente v ON v.id_grupo=i.id_grupo AND v.fecha=CAST(a.fecha_clase AS date) WHERE v.tipo=N''''SUSPENDIDA'''')
    THROW 53201,N''''La sesion fue suspendida o trasladada; no se permiten asistencias.'''',1;
 END'');';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- 311 | Verificación final
 SET @fase=N'311 | Verificación final';
 SET @sql=N'DECLARE @Faltantes TABLE(tabla sysname,columna sysname);
INSERT @Faltantes SELECT v.t,v.c FROM (VALUES
(N''actividad'',N''id_actividad''),
(N''actividad'',N''nombre_actividad''),
(N''actividad'',N''id_categoria''),
(N''actividad'',N''id_actividad_extraescolar''),
(N''actividad'',N''descripcion_actividad''),
(N''actividad'',N''creditos''),
(N''actividad'',N''estado_publicacion''),
(N''actividad_evaluable_departamento'',N''id_evaluable''),
(N''actividad_evaluable_departamento'',N''id_grupo''),
(N''actividad_evaluable_departamento'',N''id_rubrica''),
(N''actividad_evaluable_departamento'',N''nombre_evaluable''),
(N''actividad_evaluable_departamento'',N''descripcion''),
(N''actividad_evaluable_departamento'',N''fecha_entrega''),
(N''actividad_evaluable_departamento'',N''ponderacion''),
(N''actividad_evaluable_departamento'',N''evaluable_activa''),
(N''actividad_extraescolar'',N''id_actividad_extraescolar''),
(N''actividad_extraescolar'',N''nombre''),
(N''actividad_extraescolar'',N''descripcion''),
(N''actividad_extraescolar'',N''activa''),
(N''asistencia'',N''id_asistencia''),
(N''asistencia'',N''id_inscripcion''),
(N''asistencia'',N''fecha_clase''),
(N''asistencia'',N''estado_asistencia''),
(N''asistencia'',N''observaciones''),
(N''asistencia'',N''id_usuario_registro''),
(N''asistencia'',N''fecha_registro''),
(N''auditoria'',N''id_auditoria''),
(N''auditoria'',N''id_usuario''),
(N''auditoria'',N''accion_auditoria''),
(N''auditoria'',N''tabla_afectada''),
(N''auditoria'',N''id_registro_afectado''),
(N''auditoria'',N''detalle''),
(N''auditoria'',N''ip_origen''),
(N''auditoria'',N''fecha''),
(N''calificacion'',N''id_calificacion''),
(N''calificacion'',N''id_inscripcion''),
(N''calificacion'',N''calificacion''),
(N''calificacion'',N''faltas_manual''),
(N''calificacion'',N''observaciones''),
(N''calificacion'',N''id_usuario_registro''),
(N''calificacion'',N''fecha_registro''),
(N''calificacion_tarea'',N''id_calificacion_tarea''),
(N''calificacion_tarea'',N''id_evaluable''),
(N''calificacion_tarea'',N''id_inscripcion''),
(N''calificacion_tarea'',N''calificacion''),
(N''calificacion_tarea'',N''observaciones''),
(N''calificacion_tarea'',N''id_usuario_registro''),
(N''calificacion_tarea'',N''fecha_registro''),
(N''carrera'',N''id_carrera''),
(N''carrera'',N''clave_carrera''),
(N''carrera'',N''nombre_carrera''),
(N''carrera'',N''carrera_activa''),
(N''categoria_actividad'',N''id_categoria''),
(N''categoria_actividad'',N''nombre_categoria''),
(N''categoria_actividad'',N''descripcion''),
(N''categoria_actividad'',N''categoria_activa''),
(N''causa_abandono'',N''id_causa''),
(N''causa_abandono'',N''clave_causa''),
(N''causa_abandono'',N''tipo_causa''),
(N''causa_abandono'',N''descripcion_causa''),
(N''causa_abandono'',N''causa_activa''),
(N''constancia'',N''id_constancia''),
(N''constancia'',N''id_estudiante''),
(N''constancia'',N''id_actividad''),
(N''constancia'',N''folio''),
(N''constancia'',N''creditos_otorgados''),
(N''constancia'',N''calificacion_final''),
(N''constancia'',N''fecha_terminacion''),
(N''constancia'',N''fecha_generacion''),
(N''constancia'',N''estado_constancia''),
(N''constancia'',N''fecha_copia_enviada''),
(N''constancia'',N''fecha_vencimiento_descarga''),
(N''constancia'',N''ruta_pdf_copia''),
(N''constancia'',N''ruta_pdf_original''),
(N''constancia'',N''id_usuario_genero''),
(N''constancia'',N''observaciones''),
(N''dia_semana'',N''id_dia''),
(N''dia_semana'',N''nombre_dia''),
(N''empleado'',N''id_empleado''),
(N''empleado'',N''id_usuario''),
(N''empleado'',N''numero_empleado''),
(N''empleado'',N''titulo''),
(N''empleado'',N''nombres''),
(N''empleado'',N''primerApellido''),
(N''empleado'',N''segundoApellido''),
(N''empleado'',N''correoInstitucionalEmpleado''),
(N''empleado'',N''telefonoEmpleado''),
(N''empleado'',N''EstadoEmpleado''),
(N''estado_articulo'',N''id_estado_articulo''),
(N''estado_articulo'',N''nombre_estado''),
(N''estado_estudiante'',N''id_estado_estudiante''),
(N''estado_estudiante'',N''nombre_estado''),
(N''estudiante'',N''id_estudiante''),
(N''estudiante'',N''id_usuario''),
(N''estudiante'',N''numero_aspirante''),
(N''estudiante'',N''numero_control''),
(N''estudiante'',N''situacion_registro''),
(N''estudiante'',N''nombreLegalEstudiante''),
(N''estudiante'',N''primerApellidoLegalEstudiante''),
(N''estudiante'',N''segundoApellidoLegalEstudiante''),
(N''estudiante'',N''nombre_identidad''),
(N''estudiante'',N''id_genero''),
(N''estudiante'',N''id_carrera''),
(N''estudiante'',N''id_turno''),
(N''estudiante'',N''id_periodo_ingreso''),
(N''estudiante'',N''correoEstudiante''),
(N''estudiante'',N''telefonoEstudiante''),
(N''estudiante'',N''id_estado_estudiante''),
(N''estudiante'',N''fecha_registro''),
(N''estudiante'',N''semestre_actual''),
(N''estudiante'',N''pais_nacionalidad''),
(N''estudiante'',N''idioma_comunicacion''),
(N''estudiante'',N''pronombres_trato''),
(N''estudiante'',N''telefono_internacional''),
(N''evaluacion_departamento'',N''id_evaluacion''),
(N''evaluacion_departamento'',N''id_inscripcion''),
(N''evaluacion_departamento'',N''id_evaluable''),
(N''evaluacion_departamento'',N''calificacion''),
(N''evaluacion_departamento'',N''observaciones''),
(N''evaluacion_departamento'',N''fecha_evaluacion''),
(N''evento_departamento'',N''id_evento''),
(N''evento_departamento'',N''nombre_evento''),
(N''evento_departamento'',N''descripcion''),
(N''evento_departamento'',N''fecha_inicio''),
(N''evento_departamento'',N''fecha_fin''),
(N''evento_departamento'',N''id_lugar''),
(N''evento_departamento'',N''publico''),
(N''evento_departamento'',N''estado_evento''),
(N''genero_catalogo'',N''id_genero_catalogo''),
(N''genero_catalogo'',N''codigo''),
(N''genero_catalogo'',N''nombre''),
(N''genero_catalogo'',N''descripcion''),
(N''genero_catalogo'',N''activo''),
(N''grupo'',N''id_grupo''),
(N''grupo'',N''id_actividad''),
(N''grupo'',N''id_periodo''),
(N''grupo'',N''id_turno''),
(N''grupo'',N''id_lugar''),
(N''grupo'',N''id_empleado''),
(N''grupo'',N''nombre_grupo''),
(N''grupo'',N''tipo_grupo''),
(N''grupo'',N''fecha_inicio''),
(N''grupo'',N''fecha_fin''),
(N''grupo'',N''fecha_cierre_inscripcion''),
(N''grupo'',N''cupo_maximo''),
(N''grupo'',N''lugares_reservados''),
(N''grupo'',N''horas_por_dia''),
(N''grupo'',N''fecha_limite_calificaciones''),
(N''grupo'',N''estado_grupo''),
(N''grupo'',N''docente_texto''),
(N''grupo'',N''horario_texto''),
(N''historial_estado_estudiante'',N''id_historial''),
(N''historial_estado_estudiante'',N''id_estudiante''),
(N''historial_estado_estudiante'',N''estado_anterior''),
(N''historial_estado_estudiante'',N''estado_nuevo''),
(N''historial_estado_estudiante'',N''motivo_cambio''),
(N''historial_estado_estudiante'',N''id_usuario_cambio''),
(N''historial_estado_estudiante'',N''fecha_cambio''),
(N''horario_academico'',N''id_horario_academico''),
(N''horario_academico'',N''id_estudiante''),
(N''horario_academico'',N''id_periodo''),
(N''horario_academico'',N''id_dia''),
(N''horario_academico'',N''hora_inicio''),
(N''horario_academico'',N''hora_fin''),
(N''horario_academico'',N''nombre_materia''),
(N''horarioGrupo'',N''id_horario''),
(N''horarioGrupo'',N''id_grupo''),
(N''horarioGrupo'',N''id_dia''),
(N''horarioGrupo'',N''hora_inicio''),
(N''horarioGrupo'',N''hora_fin''),
(N''incidencia'',N''id_incidencia''),
(N''incidencia'',N''id_grupo''),
(N''incidencia'',N''id_estudiante''),
(N''incidencia'',N''id_tipo_incidencia''),
(N''incidencia'',N''fecha_incidencia''),
(N''incidencia'',N''descripcion''),
(N''incidencia'',N''estado_incidencia''),
(N''incidencia'',N''respuesta''),
(N''incidencia'',N''id_usuario_reporta''),
(N''incidencia'',N''id_usuario_atiende''),
(N''incidencia'',N''fecha_atencion''),
(N''inscripcion'',N''id_inscripcion''),
(N''inscripcion'',N''id_estudiante''),
(N''inscripcion'',N''id_grupo''),
(N''inscripcion'',N''id_periodo''),
(N''inscripcion'',N''fecha_inscripcion''),
(N''inscripcion'',N''estado_inscripcion''),
(N''inscripcion'',N''estado_admision''),
(N''inscripcion'',N''via_inscripcion''),
(N''inscripcion'',N''id_usuario_registro''),
(N''inscripcion'',N''semestre_estudiante''),
(N''inscripcion'',N''fecha_validacion''),
(N''inscripcion'',N''id_usuario_validacion''),
(N''inventario_articulo'',N''id_articulo''),
(N''inventario_articulo'',N''nombre_articulo''),
(N''inventario_articulo'',N''descripcion''),
(N''inventario_articulo'',N''unidad''),
(N''inventario_articulo'',N''existencia''),
(N''inventario_articulo'',N''punto_reorden''),
(N''inventario_articulo'',N''articulo_activo''),
(N''inventario_articulo'',N''codigo''),
(N''inventario_articulo'',N''id_tipo_articulo''),
(N''inventario_articulo'',N''id_estado_articulo''),
(N''inventario_articulo'',N''id_actividad_extraescolar''),
(N''inventario_articulo'',N''cantidad_requerida''),
(N''inventario_detalle'',N''id_articulo''),
(N''inventario_detalle'',N''tipo_articulo''),
(N''inventario_detalle'',N''tipo_baile''),
(N''inventario_detalle'',N''estilo_vestuario''),
(N''inventario_detalle'',N''tipo_conjunto''),
(N''inventario_detalle'',N''numero_piezas''),
(N''inventario_detalle'',N''tipo_tablero''),
(N''inventario_detalle'',N''detalle_variante''),
(N''inventario_detalle'',N''tipo_otro''),
(N''inventario_detalle'',N''piezas_otro_detalle''),
(N''inventario_devolucion'',N''id_devolucion''),
(N''inventario_devolucion'',N''id_prestamo''),
(N''inventario_devolucion'',N''cantidad_devuelta''),
(N''inventario_devolucion'',N''cantidad_faltante''),
(N''inventario_devolucion'',N''observaciones''),
(N''inventario_devolucion'',N''id_usuario''),
(N''inventario_devolucion'',N''id_movimiento''),
(N''inventario_devolucion'',N''fecha''),
(N''inventario_movimiento'',N''id_movimiento''),
(N''inventario_movimiento'',N''id_articulo''),
(N''inventario_movimiento'',N''tipo_movimiento''),
(N''inventario_movimiento'',N''cantidad''),
(N''inventario_movimiento'',N''motivo''),
(N''inventario_movimiento'',N''id_usuario''),
(N''inventario_movimiento'',N''fecha_movimiento''),
(N''inventario_prestamo'',N''id_prestamo''),
(N''inventario_prestamo'',N''id_articulo''),
(N''inventario_prestamo'',N''cantidad''),
(N''inventario_prestamo'',N''prestatario''),
(N''inventario_prestamo'',N''numero_control''),
(N''inventario_prestamo'',N''fecha_prestamo''),
(N''inventario_prestamo'',N''fecha_prevista''),
(N''inventario_prestamo'',N''fecha_devolucion''),
(N''inventario_prestamo'',N''observaciones''),
(N''inventario_prestamo'',N''id_usuario_presta''),
(N''inventario_prestamo'',N''id_usuario_recibe''),
(N''inventario_prestamo'',N''id_movimiento_salida''),
(N''inventario_prestamo'',N''id_movimiento_entrada''),
(N''inventario_prestamo'',N''id_empleado''),
(N''inventario_prestamo'',N''cantidad_devuelta''),
(N''inventario_prestamo'',N''cantidad_faltante''),
(N''inventario_solicitud_devolucion'',N''id_solicitud_devolucion''),
(N''inventario_solicitud_devolucion'',N''id_prestamo''),
(N''inventario_solicitud_devolucion'',N''id_empleado''),
(N''inventario_solicitud_devolucion'',N''cantidad''),
(N''inventario_solicitud_devolucion'',N''observaciones''),
(N''inventario_solicitud_devolucion'',N''estado_solicitud''),
(N''inventario_solicitud_devolucion'',N''respuesta''),
(N''inventario_solicitud_devolucion'',N''cantidad_confirmada''),
(N''inventario_solicitud_devolucion'',N''id_usuario_resuelve''),
(N''inventario_solicitud_devolucion'',N''fecha_solicitud''),
(N''inventario_solicitud_devolucion'',N''fecha_resolucion''),
(N''inventario_solicitud_prestamo'',N''id_solicitud''),
(N''inventario_solicitud_prestamo'',N''id_articulo''),
(N''inventario_solicitud_prestamo'',N''id_empleado''),
(N''inventario_solicitud_prestamo'',N''cantidad''),
(N''inventario_solicitud_prestamo'',N''fecha_prevista''),
(N''inventario_solicitud_prestamo'',N''motivo''),
(N''inventario_solicitud_prestamo'',N''estado_solicitud''),
(N''inventario_solicitud_prestamo'',N''respuesta''),
(N''inventario_solicitud_prestamo'',N''id_prestamo''),
(N''inventario_solicitud_prestamo'',N''id_usuario_resuelve''),
(N''inventario_solicitud_prestamo'',N''fecha_solicitud''),
(N''inventario_solicitud_prestamo'',N''fecha_resolucion''),
(N''lugar'',N''id_lugar''),
(N''lugar'',N''nombre_lugar''),
(N''lugar'',N''descripcion''),
(N''lugar'',N''capacidad''),
(N''lugar'',N''lugar_activo''),
(N''lugar'',N''ambito_espacio''),
(N''lugar'',N''entidad_federativa''),
(N''lugar'',N''municipio''),
(N''lugar'',N''institucion''),
(N''lugar'',N''direccion_externa''),
(N''lugar'',N''enlace_mapa''),
(N''lugar'',N''id_plantel_destino''),
(N''lugar'',N''localidad''),
(N''medida_estudiante'',N''id_medida''),
(N''medida_estudiante'',N''id_estudiante''),
(N''medida_estudiante'',N''id_periodo''),
(N''medida_estudiante'',N''altura_cm''),
(N''medida_estudiante'',N''peso_kg''),
(N''medida_estudiante'',N''talla_playera''),
(N''medida_estudiante'',N''talla_pantalon''),
(N''medida_estudiante'',N''fecha_registro''),
(N''parametro_sistema'',N''clave''),
(N''parametro_sistema'',N''valor''),
(N''parametro_sistema'',N''descripcion''),
(N''periodo'',N''id_periodo''),
(N''periodo'',N''nombre_periodo''),
(N''periodo'',N''fecha_inicio''),
(N''periodo'',N''fecha_fin''),
(N''periodo'',N''fecha_limite_cambios''),
(N''periodo'',N''periodo_actual''),
(N''periodo'',N''periodo_activo''),
(N''registro_abandono'',N''id_registro_abandono''),
(N''registro_abandono'',N''id_inscripcion''),
(N''registro_abandono'',N''id_causa''),
(N''registro_abandono'',N''fecha_abandono''),
(N''registro_abandono'',N''observaciones''),
(N''registro_abandono'',N''id_usuario_registro''),
(N''registro_abandono'',N''estado_registro''),
(N''reporte'',N''id_reporte''),
(N''reporte'',N''folio''),
(N''reporte'',N''id_periodo''),
(N''reporte'',N''tipo_reporte''),
(N''reporte'',N''fecha_generacion''),
(N''reporte'',N''contenido_json''),
(N''reporte'',N''ruta_pdf''),
(N''reporte'',N''ruta_excel''),
(N''reporte'',N''id_usuario_genero''),
(N''reporte'',N''estado_reporte''),
(N''rol'',N''id_rol''),
(N''rol'',N''nombre_rol''),
(N''rol'',N''descripcion''),
(N''rol'',N''rol_activo''),
(N''rubrica_departamento'',N''id_rubrica''),
(N''rubrica_departamento'',N''id_grupo''),
(N''rubrica_departamento'',N''nombre_criterio''),
(N''rubrica_departamento'',N''ponderacion''),
(N''rubrica_departamento'',N''descripcion''),
(N''rubrica_departamento'',N''rubrica_activa''),
(N''rubrica_departamento'',N''tipo_criterio''),
(N''sgcc_asignacion_no_control'',N''matricula''),
(N''sgcc_asignacion_no_control'',N''no_control''),
(N''sgcc_asignacion_no_control'',N''estado''),
(N''sgcc_asignacion_no_control'',N''detalle''),
(N''sgcc_asignacion_no_control'',N''id_usuario_autorizo''),
(N''sgcc_asignacion_no_control'',N''registrado_en''),
(N''sgcc_asignacion_no_control'',N''aplicado_en''),
(N''sgcc_asignacion_no_control_libre'',N''identificador_provisional''),
(N''sgcc_asignacion_no_control_libre'',N''no_control''),
(N''sgcc_asignacion_no_control_libre'',N''estado''),
(N''sgcc_asignacion_no_control_libre'',N''detalle''),
(N''sgcc_asignacion_no_control_libre'',N''id_usuario_autorizo''),
(N''sgcc_asignacion_no_control_libre'',N''registrado_en''),
(N''sgcc_asignacion_no_control_libre'',N''aplicado_en''),
(N''sgcc_autoregistro_codigo'',N''matricula''),
(N''sgcc_autoregistro_codigo'',N''correo''),
(N''sgcc_autoregistro_codigo'',N''codigo_hmac''),
(N''sgcc_autoregistro_codigo'',N''intentos''),
(N''sgcc_autoregistro_codigo'',N''envios_dia''),
(N''sgcc_autoregistro_codigo'',N''creado_en''),
(N''sgcc_autoregistro_codigo'',N''vence_en''),
(N''sgcc_autoregistro_codigo'',N''usado''),
(N''sgcc_autoregistro_libre'',N''correo''),
(N''sgcc_autoregistro_libre'',N''nombres''),
(N''sgcc_autoregistro_libre'',N''apellido_paterno''),
(N''sgcc_autoregistro_libre'',N''apellido_materno''),
(N''sgcc_autoregistro_libre'',N''clave_carrera''),
(N''sgcc_autoregistro_libre'',N''codigo_genero''),
(N''sgcc_autoregistro_libre'',N''codigo_hmac''),
(N''sgcc_autoregistro_libre'',N''intentos''),
(N''sgcc_autoregistro_libre'',N''envios_dia''),
(N''sgcc_autoregistro_libre'',N''creado_en''),
(N''sgcc_autoregistro_libre'',N''vence_en''),
(N''sgcc_autoregistro_libre'',N''consumido''),
(N''sgcc_autoregistro_libre'',N''id_estudiante''),
(N''sgcc_autoregistro_libre'',N''identificador_provisional''),
(N''sgcc_autoregistro_libre'',N''telefono''),
(N''sgcc_autoregistro_libre'',N''codigo_sms_hmac''),
(N''sgcc_autoregistro_libre'',N''intentos_sms''),
(N''sgcc_autoregistro_limite_ip'',N''ip_hmac''),
(N''sgcc_autoregistro_limite_ip'',N''inicio_hora''),
(N''sgcc_autoregistro_limite_ip'',N''solicitudes''),
(N''sgcc_codigo_activacion'',N''id_usuario''),
(N''sgcc_codigo_activacion'',N''hash_codigo''),
(N''sgcc_codigo_activacion'',N''intentos''),
(N''sgcc_codigo_activacion'',N''consumido''),
(N''sgcc_codigo_activacion'',N''emitido_en''),
(N''sgcc_codigo_activacion'',N''vence_en''),
(N''sgcc_codigo_activacion'',N''id_usuario_emisor''),
(N''sgcc_directorio_tecnm_2026'',N''id_directorio''),
(N''sgcc_directorio_tecnm_2026'',N''nombre_plantel''),
(N''sgcc_directorio_tecnm_2026'',N''entidad_federativa''),
(N''sgcc_directorio_tecnm_2026'',N''region_numero''),
(N''sgcc_evento_asistencia'',N''id_asistencia_evento''),
(N''sgcc_evento_asistencia'',N''id_evento''),
(N''sgcc_evento_asistencia'',N''id_estudiante''),
(N''sgcc_evento_asistencia'',N''id_usuario_docente''),
(N''sgcc_evento_asistencia'',N''metodo''),
(N''sgcc_evento_asistencia'',N''fecha_confirmacion''),
(N''sgcc_invitacion_excepcional'',N''id_estudiante''),
(N''sgcc_invitacion_excepcional'',N''id_usuario''),
(N''sgcc_invitacion_excepcional'',N''correo''),
(N''sgcc_invitacion_excepcional'',N''telefono''),
(N''sgcc_invitacion_excepcional'',N''hash_token''),
(N''sgcc_invitacion_excepcional'',N''hash_correo''),
(N''sgcc_invitacion_excepcional'',N''hash_sms''),
(N''sgcc_invitacion_excepcional'',N''intentos_correo''),
(N''sgcc_invitacion_excepcional'',N''intentos_sms''),
(N''sgcc_invitacion_excepcional'',N''vence''),
(N''sgcc_invitacion_excepcional'',N''completado''),
(N''sgcc_invitacion_excepcional'',N''creado''),
(N''sgcc_invitacion_excepcional'',N''ultimo_envio''),
(N''sgcc_notificacion'',N''id_notificacion''),
(N''sgcc_notificacion'',N''id_estudiante''),
(N''sgcc_notificacion'',N''id_grupo''),
(N''sgcc_notificacion'',N''tipo''),
(N''sgcc_notificacion'',N''mensaje''),
(N''sgcc_notificacion'',N''leida''),
(N''sgcc_notificacion'',N''fecha_creacion''),
(N''sgcc_notificacion'',N''id_evento''),
(N''sgcc_padron_aspirante'',N''matricula''),
(N''sgcc_padron_aspirante'',N''nombres''),
(N''sgcc_padron_aspirante'',N''apellido_paterno''),
(N''sgcc_padron_aspirante'',N''apellido_materno''),
(N''sgcc_padron_aspirante'',N''correo_autorizado''),
(N''sgcc_padron_aspirante'',N''clave_carrera''),
(N''sgcc_padron_aspirante'',N''codigo_genero''),
(N''sgcc_padron_aspirante'',N''semestre_actual''),
(N''sgcc_padron_aspirante'',N''id_turno''),
(N''sgcc_padron_aspirante'',N''id_periodo_ingreso''),
(N''sgcc_padron_aspirante'',N''habilitado''),
(N''sgcc_padron_aspirante'',N''id_estudiante''),
(N''sgcc_padron_aspirante'',N''autorizado_por''),
(N''sgcc_padron_aspirante'',N''autorizado_en''),
(N''sgcc_padron_aspirante'',N''utilizado_en''),
(N''sgcc_permiso_usuario'',N''id_usuario''),
(N''sgcc_permiso_usuario'',N''recurso''),
(N''sgcc_permiso_usuario'',N''accion''),
(N''sgcc_permiso_usuario'',N''permitido''),
(N''sgcc_permiso_usuario'',N''actualizado_por''),
(N''sgcc_permiso_usuario'',N''actualizado_en''),
(N''sgcc_plantel_destino'',N''id_plantel''),
(N''sgcc_plantel_destino'',N''nombre_plantel''),
(N''sgcc_plantel_destino'',N''entidad_federativa''),
(N''sgcc_plantel_destino'',N''municipio''),
(N''sgcc_plantel_destino'',N''tipo_plantel''),
(N''sgcc_plantel_destino'',N''activo''),
(N''sgcc_plantel_destino'',N''fecha_registro''),
(N''sgcc_plantel_destino'',N''localidad''),
(N''sgcc_revision_constancia_historica'',N''id_revision''),
(N''sgcc_revision_constancia_historica'',N''id_constancia''),
(N''sgcc_revision_constancia_historica'',N''id_inscripcion''),
(N''sgcc_revision_constancia_historica'',N''id_usuario_autorizo''),
(N''sgcc_revision_constancia_historica'',N''referencia_evidencia''),
(N''sgcc_revision_constancia_historica'',N''justificacion''),
(N''sgcc_revision_constancia_historica'',N''fecha_autorizacion''),
(N''sgcc_revision_constancia_historica'',N''id_usuario_emision''),
(N''sgcc_revision_constancia_historica'',N''fecha_emision''),
(N''sgcc_telefono_pendiente'',N''id_usuario''),
(N''sgcc_telefono_pendiente'',N''telefono_nuevo''),
(N''sgcc_telefono_pendiente'',N''hash_sms''),
(N''sgcc_telefono_pendiente'',N''intentos''),
(N''sgcc_telefono_pendiente'',N''vence''),
(N''sgcc_telefono_pendiente'',N''solicitado''),
(N''sgcc_telefono_verificado'',N''id_usuario''),
(N''sgcc_telefono_verificado'',N''telefono''),
(N''sgcc_telefono_verificado'',N''confirmado''),
(N''sgcc_token_recuperacion'',N''id_token''),
(N''sgcc_token_recuperacion'',N''id_usuario''),
(N''sgcc_token_recuperacion'',N''tipo''),
(N''sgcc_token_recuperacion'',N''token_hash''),
(N''sgcc_token_recuperacion'',N''creado''),
(N''sgcc_token_recuperacion'',N''expira''),
(N''sgcc_token_recuperacion'',N''usado''),
(N''sgcc_token_recuperacion'',N''intentos''),
(N''sgcc_token_recuperacion'',N''ip_solicitud''),
(N''sgcc_usuario_recuperacion'',N''id_usuario''),
(N''sgcc_usuario_recuperacion'',N''correo''),
(N''sgcc_usuario_recuperacion'',N''metodo''),
(N''sgcc_usuario_recuperacion'',N''verificado''),
(N''sgcc_usuario_recuperacion'',N''version_credencial''),
(N''sgcc_usuario_recuperacion'',N''fecha_actualizacion''),
(N''sgcc_ventana_activacion'',N''id_ventana''),
(N''sgcc_ventana_activacion'',N''habilitado''),
(N''sgcc_ventana_activacion'',N''fecha_inicio''),
(N''sgcc_ventana_activacion'',N''fecha_fin''),
(N''sgcc_ventana_activacion'',N''id_usuario_modifico''),
(N''sgcc_ventana_activacion'',N''actualizado_en''),
(N''sgcc_ventana_activacion'',N''cierre_confirmado_en''),
(N''solicitud_cambio'',N''id_solicitud''),
(N''solicitud_cambio'',N''id_inscripcion''),
(N''solicitud_cambio'',N''id_grupo_nuevo''),
(N''solicitud_cambio'',N''motivo''),
(N''solicitud_cambio'',N''fecha_solicitud''),
(N''solicitud_cambio'',N''estado_solicitud''),
(N''solicitud_cambio'',N''respuesta''),
(N''solicitud_cambio'',N''id_usuario_resuelve''),
(N''solicitud_cambio'',N''fecha_resolucion''),
(N''tipo_articulo'',N''id_tipo_articulo''),
(N''tipo_articulo'',N''nombre_tipo''),
(N''tipo_incidencia'',N''id_tipo_incidencia''),
(N''tipo_incidencia'',N''nombre_tipo''),
(N''turno'',N''id_turno''),
(N''turno'',N''nombre_turno''),
(N''turno'',N''hora_inicio''),
(N''turno'',N''hora_fin''),
(N''turno'',N''turno_activo''),
(N''usuario'',N''id_usuario''),
(N''usuario'',N''id_rol''),
(N''usuario'',N''usuario_login''),
(N''usuario'',N''contrasena_hash''),
(N''usuario'',N''requiere_cambio_contrasena''),
(N''usuario'',N''usuario_activo''),
(N''usuario'',N''fecha_creacion''),
(N''usuario'',N''ultimo_acceso''),
(N''validacion_departamento'',N''id_validacion''),
(N''validacion_departamento'',N''id_inscripcion''),
(N''validacion_departamento'',N''resultado''),
(N''validacion_departamento'',N''observaciones''),
(N''validacion_departamento'',N''id_usuario''),
(N''validacion_departamento'',N''fecha_validacion''),
(N''grupo'',N''cupo_liberado''),
(N''inscripcion'',N''motivo_baja''),
(N''inscripcion'',N''fecha_acreditacion''),
(N''inscripcion'',N''id_usuario_acreditacion''),
(N''auditoria'',N''actor_login''),
(N''auditoria'',N''actor_rol''),
(N''sgcc_asignacion_no_control'',N''reintentar_desde''),
(N''sgcc_asignacion_no_control_libre'',N''reintentar_desde''),
(N''sgcc_telefono_pendiente'',N''estado_envio''),
(N''sgcc_telefono_pendiente'',N''proveedor_sid'')
) v(t,c) WHERE COL_LENGTH(N''dbo.''+v.t,v.c) IS NULL;
IF EXISTS(SELECT 1 FROM @Faltantes) BEGIN SELECT * FROM @Faltantes; THROW 52982,N''Faltan columnas conocidas del contrato de la aplicación.'',1; END;
IF EXISTS(SELECT 1 FROM dbo.estudiante) OR EXISTS(SELECT 1 FROM dbo.inscripcion) OR EXISTS(SELECT 1 FROM dbo.grupo) OR EXISTS(SELECT 1 FROM dbo.empleado) OR EXISTS(SELECT 1 FROM dbo.periodo) OR EXISTS(SELECT 1 FROM dbo.sgcc_padron_aspirante) OR (SELECT COUNT(*) FROM dbo.usuario)<>1 THROW 52983,N''La base limpia contiene datos operativos inesperados.'',1;
IF EXISTS(SELECT 1 FROM dbo.sgcc_ventana_activacion WHERE habilitado<>0) THROW 52984,N''La ventana de inscripción debe comenzar cerrada.'',1;
IF EXISTS(SELECT 1 FROM sys.foreign_keys WHERE is_disabled=1 OR is_not_trusted=1) OR EXISTS(SELECT 1 FROM sys.check_constraints WHERE is_disabled=1 OR is_not_trusted=1) THROW 52985,N''Hay restricciones sin validar.'',1;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 SET @fase=N'Comprobar las 73 tablas del esquema antes de consultar datos';
 SET @sql=N'DECLARE @faltantes TABLE(tabla sysname);
 INSERT @faltantes SELECT v.t FROM (VALUES
 (N''actividad''),
 (N''actividad_evaluable_departamento''),
 (N''actividad_extraescolar''),
 (N''asistencia''),
 (N''auditoria''),
 (N''calificacion''),
 (N''calificacion_tarea''),
 (N''carrera''),
 (N''categoria_actividad''),
 (N''causa_abandono''),
 (N''constancia''),
 (N''dia_semana''),
 (N''empleado''),
 (N''estado_articulo''),
 (N''estado_estudiante''),
 (N''estudiante''),
 (N''evaluacion_departamento''),
 (N''evento_departamento''),
 (N''genero_catalogo''),
 (N''grupo''),
 (N''historial_estado_estudiante''),
 (N''horario_academico''),
 (N''horarioGrupo''),
 (N''incidencia''),
 (N''inscripcion''),
 (N''inventario_articulo''),
 (N''inventario_detalle''),
 (N''inventario_devolucion''),
 (N''inventario_movimiento''),
 (N''inventario_prestamo''),
 (N''inventario_solicitud_devolucion''),
 (N''inventario_solicitud_prestamo''),
 (N''lugar''),
 (N''medida_estudiante''),
 (N''parametro_sistema''),
 (N''periodo''),
 (N''registro_abandono''),
 (N''reporte''),
 (N''rol''),
 (N''rubrica_departamento''),
 (N''sgcc_ajuste_sesion''),
 (N''sgcc_asignacion_no_control''),
 (N''sgcc_asignacion_no_control_libre''),
 (N''sgcc_autoregistro_codigo''),
 (N''sgcc_autoregistro_libre''),
 (N''sgcc_autoregistro_limite_ip''),
 (N''sgcc_aviso_horario''),
 (N''sgcc_aviso_horario_docente''),
 (N''sgcc_codigo_activacion''),
 (N''sgcc_credito_evidencia''),
 (N''sgcc_credito_extraescolar''),
 (N''sgcc_directorio_tecnm_2026''),
 (N''sgcc_evento_asistencia''),
 (N''sgcc_invitacion_excepcional''),
 (N''sgcc_login_limite''),
 (N''sgcc_notificacion''),
 (N''sgcc_padron_aspirante''),
 (N''sgcc_permiso_usuario''),
 (N''sgcc_plantel_destino''),
 (N''sgcc_regla_credito''),
 (N''sgcc_revision_constancia_historica''),
 (N''sgcc_telefono_cuota''),
 (N''sgcc_telefono_pendiente''),
 (N''sgcc_telefono_verificado''),
 (N''sgcc_token_recuperacion''),
 (N''sgcc_usuario_recuperacion''),
 (N''sgcc_ventana_activacion''),
 (N''solicitud_cambio''),
 (N''tipo_articulo''),
 (N''tipo_incidencia''),
 (N''turno''),
 (N''usuario''),
 (N''validacion_departamento'')
 ) v(t) WHERE OBJECT_ID(N''dbo.''+QUOTENAME(v.t),N''U'') IS NULL;
 IF EXISTS(SELECT 1 FROM @faltantes)
 BEGIN
   SELECT tabla AS TablaFaltante FROM @faltantes ORDER BY tabla;
   THROW 52996,N''La candidata está incompleta. No se puede activar ni reutilizar; revise el error de creación original.'',1;
 END;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 SET @fase=N'Verificación de entrega sin datos de prueba';
 SET @sql=N'-- Revisar todos los objetos de datos, no solo los seis grupos de prueba.
DECLARE @tabla sysname,@esquema sysname,@consulta nvarchar(max),@cantidad bigint;
DECLARE @resultado TABLE(tabla nvarchar(260),filas bigint);
DECLARE c_entrega CURSOR LOCAL FAST_FORWARD FOR
 SELECT SCHEMA_NAME(schema_id),name FROM sys.tables WHERE is_ms_shipped=0;
OPEN c_entrega; FETCH NEXT FROM c_entrega INTO @esquema,@tabla;
WHILE @@FETCH_STATUS=0
BEGIN
 SET @consulta=N''SELECT @n=COUNT_BIG(*) FROM ''+QUOTENAME(@esquema)+N''.''+QUOTENAME(@tabla);
 EXEC sys.sp_executesql @consulta,N''@n bigint OUTPUT'',@n=@cantidad OUTPUT;
 INSERT @resultado VALUES(@esquema+N''.''+@tabla,@cantidad);
 FETCH NEXT FROM c_entrega INTO @esquema,@tabla;
END;
CLOSE c_entrega; DEALLOCATE c_entrega;
SELECT tabla,filas FROM @resultado ORDER BY tabla;
IF EXISTS(SELECT 1 FROM @resultado WHERE filas<>0 AND tabla NOT IN (N''dbo.rol'',N''dbo.carrera'',N''dbo.categoria_actividad'',N''dbo.causa_abandono'',N''dbo.dia_semana'',N''dbo.estado_articulo'',N''dbo.estado_estudiante'',N''dbo.genero_catalogo'',N''dbo.parametro_sistema'',N''dbo.tipo_articulo'',N''dbo.tipo_incidencia'',N''dbo.turno'',N''dbo.actividad_extraescolar'',N''dbo.sgcc_directorio_tecnm_2026'',N''dbo.sgcc_regla_credito'',N''dbo.sgcc_ventana_activacion'',N''dbo.usuario'',N''dbo.auditoria''))
 THROW 52986,N''Hay datos inesperados fuera de los catálogos iniciales. Se revierte la instalación.'',1;
IF (SELECT COUNT(*) FROM dbo.usuario)<>1 OR NOT EXISTS(SELECT 1 FROM dbo.usuario WHERE usuario_login=N''admin.inicial'' AND requiere_cambio_contrasena=1 AND usuario_activo=1)
 THROW 52987,N''Administrador inicial incorrecto.'',1;
IF EXISTS(SELECT 1 FROM sys.foreign_keys WHERE is_disabled=1 OR is_not_trusted=1) OR EXISTS(SELECT 1 FROM sys.check_constraints WHERE is_disabled=1 OR is_not_trusted=1)
 THROW 52988,N''Restricciones no validadas.'',1;
IF OBJECT_ID(N''dbo.sgcc_sesion_vigente'',N''V'') IS NULL OR OBJECT_ID(N''dbo.TR_sgcc_asistencia_sesion_ui5'',N''TR'') IS NULL
 THROW 52989,N''Faltan objetos UI5.'',1;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 SET @fase=N'Contrato HealthService UI11';
 SET @sql=N'DECLARE @listo int;
SELECT @listo=CASE WHEN OBJECT_ID(N''dbo.sgcc_regla_credito'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_credito_extraescolar'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_credito_evidencia'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_padron_aspirante'',N''U'') IS NOT NULL
             AND COL_LENGTH(N''dbo.grupo'',N''cupo_liberado'') IS NOT NULL
             AND COL_LENGTH(N''dbo.periodo'',N''fecha_cierre_inscripcion'') IS NOT NULL
             AND COL_LENGTH(N''dbo.periodo'',N''fecha_limite_calificaciones'') IS NOT NULL
             AND COL_LENGTH(N''dbo.periodo'',N''cupo_liberado_inicial'') IS NOT NULL
             AND COL_LENGTH(N''dbo.sgcc_ventana_activacion'',N''cierre_confirmado_en'') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_cupos_liberados_v20313'') AND parent_id=OBJECT_ID(N''dbo.inscripcion'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_grupo_cupos_liberados_v20313'') AND parent_id=OBJECT_ID(N''dbo.grupo'') AND is_disabled=0)
             AND OBJECT_ID(N''dbo.sgcc_autoregistro_codigo'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_ventana_activacion'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_autoregistro_limite_ip'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_usuario_recuperacion'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_token_recuperacion'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_invitacion_excepcional'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_telefono_verificado'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_codigo_activacion'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_permiso_usuario'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_revision_constancia_historica'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_notificacion'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_ajuste_sesion'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_aviso_horario'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_aviso_horario_docente'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_sesion_vigente'',N''V'') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_asistencia_sesion_ui5'') AND is_disabled=0)
             AND OBJECT_ID(N''dbo.sgcc_login_limite'',N''U'') IS NOT NULL
             AND OBJECT_ID(N''dbo.sgcc_telefono_pendiente'',N''U'') IS NOT NULL
             AND COL_LENGTH(N''dbo.sgcc_telefono_pendiente'',N''id_usuario'') IS NOT NULL
             AND COL_LENGTH(N''dbo.sgcc_telefono_pendiente'',N''telefono_nuevo'') IS NOT NULL
             AND COL_LENGTH(N''dbo.sgcc_telefono_pendiente'',N''hash_sms'') IS NOT NULL
             AND COL_LENGTH(N''dbo.sgcc_telefono_pendiente'',N''intentos'') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''dbo.sgcc_telefono_pendiente'') AND c.name=N''proveedor_sid'' AND t.name=N''varchar'' AND c.max_length=34 AND c.is_nullable=1)
             AND COL_LENGTH(N''dbo.sgcc_telefono_pendiente'',N''vence'') IS NOT NULL
             AND COL_LENGTH(N''dbo.sgcc_telefono_pendiente'',N''solicitado'') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''dbo.sgcc_telefono_pendiente'') AND c.name=N''estado_envio'' AND t.name=N''nvarchar'' AND c.max_length=24 AND c.is_nullable=1)
             AND EXISTS(SELECT 1 FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N''dbo.sgcc_telefono_pendiente'') AND name=N''CK_sgcc_sms_estado_v20309'' AND is_disabled=0 AND is_not_trusted=0)
             AND EXISTS(SELECT 1 FROM sys.foreign_keys f JOIN sys.foreign_key_columns k ON k.constraint_object_id=f.object_id WHERE f.name=N''FK_sgcc_acreditacion_actor_v20310'' AND f.parent_object_id=OBJECT_ID(N''dbo.inscripcion'') AND f.referenced_object_id=OBJECT_ID(N''dbo.usuario'') AND f.is_disabled=0 AND f.is_not_trusted=0 AND f.delete_referential_action=0 AND f.update_referential_action=0 AND COL_NAME(k.parent_object_id,k.parent_column_id)=N''id_usuario_acreditacion'' AND COL_NAME(k.referenced_object_id,k.referenced_column_id)=N''id_usuario'')
             AND COL_LENGTH(N''dbo.sgcc_regla_credito'',N''id'') IS NOT NULL
             AND COL_LENGTH(N''dbo.sgcc_regla_credito'',N''misma_disciplina'') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_regla_credito_singleton_v20309'') AND parent_id=OBJECT_ID(N''dbo.sgcc_regla_credito'') AND is_disabled=0)
             AND OBJECT_ID(N''dbo.sgcc_telefono_cuota'',N''U'') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_metadatos_acreditacion_v20308'') AND parent_id=OBJECT_ID(N''dbo.inscripcion'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_validacion_unica_v20308'') AND parent_id=OBJECT_ID(N''dbo.validacion_departamento'') AND is_disabled=0)
             AND NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id IN(OBJECT_ID(N''dbo.sgcc_asignacion_no_control''),OBJECT_ID(N''dbo.sgcc_asignacion_no_control_libre'')) AND c.name=N''reintentar_desde'' AND (t.name<>N''datetime2'' OR c.is_nullable<>1))
             AND COL_LENGTH(N''dbo.sgcc_asignacion_no_control'',N''reintentar_desde'') IS NOT NULL
             AND (OBJECT_ID(N''dbo.sgcc_asignacion_no_control_libre'',N''U'') IS NULL OR COL_LENGTH(N''dbo.sgcc_asignacion_no_control_libre'',N''reintentar_desde'') IS NOT NULL)
             AND NOT EXISTS(SELECT 1 FROM (VALUES (N''id_usuario'',N''int'',0),(N''fallidos'',N''int'',0),(N''bloqueado_hasta'',N''datetime2'',1),(N''caduca'',N''datetime2'',0)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''dbo.sgcc_login_limite'') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo)) AND EXISTS(SELECT 1 FROM sys.indexes ix JOIN sys.index_columns ic ON ic.object_id=ix.object_id AND ic.index_id=ix.index_id JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ix.object_id=OBJECT_ID(N''dbo.sgcc_login_limite'') AND ix.is_primary_key=1 AND ix.is_disabled=0 AND ic.key_ordinal=1 AND c.name=N''id_usuario'' AND (SELECT COUNT(*) FROM sys.index_columns k WHERE k.object_id=ix.object_id AND k.index_id=ix.index_id AND k.key_ordinal>0)=1)
             AND NOT EXISTS(SELECT 1 FROM (VALUES (N''id_usuario'',N''int'',0),(N''dia'',N''date'',0),(N''envios'',N''int'',0),(N''ultimo'',N''datetime2'',0)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''dbo.sgcc_telefono_cuota'') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo)) AND EXISTS(SELECT 1 FROM sys.indexes ix JOIN sys.index_columns ic ON ic.object_id=ix.object_id AND ic.index_id=ix.index_id JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ix.object_id=OBJECT_ID(N''dbo.sgcc_telefono_cuota'') AND ix.is_primary_key=1 AND ix.is_disabled=0 AND ic.key_ordinal=1 AND c.name=N''id_usuario'' AND (SELECT COUNT(*) FROM sys.index_columns k WHERE k.object_id=ix.object_id AND k.index_id=ix.index_id AND k.key_ordinal>0)=1)
             AND NOT EXISTS(SELECT 1 FROM (VALUES (N''fecha_acreditacion'',N''datetime2'',1),(N''id_usuario_acreditacion'',N''int'',1)) v(nombre,tipo,nulo) WHERE NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON t.user_type_id=c.user_type_id WHERE c.object_id=OBJECT_ID(N''dbo.inscripcion'') AND c.name=v.nombre AND t.name=v.tipo AND c.is_nullable=v.nulo))
             AND COL_LENGTH(N''dbo.auditoria'',N''actor_login'') IS NOT NULL AND COL_LENGTH(N''dbo.auditoria'',N''actor_rol'') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_revocar_desafios_v20306'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_auditoria_actor_v20306'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.indexes ix WHERE ix.object_id=OBJECT_ID(N''dbo.inventario_solicitud_prestamo'')
 AND ix.name=N''UX_sgcc_solicitud_pendiente_v20306'' AND ix.is_unique=1 AND ix.is_disabled=0 AND ix.is_hypothetical=0 AND ix.has_filter=1
 AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal>0)=2
 AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=1 AND c.name=N''id_empleado'')
 AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=2 AND c.name=N''id_articulo'')
 AND UPPER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(ix.filter_definition,N''['',N''''),N'']'',N''''),N''('',N''''),N'')'',N''''),N'' '',N''''))=N''ESTADO_SOLICITUD=N''''PENDIENTE'''''')
             AND COL_LENGTH(N''dbo.inscripcion'',N''motivo_baja'') IS NOT NULL
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_validado_calificacion_v30'') AND parent_id=OBJECT_ID(N''dbo.calificacion'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_validado_tarea_v30'') AND parent_id=OBJECT_ID(N''dbo.calificacion_tarea'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_validado_asistencia_v30'') AND parent_id=OBJECT_ID(N''dbo.asistencia'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_identidad_inscripcion_v20311'') AND parent_id=OBJECT_ID(N''dbo.inscripcion'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_docente_grupo_v20311'') AND parent_id=OBJECT_ID(N''dbo.grupo'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_validado_inscripcion_v30'') AND parent_id=OBJECT_ID(N''dbo.inscripcion'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_validado_evaluacion_v30'') AND parent_id=OBJECT_ID(N''dbo.evaluacion_departamento'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_credito_proteger_inscripcion'') AND parent_id=OBJECT_ID(N''dbo.inscripcion'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_credito_proteger_calificacion'') AND parent_id=OBJECT_ID(N''dbo.calificacion'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_credito_comprobar_evidencia'') AND parent_id=OBJECT_ID(N''dbo.sgcc_credito_evidencia'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_credito_evidencia_inmutable'') AND parent_id=OBJECT_ID(N''dbo.sgcc_credito_evidencia'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_credito_libro_inmutable'') AND parent_id=OBJECT_ID(N''dbo.sgcc_credito_extraescolar'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_grupo_identidad_v29'') AND parent_id=OBJECT_ID(N''dbo.grupo'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_inscripcion_integridad_v29'') AND parent_id=OBJECT_ID(N''dbo.inscripcion'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_credito_proteger_asistencia'') AND parent_id=OBJECT_ID(N''dbo.asistencia'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_credito_proteger_tarea'') AND parent_id=OBJECT_ID(N''dbo.calificacion_tarea'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_credito_proteger_evaluacion'') AND parent_id=OBJECT_ID(N''dbo.evaluacion_departamento'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_credito_proteger_constancia'') AND parent_id=OBJECT_ID(N''dbo.constancia'') AND is_disabled=0)
             AND EXISTS(SELECT 1 FROM sys.indexes ix WHERE ix.object_id=OBJECT_ID(N''dbo.inscripcion'')
      AND ix.name=N''UX_sgcc_inscripcion_periodo_v29'' AND ix.is_unique=1 AND ix.is_disabled=0 AND ix.has_filter=1
      AND (SELECT COUNT(*) FROM sys.index_columns ic WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal>0)=2
      AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
        WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=1 AND c.name=N''id_estudiante'')
      AND EXISTS(SELECT 1 FROM sys.index_columns ic JOIN sys.columns c ON c.object_id=ic.object_id AND c.column_id=ic.column_id
        WHERE ic.object_id=ix.object_id AND ic.index_id=ix.index_id AND ic.key_ordinal=2 AND c.name=N''id_periodo'')
      AND UPPER(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(ix.filter_definition,N''['',N''''),N'']'',N''''),N''('',N''''),N'')'',N''''),N'' '',N''''))
        IN (N''ESTADO_INSCRIPCION<>N''''CANCELADA''''ANDESTADO_INSCRIPCION<>N''''RECHAZADA'''''',N''ESTADO_INSCRIPCION<>N''''RECHAZADA''''ANDESTADO_INSCRIPCION<>N''''CANCELADA''''''))
             THEN 1 ELSE 0 END;
IF ISNULL(@listo,0)<>1 THROW 52990,N''No cumple el contrato de HealthService UI11. No se puede activar.'',1;
IF (SELECT COUNT(*) FROM dbo.sgcc_regla_credito WHERE id=1 AND misma_disciplina IS NOT NULL)<>1 OR (SELECT COUNT(*) FROM dbo.sgcc_regla_credito)<>1 THROW 52991,N''Regla de crédito ausente o ambigua.'',1;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Comprobación final adicional: catálogos y objetos de la instalación independiente.
 SET @fase=N'Comprobar catálogos, SMS y ventana cerrada';
 SET @sql=N'
 IF DB_NAME()<>N''SGCC_BD'' THROW 52998,N''Contexto incorrecto.'',1;
 IF (SELECT COUNT(*) FROM sys.tables WHERE is_ms_shipped=0)<>73 THROW 52998,N''Número de tablas inesperado.'',1;
 IF (SELECT COUNT(*) FROM dbo.genero_catalogo)<>16 OR (SELECT COUNT(*) FROM dbo.carrera)<>14
 OR (SELECT COUNT(*) FROM dbo.sgcc_directorio_tecnm_2026)<>225 OR (SELECT COUNT(*) FROM dbo.rol)<>5
 OR (SELECT COUNT(*) FROM dbo.categoria_actividad)<>4 OR (SELECT COUNT(*) FROM dbo.turno)<>2
 OR (SELECT COUNT(*) FROM dbo.actividad_extraescolar)<>3
 THROW 52998,N''Falta un catálogo inicial incluido en este instalador.'',1;
 IF (SELECT COUNT(*) FROM dbo.sgcc_ventana_activacion WHERE id_ventana=1 AND habilitado=0)<>1
 THROW 52984,N''La ventana debe permanecer cerrada.'',1;
 IF NOT EXISTS(SELECT 1 FROM sys.columns c JOIN sys.types t ON c.user_type_id=t.user_type_id
 WHERE c.object_id=OBJECT_ID(N''dbo.sgcc_autoregistro_libre'') AND c.name=N''intentos_sms'' AND t.name=N''tinyint'' AND c.is_nullable=0 AND c.default_object_id<>0)
 OR COL_LENGTH(N''dbo.sgcc_autoregistro_libre'',N''telefono'') IS NULL
 OR COL_LENGTH(N''dbo.sgcc_autoregistro_libre'',N''codigo_sms_hmac'') IS NULL
 OR NOT EXISTS(SELECT 1 FROM sys.check_constraints WHERE name=N''CK_sgcc_libre_intentos_sms'' AND parent_object_id=OBJECT_ID(N''dbo.sgcc_autoregistro_libre'') AND is_disabled=0 AND is_not_trusted=0)
 THROW 52997,N''Faltan campos o restricción SMS.'',1;
 IF EXISTS(SELECT 1 FROM sys.triggers WHERE parent_class=1 AND is_disabled=1) THROW 52998,N''Existen triggers deshabilitados.'',1;
 EXEC sys.sp_addextendedproperty @name=N''SGCC_Instalacion_Independiente'',@value=N''20.30.13-UI13.25'';
 SELECT (SELECT COUNT(*) FROM dbo.genero_catalogo) AS Generos,(SELECT COUNT(*) FROM dbo.carrera) AS Carreras,
 (SELECT COUNT(*) FROM dbo.sgcc_directorio_tecnm_2026) AS Tecnologicos,(SELECT COUNT(*) FROM dbo.rol) AS Roles,
 (SELECT COUNT(*) FROM dbo.categoria_actividad) AS Categorias,(SELECT COUNT(*) FROM dbo.turno) AS Turnos,
 (SELECT COUNT(*) FROM dbo.actividad_extraescolar) AS TiposActividad;
 ';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;
 SET @fase=N'UI13.24 | Sesiones conjuntas';
 SET @sql=N'CREATE OR ALTER TRIGGER dbo.TR_sgcc_sesion_conjunta_ui1324 ON dbo.grupo AFTER INSERT,UPDATE AS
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
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- UI13.25 | Unicidad por tipo
 SET @fase=N'UI13.25 | Unicidad por tipo';
 SET @sql=N'IF EXISTS(SELECT 1 FROM dbo.grupo GROUP BY id_actividad,id_periodo,tipo_grupo,nombre_grupo HAVING COUNT(*)>1) THROW 51002,N''Existen nombres duplicados dentro de un mismo tipo.'',1;
CREATE UNIQUE INDEX UX_sgcc_grupo_nombre_tipo_ui1325 ON dbo.grupo(id_actividad,id_periodo,tipo_grupo,nombre_grupo);';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Datos | Cuentas existentes
 SET @fase=N'Datos | Cuentas existentes';
 SET @sql=N'IF (SELECT COUNT(*) FROM dbo.usuario)<>1 OR NOT EXISTS(SELECT 1 FROM dbo.usuario WHERE id_usuario=1 AND usuario_login=N''admin.inicial'') THROW 52987,N''Administrador inicial inesperado.'',1;
UPDATE dbo.usuario SET [id_rol]=4, [usuario_login]=N''admin'', [contrasena_hash]=N''$2a$10$ioTdW5SIer2VVblN1FdbFemdVDwqLZK2ojs5XigbjOdCGBKFCy1pa'', [requiere_cambio_contrasena]=0, [usuario_activo]=1, [fecha_creacion]=CAST(N''2026-11-25T22:03:50.0000000'' AS DateTime2), [ultimo_acceso]=CAST(N''2026-11-26T18:25:07.0000000'' AS DateTime2) WHERE id_usuario=1;
SET IDENTITY_INSERT dbo.[usuario] ON;
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (2, 1, N''jefe.depto'', N''$2a$10$4Ra3gUgzuwTmI7vIQGyDEuoGl/1i92kywfaikgeTOrhFoNH1dypQK'', 0, 1, CAST(N''2026-11-25T22:05:58.0000000'' AS DateTime2), CAST(N''2026-11-27T15:41:43.0000000'' AS DateTime2));
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (3, 5, N''secretaria'', N''$2a$10$YjUxy1zs6LOOeqshU18X3egkadANx0ak6GikFLRMP.lg.3NtIgpE.'', 0, 1, CAST(N''2026-11-25T23:44:41.0000000'' AS DateTime2), CAST(N''2026-11-25T23:44:54.0000000'' AS DateTime2));
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (4, 2, N''juan.vanegas'', N''$2a$10$geDgkYfmeYX50OupYP/bz.SYhj44cs0dZx5aVD/9ZADFOoETUxMjS'', 0, 1, CAST(N''2026-11-26T18:25:50.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (5, 2, N''edwin.matu'', N''$2a$10$jlIvywjxvy/pHk5Tf080vuVyLc7uQ2TIiV333Ir3DGrmrlfiFKGGa'', 0, 1, CAST(N''2026-11-26T18:26:41.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (6, 2, N''jesus.gonzalez'', N''$2a$10$CH2l8Fzxtd4oscR3mxsCBeLnj3g4aBM3WCP/RhM6FFhhAUGdtjANG'', 0, 1, CAST(N''2026-11-26T18:28:05.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (7, 2, N''rafael.camara'', N''$2a$10$6UOuyM8gRvPEeJ2QHZyho.jPL2JNBj7cxHLhSnQkAgqUeeFRsKoVa'', 0, 1, CAST(N''2026-11-26T18:29:34.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (8, 2, N''joaquin.andrade'', N''$2a$10$jyxTCz/NeUxvaLS4U5AiIe1Z.V3Bw188ayUhvT9D4IfnSXk/05HY2'', 0, 1, CAST(N''2026-11-26T18:30:06.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (9, 2, N''hector.pineda'', N''$2a$10$RLS6SZQHCBriLv6xwvkwW.wei7FyxZB/gogMi0h6N.PnxD3ivZ6WW'', 0, 1, CAST(N''2026-11-26T18:30:37.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (10, 2, N''henry.cabrales'', N''$2a$10$FckHLSMbuVYfhMmhlTN6geu2xtdxQbD0FvSe.2iGHZCpsEEdT0bry'', 0, 1, CAST(N''2026-11-26T18:31:31.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (11, 2, N''rocio.lopez'', N''$2a$10$6oyNbzj3.WHpTiORUjAnye8xJe3vuXdXrpZp.KkjUrrKkyZZrTBk.'', 0, 1, CAST(N''2026-11-26T18:32:17.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (12, 2, N''edgar.llanes'', N''$2a$10$FGERNLFp.7hOX6gAiffUhO6mjKlCWzMG/vOW4bA/InEdP7LNh8Dl2'', 0, 1, CAST(N''2026-11-26T18:32:59.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (13, 2, N''daniel.garcia'', N''$2a$10$SqT9/ooufCcx1v3Hooy0/ObB2s6rbjdMpXHZd9J7z4q8aA1MAQOwC'', 0, 1, CAST(N''2026-11-26T18:33:21.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (14, 2, N''carlos.cabrera'', N''$2a$10$YNy9fALU5nIlijgquurDSOhJwWEB3JEcTma/gn/y1fyxgDSTjL78C'', 0, 1, CAST(N''2026-11-26T18:33:48.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (15, 2, N''esteban.magana'', N''$2a$10$UXuPaiMT1nC.JFmdoBXo.OHd3ZZ6Wm9lYD3WJK82N.RTVd3kpzHlS'', 0, 1, CAST(N''2026-11-26T18:34:16.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (16, 2, N''anuar.morales'', N''$2a$10$pnOwVqhvJtv9fgFQBDNUTOg2rzXWRlwXVHT0uWhr9lfwVg9JoeGGu'', 0, 1, CAST(N''2026-11-26T18:34:40.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (17, 2, N''carmelo.mendez'', N''$2a$10$x9JO5sIRfKjmGRyPoSGry.wiyROiYj56HMI7KDQft3DM0ePPr2QBS'', 0, 1, CAST(N''2026-11-26T18:35:07.0000000'' AS DateTime2), NULL);
INSERT [dbo].[usuario] ([id_usuario], [id_rol], [usuario_login], [contrasena_hash], [requiere_cambio_contrasena], [usuario_activo], [fecha_creacion], [ultimo_acceso]) VALUES (18, 2, N''jesus.rodriguez'', N''$2a$10$Ihc6FFdNYQjruBK0RzM/wO1E3DdUJe7QFEu/vNuGFjvH5voctAyxK'', 0, 1, CAST(N''2026-11-26T18:35:36.0000000'' AS DateTime2), NULL);
SET IDENTITY_INSERT dbo.[usuario] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Datos | periodo
 SET @fase=N'Datos | periodo';
 SET @sql=N'SET IDENTITY_INSERT dbo.[periodo] ON;
INSERT [dbo].[periodo] ([id_periodo], [nombre_periodo], [fecha_inicio], [fecha_fin], [fecha_limite_cambios], [periodo_actual], [periodo_activo], [fecha_cierre_inscripcion], [fecha_limite_calificaciones], [cupo_liberado_inicial]) VALUES (1, N''Ago - Dic'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-12-11'' AS Date), 1, 1, CAST(N''2026-11-30'' AS Date), CAST(N''2026-12-15'' AS Date), NULL);
SET IDENTITY_INSERT dbo.[periodo] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Datos | lugar
 SET @fase=N'Datos | lugar';
 SET @sql=N'SET IDENTITY_INSERT dbo.[lugar] ON;
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (1, N''Unidad Deportiva – Pista de Atletismo'', N''Espacio deportivo destinado a la práctica de atletismo, acondicionamiento físico y actividades aeróbicas.'', 100, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (2, N''Unidad Deportiva – Campo de Béisbol (Unidad Deportiva, UD-01)'', N''Campo deportivo destinado a la práctica y entrenamiento de béisbol y sóftbol.'', 40, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (3, N''Unidad Deportiva – Campo de Fútbol (Unidad Deportiva, UD-02)'', N''Espacio deportivo destinado a la práctica, entrenamiento y encuentros de fútbol soccer.'', 50, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (4, N''Unidad Deportiva – Domo (Unidad Deportiva, UD-04)'', N''Instalación deportiva techada destinada a entrenamientos y actividades físicas y deportivas.'', 60, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (5, N''Unidad Deportiva – Cancha de Básquetbol 1 (Unidad Deportiva, UD-05)'', N''Cancha deportiva destinada a la práctica, entrenamiento y encuentros de básquetbol.'', 30, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (6, N''Unidad Deportiva – Cancha de Básquetbol 2 (Unidad Deportiva, UD-06)'', N''Segunda cancha deportiva destinada a la práctica y entrenamiento de básquetbol.'', 30, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (7, N''Unidad Deportiva – Cancha de Vóleibol 1 (Unidad Deportiva, UD-07)'', N''Zona deportiva ubicada dentro del domo de la Unidad Deportiva, destinada a la práctica y entrenamiento de vóleibol.'', 30, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (8, N''Unidad Deportiva – Cancha de Vóleibol 2 (Unidad Deportiva, UD-08)'', N''Segunda zona deportiva ubicada dentro del domo de la Unidad Deportiva, destinada a la práctica y entrenamiento de vóleibol.'', 30, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (9, N''Unidad Deportiva – Estacionamiento (Unidad Deportiva, UD-09)'', N''Área destinada al estacionamiento de vehículos y referencia de acceso por la Avenida de los Cien Metros.'', NULL, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (12, N''Área Cultural – Salón de Ajedrez (Edificio A)'', N''Espacio destinado a la enseñanza y práctica del ajedrez, promoviendo el pensamiento estratégico, la concentración y el razonamiento lógico.'', 30, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (13, N''Área Cultural – Salón de Danza (Edificio A)'', N''Espacio destinado a ensayos, formación artística, expresión corporal y práctica de actividades de danza.'', 30, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (14, N''Área Cultural – Salón de Banda (Edificio A)'', N''Espacio destinado a la preparación, formación y ensayos de la banda de guerra institucional.'', 30, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (15, N''Área Cultural – Salón de Música (Edificio A)'', N''Espacio destinado a la formación musical, práctica instrumental y ensayos de actividades artísticas.'', 25, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (16, N''Área Cultural – Salón de Escolta (Edificio A)'', N''Espacio destinado a la preparación, coordinación y entrenamiento de la escolta institucional.'', 25, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (17, N''Área Cultural – Salón de Pintura (Edificio A)'', N''Espacio destinado al desarrollo de habilidades artísticas, creatividad y expresión visual mediante la pintura.'', 25, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (18, N''Centro de Información – Planta alta (Edificio M)'', N''Espacio ubicado en la planta alta del Centro de Información, destinado al desarrollo de actividades complementarias autorizadas.'', 40, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (19, N''Departamento de Actividades Extraescolares (Edificio D)'', N''Espacio administrativo destinado a la coordinación, organización, gestión y atención de las actividades extraescolares del plantel.'', 10, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
INSERT [dbo].[lugar] ([id_lugar], [nombre_lugar], [descripcion], [capacidad], [lugar_activo], [ambito_espacio], [entidad_federativa], [municipio], [institucion], [direccion_externa], [enlace_mapa], [id_plantel_destino], [localidad]) VALUES (20, N''Domo ITCH – Cancha (Edificio AD)'', N''Espacio deportivo techado del ITCH para básquetbol, vóleibol y otras actividades autorizadas. Cuenta con dos canchas de básquetbol y dos de vóleibol.'', 100, 1, N''Interno'', NULL, NULL, NULL, NULL, NULL, NULL, NULL);
SET IDENTITY_INSERT dbo.[lugar] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Datos | actividad
 SET @fase=N'Datos | actividad';
 SET @sql=N'SET IDENTITY_INSERT dbo.[actividad] ON;
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (1, N''Activación física – Step Aeróbics'', 1, NULL, N''Actividad orientada al acondicionamiento físico mediante ejercicios aeróbicos, coordinación, resistencia cardiovascular y rutinas de step.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (2, N''Ajedrez'', 1, NULL, N''Actividad orientada al desarrollo del pensamiento estratégico, la concentración, el razonamiento lógico y la toma de decisiones mediante la práctica del ajedrez.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (3, N''Básquetbol femenil'', 1, NULL, N''Actividad deportiva enfocada en el aprendizaje y perfeccionamiento de las técnicas del básquetbol, el trabajo en equipo y la condición física.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (4, N''Básquetbol varonil'', 1, NULL, N''Actividad deportiva destinada al desarrollo de habilidades técnicas, tácticas y físicas mediante la práctica del básquetbol.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (5, N''Béisbol'', 1, NULL, N''Actividad deportiva orientada al desarrollo de habilidades de bateo, lanzamiento, recepción, coordinación y trabajo en equipo.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (6, N''Fútbol Soccer femenil'', 1, NULL, N''Actividad deportiva enfocada en el desarrollo de habilidades técnicas y tácticas del fútbol soccer, la resistencia física y el trabajo en equipo.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (7, N''Fútbol Soccer varonil'', 1, NULL, N''Actividad deportiva orientada al aprendizaje y perfeccionamiento del fútbol soccer, fomentando la disciplina, la coordinación y el trabajo colectivo.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (8, N''Karate – Defensa personal'', 1, NULL, N''Actividad enfocada en el aprendizaje de técnicas de karate y defensa personal, promoviendo el autocontrol, la disciplina y el acondicionamiento físico.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (9, N''Sóftbol femenil'', 1, NULL, N''Actividad deportiva orientada al aprendizaje de técnicas de bateo, lanzamiento y recepción propias del sóftbol, fomentando la cooperación y la condición física.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (10, N''Vóleibol femenil'', 1, NULL, N''Actividad deportiva que desarrolla las habilidades de saque, recepción, colocación y remate, promoviendo la coordinación y el trabajo en equipo.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (11, N''Vóleibol varonil'', 1, NULL, N''Actividad deportiva destinada al aprendizaje y perfeccionamiento de las técnicas y estrategias del vóleibol, fortaleciendo la condición física y el trabajo colectivo.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (12, N''Bailes modernos'', 2, NULL, N''Actividad artística que fomenta la expresión corporal, la creatividad, el ritmo y la coordinación mediante el aprendizaje de estilos de baile moderno.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (13, N''Banda de guerra'', 4, NULL, N''Actividad cívica orientada al desarrollo de habilidades musicales y de coordinación mediante la práctica de instrumentos de banda de guerra, fomentando la disciplina y el respeto a los símbolos patrios.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (14, N''Comunicación digital'', 2, NULL, N''Actividad enfocada en el desarrollo de habilidades de comunicación, producción audiovisual, creación de contenido digital y difusión de actividades institucionales.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (15, N''Danza folclórica'', 2, NULL, N''Actividad artística orientada al aprendizaje y difusión de las danzas tradicionales mexicanas, promoviendo la identidad cultural y la expresión corporal.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (16, N''Escolta'', 4, NULL, N''Actividad cívica destinada a la formación y preparación de integrantes de la escolta institucional, fomentando la disciplina, la coordinación y el respeto a los símbolos patrios.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (17, N''Fomento a la lectura'', 3, NULL, N''Actividad orientada al fortalecimiento del hábito de la lectura, la comprensión lectora, el pensamiento crítico y la expresión oral y escrita.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (18, N''Música'', 2, NULL, N''Actividad artística que promueve el aprendizaje musical, la práctica instrumental, la creatividad y la expresión artística mediante ejercicios y ensayos musicales.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
INSERT [dbo].[actividad] ([id_actividad], [nombre_actividad], [id_categoria], [id_actividad_extraescolar], [descripcion_actividad], [creditos], [estado_publicacion]) VALUES (19, N''Pintura'', 2, NULL, N''Actividad artística destinada al desarrollo de la creatividad, la expresión visual y las habilidades plásticas mediante el aprendizaje de diferentes técnicas de pintura.'', CAST(0.50 AS Decimal(5, 2)), N''Publicado'');
SET IDENTITY_INSERT dbo.[actividad] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Datos | empleado
 SET @fase=N'Datos | empleado';
 SET @sql=N'SET IDENTITY_INSERT dbo.[empleado] ON;
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (1, 4, N''90001'', N''Lic.'', N''Juan Luis'', N''Vanegas'', N''Méndez'', N''juan.vanegas@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (2, 5, N''90002'', N''Lic.'', N''Edwin Damián'', N''Matú'', N''Álvarez'', N''edwin.matu@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (3, 6, N''90003'', N''Lic.'', N''Jesús Alfredo'', N''González'', N''Espadas'', N''jesus.gonzalez@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (4, 7, N''90004'', N''Mtro.'', N''Rafael Atocha'', N''Cámara'', N''Ortiz'', N''rafael.camara@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (5, 8, N''90005'', N''Mtro.'', N''Joaquín L'', N''Andrade'', N''Briceño'', N''joaquin.andrade@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (6, 9, N''90006'', N''Mtro.'', N''Héctor Elí'', N''Pineda'', N''Mejía'', N''hector.pineda@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (7, 10, N''90007'', N''Lic.'', N''Henry Alejandro'', N''Cabrales'', N''Medina'', N''henry.cabrales@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (8, 11, N''90008'', NULL, N''Rocío'', N''López'', N''Rivero'', N''rocio.lopez@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (9, 12, N''90009'', NULL, N''Edgar Aurelio'', N''Llanes'', N''Torres'', N''edgar.llanes@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (10, 13, N''90010'', N''Prof.'', N''Daniel Jesús'', N''García'', N''Briceño'', N''daniel.garcia@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (11, 14, N''90011'', N''Lic.'', N''Carlos Adolfo'', N''Cabrera'', N''Alcocer'', N''carlos.cabrera@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (12, 15, N''90012'', N''Mtro.'', N''Esteban'', N''Magaña'', N''Pérez'', N''esteban.magana@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (13, 16, N''90013'', N''Lic.'', N''Anuar Lenín'', N''Morales'', N''Álvarez'', N''anuar.morales@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (14, 17, N''90014'', N''Lic.'', N''Carmelo E'', N''Méndez'', N''Delgado'', N''carmelo.mendez@test.com'', N''9831231234'', N''Activo'');
INSERT [dbo].[empleado] ([id_empleado], [id_usuario], [numero_empleado], [titulo], [nombres], [primerApellido], [segundoApellido], [correoInstitucionalEmpleado], [telefonoEmpleado], [EstadoEmpleado]) VALUES (15, 18, N''90015'', N''Lic.'', N''Jesús'', N''Rodríguez'', N''Portilla'', N''jesus.rodriguez@test.com'', N''9831231234'', N''Activo'');
SET IDENTITY_INSERT dbo.[empleado] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Datos | Configuracion de recuperacion
 SET @fase=N'Datos | Configuracion de recuperacion';
 SET @sql=N'INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (1, N''axlex.g01@gmail.com'', N''CODIGO'', 1, 3, CAST(N''2026-11-26T03:38:04.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (2, N''gtzuctec@gmail.com'', N''CODIGO'', 1, 3, CAST(N''2026-11-26T04:00:26.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (3, N''sgccsecretaria@gmail.com'', N''CODIGO'', 1, 2, CAST(N''2026-11-26T04:45:51.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (4, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:25:50.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (5, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:26:41.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (6, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:28:05.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (7, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:29:34.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (8, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:30:06.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (9, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:30:37.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (10, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:31:31.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (11, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:32:17.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (12, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:32:59.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (13, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:33:21.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (14, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:33:48.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (15, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:34:16.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (16, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:34:40.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (17, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:35:07.0000000'' AS DateTime2));
INSERT [dbo].[sgcc_usuario_recuperacion] ([id_usuario], [correo], [metodo], [verificado], [version_credencial], [fecha_actualizacion]) VALUES (18, N''sgccpruebas@gmail.com'', N''CODIGO'', 0, 1, CAST(N''2026-11-26T23:35:36.0000000'' AS DateTime2));';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Datos | sgcc_regla_credito
 SET @fase=N'Datos | sgcc_regla_credito';
 SET @sql=N'UPDATE dbo.[sgcc_regla_credito] SET [misma_disciplina]=1, [fecha_cambio]=CAST(N''2026-11-26T03:03:48.1661429'' AS DateTime2), [modificado_por]=NULL WHERE [id]=1;
IF @@ROWCOUNT<>1 THROW 52998,N''No se encontró la configuración esperada.'',1;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Datos | sgcc_ventana_activacion
 SET @fase=N'Datos | sgcc_ventana_activacion';
 SET @sql=N'UPDATE dbo.[sgcc_ventana_activacion] SET [habilitado]=0, [fecha_inicio]=CAST(N''2026-11-25'' AS Date), [fecha_fin]=CAST(N''2026-11-25'' AS Date), [id_usuario_modifico]=NULL, [actualizado_en]=CAST(N''2026-11-25T22:03:47.0000000'' AS DateTime2), [cierre_confirmado_en]=NULL WHERE [id_ventana]=1;
IF @@ROWCOUNT<>1 THROW 52998,N''No se encontró la configuración esperada.'',1;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Datos | 36 grupos extraescolares
 SET @fase=N'Datos | 36 grupos extraescolares';
 SET @sql=N'SET IDENTITY_INSERT dbo.[grupo] ON;
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (1, 1, 1, 1, 1, 1, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Juan Luis Vanegas Méndez'', N''Lun 20:00-22:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (2, 1, 1, 1, 1, 1, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Juan Luis Vanegas Méndez'', N''Mié 20:00-22:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (3, 2, 1, 2, 12, 2, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Edwin Damián Matú Álvarez'', N''Vie 11:00-13:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (4, 2, 1, 1, 12, 2, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Edwin Damián Matú Álvarez'', N''Vie 17:00-19:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (5, 3, 1, 1, 20, 3, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Jesús Alfredo González Espadas'', N''Jue 14:00-16:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (6, 6, 1, 1, 3, 5, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Joaquín L Andrade Briceño'', N''Mié 19:00-21:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (7, 7, 1, 1, 3, 5, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Joaquín L Andrade Briceño'', N''Lun 19:00-21:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (8, 7, 1, 1, 3, 5, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Joaquín L Andrade Briceño'', N''Mar 19:00-21:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (9, 7, 1, 2, 3, 5, N''C1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Joaquín L Andrade Briceño'', N''Mié 10:00-12:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (10, 8, 1, 2, 13, 6, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Héctor Elí Pineda Mejía'', N''Vie 07:30-09:30'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (11, 8, 1, 1, 13, 6, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Héctor Elí Pineda Mejía'', N''Vie 15:00-17:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (12, 8, 1, 2, 13, 6, N''C1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Héctor Elí Pineda Mejía'', N''Sáb 08:00-10:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (13, 9, 1, 1, 2, 4, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Rafael Atocha Cámara Ortiz'', N''Lun 18:00-20:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (14, 10, 1, 1, 20, 7, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Henry Alejandro Cabrales Medina'', N''Mar 19:00-21:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (15, 11, 1, 1, 20, 7, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Henry Alejandro Cabrales Medina'', N''Jue 19:00-21:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (16, 12, 1, 1, 13, 8, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Rocío López Rivero'', N''Vie 18:00-20:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (17, 12, 1, 2, 13, 8, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Rocío López Rivero'', N''Sáb 10:00-12:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (18, 13, 1, 2, 14, 9, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Edgar Aurelio Llanes Torres'', N''Sáb 12:00-14:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (19, 14, 1, 2, 15, 10, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Daniel Jesús García Briceño'', N''Sáb 10:00-12:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (20, 15, 1, 2, 13, 11, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Carlos Adolfo Cabrera Alcocer'', N''Mié 10:00-12:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (21, 15, 1, 1, 13, 11, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Carlos Adolfo Cabrera Alcocer'', N''Mié 19:00-21:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (22, 16, 1, 2, 16, 9, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Edgar Aurelio Llanes Torres'', N''Sáb 10:00-12:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (23, 17, 1, 2, 18, 12, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Esteban Magaña Pérez'', N''Mié 13:00-15:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (24, 17, 1, 2, 18, 12, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Esteban Magaña Pérez'', N''Vie 13:00-15:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (25, 18, 1, 2, 15, 13, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Anuar Lenín Morales Álvarez'', N''Mar 13:00-15:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (26, 18, 1, 1, 15, 13, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Anuar Lenín Morales Álvarez'', N''Mar 15:00-17:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (27, 19, 1, 2, 17, 11, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Carlos Adolfo Cabrera Alcocer'', N''Lun 10:00-12:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (28, 19, 1, 1, 17, 11, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Carlos Adolfo Cabrera Alcocer'', N''Lun 19:00-21:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (29, 2, 1, 2, 12, 2, N''C1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Edwin Damián Matú Álvarez'', N''Sáb 11:00-13:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (30, 3, 1, 2, 20, 3, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Jesús Alfredo González Espadas'', N''Vie 12:00-14:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (31, 4, 1, 1, 20, NULL, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', NULL, N''Lun 14:00-16:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (32, 4, 1, 1, 20, NULL, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', NULL, N''Jue 16:00-18:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (33, 4, 1, 2, 20, NULL, N''C1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', NULL, N''Vie 12:00-14:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (34, 5, 1, 1, 2, 4, N''A1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Rafael Atocha Cámara Ortiz'', N''Lun 20:00-22:00'', 20, 0);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (35, 10, 1, 2, 20, 7, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Henry Alejandro Cabrales Medina'', N''Jue 10:00-12:00'', 20, 1);
INSERT [dbo].[grupo] ([id_grupo], [id_actividad], [id_periodo], [id_turno], [id_lugar], [id_empleado], [nombre_grupo], [tipo_grupo], [fecha_inicio], [fecha_fin], [fecha_cierre_inscripcion], [cupo_maximo], [lugares_reservados], [horas_por_dia], [fecha_limite_calificaciones], [estado_grupo], [docente_texto], [horario_texto], [cupo_liberado], [sesion_conjunta]) VALUES (36, 11, 1, 2, 20, 7, N''B1'', N''Extraescolar'', CAST(N''2026-08-24'' AS Date), CAST(N''2026-12-11'' AS Date), CAST(N''2026-11-30'' AS Date), 20, 0, CAST(2.00 AS Decimal(4, 2)), CAST(N''2026-12-15'' AS Date), N''Planeacion'', N''Henry Alejandro Cabrales Medina'', N''Jue 10:00-12:00'', 20, 1);
SET IDENTITY_INSERT dbo.[grupo] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Datos | 36 horarios exactos de la exportacion
 SET @fase=N'Datos | 36 horarios exactos de la exportacion';
 SET @sql=N'SET IDENTITY_INSERT dbo.[horarioGrupo] ON;
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (1, 2, 3, CAST(N''20:00:00'' AS Time), CAST(N''22:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (2, 3, 5, CAST(N''11:00:00'' AS Time), CAST(N''13:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (3, 4, 5, CAST(N''17:00:00'' AS Time), CAST(N''19:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (4, 5, 4, CAST(N''14:00:00'' AS Time), CAST(N''16:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (5, 6, 3, CAST(N''19:00:00'' AS Time), CAST(N''21:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (6, 7, 1, CAST(N''19:00:00'' AS Time), CAST(N''21:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (7, 8, 2, CAST(N''19:00:00'' AS Time), CAST(N''21:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (8, 9, 3, CAST(N''10:00:00'' AS Time), CAST(N''12:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (9, 10, 5, CAST(N''07:30:00'' AS Time), CAST(N''09:30:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (10, 11, 5, CAST(N''15:00:00'' AS Time), CAST(N''17:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (11, 12, 6, CAST(N''08:00:00'' AS Time), CAST(N''10:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (12, 13, 1, CAST(N''18:00:00'' AS Time), CAST(N''20:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (13, 14, 2, CAST(N''19:00:00'' AS Time), CAST(N''21:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (14, 15, 4, CAST(N''19:00:00'' AS Time), CAST(N''21:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (15, 16, 5, CAST(N''18:00:00'' AS Time), CAST(N''20:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (16, 17, 6, CAST(N''10:00:00'' AS Time), CAST(N''12:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (17, 18, 6, CAST(N''12:00:00'' AS Time), CAST(N''14:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (18, 19, 6, CAST(N''10:00:00'' AS Time), CAST(N''12:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (19, 20, 3, CAST(N''10:00:00'' AS Time), CAST(N''12:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (20, 21, 3, CAST(N''19:00:00'' AS Time), CAST(N''21:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (21, 22, 6, CAST(N''10:00:00'' AS Time), CAST(N''12:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (22, 23, 3, CAST(N''13:00:00'' AS Time), CAST(N''15:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (23, 24, 5, CAST(N''13:00:00'' AS Time), CAST(N''15:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (24, 25, 2, CAST(N''13:00:00'' AS Time), CAST(N''15:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (25, 26, 2, CAST(N''15:00:00'' AS Time), CAST(N''17:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (26, 27, 1, CAST(N''10:00:00'' AS Time), CAST(N''12:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (27, 28, 1, CAST(N''19:00:00'' AS Time), CAST(N''21:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (28, 1, 1, CAST(N''20:00:00'' AS Time), CAST(N''22:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (29, 29, 6, CAST(N''11:00:00'' AS Time), CAST(N''13:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (30, 30, 5, CAST(N''12:00:00'' AS Time), CAST(N''14:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (31, 31, 1, CAST(N''14:00:00'' AS Time), CAST(N''16:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (32, 32, 4, CAST(N''16:00:00'' AS Time), CAST(N''18:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (33, 33, 5, CAST(N''12:00:00'' AS Time), CAST(N''14:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (34, 34, 1, CAST(N''20:00:00'' AS Time), CAST(N''22:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (35, 35, 4, CAST(N''10:00:00'' AS Time), CAST(N''12:00:00'' AS Time));
INSERT [dbo].[horarioGrupo] ([id_horario], [id_grupo], [id_dia], [hora_inicio], [hora_fin]) VALUES (36, 36, 4, CAST(N''10:00:00'' AS Time), CAST(N''12:00:00'' AS Time));
SET IDENTITY_INSERT dbo.[horarioGrupo] OFF;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;

 -- Verificacion final | UI13.25 y datos
 SET @fase=N'Verificacion final | UI13.25 y datos';
 SET @sql=N'IF (SELECT COUNT(*) FROM dbo.[periodo])<>1 OR
   (SELECT COUNT(*) FROM dbo.[rol])<>5 OR
   (SELECT COUNT(*) FROM dbo.[usuario])<>18 OR
   (SELECT COUNT(*) FROM dbo.[turno])<>2 OR
   (SELECT COUNT(*) FROM dbo.[lugar])<>18 OR
   (SELECT COUNT(*) FROM dbo.[actividad_extraescolar])<>3 OR
   (SELECT COUNT(*) FROM dbo.[categoria_actividad])<>4 OR
   (SELECT COUNT(*) FROM dbo.[actividad])<>19 OR
   (SELECT COUNT(*) FROM dbo.[empleado])<>15 OR
   (SELECT COUNT(*) FROM dbo.[grupo])<>36 OR
   (SELECT COUNT(*) FROM dbo.[causa_abandono])<>8 OR
   (SELECT COUNT(*) FROM dbo.[tipo_articulo])<>5 OR
   (SELECT COUNT(*) FROM dbo.[estado_articulo])<>4 OR
   (SELECT COUNT(*) FROM dbo.[dia_semana])<>7 OR
   (SELECT COUNT(*) FROM dbo.[tipo_incidencia])<>5 OR
   (SELECT COUNT(*) FROM dbo.[sgcc_usuario_recuperacion])<>18 OR
   (SELECT COUNT(*) FROM dbo.[sgcc_ventana_activacion])<>1 OR
   (SELECT COUNT(*) FROM dbo.[sgcc_regla_credito])<>1 OR
   (SELECT COUNT(*) FROM dbo.[horarioGrupo])<>36 OR
   (SELECT COUNT(*) FROM dbo.[carrera])<>14 OR
   (SELECT COUNT(*) FROM dbo.[estado_estudiante])<>4 OR
   (SELECT COUNT(*) FROM dbo.[genero_catalogo])<>16 OR
   (SELECT COUNT(*) FROM dbo.[parametro_sistema])<>5 OR
   (SELECT COUNT(*) FROM dbo.[sgcc_directorio_tecnm_2026])<>225
 THROW 52998,N''Conteos de datos distintos a la exportación.'',1;
IF (SELECT COUNT(*) FROM dbo.periodo)<>1 OR (SELECT COUNT(*) FROM dbo.usuario)<>18 OR (SELECT COUNT(*) FROM dbo.empleado)<>15 OR (SELECT COUNT(*) FROM dbo.lugar)<>18 OR (SELECT COUNT(*) FROM dbo.actividad)<>19 OR (SELECT COUNT(*) FROM dbo.sgcc_usuario_recuperacion)<>18
 THROW 52998,N''Los catálogos operativos no coinciden con la exportación.'',1;
IF (SELECT COUNT(*) FROM dbo.grupo)<>36 OR (SELECT COUNT(*) FROM dbo.grupo WHERE tipo_grupo=N''Extraescolar'' AND estado_grupo=N''Planeacion'')<>36 OR (SELECT COUNT(*) FROM dbo.horarioGrupo)<>36
 THROW 52998,N''Conteo de grupos u horarios incorrecto.'',1;
IF EXISTS(SELECT 1 FROM dbo.actividad WHERE creditos<>0.50) OR EXISTS(SELECT 1 FROM dbo.grupo g LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar WHERE l.id_lugar IS NULL)
 THROW 52998,N''Créditos o lugares incorrectos.'',1;
IF (SELECT COUNT(*) FROM dbo.grupo WHERE id_empleado IS NULL)<>3 OR EXISTS(SELECT 1 FROM dbo.grupo WHERE id_empleado IS NULL AND id_grupo NOT IN(31,32,33))
 THROW 52998,N''Asignaciones docentes no coinciden.'',1;
IF EXISTS(SELECT 1 FROM dbo.grupo g LEFT JOIN dbo.horarioGrupo h ON h.id_grupo=g.id_grupo GROUP BY g.id_grupo HAVING COUNT(h.id_horario)<>1)
 THROW 52998,N''Cada extraescolar debe tener exactamente un horario.'',1;
IF EXISTS(SELECT 1 FROM dbo.grupo g JOIN dbo.horarioGrupo h ON h.id_grupo=g.id_grupo WHERE g.horario_texto<>CONCAT(CHOOSE(h.id_dia,N''Lun'',N''Mar'',N''Mié'',N''Jue'',N''Vie'',N''Sáb'',N''Dom''),N'' '',CONVERT(char(5),h.hora_inicio,108),N''-'',CONVERT(char(5),h.hora_fin,108)))
 THROW 52998,N''Horario estructurado no coincide con horario de texto.'',1;
IF (SELECT COUNT(*) FROM dbo.grupo WHERE id_grupo IN(35,36) AND id_lugar=20 AND sesion_conjunta=1)<>2
 THROW 52998,N''No se conservaron las dos propuestas de vóleibol.'',1;
IF COL_LENGTH(N''dbo.grupo'',N''sesion_conjunta'') IS NULL OR NOT EXISTS(SELECT 1 FROM sys.triggers WHERE object_id=OBJECT_ID(N''dbo.TR_sgcc_sesion_conjunta_ui1324'') AND is_disabled=0) OR NOT EXISTS(SELECT 1 FROM sys.indexes WHERE object_id=OBJECT_ID(N''dbo.grupo'') AND name=N''UX_sgcc_grupo_nombre_tipo_ui1325'' AND is_unique=1 AND is_disabled=0)
 THROW 52998,N''Faltan las actualizaciones UI13.24/UI13.25.'',1;
IF COL_LENGTH(N''dbo.inventario_prestamo'',N''cantidad_devuelta'') IS NULL
 OR COL_LENGTH(N''dbo.inventario_prestamo'',N''cantidad_faltante'') IS NULL
 OR COL_LENGTH(N''dbo.inventario_detalle'',N''tipo_otro'') IS NULL
 OR OBJECT_ID(N''dbo.inventario_devolucion'',N''U'') IS NULL
 OR OBJECT_ID(N''dbo.inventario_solicitud_prestamo'',N''U'') IS NULL
 OR NOT EXISTS(SELECT 1 FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N''dbo.inventario_detalle'') AND name=N''CK_sgcc_inv_tipo_conjunto'' AND is_disabled=0 AND is_not_trusted=0)
 THROW 52998,N''Faltan requisitos de inventario V20.5.'',1;
IF EXISTS(SELECT 1 FROM sys.foreign_keys WHERE is_disabled=1 OR is_not_trusted=1) OR EXISTS(SELECT 1 FROM sys.check_constraints WHERE is_disabled=1 OR is_not_trusted=1) OR EXISTS(SELECT 1 FROM sys.triggers WHERE parent_class=1 AND is_disabled=1)
 THROW 52998,N''Hay restricciones o triggers no habilitados.'',1;
SELECT N''Datos operativos verificados'' AS Resultado, (SELECT COUNT(*) FROM dbo.usuario) AS Usuarios,(SELECT COUNT(*) FROM dbo.empleado) AS Docentes,(SELECT COUNT(*) FROM dbo.lugar) AS Lugares,(SELECT COUNT(*) FROM dbo.actividad) AS Actividades,(SELECT COUNT(*) FROM dbo.grupo) AS Grupos,(SELECT COUNT(*) FROM dbo.horarioGrupo) AS Horarios;
SELECT tipo_grupo,COUNT(*) AS Grupos FROM dbo.grupo GROUP BY tipo_grupo;';
 EXEC sys.sp_executesql N'USE [SGCC_BD]; EXEC sys.sp_executesql @b;',N'@b nvarchar(max)',@b=@sql;
 COMMIT TRANSACTION;
 SELECT N'INSTALACION INDEPENDIENTE COMPLETADA' AS Resultado,N'SGCC_BD' AS BaseDatos,N'20.30.13-UI13.25+INV20.5' AS Version;
END TRY
BEGIN CATCH
 IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;
 SELECT N'INSTALACION FALLIDA' AS Resultado,@fase AS Fase,ERROR_NUMBER() AS ErrorNumero,ERROR_LINE() AS Linea,ERROR_PROCEDURE() AS Objeto,ERROR_MESSAGE() AS ErrorMensaje;
 THROW;
END CATCH;
GO
