/*
 * GUÍA SGCC UI13.39 | Intercepta solicitudes y comprueba permisos antes de que lleguen a los controladores. Ocultar un botón en HTML no reemplaza esta protección.
 * Ubicación: src/main/java/sgcc/comun/seguridad/PermisosInterceptor.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: PermisosInterceptor, accion, recursoJefe, resolver, preHandle.
 * Segmentos API: /api/auth, /api/health, /api/autoregistro/abierto, /api/autoregistro/solicitar-codigo, /api/autoregistro/confirmar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/seguridad/PermisosInterceptor.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: PermisosInterceptor, accion, recursoJefe, resolver
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: G07 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/comun/seguridad/PermisosInterceptor.java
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
import java.util.Set;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;
import sgcc.modulos.administracion.PermisosServicio;

/** Control en servidor de permisos DENEGAR, nunca confía en botones o JS. */
@Component
public class PermisosInterceptor implements HandlerInterceptor {
    // UI13.21 | Interruptor global, independiente de los permisos individuales.
    @org.springframework.beans.factory.annotation.Value("${sgcc.modulos.inventario.habilitado:false}")
    private boolean inventarioHabilitado;
    private final PermisosServicio permisos;
    public PermisosInterceptor(PermisosServicio permisos){this.permisos=permisos;}
    record Acceso(String recurso,String accion){}
    // GUÍA: Auxiliar de accion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String metodo.
    private static String accion(String metodo){return switch(metodo){
        case "GET","HEAD"->"LEER"; case "POST"->"CREAR";
        case "PUT","PATCH"->"ACTUALIZAR"; case "DELETE"->"ELIMINAR";
        default->null;};}
    // GUÍA: Auxiliar de recurso jefe: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String key.
    private static String recursoJefe(String key){return switch(key){
        case "alumnos"->"alumnos";
        case "actividades","categorias","disciplinas"->"actividades";
        case "grupos"->"grupos";
        case "inscripciones","validaciones"->"inscripciones";
        case "calificaciones","rubricas","evaluables","evaluaciones"->"calificaciones";
        case "asistencias"->"asistencias";
        case "constancias"->"constancias";
        case "inventario","movimientos"->"inventario";
        case "docentes"->"docentes";
        case "periodos","turnos"->"periodos";
        case "eventos","generos","lugares","planteles"->"catalogos";
        case "reportes"->"reportes";
        case "usuarios"->"usuarios";
        default->"catalogos";};}
    // GUÍA: Auxiliar de resolver: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Segmentos o rutas API: /api/auth, /api/health, /api/autoregistro/abierto, /api/autoregistro/solicitar-codigo, /api/autoregistro/confirmar, /api/autoregistro/gestion, /api/altas/estado, /api/altas/activar, /api/numcontrol/gestion, /api/altas/gestion, /api/admin, /api/admin/usuarios. Busca elementos: /api/jefe/estudiantes/[0-9]+/reenviar-invitacion, /api/jefe/actividades/[0-9]+/grupos(?:/[0-9]+/horario)?.
    // Entradas: String ruta, String metodo.
    private static Acceso resolver(String ruta,String metodo){
        String a=accion(metodo);if(a==null)return null;
        if(ruta.startsWith("/api/auth/")||ruta.equals("/api/health"))return null;
        // V20.20: altas públicas SIN matrícula, con verificación de correo en el Service.
        if(ruta.startsWith("/api/autoregistro/abierto/"))return null;
        if(ruta.equals("/api/autoregistro/solicitar-codigo")||ruta.equals("/api/autoregistro/confirmar"))return null;
        if(ruta.startsWith("/api/autoregistro/gestion/"))return new Acceso("alumnos",ruta.endsWith("/previsualizar")?"CREAR":a);
        if(ruta.equals("/api/altas/estado")||ruta.equals("/api/altas/activar"))return null;
        if(ruta.startsWith("/api/numcontrol/gestion/")) {
            return new Acceso("alumnos",ruta.endsWith("/estado")||ruta.endsWith("/resumen-provisionales")||ruta.endsWith("/previsualizar")
                ?"LEER":ruta.endsWith("/cargar")?"CREAR":"ACTUALIZAR");
        }
        if(ruta.startsWith("/api/altas/gestion/")) {
            String operacion=ruta.endsWith("/ventana")&&!"GET".equals(metodo)?"ACTUALIZAR":ruta.endsWith("/importar")?"CREAR":"LEER";
            return new Acceso("alumnos",operacion);
        }
        if(ruta.startsWith("/api/admin/")){
            if(ruta.contains("/cuenta"))return null; // El cambio de contraseña propia siempre queda disponible.
            if(ruta.contains("/permisos"))return new Acceso("permisos",a);
            if(ruta.startsWith("/api/admin/usuarios"))return new Acceso("usuarios",ruta.endsWith("/relevo")||ruta.endsWith("/contrasena")?"ACTUALIZAR":a);
            if(ruta.startsWith("/api/admin/roles"))return new Acceso("permisos","LEER");
            if(ruta.startsWith("/api/admin/bitacora"))return new Acceso("auditoria","LEER");
            if(ruta.startsWith("/api/admin/respaldos"))return new Acceso("respaldos",a);
            if(ruta.equals("/api/admin/actualizaciones/inventario-v20-5"))return new Acceso("inventario","ACTUALIZAR");
            return new Acceso("sistema",ruta.equals("/api/admin/servicios/comprobar")?"LEER":ruta.startsWith("/api/admin/actualizaciones/")?"ACTUALIZAR":a);
        }
        // V16: los endpoints de V13.1 participan en el control de permisos por usuario.
        if(ruta.startsWith("/api/constancias-historicas/")) {
            if(ruta.endsWith("/autorizar"))return new Acceso("constancias","ACTUALIZAR");
            if(ruta.endsWith("/emitir"))return new Acceso("constancias","CREAR");
            return new Acceso("constancias","LEER");
        }
        // SGCC V20.27.2: la ruta nueva de ámbitos respeta permisos individuales de catálogos.
        if(ruta.equals("/api/jefe/lugares/por-ambito"))return new Acceso("catalogos","LEER");
        if(ruta.startsWith("/api/jefe/geografia/"))return new Acceso("catalogos","LEER");
        if(ruta.matches("/api/jefe/estudiantes/[0-9]+/reenviar-invitacion"))return new Acceso("alumnos","ACTUALIZAR");
        if(ruta.equals("/api/jefe/grupos/clasificados")||ruta.equals("/api/jefe/grupos/nombres-disponibles"))return new Acceso("grupos","LEER");
        if(ruta.matches("/api/jefe/actividades/[0-9]+/grupos(?:/[0-9]+/horario)?"))return new Acceso("grupos",a);
        if(ruta.startsWith("/api/jefe/actividades/"))return new Acceso("actividades",a);
        if(ruta.startsWith("/api/jefe/docentes/"))return new Acceso("docentes",a);
        // Avisos propios: el servicio comprueba sesión y propietario de cada aviso.
        if(ruta.startsWith("/api/alumnos/notificaciones"))return new Acceso("inscripciones",a.equals("LEER")?"LEER":"ACTUALIZAR");
        if(ruta.startsWith("/api/secretaria/creditos"))return new Acceso("constancias",a);
        if(ruta.equals("/api/jefe/regla-creditos"))return new Acceso("constancias",a);
        if(ruta.startsWith("/api/alumno/creditos"))return new Acceso("inscripciones","LEER");
        if(ruta.startsWith("/api/alumno/expediente"))return new Acceso("inscripciones","LEER");
        // V20.28.3: autoedición de contacto SOLO del alumno. El servicio confirma sesión y OTP.
        if(ruta.startsWith("/api/alumno/mis-datos"))return null;
        if(ruta.equals("/api/jefe/reportes/datos"))return new Acceso("reportes","LEER");
        if(ruta.equals("/api/jefe/constancias/elegibles"))return new Acceso("constancias","LEER");
        if(ruta.startsWith("/api/jefe/inventario/"))return new Acceso("inventario",ruta.endsWith("/devolver")||ruta.endsWith("/autorizar")||ruta.endsWith("/rechazar")||ruta.endsWith("/confirmar")?"ACTUALIZAR":a);
        if(ruta.startsWith("/api/jefe/datos/")){
            String[] p=ruta.split("/");
            if(p.length>=5)return new Acceso(recursoJefe(p[4]),a);
        }
        // Cambiar la propia contraseña nunca depende de permiso genérico de sistema.
        if(ruta.equals("/api/jefe/yo/clave"))return null;
        if(ruta.startsWith("/api/jefe/maestros"))return new Acceso("docentes",a);
        if(ruta.startsWith("/api/jefe/usuarios/"))return new Acceso("usuarios",a);
        if(ruta.startsWith("/api/jefe/programacion/"))return new Acceso("grupos",a.equals("LEER")?"LEER":"ACTUALIZAR");
        if(ruta.startsWith("/api/jefe/grupos/"))return new Acceso("inscripciones",a);
        if(ruta.startsWith("/api/jefe/vistas/")){String vista=ruta.substring("/api/jefe/vistas/".length());return new Acceso(Set.of("calificaciones","asistencias","inscripciones","validaciones").contains(vista)?recursoJefe(vista):"reportes","LEER");}
        // V20.30.2: catálogos tienen sus propios permisos.
        if(Set.of("/api/jefe/generos","/api/jefe/carreras").contains(ruta))return new Acceso("catalogos",a);
        if(ruta.startsWith("/api/jefe/"))return new Acceso("sistema",a);
        if(ruta.startsWith("/api/estudiantes"))return new Acceso("alumnos",a);
        if(ruta.startsWith("/api/actividades"))return new Acceso("actividades",a);
        if(ruta.startsWith("/api/usuarios"))return new Acceso("usuarios",a);
        if(ruta.startsWith("/api/catalogos/turnos"))return new Acceso("periodos",a);
        if(ruta.startsWith("/api/catalogos/periodos"))return new Acceso("periodos",a);
        if(ruta.startsWith("/api/catalogos/"))return new Acceso("catalogos",a);
        if(ruta.startsWith("/api/maestro/eventos"))return new Acceso("asistencias",a);
        if(ruta.startsWith("/api/maestro/")){
            String r=ruta.contains("/inventario")?"inventario":ruta.contains("/asistencias")?"asistencias":
                ruta.contains("/calificacion")||ruta.contains("/rubrica")||ruta.contains("/evaluables")?"calificaciones":"grupos";
            return new Acceso(r,ruta.endsWith("/cancelar")?"ACTUALIZAR":a);
        }
        if(ruta.startsWith("/api/secretaria/validar/") || ruta.startsWith("/api/secretaria/validar-datos/"))
            return new Acceso("inscripciones","ACTUALIZAR");
        if(ruta.equals("/api/secretaria/grupos"))return new Acceso("grupos","LEER");
        if(ruta.startsWith("/api/secretaria/")){
            String r=ruta.contains("constancia")?"constancias":ruta.contains("reporte")||ruta.contains("historial")?"reportes":
              ruta.contains("validar")||ruta.contains("validacion")||ruta.contains("inscritos-por-grupo")||ruta.contains("/listas/")?"inscripciones":"alumnos";
            return new Acceso(r,ruta.contains("/validar/")?"ACTUALIZAR":a);
        }
        if(ruta.startsWith("/api/mis-inscripciones"))return new Acceso("inscripciones",ruta.endsWith("/baja")?"ELIMINAR":a);
        if(ruta.startsWith("/api/grupos/"))return new Acceso("inscripciones",a);
        if(ruta.startsWith("/api/articulos"))return new Acceso("inventario","LEER");
        return null;
    }
    // GUÍA: Auxiliar de pre procesar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Segmentos o rutas API: /api/admin/actualizaciones/inventario-v20-5, /api/jefe/actividades, /api/jefe/maestros, /api/actividades, /api/catalogos/periodos.
    // Entradas: HttpServletRequest req, HttpServletResponse res, Object handler.
    @Override public boolean preHandle(HttpServletRequest req,HttpServletResponse res,Object handler) throws Exception {
        // K11: las reglas usan rutas relativas al contexto de la aplicación.
        String ruta=req.getRequestURI().substring(req.getContextPath().length());
        Acceso a=resolver(ruta,req.getMethod());
        // UI13.21 | Revisar la ruta MVC resuelta y sus variables (incluidas las codificadas).
        // La migración administrativa de estructura permanece disponible, no es operación de inventario.
        String patron=String.valueOf(req.getAttribute(org.springframework.web.servlet.HandlerMapping.BEST_MATCHING_PATTERN_ATTRIBUTE));
        Object variables=req.getAttribute(org.springframework.web.servlet.HandlerMapping.URI_TEMPLATE_VARIABLES_ATTRIBUTE);
        Object clave=variables instanceof java.util.Map<?,?> mapa ? mapa.get("key") : null;
        if (!inventarioHabilitado && (InventarioModulo.esRutaOperativa(ruta,patron,clave)
                || (a!=null && "inventario".equals(a.recurso) && !ruta.equals("/api/admin/actualizaciones/inventario-v20-5")))) {
            res.setStatus(HttpServletResponse.SC_FORBIDDEN);
            res.setContentType("application/json;charset=UTF-8");
            res.getWriter().write("{\"mensaje\":\"El módulo de inventario está temporalmente deshabilitado.\"}");
            return false;
        }
        if(a==null)return true;
        HttpSession session=req.getSession(false);
        if(session==null || !(session.getAttribute("userId") instanceof Number n))return true; // Los servicios exigen login.
        boolean estructura=ruta.equals("/api/admin/actualizaciones/inventario-v20-5")&&permisos.denegado(n.intValue(),"sistema","ACTUALIZAR");
        boolean escritura=!"LEER".equals(a.accion);
        boolean extra=escritura&&(
            (ruta.matches("/api/jefe/actividades/[0-9]+/grupos/[0-9]+/horario")&&permisos.denegado(n.intValue(),"actividades","ACTUALIZAR"))||
            (ruta.matches("/api/jefe/maestros/[0-9]+/grupo")&&permisos.denegado(n.intValue(),"grupos","ACTUALIZAR"))||
            (ruta.startsWith("/api/actividades")&&permisos.denegado(n.intValue(),"grupos",a.accion))||
            (ruta.startsWith("/api/catalogos/periodos")&&permisos.denegado(n.intValue(),"catalogos",a.accion)));
        if(!estructura&&!extra&&!permisos.denegado(n.intValue(),a.recurso,a.accion))return true;
        res.setStatus(HttpServletResponse.SC_FORBIDDEN);
        res.setContentType("application/json;charset=UTF-8");
        res.getWriter().write("{\"mensaje\":\"Tu permiso individual para esta operación está deshabilitado por Administración.\"}");
        return false;
    }
}
