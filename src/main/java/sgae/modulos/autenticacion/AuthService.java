// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/AuthService.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.*;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.HttpStatus;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.AuthRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase AuthService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class AuthService {

    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    @org.springframework.beans.factory.annotation.Value("${sgae.modulos.inventario.habilitado:false}")
    private boolean inventarioHabilitado;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final AuthRepository repo;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public AuthService(AuthRepository repo) { this.repo = repo; }

    // [BÁSICO] Función/método rolPortal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado rolPortal; se reutiliza en las instrucciones siguientes.
    private static String rolPortal(String rolBD) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (rolBD == null) return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return switch (rolBD) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "Administrador" -> "administrador";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "Jefe de Departamento" -> "departamento";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "Secretaria" -> "secretaria";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "Docente" -> "maestro";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "Estudiante" -> "alumno";
            // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
            default -> null;
        };
    }

    // [BÁSICO] Función/método logout: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado logout; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public Map<String,String> logout(HttpSession session) {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        session.invalidate();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return Map.of("mensaje", "Sesión cerrada");
    }

    // [BÁSICO] Función/método me: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> me(HttpSession session) {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Object userId = session.getAttribute("userId");
        // [BÁSICO] Prepara un valor llamado role; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String role = (String) session.getAttribute("role");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (userId == null || role == null) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("mensaje", "Sin sesión activa."));
        }
        // [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        var rows = repo.usuarioPorId(userId);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (rows.isEmpty() || !role.equals(rolPortal((String) rows.get(0).get("nombre_rol")))) {
            // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            session.invalidate();
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("mensaje", "Sesión vencida o cuenta desactivada."));
        }
        // [BÁSICO] Prepara un valor llamado login; se reutiliza en las instrucciones siguientes.
        String login = (String) rows.get(0).get("usuario_login");
        // [BÁSICO] Prepara un valor llamado resp; se reutiliza en las instrucciones siguientes.
        var resp = new java.util.LinkedHashMap<String,Object>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("id", userId);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("username", login);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("role", role);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("inventarioHabilitado", inventarioHabilitado);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("alumno".equals(role)) resp.put("nc", login);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object cambio = rows.get(0).get("requiere_cambio_contrasena");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("requiereCambioContrasena", Boolean.TRUE.equals(cambio) || (cambio instanceof Number n && n.intValue() == 1));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(resp);
    }

    // [BÁSICO] Función/método miPerfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> miPerfil(HttpSession session) {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Object userId = session.getAttribute("userId");
        // [BÁSICO] Prepara un valor llamado role; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String role = (String) session.getAttribute("role");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (userId == null || role == null) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("mensaje", "Sin sesión activa."));
        }
        // [BÁSICO] Prepara un valor llamado rows; se reutiliza en las instrucciones siguientes.
        var rows = repo.perfilPorId(userId);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (rows.size()!=1 || !role.equals(rolPortal((String) rows.get(0).get("nombre_rol")))) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("mensaje", "No se pudo identificar un único perfil activo."));
        }
        // [BÁSICO] Prepara un valor llamado fila; se reutiliza en las instrucciones siguientes.
        var fila = rows.get(0);
        // [BÁSICO] Prepara un valor llamado alumno; se reutiliza en las instrucciones siguientes.
        boolean alumno = "alumno".equals(role);
        // [BÁSICO] Prepara un valor llamado resp; se reutiliza en las instrucciones siguientes.
        var resp = new java.util.LinkedHashMap<String,Object>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("id", userId);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("role", role);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("usuario", fila.get("usuario_login"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("ultimoAcceso", fila.get("ultimo_acceso"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("requiereCambioContrasena", fila.get("requiere_cambio_contrasena"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("nombres", alumno ? fila.get("est_nombres") : fila.get("emp_nombres"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("paterno", alumno ? fila.get("est_paterno") : fila.get("emp_paterno"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("materno", alumno ? fila.get("est_materno") : fila.get("emp_materno"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("correo", alumno ? fila.get("est_correo") : fila.get("emp_correo"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("telefono", alumno ? fila.get("est_telefono") : fila.get("emp_telefono"));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(resp);
    }

    // [BÁSICO] Función/método datoPerfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado datoPerfil; se reutiliza en las instrucciones siguientes.
    private static String datoPerfil(Map<String,String> body,String campo) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado v; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String v=body.get(campo); return v==null||v.isBlank()?null:v.trim();
    }

    // [BÁSICO] Función/método actualizarMiPerfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> actualizarMiPerfil(Map<String,String> body,HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!(session.getAttribute("userId") instanceof Number id)) return ResponseEntity.status(401).body(Map.of("mensaje","Sin sesión activa."));
        // [BÁSICO] Prepara un valor llamado role; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String role=String.valueOf(session.getAttribute("role"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!java.util.Set.of("administrador","secretaria","maestro").contains(role)) return ResponseEntity.status(403).body(Map.of("mensaje","Este perfil es de consulta."));
        // [BÁSICO] Prepara un valor llamado cuentas; se reutiliza en las instrucciones siguientes.
        var cuentas=repo.cuentaPerfilBloqueada(id.intValue());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (cuentas.size()!=1 || !role.equals(rolPortal((String)cuentas.get(0).get("nombre_rol")))) return ResponseEntity.status(403).body(Map.of("mensaje","Cuenta no autorizada."));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object cambio=cuentas.get(0).get("requiere_cambio_contrasena");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (Boolean.TRUE.equals(cambio)||"1".equals(String.valueOf(cambio))) return ResponseEntity.status(403).body(Map.of("mensaje","Cambia primero tu contraseña temporal."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (body==null || !body.keySet().equals(java.util.Set.of("nombres","paterno","materno","correo","telefono"))) return ResponseEntity.badRequest().body(Map.of("mensaje","Campos del perfil no válidos."));
        // [BÁSICO] Prepara un valor llamado nombres; se reutiliza en las instrucciones siguientes.
        String nombres=datoPerfil(body,"nombres"), paterno=datoPerfil(body,"paterno"), materno=datoPerfil(body,"materno"), correo=datoPerfil(body,"correo"), telefono=datoPerfil(body,"telefono");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(nombres==null) return ResponseEntity.badRequest().body(Map.of("mensaje","Escribe tu nombre."));
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            sgae.comun.validacion.ValidacionesEntrada.persona("nombres",nombres,100);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            sgae.comun.validacion.ValidacionesEntrada.persona("primerApellido",paterno,80);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            sgae.comun.validacion.ValidacionesEntrada.persona("segundoApellido",materno,80);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            sgae.comun.validacion.ValidacionesEntrada.email("correo",correo,180);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            telefono=sgae.comun.validacion.ValidacionesEntrada.telefono("telefono",telefono);
        } catch(IllegalArgumentException e) { return ResponseEntity.badRequest().body(Map.of("mensaje",e.getMessage())); }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (repo.actualizarPerfilPersonal(id.intValue(),nombres,paterno,materno,correo,telefono,!"maestro".equals(role))!=1) return ResponseEntity.status(409).body(Map.of("mensaje","Solicita a Administración revisar tu vínculo de empleado."));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        repo.auditar(id.intValue(),"ACTUALIZAR_PERFIL","Perfil personal",null);
        // [BÁSICO] Prepara un valor llamado perfil; se reutiliza en las instrucciones siguientes.
        var perfil=new java.util.LinkedHashMap<String,Object>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        perfil.put("nombres",nombres);perfil.put("paterno",paterno);perfil.put("materno",materno);perfil.put("correo",correo);perfil.put("telefono",telefono);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Datos actualizados.","perfil",perfil));
    }

    // [BÁSICO] Prepara un valor llamado MAX_INTENTOS; se reutiliza en las instrucciones siguientes.
    private static final int MAX_INTENTOS = 5;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final long BLOQUEO_MS = 30_000L;
    // [BÁSICO] Prepara un valor llamado Intentos; se reutiliza en las instrucciones siguientes.
    private record Intentos(int fallidos, long bloqueadoHasta,long caduca) {}
    // [BÁSICO] Prepara un valor llamado intentos; se reutiliza en las instrucciones siguientes.
    private final java.util.concurrent.ConcurrentHashMap<String, Intentos> intentos = new java.util.concurrent.ConcurrentHashMap<>();
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final java.util.concurrent.atomic.AtomicLong ultimaLimpieza=new java.util.concurrent.atomic.AtomicLong();
    // [BÁSICO] Función/método llave: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado llave; se reutiliza en las instrucciones siguientes.
    private static String llave(String login) { return login.trim().toLowerCase(java.util.Locale.ROOT); }
    // [BÁSICO] Función/método segundosBloqueo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado segundosBloqueo; se reutiliza en las instrucciones siguientes.
    private long segundosBloqueo(String login) {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long ahora=System.currentTimeMillis();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long ultima=ultimaLimpieza.get();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(ahora-ultima>=60000 && ultimaLimpieza.compareAndSet(ultima,ahora))intentos.entrySet().removeIf(x->x.getValue().caduca()<ahora);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Intentos i = intentos.get(llave(login));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long resta = i == null || i.caduca()<=ahora ? 0 : i.bloqueadoHasta() - System.currentTimeMillis();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return resta > 0 ? (resta + 999) / 1000 : 0;
    }
    // [BÁSICO] Función/método registrarFallo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado registrarFallo; se reutiliza en las instrucciones siguientes.
    private void registrarFallo(String login) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(intentos.size()>=10000&&!intentos.containsKey(llave(login)))return;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        intentos.compute(llave(login), (k, prev) -> {
            // [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
            int n = (prev == null || prev.caduca()<=System.currentTimeMillis() || prev.bloqueadoHasta() > 0 && prev.bloqueadoHasta() < System.currentTimeMillis()) ? 1 : prev.fallidos() + 1;
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return n >= MAX_INTENTOS ? new Intentos(0, System.currentTimeMillis() + BLOQUEO_MS,System.currentTimeMillis()+BLOQUEO_MS) : new Intentos(n, 0,System.currentTimeMillis()+900000);
        });
    }
    // [BÁSICO] Función/método credencialesIncorrectas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado credencialesIncorrectas; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> credencialesIncorrectas(String login) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        registrarFallo(login);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long espera = segundosBloqueo(login);
        // [BÁSICO] Prepara un valor llamado mensaje; se reutiliza en las instrucciones siguientes.
        String mensaje = espera > 0
            ? "Demasiados intentos fallidos. Espera " + espera + " segundos e inténtalo de nuevo."
            : "Usuario o contraseña incorrectos.";
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(espera > 0 ? HttpStatus.TOO_MANY_REQUESTS : HttpStatus.UNAUTHORIZED)
            .body(Map.of("mensaje", mensaje));
    }

    // [BÁSICO] Función/método cambiarMiClave: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> cambiarMiClave(Map<String, Object> body, HttpSession session, HttpServletRequest req) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!(session.getAttribute("userId") instanceof Number uid))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("mensaje", "Sin sesión activa."));
        // [BÁSICO] Prepara un valor llamado actual; se reutiliza en las instrucciones siguientes.
        String actual = body == null || body.get("actual") == null ? "" : String.valueOf(body.get("actual"));
        // [BÁSICO] Prepara un valor llamado nueva; se reutiliza en las instrucciones siguientes.
        String nueva = body == null || body.get("nueva") == null ? "" : String.valueOf(body.get("nueva"));
        // [BÁSICO] Prepara un valor llamado hash; se reutiliza en las instrucciones siguientes.
        String hash = repo.hashActual(uid.intValue());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (hash == null || !encoder.matches(actual, hash))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La contraseña actual no es correcta."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (nueva.length() < 10 || !sgae.comun.validacion.ClaveBcrypt.longitudAdmitida(nueva))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La nueva contraseña debe tener entre 10 caracteres como mínimo y 72 bytes UTF-8 como máximo."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (nueva.equals(actual))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La nueva contraseña debe ser distinta de la actual."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!nueva.matches(".*[A-Za-z].*") || !nueva.matches(".*\\d.*"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La nueva contraseña debe combinar letras y números."));
        // [BÁSICO] Prepara un valor llamado hashNuevo; se reutiliza en las instrucciones siguientes.
        String hashNuevo = encoder.encode(nueva);
        // [BÁSICO] Prepara un valor llamado version; se reutiliza en las instrucciones siguientes.
        int version = repo.cambiarClavePropia(uid.intValue(), hashNuevo);
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        org.springframework.transaction.support.TransactionSynchronizationManager.registerSynchronization(new org.springframework.transaction.support.TransactionSynchronization(){public void afterCommit(){try{sgae.comun.seguridad.CredencialesSesion.registrar(session,hashNuevo);session.setAttribute("credVersion",version);}catch(IllegalStateException ignored){}}});  
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        repo.auditar(uid.intValue(), "CAMBIO_CLAVE_PROPIA", "El usuario cambió su contraseña", req == null ? null : req.getRemoteAddr());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje", "Tu contraseña se actualizó."));
    }



    // [BÁSICO] Función/método login: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> login(LoginRequest request, HttpSession session, HttpServletRequest servletRequest) {

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (request == null
                || request.usuario() == null
                || request.contrasena() == null
                || request.usuario().isBlank()
                || request.contrasena().isBlank()
                || request.usuario().trim().length() > 80
                || request.contrasena().length() > 128) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(
                    Map.of("mensaje", "Escribe tu usuario y contraseña."));
        }

        // [BÁSICO] Prepara un valor llamado usuarios; se reutiliza en las instrucciones siguientes.
        var usuarios = repo.buscarUsuarioActivo(request.usuario().trim());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(usuarios.size()!=1){
            // [BÁSICO] Prepara un valor llamado origen; se reutiliza en las instrucciones siguientes.
            String origen=servletRequest==null||servletRequest.getRemoteAddr()==null?"desconocido":servletRequest.getRemoteAddr();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(segundosBloqueo(origen)>0 || (intentos.size()>=10000&&!intentos.containsKey(llave(origen))))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(429).body(Map.of("mensaje","Demasiados intentos. Intenta más tarde."));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return credencialesIncorrectas(origen);
        }
        // [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes.
        var usuario = usuarios.get(0);
        // [BÁSICO] Prepara un valor llamado idCuenta; se reutiliza en las instrucciones siguientes.
        int idCuenta=((Number)usuario.get("id_usuario")).intValue();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long persistente=repo.bloqueoPersistente(idCuenta);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(persistente>0)return ResponseEntity.status(429).body(Map.of("mensaje","Demasiados intentos fallidos. Intenta más tarde."));
        // [BÁSICO] Prepara un valor llamado hash; se reutiliza en las instrucciones siguientes.
        String hash = (String) usuario.get("contrasena_hash");

        // [BÁSICO] Prepara un valor llamado coincide; se reutiliza en las instrucciones siguientes.
        boolean coincide=false;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        try{coincide=hash!=null&&encoder.matches(request.contrasena(),hash);}
        catch(IllegalArgumentException ex){ }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!coincide) {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            repo.registrarFalloPersistente(idCuenta);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("mensaje","Usuario o contraseña incorrectos."));
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        repo.limpiarFallosPersistentes(idCuenta);

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        repo.registrarUltimoAcceso(usuario.get("id_usuario"));

        // [BÁSICO] Prepara un valor llamado rolBD; se reutiliza en las instrucciones siguientes.
        String rolBD = (String) usuario.get("nombre_rol");

        // [BÁSICO] Prepara un valor llamado rolFrontend; se reutiliza en las instrucciones siguientes.
        String rolFrontend = rolPortal(rolBD);

        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (rolFrontend == null) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(
                    Map.of("mensaje", "El rol de esta cuenta no está configurado."));
        }

        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        session.removeAttribute(AccesoMatriculaLocalController.ATRIBUTO);  
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        servletRequest.changeSessionId();  
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        session.setAttribute("role", rolFrontend);
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        session.setAttribute("userId", usuario.get("id_usuario"));
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        session.setAttribute("credVersion", ((Number) usuario.get("version_credencial")).intValue());
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        sgae.comun.seguridad.CredencialesSesion.registrar(session, hash);

        // [BÁSICO] Prepara un valor llamado resp; se reutiliza en las instrucciones siguientes.
        var resp = new java.util.LinkedHashMap<String,Object>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("id", usuario.get("id_usuario"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("username", usuario.get("usuario_login"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("role", rolFrontend);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("inventarioHabilitado", inventarioHabilitado);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resp.put("requiereCambioContrasena", usuario.get("requiere_cambio_contrasena"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("alumno".equals(rolFrontend)) {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            resp.put("nc", usuario.get("usuario_login"));
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(resp);
    }
}
