/*
 * GUÍA SGCC UI13.39 | Servicio de Créditos complementarios: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/creditos/CreditoService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: CreditoService, LibroInconsistente, n, bit, personal, negar, conflicto, mismaDisciplina, aprobadas.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/creditos/CreditoService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: CreditoService, LibroInconsistente, n, bit, personal, negar, conflicto, mismaDisciplina, aprobadas, reglas, creditos, historicas, resumen, resumenBloqueado, permiteInscripcion, propio, listado
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* V20.30.10 M06/M07: conteo por documento y conflicto de asistencia en lote. */
/* SGCC V20.30.6 | Hallazgos: E04, E06 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
package sgcc.modulos.creditos;

import jakarta.servlet.http.HttpSession;
import java.util.*;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;

/** V20.29: libro de créditos independiente de las constancias históricas.
 * El crédito se asigna solamente tras validación humana; las evidencias son inscripciones acreditadas.
 * La BD impide consumir dos veces la misma inscripción/periodo y emitir un tercer crédito. */
@Service
public class CreditoService {
    private final SqlRepository sql;
    private final org.springframework.transaction.support.TransactionTemplate lectura;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository sql, org.springframework.transaction.PlatformTransactionManager gestor.
    public CreditoService(SqlRepository sql,org.springframework.transaction.PlatformTransactionManager gestor){
        this.sql=sql;this.lectura=new org.springframework.transaction.support.TransactionTemplate(gestor);
    }
    /** Error de un solo expediente: no ocultar los demás ni autorizar nuevas inscripciones. */
    public static final class LibroInconsistente extends IllegalStateException {
        // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
        public LibroInconsistente(){super("Libro de créditos incompleto: requiere revisión institucional.");}
    }
    // GUÍA: Auxiliar de n: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object x.
    private static int n(Object x){return ((Number)x).intValue();}
    // GUÍA: Auxiliar de bit: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object x.
    private static boolean bit(Object x){return Boolean.TRUE.equals(x)||"1".equals(String.valueOf(x));}
    // GUÍA: Auxiliar de personal: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession s.
    private boolean personal(HttpSession s){return s.getAttribute("userId") instanceof Number && Set.of("departamento","secretaria").contains(String.valueOf(s.getAttribute("role")));}
    // GUÍA: Auxiliar de negar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> negar(){return ResponseEntity.status(403).body(Map.of("mensaje","Acceso restringido."));}
    // GUÍA: Auxiliar de conflicto: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String m.
    private ResponseEntity<?> conflicto(String m){return ResponseEntity.status(409).body(Map.of("mensaje",m));}
    // GUÍA: Auxiliar de misma disciplina: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_regla_credito. Llama a: queryForObject.
    public boolean mismaDisciplina(){return bit(sql.queryForObject("SELECT misma_disciplina FROM dbo.sgcc_regla_credito WHERE id=1",Boolean.class));}
    // GUÍA: Auxiliar de aprobadas: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inscripcion, grupo, actividad, periodo, calificacion, sgcc_credito_evidencia. Llama a: queryForList.
    // Entradas: int est.
    private List<Map<String,Object>> aprobadas(int est){return sql.queryForList("""
        SELECT i.id_inscripcion AS id,i.id_periodo AS idPeriodo,g.id_actividad AS idActividad,
          a.nombre_actividad AS actividad,p.nombre_periodo AS periodo,MAX(c.calificacion) AS calificacion,
          CONVERT(varchar(10),COALESCE(g.fecha_fin,p.fecha_fin),23) AS finActividad,CONVERT(varchar(10),DATEADD(HOUR,-5,i.fecha_acreditacion),23) AS fechaAprobacion -- K02: fecha UTC de acreditación, no validación administrativa
        FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
        JOIN dbo.actividad a ON a.id_actividad=g.id_actividad JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
        JOIN dbo.calificacion c ON c.id_inscripcion=i.id_inscripcion
        WHERE i.id_estudiante=? AND i.estado_inscripcion=N'Acreditado'
          AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_evidencia ev WHERE ev.id_estudiante=i.id_estudiante AND ev.id_periodo=i.id_periodo)
        GROUP BY i.id_inscripcion,i.id_periodo,g.id_actividad,a.nombre_actividad,p.nombre_periodo,p.fecha_inicio,g.fecha_fin,p.fecha_fin,i.fecha_acreditacion
        HAVING COUNT(*)=1 AND MAX(c.calificacion) BETWEEN 70 AND 100 ORDER BY p.fecha_inicio,i.id_inscripcion
        """,est);}
    // GUÍA: Auxiliar de reglas: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: List<Map<String, Object>> filas.
    private List<ReglasCredito.Aprobacion> reglas(List<Map<String,Object>> filas){return filas.stream().map(f->new ReglasCredito.Aprobacion(n(f.get("id")),n(f.get("idPeriodo")),n(f.get("idActividad")))).toList();}
    // GUÍA: Auxiliar de creditos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_credito_extraescolar. Llama a: queryForList.
    // Entradas: int est.
    private List<Map<String,Object>> creditos(int est){return sql.queryForList("""
        SELECT id_credito AS id,numero,folio,misma_disciplina AS mismaDisciplina,id_constancia_historica AS historica,
               CONVERT(varchar(10),fecha_validacion,23) AS fecha
        FROM dbo.sgcc_credito_extraescolar WHERE id_estudiante=? ORDER BY numero
        """,est);}
    // GUÍA: Auxiliar de historicas: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: constancia, sgcc_revision_constancia_historica, sgcc_credito_extraescolar. Llama a: queryForList.
    // Entradas: int est.
    private List<Map<String,Object>> historicas(int est){return sql.queryForList("""
        SELECT c.id_constancia AS id,c.folio,c.creditos_otorgados AS creditos,c.estado_constancia AS estado,c.id_actividad AS idActividad,CONVERT(varchar(10),c.fecha_generacion,23) AS fechaEmision,
          CASE WHEN rev.cantidad=0 OR (rev.cantidad=1 AND rev.fecha_emision IS NOT NULL) THEN 1 ELSE 0 END AS conciliable, rev.cantidad AS revisiones
        FROM dbo.constancia c OUTER APPLY (SELECT COUNT(*) cantidad, MAX(fecha_emision) fecha_emision FROM dbo.sgcc_revision_constancia_historica WHERE id_constancia=c.id_constancia) rev WHERE c.id_estudiante=? AND (c.estado_constancia IS NULL OR c.estado_constancia<>N'Cancelada')
          AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=c.id_constancia)
        ORDER BY c.id_constancia
        """,est);}
    // GUÍA: Auxiliar de resumen: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante. Llama a: queryForList.
    // Entradas: int est.
    public Map<String,Object> resumen(int est){
        // Una transacción por expediente, no por toda la página. Mismo bloqueo que acreditar/inscribir.
        return Objects.requireNonNull(lectura.execute(tx->{
            var existe=sql.queryForList("SELECT id_estudiante FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",est);
            if(existe.size()!=1)throw new LibroInconsistente();
            return resumenBloqueado(est);
        }));
    }
    // GUÍA: Auxiliar de resumen bloqueado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_credito_evidencia, sgcc_credito_extraescolar, asistencia, inscripcion, periodo. Llama a: queryForList, size, get, queryForObject, queryForMap.
    // Entradas: int est.
    private Map<String,Object> resumenBloqueado(int est){
        boolean misma=mismaDisciplina();var creditos=creditos(est);var libres=aprobadas(est);var antiguas=historicas(est);
        var evidencias=sql.queryForList("""
            SELECT k.numero,e.id_inscripcion AS id,e.actividad,e.periodo,e.calificacion
            FROM dbo.sgcc_credito_evidencia e JOIN dbo.sgcc_credito_extraescolar k ON k.id_credito=e.id_credito
            WHERE e.id_estudiante=? AND k.numero<=? ORDER BY k.numero,e.posicion
            """,est,creditos.size());
        boolean integridad=creditos.size()<=2&&evidencias.size()==creditos.size()*2;
        for(int k=1;k<=creditos.size();k++){final int numero=k;integridad &= n(creditos.get(k-1).get("numero"))==numero&&evidencias.stream().filter(ev->n(ev.get("numero"))==numero).count()==2;}
        if(!integridad)throw new LibroInconsistente();
        // M07: resolver conflictos en un lote por expediente, conservar los bloqueos de escritura.
        var conflictos= new HashSet<>(sql.queryForList("""
            SELECT DISTINCT a.id_inscripcion FROM dbo.asistencia a JOIN dbo.asistencia b
              ON b.id_inscripcion=a.id_inscripcion AND CAST(b.fecha_clase AS date)=CAST(a.fecha_clase AS date)
            JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion
            WHERE i.id_estudiante=? AND COALESCE(a.estado_asistencia,N'')<>COALESCE(b.estado_asistencia,N'')
            """,Integer.class,est));
        var aptas=libres.stream().filter(f->!conflictos.contains(n(f.get("id")))).toList();
        int elegibles=Math.min(2-creditos.size(),ReglasCredito.parejas(reglas(aptas),misma));
        var pareja=ReglasCredito.pareja(reglas(aptas),misma);
        int parejasHistoricas=ReglasCredito.parejas(reglas(aptas),misma);
        boolean requiereRevision=aptas.size()!=libres.size();
        Map<String,Object> out=new LinkedHashMap<>();out.put("mismaDisciplina",misma);out.put("creditos",creditos);out.put("evidencias",evidencias);
        out.put("aprobadasLibres",aptas);out.put("aprobadasEnRevision",libres.stream().filter(f->!aptas.contains(f)).toList());out.put("historicasPendientes",antiguas);out.put("creditosValidados",creditos.size());
        // K13: contar periodos acreditados, incluso si la disciplina impide formar parejas.
        Integer totalAcreditadas=sql.queryForObject("SELECT COUNT(DISTINCT id_periodo) FROM dbo.inscripcion WHERE id_estudiante=? AND estado_inscripcion=N'Acreditado'",Integer.class,est);
        long aprobadas=Math.max(totalAcreditadas==null?0:totalAcreditadas,evidencias.size()+libres.stream().map(f->f.get("idPeriodo")).distinct().count());
        out.put("aprobadasAcumuladas",aprobadas);
        out.put("creditosElegibles",antiguas.isEmpty()?elegibles:0);out.put("parejaSugerida",pareja.stream().map(ReglasCredito.Aprobacion::inscripcion).toList());
        var continuidad=sql.queryForMap("""
            SELECT CASE WHEN EXISTS(SELECT 1 FROM dbo.inscripcion i JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE i.id_estudiante=? AND p.periodo_actual=1 AND i.estado_inscripcion IN(N'Pendiente',N'Inscrito',N'Activo')) THEN 1 ELSE 0 END AS cursaActual,
              CASE WHEN EXISTS(SELECT 1 FROM dbo.periodo p WHERE p.periodo_actual=0 AND p.fecha_inicio>(SELECT MIN(p0.fecha_inicio) FROM dbo.inscripcion i0 JOIN dbo.periodo p0 ON p0.id_periodo=i0.id_periodo WHERE i0.id_estudiante=? AND i0.estado_inscripcion=N'Acreditado') AND p.fecha_inicio<(SELECT MAX(fecha_inicio) FROM dbo.periodo WHERE periodo_actual=1) AND NOT EXISTS(SELECT 1 FROM dbo.inscripcion i1 WHERE i1.id_estudiante=? AND i1.id_periodo=p.id_periodo AND i1.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada'))) THEN 1 ELSE 0 END AS huboPausa
            """,est,est,est);
        boolean cursa=n(continuidad.get("cursaActual"))==1,pausa=n(continuidad.get("huboPausa"))==1;
        out.put("continuidad",requiereRevision?"Expediente en revisión por asistencia":creditos.size()>=2||aprobadas>=4?"Límite alcanzado":elegibles>0&&antiguas.isEmpty()?"Pendiente de acreditación":cursa?(aprobadas>0&&pausa?"Reincorporado":"En curso"):aprobadas>0?"Continuidad sin inscripción actual":"Sin avance aprobado");
        out.put("requiereRevision",requiereRevision); // No contar conflictos como parejas válidas ni permitir un alta mientras se concilian.
        out.put("limite",requiereRevision||aprobadas>=4||creditos.size()>=2||antiguas.isEmpty()&&creditos.size()+parejasHistoricas>=2||!antiguas.isEmpty()&&creditos.size()+antiguas.size()>=2);
        return out;
    }
    /** Se llama dentro de la transacción de inscripción; una aprobación antigua nunca se reinicia por periodo. */
    // GUÍA: Auxiliar de permite inscripcion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int est.
    public boolean permiteInscripcion(int est){return !Boolean.TRUE.equals(resumen(est).get("limite"));}
    // GUÍA: Auxiliar de propio: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante, usuario. Llama a: query.
    // Entradas: HttpSession s.
    public ResponseEntity<?> propio(HttpSession s){
        if(!"alumno".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number uid))return negar();
        Integer est=sql.query("SELECT e.id_estudiante FROM dbo.estudiante e JOIN dbo.usuario u ON u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control WHERE e.id_usuario=? AND u.usuario_activo=1 AND (SELECT COUNT(*) FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario)=1",rs->rs.next()?rs.getInt(1):null,uid.intValue());
        if(est==null)return ResponseEntity.notFound().build();return ResponseEntity.ok(resumen(est));
    }
    // GUÍA: Auxiliar de listado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante. Llama a: queryForList, queryForObject.
    // Entradas: String q, int pagina, HttpSession s.
    public ResponseEntity<?> listado(String q,int pagina,HttpSession s){
        if(!personal(s))return negar();if(pagina<1||pagina>100000)throw new IllegalArgumentException("Página inválida.");
        String filtro=q==null?"":q.trim();if(filtro.length()>100)throw new IllegalArgumentException("Búsqueda demasiado larga.");
        String like="%"+filtro.replace("[","[[]").replace("%","[%]").replace("_","[_]")+"%";
        String condicion=" WHERE e.numero_control LIKE ? OR CONCAT(e.nombreLegalEstudiante,N' ',e.primerApellidoLegalEstudiante,N' ',e.segundoApellidoLegalEstudiante) LIKE ?";
        var filas=sql.queryForList("SELECT e.id_estudiante AS id,e.numero_control AS matricula,CONCAT(e.nombreLegalEstudiante,N' ',e.primerApellidoLegalEstudiante,N' ',e.segundoApellidoLegalEstudiante) AS nombre FROM dbo.estudiante e"+condicion+" ORDER BY e.numero_control,e.id_estudiante OFFSET ? ROWS FETCH NEXT 25 ROWS ONLY",like,like,(pagina-1)*25);
        for(var f:filas){
            try{f.put("avance",resumen(n(f.get("id"))));}
            catch(LibroInconsistente ex){f.put("avance",Map.of("revisionRequerida",true));}
        }
        Integer total=sql.queryForObject("SELECT COUNT(*) FROM dbo.estudiante e"+condicion,Integer.class,like,like);
        return ResponseEntity.ok(Map.of("filas",filas,"total",total,"pagina",pagina,"mismaDisciplina",mismaDisciplina()));
    }
    /** V20.29: regla no retroactiva. Solo Jefatura puede cambiarla, con auditoría. */
    // GUÍA: Auxiliar de regla: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_regla_credito, auditoria.
    // Entradas: boolean misma, HttpSession s.
    @Transactional public ResponseEntity<?> regla(boolean misma,HttpSession s){
        if(!personal(s)||!"departamento".equals(s.getAttribute("role")))return negar();
        // M02: nunca auditar como exitosa una actualización sin fila institucional.
        if(sql.update("UPDATE dbo.sgcc_regla_credito SET misma_disciplina=?,fecha_cambio=SYSUTCDATETIME(),modificado_por=? WHERE id=1",misma,n(s.getAttribute("userId")))!=1)throw new IllegalStateException("Falta una regla institucional inequívoca");
        sql.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,detalle) VALUES(?,N'REGLA_CREDITO',N'sgcc_regla_credito',?)",n(s.getAttribute("userId")),misma?"Misma disciplina":"Disciplinas diferentes permitidas");
        return ResponseEntity.ok(Map.of("mensaje","Regla actualizada para nuevas acreditaciones."));
    }
    // GUÍA: Auxiliar de acreditar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: estudiante, sgcc_regla_credito, sgcc_credito_extraescolar, sgcc_credito_evidencia, auditoria.
    // Entradas: int est, Map<String, Object> body, HttpSession s.
    @Transactional public ResponseEntity<?> acreditar(int est,Map<String,Object> body,HttpSession s){
        if(!personal(s)||!"secretaria".equals(s.getAttribute("role")))return negar();
        if(body==null)return conflicto("Selecciona las evidencias.");
        var perfil=sql.queryForList("SELECT numero_control,situacion_registro FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",est);
        if(perfil.isEmpty())return ResponseEntity.notFound().build();
        if(!String.valueOf(perfil.get(0).get("numero_control")).matches("[0-9]{8}")||!"Activo".equals(perfil.get(0).get("situacion_registro")))return conflicto("Se requiere expediente institucional activo y confirmado.");
        resumen(est); // V20.29.1: comprueba integridad antes de crear otro crédito.
        var actuales=creditos(est);if(actuales.size()>=2)return conflicto("El estudiante ya tiene dos créditos.");
        var antiguas=historicas(est);boolean misma=bit(sql.queryForObject("SELECT misma_disciplina FROM dbo.sgcc_regla_credito WITH(HOLDLOCK) WHERE id=1",Boolean.class));var libres=aprobadas(est);
        Integer historica=sgcc.comun.validacion.NumeroEntero.entre(body.get("historica"),1,Integer.MAX_VALUE);
        if(body.get("historica")!=null&&historica==null)return conflicto("Identificador de constancia inválido.");
        if(!(body.get("inscripciones") instanceof List<?> ids)||ids.size()!=2)return conflicto("Selecciona dos evidencias.");
        Integer aId=sgcc.comun.validacion.NumeroEntero.entre(ids.get(0),1,Integer.MAX_VALUE),bId=sgcc.comun.validacion.NumeroEntero.entre(ids.get(1),1,Integer.MAX_VALUE);
        if(aId==null||bId==null||aId.equals(bId))return conflicto("Selecciona dos inscripciones diferentes con identificadores válidos.");
        if(!antiguas.isEmpty()&&historica==null)return conflicto("Primero relaciona las constancias históricas con sus dos inscripciones aprobadas.");
        List<ReglasCredito.Aprobacion> seleccion;
        String folio="EX-"+UUID.randomUUID().toString().replace("-","").substring(0,20).toUpperCase(Locale.ROOT);
        if(historica!=null){
            var vieja=antiguas.stream().filter(f->n(f.get("id"))==historica).findFirst().orElse(null);
            if(vieja==null||n(vieja.get("conciliable"))!=1||!ReglasCredito.constanciaConciliable(String.valueOf(vieja.get("estado")),vieja.get("creditos")))return conflicto("Constancia histórica no conciliable automáticamente; requiere revisión.");
            seleccion=reglas(libres).stream().filter(x->x.inscripcion()==aId||x.inscripcion()==bId).toList();
            misma=true;
            if(vieja.get("idActividad")==null||seleccion.stream().anyMatch(x->x.actividad()!=n(vieja.get("idActividad"))))return conflicto("Las evidencias deben corresponder a la disciplina de la constancia histórica.");
            // V20.30.2: no consumir aprobaciones posteriores al folio ni sin fecha comprobable.
            String emision=Objects.toString(vieja.get("fechaEmision"),"");
            if(emision.isBlank()||libres.stream().filter(x->n(x.get("id"))==aId||n(x.get("id"))==bId).anyMatch(x->{
                String fin=Objects.toString(x.get("finActividad"),""), aprobacion=Objects.toString(x.get("fechaAprobacion"),"");
                return !ReglasCredito.cronologiaHistoricaValida(fin,aprobacion,emision);
            }))return conflicto("Las evidencias deben tener fecha de conclusión y aprobación no posteriores al folio. Solicita revisión documental si falta una fecha.");
            folio=String.valueOf(vieja.get("folio"));if(folio.isBlank()||"null".equals(folio))return conflicto("La constancia histórica no tiene folio.");
        }else {
            seleccion=reglas(libres).stream().filter(x->x.inscripcion()==aId||x.inscripcion()==bId).toList();
        }
        if(seleccion.size()!=2||ReglasCredito.pareja(seleccion,misma).isEmpty())return conflicto("Se requieren dos aprobaciones válidas, no utilizadas, de semestres distintos y conforme a la regla vigente.");
        // No emitir otro crédito usando una aprobación histórica con asistencia contradictoria.
        for(var evidencia:seleccion) if(sgcc.modulos.maestros.AsistenciaAcademica.tieneConflicto(sql,evidencia.inscripcion()))
            return conflicto("Una evidencia tiene asistencias contradictorias. Requiere conciliación institucional.");
        int numero=actuales.size()+1;
        sql.update("INSERT dbo.sgcc_credito_extraescolar(id_estudiante,numero,folio,misma_disciplina,validado_por,id_constancia_historica) VALUES(?,?,?,?,?,?)",est,numero,folio,misma,n(s.getAttribute("userId")),historica);
        int id=sql.queryForObject("SELECT id_credito FROM dbo.sgcc_credito_extraescolar WHERE id_estudiante=? AND numero=?",Integer.class,est,numero);
        for(int pos=0;pos<2;pos++){
            var a=seleccion.get(pos);var f=libres.stream().filter(x->n(x.get("id"))==a.inscripcion()).findFirst().orElseThrow();
            sql.update("INSERT dbo.sgcc_credito_evidencia(id_credito,id_estudiante,posicion,id_inscripcion,id_periodo,id_actividad,actividad,periodo,calificacion) VALUES(?,?,?,?,?,?,?,?,?)",id,est,pos+1,a.inscripcion(),a.periodo(),a.actividad(),f.get("actividad"),f.get("periodo"),f.get("calificacion"));
        }
        sql.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,N'VALIDAR_CREDITO',N'sgcc_credito_extraescolar',?,?)",n(s.getAttribute("userId")),id,"Crédito "+numero+"; evidencia de dos periodos distintos");
        return ResponseEntity.ok(Map.of("mensaje","Crédito registrado con dos evidencias.","folio",folio,"numero",numero));
    }
}
