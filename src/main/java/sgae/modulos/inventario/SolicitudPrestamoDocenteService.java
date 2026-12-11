// [BÁSICO] Código de Java / inventario que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/inventario/SolicitudPrestamoDocenteService.java.md
package sgae.modulos.inventario;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.ZoneId;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.format.DateTimeParseException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase SolicitudPrestamoDocenteService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class SolicitudPrestamoDocenteService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final EsquemaInventario esquema;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public SolicitudPrestamoDocenteService(SqlRepository sql,EsquemaInventario esquema){this.sql=sql;this.esquema=esquema;}
    // [BÁSICO] Función/método sinActualizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> sinActualizar(){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return esquema.actualizado()?null:error(503,"Las solicitudes de préstamo aún no están disponibles: Administración debe actualizar la base de datos (Estado del sistema).");
    }

    // [BÁSICO] Función/método empleado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado empleado; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private int empleado(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!"maestro".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new SecurityException("Se requiere sesión de docente");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        Integer id=sql.query("""
            SELECT e.id_empleado FROM dbo.empleado e
            JOIN dbo.usuario u ON u.id_usuario=e.id_usuario JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.nombre_rol=N'Docente' AND e.EstadoEmpleado=N'Activo'
        """,rs->rs.next()?rs.getInt(1):null,n.intValue());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(id==null)throw new SecurityException("Tu cuenta no está ligada a un registro de personal activo. Avisa a Administración.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return id;
    }
    // [BÁSICO] Función/método error: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado error; se reutiliza en las instrucciones siguientes.
    private static ResponseEntity<?> error(int status,String mensaje){return ResponseEntity.status(status).body(Map.of("mensaje",mensaje));}

    // [BÁSICO] Función/método articulos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> articulos(HttpSession s){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        try{empleado(s);}catch(SecurityException e){return error(403,e.getMessage());}
        // [BÁSICO] Prepara un valor llamado nuevo; se reutiliza en las instrucciones siguientes.
        boolean nuevo = esquema.actualizado();
        // [BÁSICO] Prepara un valor llamado consulta; se reutiliza en las instrucciones siguientes.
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
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(sql.queryForList(consulta));
    }
    // [BÁSICO] Función/método misSolicitudes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> misSolicitudes(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        ResponseEntity<?> pendiente=sinActualizar();if(pendiente!=null)return pendiente;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado emp; se reutiliza en las instrucciones siguientes.
        int emp;try{emp=empleado(s);}catch(SecurityException e){return error(403,e.getMessage());}
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
    // [BÁSICO] Función/método solicitar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> solicitar(Map<String,Object> body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        ResponseEntity<?> pendiente=sinActualizar();if(pendiente!=null)return pendiente;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado emp; se reutiliza en las instrucciones siguientes.
        int emp;try{emp=empleado(s);}catch(SecurityException e){return error(403,e.getMessage());}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(body==null)return error(400,"Faltan datos de la solicitud");
        // [BÁSICO] Prepara un valor llamado articulo; se reutiliza en las instrucciones siguientes.
        int articulo,cantidad;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            articulo=Integer.parseInt(String.valueOf(body.get("id_articulo")).trim());
            // [BÁSICO] Prepara un valor llamado c; se reutiliza en las instrucciones siguientes.
            String c=String.valueOf(body.get("cantidad")).trim();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!c.matches("[0-9]{1,7}"))return error(400,"Cantidad: escribe un número entero, sin decimales");
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            cantidad=Integer.parseInt(c);
        }catch(NumberFormatException e){return error(400,"Selecciona un artículo");}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cantidad<1)return error(400,"Cantidad: al menos 1");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existencia; se r…
        Integer existencia=sql.query("SELECT CAST(existencia AS INT) FROM dbo.inventario_articulo WHERE id_articulo=? AND articulo_activo=1",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs->rs.next()?rs.getInt(1):null,articulo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(existencia==null)return error(400,"El artículo no está disponible");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cantidad>existencia)return error(422,"Solo hay "+existencia+" disponible(s); no puedes pedir "+cantidad);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate prevista=null;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object f=body.get("fecha_prevista");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(f!=null&&!String.valueOf(f).isBlank()){
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            try{prevista=LocalDate.parse(String.valueOf(f).trim());}catch(DateTimeParseException e){return error(400,"Fecha prevista: usa AAAA-MM-DD");}
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(prevista.isBefore(LocalDate.now(ZoneId.of("America/Cancun")))||prevista.isAfter(LocalDate.now(ZoneId.of("America/Cancun")).plusYears(1)))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return error(400,"La fecha prevista debe ser hoy o posterior (máximo un año)");
        }
        // [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes.
        String motivo=body.get("motivo")==null?null:String.valueOf(body.get("motivo")).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(motivo==null||motivo.isEmpty())return error(400,"Escribe para qué necesitas el material");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(motivo.length()>400||motivo.indexOf('<')>=0||motivo.indexOf('>')>=0)return error(400,"Motivo: máximo 400 caracteres, sin < ni >");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado abiertas; se reutiliza en las instrucciones siguientes.
        Integer abiertas=sql.queryForObject("""
          SELECT COUNT(*) FROM dbo.inventario_solicitud_prestamo WITH(UPDLOCK,HOLDLOCK) WHERE id_empleado=? AND id_articulo=? AND estado_solicitud=N'Pendiente'
        """,Integer.class,emp,articulo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(abiertas!=null&&abiertas>0)return error(409,"Ya tienes una solicitud pendiente de este artículo; espera la respuesta o cancélala");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        Number id=sql.queryForObject("""
          SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
          INSERT INTO dbo.inventario_solicitud_prestamo(id_articulo,id_empleado,cantidad,fecha_prevista,motivo)
          OUTPUT INSERTED.id_solicitud INTO @nuevos VALUES(?,?,?,?,?);
          SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """,Number.class,articulo,emp,cantidad,prevista,motivo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,?,?,?,?)",
            ((Number)s.getAttribute("userId")).intValue(),"SOLICITUD_PRESTAMO","inventario_solicitud_prestamo",String.valueOf(id),
            "Artículo "+articulo+"; cantidad "+cantidad);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(201).body(Map.of("mensaje","Solicitud enviada a Jefatura. Te avisaremos aquí cuando la revisen.","id",id));
    }
    // [BÁSICO] Función/método cancelar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> cancelar(int id,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        ResponseEntity<?> pendiente=sinActualizar();if(pendiente!=null)return pendiente;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado emp; se reutiliza en las instrucciones siguientes.
        int emp;try{emp=empleado(s);}catch(SecurityException e){return error(403,e.getMessage());}
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
          UPDATE dbo.inventario_solicitud_prestamo SET estado_solicitud=N'Cancelada',fecha_resolucion=SYSDATETIME()
          WHERE id_solicitud=? AND id_empleado=? AND estado_solicitud=N'Pendiente'
        """,id,emp);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(n!=1)return error(409,"Solo puedes cancelar tus solicitudes pendientes");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Solicitud cancelada"));
    }
}
