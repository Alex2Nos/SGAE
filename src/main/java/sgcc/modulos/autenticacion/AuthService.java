/*
 * GUÍA SGCC UI13.39 | Servicio de Acceso, padrón y cuentas: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/AuthService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: AuthService, rolPortal, logout, me, llave, segundosBloqueo, registrarFallo, credencialesIncorrectas, cambiarMiClave.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AuthService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: AuthService, rolPortal, logout, me, Intentos, llave, segundosBloqueo, registrarFallo, credencialesIncorrectas, cambiarMiClave, login
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: F02, G08 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/AuthService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.autenticacion;

import org.springframework.stereotype.Service;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

import java.util.Map;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import sgcc.modulos.autenticacion.AuthRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@Service
public class AuthService {

    // UI13.21 | El servidor comunica a los portales si Inventario está operativo.
    @org.springframework.beans.factory.annotation.Value("${sgcc.modulos.inventario.habilitado:false}")
    private boolean inventarioHabilitado;
    private final AuthRepository repo;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    public AuthService(AuthRepository repo) { this.repo = repo; }

    // A partir de V20.12, ninguna bandera de entorno permite reclamar una cuenta
    // mediante el número de control: se exige código único + periodo habilitado.
    // GUÍA: Auxiliar de rol portal: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String rolBD.
    private static String rolPortal(String rolBD) {
        if (rolBD == null) return null;
        return switch (rolBD) {
            case "Administrador" -> "administrador";
            case "Jefe de Departamento" -> "departamento";
            case "Secretaria" -> "secretaria";
            case "Docente" -> "maestro";
            case "Estudiante" -> "alumno";
            default -> null;
        };
    }

    // GUÍA: Auxiliar de logout: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente.
    // Entradas: HttpSession session.
    public Map<String,String> logout(HttpSession session) {
        session.invalidate();
        return Map.of("mensaje", "Sesión cerrada");
    }

    /** Devuelve el usuario en sesión activa. Usado por los portales de actor para guardia de rol. */
    // GUÍA: Auxiliar de me: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: usuarioPorId.
    // Entradas: HttpSession session.
    public ResponseEntity<?> me(HttpSession session) {
        Object userId = session.getAttribute("userId");
        String role = (String) session.getAttribute("role");
        if (userId == null || role == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("mensaje", "Sin sesión activa."));
        }
        var rows = repo.usuarioPorId(userId);
        if (rows.isEmpty() || !role.equals(rolPortal((String) rows.get(0).get("nombre_rol")))) {
            session.invalidate();
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("mensaje", "Sesión vencida o cuenta desactivada."));
        }
        String login = (String) rows.get(0).get("usuario_login");
        var resp = new java.util.LinkedHashMap<String,Object>();
        resp.put("id", userId);
        resp.put("username", login);
        resp.put("role", role);
        resp.put("inventarioHabilitado", inventarioHabilitado);
        if ("alumno".equals(role)) resp.put("nc", login);
        // Los portales muestran el aviso de cambio obligatorio (contraseña temporal).
        Object cambio = rows.get(0).get("requiere_cambio_contrasena");
        resp.put("requiereCambioContrasena", Boolean.TRUE.equals(cambio) || (cambio instanceof Number n && n.intValue() == 1));
        return ResponseEntity.ok(resp);
    }

    /* V20.30.6: límite persistente por cuenta real y caché acotada para logins no existentes. */
    private static final int MAX_INTENTOS = 5;
    private static final long BLOQUEO_MS = 30_000L;
    private record Intentos(int fallidos, long bloqueadoHasta,long caduca) {}
    private final java.util.concurrent.ConcurrentHashMap<String, Intentos> intentos = new java.util.concurrent.ConcurrentHashMap<>();
    private final java.util.concurrent.atomic.AtomicLong ultimaLimpieza=new java.util.concurrent.atomic.AtomicLong();
    // GUÍA: Auxiliar de llave: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String login.
    private static String llave(String login) { return login.trim().toLowerCase(java.util.Locale.ROOT); }
    // GUÍA: Auxiliar de segundos bloqueo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String login.
    private long segundosBloqueo(String login) {
        long ahora=System.currentTimeMillis();
        long ultima=ultimaLimpieza.get();
        if(ahora-ultima>=60000 && ultimaLimpieza.compareAndSet(ultima,ahora))intentos.entrySet().removeIf(x->x.getValue().caduca()<ahora);
        Intentos i = intentos.get(llave(login));
        long resta = i == null || i.caduca()<=ahora ? 0 : i.bloqueadoHasta() - System.currentTimeMillis();
        return resta > 0 ? (resta + 999) / 1000 : 0;
    }
    // GUÍA: Operación de registrar fallo. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Entradas: String login.
    private void registrarFallo(String login) {
        if(intentos.size()>=10000&&!intentos.containsKey(llave(login)))return;
        intentos.compute(llave(login), (k, prev) -> {
            int n = (prev == null || prev.caduca()<=System.currentTimeMillis() || prev.bloqueadoHasta() > 0 && prev.bloqueadoHasta() < System.currentTimeMillis()) ? 1 : prev.fallidos() + 1;
            return n >= MAX_INTENTOS ? new Intentos(0, System.currentTimeMillis() + BLOQUEO_MS,System.currentTimeMillis()+BLOQUEO_MS) : new Intentos(n, 0,System.currentTimeMillis()+900000);
        });
    }
    // GUÍA: Auxiliar de credenciales incorrectas: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String login.
    private ResponseEntity<?> credencialesIncorrectas(String login) {
        registrarFallo(login);
        long espera = segundosBloqueo(login);
        String mensaje = espera > 0
            ? "Demasiados intentos fallidos. Espera " + espera + " segundos e inténtalo de nuevo."
            : "Usuario o contraseña incorrectos.";
        return ResponseEntity.status(espera > 0 ? HttpStatus.TOO_MANY_REQUESTS : HttpStatus.UNAUTHORIZED)
            .body(Map.of("mensaje", mensaje));
    }

    /**
     * Cambio de la contraseña propia para cualquier rol con sesión (Docente,
     * Alumno y Secretaría no tenían dónde hacerlo). Mismas reglas que Administración.
     */
    // GUÍA: Auxiliar de cambiar mi clave: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: Map<String, Object> body, HttpSession session, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> cambiarMiClave(Map<String, Object> body, HttpSession session, HttpServletRequest req) {
        if (!(session.getAttribute("userId") instanceof Number uid))
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("mensaje", "Sin sesión activa."));
        String actual = body == null || body.get("actual") == null ? "" : String.valueOf(body.get("actual"));
        String nueva = body == null || body.get("nueva") == null ? "" : String.valueOf(body.get("nueva"));
        String hash = repo.hashActual(uid.intValue());
        if (hash == null || !encoder.matches(actual, hash))
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La contraseña actual no es correcta."));
        if (nueva.length() < 10 || !sgcc.comun.validacion.ClaveBcrypt.longitudAdmitida(nueva))
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La nueva contraseña debe tener entre 10 caracteres como mínimo y 72 bytes UTF-8 como máximo."));
        if (nueva.equals(actual))
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La nueva contraseña debe ser distinta de la actual."));
        if (!nueva.matches(".*[A-Za-z].*") || !nueva.matches(".*\\d.*"))
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La nueva contraseña debe combinar letras y números."));
        String hashNuevo = encoder.encode(nueva);
        int version = repo.cambiarClavePropia(uid.intValue(), hashNuevo);
        org.springframework.transaction.support.TransactionSynchronizationManager.registerSynchronization(new org.springframework.transaction.support.TransactionSynchronization(){public void afterCommit(){try{sgcc.comun.seguridad.CredencialesSesion.registrar(session,hashNuevo);session.setAttribute("credVersion",version);}catch(IllegalStateException ignored){}}}); // conserva esta sesión y cierra las demás
        repo.auditar(uid.intValue(), "CAMBIO_CLAVE_PROPIA", "El usuario cambió su contraseña", req == null ? null : req.getRemoteAddr());
        return ResponseEntity.ok(Map.of("mensaje", "Tu contraseña se actualizó."));
    }



    // GUÍA: Auxiliar de login: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: LoginRequest request, HttpSession session, HttpServletRequest servletRequest.
    @Transactional
    public ResponseEntity<?> login(LoginRequest request, HttpSession session, HttpServletRequest servletRequest) {

        if (request == null
                || request.usuario() == null
                || request.contrasena() == null
                || request.usuario().isBlank()
                || request.contrasena().isBlank()
                || request.usuario().trim().length() > 80
                || request.contrasena().length() > 128) {
            return ResponseEntity.badRequest().body(
                    Map.of("mensaje", "Escribe tu usuario y contraseña."));
        }

        // J11/F02: la cuota anónima nunca bloquea una cuenta real por saturación del mapa.
        var usuarios = repo.buscarUsuarioActivo(request.usuario().trim());
        if(usuarios.size()!=1){
            String origen=servletRequest==null||servletRequest.getRemoteAddr()==null?"desconocido":servletRequest.getRemoteAddr();
            if(segundosBloqueo(origen)>0 || (intentos.size()>=10000&&!intentos.containsKey(llave(origen))))
                return ResponseEntity.status(429).body(Map.of("mensaje","Demasiados intentos. Intenta más tarde."));
            return credencialesIncorrectas(origen);
        }
        var usuario = usuarios.get(0);
        int idCuenta=((Number)usuario.get("id_usuario")).intValue();
        long persistente=repo.bloqueoPersistente(idCuenta);
        if(persistente>0)return ResponseEntity.status(429).body(Map.of("mensaje","Demasiados intentos fallidos. Intenta más tarde."));
        String hash = (String) usuario.get("contrasena_hash");

        boolean coincide=false;
        try{coincide=hash!=null&&encoder.matches(request.contrasena(),hash);}
        catch(IllegalArgumentException ex){/* Hash inválido o entrada no compatible: respuesta de credenciales, sin exponer datos. */}
        if (!coincide) {
            repo.registrarFalloPersistente(idCuenta);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("mensaje","Usuario o contraseña incorrectos."));
        }
        repo.limpiarFallosPersistentes(idCuenta);

        repo.registrarUltimoAcceso(usuario.get("id_usuario"));

        String rolBD = (String) usuario.get("nombre_rol");

        String rolFrontend = rolPortal(rolBD);

        if (rolFrontend == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(
                    Map.of("mensaje", "El rol de esta cuenta no está configurado."));
        }

        session.removeAttribute(AccesoMatriculaLocalController.ATRIBUTO); // V20.30.12: no mezclar consulta y autenticación.
        servletRequest.changeSessionId(); // Previene reutilizar un identificador de sesión anterior al login.
        session.setAttribute("role", rolFrontend);
        session.setAttribute("userId", usuario.get("id_usuario"));
        session.setAttribute("credVersion", ((Number) usuario.get("version_credencial")).intValue());
        sgcc.comun.seguridad.CredencialesSesion.registrar(session, hash);

        var resp = new java.util.LinkedHashMap<String,Object>();
        resp.put("id", usuario.get("id_usuario"));
        resp.put("username", usuario.get("usuario_login"));
        resp.put("role", rolFrontend);
        resp.put("inventarioHabilitado", inventarioHabilitado);
        resp.put("requiereCambioContrasena", usuario.get("requiere_cambio_contrasena"));
        if ("alumno".equals(rolFrontend)) {
            resp.put("nc", usuario.get("usuario_login"));
        }
        return ResponseEntity.ok(resp);
    }
}
