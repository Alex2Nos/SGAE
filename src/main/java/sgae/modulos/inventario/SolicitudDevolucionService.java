// [BÁSICO] Código de Java / inventario que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/inventario/SolicitudDevolucionService.java.md
package sgae.modulos.inventario;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase SolicitudDevolucionService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class SolicitudDevolucionService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final InventarioPrestamosService prestamos;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final EsquemaInventario esquema;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public SolicitudDevolucionService(SqlRepository sql, InventarioPrestamosService prestamos, EsquemaInventario esquema){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.sql=sql;this.prestamos=prestamos;this.esquema=esquema;
    }
    // [BÁSICO] Función/método error: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado error; se reutiliza en las instrucciones siguientes.
    private static ResponseEntity<?> error(int status,String mensaje){return ResponseEntity.status(status).body(Map.of("mensaje",mensaje));}
    // [BÁSICO] Función/método disponible: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado disponible; se reutiliza en las instrucciones siguientes.
    private boolean disponible(){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!esquema.actualizado())return false;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Maneja errores o controla la finalización…
        try{Integer r=sql.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.inventario_solicitud_devolucion',N'U') IS NOT NULL THEN 1 ELSE 0 END",Integer.class);
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return r!=null&&r==1;}catch(RuntimeException e){return false;}
    }
    // [BÁSICO] Función/método noDisponible: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> noDisponible(){return error(503,"Falta aplicar database/05_SOLICITUDES_DEVOLUCION_V20_10.sql. No se modificaron existencias.");}
    // [BÁSICO] Función/método docente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado docente; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private int docente(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!"maestro".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            throw new SecurityException("Se requiere sesion de Docente");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        Integer id=sql.query("""
            SELECT e.id_empleado FROM dbo.empleado e JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.nombre_rol=N'Docente'
              AND e.EstadoEmpleado=N'Activo'
            """,rs->rs.next()?rs.getInt(1):null,n.intValue());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(id==null)throw new SecurityException("Tu cuenta no esta asociada a un docente activo");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return id;
    }
    // [BÁSICO] Función/método jefe: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado jefe; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private int jefe(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!"departamento".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            throw new SecurityException("Se requiere sesion de Jefatura");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ok; se reutiliza en las instrucciones siguientes.
        Integer ok=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N'Jefe de Departamento'
            """,Integer.class,n.intValue());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(ok==null||ok!=1)throw new SecurityException("Cuenta de Jefatura inactiva");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n.intValue();
    }
    // [BÁSICO] Función/método nota: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado nota; se reutiliza en las instrucciones siguientes.
    private static String nota(Object o,String campo,boolean requerida){
        // [BÁSICO] Prepara un valor llamado s; se reutiliza en las instrucciones siguientes.
        String s=o==null?"":String.valueOf(o).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(requerida&&s.isEmpty())throw new IllegalArgumentException("Escribe "+campo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(s.length()>400||s.contains("<")||s.contains(">")||s.indexOf('\0')>=0)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo+": maximo 400 caracteres, sin etiquetas HTML");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return s.isEmpty()?null:s;
    }
    // [BÁSICO] Función/método entero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado entero; se reutiliza en las instrucciones siguientes.
    private static int entero(Object o,String campo){
        // [BÁSICO] Prepara un valor llamado s; se reutiliza en las instrucciones siguientes.
        String s=o==null?"":String.valueOf(o).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!s.matches("[0-9]{1,7}"))throw new IllegalArgumentException(campo+": escribe un entero positivo");
        // [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=Integer.parseInt(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(n<1||n>1000000)throw new IllegalArgumentException(campo+": entre 1 y 1000000");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n;
    }
    // [BÁSICO] Función/método misSolicitudes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> misSolicitudes(HttpSession s){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado emp; se reutiliza en las instrucciones siguientes.
        int emp;try{emp=docente(s);}catch(SecurityException e){return error(403,e.getMessage());}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!disponible())return noDisponible();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(sql.queryForList("""
            SELECT sd.id_solicitud_devolucion AS id, sd.id_prestamo, a.nombre_articulo,
                sd.cantidad,sd.cantidad_confirmada,sd.estado_solicitud,sd.observaciones,sd.respuesta,
                CONVERT(char(16),sd.fecha_solicitud,120) AS fecha_solicitud
            FROM dbo.inventario_solicitud_devolucion sd
            JOIN dbo.inventario_prestamo p ON p.id_prestamo=sd.id_prestamo
            JOIN dbo.inventario_articulo a ON a.id_articulo=p.id_articulo
            WHERE sd.id_empleado=? ORDER BY sd.id_solicitud_devolucion DESC
            """,emp));
    }
    // [BÁSICO] Función/método solicitar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> solicitar(Map<String,Object> body,HttpSession s){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado emp; se reutiliza en las instrucciones siguientes.
        int emp;try{emp=docente(s);}catch(SecurityException e){return error(403,e.getMessage());}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!disponible())return noDisponible();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(body==null)return error(400,"Faltan datos de la solicitud de devolucion");
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        int id,cantidad;String nota;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{id=entero(body.get("id_prestamo"),"Prestamo");cantidad=entero(body.get("cantidad"),"Cantidad");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            nota=nota(body.get("observaciones"),"observaciones",false);
        }catch(IllegalArgumentException e){return error(400,e.getMessage());}
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado pendiente; se reutiliza en las instrucciones siguientes.
        Integer pendiente=sql.query("""
            SELECT cantidad-cantidad_devuelta-cantidad_faltante
            FROM dbo.inventario_prestamo WITH(UPDLOCK,HOLDLOCK)
            WHERE id_prestamo=? AND id_empleado=? AND fecha_devolucion IS NULL
            """,rs->rs.next()?rs.getInt(1):null,id,emp);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(pendiente==null||pendiente<1)return error(409,"El prestamo no pertenece al docente o ya fue devuelto");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cantidad>pendiente)return error(409,"Solo quedan "+pendiente+" unidades por devolver");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado previas; se reutiliza en las instrucciones siguientes.
        Integer previas=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.inventario_solicitud_devolucion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_prestamo=? AND estado_solicitud=N'Pendiente'
            """,Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(previas!=null&&previas>0)return error(409,"Ya existe una devolucion pendiente de respuesta para este prestamo");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        Number nuevo=sql.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.inventario_solicitud_devolucion(id_prestamo,id_empleado,cantidad,observaciones)
            OUTPUT INSERTED.id_solicitud_devolucion INTO @nuevos VALUES(?,?,?,?);
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Number.class,id,emp,cantidad,nota);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(201).body(Map.of("mensaje","Solicitud enviada. Jefatura confirmara la recepcion fisica antes de actualizar existencias.","id",nuevo));
    }
    // [BÁSICO] Función/método cancelar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> cancelar(int id,HttpSession s){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado emp; se reutiliza en las instrucciones siguientes.
        int emp;try{emp=docente(s);}catch(SecurityException e){return error(403,e.getMessage());}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!disponible())return noDisponible();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
            UPDATE dbo.inventario_solicitud_devolucion
            SET estado_solicitud=N'Cancelada',fecha_resolucion=SYSDATETIME()
            WHERE id_solicitud_devolucion=? AND id_empleado=? AND estado_solicitud=N'Pendiente'
            """,id,emp);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n==1?ResponseEntity.ok(Map.of("mensaje","Solicitud cancelada")):error(409,"Solo puedes cancelar solicitudes pendientes propias");
    }
    // [BÁSICO] Función/método pendientes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> pendientes(HttpSession s){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        try{jefe(s);}catch(SecurityException e){return error(403,e.getMessage());}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!disponible())return noDisponible();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(sql.queryForList("""
            SELECT sd.id_solicitud_devolucion AS id,sd.id_prestamo,sd.cantidad,
                sd.observaciones,sd.estado_solicitud,sd.respuesta,sd.cantidad_confirmada,
                CONVERT(char(16),sd.fecha_solicitud,120) AS fecha_solicitud,
                a.nombre_articulo,
                LTRIM(RTRIM(CONCAT(COALESCE(e.titulo,N''),N' ',e.nombres,N' ',COALESCE(e.primerApellido,N'')))) AS docente,
                p.cantidad-p.cantidad_devuelta-p.cantidad_faltante AS pendiente_real
            FROM dbo.inventario_solicitud_devolucion sd
            JOIN dbo.inventario_prestamo p ON p.id_prestamo=sd.id_prestamo
            JOIN dbo.inventario_articulo a ON a.id_articulo=p.id_articulo
            JOIN dbo.empleado e ON e.id_empleado=sd.id_empleado
            ORDER BY CASE WHEN sd.estado_solicitud=N'Pendiente' THEN 0 ELSE 1 END, sd.id_solicitud_devolucion DESC
            """));
    }
    // [BÁSICO] Función/método confirmar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> confirmar(int id,Map<String,Object> body,HttpSession s){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado actor; se reutiliza en las instrucciones siguientes.
        int actor;try{actor=jefe(s);}catch(SecurityException e){return error(403,e.getMessage());}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!disponible())return noDisponible();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado prestamo; se reu…
        Integer prestamo=sql.query("SELECT id_prestamo FROM dbo.inventario_solicitud_devolucion WHERE id_solicitud_devolucion=?",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs->rs.next()?rs.getInt(1):null,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(prestamo==null)return error(404,"Solicitud no encontrada");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado pendiente; se reutiliza en las instrucciones siguientes.
        Integer pendiente=sql.query("""
            SELECT cantidad-cantidad_devuelta-cantidad_faltante FROM dbo.inventario_prestamo WITH(UPDLOCK,HOLDLOCK)
            WHERE id_prestamo=? AND fecha_devolucion IS NULL
            """,rs->rs.next()?rs.getInt(1):null,prestamo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(pendiente==null||pendiente<1)return error(409,"El prestamo ya fue devuelto; revisa las solicitudes pendientes");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado solicitada; se reutiliza en las instrucciones siguientes.
        Integer solicitada=sql.query("""
            SELECT cantidad FROM dbo.inventario_solicitud_devolucion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_solicitud_devolucion=? AND id_prestamo=? AND estado_solicitud=N'Pendiente'
            """,rs->rs.next()?rs.getInt(1):null,id,prestamo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(solicitada==null)return error(409,"Solicitud atendida o cancelada; actualiza el listado");
        // [BÁSICO] Prepara un valor llamado cantidad; se reutiliza en las instrucciones siguientes.
        int cantidad;String respuesta;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{cantidad=body!=null&&body.get("cantidad")!=null?entero(body.get("cantidad"),"Cantidad recibida"):solicitada;
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            respuesta=nota(body==null?null:body.get("respuesta"),"respuesta",false);
        }catch(IllegalArgumentException e){return error(400,e.getMessage());}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cantidad>solicitada||cantidad>pendiente)return error(409,"No puedes confirmar mas unidades de las solicitadas ni de las pendientes");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        ResponseEntity<?> devuelto=prestamos.devolverDesdeSolicitud(prestamo,Map.of("cantidad",cantidad,"faltante",0,"observaciones","Entrega solicitada #"+id),s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!devuelto.getStatusCode().is2xxSuccessful())return devuelto;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
            UPDATE dbo.inventario_solicitud_devolucion
            SET estado_solicitud=N'Confirmada',cantidad_confirmada=?,respuesta=?,id_usuario_resuelve=?,fecha_resolucion=SYSDATETIME()
            WHERE id_solicitud_devolucion=? AND estado_solicitud=N'Pendiente'
            """,cantidad,respuesta,actor,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(n!=1)throw new IllegalStateException("No se pudo cerrar la solicitud: operacion revertida");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Recepcion confirmada: "+cantidad+" unidad(es) reintegradas al inventario."));
    }
    // [BÁSICO] Función/método rechazar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> rechazar(int id,Map<String,Object> body,HttpSession s){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado actor; se reutiliza en las instrucciones siguientes.
        int actor;try{actor=jefe(s);}catch(SecurityException e){return error(403,e.getMessage());}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!disponible())return noDisponible();
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes.
        String motivo;try{motivo=nota(body==null?null:body.get("respuesta"),"el motivo del rechazo",true);}
        catch(IllegalArgumentException e){return error(400,e.getMessage());}
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
            UPDATE dbo.inventario_solicitud_devolucion
            SET estado_solicitud=N'Rechazada',respuesta=?,id_usuario_resuelve=?,fecha_resolucion=SYSDATETIME()
            WHERE id_solicitud_devolucion=? AND estado_solicitud=N'Pendiente'
            """,motivo,actor,id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n==1?ResponseEntity.ok(Map.of("mensaje","Solicitud rechazada; no se alteraron existencias"))
            :error(409,"Solicitud ya atendida");
    }
}
