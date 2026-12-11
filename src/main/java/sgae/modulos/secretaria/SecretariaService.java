// [BÁSICO] Código de Java / secretaria que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/secretaria/SecretariaService.java.md
package sgae.modulos.secretaria;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.math.BigDecimal;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;

// [BÁSICO] Clase SecretariaService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class SecretariaService {

    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository jdbcTemplate;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public SecretariaService(SqlRepository jdbcTemplate) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.jdbcTemplate = jdbcTemplate;
    }
    // [BÁSICO] Función/método autorizado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado autorizado; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean autorizado(HttpSession s) {
        // [BÁSICO] Prepara un valor llamado rol; se reutiliza en las instrucciones siguientes.
        String rol = (String) s.getAttribute("role");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return uid(s)!=null && ("secretaria".equals(rol) || "departamento".equals(rol));
    }
    // [BÁSICO] Función/método denegado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> denegado() {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso restringido a Secretaria o Jefe de Departamento"));
    }

    // [BÁSICO] Función/método inscripcionVigente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado inscripcionVigente; se reutiliza en las instrucciones siguientes.
    private boolean inscripcionVigente(Object estado) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "Inscrito".equals(estado) || "Activo".equals(estado);
    }
    // [BÁSICO] Función/método uid: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private Integer uid(HttpSession s) {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object id = s.getAttribute("userId");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return id instanceof Number n ? n.intValue() : null;
    }

    // [BÁSICO] Función/método opcionesAlumno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> opcionesAlumno(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of(
            "turnos", jdbcTemplate.queryForList(
                "SELECT id_turno AS id, nombre_turno AS nombre FROM dbo.turno WHERE turno_activo=1 ORDER BY nombre_turno"),
            "periodos", jdbcTemplate.queryForList(
                "SELECT id_periodo AS id, nombre_periodo AS nombre FROM dbo.periodo ORDER BY fecha_inicio DESC")));
    }
    // [BÁSICO] Función/método getGrupos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> getGrupos(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = """
            SELECT g.id_grupo,
                   g.nombre_grupo,
                   a.nombre_actividad,
                   COALESCE(cat.nombre_categoria, N'Sin categoría') AS categoria,
                   COALESCE(g.docente_texto, N'Por asignar') AS docente,
                   COALESCE(g.horario_texto, N'Por definir') AS horario,
                   p.nombre_periodo AS periodo,
                   p.id_periodo,
                   g.estado_grupo,
                   g.cupo_maximo,
                   g.lugares_reservados,
                   (SELECT COUNT(*) FROM dbo.inscripcion i2
                    WHERE i2.id_grupo = g.id_grupo
                      AND i2.estado_inscripcion NOT IN (N'Cancelada', N'Rechazada')
                   ) AS inscritos
            FROM dbo.grupo g
            JOIN dbo.actividad a ON a.id_actividad = g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo = g.id_periodo
            LEFT JOIN dbo.categoria_actividad cat ON cat.id_categoria = a.id_categoria
            ORDER BY p.id_periodo DESC, a.nombre_actividad, g.nombre_grupo
            """;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado grupos; se reutiliza en las instrucciones siguientes.
        var grupos=jdbcTemplate.queryForList(sql);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var g:grupos)g.put("ajustes",sgae.modulos.jefatura.ProgramacionService.proximas(jdbcTemplate,((Number)g.get("id_grupo")).intValue()));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(grupos);
    }

    // [BÁSICO] Función/método sinInscripcion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> sinInscripcion(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado actuales; se reutiliza en las instrucciones siguientes.
        Integer actuales = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.periodo WHERE periodo_actual=1 AND periodo_activo=1", Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (actuales == null || actuales != 1) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje",
                "Debe existir exactamente un periodo actual para consultar alumnos sin inscripción"));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbcTemplate.queryForList("""
            SELECT e.numero_control AS nc,
                   LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante, N' ',
                       COALESCE(e.primerApellidoLegalEstudiante,N''), N' ',
                       COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS nombre,
                   COALESCE(CONVERT(nvarchar(30),e.id_carrera),N'—') AS carrera,
                   e.situacion_registro AS estado, CASE WHEN u.id_usuario IS NULL THEN N'Sin cuenta' WHEN u.usuario_activo=1 THEN N'Activa' ELSE N'Inactiva' END AS estadoCuenta
            FROM dbo.estudiante e LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            WHERE e.situacion_registro NOT IN (N'Baja',N'Inactivo')
              AND NOT EXISTS (
                SELECT 1 FROM dbo.inscripcion i
                JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
                WHERE i.id_estudiante=e.id_estudiante
                  AND p.periodo_actual=1
                  AND i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
            )
            -- V20.30.2: incluir aspirantes oficiales aún sin expediente, sin duplicar los existentes.
            UNION ALL
            SELECT a.matricula AS nc,LTRIM(RTRIM(CONCAT(a.nombres,N' ',a.apellido_paterno,N' ',a.apellido_materno))) AS nombre,
                   COALESCE(a.clave_carrera,N'—') AS carrera,N'Sin activar' AS estado,N'Sin cuenta' AS estadoCuenta
            FROM dbo.sgcc_padron_aspirante a
            WHERE a.habilitado=1 AND a.id_estudiante IS NULL AND LEN(a.matricula)=8 AND a.matricula NOT LIKE N'%[^0-9]%'
              AND NOT EXISTS(SELECT 1 FROM dbo.estudiante e2 WHERE e2.numero_control=a.matricula OR e2.numero_aspirante=a.matricula)
            ORDER BY nombre,nc
            """));
    }
    // [BÁSICO] Función/método getListaAlumnos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getListaAlumnos; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, …
    public ResponseEntity<?> getListaAlumnos(int idGrupo, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado existe; se reutiliza en las instrucciones siguientes.
        Integer existe = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM dbo.grupo WHERE id_grupo = ?", Integer.class, idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (existe == null || existe == 0) return ResponseEntity.notFound().build();
        // [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = """
            SELECT e.numero_control AS matricula,
                   LTRIM(RTRIM(CONCAT(
                       e.nombreLegalEstudiante,
                       CASE WHEN e.primerApellidoLegalEstudiante IS NULL THEN ''
                            ELSE ' ' + e.primerApellidoLegalEstudiante END,
                       CASE WHEN e.segundoApellidoLegalEstudiante IS NULL THEN ''
                            ELSE ' ' + e.segundoApellidoLegalEstudiante END
                   ))) AS nombre,
                   COALESCE(e.id_carrera, N'—') AS carrera,
                   i.semestre_estudiante AS semestre,
                   COALESCE(t.nombre_turno, N'—') AS turno,
                   i.estado_inscripcion AS estado,
                   COALESCE(i.estado_admision, N'Sin validar') AS estado_admision
            FROM dbo.inscripcion i
            JOIN dbo.estudiante e ON e.id_estudiante = i.id_estudiante
            LEFT JOIN dbo.turno t ON t.id_turno = e.id_turno
            WHERE i.id_grupo = ?
              AND i.estado_inscripcion NOT IN (N'Cancelada', N'Rechazada')
            ORDER BY e.primerApellidoLegalEstudiante, e.nombreLegalEstudiante
            """;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql, idGrupo));
    }
    // [BÁSICO] Función/método getValidaciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> getValidaciones(HttpSession session) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return getValidaciones(session,0);
    }
    // [BÁSICO] Función/método getValidaciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getValidaciones; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, …
    public ResponseEntity<?> getValidaciones(HttpSession session,Integer pagina) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = """
            SELECT i.id_inscripcion AS id,
                   e.numero_control AS matricula,
                   LTRIM(RTRIM(CONCAT(
                       e.nombreLegalEstudiante,
                       CASE WHEN e.primerApellidoLegalEstudiante IS NULL THEN ''
                            ELSE ' ' + e.primerApellidoLegalEstudiante END,
                       CASE WHEN e.segundoApellidoLegalEstudiante IS NULL THEN ''
                            ELSE ' ' + e.segundoApellidoLegalEstudiante END
                   ))) AS alumno,
                   a.nombre_actividad AS actividad,
                   g.nombre_grupo AS grupo,
                   p.nombre_periodo AS periodo,
                   CONVERT(varchar(10), i.fecha_inscripcion, 23) AS fecha_inscripcion,
                   COALESCE(i.estado_admision, N'Sin validar') AS estado_admision,
                   CONVERT(varchar(10), i.fecha_validacion, 23) AS fecha_validacion,
                   i.id_grupo, e.situacion_registro,e.numero_control,e.nombreLegalEstudiante,CASE WHEN COALESCE(g.fecha_fin,p.fecha_fin)<? THEN 1 ELSE 0 END AS actividad_concluida,
                   c.calificacion, CASE WHEN COALESCE(c.cantidad,0)>1 THEN 1 ELSE 0 END AS revision_calificacion,
                   CASE WHEN EXISTS(SELECT 1 FROM dbo.asistencia ax JOIN dbo.asistencia bx
                        ON ax.id_inscripcion=bx.id_inscripcion AND CAST(ax.fecha_clase AS date)=CAST(bx.fecha_clase AS date)
                        WHERE ax.id_inscripcion=i.id_inscripcion AND COALESCE(ax.estado_asistencia,N'')<>COALESCE(bx.estado_asistencia,N'')) THEN 1 ELSE 0 END AS revision_asistencia,
                   (SELECT CASE WHEN EXISTS(SELECT 1 FROM dbo.asistencia ax JOIN dbo.asistencia bx
                        ON ax.id_inscripcion=bx.id_inscripcion AND CAST(ax.fecha_clase AS date)=CAST(bx.fecha_clase AS date)
                        WHERE ax.id_inscripcion=i.id_inscripcion AND COALESCE(ax.estado_asistencia,N'')<>COALESCE(bx.estado_asistencia,N''))
                        OR COUNT(DISTINCT CAST(a2.fecha_clase AS date))=0 THEN NULL
                                ELSE CONVERT(int, FLOOR(100.0 *
                                     (SELECT COUNT(DISTINCT CAST(presente.fecha_clase AS date)) FROM dbo.asistencia presente
                                      WHERE presente.id_inscripcion=i.id_inscripcion
                                        AND presente.estado_asistencia=N'Presente') /
                                     COUNT(DISTINCT CAST(a2.fecha_clase AS date)))) END
                    FROM dbo.asistencia a2
                    JOIN dbo.inscripcion gins ON gins.id_inscripcion=a2.id_inscripcion
                    WHERE gins.id_grupo=i.id_grupo
                   ) AS pct_asistencia
            FROM dbo.inscripcion i
            JOIN dbo.estudiante e ON e.id_estudiante = i.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo = i.id_grupo
            JOIN dbo.actividad a ON a.id_actividad = g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo = i.id_periodo
            LEFT JOIN (SELECT id_inscripcion,COUNT(*) cantidad,CASE WHEN COUNT(*)=1 THEN MAX(calificacion) ELSE NULL END calificacion FROM dbo.calificacion GROUP BY id_inscripcion) c ON c.id_inscripcion = i.id_inscripcion
            WHERE i.estado_inscripcion IN (N'Inscrito', N'Activo')
            ORDER BY i.fecha_inscripcion DESC,i.id_inscripcion DESC
            """;
        // [BÁSICO] Prepara un valor llamado hoy; se reutiliza en las instrucciones siguientes.
        var hoy=java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun")));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(pagina==null)pagina=0;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(pagina<0||pagina>100000)return ResponseEntity.badRequest().body(Map.of("mensaje","Página inválida."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        var filas=jdbcTemplate.queryForList(sql+" OFFSET ? ROWS FETCH NEXT 51 ROWS ONLY",hoy,pagina*50);
        // [BÁSICO] Prepara un valor llamado siguiente; se reutiliza en las instrucciones siguientes.
        boolean siguiente=filas.size()>50;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(siguiente)filas=new java.util.ArrayList<>(filas.subList(0,50));
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var fila:filas){
            // [BÁSICO] Prepara un valor llamado motivos; se reutiliza en las instrucciones siguientes.
            var motivos=new java.util.ArrayList<String>();
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object nota=fila.get("calificacion"), pct=fila.get("pct_asistencia");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!(nota instanceof Number n)||n.doubleValue()<70||n.doubleValue()>100)motivos.add("Calificación insuficiente o en revisión");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!(pct instanceof Number n)||n.intValue()<80)motivos.add("Asistencia insuficiente o en revisión");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!"Activo".equals(fila.get("situacion_registro"))||!String.valueOf(fila.get("numero_control")).matches("[0-9]{8}")||fila.get("nombreLegalEstudiante")==null||String.valueOf(fila.get("nombreLegalEstudiante")).isBlank())motivos.add("Identidad institucional pendiente");
            // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
            int id=((Number)fila.get("id")).intValue();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!Integer.valueOf(1).equals(fila.get("actividad_concluida")))motivos.add("Actividad aún no concluida");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(motivos.isEmpty()){
                // [BÁSICO] Prepara un valor llamado calculada; se reutiliza en las instrucciones siguientes.
                Integer calculada=sgae.modulos.maestros.MaestroService.calificacionCalculada(jdbcTemplate,id,((Number)fila.get("id_grupo")).intValue());
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(calculada==null||new BigDecimal(nota.toString()).compareTo(BigDecimal.valueOf(calculada))!=0)motivos.add("La nota no coincide con la rúbrica completa");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(jdbcTemplate.queryForObject("SELECT CASE WHEN COUNT(*)>1 OR COALESCE(SUM(CASE WHEN resultado IS NULL OR resultado<>N'Validada' THEN 1 ELSE 0 END),0)>0 THEN 1 ELSE 0 END FROM dbo.validacion_departamento WHERE id_inscripcion=?",Integer.class,id)>0)motivos.add("Validación previa requiere revisión");
            }
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            fila.put("acreditable",motivos.isEmpty());fila.put("motivos",motivos);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            fila.remove("nombreLegalEstudiante");fila.remove("numero_control");fila.remove("situacion_registro");fila.remove("actividad_concluida");
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("filas",filas,"pagina",pagina,"siguiente",siguiente));
    }

    // [BÁSICO] Función/método validarDatos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> validarDatos(int idInscripcion, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado idUsuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Integer idUsuario = uid(session);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idUsuario == null) return ResponseEntity.status(401).body(Map.of("mensaje", "Sesión inválida"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idInscripcion <= 0) return ResponseEntity.badRequest().body(Map.of("mensaje", "Inscripción inválida"));

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbcTemplate.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante WHERE i.id_inscripcion=?",idInscripcion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        var rows = jdbcTemplate.queryForList("""
            SELECT i.estado_inscripcion, i.estado_admision,
                   e.numero_control, e.nombreLegalEstudiante, e.situacion_registro
            FROM dbo.inscripcion i
            INNER JOIN dbo.estudiante e ON e.id_estudiante = i.id_estudiante
            INNER JOIN dbo.grupo g ON g.id_grupo = i.id_grupo
            INNER JOIN dbo.periodo p ON p.id_periodo = i.id_periodo
            WHERE i.id_inscripcion = ?
            """, idInscripcion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (rows.isEmpty()) return ResponseEntity.status(404).body(Map.of(
            "mensaje", "No existe una inscripción íntegra para validar. Revisa alumno, grupo y periodo."));
        // [BÁSICO] Prepara un valor llamado registro; se reutiliza en las instrucciones siguientes.
        var registro = rows.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!inscripcionVigente(registro.get("estado_inscripcion")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje", "La inscripción debe estar vigente (Inscrito o Activo)"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!"Activo".equals(registro.get("situacion_registro")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(422).body(Map.of("mensaje",
                "El expediente del estudiante requiere cotejo de identidad antes de validarlo"));
        // [BÁSICO] Prepara un valor llamado matricula; se reutiliza en las instrucciones siguientes.
        String matricula = String.valueOf(registro.getOrDefault("numero_control", ""));
        // [BÁSICO] Prepara un valor llamado nombre; se reutiliza en las instrucciones siguientes.
        String nombre = String.valueOf(registro.getOrDefault("nombreLegalEstudiante", ""));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!matricula.matches("[0-9]{8}") || nombre.isBlank() || "null".equals(nombre))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(422).body(Map.of("mensaje",
                "Faltan datos de identidad válidos (nombre y número de control de 8 dígitos)"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("Validada".equals(registro.get("estado_admision")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok(Map.of("mensaje", "Los datos de esta inscripción ya fueron validados. La acreditación académica es un paso independiente.",
                "datosValidados", true, "acreditada", false));

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado actualizadas; se reutiliza en las instrucciones siguientes.
        int actualizadas = jdbcTemplate.update("""
            UPDATE dbo.inscripcion
               SET estado_admision=N'Validada', fecha_validacion=SYSDATETIME(),
                   id_usuario_validacion=?
             WHERE id_inscripcion=? AND estado_inscripcion IN (N'Inscrito',N'Activo')
               AND COALESCE(estado_admision,N'')<>N'Validada'
            """, idUsuario, idInscripcion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (actualizadas != 1)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje", "La inscripción cambió durante la validación. Actualiza la lista."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        jdbcTemplate.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha) VALUES(?,N'VALIDAR_DATOS',N'inscripcion',?,N'Validación administrativa de identidad',SYSDATETIME())",idUsuario,String.valueOf(idInscripcion));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of(
            "mensaje", "Datos de inscripción validados. Falta acreditar la actividad cuando existan calificación y asistencia suficientes.",
            "datosValidados", true, "acreditada", false));
    }

    // [BÁSICO] Función/método validarRegistro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> validarRegistro(int idInscripcion, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado idUsuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Integer idUsuario = uid(session);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idUsuario == null) return ResponseEntity.status(401).body(Map.of("mensaje", "Sesión inválida"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idInscripcion <= 0) return ResponseEntity.badRequest().body(Map.of("mensaje", "Inscripción inválida"));

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbcTemplate.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante WHERE i.id_inscripcion=?",idInscripcion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbcTemplate.queryForList("SELECT g.id_grupo FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_grupo=g.id_grupo WHERE i.id_inscripcion=?",idInscripcion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        var rows = jdbcTemplate.queryForList("""
            SELECT i.estado_inscripcion, i.estado_admision, i.id_grupo, e.situacion_registro,e.numero_control,e.nombreLegalEstudiante
            FROM dbo.inscripcion i
            INNER JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
            WHERE i.id_inscripcion=?
            """, idInscripcion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (rows.isEmpty()) return ResponseEntity.status(404).body(Map.of("mensaje", "Inscripción no encontrada"));
        // [BÁSICO] Prepara un valor llamado registro; se reutiliza en las instrucciones siguientes.
        var registro = rows.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!inscripcionVigente(registro.get("estado_inscripcion")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje", "Solo se acreditan inscripciones vigentes (Inscrito o Activo)"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!"Activo".equals(registro.get("situacion_registro")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(422).body(Map.of("mensaje", "El expediente requiere cotejo de identidad antes de acreditarse"));

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!String.valueOf(registro.get("numero_control")).matches("[0-9]{8}") || registro.get("nombreLegalEstudiante")==null || String.valueOf(registro.get("nombreLegalEstudiante")).isBlank())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(422).body(Map.of("mensaje","Se requiere matrícula oficial y nombre del estudiante."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cierre; se reutiliza en las instrucciones siguientes.
        Integer cierre=jdbcTemplate.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            WHERE i.id_inscripcion=? AND COALESCE(g.fecha_fin,p.fecha_fin) < ?
            """,Integer.class,idInscripcion,java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cierre==null||cierre==0)return ResponseEntity.status(409).body(Map.of("mensaje","La actividad debe concluir antes de la acreditación académica."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado calRows; se reutiliza en las instrucciones siguientes.
        var calRows = jdbcTemplate.queryForList(
            "SELECT calificacion FROM dbo.calificacion WHERE id_inscripcion=?", idInscripcion);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        BigDecimal calificacion = null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(calRows.size()>1)return ResponseEntity.status(409).body(Map.of("mensaje","Hay más de una calificación final; Jefatura debe revisar la inscripción."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (calRows.size()==1 && calRows.get(0).get("calificacion") instanceof Number numero)
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            calificacion = new BigDecimal(numero.toString());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (calificacion == null)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(422).body(Map.of("mensaje", "El docente debe registrar primero la calificación"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (calificacion.compareTo(new BigDecimal("100")) > 0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(422).body(Map.of("mensaje","La calificación final excede 100; requiere revisión."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (calificacion.compareTo(new BigDecimal("70")) < 0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(422).body(Map.of("mensaje",
                "La calificación no alcanza 70 (registrada: " + calificacion.toPlainString() + ")"));

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (sgae.modulos.maestros.AsistenciaAcademica.tieneConflicto(jdbcTemplate,idInscripcion))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","Asistencias contradictorias; requiere conciliación antes de acreditar."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado asistRows; se reutiliza en las instrucciones siguientes.
        var asistRows = jdbcTemplate.queryForList("""
            SELECT COUNT(DISTINCT CAST(a.fecha_clase AS date)) AS total,
                   (SELECT COUNT(DISTINCT CAST(presente.fecha_clase AS date)) FROM dbo.asistencia presente
                    WHERE presente.id_inscripcion=?
                      AND presente.estado_asistencia=N'Presente') AS presentes
            FROM dbo.asistencia a
            JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion
            WHERE i.id_grupo=(SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?)
            """, idInscripcion, idInscripcion);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long total = ((Number) asistRows.get(0).get("total")).longValue();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long presentes = ((Number) asistRows.get(0).get("presentes")).longValue();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (total == 0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(422).body(Map.of("mensaje", "El docente debe registrar las asistencias antes de acreditar"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (presentes * 100L < 80L * total)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(422).body(Map.of("mensaje",
                "La asistencia registrada no alcanza 80 % (" + presentes + "/" + total + " clases)"));

        // [BÁSICO] Prepara un valor llamado calculada; se reutiliza en las instrucciones siguientes.
        Integer calculada=sgae.modulos.maestros.MaestroService.calificacionCalculada(jdbcTemplate,idInscripcion,((Number)registro.get("id_grupo")).intValue());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(calculada==null||calificacion.compareTo(BigDecimal.valueOf(calculada))!=0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","La nota final no coincide con una rúbrica completa; requiere revisión institucional."));

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado previas; se reutiliza en las instrucciones siguientes.
        var previas = jdbcTemplate.queryForList(
            "SELECT resultado FROM dbo.validacion_departamento WITH(UPDLOCK,HOLDLOCK) WHERE id_inscripcion=?", idInscripcion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (previas.size()>1 || previas.stream().anyMatch(fila -> !"Validada".equals(fila.get("resultado"))))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje",
                "Existe una validación departamental previa con otro resultado. Debe revisarla Jefatura."));

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado actualizadas; se reutiliza en las instrucciones siguientes.
        int actualizadas = jdbcTemplate.update("""
            UPDATE dbo.inscripcion
               SET estado_admision=N'Validada', estado_inscripcion=N'Acreditado',
                   fecha_validacion=CASE WHEN estado_admision=N'Validada' THEN fecha_validacion ELSE SYSDATETIME() END,
                   id_usuario_validacion=CASE WHEN estado_admision=N'Validada' THEN id_usuario_validacion ELSE ? END,
                   fecha_acreditacion=SYSUTCDATETIME(),id_usuario_acreditacion=?
             WHERE id_inscripcion=? AND estado_inscripcion IN (N'Inscrito',N'Activo')
            """, idUsuario, idUsuario, idInscripcion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (actualizadas != 1)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje", "La inscripción ya cambió. Actualiza la lista."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbcTemplate.update("""
            INSERT INTO dbo.validacion_departamento(id_inscripcion,resultado,id_usuario)
            SELECT ?,N'Validada',?
            WHERE NOT EXISTS (
                SELECT 1 FROM dbo.validacion_departamento WITH (UPDLOCK,HOLDLOCK)
                WHERE id_inscripcion=?
            )
            """, idInscripcion, idUsuario, idInscripcion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        jdbcTemplate.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha) VALUES(?,N'ACREDITAR_ACTIVIDAD',N'inscripcion',?,N'Acreditación académica tras revisar nota y asistencia',SYSDATETIME())",idUsuario,String.valueOf(idInscripcion));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Actividad acreditada correctamente: calificación y asistencia verificadas",
            "datosValidados", true, "acreditada", true));
    }

    // [BÁSICO] Función/método getConstancias: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getConstancias; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, se…
    public ResponseEntity<?> getConstancias(HttpSession session, int despues, String actividad, String estado) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = """
            SELECT -co.id_constancia AS id, i.id_inscripcion AS idInscripcion,
                   i.estado_inscripcion AS estadoInscripcion,e.numero_control AS matricula,
                   LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS alumno,
                   a.nombre_actividad AS actividad,COALESCE(p.nombre_periodo,N'Por conciliar') AS periodo,
                   -- L02: conservar nota documental y nota vinculada sin confundirlas.
                   co.calificacion_final AS calificacion, c.calificacion AS calificacionVinculada,
                   CASE WHEN COALESCE(c.cantidad,0)>1 THEN 1 ELSE 0 END AS revisionCalificacion,0 AS periodosAcreditados,COALESCE(e.id_carrera,N'—') AS carrera,
                   co.folio,co.id_constancia AS idConstancia,co.estado_constancia AS estadoConstancia,
                   CASE WHEN EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=co.id_constancia) THEN 1 ELSE 0 END AS conciliadaEnLibro,
                   CASE WHEN i.id_inscripcion IS NULL THEN 0 ELSE 1 END AS autorizadaHistorica,
                   CONVERT(varchar(10),co.fecha_generacion,23) AS fechaGeneracion,
                   CASE WHEN i.id_inscripcion IS NULL OR c.cantidad>1 OR NULLIF(LTRIM(RTRIM(co.folio)),N'') IS NULL OR (co.calificacion_final IS NOT NULL AND c.calificacion IS NOT NULL AND co.calificacion_final<>c.calificacion) THEN 1 ELSE 0 END AS requiereConciliacion
            FROM dbo.constancia co
            JOIN dbo.estudiante e ON e.id_estudiante=co.id_estudiante
            JOIN dbo.actividad a ON a.id_actividad=co.id_actividad
            OUTER APPLY (SELECT CASE WHEN COUNT(*)=1 THEN MAX(id_inscripcion) END AS id_inscripcion FROM dbo.sgcc_revision_constancia_historica WHERE id_constancia=co.id_constancia) rev
            LEFT JOIN dbo.inscripcion i ON i.id_inscripcion=rev.id_inscripcion AND i.id_estudiante=co.id_estudiante
                AND EXISTS(SELECT 1 FROM dbo.grupo g WHERE g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad)
            LEFT JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            LEFT JOIN (SELECT id_inscripcion,COUNT(*) cantidad,CASE WHEN COUNT(*)=1 THEN MAX(calificacion) END calificacion FROM dbo.calificacion GROUP BY id_inscripcion) c ON c.id_inscripcion=i.id_inscripcion
            WHERE (co.estado_constancia IS NULL OR co.estado_constancia<>N'Cancelada') AND co.id_constancia>?
              AND (?=N'' OR a.nombre_actividad=?)
              AND (?=N'' OR (?=N'generated' AND co.estado_constancia=N'Generada' AND NULLIF(LTRIM(RTRIM(co.folio)),N'') IS NOT NULL)
                OR (?=N'review' AND (co.estado_constancia IS NULL OR co.estado_constancia<>N'Generada' OR NULLIF(LTRIM(RTRIM(co.folio)),N'') IS NULL)))
            ORDER BY co.id_constancia OFFSET 0 ROWS FETCH NEXT 101 ROWS ONLY
            """;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(pagina(jdbcTemplate.queryForList(sql,despues,actividad,actividad,estado,estado,estado),"idConstancia"));
    }

    // [BÁSICO] Función/método pagina: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado pagina; se reutiliza en las instrucciones siguientes.
    private Map<String,Object> pagina(java.util.List<Map<String,Object>> filas,String clave){
        // [BÁSICO] Prepara un valor llamado mas; se reutiliza en las instrucciones siguientes.
        boolean mas=filas.size()>100;
        // [BÁSICO] Prepara un valor llamado visibles; se reutiliza en las instrucciones siguientes.
        var visibles=filas.subList(0,Math.min(100,filas.size()));
        // [BÁSICO] Prepara un valor llamado siguiente; se reutiliza en las instrucciones siguientes.
        int siguiente=visibles.isEmpty()?0:((Number)visibles.get(visibles.size()-1).get(clave)).intValue();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return Map.of("filas",visibles,"hayMas",mas,"siguiente",siguiente);
    }
    // [BÁSICO] Función/método actividadesConstancias: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> actividadesConstancias(HttpSession session){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!autorizado(session))return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return ResponseEntity.ok(jdbcTemplate.queryForList("SELECT DISTINCT a.nombre_actividad AS actividad FROM dbo.constancia c JOIN dbo.actividad a ON a.id_actividad=c.id_actividad WHERE c.estado_constancia IS NULL OR c.estado_constancia<>N'Cancelada' ORDER BY actividad"));
    }
    // [BÁSICO] Función/método generarConstancia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> generarConstancia(int idInscripcion, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return ResponseEntity.status(409).body(Map.of("mensaje","Usa Seguimiento de créditos para validar dos evidencias y generar un folio independiente."));
    }

    // [BÁSICO] Función/método getReporteGenero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> getReporteGenero(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = "SELECT a.nombre_actividad AS actividad, " +
                "SUM(CASE WHEN e.id_genero = 'F' THEN 1 ELSE 0 END) AS mujeres, " +
                "SUM(CASE WHEN e.id_genero = 'M' THEN 1 ELSE 0 END) AS hombres, " +
                "SUM(CASE WHEN e.id_genero = 'NB' THEN 1 ELSE 0 END) AS no_binarios, " +
                "SUM(CASE WHEN e.id_genero IS NOT NULL AND LTRIM(RTRIM(e.id_genero)) <> '' " +
                "AND e.id_genero NOT IN ('F','M','NB') THEN 1 ELSE 0 END) AS otros, " +
                "SUM(CASE WHEN e.id_genero IS NULL OR LTRIM(RTRIM(e.id_genero)) = '' THEN 1 ELSE 0 END) AS sin_dato, " +
                "COUNT(i.id_inscripcion) AS total " +
                "FROM dbo.inscripcion i " +
                "INNER JOIN dbo.estudiante e ON i.id_estudiante = e.id_estudiante " +
                "INNER JOIN dbo.grupo g ON i.id_grupo = g.id_grupo " +
                "INNER JOIN dbo.actividad a ON g.id_actividad = a.id_actividad " +
                "WHERE i.estado_inscripcion IN ('Inscrito', 'Activo', 'Acreditado') " +
                "GROUP BY a.nombre_actividad";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbcTemplate.queryForList(sql));
    }

    // [BÁSICO] Función/método getHistorialCompleto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado getHistorialCompleto; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en va…
    public ResponseEntity<?> getHistorialCompleto(HttpSession session,int despues) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql = "SELECT i.id_inscripcion AS idInscripcion,e.numero_control AS matricula, " +
                "LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante, ' ', ISNULL(e.primerApellidoLegalEstudiante, ''),' ',ISNULL(e.segundoApellidoLegalEstudiante,'')))) AS alumno, " +
                "a.nombre_actividad AS actividad, " +
                "ISNULL(cat.nombre_categoria, 'Sin categoría') AS categoria, " +
                "g.nombre_grupo AS grupo, " +
                "p.nombre_periodo AS periodo, " +
                "i.estado_inscripcion AS estatus, " +
                "c.calificacion AS calificacion, " +
                "CASE WHEN (SELECT COUNT(*) FROM dbo.validacion_departamento val WHERE val.id_inscripcion=i.id_inscripcion)>1 THEN N'En revisión' " +
                "WHEN EXISTS (SELECT 1 FROM dbo.validacion_departamento val WHERE val.id_inscripcion=i.id_inscripcion AND val.resultado=N'Validada') THEN N'Si' ELSE N'No' END AS validado, " +
                "CASE WHEN COALESCE(c.cantidad,0)>1 THEN 1 ELSE 0 END AS revision_calificacion, " +
                "ISNULL(con.folio, '') AS folio " +
                "FROM dbo.inscripcion i " +
                "INNER JOIN dbo.estudiante e ON i.id_estudiante = e.id_estudiante " +
                "INNER JOIN dbo.grupo g ON i.id_grupo = g.id_grupo " +
                "INNER JOIN dbo.actividad a ON g.id_actividad = a.id_actividad " +
                "LEFT JOIN dbo.categoria_actividad cat ON a.id_categoria = cat.id_categoria " +
                "INNER JOIN dbo.periodo p ON i.id_periodo = p.id_periodo " +
                "LEFT JOIN (SELECT id_inscripcion,COUNT(*) cantidad,CASE WHEN COUNT(*)=1 THEN MAX(calificacion) END calificacion FROM dbo.calificacion GROUP BY id_inscripcion) c ON i.id_inscripcion = c.id_inscripcion " +
                "OUTER APPLY (SELECT CASE WHEN COUNT(*)=1 THEN MAX(con0.folio) END folio FROM dbo.constancia con0 JOIN dbo.sgcc_revision_constancia_historica rev ON rev.id_constancia=con0.id_constancia " +
                "WHERE con0.id_estudiante=i.id_estudiante AND con0.id_actividad=a.id_actividad " +
                "AND rev.id_inscripcion=i.id_inscripcion AND con0.estado_constancia<>N'Cancelada') con " +
                "WHERE i.id_inscripcion>? ORDER BY i.id_inscripcion OFFSET 0 ROWS FETCH NEXT 101 ROWS ONLY";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(pagina(jdbcTemplate.queryForList(sql,despues),"idInscripcion"));
    }
    // [BÁSICO] Función/método reporteCreditos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado reporteCreditos; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, …
    public ResponseEntity<?> reporteCreditos(HttpSession session,int despues){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!autorizado(session))return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        var filas=jdbcTemplate.queryForList("""
            SELECT k.id_credito AS idCredito,e.numero_control AS matricula,
              LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',e.primerApellidoLegalEstudiante,N' ',e.segundoApellidoLegalEstudiante))) AS alumno,
              k.numero,k.folio,k.id_constancia_historica AS idHistorica,k.fecha_validacion AS fecha,
              ev.cantidad AS evidencias,ev.periodo1,ev.actividad1,ev.nota1,ev.periodo2,ev.actividad2,ev.nota2
            FROM dbo.sgcc_credito_extraescolar k JOIN dbo.estudiante e ON e.id_estudiante=k.id_estudiante
            OUTER APPLY (SELECT COUNT(*) cantidad,
              CASE WHEN COUNT(CASE WHEN posicion=1 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=1 THEN periodo END) END periodo1,
              CASE WHEN COUNT(CASE WHEN posicion=1 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=1 THEN actividad END) END actividad1,
              CASE WHEN COUNT(CASE WHEN posicion=1 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=1 THEN calificacion END) END nota1,
              CASE WHEN COUNT(CASE WHEN posicion=2 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=2 THEN periodo END) END periodo2,
              CASE WHEN COUNT(CASE WHEN posicion=2 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=2 THEN actividad END) END actividad2,
              CASE WHEN COUNT(CASE WHEN posicion=2 THEN 1 END)=1 THEN MAX(CASE WHEN posicion=2 THEN calificacion END) END nota2
              FROM dbo.sgcc_credito_evidencia WHERE id_credito=k.id_credito AND id_estudiante=k.id_estudiante) ev
            WHERE k.id_credito>? ORDER BY k.id_credito OFFSET 0 ROWS FETCH NEXT 101 ROWS ONLY
            """,despues);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(pagina(filas,"idCredito"));
    }

}