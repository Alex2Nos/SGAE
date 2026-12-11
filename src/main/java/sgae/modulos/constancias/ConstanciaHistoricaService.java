// [BÁSICO] Código de Java / constancias que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/constancias/ConstanciaHistoricaService.java.md
package sgae.modulos.constancias;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.math.BigDecimal;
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

// [BÁSICO] Clase ConstanciaHistoricaService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class ConstanciaHistoricaService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public ConstanciaHistoricaService(SqlRepository sql) { this.sql = sql; }
    // [BÁSICO] Función/método rol: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado rol; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean rol(HttpSession s, String internal, String official) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!internal.equals(s.getAttribute("role")) || !(s.getAttribute("userId") instanceof Number uid)) return false;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado count; se reutiliza en las instrucciones siguientes.
        Integer count = sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=?
            """, Integer.class, uid.intValue(), official);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return count != null && count > 0;
    }
    // [BÁSICO] Función/método usuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos…
    private int usuario(HttpSession s) { return ((Number)s.getAttribute("userId")).intValue(); }
    // [BÁSICO] Función/método error: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado error; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> error(int code, String m) { return ResponseEntity.status(code).body(Map.of("mensaje",m)); }

    // [BÁSICO] Función/método pendientes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> pendientes(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!rol(s,"departamento","Jefe de Departamento")) return error(403,"Se requiere Jefatura");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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

    // [BÁSICO] Función/método autorizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> autorizar(int id, Map<String,Object> body, HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!rol(s,"departamento","Jefe de Departamento")) return error(403,"Se requiere Jefatura");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (body == null) return error(400,"Faltan los datos de autorización documental");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!(body.get("referencia") instanceof String ref)
                || !(body.get("justificacion") instanceof String just))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return error(400,"La referencia y justificación deben ser textos válidos");
        // [BÁSICO] Prepara un valor llamado referencia; se reutiliza en las instrucciones siguientes.
        String referencia=ref.trim();
        // [BÁSICO] Prepara un valor llamado justificacion; se reutiliza en las instrucciones siguientes.
        String justificacion=just.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (referencia.indexOf('<')>=0 || referencia.indexOf('>')>=0
                || justificacion.indexOf('<')>=0 || justificacion.indexOf('>')>=0
                || referencia.chars().anyMatch(Character::isISOControl)
                || justificacion.chars().anyMatch(Character::isISOControl))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return error(400,"La autorización contiene caracteres no permitidos");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!"AUTORIZAR".equals(body.get("confirmacion")) || !Boolean.TRUE.equals(body.get("identidadCotejada")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return error(400,"Confirma expresamente la identidad cotejada y la autorización documental");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (referencia.length()<5 || referencia.length()>200 || justificacion.length()<30 || justificacion.length()>1000)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return error(400,"Referencia de 5 a 200 caracteres y justificación de 30 a 1000 caracteres");

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        var rows=sql.queryForList("""
            SELECT co.id_constancia,co.id_estudiante,co.id_actividad,co.estado_constancia,co.folio,
                   e.numero_control AS matricula,
                   co.calificacion_final AS calificacion, co.fecha_generacion
            FROM dbo.constancia co WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.estudiante e ON e.id_estudiante=co.id_estudiante
            WHERE co.id_constancia=?
            """,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (rows.isEmpty()) return error(404,"Constancia histórica no encontrada");
        // [BÁSICO] Prepara un valor llamado co; se reutiliza en las instrucciones siguientes.
        var co=rows.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!"En revisión".equals(co.get("estado_constancia"))) return error(409,"La constancia no está en revisión");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!String.valueOf(co.get("matricula")).matches("[0-9]{8}"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return error(422,"Es necesario resolver previamente la matrícula institucional");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        if(co.get("folio")==null||String.valueOf(co.get("folio")).isBlank())return error(422,"Folio histórico faltante; requiere conciliación documental");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object nota=co.get("calificacion");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!(nota instanceof Number) || (new BigDecimal(nota.toString()).compareTo(new BigDecimal("70"))<0||new BigDecimal(nota.toString()).compareTo(new BigDecimal("100"))>0))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return error(422,"No se puede autorizar una constancia sin calificación histórica aprobatoria");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado ya; se reutiliza…
        Integer ya=sql.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_revision_constancia_historica WHERE id_constancia=?",Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (ya!=null&&ya>0) return error(409,"Este folio ya tiene autorización documental");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ins; se reutiliza en las instrucciones siguientes.
        var ins=sql.queryForList("""
            SELECT i.id_inscripcion
            FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            WHERE i.id_estudiante=? AND g.id_actividad=?
              AND i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
              AND i.id_inscripcion=? AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)<=CAST(? AS date)
            """,co.get("id_estudiante"),co.get("id_actividad"),sgae.comun.validacion.NumeroEntero.entre(body.get("id_inscripcion"),1,Integer.MAX_VALUE),co.get("fecha_generacion"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (ins.size()!=1) return error(422,"Selecciona la inscripción exacta acreditada por el documento y verifica que el folio tenga fecha original registrada; no se infieren fechas.");
        // [BÁSICO] Prepara un valor llamado inscripcion; se reutiliza en las instrucciones siguientes.
        int inscripcion=((Number)ins.get(0).get("id_inscripcion")).intValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            INSERT INTO dbo.sgcc_revision_constancia_historica
              (id_constancia,id_inscripcion,id_usuario_autorizo,referencia_evidencia,justificacion)
            VALUES(?,?,?,?,?)
            """,id,inscripcion,usuario(s),referencia,justificacion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle)
            VALUES(?,N'AUTORIZAR_CONSTANCIA_HISTORICA',N'constancia',?,?)
            """,usuario(s),String.valueOf(id),"Referencia: "+referencia+". "+justificacion);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Documento histórico autorizado. Secretaría ya puede emitir su folio existente."));
    }

    // [BÁSICO] Función/método emitir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> emitir(int id, HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!rol(s,"secretaria","Secretaria")) return error(403,"Se requiere Secretaría");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado expediente; se r…
        var expediente=sql.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.constancia co ON co.id_estudiante=e.id_estudiante WHERE co.id_constancia=?",id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(expediente.size()!=1)return error(409,"Expediente histórico no inequívoco");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado grupos; se reuti…
        var grupos=sql.queryForList("SELECT g.id_grupo FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_grupo=g.id_grupo JOIN dbo.sgcc_revision_constancia_historica r ON r.id_inscripcion=i.id_inscripcion WHERE r.id_constancia=?",id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(grupos.size()!=1)return error(409,"Grupo histórico no inequívoco");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado autorizaciones; se reutiliza en las instrucciones siguientes.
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
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (autorizaciones.size()>1)return error(409,"Calificaciones históricas duplicadas; requiere conciliación");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (autorizaciones.isEmpty()) return error(422,"El folio no tiene autorización documental válida");
        // [BÁSICO] Prepara un valor llamado f; se reutiliza en las instrucciones siguientes.
        var f=autorizaciones.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        if(f.get("folio")==null||String.valueOf(f.get("folio")).isBlank())return error(422,"Folio histórico faltante; requiere conciliación documental");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!"En revisión".equals(f.get("estado_constancia")) || f.get("fecha_emision")!=null)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return error(409,"El folio ya fue emitido o dejó de estar en revisión");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!java.util.Objects.equals(expediente.get(0).get("id_estudiante"),f.get("id_estudiante"))||!java.util.Objects.equals(grupos.get(0).get("id_grupo"),f.get("id_grupo")))return error(409,"El expediente cambió durante la operación");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        if(!"Activo".equals(f.get("situacion_registro"))||f.get("nombreLegalEstudiante")==null||String.valueOf(f.get("nombreLegalEstudiante")).isBlank())return error(422,"Identidad institucional pendiente");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!String.valueOf(f.get("numero_control")).matches("[0-9]{8}")) return error(422,"Matrícula no validada");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object grade=f.get("calificacion");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!(grade instanceof Number) || (new BigDecimal(grade.toString()).compareTo(new BigDecimal("70"))<0||new BigDecimal(grade.toString()).compareTo(new BigDecimal("100"))>0))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return error(422,"Falta calificación aprobatoria asociada a la inscripción");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object documental=f.get("calificacion_documental");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!(documental instanceof Number)||new BigDecimal(documental.toString()).compareTo(new BigDecimal(grade.toString()))!=0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return error(409,"La calificación documental no coincide con la inscripción; requiere conciliación institucional");
        // [BÁSICO] Prepara un valor llamado idIns; se reutiliza en las instrucciones siguientes.
        int idIns=((Number)f.get("id_inscripcion")).intValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado resultados; se r…
        var resultados=sql.queryForList("SELECT resultado,id_usuario,fecha_validacion FROM dbo.validacion_departamento WITH(UPDLOCK,HOLDLOCK) WHERE id_inscripcion=?",idIns);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(resultados.size()>1||resultados.stream().anyMatch(v->!"Validada".equals(v.get("resultado"))&&!"Pendiente".equals(v.get("resultado"))))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return error(409,"Validaciones históricas contradictorias; requiere rectificación institucional.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado actualizado; se reutiliza en las instrucciones siguientes.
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
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (actualizado!=1) return error(409,"No se pudo acreditar la inscripción histórica");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        actualizado=sql.update("""
            UPDATE dbo.constancia SET estado_constancia=N'Generada',
                id_usuario_genero=COALESCE(id_usuario_genero,?)
            WHERE id_constancia=? AND estado_constancia=N'En revisión'
            """,usuario(s),id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (actualizado!=1) throw new IllegalStateException("La constancia cambió de estado durante la emisión; operación revertida");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reut…
        for(var anterior:resultados)if("Pendiente".equals(anterior.get("resultado")))sql.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle)
            VALUES(?,N'VALIDACION_HISTORICA_PREVIA',N'inscripcion',?,?)
            """,usuario(s),String.valueOf(idIns),"Resultado previo: Pendiente; actor: "+anterior.get("id_usuario")+"; fecha: "+anterior.get("fecha_validacion"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado validaciones; se reutiliza en las instrucciones siguientes.
        int validaciones=sql.update("""
            UPDATE dbo.validacion_departamento
            SET resultado=N'Validada',
                observaciones=LEFT(CONCAT(COALESCE(observaciones,N''),N' | Acreditación histórica autorizada por Jefatura.'),500),
                id_usuario=?,fecha_validacion=SYSDATETIME()
            WHERE id_inscripcion=? AND resultado=N'Pendiente'
            """,usuario(s),idIns);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (validaciones==0) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado previas; se reut…
            Integer previas=sql.queryForObject("SELECT COUNT(*) FROM dbo.validacion_departamento WHERE id_inscripcion=? AND resultado=N'Validada'",Integer.class,idIns);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (previas==null || previas==0) {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
                sql.update("""
                    INSERT INTO dbo.validacion_departamento(id_inscripcion,resultado,observaciones,id_usuario)
                    VALUES(?,N'Validada',N'Acreditación histórica autorizada documentalmente por Jefatura.',?)
                    """,idIns,usuario(s));
            }
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            UPDATE dbo.sgcc_revision_constancia_historica
            SET id_usuario_emision=?,fecha_emision=SYSDATETIME()
            WHERE id_revision=? AND fecha_emision IS NULL
            """,usuario(s),f.get("id_revision"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle)
            VALUES(?,N'EMITIR_CONSTANCIA_HISTORICA',N'constancia',?,?)
            """,usuario(s),String.valueOf(id),"Folio recuperado: "+f.get("folio"));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Folio histórico emitido bajo autorización documental", "folio",f.get("folio")));
    }
}
