// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/seguridad/CuentaActivaInterceptor.java.md
package sgae.comun.seguridad;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletResponse;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.nio.charset.StandardCharsets;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.jdbc.core.JdbcTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Component;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.servlet.HandlerInterceptor;

// [BÁSICO] Clase CuentaActivaInterceptor: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Component
public class CuentaActivaInterceptor implements HandlerInterceptor {

    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate jdbc;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public CuentaActivaInterceptor(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    // [BÁSICO] Función/método preHandle: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // [BÁSICO] Prepara un valor llamado ruta; se reutiliza en las instrucciones siguientes.
        String ruta=request.getRequestURI().substring(request.getContextPath().length());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (ruta.startsWith("/api/")
                && !java.util.Set.of("GET", "HEAD", "OPTIONS").contains(request.getMethod())) {
            // [BÁSICO] Prepara un valor llamado origin; se reutiliza en las instrucciones siguientes.
            String origin = request.getHeader("Origin");
            // [BÁSICO] Prepara un valor llamado host; se reutiliza en las instrucciones siguientes.
            String host = request.getHeader("Host");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (origin != null && host != null) {
                // [BÁSICO] Prepara un valor llamado expectedHttp; se reutiliza en las instrucciones siguientes.
                String expectedHttp = "http://" + host;
                // [BÁSICO] Prepara un valor llamado expectedHttps; se reutiliza en las instrucciones siguientes.
                String expectedHttps = "https://" + host;
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (!origin.equals(expectedHttp) && !origin.equals(expectedHttps)) {
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    response.sendError(HttpServletResponse.SC_FORBIDDEN, "Origen no autorizado");
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return false;
                }
            }
        }
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        HttpSession session = request.getSession(false);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (session == null) return true;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(session.getAttribute(sgae.modulos.autenticacion.AccesoMatriculaLocalController.ATRIBUTO)!=null
           && session.getAttribute("userId")==null
           && !java.util.Set.of("GET /api/acceso-matricula/estado", "POST /api/acceso-matricula/entrar",
               "GET /api/acceso-matricula/avisos", "GET /api/acceso-matricula/perfil", "GET /api/auth/me", "GET /api/oferta-publica",
               "GET /api/eventos-publicos", "GET /api/periodo-actual", "GET /api/acceso-matricula/inscripciones", "POST /api/acceso-matricula/inscripciones", "POST /api/auth/logout").contains(request.getMethod()+" "+ruta)){
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            response.sendError(403,"Acceso provisional restringido a inscripción de nuevo ingreso");return false;
        }
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Object uid = session.getAttribute("userId");
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Object role = session.getAttribute("role");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!(uid instanceof Number n)) return true;

        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cuentas; se reutiliza en las instrucciones siguientes.
        java.util.List<java.util.Map<String,Object>> cuentas=jdbc.queryForList("""
            SELECT r.nombre_rol,u.contrasena_hash,u.requiere_cambio_contrasena,COALESCE(rec.version_credencial,0) AS version_credencial
            FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            LEFT JOIN dbo.sgcc_usuario_recuperacion rec ON rec.id_usuario=u.id_usuario
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
            """,n.intValue());
        // [BÁSICO] Prepara un valor llamado rolBD; se reutiliza en las instrucciones siguientes.
        String rolBD = cuentas.size()!=1?null:String.valueOf(cuentas.get(0).get("nombre_rol"));
        // [BÁSICO] Prepara un valor llamado revision; se reutiliza en las instrucciones siguientes.
        int revision = cuentas.size()!=1?-1:((Number)cuentas.get(0).get("version_credencial")).intValue();
        // [BÁSICO] Prepara un valor llamado credencialActual; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        boolean credencialActual = session.getAttribute("credVersion") instanceof Number v && v.intValue()==revision;
        // [BÁSICO] Prepara un valor llamado huellaActual; se reutiliza en las instrucciones siguientes.
        boolean huellaActual = cuentas.size()==1 && CredencialesSesion.corresponde(
            session.getAttribute(CredencialesSesion.ATRIBUTO),
            (String) cuentas.get(0).get("contrasena_hash"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor llamado esperado; se reutiliza en las instrucciones siguientes.
        String esperado = rolBD == null ? null : switch (rolBD) {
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
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (esperado != null && esperado.equals(role) && credencialActual && huellaActual) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object cambio=cuentas.get(0).get("requiere_cambio_contrasena");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if ((Boolean.TRUE.equals(cambio)||"1".equals(String.valueOf(cambio)))&&ruta.startsWith("/api/")&&!java.util.Set.of("GET /api/auth/me","POST /api/auth/logout","POST /api/auth/mi-clave","GET /api/admin/cuenta","POST /api/admin/cuenta/contrasena","GET /api/jefe/yo","POST /api/jefe/yo/clave").contains(request.getMethod()+" "+ruta)){
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                response.setStatus(403);response.setContentType("application/json");response.setCharacterEncoding(StandardCharsets.UTF_8.name());response.getWriter().write("{\"mensaje\":\"Cambia tu contraseña temporal desde Mi cuenta antes de continuar.\"}");return false;
            }
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return true;
        }

        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        session.invalidate();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        response.setContentType("application/json");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        response.getWriter().write("{\"mensaje\":\"La sesión ya no es válida (cuenta, rol o contraseña modificados). Vuelve a iniciar sesión.\"}");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return false;
    }
}
