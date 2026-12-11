// [BÁSICO] Código de Java / administracion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/administracion/PermisosServicio.java.md
package sgae.modulos.administracion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.ArrayList;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.jdbc.core.JdbcTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;

// [BÁSICO] Clase PermisosServicio: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class PermisosServicio {
    // [BÁSICO] Prepara un valor llamado RECURSOS; se reutiliza en las instrucciones siguientes.
    public static final List<String> RECURSOS = List.of(
       "alumnos","actividades","grupos","inscripciones","calificaciones","asistencias",
       "constancias","inventario","docentes","periodos","catalogos","reportes",
       "usuarios","permisos","auditoria","sistema","respaldos");
    // [BÁSICO] Prepara un valor llamado ACCIONES; se reutiliza en las instrucciones siguientes.
    public static final List<String> ACCIONES = List.of("LEER","CREAR","ACTUALIZAR","ELIMINAR");
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate jdbc;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public PermisosServicio(JdbcTemplate jdbc) { this.jdbc=jdbc; }
    // [BÁSICO] Función/método admin: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado admin; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private Integer admin(HttpSession s) {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object id=s.getAttribute("userId");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!(id instanceof Number n) || !"administrador".equals(s.getAttribute("role"))) return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado count; se reutiliza en las instrucciones siguientes.
        Integer count=jdbc.queryForObject("""
          SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON u.id_rol=r.id_rol
          WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.nombre_rol=N'Administrador' AND r.rol_activo=1
          """,Integer.class,n.intValue());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return count!=null && count==1?n.intValue():null;
    }
    // [BÁSICO] Función/método forbidden: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> forbidden() { return ResponseEntity.status(403).body(Map.of("mensaje","Solo Administrador.")); }
    // [BÁSICO] Función/método catalogo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> catalogo(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(admin(s)==null)return forbidden();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("recursos",RECURSOS,"acciones",ACCIONES,
          "nota","Los permisos individuales limitan el acceso; no otorgan privilegios SQL ni permiten entrar a módulos ajenos al rol."));
    }
    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado listar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o…
    public ResponseEntity<?> listar(int id,HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(admin(s)==null)return forbidden();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado usuarios; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> usuarios=jdbc.queryForList("""
          SELECT u.usuario_login AS usuario,r.nombre_rol AS rol FROM dbo.usuario u
          JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=?
          """,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(usuarios.isEmpty())return ResponseEntity.status(404).body(Map.of("mensaje","No existe el usuario."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado overrides; se re…
        var overrides=jdbc.queryForList("SELECT recurso,accion,permitido FROM dbo.sgcc_permiso_usuario WHERE id_usuario=?",id);
        // [BÁSICO] Prepara un valor llamado estados; se reutiliza en las instrucciones siguientes.
        Map<String,Boolean> estados=new LinkedHashMap<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var o:overrides) estados.put(o.get("recurso")+":"+o.get("accion"), Boolean.TRUE.equals(o.get("permitido")) || "1".equals(String.valueOf(o.get("permitido"))));
        // [BÁSICO] Prepara un valor llamado listado; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> listado=new ArrayList<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(String recurso:RECURSOS)for(String accion:ACCIONES) {
            // [BÁSICO] Prepara un valor llamado p; se reutiliza en las instrucciones siguientes.
            var p=new LinkedHashMap<String,Object>();p.put("recurso",recurso);p.put("accion",accion);
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Boolean estado=estados.get(recurso+":"+accion);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            p.put("estado",estado==null?"HEREDAR":estado?"PERMITIR":"DENEGAR");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            listado.add(p);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("id",id,"usuario",usuarios.get(0).get("usuario"),"rol",usuarios.get(0).get("rol"),"permisos",listado));
    }
    // [BÁSICO] Función/método guardar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> guardar(int id,Map<String,Object> body,HttpSession s,HttpServletRequest req) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado actor; se reutiliza en las instrucciones siguientes.
        Integer actor=admin(s);if(actor==null)return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(actor==id)return ResponseEntity.badRequest().body(Map.of("mensaje","Para evitar bloquear el acceso administrativo, no modifiques tus propios permisos."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
        Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(existe==null || existe==0)return ResponseEntity.status(404).body(Map.of("mensaje","No existe el usuario."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(body==null || !(body.get("cambios") instanceof List<?> lista) || lista.isEmpty() || lista.size()>100)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","Envía entre 1 y 100 cambios de permisos."));
        // [BÁSICO] Prepara un valor llamado revisados; se reutiliza en las instrucciones siguientes.
        var revisados=new ArrayList<Map<String,String>>();
        // [BÁSICO] Prepara un valor llamado claves; se reutiliza en las instrucciones siguientes.
        var claves=new java.util.HashSet<String>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Object item:lista) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!(item instanceof Map<?,?> dato))return ResponseEntity.badRequest().body(Map.of("mensaje","Cambio inválido."));
            // [BÁSICO] Prepara un valor llamado recurso; se reutiliza en las instrucciones siguientes.
            String recurso=String.valueOf(dato.get("recurso"));
            // [BÁSICO] Prepara un valor llamado accion; se reutiliza en las instrucciones siguientes.
            String accion=String.valueOf(dato.get("accion"));
            // [BÁSICO] Prepara un valor llamado estado; se reutiliza en las instrucciones siguientes.
            String estado=String.valueOf(dato.get("estado"));
            // [BÁSICO] Prepara un valor llamado anterior; se reutiliza en las instrucciones siguientes.
            String anterior=String.valueOf(dato.get("anterior"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!Set.of("HEREDAR","PERMITIR","DENEGAR").contains(anterior))return ResponseEntity.status(409).body(Map.of("mensaje","Actualiza la matriz antes de guardar."));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!RECURSOS.contains(recurso)||!ACCIONES.contains(accion)||!Set.of("HEREDAR","DENEGAR","PERMITIR").contains(estado))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                return ResponseEntity.badRequest().body(Map.of("mensaje","Permiso desconocido."));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(!claves.add(recurso+":"+accion))return ResponseEntity.badRequest().body(Map.of("mensaje","Permiso repetido."));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("permisos".equals(recurso)||("usuarios".equals(recurso)&&"ELIMINAR".equals(accion)))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.badRequest().body(Map.of("mensaje","Los privilegios estructurales del sistema no se delegan desde esta pantalla."));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            revisados.add(Map.of("recurso",recurso,"accion",accion,"estado",estado,"anterior",anterior));
        }
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var c:revisados){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado previo; se reuti…
            var previo=jdbc.queryForList("SELECT permitido FROM dbo.sgcc_permiso_usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=? AND recurso=? AND accion=?",id,c.get("recurso"),c.get("accion"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(previo.size()>1)return ResponseEntity.status(409).body(Map.of("mensaje","Permisos duplicados; revisión requerida."));
            // [BÁSICO] Prepara un valor llamado actual; se reutiliza en las instrucciones siguientes.
            String actual=previo.isEmpty()?"HEREDAR":Boolean.TRUE.equals(previo.get(0).get("permitido"))||"1".equals(String.valueOf(previo.get(0).get("permitido")))?"PERMITIR":"DENEGAR";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!actual.equals(c.get("anterior")))return ResponseEntity.status(409).body(Map.of("mensaje","Otro administrador cambió estos permisos. Actualiza la matriz antes de guardar."));
        }
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var c:revisados) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("DELETE FROM dbo.sgcc_permiso_usuario WHERE id_usuario=? AND recurso=? AND accion=?",id,c.get("recurso"),c.get("accion"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!"HEREDAR".equals(c.get("estado")))
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
                jdbc.update("""
                  INSERT INTO dbo.sgcc_permiso_usuario(id_usuario,recurso,accion,permitido,actualizado_por)
                  VALUES(?,?,?,?,?)
                  """,id,c.get("recurso"),c.get("accion"),"PERMITIR".equals(c.get("estado")),actor);
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
          INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,ip_origen,fecha)
          VALUES(?,N'ADMIN_PERMISOS',N'sgcc_permiso_usuario',?,?,?,SYSDATETIME())
          """,actor,String.valueOf(id),"Cambios individuales: "+revisados.size(),req.getRemoteAddr());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Permisos individuales actualizados.","cantidad",revisados.size()));
    }
    // [BÁSICO] Función/método denegado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado denegado; se reutiliza en las instrucciones siguientes.
    public boolean denegado(int id,String recurso,String accion) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        Integer n=jdbc.queryForObject("""
          SELECT COUNT(*) FROM dbo.sgcc_permiso_usuario
          WHERE id_usuario=? AND recurso=? AND accion=? AND permitido=0
          """,Integer.class,id,recurso,accion);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n!=null&&n>0;
    }
}
