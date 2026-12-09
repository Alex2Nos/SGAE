/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar PermisosServicio del área Administración. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/administracion/PermisosServicio.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: PermisosServicio, admin, forbidden, catalogo, listar, guardar, denegado.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/administracion/PermisosServicio.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: PermisosServicio, admin, forbidden, catalogo, listar, guardar, denegado
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: I04 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/administracion/PermisosServicio.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.administracion;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Permisos de aplicación por persona; NUNCA privilegios GRANT/REVOKE de SQL Server.
 * El rol sigue siendo el límite superior de acceso. La tabla solo limita permisos
 * dentro de los endpoints que el módulo ya autoriza.
 */
@Service
public class PermisosServicio {
    public static final List<String> RECURSOS = List.of(
       "alumnos","actividades","grupos","inscripciones","calificaciones","asistencias",
       "constancias","inventario","docentes","periodos","catalogos","reportes",
       "usuarios","permisos","auditoria","sistema","respaldos");
    public static final List<String> ACCIONES = List.of("LEER","CREAR","ACTUALIZAR","ELIMINAR");
    private final JdbcTemplate jdbc;
    public PermisosServicio(JdbcTemplate jdbc) { this.jdbc=jdbc; }
    // GUÍA: Auxiliar de admin: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s.
    private Integer admin(HttpSession s) {
        Object id=s.getAttribute("userId");
        if (!(id instanceof Number n) || !"administrador".equals(s.getAttribute("role"))) return null;
        Integer count=jdbc.queryForObject("""
          SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON u.id_rol=r.id_rol
          WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.nombre_rol=N'Administrador' AND r.rol_activo=1
          """,Integer.class,n.intValue());
        return count!=null && count==1?n.intValue():null;
    }
    // GUÍA: Auxiliar de forbidden: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> forbidden() { return ResponseEntity.status(403).body(Map.of("mensaje","Solo Administrador.")); }
    // GUÍA: Auxiliar de catalogo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession s.
    public ResponseEntity<?> catalogo(HttpSession s) {
        if(admin(s)==null)return forbidden();
        return ResponseEntity.ok(Map.of("recursos",RECURSOS,"acciones",ACCIONES,
          "nota","Los permisos individuales limitan el acceso; no otorgan privilegios SQL ni permiten entrar a módulos ajenos al rol."));
    }
    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: usuario, rol, sgcc_permiso_usuario. Llama a: queryForList.
    // Entradas: int id, HttpSession s.
    public ResponseEntity<?> listar(int id,HttpSession s) {
        if(admin(s)==null)return forbidden();
        List<Map<String,Object>> usuarios=jdbc.queryForList("""
          SELECT u.usuario_login AS usuario,r.nombre_rol AS rol FROM dbo.usuario u
          JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=?
          """,id);
        if(usuarios.isEmpty())return ResponseEntity.status(404).body(Map.of("mensaje","No existe el usuario."));
        var overrides=jdbc.queryForList("SELECT recurso,accion,permitido FROM dbo.sgcc_permiso_usuario WHERE id_usuario=?",id);
        Map<String,Boolean> estados=new LinkedHashMap<>();
        for(var o:overrides) estados.put(o.get("recurso")+":"+o.get("accion"), Boolean.TRUE.equals(o.get("permitido")) || "1".equals(String.valueOf(o.get("permitido"))));
        List<Map<String,Object>> listado=new ArrayList<>();
        for(String recurso:RECURSOS)for(String accion:ACCIONES) {
            var p=new LinkedHashMap<String,Object>();p.put("recurso",recurso);p.put("accion",accion);
            Boolean estado=estados.get(recurso+":"+accion);
            p.put("estado",estado==null?"HEREDAR":estado?"PERMITIR":"DENEGAR");
            listado.add(p);
        }
        return ResponseEntity.ok(Map.of("id",id,"usuario",usuarios.get(0).get("usuario"),"rol",usuarios.get(0).get("rol"),"permisos",listado));
    }
    // GUÍA: Operación de guardar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: usuario, sgcc_permiso_usuario, auditoria.
    // Entradas: int id, Map<String, Object> body, HttpSession s, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> guardar(int id,Map<String,Object> body,HttpSession s,HttpServletRequest req) {
        Integer actor=admin(s);if(actor==null)return forbidden();
        if(actor==id)return ResponseEntity.badRequest().body(Map.of("mensaje","Para evitar bloquear el acceso administrativo, no modifiques tus propios permisos."));
        Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",Integer.class,id);
        if(existe==null || existe==0)return ResponseEntity.status(404).body(Map.of("mensaje","No existe el usuario."));
        if(body==null || !(body.get("cambios") instanceof List<?> lista) || lista.isEmpty() || lista.size()>100)
            return ResponseEntity.badRequest().body(Map.of("mensaje","Envía entre 1 y 100 cambios de permisos."));
        var revisados=new ArrayList<Map<String,String>>();
        var claves=new java.util.HashSet<String>();
        for(Object item:lista) {
            if(!(item instanceof Map<?,?> dato))return ResponseEntity.badRequest().body(Map.of("mensaje","Cambio inválido."));
            String recurso=String.valueOf(dato.get("recurso"));
            String accion=String.valueOf(dato.get("accion"));
            String estado=String.valueOf(dato.get("estado"));
            String anterior=String.valueOf(dato.get("anterior"));
            if(!Set.of("HEREDAR","PERMITIR","DENEGAR").contains(anterior))return ResponseEntity.status(409).body(Map.of("mensaje","Actualiza la matriz antes de guardar."));
            if(!RECURSOS.contains(recurso)||!ACCIONES.contains(accion)||!Set.of("HEREDAR","DENEGAR","PERMITIR").contains(estado))
                return ResponseEntity.badRequest().body(Map.of("mensaje","Permiso desconocido."));
            if(!claves.add(recurso+":"+accion))return ResponseEntity.badRequest().body(Map.of("mensaje","Permiso repetido."));
            if("permisos".equals(recurso)||("usuarios".equals(recurso)&&"ELIMINAR".equals(accion)))
                return ResponseEntity.badRequest().body(Map.of("mensaje","Los privilegios estructurales del sistema no se delegan desde esta pantalla."));
            revisados.add(Map.of("recurso",recurso,"accion",accion,"estado",estado,"anterior",anterior));
        }
        for(var c:revisados){
            var previo=jdbc.queryForList("SELECT permitido FROM dbo.sgcc_permiso_usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=? AND recurso=? AND accion=?",id,c.get("recurso"),c.get("accion"));
            if(previo.size()>1)return ResponseEntity.status(409).body(Map.of("mensaje","Permisos duplicados; revisión requerida."));
            String actual=previo.isEmpty()?"HEREDAR":Boolean.TRUE.equals(previo.get(0).get("permitido"))||"1".equals(String.valueOf(previo.get(0).get("permitido")))?"PERMITIR":"DENEGAR";
            if(!actual.equals(c.get("anterior")))return ResponseEntity.status(409).body(Map.of("mensaje","Otro administrador cambió estos permisos. Actualiza la matriz antes de guardar."));
        }
        for(var c:revisados) {
            jdbc.update("DELETE FROM dbo.sgcc_permiso_usuario WHERE id_usuario=? AND recurso=? AND accion=?",id,c.get("recurso"),c.get("accion"));
            if(!"HEREDAR".equals(c.get("estado")))
                jdbc.update("""
                  INSERT INTO dbo.sgcc_permiso_usuario(id_usuario,recurso,accion,permitido,actualizado_por)
                  VALUES(?,?,?,?,?)
                  """,id,c.get("recurso"),c.get("accion"),"PERMITIR".equals(c.get("estado")),actor);
        }
        jdbc.update("""
          INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,ip_origen,fecha)
          VALUES(?,N'ADMIN_PERMISOS',N'sgcc_permiso_usuario',?,?,?,SYSDATETIME())
          """,actor,String.valueOf(id),"Cambios individuales: "+revisados.size(),req.getRemoteAddr());
        return ResponseEntity.ok(Map.of("mensaje","Permisos individuales actualizados.","cantidad",revisados.size()));
    }
    /** Únicamente DENEGAR bloquea rutas: PERMITIR no elude validaciones originales del rol. */
    // GUÍA: Auxiliar de denegado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_permiso_usuario. Llama a: queryForObject.
    // Entradas: int id, String recurso, String accion.
    public boolean denegado(int id,String recurso,String accion) {
        Integer n=jdbc.queryForObject("""
          SELECT COUNT(*) FROM dbo.sgcc_permiso_usuario
          WHERE id_usuario=? AND recurso=? AND accion=? AND permitido=0
          """,Integer.class,id,recurso,accion);
        return n!=null&&n>0;
    }
}
