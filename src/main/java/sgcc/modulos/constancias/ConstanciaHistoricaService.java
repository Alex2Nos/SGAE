/*
 * GUÍA SGCC UI13.39 | Servicio de Constancias: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ConstanciaHistoricaService, rol, usuario, error, pendientes, autorizar, emitir.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ConstanciaHistoricaService, rol, usuario, error, pendientes, autorizar, emitir
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: E05, E06, E07 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.constancias;

import jakarta.servlet.http.HttpSession;
import java.math.BigDecimal;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;

/** Regularización excepcional de folios históricos; NO crea periodos ni calificaciones. */
@Service
public class ConstanciaHistoricaService {
    private final SqlRepository sql;
    public ConstanciaHistoricaService(SqlRepository sql) { this.sql = sql; }
    // GUÍA: Auxiliar de rol: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s, String internal, String official.
    private boolean rol(HttpSession s, String internal, String official) {
        if (!internal.equals(s.getAttribute("role")) || !(s.getAttribute("userId") instanceof Number uid)) return false;
        Integer count = sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=?
            """, Integer.class, uid.intValue(), official);
        return count != null && count > 0;
    }
    // GUÍA: Auxiliar de usuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession s.
    private int usuario(HttpSession s) { return ((Number)s.getAttribute("userId")).intValue(); }
    // GUÍA: Auxiliar de error: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int code, String m.
    private ResponseEntity<?> error(int code, String m) { return ResponseEntity.status(code).body(Map.of("mensaje",m)); }

    /** Solo Jefatura consulta folios históricos en espera de revisión documental. */
    // GUÍA: Auxiliar de pendientes: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inscripcion, grupo, periodo, constancia, estudiante, actividad, sgcc_revision_constancia_historica. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> pendientes(HttpSession s) {
        if (!rol(s,"departamento","Jefe de Departamento")) return error(403,"Se requiere Jefatura");
        return ResponseEntity.ok(sql.queryForList("""
            SELECT co.id_constancia AS id,
                   e.numero_control AS matricula,
                   LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',
                     COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',
                     COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS alumno,
                   a.nombre_actividad AS actividad, co.folio,
                   co.calificacion_final AS calificacion,
                   co.estado_constancia AS estado,
                   co.observaciones, CONVERT(varchar(10),co.fecha_generacion,23) AS fecha_original,
                   (SELECT STRING_AGG(CONVERT(nvarchar(max),CONCAT(i.id_inscripcion,N': ',p.nombre_periodo)),N'; ') FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE i.id_estudiante=co.id_estudiante AND g.id_actividad=co.id_actividad AND i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')) AS inscripciones,
                   CASE WHEN rev.id_revision IS NULL THEN 0 ELSE 1 END AS autorizada
            FROM dbo.constancia co
            JOIN dbo.estudiante e ON e.id_estudiante=co.id_estudiante
            JOIN dbo.actividad a ON a.id_actividad=co.id_actividad
            LEFT JOIN dbo.sgcc_revision_constancia_historica rev ON rev.id_constancia=co.id_constancia
            WHERE co.estado_constancia=N'En revisión'
            ORDER BY co.id_constancia DESC
            """));
    }

    /** Requiere cotejo de identidad, fuente documental y autorización humana explícita. */
    // GUÍA: Operación de autorizar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: constancia, estudiante, sgcc_revision_constancia_historica, inscripcion, grupo, periodo, auditoria.
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> autorizar(int id, Map<String,Object> body, HttpSession s) {
        if (!rol(s,"departamento","Jefe de Departamento")) return error(403,"Se requiere Jefatura");
        if (body == null) return error(400,"Faltan los datos de autorización documental");
        if (!(body.get("referencia") instanceof String ref)
                || !(body.get("justificacion") instanceof String just))
            return error(400,"La referencia y justificación deben ser textos válidos");
        String referencia=ref.trim();
        String justificacion=just.trim();
        if (referencia.indexOf('<')>=0 || referencia.indexOf('>')>=0
                || justificacion.indexOf('<')>=0 || justificacion.indexOf('>')>=0
                || referencia.chars().anyMatch(Character::isISOControl)
                || justificacion.chars().anyMatch(Character::isISOControl))
            return error(400,"La autorización contiene caracteres no permitidos");
        if (!"AUTORIZAR".equals(body.get("confirmacion")) || !Boolean.TRUE.equals(body.get("identidadCotejada")))
            return error(400,"Confirma expresamente la identidad cotejada y la autorización documental");
        if (referencia.length()<5 || referencia.length()>200 || justificacion.length()<30 || justificacion.length()>1000)
            return error(400,"Referencia de 5 a 200 caracteres y justificación de 30 a 1000 caracteres");

        var rows=sql.queryForList("""
            SELECT co.id_constancia,co.id_estudiante,co.id_actividad,co.estado_constancia,co.folio,
                   e.numero_control AS matricula,
                   co.calificacion_final AS calificacion, co.fecha_generacion
            FROM dbo.constancia co WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.estudiante e ON e.id_estudiante=co.id_estudiante
            WHERE co.id_constancia=?
            """,id);
        if (rows.isEmpty()) return error(404,"Constancia histórica no encontrada");
        var co=rows.get(0);
        if (!"En revisión".equals(co.get("estado_constancia"))) return error(409,"La constancia no está en revisión");
        if (!String.valueOf(co.get("matricula")).matches("[0-9]{8}"))
            return error(422,"Es necesario resolver previamente la matrícula institucional");
        // L06: no autorizar documentos sin folio identificable.
        if(co.get("folio")==null||String.valueOf(co.get("folio")).isBlank())return error(422,"Folio histórico faltante; requiere conciliación documental");
        Object nota=co.get("calificacion");
        if (!(nota instanceof Number) || (new BigDecimal(nota.toString()).compareTo(new BigDecimal("70"))<0||new BigDecimal(nota.toString()).compareTo(new BigDecimal("100"))>0))
            return error(422,"No se puede autorizar una constancia sin calificación histórica aprobatoria");
        Integer ya=sql.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_revision_constancia_historica WHERE id_constancia=?",Integer.class,id);
        if (ya!=null&&ya>0) return error(409,"Este folio ya tiene autorización documental");
        var ins=sql.queryForList("""
            SELECT i.id_inscripcion
            FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            WHERE i.id_estudiante=? AND g.id_actividad=?
              AND i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
              AND i.id_inscripcion=? AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)<=CAST(? AS date)
            """,co.get("id_estudiante"),co.get("id_actividad"),sgcc.comun.validacion.NumeroEntero.entre(body.get("id_inscripcion"),1,Integer.MAX_VALUE),co.get("fecha_generacion"));
        if (ins.size()!=1) return error(422,"Selecciona la inscripción exacta acreditada por el documento y verifica que el folio tenga fecha original registrada; no se infieren fechas.");
        int inscripcion=((Number)ins.get(0).get("id_inscripcion")).intValue();
        sql.update("""
            INSERT INTO dbo.sgcc_revision_constancia_historica
              (id_constancia,id_inscripcion,id_usuario_autorizo,referencia_evidencia,justificacion)
            VALUES(?,?,?,?,?)
            """,id,inscripcion,usuario(s),referencia,justificacion);
        sql.update("""
            INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle)
            VALUES(?,N'AUTORIZAR_CONSTANCIA_HISTORICA',N'constancia',?,?)
            """,usuario(s),String.valueOf(id),"Referencia: "+referencia+". "+justificacion);
        return ResponseEntity.ok(Map.of("mensaje","Documento histórico autorizado. Secretaría ya puede emitir su folio existente."));
    }

    /** Secretaría emite el folio archivado y marca acreditación extraordinaria autorizada. */
    // GUÍA: Operación de emitir. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: estudiante, constancia, grupo, inscripcion, sgcc_revision_constancia_historica, periodo, calificacion, validacion_departamento, auditoria.
    // Entradas: int id, HttpSession s.
    @Transactional
    public ResponseEntity<?> emitir(int id, HttpSession s) {
        if (!rol(s,"secretaria","Secretaria")) return error(403,"Se requiere Secretaría");
        // K14: mismo orden estudiante -> grupo -> inscripción que la acreditación ordinaria.
        var expediente=sql.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.constancia co ON co.id_estudiante=e.id_estudiante WHERE co.id_constancia=?",id);
        if(expediente.size()!=1)return error(409,"Expediente histórico no inequívoco");
        var grupos=sql.queryForList("SELECT g.id_grupo FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_grupo=g.id_grupo JOIN dbo.sgcc_revision_constancia_historica r ON r.id_inscripcion=i.id_inscripcion WHERE r.id_constancia=?",id);
        if(grupos.size()!=1)return error(409,"Grupo histórico no inequívoco");
        var autorizaciones=sql.queryForList("""
            SELECT co.id_constancia,co.folio,co.estado_constancia,rev.id_inscripcion,
                   rev.id_revision,rev.fecha_emision,
                   co.calificacion_final AS calificacion_documental,c.calificacion, e.numero_control,i.id_estudiante,i.id_grupo,e.situacion_registro,e.nombreLegalEstudiante
            FROM dbo.constancia co WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.sgcc_revision_constancia_historica rev ON rev.id_constancia=co.id_constancia
            JOIN dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) ON i.id_inscripcion=rev.id_inscripcion AND i.id_estudiante=co.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            JOIN dbo.estudiante e ON e.id_estudiante=co.id_estudiante
            LEFT JOIN dbo.calificacion c ON c.id_inscripcion=i.id_inscripcion
            WHERE co.id_constancia=? AND co.fecha_generacion IS NOT NULL
              AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)<=CAST(co.fecha_generacion AS date)
            """,id);
        if (autorizaciones.size()>1)return error(409,"Calificaciones históricas duplicadas; requiere conciliación");
        if (autorizaciones.isEmpty()) return error(422,"El folio no tiene autorización documental válida");
        var f=autorizaciones.get(0);
        if(f.get("folio")==null||String.valueOf(f.get("folio")).isBlank())return error(422,"Folio histórico faltante; requiere conciliación documental");
        if (!"En revisión".equals(f.get("estado_constancia")) || f.get("fecha_emision")!=null)
            return error(409,"El folio ya fue emitido o dejó de estar en revisión");
        if(!java.util.Objects.equals(expediente.get(0).get("id_estudiante"),f.get("id_estudiante"))||!java.util.Objects.equals(grupos.get(0).get("id_grupo"),f.get("id_grupo")))return error(409,"El expediente cambió durante la operación");
        if(!"Activo".equals(f.get("situacion_registro"))||f.get("nombreLegalEstudiante")==null||String.valueOf(f.get("nombreLegalEstudiante")).isBlank())return error(422,"Identidad institucional pendiente");
        if (!String.valueOf(f.get("numero_control")).matches("[0-9]{8}")) return error(422,"Matrícula no validada");
        Object grade=f.get("calificacion");
        if (!(grade instanceof Number) || (new BigDecimal(grade.toString()).compareTo(new BigDecimal("70"))<0||new BigDecimal(grade.toString()).compareTo(new BigDecimal("100"))>0))
            return error(422,"Falta calificación aprobatoria asociada a la inscripción");
        // M04: no emitir si la nota documental difiere de la inscripción; conservar ambas.
        Object documental=f.get("calificacion_documental");
        if(!(documental instanceof Number)||new BigDecimal(documental.toString()).compareTo(new BigDecimal(grade.toString()))!=0)
            return error(409,"La calificación documental no coincide con la inscripción; requiere conciliación institucional");
        int idIns=((Number)f.get("id_inscripcion")).intValue();
        // J14: una autorización histórica no rectifica por sí sola un rechazo o duplicado.
        var resultados=sql.queryForList("SELECT resultado,id_usuario,fecha_validacion FROM dbo.validacion_departamento WITH(UPDLOCK,HOLDLOCK) WHERE id_inscripcion=?",idIns);
        if(resultados.size()>1||resultados.stream().anyMatch(v->!"Validada".equals(v.get("resultado"))&&!"Pendiente".equals(v.get("resultado"))))
            return error(409,"Validaciones históricas contradictorias; requiere rectificación institucional.");
        // La acreditación histórica sólo ocurre tras autorización documentada de Jefatura.
        int actualizado=sql.update("""
            UPDATE dbo.inscripcion
            SET estado_inscripcion=N'Acreditado', estado_admision=N'Validada',
                -- K05: registrar fecha de la validación nueva, nunca reconstruir la histórica.
                fecha_validacion=CASE WHEN estado_admision=N'Validada' THEN fecha_validacion ELSE SYSDATETIME() END,
                id_usuario_validacion=CASE WHEN estado_admision=N'Validada' THEN id_usuario_validacion ELSE ? END,
                fecha_acreditacion=CASE WHEN estado_inscripcion=N'Acreditado' THEN fecha_acreditacion ELSE SYSUTCDATETIME() END,
                id_usuario_acreditacion=CASE WHEN estado_inscripcion=N'Acreditado' THEN id_usuario_acreditacion ELSE ? END
            WHERE id_inscripcion=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
            """, usuario(s),usuario(s),idIns);
        if (actualizado!=1) return error(409,"No se pudo acreditar la inscripción histórica");
        actualizado=sql.update("""
            UPDATE dbo.constancia SET estado_constancia=N'Generada',
                id_usuario_genero=COALESCE(id_usuario_genero,?)
            WHERE id_constancia=? AND estado_constancia=N'En revisión'
            """,usuario(s),id);
        if (actualizado!=1) throw new IllegalStateException("La constancia cambió de estado durante la emisión; operación revertida");
        // L05: conservar evidencia previa antes de cambiar fecha y actor de la nueva validación.
        for(var anterior:resultados)if("Pendiente".equals(anterior.get("resultado")))sql.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle)
            VALUES(?,N'VALIDACION_HISTORICA_PREVIA',N'inscripcion',?,?)
            """,usuario(s),String.valueOf(idIns),"Resultado previo: Pendiente; actor: "+anterior.get("id_usuario")+"; fecha: "+anterior.get("fecha_validacion"));
        int validaciones=sql.update("""
            UPDATE dbo.validacion_departamento
            SET resultado=N'Validada',
                observaciones=LEFT(CONCAT(COALESCE(observaciones,N''),N' | Acreditación histórica autorizada por Jefatura.'),500),
                id_usuario=?,fecha_validacion=SYSDATETIME()
            WHERE id_inscripcion=? AND resultado=N'Pendiente'
            """,usuario(s),idIns);
        if (validaciones==0) {
            Integer previas=sql.queryForObject("SELECT COUNT(*) FROM dbo.validacion_departamento WHERE id_inscripcion=? AND resultado=N'Validada'",Integer.class,idIns);
            if (previas==null || previas==0) {
                sql.update("""
                    INSERT INTO dbo.validacion_departamento(id_inscripcion,resultado,observaciones,id_usuario)
                    VALUES(?,N'Validada',N'Acreditación histórica autorizada documentalmente por Jefatura.',?)
                    """,idIns,usuario(s));
            }
        }
        sql.update("""
            UPDATE dbo.sgcc_revision_constancia_historica
            SET id_usuario_emision=?,fecha_emision=SYSDATETIME()
            WHERE id_revision=? AND fecha_emision IS NULL
            """,usuario(s),f.get("id_revision"));
        sql.update("""
            INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle)
            VALUES(?,N'EMITIR_CONSTANCIA_HISTORICA',N'constancia',?,?)
            """,usuario(s),String.valueOf(id),"Folio recuperado: "+f.get("folio"));
        return ResponseEntity.ok(Map.of("mensaje","Folio histórico emitido bajo autorización documental", "folio",f.get("folio")));
    }
}
