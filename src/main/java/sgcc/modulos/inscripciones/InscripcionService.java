/*
 * GUÍA SGCC UI13.39 | Aplica las reglas institucionales de inscripción: identidad, autorización, expediente, cupos, periodos y actualización de inscripciones. Usa SQL y servicios de créditos y nuevo ingreso; conservar transacciones y verificaciones.
 * Ubicación: src/main/java/sgcc/modulos/inscripciones/InscripcionService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: InscripcionService, uid, autorizado, esGrupoDelDocente, getIdEstudiantePropio, getIdEstudiante, denegado, invalido, recontarGrupo.
 * Segmentos API: /api/mis-inscripciones, /api/mis-inscripciones/{id}/baja, /api/mis-inscripciones/{id}/grupo, /api/periodo-actual.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/inscripciones/InscripcionService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: InscripcionService, uid, autorizado, esGrupoDelDocente, getIdEstudiantePropio, getIdEstudiante, denegado, invalido, recontarGrupo, periodoActual, listar, listarNuevoIngreso, listarExpediente, inscribirNuevoIngreso, inscribirComun, grupoInscritos, articulosLectura, esSecretariaOJefe (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: I07 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/inscripciones/InscripcionService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.inscripciones;

import org.springframework.stereotype.Service;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

import jakarta.servlet.http.HttpSession;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.http.ResponseEntity;
import sgcc.comun.persistencia.SqlRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

/**
 * API de inscripciones para el alumno (y también usable por el jefe).
 * Endpoints: GET/POST /api/mis-inscripciones, PUT /api/mis-inscripciones/{id}/baja,
 *            PUT /api/mis-inscripciones/{id}/grupo
 * También expone GET /api/periodo-actual (sin autenticación) para que el
 * frontend conozca el periodo vigente al iniciar sesión.
 */
@Service
public class InscripcionService {
    private final SqlRepository jdbc;
    private final sgcc.modulos.creditos.CreditoService creditos;
    private final sgcc.modulos.autenticacion.NuevoIngresoLocalService nuevo;
    private final sgcc.modulos.autenticacion.CredencialesInscripcionService credenciales;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    public InscripcionService(SqlRepository jdbc, sgcc.modulos.creditos.CreditoService creditos, sgcc.modulos.autenticacion.NuevoIngresoLocalService nuevo, sgcc.modulos.autenticacion.CredencialesInscripcionService credenciales) { this.jdbc = jdbc; this.creditos=creditos; this.nuevo=nuevo; this.credenciales=credenciales; }

    // ── Helpers ─────────────────────────────────────────────────────────────
    // GUÍA: Obtiene el identificador de usuario guardado en la sesión; no toma un usuario enviado arbitrariamente por el navegador.
    // Entradas: HttpSession s.
    private Integer uid(HttpSession s) {
        Object id = s.getAttribute("userId");
        return id instanceof Number n ? n.intValue() : null;
    }
    // GUÍA: Comprueba el rol de la sesión antes de permitir el flujo correspondiente.
    // Entradas: HttpSession s.
    private boolean autorizado(HttpSession s) {
        String rol = (String) s.getAttribute("role");
        return "alumno".equals(rol) || "departamento".equals(rol)
            || "secretaria".equals(rol);
    }

    /** Impide que un docente consulte o altere grupos asignados a otro docente. */
    // GUÍA: Comprueba mediante SQL si el grupo pertenece al docente autenticado y activo.
    // Tablas SQL citadas: grupo, empleado. Llama a: queryForObject.
    // Entradas: HttpSession s, int grupo.
    private boolean esGrupoDelDocente(HttpSession s, int grupo) {
        Integer usuario = uid(s);
        if (usuario == null) return false;
        Integer count = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.grupo g
            JOIN dbo.empleado e ON e.id_empleado=g.id_empleado
            WHERE g.id_grupo=? AND e.id_usuario=? AND e.EstadoEmpleado=N'Activo'
        """, Integer.class, grupo, usuario);
        return count != null && count > 0;
    }

    /** V20.28.8: para operaciones personales, resolver por la FK de la sesión,
     * no por coincidencias de matrícula de otro expediente ni por datos del navegador.
     * La cuenta REG- conserva el mismo id_usuario al recibir el NoControl oficial. */
    // GUÍA: Resuelve el expediente del alumno a partir de la cuenta de su sesión; evita elegir otro expediente por matrícula introducida en el navegador.
    // Tablas SQL citadas: estudiante, usuario. Llama a: query.
    // Entradas: HttpSession s.
    private Integer getIdEstudiantePropio(HttpSession s) {
        Integer id=uid(s);
        if(id==null||!"alumno".equals(s.getAttribute("role")))return null;
        return jdbc.query("SELECT e.id_estudiante FROM dbo.estudiante e JOIN dbo.usuario u ON u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control WHERE e.id_usuario=? AND u.usuario_activo=1 AND (SELECT COUNT(*) FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario)=1",
            rs->rs.next()?rs.getInt(1):null,id);
    }

    /** Resuelve el mismo expediente tanto para REG-... como para NoControl.
     *  La inscripción utiliza id_estudiante como FK, nunca el identificador público. */
    // GUÍA: Busca un expediente por número de control y devuelve su identificador solo cuando la consulta permite identificarlo sin ambigüedad.
    // Tablas SQL citadas: estudiante. Llama a: queryForList.
    // Entradas: String nc.
    private Integer getIdEstudiante(String nc) {
        if (nc == null) return null;
        // N05: no elegir el primer expediente si la matrícula es ambigua; conservar el bloqueo hasta inscribir.
        var filas=jdbc.queryForList("SELECT id_estudiante FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE numero_control=?",Integer.class,nc);
        return filas.size()==1?filas.getFirst():null;
    }
    // GUÍA: Auxiliar de denegado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> denegado() {
        return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso restringido"));
    }
    // GUÍA: Auxiliar de invalido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String m.
    private ResponseEntity<?> invalido(String m) {
        return ResponseEntity.badRequest().body(Map.of("mensaje", m));
    }

    /** Recalcula lugares_reservados del grupo. */
    // GUÍA: Auxiliar de recontar grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo, inscripcion. Llama a: update.
    // Entradas: int idGrupo.
    private void recontarGrupo(int idGrupo) {
        jdbc.update("""
            UPDATE dbo.grupo SET lugares_reservados=(
              SELECT COUNT(*) FROM dbo.inscripcion
              WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada'))
            WHERE id_grupo=?
        """, idGrupo, idGrupo);
    }

    // ── Periodo actual (público) ─────────────────────────────────────────────

    /** Retorna el periodo marcado como actual en dbo.periodo. Sin autenticación. */
    // GUÍA: Auxiliar de periodo actual: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: periodo. Llama a: queryForList.
    public ResponseEntity<?> periodoActual() {
        List<Map<String,Object>> rows = jdbc.queryForList("""
            SELECT id_periodo AS id, nombre_periodo AS nombre
            FROM dbo.periodo WHERE periodo_actual=1
            ORDER BY id_periodo DESC
        """);
        return ResponseEntity.ok(rows.isEmpty() ? Map.of() : rows.get(0));
    }

    // ── Mis inscripciones ────────────────────────────────────────────────────

    /** Lista las inscripciones del alumno en sesión. */
    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente.
    // Entradas: HttpSession session.
    public ResponseEntity<?> listar(HttpSession session) {
        if (!autorizado(session)) return denegado();
        Integer idEst = getIdEstudiantePropio(session);
        if (idEst == null) return ResponseEntity.ok(List.of());

        return listarExpediente(idEst,false);
    }
    // GUÍA: Consulta o preparación de listar nuevo ingreso. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Llama a: elegible.
    // Entradas: int idEst.
    public ResponseEntity<?> listarNuevoIngreso(int idEst){if(!nuevo.elegible(idEst))return denegado();return listarExpediente(idEst,true);}
    // UI13.4: lugar habitual del propio grupo para consultar el plano, sin crear registros.
    // GUÍA: Consulta o preparación de listar expediente. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: inscripcion, estudiante, grupo, actividad, periodo, lugar, empleado. Llama a: queryForList.
    // Entradas: int idEst, boolean provisional.
    private ResponseEntity<?> listarExpediente(int idEst,boolean provisional){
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
        for(var i:rows)if(java.util.Set.of("Inscrito","Activo").contains(String.valueOf(i.get("estado"))))i.put("ajustes",sgcc.modulos.jefatura.ProgramacionService.proximas(jdbc,((Number)i.get("idGrupo")).intValue()));
        return ResponseEntity.ok(rows);
    }

    /** Inscripción con matrícula provisional durante ventana abierta.
     *  Su FK id_estudiante permanece intacta cuando llegue el NoControl oficial. */
    // GUÍA: Operación de inscribir. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: Map<String, Object> body, HttpSession session.
    @Transactional
    public ResponseEntity<?> inscribir(Map<String, Object> body,
                                       HttpSession session) {
        if (!"alumno".equals(session.getAttribute("role"))) return denegado();
        return inscribirComun(body,getIdEstudiantePropio(session),uid(session),false);
    }
    // GUÍA: Operación de inscribir nuevo ingreso. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: Map<String, Object> body, int idEst.
    @Transactional
    public ResponseEntity<?> inscribirNuevoIngreso(Map<String,Object> body,int idEst){
        return inscribirComun(body,idEst,null,true);
    }
    // GUÍA: Operación de inscribir comun. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: sgcc_ventana_activacion, estudiante, grupo, actividad, periodo, inscripcion, auditoria. Llama a: queryForList, elegible, permiteInscripcion, queryForObject, update.
    // Entradas: Map<String, Object> body, Integer idEst, Integer actor, boolean provisional.
    private ResponseEntity<?> inscribirComun(Map<String,Object> body,Integer idEst,Integer actor,boolean provisional){
        if (body == null) return invalido("Faltan datos de inscripción");
        // V20.13: autoinscripción SOLO durante el periodo que Jefatura/Admin habilitó.
        // Se bloquea en servidor incluso si alguien invoca la API sin abrir la página.
        List<Map<String,Object>> apertura=jdbc.queryForList("""
            SELECT habilitado,fecha_inicio,fecha_fin FROM dbo.sgcc_ventana_activacion WITH(HOLDLOCK)
            WHERE id_ventana=1
            """);
        java.time.LocalDate hoyCampus=java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"));
        if(apertura.isEmpty() || !Boolean.TRUE.equals(apertura.get(0).get("habilitado")) ||
           hoyCampus.isBefore(((java.sql.Date)apertura.get(0).get("fecha_inicio")).toLocalDate()) ||
           hoyCampus.isAfter(((java.sql.Date)apertura.get(0).get("fecha_fin")).toLocalDate()))
            return ResponseEntity.status(403).body(Map.of("mensaje",
                "La inscripción ordinaria está cerrada. Para inscripciones fuera de plazo acude a Jefatura con tu NoControl."));
        if (idEst == null)
            return invalido("No se encontró el registro de estudiante para esta cuenta. " +
                "Verifica la activación de tu cuenta o solicita revisión a Jefatura.");
        // V20.29: matrícula oficial; el alumno provisional no puede reservar un nuevo cupo ordinario.
        var identidad=jdbc.queryForList("SELECT numero_control,situacion_registro,semestre_actual,id_carrera,id_turno FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",idEst);
        if(identidad.isEmpty()||(!provisional&&!String.valueOf(identidad.get(0).get("numero_control")).matches("[0-9]{8}"))||!"Activo".equals(identidad.get(0).get("situacion_registro"))||(provisional&&!nuevo.elegible(idEst)))
            return ResponseEntity.status(403).body(Map.of("mensaje","Tu expediente requiere confirmación institucional antes de inscribirte."));
        if(!IdentidadInscripcion.valida(jdbc,idEst))return invalido("El expediente está vinculado a una cuenta incompatible; solicita revisión institucional.");
        if(!creditos.permiteInscripcion(idEst))return ResponseEntity.status(409).body(Map.of("mensaje","No puedes inscribirte: límite de actividades/créditos o expediente en revisión. Consulta Mis créditos complementarios o Secretaría."));
        Object grupoObj = body.get("id_grupo");
        if (grupoObj == null) return invalido("Falta el grupo a inscribirse");
        int idGrupo;
        try { idGrupo = Integer.parseInt(String.valueOf(grupoObj)); }
        catch (NumberFormatException e) { return invalido("Identificador de grupo no válido"); }

        // Validar grupo
        List<Map<String,Object>> grupos = jdbc.queryForList("""
            SELECT g.id_periodo, COALESCE(g.cupo_liberado,g.cupo_maximo) AS cupo_maximo, g.estado_grupo, g.tipo_grupo,
                   g.fecha_cierre_inscripcion, a.estado_publicacion, p.periodo_actual,p.periodo_activo,
                   CASE WHEN CAST(p.fecha_fin AS date)>=CAST(? AS date) AND (g.fecha_fin IS NULL OR CAST(g.fecha_fin AS date)>=CAST(? AS date)) THEN 1 ELSE 0 END AS plazoVigente
            FROM dbo.grupo g WITH (UPDLOCK,HOLDLOCK) JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
            WHERE g.id_grupo=?
        """, java.sql.Date.valueOf(hoyCampus),java.sql.Date.valueOf(hoyCampus),idGrupo);
        if (grupos.isEmpty()) return invalido("El grupo no existe");
        Map<String,Object> dg = grupos.get(0);
        // U02: no asumir que cualquier tipo desconocido es extraescolar.
        if(!IdentidadInscripcion.tipoValido(dg.get("tipo_grupo")))return invalido("Tipo de grupo no reconocido; solicita revisión.");
        if (!"Activo".equals(String.valueOf(dg.get("estado_grupo"))) ||
                !"Publicado".equals(String.valueOf(dg.get("estado_publicacion"))) ||
                !Boolean.TRUE.equals(dg.get("periodo_actual")) || !Boolean.TRUE.equals(dg.get("periodo_activo")))
            return invalido("La actividad no está publicada o no pertenece al periodo actual");
        if(!Integer.valueOf(1).equals(dg.get("plazoVigente")))return invalido("El periodo o el grupo ya terminó.");
        Object cierre = dg.get("fecha_cierre_inscripcion");
        if (cierre != null) {
            java.time.LocalDate fechaLimite = cierre instanceof java.sql.Date
                ? ((java.sql.Date)cierre).toLocalDate()
                : (cierre instanceof java.time.LocalDate fecha ? fecha
                    : java.time.LocalDate.parse(String.valueOf(cierre).substring(0, 10)));
            if (fechaLimite.isBefore(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))))
                return invalido("El plazo de inscripción para este grupo ya terminó");
        }

        if(!(dg.get("cupo_maximo") instanceof Number cupo)||cupo.intValue()<1)return invalido("El grupo requiere un cupo válido.");
        int idPeriodo = ((Number) dg.get("id_periodo")).intValue();

        // Sin inscripción duplicada en el periodo
        Integer dup = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_estudiante=? AND id_periodo=?
              AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
        """, Integer.class, idEst, idPeriodo);
        if (dup != null && dup > 0)
            return ResponseEntity.status(409).body(
                Map.of("mensaje", "Ya tienes una inscripción vigente en este periodo"));

        // Cupo disponible
        Integer ocupados = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
        """, Integer.class, idGrupo);
        if (ocupados != null && ocupados >= ((Number) dg.get("cupo_maximo")).intValue())
            return ResponseEntity.status(409).body(
                Map.of("mensaje", "El grupo no tiene lugares disponibles"));

        // Selectivo → Pendiente; Extraescolar → Inscrito
        String estado = "Selectivo".equals(String.valueOf(dg.get("tipo_grupo")))
            ? "Pendiente" : "Inscrito";

        // No aceptar semestres fuera del reglamento, ni silenciosamente descartar valores erróneos.
        String via = provisional?"Nuevo ingreso presencial":"Portal alumno";
        // UI3: solo el padrón autorizado de nuevo ingreso sustituye la validación administrativa.
        // No acredita la actividad; los selectivos esperan un dictamen humano.
        boolean admisionAutomatica = provisional && "Extraescolar".equals(dg.get("tipo_grupo"));
        String admision = admisionAutomatica ? "Validada" : "Pendiente";
        // V20.29.1: el semestre procede del expediente oficial, no del navegador.
        Object semestreEntrada=identidad.get(0).get("semestre_actual");
        Integer semestre=sgcc.comun.validacion.NumeroEntero.entre(semestreEntrada,1,12);
        if(semestre==null||identidad.get(0).get("id_carrera")==null||String.valueOf(identidad.get(0).get("id_carrera")).isBlank()||identidad.get(0).get("id_turno")==null)return invalido("Los datos académicos del padrón requieren revisión de Jefatura.");

        Number newId = jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.inscripcion(id_estudiante,id_grupo,id_periodo,
                estado_inscripcion,estado_admision,via_inscripcion,
                id_usuario_registro,semestre_estudiante,fecha_validacion)
            OUTPUT INSERTED.id_inscripcion INTO @nuevos
            VALUES(?,?,?,?,?,?,?,?,CASE WHEN ?=1 THEN SYSDATETIME() ELSE NULL END); SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """, Number.class, idEst, idGrupo, idPeriodo, estado, admision, via, actor, semestre, admisionAutomatica ? 1 : 0);
        // Actor nulo: el servidor valida el padrón; no atribuir la decisión a un empleado ficticio.
        if(admisionAutomatica) jdbc.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha) VALUES(NULL,N'ADMISION_PADRON_AUTOMATICA',N'inscripcion',?,N'Admisión ordinaria por padrón autorizado; no implica acreditación',SYSDATETIME())",String.valueOf(newId));

        recontarGrupo(idGrupo);
        return ResponseEntity.status(201).body(Map.of(
            "mensaje", "Inscripción registrada en SQL Server",
            "id", newId,
            "estado", estado, "admision", admision
        ));
    }

    /** Baja de la inscripción (→ Cancelada). Guarda motivo_baja separado de via_inscripcion. */
    // GUÍA: Operación de baja. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int id, Map<String, Object> body, HttpSession session.
    @Transactional
    public ResponseEntity<?> baja(int id,
                                  Map<String, Object> body,
                                  HttpSession session) {
        if (!Set.of("departamento","secretaria","alumno").contains(String.valueOf(session.getAttribute("role"))) || uid(session)==null) return denegado();
        if ("alumno".equals(session.getAttribute("role"))) return ResponseEntity.status(403).body(Map.of("mensaje","Solicita tu baja en Actividades Extraescolares."));
        Map<String,Object> insc = jdbc.query("""
            SELECT id_inscripcion,id_estudiante,id_grupo,estado_inscripcion
            FROM dbo.inscripcion WITH (UPDLOCK,HOLDLOCK) WHERE id_inscripcion=?
        """, rs -> rs.next() ? Map.of(
            "id_inscripcion", rs.getInt(1),
            "id_estudiante",  rs.getInt(2),
            "id_grupo",       rs.getInt(3),
            "estado",         rs.getString(4)
        ) : null, id);

        if (insc == null) return ResponseEntity.notFound().build();


        // V20.30.3: baja ordinaria limitada a grupo y periodo vigentes; no reescribir historial.
        Integer vigente=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            WHERE i.id_inscripcion=? AND p.periodo_actual=1 AND p.periodo_activo=1
              AND p.fecha_fin>=? AND (g.fecha_fin IS NULL OR g.fecha_fin>=?)
            """,Integer.class,id,java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
        if(!Integer.valueOf(1).equals(vigente))return invalido("La baja histórica requiere rectificación institucional.");
        String estadoActual = (String) insc.get("estado");
        // "Activo" aparece en datos históricos de SGCC_DB con el mismo sentido que "Inscrito".
        if (!Set.of("Inscrito","Activo","Pendiente").contains(estadoActual))
            return invalido("Solo se puede dar de baja una inscripción vigente (Inscrito, Activo o Pendiente)");

        Object motivoEntrada=body==null?null:body.get("motivo");
        if(motivoEntrada!=null && !(motivoEntrada instanceof String))
            return invalido("El motivo de baja debe ser texto.");
        String motivo = motivoEntrada instanceof String m ? m.trim() : "";
        if(motivo.isBlank())return invalido("Indica el motivo de baja.");
        if(motivo.length()>300) return invalido("El motivo de baja no puede superar 300 caracteres.");

        jdbc.update("""
            UPDATE dbo.inscripcion SET estado_inscripcion=N'Cancelada',
                motivo_baja=? WHERE id_inscripcion=?
        """, motivo, id);

        recontarGrupo(((Number) insc.get("id_grupo")).intValue());
        return ResponseEntity.ok(Map.of("mensaje", "Baja registrada en SQL Server"));
    }

    /** Cambio de grupo: misma actividad, mismo tipo, con cupo. */
    // GUÍA: Auxiliar de cambiar grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int id, Map<String, Object> body, HttpSession session.
    @Transactional
    public ResponseEntity<?> cambiarGrupo(int id,
                                          Map<String, Object> body,
                                          HttpSession session) {
        if (!"departamento".equals(session.getAttribute("role")) || uid(session)==null) return denegado();
        if (body == null) return invalido("Falta el grupo de destino");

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

        if (insc == null) return ResponseEntity.notFound().build();

        if (!Set.of("Inscrito","Activo").contains(String.valueOf(insc.get("estado"))))
            return invalido("Solo se puede cambiar el grupo de una inscripción vigente (Inscrito o Activo)");

        // V20.30.1: sólo cambios ordinarios del periodo actual y dentro del plazo.
        Integer plazo=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1 AND periodo_activo=1 AND fecha_limite_cambios>=? AND fecha_fin>=?",Integer.class,insc.get("id_periodo"),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
        if(plazo==null||plazo==0)return invalido("El periodo no admite cambios de grupo o venció el plazo. Solicita revisión autorizada.");
        Object nuevoObj = body.get("id_grupo_nuevo");
        if (nuevoObj == null) return invalido("Falta el nuevo grupo");
        int idGrupoNuevo;
        try { idGrupoNuevo = Integer.parseInt(String.valueOf(nuevoObj)); }
        catch (NumberFormatException e) { return invalido("Identificador de grupo no válido"); }
        if (idGrupoNuevo == ((Number) insc.get("id_grupo")).intValue())
            return invalido("El estudiante ya está inscrito en ese grupo");
        // V20.30.2: cambio autorizado por Jefatura tiene plazo propio; puede ser posterior al cierre de altas ordinarias, nunca al fin del grupo.
        // Validar nuevo grupo
        List<Map<String,Object>> grupoInfo = jdbc.queryForList("""
            SELECT id_actividad,tipo_grupo,COALESCE(cupo_liberado,cupo_maximo) AS cupo_maximo,estado_grupo,id_periodo,CASE WHEN fecha_fin IS NULL OR CAST(fecha_fin AS date)>=? THEN 1 ELSE 0 END AS plazoVigente FROM dbo.grupo WITH (UPDLOCK,HOLDLOCK) WHERE id_grupo=?
        """, java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),idGrupoNuevo);
        if (grupoInfo.isEmpty()) return invalido("El nuevo grupo no existe");
        Map<String,Object> ng = grupoInfo.get(0);

        if (!insc.get("id_actividad").equals(ng.get("id_actividad")))
            return invalido("El nuevo grupo debe ser de la misma actividad");
        if (!IdentidadInscripcion.tipoValido(insc.get("tipo_grupo")) || !IdentidadInscripcion.tipoValido(ng.get("tipo_grupo")) || !insc.get("tipo_grupo").equals(ng.get("tipo_grupo")))
            return invalido("El tipo de grupo debe coincidir (Extraescolar o Selectivo)");
        if (!insc.get("id_periodo").equals(ng.get("id_periodo")))
            return invalido("El nuevo grupo debe pertenecer al mismo periodo escolar");
        if (!Integer.valueOf(1).equals(ng.get("plazoVigente")) || !"Activo".equals(String.valueOf(ng.get("estado_grupo"))))
            return invalido("El nuevo grupo no está disponible");

        if(!(ng.get("cupo_maximo") instanceof Number cupo)||cupo.intValue()<1)return invalido("El grupo de destino requiere un cupo válido.");
        Integer ocupados = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion WITH (UPDLOCK,HOLDLOCK)
            WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
              AND id_inscripcion<>?
        """, Integer.class, idGrupoNuevo, id);
        if (ocupados != null && ocupados >= ((Number) ng.get("cupo_maximo")).intValue())
            return ResponseEntity.status(409).body(
                Map.of("mensaje", "El nuevo grupo no tiene lugares disponibles"));

        Integer resultados=jdbc.queryForObject("""
            SELECT (SELECT COUNT(*) FROM dbo.asistencia WHERE id_inscripcion=?) +
                   (SELECT COUNT(*) FROM dbo.calificacion WHERE id_inscripcion=?) +
                   (SELECT COUNT(*) FROM dbo.evaluacion_departamento WHERE id_inscripcion=?) +
                   (SELECT COUNT(*) FROM dbo.calificacion_tarea WHERE id_inscripcion=?)
        """,Integer.class,id,id,id,id);
        if(resultados!=null&&resultados>0)return ResponseEntity.status(409).body(Map.of("mensaje","El alumno ya tiene resultados en este grupo. Un cambio requiere revisión académica documentada."));
        int idGrupoAnterior = ((Number) insc.get("id_grupo")).intValue();
        jdbc.update("UPDATE dbo.inscripcion SET id_grupo=? WHERE id_inscripcion=?",
            idGrupoNuevo, id);
        recontarGrupo(idGrupoAnterior);
        recontarGrupo(idGrupoNuevo);

        return ResponseEntity.ok(Map.of("mensaje", "Cambio de grupo registrado en SQL Server"));
    }

    // ── Grupos: endpoints compartidos (maestro + jefe + secretaria) ─────────────

    /** Alumnos inscritos en un grupo. Accesible por maestro, secretaria y jefe. */
    // GUÍA: Auxiliar de grupo inscritos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: inscripcion, estudiante.
    // Entradas: int id, HttpSession session.
    public ResponseEntity<?> grupoInscritos(int id, HttpSession session) {
        String role = (String) session.getAttribute("role");
        // Administración es soporte técnico y no consulta datos académicos (ver AdministracionService).
        if (role == null || !Set.of("departamento","maestro","secretaria").contains(role))
            return denegado();
        if ("maestro".equals(role) && !esGrupoDelDocente(session,id)) return denegado();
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

    /** Inscripción excepcional (caso especial): maestro o jefe inscriben a un alumno. */
    // GUÍA: Operación de inscribir excepcional. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int id, Map<String, Object> body, HttpSession session.
    @Transactional
    public ResponseEntity<?> inscribirExcepcional(int id,
            Map<String, Object> body, HttpSession session) {
        String role = (String) session.getAttribute("role");
        if (role == null || !Set.of("departamento","maestro").contains(role)) return denegado();
        if ("maestro".equals(role) && !esGrupoDelDocente(session,id)) return denegado();
        if (body == null) return invalido("Faltan datos del estudiante");

        Object ncObj = body.get("nc");
        if (ncObj == null || String.valueOf(ncObj).isBlank())
            return invalido("Falta el número de control del estudiante");
        String nc = String.valueOf(ncObj).trim();
        if (!nc.matches("[0-9]{8}"))
            return invalido("La matrícula debe contener exactamente 8 dígitos, sin letras ni espacios.");

        Integer idEst = getIdEstudiante(nc);
        if (idEst == null) return invalido("No existe un expediente inequívoco con ese número de control. Solicita revisión.");
        // UI3: la ruta excepcional antigua no debe emitir credenciales antes del cierre.
        // El nuevo ingreso ordinario se atiende por el portal/padrón, no por el alta excepcional.
        var expediente=jdbc.queryForList("SELECT situacion_registro,semestre_actual,id_carrera,id_turno,id_usuario FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",idEst);
        if(expediente.isEmpty()||!"Activo".equals(expediente.get(0).get("situacion_registro")))return invalido("El expediente no está activo; Jefatura debe revisarlo.");
        var datosAcademicos=expediente.get(0);
        Integer semestre=sgcc.comun.validacion.NumeroEntero.entre(datosAcademicos.get("semestre_actual"),1,12);
        if(semestre==null||datosAcademicos.get("id_carrera")==null||String.valueOf(datosAcademicos.get("id_carrera")).isBlank()||datosAcademicos.get("id_turno")==null)
            return invalido("Los datos académicos del padrón requieren revisión de Jefatura.");
        if(!IdentidadInscripcion.valida(jdbc,idEst))return invalido("El expediente está vinculado a una cuenta incompatible; solicita revisión institucional.");
        if(datosAcademicos.get("id_usuario")==null && semestre==1)return invalido("Nuevo ingreso sin cuenta: utiliza el padrón y la inscripción presencial; las credenciales se generan al cierre.");
        if(datosAcademicos.get("id_usuario")==null && !"departamento".equals(role))return invalido("El alta excepcional sin cuenta debe atenderse en Jefatura para entregar las credenciales.");
        if(!creditos.permiteInscripcion(idEst))return invalido("El alumno alcanzó un límite académico o tiene un expediente en revisión; consulta su seguimiento.");

        var dg = jdbc.query("""
            SELECT id_periodo, COALESCE(cupo_liberado,cupo_maximo) AS cupo_maximo, estado_grupo, tipo_grupo, fecha_cierre_inscripcion FROM dbo.grupo WITH (UPDLOCK,HOLDLOCK) WHERE id_grupo=?
        """, rs -> rs.next() ? Map.of(
            "id_periodo", rs.getInt(1),
            "cupo_maximo", rs.getInt(2),
            "estado", java.util.Objects.toString(rs.getString(3),""),
            "tipo", java.util.Objects.toString(rs.getString(4),""),
            "cierre", java.util.Objects.toString(rs.getDate(5),"")
        ) : null, id);
        if (dg == null) return invalido("Grupo no encontrado");
        if(!IdentidadInscripcion.tipoValido(dg.get("tipo")))return invalido("Tipo de grupo no reconocido; solicita revisión.");
        if(!(dg.get("cupo_maximo") instanceof Number cupo)||cupo.intValue()<1)return invalido("El grupo requiere un cupo válido.");
        // U08: fuera del cierre solo Jefatura puede autorizar el caso excepcional.
        if("maestro".equals(role)&&!String.valueOf(dg.get("cierre")).isBlank()&&java.time.LocalDate.parse(String.valueOf(dg.get("cierre"))).isBefore(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))))return invalido("El plazo del grupo terminó; solicita autorización de Jefatura.");
        if (!"Activo".equals(String.valueOf(dg.get("estado"))))
            return invalido("El grupo no está disponible para inscripciones");
        Integer publicada=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo g JOIN dbo.actividad a ON a.id_actividad=g.id_actividad WHERE g.id_grupo=? AND a.estado_publicacion=N'Publicado'",Integer.class,id);
        if(!Integer.valueOf(1).equals(publicada))return invalido("La actividad debe estar publicada antes de inscribir al estudiante.");
        // V20.30: no generar inscripciones nuevas en periodos históricos desde la operación ordinaria.
        {
            Integer actual = jdbc.queryForObject(
                "SELECT COUNT(*) FROM dbo.periodo p JOIN dbo.grupo g ON g.id_periodo=p.id_periodo WHERE p.id_periodo=? AND g.id_grupo=? AND p.periodo_actual=1 AND p.periodo_activo=1 AND p.fecha_fin>=? AND (g.fecha_fin IS NULL OR g.fecha_fin>=?) AND (p.fecha_inicio<=? OR EXISTS(SELECT 1 FROM dbo.sgcc_ventana_activacion w WHERE w.id_ventana=1 AND w.habilitado=1 AND ? BETWEEN w.fecha_inicio AND w.fecha_fin))",
                Integer.class, dg.get("id_periodo"),id,java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))),java.sql.Date.valueOf(java.time.LocalDate.now(java.time.ZoneId.of("America/Cancun"))));
            if (actual == null || actual == 0)
                return invalido("Solo se permiten inscripciones excepcionales en el periodo actual");
        }

        Integer ocupados = jdbc.queryForObject(
            "SELECT COUNT(*) FROM dbo.inscripcion WITH (UPDLOCK,HOLDLOCK) WHERE id_grupo=? AND estado_inscripcion NOT IN (N'Cancelada',N'Rechazada')",
            Integer.class, id);
        if (ocupados != null && ocupados >= ((Number) dg.get("cupo_maximo")).intValue())
            return ResponseEntity.status(409).body(Map.of("mensaje","El grupo no tiene cupo disponible"));

        var existente = jdbc.queryForList(
            "SELECT id_inscripcion FROM dbo.inscripcion WITH (UPDLOCK,HOLDLOCK) WHERE id_estudiante=? AND id_grupo=? AND estado_inscripcion NOT IN (N'Cancelada',N'Rechazada')",
            idEst, id);
        if (!existente.isEmpty())
            return invalido("El estudiante ya tiene inscripción vigente en este grupo");

        Integer idPeriodo = ((Number) dg.get("id_periodo")).intValue();
        Integer enPeriodo = jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.inscripcion WITH (UPDLOCK,HOLDLOCK) WHERE id_estudiante=? AND id_periodo=?
            AND estado_inscripcion NOT IN (N'Cancelada',N'Rechazada')
        """, Integer.class, idEst, idPeriodo);
        if (enPeriodo != null && enPeriodo > 0)
            return ResponseEntity.status(409).body(Map.of("mensaje", "El estudiante ya tiene una inscripción vigente en este periodo"));
        String estado = "Selectivo".equals(String.valueOf(dg.get("tipo"))) ? "Pendiente" : "Inscrito";

        Number newId = jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.inscripcion(id_estudiante,id_grupo,id_periodo,
                estado_inscripcion,estado_admision,via_inscripcion,id_usuario_registro,semestre_estudiante)
            OUTPUT INSERTED.id_inscripcion INTO @nuevos
            VALUES(?,?,?,?,N'Pendiente',?,?,?); SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """, Number.class, idEst, id, idPeriodo, estado,
            "departamento".equals(role)?"Excepcional Jefatura":"Excepcional Docente", uid(session), semestre);

        recontarGrupo(id);
        if("departamento".equals(role)&&semestre>1){
            return ResponseEntity.status(201).header("Cache-Control","no-store").body(Map.of("mensaje","Inscripción excepcional registrada.","credencial",credenciales.emitir(idEst,uid(session)),"id",newId,"estado",estado));
        }
        // Cuenta existente: conservar su estado y credenciales; no generar invitación ni contraseña anticipada.
        return ResponseEntity.status(201).body(Map.of(
            "mensaje", "Inscripción registrada. La cuenta existente se conserva sin cambios.",
            "id", newId, "estado", estado));
    }

    /** Inventario de artículos: lectura para cualquier usuario autenticado. */
    // GUÍA: Auxiliar de articulos lectura: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: inventario_articulo.
    // Entradas: HttpSession session.
    public ResponseEntity<?> articulosLectura(HttpSession session) {
        if (session.getAttribute("userId") == null) return denegado();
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

    // ── Secretaría: vistas agrupadas ────────────────────────────────────────────
    // GUÍA: Comprobación de es secretaria o jefe. Revisar qué condición permite o impide continuar antes de modificarla.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente.
    // Entradas: HttpSession session.
    private boolean esSecretariaOJefe(HttpSession session) {
        String r = (String) session.getAttribute("role");
        return "secretaria".equals(r) || "departamento".equals(r);
    }

    /** Inscripciones vigentes agrupadas por actividad/grupo. */
    // GUÍA: Auxiliar de inscritos por grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: inscripcion, estudiante, grupo, actividad, periodo.
    // Entradas: HttpSession session.
    public ResponseEntity<?> inscritosPorGrupo(HttpSession session) {
        if (!esSecretariaOJefe(session)) return denegado();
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
        return ResponseEntity.ok(rows);
    }
}
