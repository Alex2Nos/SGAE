/*
 * GUÍA SGCC UI13.39 | Servicio de Inventario y préstamos: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: SolicitudPrestamoDocenteService, sinActualizar, empleado, error, articulos, misSolicitudes, solicitar, cancelar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: SolicitudPrestamoDocenteService, sinActualizar, empleado, error, articulos, misSolicitudes, solicitar, cancelar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: G06 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
/**
 * SGCC - SolicitudPrestamoDocenteService | Service (reglas, casos de uso).
 * Módulo: inventario. Base predeterminada SGCC_BD; las tablas se incluyen en el instalador completo. El SQL V20.5 es histórico.
 * Depende de: SqlRepository; tablas: empleado, usuario, rol, inventario_articulo, inventario_detalle,
 *             inventario_prestamo, inventario_solicitud_prestamo, auditoria.
 * El docente solicita; Jefatura autoriza o rechaza (InventarioPrestamosService). El docente nunca mueve existencias.
 */
package sgcc.modulos.inventario;

import jakarta.servlet.http.HttpSession;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeParseException;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;

@Service
public class SolicitudPrestamoDocenteService {
    private final SqlRepository sql;
    private final EsquemaInventario esquema;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository sql, EsquemaInventario esquema.
    public SolicitudPrestamoDocenteService(SqlRepository sql,EsquemaInventario esquema){this.sql=sql;this.esquema=esquema;}
    // GUÍA: Auxiliar de sin actualizar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> sinActualizar(){
        return esquema.actualizado()?null:error(503,"Las solicitudes de préstamo aún no están disponibles: Administración debe actualizar la base de datos (Estado del sistema).");
    }

    /** id_empleado del docente con sesión, cuenta activa y registro de personal activo. */
    // GUÍA: Auxiliar de empleado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: empleado, usuario, rol. Llama a: query.
    // Entradas: HttpSession s.
    private int empleado(HttpSession s){
        if(!"maestro".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n))
            throw new SecurityException("Se requiere sesión de docente");
        Integer id=sql.query("""
            SELECT e.id_empleado FROM dbo.empleado e
            JOIN dbo.usuario u ON u.id_usuario=e.id_usuario JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.nombre_rol=N'Docente' AND e.EstadoEmpleado=N'Activo'
        """,rs->rs.next()?rs.getInt(1):null,n.intValue());
        if(id==null)throw new SecurityException("Tu cuenta no está ligada a un registro de personal activo. Avisa a Administración.");
        return id;
    }
    // GUÍA: Auxiliar de error: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int status, String mensaje.
    private static ResponseEntity<?> error(int status,String mensaje){return ResponseEntity.status(status).body(Map.of("mensaje",mensaje));}

    /** Artículos activos con existencias, con lo que hay disponible ahora. */
    // GUÍA: Auxiliar de articulos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_articulo, inventario_detalle. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> articulos(HttpSession s){
        try{empleado(s);}catch(SecurityException e){return error(403,e.getMessage());}
        boolean nuevo = esquema.actualizado();
        String consulta = nuevo ? """
          SELECT a.id_articulo AS id, a.nombre_articulo, a.unidad, CAST(a.existencia AS INT) AS existencia,
                 COALESCE(d.tipo_otro, d.tipo_articulo, N'Otro') AS tipo,
                 d.tipo_baile, d.tipo_conjunto, d.tipo_tablero
          FROM dbo.inventario_articulo a LEFT JOIN dbo.inventario_detalle d ON d.id_articulo=a.id_articulo
          WHERE a.articulo_activo=1 AND a.existencia>=1
          ORDER BY COALESCE(d.tipo_otro, d.tipo_articulo, N'Otro'), a.nombre_articulo
        """ : """
          SELECT a.id_articulo AS id, a.nombre_articulo, a.unidad, CAST(a.existencia AS INT) AS existencia,
                 COALESCE(d.tipo_articulo, N'Otro') AS tipo,
                 d.tipo_baile, d.tipo_conjunto, d.tipo_tablero
          FROM dbo.inventario_articulo a LEFT JOIN dbo.inventario_detalle d ON d.id_articulo=a.id_articulo
          WHERE a.articulo_activo=1 AND a.existencia>=1
          ORDER BY COALESCE(d.tipo_articulo, N'Otro'), a.nombre_articulo
        """;
        return ResponseEntity.ok(sql.queryForList(consulta));
    }
    /** Mis solicitudes y, si se autorizaron, cuánto queda por devolver. */
    // GUÍA: Auxiliar de mis solicitudes: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_solicitud_prestamo, inventario_articulo, inventario_prestamo. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> misSolicitudes(HttpSession s){
        ResponseEntity<?> pendiente=sinActualizar();if(pendiente!=null)return pendiente;
        int emp;try{emp=empleado(s);}catch(SecurityException e){return error(403,e.getMessage());}
        return ResponseEntity.ok(sql.queryForList("""
          SELECT so.id_solicitud AS id, a.nombre_articulo, a.unidad, so.cantidad,
                 CONVERT(char(10),so.fecha_prevista,23) AS fecha_prevista, so.motivo, so.estado_solicitud, so.respuesta,
                 CONVERT(char(16),so.fecha_solicitud,120) AS fecha_solicitud,
                 p.id_prestamo AS id_prestamo,
                 p.cantidad AS cantidad_prestada,
                 CASE WHEN p.id_prestamo IS NULL THEN NULL ELSE p.cantidad-p.cantidad_devuelta-p.cantidad_faltante END AS pendiente,
                 CASE WHEN p.id_prestamo IS NULL THEN NULL WHEN p.fecha_devolucion IS NULL THEN N'Por devolver'
                      WHEN p.cantidad_faltante>0 THEN N'Cerrado con faltante' ELSE N'Devuelto' END AS estado_prestamo
          FROM dbo.inventario_solicitud_prestamo so
          JOIN dbo.inventario_articulo a ON a.id_articulo=so.id_articulo
          LEFT JOIN dbo.inventario_prestamo p ON p.id_prestamo=so.id_prestamo
          WHERE so.id_empleado=? ORDER BY so.id_solicitud DESC
        """,emp));
    }
    // GUÍA: Auxiliar de solicitar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: inventario_articulo, inventario_solicitud_prestamo, auditoria.
    // Entradas: Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> solicitar(Map<String,Object> body,HttpSession s){
        ResponseEntity<?> pendiente=sinActualizar();if(pendiente!=null)return pendiente;
        int emp;try{emp=empleado(s);}catch(SecurityException e){return error(403,e.getMessage());}
        if(body==null)return error(400,"Faltan datos de la solicitud");
        int articulo,cantidad;
        try{
            articulo=Integer.parseInt(String.valueOf(body.get("id_articulo")).trim());
            String c=String.valueOf(body.get("cantidad")).trim();
            if(!c.matches("[0-9]{1,7}"))return error(400,"Cantidad: escribe un número entero, sin decimales");
            cantidad=Integer.parseInt(c);
        }catch(NumberFormatException e){return error(400,"Selecciona un artículo");}
        if(cantidad<1)return error(400,"Cantidad: al menos 1");
        Integer existencia=sql.query("SELECT CAST(existencia AS INT) FROM dbo.inventario_articulo WHERE id_articulo=? AND articulo_activo=1",
            rs->rs.next()?rs.getInt(1):null,articulo);
        if(existencia==null)return error(400,"El artículo no está disponible");
        if(cantidad>existencia)return error(422,"Solo hay "+existencia+" disponible(s); no puedes pedir "+cantidad);
        LocalDate prevista=null;
        Object f=body.get("fecha_prevista");
        if(f!=null&&!String.valueOf(f).isBlank()){
            try{prevista=LocalDate.parse(String.valueOf(f).trim());}catch(DateTimeParseException e){return error(400,"Fecha prevista: usa AAAA-MM-DD");}
            if(prevista.isBefore(LocalDate.now(ZoneId.of("America/Cancun")))||prevista.isAfter(LocalDate.now(ZoneId.of("America/Cancun")).plusYears(1)))
                return error(400,"La fecha prevista debe ser hoy o posterior (máximo un año)");
        }
        String motivo=body.get("motivo")==null?null:String.valueOf(body.get("motivo")).trim();
        if(motivo==null||motivo.isEmpty())return error(400,"Escribe para qué necesitas el material");
        if(motivo.length()>400||motivo.indexOf('<')>=0||motivo.indexOf('>')>=0)return error(400,"Motivo: máximo 400 caracteres, sin < ni >");
        Integer abiertas=sql.queryForObject("""
          SELECT COUNT(*) FROM dbo.inventario_solicitud_prestamo WITH(UPDLOCK,HOLDLOCK) WHERE id_empleado=? AND id_articulo=? AND estado_solicitud=N'Pendiente'
        """,Integer.class,emp,articulo);
        if(abiertas!=null&&abiertas>0)return error(409,"Ya tienes una solicitud pendiente de este artículo; espera la respuesta o cancélala");
        Number id=sql.queryForObject("""
          SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
          INSERT INTO dbo.inventario_solicitud_prestamo(id_articulo,id_empleado,cantidad,fecha_prevista,motivo)
          OUTPUT INSERTED.id_solicitud INTO @nuevos VALUES(?,?,?,?,?);
          SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """,Number.class,articulo,emp,cantidad,prevista,motivo);
        sql.update("INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,?,?,?,?)",
            ((Number)s.getAttribute("userId")).intValue(),"SOLICITUD_PRESTAMO","inventario_solicitud_prestamo",String.valueOf(id),
            "Artículo "+articulo+"; cantidad "+cantidad);
        return ResponseEntity.status(201).body(Map.of("mensaje","Solicitud enviada a Jefatura. Te avisaremos aquí cuando la revisen.","id",id));
    }
    // GUÍA: Comprobación de cancelar. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: inventario_solicitud_prestamo.
    // Entradas: int id, HttpSession s.
    @Transactional
    public ResponseEntity<?> cancelar(int id,HttpSession s){
        ResponseEntity<?> pendiente=sinActualizar();if(pendiente!=null)return pendiente;
        int emp;try{emp=empleado(s);}catch(SecurityException e){return error(403,e.getMessage());}
        int n=sql.update("""
          UPDATE dbo.inventario_solicitud_prestamo SET estado_solicitud=N'Cancelada',fecha_resolucion=SYSDATETIME()
          WHERE id_solicitud=? AND id_empleado=? AND estado_solicitud=N'Pendiente'
        """,id,emp);
        if(n!=1)return error(409,"Solo puedes cancelar tus solicitudes pendientes");
        return ResponseEntity.ok(Map.of("mensaje","Solicitud cancelada"));
    }
}
