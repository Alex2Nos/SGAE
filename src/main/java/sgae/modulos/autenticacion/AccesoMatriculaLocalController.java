// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/AccesoMatriculaLocalController.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.ArrayDeque;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.beans.factory.annotation.Value;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.CacheControl;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase AccesoMatriculaLocalController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/acceso-matricula")
public class AccesoMatriculaLocalController {
    // [BÁSICO] Prepara un valor llamado ATRIBUTO; se reutiliza en las instrucciones siguientes.
    public static final String ATRIBUTO = "sgaeConsultaMatriculaLocal";
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final long DURACION = 300_000L;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final NuevoIngresoLocalService nuevo;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.inscripciones.InscripcionService inscripciones;
    // [BÁSICO] Prepara un valor llamado habilitado; se reutiliza en las instrucciones siguientes.
    private final boolean habilitado;
    // [BÁSICO] Prepara un valor llamado intentos; se reutiliza en las instrucciones siguientes.
    private final ArrayDeque<Long> intentos = new ArrayDeque<>();
    // [BÁSICO] Prepara un valor llamado Consulta; se reutiliza en las instrucciones siguientes.
    private record Consulta(int id, String identificador, long vence, String sello) {}
    // [BÁSICO] Prepara un valor llamado Solicitud; se reutiliza en las instrucciones siguientes.
    public record Solicitud(String identificador) {}

    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public AccesoMatriculaLocalController(SqlRepository sql, NuevoIngresoLocalService nuevo, sgae.modulos.inscripciones.InscripcionService inscripciones,
            // [BÁSICO] Prepara un valor llamado habilitado; se reutiliza en las instrucciones siguientes.
            @Value("${sgae.acceso-matricula-local:false}") boolean habilitado,
            // [BÁSICO] Prepara un valor llamado direccion; se reutiliza en las instrucciones siguientes.
            @Value("${server.address:}") String direccion,
            // [BÁSICO] Prepara un valor llamado estrategia; se reutiliza en las instrucciones siguientes.
            @Value("${server.forward-headers-strategy:none}") String estrategia) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.sql = sql; this.nuevo=nuevo; this.inscripciones=inscripciones;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.habilitado = habilitado && "127.0.0.1".equals(direccion) && "none".equalsIgnoreCase(estrategia);
    }
    // [BÁSICO] Función/método permitido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado permitido; se reutiliza en las instrucciones siguientes.
    private boolean permitido(HttpServletRequest r) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return habilitado && "127.0.0.1".equals(r.getLocalAddr())
            && "127.0.0.1".equals(r.getRemoteAddr())
            && ("localhost".equalsIgnoreCase(r.getServerName()) || "127.0.0.1".equals(r.getServerName()))
            && r.getHeader("Forwarded")==null && r.getHeader("X-Forwarded-For")==null
            && r.getHeader("X-Forwarded-Host")==null && r.getHeader("X-Forwarded-Proto")==null
            && r.getHeader("CF-Connecting-IP")==null
            && !"cross-site".equalsIgnoreCase(r.getHeader("Sec-Fetch-Site"));
    }
    // [BÁSICO] Función/método cuota: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado cuota; se reutiliza en las instrucciones siguientes.
    private synchronized boolean cuota() {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long ahora=System.currentTimeMillis();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        while(!intentos.isEmpty() && intentos.peekFirst()<=ahora-60_000L) intentos.removeFirst();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(intentos.size()>=30)return false;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        intentos.addLast(ahora);return true;
    }
    // [BÁSICO] Función/método error: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado error; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> error(int estado,String mensaje) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(estado).cacheControl(CacheControl.noStore()).body(Map.of("mensaje",mensaje));
    }
    // [BÁSICO] Función/método estado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/estado")
    public ResponseEntity<?> estado(HttpServletRequest r) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(Map.of("habilitado",permitido(r)&&nuevo.abierta()));
    }
    // [BÁSICO] Función/método buscar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado buscar; se reutiliza en las instrucciones siguientes.
    private Map<String,Object> buscar(String identificador) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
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
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(filas.size()!=1 || !Integer.valueOf(1).equals(filas.getFirst().get("permitido")))return null;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return filas.getFirst();
    }
    // [BÁSICO] Función/método entrar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/entrar")
    public ResponseEntity<?> entrar(@RequestBody(required=false) Solicitud solicitud,HttpServletRequest r) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!permitido(r)||!nuevo.abierta())return error(403,"Acceso de nuevo ingreso cerrado o no disponible en esta conexión.");
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        HttpSession previa=r.getSession(false);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(previa!=null && previa.getAttribute("userId")!=null)return error(409,"Cierra la sesión actual antes de consultar otro expediente.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(previa!=null)previa.invalidate();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!cuota())return error(429,"Demasiadas consultas. Espera un minuto.");
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        String id=solicitud==null||solicitud.identificador()==null?"":solicitud.identificador().trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!id.matches("[0-9]{8}"))return error(400,"Escribe los ocho dígitos de tu matrícula de aspirante.");
        // [BÁSICO] Prepara un valor llamado est; se reutiliza en las instrucciones siguientes.
        Integer est=nuevo.localizarOCrear(id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(est==null)return error(404,"No hay aspirante habilitado en el padrón del periodo actual.");
        // [BÁSICO] Prepara un valor llamado perfil; se reutiliza en las instrucciones siguientes.
        var perfil=buscar(id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(perfil==null||((Number)perfil.get("id_estudiante")).intValue()!=est)return error(404,"No hay un expediente habilitado e inequívoco. Acude a Secretaría.");
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        HttpSession sesion=r.getSession(true);
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        sesion.setAttribute(ATRIBUTO,new Consulta(((Number)perfil.get("id_estudiante")).intValue(),id,System.currentTimeMillis()+DURACION,nuevo.sello()));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(Map.of("vista","/alumno.html"));
    }
    // [BÁSICO] Función/método perfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/perfil")
    public ResponseEntity<?> perfil(HttpServletRequest r) {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        HttpSession s=r.getSession(false);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!permitido(r)||s==null||s.getAttribute("userId")!=null||!(s.getAttribute(ATRIBUTO) instanceof Consulta c))return error(401,"Consulta no disponible.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(c.vence()<=System.currentTimeMillis()||!nuevo.elegible(c.id())||!java.util.Objects.equals(c.sello(),nuevo.sello())){s.invalidate();return error(401,"La consulta terminó. Vuelve al acceso.");}
        // [BÁSICO] Prepara un valor llamado fila; se reutiliza en las instrucciones siguientes.
        var fila=buscar(c.identificador());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(fila==null||((Number)fila.get("id_estudiante")).intValue()!=c.id()){s.invalidate();return error(401,"El expediente requiere revisión.");}
        // [BÁSICO] Prepara un valor llamado perfil; se reutiliza en las instrucciones siguientes.
        Map<String,Object> perfil=new LinkedHashMap<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(String k:new String[]{"matricula","nombre","carrera","semestre","turno","periodoIngreso"})perfil.put(k,fila.get(k));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(Map.of("perfil",perfil,"segundosRestantes",Math.max(1,(c.vence()-System.currentTimeMillis())/1000)));
    }
    // [BÁSICO] Función/método sesionValida: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private Consulta sesionValida(HttpServletRequest r){
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        HttpSession s=r.getSession(false);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!permitido(r)||s==null||s.getAttribute("userId")!=null||!(s.getAttribute(ATRIBUTO) instanceof Consulta c))return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(c.vence()<=System.currentTimeMillis()||!nuevo.elegible(c.id())||!java.util.Objects.equals(c.sello(),nuevo.sello())){s.invalidate();return null;}
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return c;
    }
    // [BÁSICO] Función/método avisos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    @GetMapping("/avisos") public ResponseEntity<?> avisos(HttpServletRequest r){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        Consulta c=sesionValida(r);if(c==null)return error(401,"La inscripción de nuevo ingreso terminó.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(sgae.modulos.notificaciones.NotificacionService.avisosProvisionales(sql,c.id()));
    }
    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    @GetMapping("/inscripciones") public ResponseEntity<?> listar(HttpServletRequest r){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        Consulta c=sesionValida(r);if(c==null)return error(401,"La inscripción de nuevo ingreso terminó.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return inscripciones.listarNuevoIngreso(c.id());
    }
    // [BÁSICO] Función/método inscribir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁS…
    @PostMapping("/inscripciones") public ResponseEntity<?> inscribir(@RequestBody Map<String,Object> body,HttpServletRequest r){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        Consulta c=sesionValida(r);if(c==null)return error(401,"La inscripción de nuevo ingreso terminó.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return inscripciones.inscribirNuevoIngreso(body,c.id());
    }
}
