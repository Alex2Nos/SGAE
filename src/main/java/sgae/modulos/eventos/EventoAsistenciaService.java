// [BÁSICO] Código de Java / eventos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/eventos/EventoAsistenciaService.java.md
package sgae.modulos.eventos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.NumeroEntero;

// [BÁSICO] Clase EventoAsistenciaService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class EventoAsistenciaService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public EventoAsistenciaService(SqlRepository sql){this.sql=sql;}
    // [BÁSICO] Función/método usuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private Integer usuario(HttpSession session){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!"maestro".equals(session.getAttribute("role")) ||
           !(session.getAttribute("userId") instanceof Number n))return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ok; se reutiliza en las instrucciones siguientes.
        Integer ok=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            JOIN dbo.empleado em ON em.id_usuario=u.id_usuario
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
              AND r.nombre_rol=N'Docente' AND em.EstadoEmpleado=N'Activo'
            """,Integer.class,n.intValue());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ok!=null&&ok>0?n.intValue():null;
    }
    // [BÁSICO] Función/método sinPermiso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> sinPermiso(){return ResponseEntity.status(403).body(Map.of("mensaje","Se requiere un docente activo con cuenta vinculada"));}
    // [BÁSICO] Función/método pertenece: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado pertenece; se reutiliza en las instrucciones siguientes.
    private boolean pertenece(int idUsuario,int alumno,int evento){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado existe; se reutiliza en las instrucciones siguientes.
        Integer existe=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion i
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            JOIN dbo.empleado em ON em.id_empleado=g.id_empleado
            WHERE i.id_estudiante=? AND em.id_usuario=? AND em.EstadoEmpleado=N'Activo'
              AND i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')
              AND EXISTS(SELECT 1 FROM dbo.evento_departamento ev JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE ev.id_evento=? AND CAST(ev.fecha_inicio AS date) BETWEEN CAST(COALESCE(g.fecha_inicio,p.fecha_inicio) AS date) AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date))
            """,Integer.class,alumno,idUsuario,evento);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return existe!=null&&existe>0;
    }
    // [BÁSICO] Función/método listarEventos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> listarEventos(HttpSession ses){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(usuario(ses)==null)return sinPermiso();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(sql.queryForList("""
          SELECT e.id_evento AS id, e.nombre_evento AS nombre,
                 CONVERT(varchar(19),e.fecha_inicio,126) AS inicio,
                 CONVERT(varchar(19),e.fecha_fin,126) AS fin,
                 COALESCE(l.nombre_lugar,N'Por confirmar') AS lugar,
                 CASE WHEN e.estado_evento=N'Cancelado' THEN N'Cancelado'
                   WHEN e.fecha_fin<=SYSDATETIME() THEN N'Finalizado'
                   WHEN e.fecha_inicio<=SYSDATETIME() THEN N'En curso'
                   ELSE N'Programado' END AS estado,
                 (SELECT COUNT(*) FROM dbo.sgcc_evento_asistencia a
                    WHERE a.id_evento=e.id_evento) AS asistentesConfirmados
          FROM dbo.evento_departamento e LEFT JOIN dbo.lugar l ON l.id_lugar=e.id_lugar
          WHERE e.estado_evento<>N'Cancelado'
          ORDER BY e.fecha_inicio DESC,e.id_evento DESC
        """));
    }
    // [BÁSICO] Función/método alumnos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado alumnos; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos…
    public ResponseEntity<?> alumnos(int evento,HttpSession ses){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes.
        Integer uid=usuario(ses);if(uid==null)return sinPermiso();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
        Integer existe=sql.queryForObject("SELECT COUNT(*) FROM dbo.evento_departamento WHERE id_evento=?",Integer.class,evento);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(existe==null||existe==0)return ResponseEntity.notFound().build();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(sql.queryForList("""
          SELECT DISTINCT e.id_estudiante AS id, e.numero_control AS matricula,
                 LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',
                    COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',
                    COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS alumno,
                 CAST(CASE WHEN ea.id_asistencia_evento IS NULL THEN 0 ELSE 1 END AS bit) AS asistio,
                 ea.metodo, ea.id_usuario_docente AS registradoPor,
                 CAST(CASE WHEN ea.id_usuario_docente=? THEN 1 ELSE 0 END AS bit) AS esMio,
                 CONVERT(varchar(19),ea.fecha_confirmacion,120) AS registradoEn
          FROM dbo.estudiante e JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante
          JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
          JOIN dbo.empleado em ON em.id_empleado=g.id_empleado
          LEFT JOIN dbo.sgcc_evento_asistencia ea ON ea.id_estudiante=e.id_estudiante AND ea.id_evento=?
          WHERE em.id_usuario=? AND em.EstadoEmpleado=N'Activo'
            AND i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')
            AND EXISTS(SELECT 1 FROM dbo.evento_departamento ev JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE ev.id_evento=? AND CAST(ev.fecha_inicio AS date) BETWEEN CAST(COALESCE(g.fecha_inicio,p.fecha_inicio) AS date) AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date))
          ORDER BY alumno,matricula
        """,uid,evento,uid,evento));
    }
    // [BÁSICO] Función/método registrar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> registrar(int evento,Map<String,Object> body,HttpSession ses){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes.
        Integer uid=usuario(ses);if(uid==null)return sinPermiso();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(body==null)return ResponseEntity.badRequest().body(Map.of("mensaje","Faltan los datos"));
        // [BÁSICO] Prepara un valor llamado alumno; se reutiliza en las instrucciones siguientes.
        Integer alumno=NumeroEntero.entre(body.get("id_estudiante"),1,Integer.MAX_VALUE);
        // [BÁSICO] Prepara un valor llamado metodo; se reutiliza en las instrucciones siguientes.
        String metodo=body.get("metodo") instanceof String m?m:"";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(alumno==null||!(metodo.equals("LISTA")||metodo.equals("OBSERVACION")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","Selecciona alumno y método LISTA u OBSERVACION"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!pertenece(uid,alumno,evento))return ResponseEntity.status(403).body(Map.of("mensaje","Solo puedes registrar alumnos de tus grupos"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado habilitado; se reutiliza en las instrucciones siguientes.
        Integer habilitado=sql.queryForObject("""
          SELECT COUNT(*) FROM dbo.evento_departamento
          WHERE id_evento=? AND estado_evento<>N'Cancelado'
            AND fecha_inicio<=SYSDATETIME()
            AND fecha_fin>=DATEADD(DAY,-30,SYSDATETIME())
        """,Integer.class,evento);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(habilitado==null||habilitado==0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","Solo se registra asistencia desde el inicio y hasta 30 días después del cierre"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
          INSERT INTO dbo.sgcc_evento_asistencia(id_evento,id_estudiante,id_usuario_docente,metodo)
          SELECT ?,?,?,? WHERE NOT EXISTS(
             SELECT 1 FROM dbo.sgcc_evento_asistencia WITH(UPDLOCK,HOLDLOCK)
             WHERE id_evento=? AND id_estudiante=?)
        """,evento,alumno,uid,metodo,evento,alumno);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje",n==1?"Asistencia confirmada":"Ya existía una confirmación; no se contó dos veces",
                                        "registrado",n==1));
    }
    // [BÁSICO] Función/método paseLista: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> paseLista(int evento,Map<String,Object> body,HttpSession ses){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes.
        Integer uid=usuario(ses);if(uid==null)return sinPermiso();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object valores=body==null?null:body.get("alumnos");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!(valores instanceof List<?> recibidos) || recibidos.isEmpty() || recibidos.size()>500)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","Selecciona entre 1 y 500 alumnos"));
        // [BÁSICO] Prepara un valor llamado ids; se reutiliza en las instrucciones siguientes.
        java.util.Set<Integer> ids=new java.util.LinkedHashSet<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Object valor:recibidos){
            // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
            Integer id=NumeroEntero.entre(valor,1,Integer.MAX_VALUE);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(id==null||!ids.add(id)||!pertenece(uid,id,evento))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.badRequest().body(Map.of("mensaje","Lista duplicada o con estudiantes ajenos al docente"));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado habilitado; se reutiliza en las instrucciones siguientes.
        Integer habilitado=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.evento_departamento
            WHERE id_evento=? AND estado_evento<>N'Cancelado'
              AND fecha_inicio<=SYSDATETIME()
              AND fecha_fin>=DATEADD(DAY,-30,SYSDATETIME())
        """,Integer.class,evento);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(habilitado==null||habilitado==0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","No se registra asistencia antes de iniciar ni después de 30 días del cierre"));
        // [BÁSICO] Prepara un valor llamado nuevos; se reutiliza en las instrucciones siguientes.
        int nuevos=0;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(Integer id:ids){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            nuevos+=sql.update("""
                INSERT INTO dbo.sgcc_evento_asistencia(id_evento,id_estudiante,id_usuario_docente,metodo)
                SELECT ?,?,?,N'LISTA' WHERE NOT EXISTS(
                    SELECT 1 FROM dbo.sgcc_evento_asistencia WITH(UPDLOCK,HOLDLOCK)
                    WHERE id_evento=? AND id_estudiante=?)
            """,evento,id,uid,evento,id);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Pase de lista guardado", "nuevos",nuevos,
                                        "yaRegistrados",ids.size()-nuevos));
    }
    // [BÁSICO] Función/método corregir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> corregir(int evento,int alumno,HttpSession ses){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes.
        Integer uid=usuario(ses);if(uid==null)return sinPermiso();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!pertenece(uid,alumno,evento))return ResponseEntity.status(403).body(Map.of("mensaje","Estudiante no pertenece a tus grupos"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado enPlazo; se reutiliza en las instrucciones siguientes.
        Integer enPlazo=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.evento_departamento WITH(UPDLOCK,HOLDLOCK) WHERE id_evento=? AND estado_evento<>N'Cancelado'
              AND fecha_inicio<=SYSDATETIME() AND fecha_fin>=DATEADD(DAY,-30,SYSDATETIME())
        """,Integer.class,evento);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(enPlazo==null||enPlazo==0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","El periodo de corrección de asistencia terminó"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
            DELETE FROM dbo.sgcc_evento_asistencia
            WHERE id_evento=? AND id_estudiante=? AND id_usuario_docente=?
        """,evento,alumno,uid);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(n==0)return ResponseEntity.status(409).body(Map.of("mensaje","No puedes retirar un registro hecho por otro docente o que no existe"));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Registro retirado; el conteo fue actualizado"));
    }
}
