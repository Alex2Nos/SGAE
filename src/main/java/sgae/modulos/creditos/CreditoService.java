// [BÁSICO] Código de Java / creditos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/creditos/CreditoService.java.md
package sgae.modulos.creditos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase CreditoService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class CreditoService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final org.springframework.transaction.support.TransactionTemplate lectura;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public CreditoService(SqlRepository sql,org.springframework.transaction.PlatformTransactionManager gestor){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.sql=sql;this.lectura=new org.springframework.transaction.support.TransactionTemplate(gestor);
    }
    // [BÁSICO] Clase LibroInconsistente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public static final class LibroInconsistente extends IllegalStateException {
        // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
        public LibroInconsistente(){super("Libro de créditos incompleto: requiere revisión institucional.");}
    }
    // [BÁSICO] Función/método n: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
    private static int n(Object x){return ((Number)x).intValue();}
    // [BÁSICO] Función/método bit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado bit; se reutiliza en las instrucciones siguientes.
    private static boolean bit(Object x){return Boolean.TRUE.equals(x)||"1".equals(String.valueOf(x));}
    // [BÁSICO] Función/método personal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado personal; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permis…
    private boolean personal(HttpSession s){return s.getAttribute("userId") instanceof Number && Set.of("departamento","secretaria").contains(String.valueOf(s.getAttribute("role")));}
    // [BÁSICO] Función/método negar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> negar(){return ResponseEntity.status(403).body(Map.of("mensaje","Acceso restringido."));}
    // [BÁSICO] Función/método conflicto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado conflicto; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> conflicto(String m){return ResponseEntity.status(409).body(Map.of("mensaje",m));}
    // [BÁSICO] Función/método mismaDisciplina: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/…
    public boolean mismaDisciplina(){return bit(sql.queryForObject("SELECT misma_disciplina FROM dbo.sgcc_regla_credito WHERE id=1",Boolean.class));}
    // [BÁSICO] Función/método aprobadas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [B…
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
    // [BÁSICO] Función/método reglas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado reglas; se reutiliza en…
    private List<ReglasCredito.Aprobacion> reglas(List<Map<String,Object>> filas){return filas.stream().map(f->new ReglasCredito.Aprobacion(n(f.get("id")),n(f.get("idPeriodo")),n(f.get("idActividad")))).toList();}
    // [BÁSICO] Función/método creditos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁ…
    private List<Map<String,Object>> creditos(int est){return sql.queryForList("""
        SELECT id_credito AS id,numero,folio,misma_disciplina AS mismaDisciplina,id_constancia_historica AS historica,
               CONVERT(varchar(10),fecha_validacion,23) AS fecha
        FROM dbo.sgcc_credito_extraescolar WHERE id_estudiante=? ORDER BY numero
        """,est);}
    // [BÁSICO] Función/método historicas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. […
    private List<Map<String,Object>> historicas(int est){return sql.queryForList("""
        SELECT c.id_constancia AS id,c.folio,c.creditos_otorgados AS creditos,c.estado_constancia AS estado,c.id_actividad AS idActividad,CONVERT(varchar(10),c.fecha_generacion,23) AS fechaEmision,
          CASE WHEN rev.cantidad=0 OR (rev.cantidad=1 AND rev.fecha_emision IS NOT NULL) THEN 1 ELSE 0 END AS conciliable, rev.cantidad AS revisiones
        FROM dbo.constancia c OUTER APPLY (SELECT COUNT(*) cantidad, MAX(fecha_emision) fecha_emision FROM dbo.sgcc_revision_constancia_historica WHERE id_constancia=c.id_constancia) rev WHERE c.id_estudiante=? AND (c.estado_constancia IS NULL OR c.estado_constancia<>N'Cancelada')
          AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=c.id_constancia)
        ORDER BY c.id_constancia
        """,est);}
    // [BÁSICO] Función/método resumen: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado resumen; se reutiliza en las instrucciones siguientes.
    public Map<String,Object> resumen(int est){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return Objects.requireNonNull(lectura.execute(tx->{
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
            var existe=sql.queryForList("SELECT id_estudiante FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",est);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(existe.size()!=1)throw new LibroInconsistente();
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return resumenBloqueado(est);
        }));
    }
    // [BÁSICO] Función/método resumenBloqueado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado resumenBloqueado; se reutiliza en las instrucciones siguientes.
    private Map<String,Object> resumenBloqueado(int est){
        // [BÁSICO] Prepara un valor llamado misma; se reutiliza en las instrucciones siguientes.
        boolean misma=mismaDisciplina();var creditos=creditos(est);var libres=aprobadas(est);var antiguas=historicas(est);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado evidencias; se reutiliza en las instrucciones siguientes.
        var evidencias=sql.queryForList("""
            SELECT k.numero,e.id_inscripcion AS id,e.actividad,e.periodo,e.calificacion
            FROM dbo.sgcc_credito_evidencia e JOIN dbo.sgcc_credito_extraescolar k ON k.id_credito=e.id_credito
            WHERE e.id_estudiante=? AND k.numero<=? ORDER BY k.numero,e.posicion
            """,est,creditos.size());
        // [BÁSICO] Prepara un valor llamado integridad; se reutiliza en las instrucciones siguientes.
        boolean integridad=creditos.size()<=2&&evidencias.size()==creditos.size()*2;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(int k=1;k<=creditos.size();k++){final int numero=k;integridad &= n(creditos.get(k-1).get("numero"))==numero&&evidencias.stream().filter(ev->n(ev.get("numero"))==numero).count()==2;}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!integridad)throw new LibroInconsistente();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado conflictos; se reutiliza en las instrucciones siguientes.
        var conflictos= new HashSet<>(sql.queryForList("""
            SELECT DISTINCT a.id_inscripcion FROM dbo.asistencia a JOIN dbo.asistencia b
              ON b.id_inscripcion=a.id_inscripcion AND CAST(b.fecha_clase AS date)=CAST(a.fecha_clase AS date)
            JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion
            WHERE i.id_estudiante=? AND COALESCE(a.estado_asistencia,N'')<>COALESCE(b.estado_asistencia,N'')
            """,Integer.class,est));
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado aptas; se reutiliza en las instrucciones siguientes.
        var aptas=libres.stream().filter(f->!conflictos.contains(n(f.get("id")))).toList();
        // [BÁSICO] Prepara un valor llamado elegibles; se reutiliza en las instrucciones siguientes.
        int elegibles=Math.min(2-creditos.size(),ReglasCredito.parejas(reglas(aptas),misma));
        // [BÁSICO] Prepara un valor llamado pareja; se reutiliza en las instrucciones siguientes.
        var pareja=ReglasCredito.pareja(reglas(aptas),misma);
        // [BÁSICO] Prepara un valor llamado parejasHistoricas; se reutiliza en las instrucciones siguientes.
        int parejasHistoricas=ReglasCredito.parejas(reglas(aptas),misma);
        // [BÁSICO] Prepara un valor llamado requiereRevision; se reutiliza en las instrucciones siguientes.
        boolean requiereRevision=aptas.size()!=libres.size();
        // [BÁSICO] Prepara un valor llamado out; se reutiliza en las instrucciones siguientes.
        Map<String,Object> out=new LinkedHashMap<>();out.put("mismaDisciplina",misma);out.put("creditos",creditos);out.put("evidencias",evidencias);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        out.put("aprobadasLibres",aptas);out.put("aprobadasEnRevision",libres.stream().filter(f->!aptas.contains(f)).toList());out.put("historicasPendientes",antiguas);out.put("creditosValidados",creditos.size());
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado totalAcreditadas…
        Integer totalAcreditadas=sql.queryForObject("SELECT COUNT(DISTINCT id_periodo) FROM dbo.inscripcion WHERE id_estudiante=? AND estado_inscripcion=N'Acreditado'",Integer.class,est);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        long aprobadas=Math.max(totalAcreditadas==null?0:totalAcreditadas,evidencias.size()+libres.stream().map(f->f.get("idPeriodo")).distinct().count());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        out.put("aprobadasAcumuladas",aprobadas);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        out.put("creditosElegibles",antiguas.isEmpty()?elegibles:0);out.put("parejaSugerida",pareja.stream().map(ReglasCredito.Aprobacion::inscripcion).toList());
        // [BÁSICO] Prepara un valor llamado continuidad; se reutiliza en las instrucciones siguientes.
        var continuidad=sql.queryForMap("""
            SELECT CASE WHEN EXISTS(SELECT 1 FROM dbo.inscripcion i JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE i.id_estudiante=? AND p.periodo_actual=1 AND i.estado_inscripcion IN(N'Pendiente',N'Inscrito',N'Activo')) THEN 1 ELSE 0 END AS cursaActual,
              CASE WHEN EXISTS(SELECT 1 FROM dbo.periodo p WHERE p.periodo_actual=0 AND p.fecha_inicio>(SELECT MIN(p0.fecha_inicio) FROM dbo.inscripcion i0 JOIN dbo.periodo p0 ON p0.id_periodo=i0.id_periodo WHERE i0.id_estudiante=? AND i0.estado_inscripcion=N'Acreditado') AND p.fecha_inicio<(SELECT MAX(fecha_inicio) FROM dbo.periodo WHERE periodo_actual=1) AND NOT EXISTS(SELECT 1 FROM dbo.inscripcion i1 WHERE i1.id_estudiante=? AND i1.id_periodo=p.id_periodo AND i1.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada'))) THEN 1 ELSE 0 END AS huboPausa
            """,est,est,est);
        // [BÁSICO] Prepara un valor llamado cursa; se reutiliza en las instrucciones siguientes.
        boolean cursa=n(continuidad.get("cursaActual"))==1,pausa=n(continuidad.get("huboPausa"))==1;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        out.put("continuidad",requiereRevision?"Expediente en revisión por asistencia":creditos.size()>=2||aprobadas>=4?"Límite alcanzado":elegibles>0&&antiguas.isEmpty()?"Pendiente de acreditación":cursa?(aprobadas>0&&pausa?"Reincorporado":"En curso"):aprobadas>0?"Continuidad sin inscripción actual":"Sin avance aprobado");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        out.put("requiereRevision",requiereRevision);  
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        out.put("limite",requiereRevision||aprobadas>=4||creditos.size()>=2||antiguas.isEmpty()&&creditos.size()+parejasHistoricas>=2||!antiguas.isEmpty()&&creditos.size()+antiguas.size()>=2);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return out;
    }
    // [BÁSICO] Función/método permiteInscripcion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado permiteInscripcion; se reutiliza en las instrucciones siguientes.
    public boolean permiteInscripcion(int est){return !Boolean.TRUE.equals(resumen(est).get("limite"));}
    // [BÁSICO] Función/método propio: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> propio(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!"alumno".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number uid))return negar();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado est; se reutiliz…
        Integer est=sql.query("SELECT e.id_estudiante FROM dbo.estudiante e JOIN dbo.usuario u ON u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control WHERE e.id_usuario=? AND u.usuario_activo=1 AND (SELECT COUNT(*) FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario)=1",rs->rs.next()?rs.getInt(1):null,uid.intValue());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(est==null)return ResponseEntity.notFound().build();return ResponseEntity.ok(resumen(est));
    }
    // [BÁSICO] Función/método listado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado listado; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos…
    public ResponseEntity<?> listado(String q,int pagina,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!personal(s))return negar();if(pagina<1||pagina>100000)throw new IllegalArgumentException("Página inválida.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor llamado filtro; se reutiliza en las instrucciones siguientes.
        String filtro=q==null?"":q.trim();if(filtro.length()>100)throw new IllegalArgumentException("Búsqueda demasiado larga.");
        // [BÁSICO] Prepara un valor llamado like; se reutiliza en las instrucciones siguientes.
        String like="%"+filtro.replace("[","[[]").replace("%","[%]").replace("_","[_]")+"%";
        // [BÁSICO] Prepara un valor llamado condicion; se reutiliza en las instrucciones siguientes.
        String condicion=" WHERE e.numero_control LIKE ? OR CONCAT(e.nombreLegalEstudiante,N' ',e.primerApellidoLegalEstudiante,N' ',e.segundoApellidoLegalEstudiante) LIKE ?";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado filas; se reutil…
        var filas=sql.queryForList("SELECT e.id_estudiante AS id,e.numero_control AS matricula,CONCAT(e.nombreLegalEstudiante,N' ',e.primerApellidoLegalEstudiante,N' ',e.segundoApellidoLegalEstudiante) AS nombre FROM dbo.estudiante e"+condicion+" ORDER BY e.numero_control,e.id_estudiante OFFSET ? ROWS FETCH NEXT 25 ROWS ONLY",like,like,(pagina-1)*25);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var f:filas){
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try{f.put("avance",resumen(n(f.get("id"))));}
            catch(LibroInconsistente ex){f.put("avance",Map.of("revisionRequerida",true));}
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado total; se reutil…
        Integer total=sql.queryForObject("SELECT COUNT(*) FROM dbo.estudiante e"+condicion,Integer.class,like,like);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("filas",filas,"total",total,"pagina",pagina,"mismaDisciplina",mismaDisciplina()));
    }
    // [BÁSICO] Función/método regla: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado regla; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o s…
    @Transactional public ResponseEntity<?> regla(boolean misma,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!personal(s)||!"departamento".equals(s.getAttribute("role")))return negar();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(sql.update("UPDATE dbo.sgcc_regla_credito SET misma_disciplina=?,fecha_cambio=SYSUTCDATETIME(),modificado_por=? WHERE id=1",misma,n(s.getAttribute("userId")))!=1)throw new IllegalStateException("Falta una regla institucional inequívoca");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,detalle) VALUES(?,N'REGLA_CREDITO',N'sgcc_regla_credito',?)",n(s.getAttribute("userId")),misma?"Misma disciplina":"Disciplinas diferentes permitidas");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Regla actualizada para nuevas acreditaciones."));
    }
    // [BÁSICO] Función/método acreditar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado acreditar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, perm…
    @Transactional public ResponseEntity<?> acreditar(int est,Map<String,Object> body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!personal(s)||!"secretaria".equals(s.getAttribute("role")))return negar();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(body==null)return conflicto("Selecciona las evidencias.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado perfil; se reuti…
        var perfil=sql.queryForList("SELECT numero_control,situacion_registro FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",est);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(perfil.isEmpty())return ResponseEntity.notFound().build();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!String.valueOf(perfil.get(0).get("numero_control")).matches("[0-9]{8}")||!"Activo".equals(perfil.get(0).get("situacion_registro")))return conflicto("Se requiere expediente institucional activo y confirmado.");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resumen(est);  
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado actuales; se reutiliza en las instrucciones siguientes.
        var actuales=creditos(est);if(actuales.size()>=2)return conflicto("El estudiante ya tiene dos créditos.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado antiguas; se reu…
        var antiguas=historicas(est);boolean misma=bit(sql.queryForObject("SELECT misma_disciplina FROM dbo.sgcc_regla_credito WITH(HOLDLOCK) WHERE id=1",Boolean.class));var libres=aprobadas(est);
        // [BÁSICO] Prepara un valor llamado historica; se reutiliza en las instrucciones siguientes.
        Integer historica=sgae.comun.validacion.NumeroEntero.entre(body.get("historica"),1,Integer.MAX_VALUE);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(body.get("historica")!=null&&historica==null)return conflicto("Identificador de constancia inválido.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!(body.get("inscripciones") instanceof List<?> ids)||ids.size()!=2)return conflicto("Selecciona dos evidencias.");
        // [BÁSICO] Prepara un valor llamado aId; se reutiliza en las instrucciones siguientes.
        Integer aId=sgae.comun.validacion.NumeroEntero.entre(ids.get(0),1,Integer.MAX_VALUE),bId=sgae.comun.validacion.NumeroEntero.entre(ids.get(1),1,Integer.MAX_VALUE);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(aId==null||bId==null||aId.equals(bId))return conflicto("Selecciona dos inscripciones diferentes con identificadores válidos.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!antiguas.isEmpty()&&historica==null)return conflicto("Primero relaciona las constancias históricas con sus dos inscripciones aprobadas.");
        // [BÁSICO] Prepara un valor llamado seleccion; se reutiliza en las instrucciones siguientes.
        List<ReglasCredito.Aprobacion> seleccion;
        // [BÁSICO] Prepara un valor llamado folio; se reutiliza en las instrucciones siguientes.
        String folio="EX-"+UUID.randomUUID().toString().replace("-","").substring(0,20).toUpperCase(Locale.ROOT);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(historica!=null){
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado vieja; se reutiliza en las instrucciones siguientes.
            var vieja=antiguas.stream().filter(f->n(f.get("id"))==historica).findFirst().orElse(null);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(vieja==null||n(vieja.get("conciliable"))!=1||!ReglasCredito.constanciaConciliable(String.valueOf(vieja.get("estado")),vieja.get("creditos")))return conflicto("Constancia histórica no conciliable automáticamente; requiere revisión.");
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            seleccion=reglas(libres).stream().filter(x->x.inscripcion()==aId||x.inscripcion()==bId).toList();
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            misma=true;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(vieja.get("idActividad")==null||seleccion.stream().anyMatch(x->x.actividad()!=n(vieja.get("idActividad"))))return conflicto("Las evidencias deben corresponder a la disciplina de la constancia histórica.");
            // [BÁSICO] Prepara un valor llamado emision; se reutiliza en las instrucciones siguientes.
            String emision=Objects.toString(vieja.get("fechaEmision"),"");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(emision.isBlank()||libres.stream().filter(x->n(x.get("id"))==aId||n(x.get("id"))==bId).anyMatch(x->{
                // [BÁSICO] Prepara un valor llamado fin; se reutiliza en las instrucciones siguientes.
                String fin=Objects.toString(x.get("finActividad"),""), aprobacion=Objects.toString(x.get("fechaAprobacion"),"");
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return !ReglasCredito.cronologiaHistoricaValida(fin,aprobacion,emision);
            }))return conflicto("Las evidencias deben tener fecha de conclusión y aprobación no posteriores al folio. Solicita revisión documental si falta una fecha.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
            folio=String.valueOf(vieja.get("folio"));if(folio.isBlank()||"null".equals(folio))return conflicto("La constancia histórica no tiene folio.");
        }else {
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            seleccion=reglas(libres).stream().filter(x->x.inscripcion()==aId||x.inscripcion()==bId).toList();
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(seleccion.size()!=2||ReglasCredito.pareja(seleccion,misma).isEmpty())return conflicto("Se requieren dos aprobaciones válidas, no utilizadas, de semestres distintos y conforme a la regla vigente.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var evidencia:seleccion) if(sgae.modulos.maestros.AsistenciaAcademica.tieneConflicto(sql,evidencia.inscripcion()))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return conflicto("Una evidencia tiene asistencias contradictorias. Requiere conciliación institucional.");
        // [BÁSICO] Prepara un valor llamado numero; se reutiliza en las instrucciones siguientes.
        int numero=actuales.size()+1;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("INSERT dbo.sgcc_credito_extraescolar(id_estudiante,numero,folio,misma_disciplina,validado_por,id_constancia_historica) VALUES(?,?,?,?,?,?)",est,numero,folio,misma,n(s.getAttribute("userId")),historica);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado id; se reutiliza…
        int id=sql.queryForObject("SELECT id_credito FROM dbo.sgcc_credito_extraescolar WHERE id_estudiante=? AND numero=?",Integer.class,est,numero);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(int pos=0;pos<2;pos++){
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado a; se reutiliza en las instrucciones siguientes.
            var a=seleccion.get(pos);var f=libres.stream().filter(x->n(x.get("id"))==a.inscripcion()).findFirst().orElseThrow();
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            sql.update("INSERT dbo.sgcc_credito_evidencia(id_credito,id_estudiante,posicion,id_inscripcion,id_periodo,id_actividad,actividad,periodo,calificacion) VALUES(?,?,?,?,?,?,?,?,?)",id,est,pos+1,a.inscripcion(),a.periodo(),a.actividad(),f.get("actividad"),f.get("periodo"),f.get("calificacion"));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,N'VALIDAR_CREDITO',N'sgcc_credito_extraescolar',?,?)",n(s.getAttribute("userId")),id,"Crédito "+numero+"; evidencia de dos periodos distintos");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Crédito registrado con dos evidencias.","folio",folio,"numero",numero));
    }
}
