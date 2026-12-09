/*
 * GUÍA SGCC UI13.39 | Servicio de Inventario y préstamos: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/inventario/SolicitudDevolucionService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: SolicitudDevolucionService, error, disponible, noDisponible, docente, jefe, nota, entero, misSolicitudes.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/SolicitudDevolucionService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: SolicitudDevolucionService, error, disponible, noDisponible, docente, jefe, nota, entero, misSolicitudes, solicitar, cancelar, pendientes, confirmar, rechazar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/SolicitudDevolucionService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.inventario;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;

/** Solicitudes sin movimiento de existencias hasta la confirmacion fisica de Jefatura. */
@Service
public class SolicitudDevolucionService {
    private final SqlRepository sql;
    private final InventarioPrestamosService prestamos;
    private final EsquemaInventario esquema;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository sql, InventarioPrestamosService prestamos, EsquemaInventario esquema.
    public SolicitudDevolucionService(SqlRepository sql, InventarioPrestamosService prestamos, EsquemaInventario esquema){
        this.sql=sql;this.prestamos=prestamos;this.esquema=esquema;
    }
    // GUÍA: Auxiliar de error: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int status, String mensaje.
    private static ResponseEntity<?> error(int status,String mensaje){return ResponseEntity.status(status).body(Map.of("mensaje",mensaje));}
    // GUÍA: Auxiliar de disponible: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_solicitud_devolucion. Llama a: queryForObject.
    private boolean disponible(){
        if(!esquema.actualizado())return false;
        try{Integer r=sql.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.inventario_solicitud_devolucion',N'U') IS NOT NULL THEN 1 ELSE 0 END",Integer.class);
            return r!=null&&r==1;}catch(RuntimeException e){return false;}
    }
    // GUÍA: Auxiliar de no disponible: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> noDisponible(){return error(503,"Falta aplicar database/05_SOLICITUDES_DEVOLUCION_V20_10.sql. No se modificaron existencias.");}
    // GUÍA: Auxiliar de docente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: empleado, usuario, rol. Llama a: query.
    // Entradas: HttpSession s.
    private int docente(HttpSession s){
        if(!"maestro".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n))
            throw new SecurityException("Se requiere sesion de Docente");
        Integer id=sql.query("""
            SELECT e.id_empleado FROM dbo.empleado e JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.nombre_rol=N'Docente'
              AND e.EstadoEmpleado=N'Activo'
            """,rs->rs.next()?rs.getInt(1):null,n.intValue());
        if(id==null)throw new SecurityException("Tu cuenta no esta asociada a un docente activo");
        return id;
    }
    // GUÍA: Auxiliar de jefe: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s.
    private int jefe(HttpSession s){
        if(!"departamento".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n))
            throw new SecurityException("Se requiere sesion de Jefatura");
        Integer ok=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N'Jefe de Departamento'
            """,Integer.class,n.intValue());
        if(ok==null||ok!=1)throw new SecurityException("Cuenta de Jefatura inactiva");
        return n.intValue();
    }
    // GUÍA: Auxiliar de nota: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object o, String campo, boolean requerida.
    private static String nota(Object o,String campo,boolean requerida){
        String s=o==null?"":String.valueOf(o).trim();
        if(requerida&&s.isEmpty())throw new IllegalArgumentException("Escribe "+campo);
        if(s.length()>400||s.contains("<")||s.contains(">")||s.indexOf('\0')>=0)
            throw new IllegalArgumentException(campo+": maximo 400 caracteres, sin etiquetas HTML");
        return s.isEmpty()?null:s;
    }
    // GUÍA: Auxiliar de entero: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: [0-9]{1,7}.
    // Entradas: Object o, String campo.
    private static int entero(Object o,String campo){
        String s=o==null?"":String.valueOf(o).trim();
        if(!s.matches("[0-9]{1,7}"))throw new IllegalArgumentException(campo+": escribe un entero positivo");
        int n=Integer.parseInt(s);
        if(n<1||n>1000000)throw new IllegalArgumentException(campo+": entre 1 y 1000000");
        return n;
    }
    // GUÍA: Auxiliar de mis solicitudes: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_solicitud_devolucion, inventario_prestamo, inventario_articulo. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> misSolicitudes(HttpSession s){
        int emp;try{emp=docente(s);}catch(SecurityException e){return error(403,e.getMessage());}
        if(!disponible())return noDisponible();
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
    // GUÍA: Auxiliar de solicitar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: inventario_prestamo, inventario_solicitud_devolucion.
    // Entradas: Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> solicitar(Map<String,Object> body,HttpSession s){
        int emp;try{emp=docente(s);}catch(SecurityException e){return error(403,e.getMessage());}
        if(!disponible())return noDisponible();
        if(body==null)return error(400,"Faltan datos de la solicitud de devolucion");
        int id,cantidad;String nota;
        try{id=entero(body.get("id_prestamo"),"Prestamo");cantidad=entero(body.get("cantidad"),"Cantidad");
            nota=nota(body.get("observaciones"),"observaciones",false);
        }catch(IllegalArgumentException e){return error(400,e.getMessage());}
        // Bloquea prestamo antes de comprobar solicitudes: evita duplicacion y cantidades mayores al saldo.
        Integer pendiente=sql.query("""
            SELECT cantidad-cantidad_devuelta-cantidad_faltante
            FROM dbo.inventario_prestamo WITH(UPDLOCK,HOLDLOCK)
            WHERE id_prestamo=? AND id_empleado=? AND fecha_devolucion IS NULL
            """,rs->rs.next()?rs.getInt(1):null,id,emp);
        if(pendiente==null||pendiente<1)return error(409,"El prestamo no pertenece al docente o ya fue devuelto");
        if(cantidad>pendiente)return error(409,"Solo quedan "+pendiente+" unidades por devolver");
        Integer previas=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.inventario_solicitud_devolucion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_prestamo=? AND estado_solicitud=N'Pendiente'
            """,Integer.class,id);
        if(previas!=null&&previas>0)return error(409,"Ya existe una devolucion pendiente de respuesta para este prestamo");
        Number nuevo=sql.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.inventario_solicitud_devolucion(id_prestamo,id_empleado,cantidad,observaciones)
            OUTPUT INSERTED.id_solicitud_devolucion INTO @nuevos VALUES(?,?,?,?);
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Number.class,id,emp,cantidad,nota);
        return ResponseEntity.status(201).body(Map.of("mensaje","Solicitud enviada. Jefatura confirmara la recepcion fisica antes de actualizar existencias.","id",nuevo));
    }
    // GUÍA: Comprobación de cancelar. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: inventario_solicitud_devolucion.
    // Entradas: int id, HttpSession s.
    @Transactional
    public ResponseEntity<?> cancelar(int id,HttpSession s){
        int emp;try{emp=docente(s);}catch(SecurityException e){return error(403,e.getMessage());}
        if(!disponible())return noDisponible();
        int n=sql.update("""
            UPDATE dbo.inventario_solicitud_devolucion
            SET estado_solicitud=N'Cancelada',fecha_resolucion=SYSDATETIME()
            WHERE id_solicitud_devolucion=? AND id_empleado=? AND estado_solicitud=N'Pendiente'
            """,id,emp);
        return n==1?ResponseEntity.ok(Map.of("mensaje","Solicitud cancelada")):error(409,"Solo puedes cancelar solicitudes pendientes propias");
    }
    // GUÍA: Auxiliar de pendientes: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_solicitud_devolucion, inventario_prestamo, inventario_articulo, empleado. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> pendientes(HttpSession s){
        try{jefe(s);}catch(SecurityException e){return error(403,e.getMessage());}
        if(!disponible())return noDisponible();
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
    // GUÍA: Operación de confirmar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: inventario_solicitud_devolucion, inventario_prestamo.
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> confirmar(int id,Map<String,Object> body,HttpSession s){
        int actor;try{actor=jefe(s);}catch(SecurityException e){return error(403,e.getMessage());}
        if(!disponible())return noDisponible();
        // Obtener la referencia; la comprobacion se repite con lock tras bloquear primero el prestamo.
        Integer prestamo=sql.query("SELECT id_prestamo FROM dbo.inventario_solicitud_devolucion WHERE id_solicitud_devolucion=?",
            rs->rs.next()?rs.getInt(1):null,id);
        if(prestamo==null)return error(404,"Solicitud no encontrada");
        Integer pendiente=sql.query("""
            SELECT cantidad-cantidad_devuelta-cantidad_faltante FROM dbo.inventario_prestamo WITH(UPDLOCK,HOLDLOCK)
            WHERE id_prestamo=? AND fecha_devolucion IS NULL
            """,rs->rs.next()?rs.getInt(1):null,prestamo);
        if(pendiente==null||pendiente<1)return error(409,"El prestamo ya fue devuelto; revisa las solicitudes pendientes");
        Integer solicitada=sql.query("""
            SELECT cantidad FROM dbo.inventario_solicitud_devolucion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_solicitud_devolucion=? AND id_prestamo=? AND estado_solicitud=N'Pendiente'
            """,rs->rs.next()?rs.getInt(1):null,id,prestamo);
        if(solicitada==null)return error(409,"Solicitud atendida o cancelada; actualiza el listado");
        int cantidad;String respuesta;
        try{cantidad=body!=null&&body.get("cantidad")!=null?entero(body.get("cantidad"),"Cantidad recibida"):solicitada;
            respuesta=nota(body==null?null:body.get("respuesta"),"respuesta",false);
        }catch(IllegalArgumentException e){return error(400,e.getMessage());}
        if(cantidad>solicitada||cantidad>pendiente)return error(409,"No puedes confirmar mas unidades de las solicitadas ni de las pendientes");
        // Usa el mismo procedimiento transaccional de Jefatura: actualiza prestamo, existencias y auditoria.
        ResponseEntity<?> devuelto=prestamos.devolverDesdeSolicitud(prestamo,Map.of("cantidad",cantidad,"faltante",0,"observaciones","Entrega solicitada #"+id),s);
        if(!devuelto.getStatusCode().is2xxSuccessful())return devuelto;
        int n=sql.update("""
            UPDATE dbo.inventario_solicitud_devolucion
            SET estado_solicitud=N'Confirmada',cantidad_confirmada=?,respuesta=?,id_usuario_resuelve=?,fecha_resolucion=SYSDATETIME()
            WHERE id_solicitud_devolucion=? AND estado_solicitud=N'Pendiente'
            """,cantidad,respuesta,actor,id);
        if(n!=1)throw new IllegalStateException("No se pudo cerrar la solicitud: operacion revertida");
        return ResponseEntity.ok(Map.of("mensaje","Recepcion confirmada: "+cantidad+" unidad(es) reintegradas al inventario."));
    }
    // GUÍA: Operación de rechazar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: inventario_solicitud_devolucion.
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> rechazar(int id,Map<String,Object> body,HttpSession s){
        int actor;try{actor=jefe(s);}catch(SecurityException e){return error(403,e.getMessage());}
        if(!disponible())return noDisponible();
        String motivo;try{motivo=nota(body==null?null:body.get("respuesta"),"el motivo del rechazo",true);}
        catch(IllegalArgumentException e){return error(400,e.getMessage());}
        int n=sql.update("""
            UPDATE dbo.inventario_solicitud_devolucion
            SET estado_solicitud=N'Rechazada',respuesta=?,id_usuario_resuelve=?,fecha_resolucion=SYSDATETIME()
            WHERE id_solicitud_devolucion=? AND estado_solicitud=N'Pendiente'
            """,motivo,actor,id);
        return n==1?ResponseEntity.ok(Map.of("mensaje","Solicitud rechazada; no se alteraron existencias"))
            :error(409,"Solicitud ya atendida");
    }
}
