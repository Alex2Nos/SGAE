// [BÁSICO] Código de Java / inscripciones que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/inscripciones/InscripcionService.java.md
package sgae.modulos.inscripciones;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.*;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase InscripcionService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class InscripcionService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.creditos.CreditoService creditos;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.autenticacion.NuevoIngresoLocalService nuevo;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.autenticacion.CredencialesInscripcionService credenciales;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public InscripcionService(SqlRepository jdbc, sgae.modulos.creditos.CreditoService creditos, sgae.modulos.autenticacion.NuevoIngresoLocalService nuevo, sgae.modulos.autenticacion.CredencialesInscripcionService credenciales) { this.jdbc = jdbc; this.creditos=creditos; this.nuevo=nuevo; this.credenciales=credenciales; }

    // [BÁSICO] Función/método uid: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private Integer uid(HttpSession s) {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object id = s.getAttribute("userId");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return id instanceof Number n ? n.intValue() : null;
    }
    // [BÁSICO] Función/método autorizado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado autorizado; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean autorizado(HttpSession s) {
        // [BÁSICO] Prepara un valor llamado rol; se reutiliza en las instrucciones siguientes.
        String rol = (String) s.getAttribute("role");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "alumno".equals(rol) || "departamento".equals(rol)
            || "secretaria".equals(rol);
    }

    // [BÁSICO] Función/método esGrupoDelDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado esGrupoDelDocente; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean esGrupoDelDocente(HttpSession s, int grupo) {
        // [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes.
        Integer usuario = uid(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (usuario == null) return false;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado count; se reutiliza en las instrucciones siguientes.
        Integer count = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.grupo g
            JOIN dbo.empleado e ON e.id_empleado=g.id_empleado
            WHERE g.id_grupo=? AND e.id_usuario=? AND e.EstadoEmpleado=N'Activo'
        """, Integer.class, grupo, usuario);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return count != null && count > 0;
    }

    // [BÁSICO] Función/método getIdEstudiantePropio: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado getIdEstudiantePropio; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private Integer getIdEstudiantePropio(HttpSession s) {
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        Integer id=uid(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(id==null||!"alumno".equals(s.getAttribute("role")))return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return jdbc.query("SELECT e.id_estudiante FROM dbo.estudiante e JOIN dbo.usuario u ON u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control WHERE e.id_usuario=? AND u.usuario_activo=1 AND (SELECT COUNT(*) FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario)=1",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs->rs.next()?rs.getInt(1):null,id);
    }

    // [BÁSICO] Función/método getIdEstudiante: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado getIdEstudiante; se reutiliza en las instrucciones siguientes.
    private Integer getIdEstudiante(String nc) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (nc == null) return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado filas; se reutil…
        var filas=jdbc.queryForList("SELECT id_estudiante FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE numero_control=?",Integer.class,nc);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return filas.size()==1?filas.getFirst():null;
    }
    // [BÁSICO] Función/método denegado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> denegado() {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso restringido"));
    }
    // [BÁSICO] Función/método invalido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado invalido; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> invalido(String m) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.badRequest().body(Map.of("mensaje", m));
    }

    // [BÁSICO] Función/método recontarGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado recontarGrupo; se reutiliza en las instrucciones siguientes.
    private void recontarGrupo(int idGrupo) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            UPDATE dbo.grupo SET lugares_reservados=(
              SELECT COUNT(*) FROM dbo.inscripcion
              WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada'))
            WHERE id_grupo=?
        """, idGrupo, idGrupo);
    }


    // [BÁSICO] Función/método periodoActual: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    public ResponseEntity<?> periodoActual() {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> rows = jdbc.queryForList("""
            SELECT id_periodo AS id, nombre_periodo AS nombre
            FROM dbo.periodo WHERE periodo_actual=1
            ORDER BY id_periodo DESC
        """);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(rows.isEmpty() ? Map.of() : rows.get(0));
    }


    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> listar(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado idEst; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Integer idEst = getIdEstudiantePropio(session);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idEst == null) return ResponseEntity.ok(List.of());

        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return listarExpediente(idEst,false);
    }
    // [BÁSICO] Función/método listarNuevoIngreso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado list…
    public ResponseEntity<?> listarNuevoIngreso(int idEst){if(!nuevo.elegible(idEst))return denegado();return listarExpediente(idEst,true);}
    // [BÁSICO] Función/método listarExpediente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado listarExpediente; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> listarExpediente(int idEst,boolean provisional){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> rows = jdbc.queryForList("""
            SELECT i.id_inscripcion AS id,
                   e.numero_control AS matricula,
                   a.nombre_actividad AS actividad,
                   g.nombre_grupo AS grupo,
                   COALESCE(g.horario_texto, N'Por definir') AS horario,
                   l.nombre_lugar AS lugar, l.ambito_espacio AS ambitoLugar,
                   g.tipo_grupo AS tipoGrupo,
                   CASE WHEN ?=0 THEN COALESCE(NULLIF(LTRIM(RTRIM(CONCAT(em.nombres,N' ',em.primerApellido,N' ',em.segundoApellido))),N''),g.docente_texto) END AS docente,
                   g.id_grupo AS idGrupo,
                   g.id_actividad AS idActividad,
                   g.id_periodo AS periodoId,
                   p.nombre_periodo AS periodo,
                   i.estado_inscripcion AS estado,
                   i.estado_admision AS admision,
                   CONVERT(varchar(10), i.fecha_inscripcion, 23) AS fechaInscripcion,
                   COALESCE(i.motivo_baja,CASE WHEN i.via_inscripcion LIKE N'Baja: %' THEN SUBSTRING(i.via_inscripcion,7,300) END) AS motivoBaja
            FROM dbo.inscripcion i
            JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar
            LEFT JOIN dbo.empleado em ON em.id_empleado=g.id_empleado
            WHERE i.id_estudiante=? AND (?=0 OR p.periodo_actual=1)
            ORDER BY i.id_inscripcion DESC
        """, provisional?1:0,idEst,provisional?1:0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var i:rows)if(java.util.Set.of("Inscrito","Activo").contains(String.valueOf(i.get("estado"))))i.put("ajustes",sgae.modulos.jefatura.ProgramacionService.proximas(jdbc,((Number)i.get("idGrupo")).intValue()));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(rows);
    }

    // [BÁSICO] Función/método inscribir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> inscribir(Map<String, Object> body,
                              // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                       HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!"alumno".equals(session.getAttribute("role"))) return denegado();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return inscribirComun(body,getIdEstudiantePropio(session),uid(session),false);
    }
    // [BÁSICO] Función/método inscribirNuevoIngreso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> inscribirNuevoIngreso(Map<String,Object> body,int idEst){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return inscribirComun(body,idEst,null,true);
    }
    // [BÁSICO] Función/método inscribirComun: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado inscribirComun; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> inscribirComun(Map<String,Object> body,Integer idEst,Integer actor,boolean provisional){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (body == null) return invalido("Faltan datos de inscripción");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado apertura; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> apertura=jdbc.queryForList("""
            SELECT habilitado,fecha_inicio,fecha_fin FROM dbo.sgcc_ventana_activacion WITH(HOLDLOCK)
            WHERE id_ventana=1
            """);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        java.time.LocalDate hoyCampus=java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(apertura.isEmpty() || !Boolean.TRUE.equals(apertura.get(0).get("habilitado")) ||
           hoyCampus.isBefore(((java.sql.Date)apertura.get(0).get("fecha_inicio")).toLocalDate()) ||
           hoyCampus.isAfter(((java.sql.Date)apertura.get(0).get("fecha_fin")).toLocalDate()))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(403).body(Map.of("mensaje",
                "La inscripción ordinaria está cerrada. Para inscripciones fuera de plazo acude a Jefatura con tu NoControl."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (idEst == null)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("No se encontró el registro de estudiante para esta cuenta. " +
                "Verifica la activación de tu cuenta o solicita revisión a Jefatura.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado identidad; se re…
        var identidad=jdbc.queryForList("SELECT numero_control,situacion_registro,semestre_actual,id_carrera,id_turno FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",idEst);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(identidad.isEmpty()||(!provisional&&!String.valueOf(identidad.get(0).get("numero_control")).matches("[0-9]{8}"))||!"Activo".equals(identidad.get(0).get("situacion_registro"))||(provisional&&!nuevo.elegible(idEst)))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(403).body(Map.of("mensaje","Tu expediente requiere confirmación institucional antes de inscribirte."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!IdentidadInscripcion.valida(jdbc,idEst))return invalido("El expediente está vinculado a una cuenta incompatible; solicita revisión institucional.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!creditos.permiteInscripcion(idEst))return ResponseEntity.status(409).body(Map.of("mensaje","No puedes inscribirte: límite de actividades/créditos o expediente en revisión. Consulta Mis créditos complementarios o Secretaría."));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object grupoObj = body.get("id_grupo");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (grupoObj == null) return invalido("Falta el grupo a inscribirse");
        // [BÁSICO] Prepara un valor llamado idGrupo; se reutiliza en las instrucciones siguientes.
        int idGrupo;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        try { idGrupo = Integer.parseInt(String.valueOf(grupoObj)); }
        catch (NumberFormatException e) { return invalido("Identificador de grupo no válido"); }

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado grupos; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> grupos = jdbc.queryForList("""
            SELECT g.id_periodo, COALESCE(g.cupo_liberado,g.cupo_maximo) AS cupo_maximo, g.estado_grupo, g.tipo_grupo,
                   g.fecha_cierre_inscripcion, a.estado_publicacion, p.periodo_actual,p.periodo_activo,
                   CASE WHEN CAST(p.fecha_fin AS date)>=CAST(? AS date) AND (g.fecha_fin IS NULL OR CAST(g.fecha_fin AS date)>=CAST(? AS date)) THEN 1 ELSE 0 END AS plazoVigente
            FROM dbo.grupo g WITH (UPDLOCK,HOLDLOCK) JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
            WHERE g.id_grupo=?
        """, java.sql.Date.valueOf(hoyCampus),java.sql.Date.valueOf(hoyCampus),idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (grupos.isEmpty()) return invalido("El grupo no existe");
        // [BÁSICO] Prepara un valor llamado dg; se reutiliza en las instrucciones siguientes.
        Map<String,Object> dg = grupos.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!IdentidadInscripcion.tipoValido(dg.get("tipo_grupo")))return invalido("Tipo de grupo no reconocido; solicita revisión.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!"Activo".equals(String.valueOf(dg.get("estado_grupo"))) ||
                !"Publicado".equals(String.valueOf(dg.get("estado_publicacion"))) ||
                !Boolean.TRUE.equals(dg.get("periodo_actual")) || !Boolean.TRUE.equals(dg.get("periodo_activo")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("La actividad no está publicada o no pertenece al periodo actual");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!Integer.valueOf(1).equals(dg.get("plazoVigente")))return invalido("El periodo o el grupo ya terminó.");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object cierre = dg.get("fecha_cierre_inscripcion");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (cierre != null) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            java.time.LocalDate fechaLimite = cierre instanceof java.sql.Date
                ? ((java.sql.Date)cierre).toLocalDate()
                : (cierre instanceof java.time.LocalDate fecha ? fecha
                    : java.time.LocalDate.parse(String.valueOf(cierre).substring(0, 10)));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (fechaLimite.isBefore(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("El plazo de inscripción para este grupo ya terminó");
        }

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!(dg.get("cupo_maximo") instanceof Number cupo)||cupo.intValue()<1)return invalido("El grupo requiere un cupo válido.");
        // [BÁSICO] Prepara un valor llamado idPeriodo; se reutiliza en las instrucciones siguientes.
        int idPeriodo = ((Number) dg.get("id_periodo")).intValue();

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado dup; se reutiliza en las instrucciones siguientes.
        Integer dup = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_estudiante=? AND id_periodo=?
              AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
        """, Integer.class, idEst, idPeriodo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (dup != null && dup > 0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(
                Map.of("mensaje", "Ya tienes una inscripción vigente en este periodo"));

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ocupados; se reutiliza en las instrucciones siguientes.
        Integer ocupados = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
        """, Integer.class, idGrupo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (ocupados != null && ocupados >= ((Number) dg.get("cupo_maximo")).intValue())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(
                Map.of("mensaje", "El grupo no tiene lugares disponibles"));

        // [BÁSICO] Prepara un valor llamado estado; se reutiliza en las instrucciones siguientes.
        String estado = "Selectivo".equals(String.valueOf(dg.get("tipo_grupo")))
            ? "Pendiente" : "Inscrito";

        // [BÁSICO] Prepara un valor llamado via; se reutiliza en las instrucciones siguientes.
        String via = provisional?"Nuevo ingreso presencial":"Portal alumno";
        // [BÁSICO] Prepara un valor llamado admisionAutomatica; se reutiliza en las instrucciones siguientes.
        boolean admisionAutomatica = provisional && "Extraescolar".equals(dg.get("tipo_grupo"));
        // [BÁSICO] Prepara un valor llamado admision; se reutiliza en las instrucciones siguientes.
        String admision = admisionAutomatica ? "Validada" : "Pendiente";
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object semestreEntrada=identidad.get(0).get("semestre_actual");
        // [BÁSICO] Prepara un valor llamado semestre; se reutiliza en las instrucciones siguientes.
        Integer semestre=sgae.comun.validacion.NumeroEntero.entre(semestreEntrada,1,12);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        if(semestre==null||identidad.get(0).get("id_carrera")==null||String.valueOf(identidad.get(0).get("id_carrera")).isBlank()||identidad.get(0).get("id_turno")==null)return invalido("Los datos académicos del padrón requieren revisión de Jefatura.");

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        Number newId = jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.inscripcion(id_estudiante,id_grupo,id_periodo,
                estado_inscripcion,estado_admision,via_inscripcion,
                id_usuario_registro,semestre_estudiante,fecha_validacion)
            OUTPUT INSERTED.id_inscripcion INTO @nuevos
            VALUES(?,?,?,?,?,?,?,?,CASE WHEN ?=1 THEN SYSDATETIME() ELSE NULL END); SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """, Number.class, idEst, idGrupo, idPeriodo, estado, admision, via, actor, semestre, admisionAutomatica ? 1 : 0);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(admisionAutomatica) jdbc.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha) VALUES(NULL,N'ADMISION_PADRON_AUTOMATICA',N'inscripcion',?,N'Admisión ordinaria por padrón autorizado; no implica acreditación',SYSDATETIME())",String.valueOf(newId));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        recontarGrupo(idGrupo);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(201).body(Map.of(
            "mensaje", "Inscripción registrada en SQL Server",
            "id", newId,
            "estado", estado, "admision", admision
        ));
    }

    // [BÁSICO] Función/método baja: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> baja(int id,
                              // [BÁSICO] Prepara un valor llamado body; se reutiliza en las instrucciones siguientes.
                                  Map<String, Object> body,
                              // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                  HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        if (!Set.of("departamento","secretaria","alumno").contains(String.valueOf(session.getAttribute("role"))) || uid(session)==null) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if ("alumno".equals(session.getAttribute("role"))) return ResponseEntity.status(403).body(Map.of("mensaje","Solicita tu baja en Actividades Extraescolares."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado insc; se reutiliza en las instrucciones siguientes.
        Map<String,Object> insc = jdbc.query("""
            SELECT id_inscripcion,id_estudiante,id_grupo,estado_inscripcion
            FROM dbo.inscripcion WITH (UPDLOCK,HOLDLOCK) WHERE id_inscripcion=?
        """, rs -> rs.next() ? Map.of(
            "id_inscripcion", rs.getInt(1),
            "id_estudiante",  rs.getInt(2),
            "id_grupo",       rs.getInt(3),
            "estado",         rs.getString(4)
        ) : null, id);

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (insc == null) return ResponseEntity.notFound().build();


        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado vigente; se reutiliza en las instrucciones siguientes.
        Integer vigente=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            WHERE i.id_inscripcion=? AND p.periodo_actual=1 AND p.periodo_activo=1
              AND p.fecha_fin>=? AND (g.fecha_fin IS NULL OR g.fecha_fin>=?)
            """,Integer.class,id,java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!Integer.valueOf(1).equals(vigente))return invalido("La baja histórica requiere rectificación institucional.");
        // [BÁSICO] Prepara un valor llamado estadoActual; se reutiliza en las instrucciones siguientes.
        String estadoActual = (String) insc.get("estado");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!Set.of("Inscrito","Activo","Pendiente").contains(estadoActual))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Solo se puede dar de baja una inscripción vigente (Inscrito, Activo o Pendiente)");

        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object motivoEntrada=body==null?null:body.get("motivo");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(motivoEntrada!=null && !(motivoEntrada instanceof String))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El motivo de baja debe ser texto.");
        // [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes.
        String motivo = motivoEntrada instanceof String m ? m.trim() : "";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(motivo.isBlank())return invalido("Indica el motivo de baja.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(motivo.length()>300) return invalido("El motivo de baja no puede superar 300 caracteres.");

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            UPDATE dbo.inscripcion SET estado_inscripcion=N'Cancelada',
                motivo_baja=? WHERE id_inscripcion=?
        """, motivo, id);

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        recontarGrupo(((Number) insc.get("id_grupo")).intValue());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Baja registrada en SQL Server"));
    }

    // [BÁSICO] Función/método cambiarGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> cambiarGrupo(int id,
                              // [BÁSICO] Prepara un valor llamado body; se reutiliza en las instrucciones siguientes.
                                          Map<String, Object> body,
                              // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                          HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!"departamento".equals(session.getAttribute("role")) || uid(session)==null) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (body == null) return invalido("Falta el grupo de destino");

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado insc; se reutiliza en las instrucciones siguientes.
        Map<String,Object> insc = jdbc.query("""
            SELECT i.id_inscripcion,i.id_estudiante,i.id_grupo,i.estado_inscripcion,
                   g.id_actividad,g.tipo_grupo,i.id_periodo
            FROM dbo.inscripcion i WITH (UPDLOCK,HOLDLOCK) JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            WHERE i.id_inscripcion=?
        """, rs -> rs.next() ? Map.of(
            "id_inscripcion", rs.getInt(1),
            "id_estudiante",  rs.getInt(2),
            "id_grupo",       rs.getInt(3),
            "estado",         java.util.Objects.toString(rs.getString(4),""),
            "id_actividad",   rs.getInt(5),
            "tipo_grupo",     java.util.Objects.toString(rs.getString(6),""),
            "id_periodo",    rs.getInt(7)
        ) : null, id);

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (insc == null) return ResponseEntity.notFound().build();

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!Set.of("Inscrito","Activo").contains(String.valueOf(insc.get("estado"))))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Solo se puede cambiar el grupo de una inscripción vigente (Inscrito o Activo)");

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado plazo; se reutil…
        Integer plazo=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1 AND periodo_activo=1 AND fecha_limite_cambios>=? AND fecha_fin>=?",Integer.class,insc.get("id_periodo"),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(plazo==null||plazo==0)return invalido("El periodo no admite cambios de grupo o venció el plazo. Solicita revisión autorizada.");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object nuevoObj = body.get("id_grupo_nuevo");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (nuevoObj == null) return invalido("Falta el nuevo grupo");
        // [BÁSICO] Prepara un valor llamado idGrupoNuevo; se reutiliza en las instrucciones siguientes.
        int idGrupoNuevo;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        try { idGrupoNuevo = Integer.parseInt(String.valueOf(nuevoObj)); }
        catch (NumberFormatException e) { return invalido("Identificador de grupo no válido"); }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (idGrupoNuevo == ((Number) insc.get("id_grupo")).intValue())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El estudiante ya está inscrito en ese grupo");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado grupoInfo; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> grupoInfo = jdbc.queryForList("""
            SELECT id_actividad,tipo_grupo,COALESCE(cupo_liberado,cupo_maximo) AS cupo_maximo,estado_grupo,id_periodo,CASE WHEN fecha_fin IS NULL OR CAST(fecha_fin AS date)>=? THEN 1 ELSE 0 END AS plazoVigente FROM dbo.grupo WITH (UPDLOCK,HOLDLOCK) WHERE id_grupo=?
        """, java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),idGrupoNuevo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (grupoInfo.isEmpty()) return invalido("El nuevo grupo no existe");
        // [BÁSICO] Prepara un valor llamado ng; se reutiliza en las instrucciones siguientes.
        Map<String,Object> ng = grupoInfo.get(0);

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!insc.get("id_actividad").equals(ng.get("id_actividad")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El nuevo grupo debe ser de la misma actividad");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!IdentidadInscripcion.tipoValido(insc.get("tipo_grupo")) || !IdentidadInscripcion.tipoValido(ng.get("tipo_grupo")) || !insc.get("tipo_grupo").equals(ng.get("tipo_grupo")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El tipo de grupo debe coincidir (Extraescolar o Selectivo)");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!insc.get("id_periodo").equals(ng.get("id_periodo")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El nuevo grupo debe pertenecer al mismo periodo escolar");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!Integer.valueOf(1).equals(ng.get("plazoVigente")) || !"Activo".equals(String.valueOf(ng.get("estado_grupo"))))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El nuevo grupo no está disponible");

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!(ng.get("cupo_maximo") instanceof Number cupo)||cupo.intValue()<1)return invalido("El grupo de destino requiere un cupo válido.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ocupados; se reutiliza en las instrucciones siguientes.
        Integer ocupados = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion WITH (UPDLOCK,HOLDLOCK)
            WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
              AND id_inscripcion<>?
        """, Integer.class, idGrupoNuevo, id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (ocupados != null && ocupados >= ((Number) ng.get("cupo_maximo")).intValue())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(
                Map.of("mensaje", "El nuevo grupo no tiene lugares disponibles"));

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado resultados; se reutiliza en las instrucciones siguientes.
        Integer resultados=jdbc.queryForObject("""
            SELECT (SELECT COUNT(*) FROM dbo.asistencia WHERE id_inscripcion=?) +
                   (SELECT COUNT(*) FROM dbo.calificacion WHERE id_inscripcion=?) +
                   (SELECT COUNT(*) FROM dbo.evaluacion_departamento WHERE id_inscripcion=?) +
                   (SELECT COUNT(*) FROM dbo.calificacion_tarea WHERE id_inscripcion=?)
        """,Integer.class,id,id,id,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(resultados!=null&&resultados>0)return ResponseEntity.status(409).body(Map.of("mensaje","El alumno ya tiene resultados en este grupo. Un cambio requiere revisión académica documentada."));
        // [BÁSICO] Prepara un valor llamado idGrupoAnterior; se reutiliza en las instrucciones siguientes.
        int idGrupoAnterior = ((Number) insc.get("id_grupo")).intValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.inscripcion SET id_grupo=? WHERE id_inscripcion=?",
            idGrupoNuevo, id);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        recontarGrupo(idGrupoAnterior);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        recontarGrupo(idGrupoNuevo);

        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Cambio de grupo registrado en SQL Server"));
    }


    // [BÁSICO] Función/método grupoInscritos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado grupoInscritos; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, se…
    public ResponseEntity<?> grupoInscritos(int id, HttpSession session) {
        // [BÁSICO] Prepara un valor llamado role; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String role = (String) session.getAttribute("role");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (role == null || !Set.of("departamento","maestro","secretaria").contains(role))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if ("maestro".equals(role) && !esGrupoDelDocente(session,id)) return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT e.numero_control AS nc,
                   LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,
                       CASE WHEN e.primerApellidoLegalEstudiante IS NULL THEN ''
                            ELSE ' ' + e.primerApellidoLegalEstudiante END,
                       CASE WHEN e.segundoApellidoLegalEstudiante IS NULL THEN ''
                            ELSE ' ' + e.segundoApellidoLegalEstudiante END))) AS nombre,
                   i.id_inscripcion AS id,
                   i.estado_inscripcion AS estado,
                   CONVERT(varchar(10), i.fecha_inscripcion, 23) AS fechaInscripcion
            FROM dbo.inscripcion i
            JOIN dbo.estudiante e ON e.id_estudiante = i.id_estudiante
            WHERE i.id_grupo = ?
              AND i.estado_inscripcion NOT IN (N'Cancelada', N'Rechazada')
            ORDER BY e.primerApellidoLegalEstudiante, e.nombreLegalEstudiante
        """, id));
    }

    // [BÁSICO] Función/método inscribirExcepcional: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> inscribirExcepcional(int id,
            // [BÁSICO] Prepara un valor llamado body; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            Map<String, Object> body, HttpSession session) {
        // [BÁSICO] Prepara un valor llamado role; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String role = (String) session.getAttribute("role");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (role == null || !Set.of("departamento","maestro").contains(role)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if ("maestro".equals(role) && !esGrupoDelDocente(session,id)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (body == null) return invalido("Faltan datos del estudiante");

        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object ncObj = body.get("nc");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (ncObj == null || String.valueOf(ncObj).isBlank())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Falta el número de control del estudiante");
        // [BÁSICO] Prepara un valor llamado nc; se reutiliza en las instrucciones siguientes.
        String nc = String.valueOf(ncObj).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!nc.matches("[0-9]{8}"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("La matrícula debe contener exactamente 8 dígitos, sin letras ni espacios.");

        // [BÁSICO] Prepara un valor llamado idEst; se reutiliza en las instrucciones siguientes.
        Integer idEst = getIdEstudiante(nc);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (idEst == null) return invalido("No existe un expediente inequívoco con ese número de control. Solicita revisión.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado expediente; se r…
        var expediente=jdbc.queryForList("SELECT situacion_registro,semestre_actual,id_carrera,id_turno,id_usuario FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",idEst);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(expediente.isEmpty()||!"Activo".equals(expediente.get(0).get("situacion_registro")))return invalido("El expediente no está activo; Jefatura debe revisarlo.");
        // [BÁSICO] Prepara un valor llamado datosAcademicos; se reutiliza en las instrucciones siguientes.
        var datosAcademicos=expediente.get(0);
        // [BÁSICO] Prepara un valor llamado semestre; se reutiliza en las instrucciones siguientes.
        Integer semestre=sgae.comun.validacion.NumeroEntero.entre(datosAcademicos.get("semestre_actual"),1,12);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(semestre==null||datosAcademicos.get("id_carrera")==null||String.valueOf(datosAcademicos.get("id_carrera")).isBlank()||datosAcademicos.get("id_turno")==null)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Los datos académicos del padrón requieren revisión de Jefatura.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!IdentidadInscripcion.valida(jdbc,idEst))return invalido("El expediente está vinculado a una cuenta incompatible; solicita revisión institucional.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(datosAcademicos.get("id_usuario")==null && semestre==1)return invalido("Nuevo ingreso sin cuenta: utiliza el padrón y la inscripción presencial; las credenciales se generan al cierre.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(datosAcademicos.get("id_usuario")==null && !"departamento".equals(role))return invalido("El alta excepcional sin cuenta debe atenderse en Jefatura para entregar las credenciales.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!creditos.permiteInscripcion(idEst))return invalido("El alumno alcanzó un límite académico o tiene un expediente en revisión; consulta su seguimiento.");

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado dg; se reutiliza en las instrucciones siguientes.
        var dg = jdbc.query("""
            SELECT id_periodo, COALESCE(cupo_liberado,cupo_maximo) AS cupo_maximo, estado_grupo, tipo_grupo, fecha_cierre_inscripcion FROM dbo.grupo WITH (UPDLOCK,HOLDLOCK) WHERE id_grupo=?
        """, rs -> rs.next() ? Map.of(
            "id_periodo", rs.getInt(1),
            "cupo_maximo", rs.getInt(2),
            "estado", java.util.Objects.toString(rs.getString(3),""),
            "tipo", java.util.Objects.toString(rs.getString(4),""),
            "cierre", java.util.Objects.toString(rs.getDate(5),"")
        ) : null, id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (dg == null) return invalido("Grupo no encontrado");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!IdentidadInscripcion.tipoValido(dg.get("tipo")))return invalido("Tipo de grupo no reconocido; solicita revisión.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!(dg.get("cupo_maximo") instanceof Number cupo)||cupo.intValue()<1)return invalido("El grupo requiere un cupo válido.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        if("maestro".equals(role)&&!String.valueOf(dg.get("cierre")).isBlank()&&java.time.LocalDate.parse(String.valueOf(dg.get("cierre"))).isBefore(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))))return invalido("El plazo del grupo terminó; solicita autorización de Jefatura.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!"Activo".equals(String.valueOf(dg.get("estado"))))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El grupo no está disponible para inscripciones");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado publicada; se re…
        Integer publicada=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo g JOIN dbo.actividad a ON a.id_actividad=g.id_actividad WHERE g.id_grupo=? AND a.estado_publicacion=N'Publicado'",Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!Integer.valueOf(1).equals(publicada))return invalido("La actividad debe estar publicada antes de inscribir al estudiante.");
        {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado actual; se reutiliza en las instrucciones siguientes.
            Integer actual = jdbc.queryForObject(
                "SELECT COUNT(*) FROM dbo.periodo p JOIN dbo.grupo g ON g.id_periodo=p.id_periodo WHERE p.id_periodo=? AND g.id_grupo=? AND p.periodo_actual=1 AND p.periodo_activo=1 AND p.fecha_fin>=? AND (g.fecha_fin IS NULL OR g.fecha_fin>=?) AND (p.fecha_inicio<=? OR EXISTS(SELECT 1 FROM dbo.sgcc_ventana_activacion w WHERE w.id_ventana=1 AND w.habilitado=1 AND ? BETWEEN w.fecha_inicio AND w.fecha_fin))",
                Integer.class, dg.get("id_periodo"),id,java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (actual == null || actual == 0)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("Solo se permiten inscripciones excepcionales en el periodo actual");
        }

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ocupados; se reutiliza en las instrucciones siguientes.
        Integer ocupados = jdbc.queryForObject(
            "SELECT COUNT(*) FROM dbo.inscripcion WITH (UPDLOCK,HOLDLOCK) WHERE id_grupo=? AND estado_inscripcion NOT IN (N'Cancelada',N'Rechazada')",
            Integer.class, id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (ocupados != null && ocupados >= ((Number) dg.get("cupo_maximo")).intValue())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","El grupo no tiene cupo disponible"));

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado existente; se reutiliza en las instrucciones siguientes.
        var existente = jdbc.queryForList(
            "SELECT id_inscripcion FROM dbo.inscripcion WITH (UPDLOCK,HOLDLOCK) WHERE id_estudiante=? AND id_grupo=? AND estado_inscripcion NOT IN (N'Cancelada',N'Rechazada')",
            idEst, id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!existente.isEmpty())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El estudiante ya tiene inscripción vigente en este grupo");

        // [BÁSICO] Prepara un valor llamado idPeriodo; se reutiliza en las instrucciones siguientes.
        Integer idPeriodo = ((Number) dg.get("id_periodo")).intValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado enPeriodo; se reutiliza en las instrucciones siguientes.
        Integer enPeriodo = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion WITH (UPDLOCK,HOLDLOCK) WHERE id_estudiante=? AND id_periodo=?
            AND estado_inscripcion NOT IN (N'Cancelada',N'Rechazada')
        """, Integer.class, idEst, idPeriodo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (enPeriodo != null && enPeriodo > 0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje", "El estudiante ya tiene una inscripción vigente en este periodo"));
        // [BÁSICO] Prepara un valor llamado estado; se reutiliza en las instrucciones siguientes.
        String estado = "Selectivo".equals(String.valueOf(dg.get("tipo"))) ? "Pendiente" : "Inscrito";

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        Number newId = jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.inscripcion(id_estudiante,id_grupo,id_periodo,
                estado_inscripcion,estado_admision,via_inscripcion,id_usuario_registro,semestre_estudiante)
            OUTPUT INSERTED.id_inscripcion INTO @nuevos
            VALUES(?,?,?,?,N'Pendiente',?,?,?); SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """, Number.class, idEst, id, idPeriodo, estado,
            "departamento".equals(role)?"Excepcional Jefatura":"Excepcional Docente", uid(session), semestre);

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        recontarGrupo(id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("departamento".equals(role)&&semestre>1){
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            return ResponseEntity.status(201).header("Cache-Control","no-store").body(Map.of("mensaje","Inscripción excepcional registrada.","credencial",credenciales.emitir(idEst,uid(session)),"id",newId,"estado",estado));
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(201).body(Map.of(
            "mensaje", "Inscripción registrada. La cuenta existente se conserva sin cambios.",
            "id", newId, "estado", estado));
    }

    // [BÁSICO] Función/método articulosLectura: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> articulosLectura(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (session.getAttribute("userId") == null) return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT nombre_articulo AS nombre,
                   descripcion,
                   unidad,
                   existencia,
                   punto_reorden AS minimo,
                   CASE WHEN articulo_activo = 1 THEN 'Activo' ELSE 'Inactivo' END AS estado
            FROM dbo.inventario_articulo
            ORDER BY nombre_articulo
        """));
    }

    // [BÁSICO] Función/método esSecretariaOJefe: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado esSecretariaOJefe; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean esSecretariaOJefe(HttpSession session) {
        // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String r = (String) session.getAttribute("role");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "secretaria".equals(r) || "departamento".equals(r);
    }

    // [BÁSICO] Función/método inscritosPorGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> inscritosPorGrupo(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!esSecretariaOJefe(session)) return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> rows = jdbc.queryForList("""
            SELECT
                a.id_actividad   AS idActividad,
                a.nombre_actividad AS actividad,
                g.id_grupo       AS idGrupo,
                g.nombre_grupo   AS grupo,
                g.horario_texto  AS horario,
                g.tipo_grupo     AS tipo,
                g.cupo_maximo    AS cupo,
                g.lugares_reservados AS inscritos,
                g.docente_texto  AS docente,
                e.numero_control AS nc,
                LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,
                    CASE WHEN e.primerApellidoLegalEstudiante IS NULL THEN '' ELSE ' ' + e.primerApellidoLegalEstudiante END,
                    CASE WHEN e.segundoApellidoLegalEstudiante IS NULL THEN '' ELSE ' ' + e.segundoApellidoLegalEstudiante END))) AS nombre,
                i.estado_inscripcion AS estado,
                CONVERT(varchar(10), i.fecha_inscripcion, 23) AS fechaInscripcion
            FROM dbo.inscripcion i
            JOIN dbo.estudiante e ON e.id_estudiante = i.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo = i.id_grupo
            JOIN dbo.actividad a ON a.id_actividad = g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            WHERE p.periodo_actual=1 AND i.estado_inscripcion NOT IN (N'Cancelada', N'Rechazada')
            ORDER BY a.nombre_actividad, g.nombre_grupo,
                     e.primerApellidoLegalEstudiante, e.nombreLegalEstudiante
        """);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(rows);
    }
}
