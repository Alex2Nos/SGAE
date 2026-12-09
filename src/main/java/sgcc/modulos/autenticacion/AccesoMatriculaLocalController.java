/*
 * GUÍA SGCC UI13.39 | Controlador de Acceso, padrón y cuentas: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/AccesoMatriculaLocalController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: AccesoMatriculaLocalController, permitido, cuota, error, estado, buscar, entrar, perfil, sesionValida.
 * Segmentos API: /api/acceso-matricula.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AccesoMatriculaLocalController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: Consulta, Solicitud, permitido, cuota, error, estado, buscar, entrar, perfil, sesionValida
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/acceso-matricula, /estado, /entrar, /perfil, /avisos, /inscripciones
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.autenticacion;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.ArrayDeque;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import sgcc.comun.persistencia.SqlRepository;

/** V20.30.12: consulta provisional del padrón en un equipo supervisado.
 * La matrícula identifica un expediente, NO autentica al titular. No se crea
 * usuario ni se concede role/userId; las inscripciones usan el servicio académico común.
 * Esta ruta se deshabilita fuera del arranque explícito ligado a loopback.
 */
@RestController
@RequestMapping("/api/acceso-matricula")
public class AccesoMatriculaLocalController {
    public static final String ATRIBUTO = "sgccConsultaMatriculaLocal";
    private static final long DURACION = 300_000L;
    private final SqlRepository sql;
    private final NuevoIngresoLocalService nuevo;
    private final sgcc.modulos.inscripciones.InscripcionService inscripciones;
    private final boolean habilitado;
    private final ArrayDeque<Long> intentos = new ArrayDeque<>();
    private record Consulta(int id, String identificador, long vence, String sello) {}
    public record Solicitud(String identificador) {}

    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    public AccesoMatriculaLocalController(SqlRepository sql, NuevoIngresoLocalService nuevo, sgcc.modulos.inscripciones.InscripcionService inscripciones,
            @Value("${sgcc.acceso-matricula-local:false}") boolean habilitado,
            @Value("${server.address:}") String direccion,
            @Value("${server.forward-headers-strategy:none}") String estrategia) {
        this.sql = sql; this.nuevo=nuevo; this.inscripciones=inscripciones;
        this.habilitado = habilitado && "127.0.0.1".equals(direccion) && "none".equalsIgnoreCase(estrategia);
    }
    // Solo navegador en el servidor local. No confiar en cabeceras de proxies.
    // GUÍA: Auxiliar de permitido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpServletRequest r.
    private boolean permitido(HttpServletRequest r) {
        return habilitado && "127.0.0.1".equals(r.getLocalAddr())
            && "127.0.0.1".equals(r.getRemoteAddr())
            && ("localhost".equalsIgnoreCase(r.getServerName()) || "127.0.0.1".equals(r.getServerName()))
            && r.getHeader("Forwarded")==null && r.getHeader("X-Forwarded-For")==null
            && r.getHeader("X-Forwarded-Host")==null && r.getHeader("X-Forwarded-Proto")==null
            && r.getHeader("CF-Connecting-IP")==null
            && !"cross-site".equalsIgnoreCase(r.getHeader("Sec-Fetch-Site"));
    }
    // GUÍA: Auxiliar de cuota: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private synchronized boolean cuota() {
        long ahora=System.currentTimeMillis();
        while(!intentos.isEmpty() && intentos.peekFirst()<=ahora-60_000L) intentos.removeFirst();
        if(intentos.size()>=30)return false;
        intentos.addLast(ahora);return true;
    }
    // GUÍA: Auxiliar de error: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int estado, String mensaje.
    private ResponseEntity<?> error(int estado,String mensaje) {
        return ResponseEntity.status(estado).cacheControl(CacheControl.noStore()).body(Map.of("mensaje",mensaje));
    }
    // GUÍA: Comprobación de estado. Revisar qué condición permite o impide continuar antes de modificarla.
    // Llama a: abierta. Ruta Spring: @GetMapping("/estado").
    // Entradas: HttpServletRequest r.
    @GetMapping("/estado")
    public ResponseEntity<?> estado(HttpServletRequest r) {
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(Map.of("habilitado",permitido(r)&&nuevo.abierta()));
    }
    // Primero detectar TODAS las coincidencias (incluso expedientes no válidos),
    // luego decidir si hay exactamente una identidad académica inequívoca.
    // GUÍA: Consulta o preparación de buscar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: usuario, rol, empleado, estudiante, carrera, turno, periodo. Llama a: queryForList.
    // Entradas: String identificador.
    private Map<String,Object> buscar(String identificador) {
        var filas=sql.queryForList("""
            SELECT TOP (2) e.id_estudiante, e.numero_control AS matricula,
                   LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',
                     COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS nombre,
                   c.nombre_carrera AS carrera,e.semestre_actual AS semestre,
                   t.nombre_turno AS turno,p.nombre_periodo AS periodoIngreso,
                   CASE WHEN e.situacion_registro=N'Activo'
                    AND (e.id_usuario IS NULL OR EXISTS(
                        SELECT 1 FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
                        WHERE u.id_usuario=e.id_usuario AND u.usuario_login=e.numero_control
                          AND u.usuario_activo=1 AND r.nombre_rol=N'Estudiante' AND r.rol_activo=1
                          AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WHERE em.id_usuario=u.id_usuario)
                          AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario AND x.id_estudiante<>e.id_estudiante)))
                    AND NOT EXISTS(SELECT 1 FROM dbo.usuario u LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol
                        WHERE u.usuario_login=e.numero_control AND (e.id_usuario IS NULL OR u.id_usuario<>e.id_usuario OR r.nombre_rol IS NULL OR r.nombre_rol<>N'Estudiante'))
                    THEN 1 ELSE 0 END AS permitido
            FROM dbo.estudiante e
            LEFT JOIN dbo.carrera c ON c.clave_carrera=e.id_carrera
            LEFT JOIN dbo.turno t ON t.id_turno=e.id_turno
            LEFT JOIN dbo.periodo p ON p.id_periodo=e.id_periodo_ingreso
            WHERE e.numero_aspirante=?
            ORDER BY e.id_estudiante
            """,identificador);
        if(filas.size()!=1 || !Integer.valueOf(1).equals(filas.getFirst().get("permitido")))return null;
        return filas.getFirst();
    }
    // GUÍA: Auxiliar de entrar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: abierta, localizarOCrear, sello.
    // Entradas: Solicitud solicitud, HttpServletRequest r.
    @PostMapping("/entrar")
    public ResponseEntity<?> entrar(@RequestBody(required=false) Solicitud solicitud,HttpServletRequest r) {
        if(!permitido(r)||!nuevo.abierta())return error(403,"Acceso de nuevo ingreso cerrado o no disponible en esta conexión.");
        HttpSession previa=r.getSession(false);
        if(previa!=null && previa.getAttribute("userId")!=null)return error(409,"Cierra la sesión actual antes de consultar otro expediente.");
        // Una búsqueda nueva invalida el acceso provisional anterior, incluso si falla.
        if(previa!=null)previa.invalidate();
        if(!cuota())return error(429,"Demasiadas consultas. Espera un minuto.");
        String id=solicitud==null||solicitud.identificador()==null?"":solicitud.identificador().trim();
        // UI3: el padrón local vigente admite exactamente ocho dígitos, no el NoControl de alumnos avanzados.
        if(!id.matches("[0-9]{8}"))return error(400,"Escribe los ocho dígitos de tu matrícula de aspirante.");
        Integer est=nuevo.localizarOCrear(id);
        if(est==null)return error(404,"No hay aspirante habilitado en el padrón del periodo actual.");
        var perfil=buscar(id);
        if(perfil==null||((Number)perfil.get("id_estudiante")).intValue()!=est)return error(404,"No hay un expediente habilitado e inequívoco. Acude a Secretaría.");
        HttpSession sesion=r.getSession(true);
        sesion.setAttribute(ATRIBUTO,new Consulta(((Number)perfil.get("id_estudiante")).intValue(),id,System.currentTimeMillis()+DURACION,nuevo.sello()));
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(Map.of("vista","/alumno.html"));
    }
    // GUÍA: Auxiliar de perfil: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: elegible, sello.
    // Entradas: HttpServletRequest r.
    @GetMapping("/perfil")
    public ResponseEntity<?> perfil(HttpServletRequest r) {
        HttpSession s=r.getSession(false);
        if(!permitido(r)||s==null||s.getAttribute("userId")!=null||!(s.getAttribute(ATRIBUTO) instanceof Consulta c))return error(401,"Consulta no disponible.");
        if(c.vence()<=System.currentTimeMillis()||!nuevo.elegible(c.id())||!java.util.Objects.equals(c.sello(),nuevo.sello())){s.invalidate();return error(401,"La consulta terminó. Vuelve al acceso.");}
        var fila=buscar(c.identificador());
        if(fila==null||((Number)fila.get("id_estudiante")).intValue()!=c.id()){s.invalidate();return error(401,"El expediente requiere revisión.");}
        Map<String,Object> perfil=new LinkedHashMap<>();
        for(String k:new String[]{"matricula","nombre","carrera","semestre","turno","periodoIngreso"})perfil.put(k,fila.get(k));
        // No se devuelven notas, contactos, folios, datos de acceso ni identificadores internos.
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(Map.of("perfil",perfil,"segundosRestantes",Math.max(1,(c.vence()-System.currentTimeMillis())/1000)));
    }
    // Solamente estas rutas permiten operaciones académicas provisionales, nunca se otorga rol de alumno.
    // GUÍA: Auxiliar de sesion valida: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: elegible, sello.
    // Entradas: HttpServletRequest r.
    private Consulta sesionValida(HttpServletRequest r){
        HttpSession s=r.getSession(false);
        if(!permitido(r)||s==null||s.getAttribute("userId")!=null||!(s.getAttribute(ATRIBUTO) instanceof Consulta c))return null;
        if(c.vence()<=System.currentTimeMillis()||!nuevo.elegible(c.id())||!java.util.Objects.equals(c.sello(),nuevo.sello())){s.invalidate();return null;}
        return c;
    }
    // GUÍA: Auxiliar de avisos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Ruta Spring: @GetMapping("/avisos").
    // Entradas: HttpServletRequest r.
    @GetMapping("/avisos") public ResponseEntity<?> avisos(HttpServletRequest r){
        Consulta c=sesionValida(r);if(c==null)return error(401,"La inscripción de nuevo ingreso terminó.");
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(sgcc.modulos.notificaciones.NotificacionService.avisosProvisionales(sql,c.id()));
    }
    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Ruta Spring: @GetMapping("/inscripciones").
    // Entradas: HttpServletRequest r.
    @GetMapping("/inscripciones") public ResponseEntity<?> listar(HttpServletRequest r){
        Consulta c=sesionValida(r);if(c==null)return error(401,"La inscripción de nuevo ingreso terminó.");
        return inscripciones.listarNuevoIngreso(c.id());
    }
    // GUÍA: Operación de inscribir. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Ruta Spring: @PostMapping("/inscripciones").
    // Entradas: Map<String, Object> body, HttpServletRequest r.
    @PostMapping("/inscripciones") public ResponseEntity<?> inscribir(@RequestBody Map<String,Object> body,HttpServletRequest r){
        Consulta c=sesionValida(r);if(c==null)return error(401,"La inscripción de nuevo ingreso terminó.");
        return inscripciones.inscribirNuevoIngreso(body,c.id());
    }
}
