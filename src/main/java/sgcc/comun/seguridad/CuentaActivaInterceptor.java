/*
 * GUÍA SGCC UI13.39 | Controla el acceso en función del estado de la cuenta. Conservar las verificaciones de sesión y cuenta activa.
 * Ubicación: src/main/java/sgcc/comun/seguridad/CuentaActivaInterceptor.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: CuentaActivaInterceptor, preHandle.
 * Segmentos API: /api/acceso-matricula/estado, /api/acceso-matricula/entrar, /api/acceso-matricula/avisos, /api/acceso-matricula/perfil, /api/auth/me.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/seguridad/CuentaActivaInterceptor.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: CuentaActivaInterceptor, preHandle
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: F01 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/comun/seguridad/CuentaActivaInterceptor.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.comun.seguridad;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.nio.charset.StandardCharsets;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

/**
 * Cierra al instante la sesión de una cuenta que fue desactivada (relevo,
 * baja o suspensión) o cuyo rol cambió, aunque la persona siga con la
 * página abierta. Se revisa en cada petición a /api/**.
 */
@Component
public class CuentaActivaInterceptor implements HandlerInterceptor {

    private final JdbcTemplate jdbc;
    public CuentaActivaInterceptor(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    // GUÍA: Auxiliar de pre procesar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Tablas SQL citadas: usuario, rol, sgcc_usuario_recuperacion.
    // Entradas: HttpServletRequest request, HttpServletResponse response, Object handler.
    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // Protección de origen para TODAS las escrituras de API (no solo Admin).
        // Misma sesión estricta + comprobación del Origin cuando el navegador lo envía.
        // Peticiones sin Origin siguen requiriendo rol, sesión y permisos del servidor.
        String ruta=request.getRequestURI().substring(request.getContextPath().length());
        // N02: aplicar comprobación de origen incluso si la aplicación usa un prefijo de contexto.
        if (ruta.startsWith("/api/")
                && !java.util.Set.of("GET", "HEAD", "OPTIONS").contains(request.getMethod())) {
            String origin = request.getHeader("Origin");
            String host = request.getHeader("Host");
            if (origin != null && host != null) {
                String expectedHttp = "http://" + host;
                String expectedHttps = "https://" + host;
                if (!origin.equals(expectedHttp) && !origin.equals(expectedHttps)) {
                    response.sendError(HttpServletResponse.SC_FORBIDDEN, "Origen no autorizado");
                    return false;
                }
            }
        }
        HttpSession session = request.getSession(false);
        if (session == null) return true;
        // V20.30.12: la consulta provisional no es una sesión autenticada.
        // Lista cerrada de lecturas; nunca accede a escrituras ni expedientes privados.
        if(session.getAttribute(sgcc.modulos.autenticacion.AccesoMatriculaLocalController.ATRIBUTO)!=null
           && session.getAttribute("userId")==null
           && !java.util.Set.of("GET /api/acceso-matricula/estado", "POST /api/acceso-matricula/entrar",
               "GET /api/acceso-matricula/avisos", "GET /api/acceso-matricula/perfil", "GET /api/auth/me", "GET /api/oferta-publica",
               "GET /api/eventos-publicos", "GET /api/periodo-actual", "GET /api/acceso-matricula/inscripciones", "POST /api/acceso-matricula/inscripciones", "POST /api/auth/logout").contains(request.getMethod()+" "+ruta)){
            response.sendError(403,"Acceso provisional restringido a inscripción de nuevo ingreso");return false;
        }
        Object uid = session.getAttribute("userId");
        Object role = session.getAttribute("role");
        if (!(uid instanceof Number n)) return true;

        java.util.List<java.util.Map<String,Object>> cuentas=jdbc.queryForList("""
            SELECT r.nombre_rol,u.contrasena_hash,u.requiere_cambio_contrasena,COALESCE(rec.version_credencial,0) AS version_credencial
            FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            LEFT JOIN dbo.sgcc_usuario_recuperacion rec ON rec.id_usuario=u.id_usuario
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
            """,n.intValue());
        String rolBD = cuentas.size()!=1?null:String.valueOf(cuentas.get(0).get("nombre_rol"));
        int revision = cuentas.size()!=1?-1:((Number)cuentas.get(0).get("version_credencial")).intValue();
        boolean credencialActual = session.getAttribute("credVersion") instanceof Number v && v.intValue()==revision;
        // Segunda defensa: las cuentas legadas sin sgcc_usuario_recuperacion
        // invalidan igualmente sesiones tras un cambio/reset de contraseña.
        boolean huellaActual = cuentas.size()==1 && CredencialesSesion.corresponde(
            session.getAttribute(CredencialesSesion.ATRIBUTO),
            (String) cuentas.get(0).get("contrasena_hash"));
        String esperado = rolBD == null ? null : switch (rolBD) {
            case "Administrador" -> "administrador";
            case "Jefe de Departamento" -> "departamento";
            case "Secretaria" -> "secretaria";
            case "Docente" -> "maestro";
            case "Estudiante" -> "alumno";
            default -> null;
        };
        if (esperado != null && esperado.equals(role) && credencialActual && huellaActual) {
            Object cambio=cuentas.get(0).get("requiere_cambio_contrasena");
            if ((Boolean.TRUE.equals(cambio)||"1".equals(String.valueOf(cambio)))&&ruta.startsWith("/api/")&&!java.util.Set.of("GET /api/auth/me","POST /api/auth/logout","POST /api/auth/mi-clave","GET /api/admin/cuenta","POST /api/admin/cuenta/contrasena","GET /api/jefe/yo","POST /api/jefe/yo/clave").contains(request.getMethod()+" "+ruta)){
                response.setStatus(403);response.setContentType("application/json");response.setCharacterEncoding(StandardCharsets.UTF_8.name());response.getWriter().write("{\"mensaje\":\"Cambia tu contraseña temporal desde Mi cuenta antes de continuar.\"}");return false;
            }
            return true;
        }

        session.invalidate();
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType("application/json");
        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
        response.getWriter().write("{\"mensaje\":\"La sesión ya no es válida (cuenta, rol o contraseña modificados). Vuelve a iniciar sesión.\"}");
        return false;
    }
}
