// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/JefeDepartamentoService.java.md
package sgae.modulos.jefatura;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.errores.ApiErrorHandler;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.inventario.InventarioPrestamosService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.notificaciones.NotificacionService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.eventos.EventoProgramacionService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.recuperacion.RecuperacionService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.InvitacionExcepcionalService;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.jefatura.JefeDepartamentoRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.ValidacionesEntrada;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.math.BigDecimal;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.sql.Timestamp;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDateTime;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.ZoneId;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.ArrayList;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashSet;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Objects;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.stream.Collectors;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.dao.DataAccessException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase JefeDepartamentoService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class JefeDepartamentoService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    @org.springframework.beans.factory.annotation.Value("${sgae.modulos.inventario.habilitado:false}")
    private boolean inventarioHabilitado;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JefeDepartamentoRepository repo;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final InventarioPrestamosService inventarioAmpliado;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final NotificacionService avisos;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final EventoProgramacionService eventosProgramados;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final RecuperacionService recuperacion;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final InvitacionExcepcionalService invitaciones;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.autenticacion.CredencialesInscripcionService credenciales;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.autenticacion.NuevoIngresoLocalService nuevoIngreso;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.creditos.CreditoService creditos;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public JefeDepartamentoService(SqlRepository jdbc, JefeDepartamentoRepository repo,
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            InventarioPrestamosService inventarioAmpliado,NotificacionService avisos,
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            RecuperacionService recuperacion,EventoProgramacionService eventosProgramados,
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            InvitacionExcepcionalService invitaciones, sgae.modulos.creditos.CreditoService creditos, sgae.modulos.autenticacion.CredencialesInscripcionService credenciales, sgae.modulos.autenticacion.NuevoIngresoLocalService nuevoIngreso) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.jdbc=jdbc;this.repo=repo;this.inventarioAmpliado=inventarioAmpliado;this.avisos=avisos;this.recuperacion=recuperacion;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.eventosProgramados=eventosProgramados;this.invitaciones=invitaciones;this.creditos=creditos;this.credenciales=credenciales;this.nuevoIngreso=nuevoIngreso;
    }

    // [BÁSICO] Prepara un valor llamado RECURSOS; se reutiliza en las instrucciones siguientes.
    private static final Map<String,Recurso> RECURSOS = JefeDepartamentoCatalogo.recursos();
    // [BÁSICO] Función/método jefe: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado jefe; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean jefe(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!"departamento".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number))return false;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado active; se reutiliza en las instrucciones siguientes.
        Integer active=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
                AND r.nombre_rol=N'Jefe de Departamento'
        """,Integer.class,((Number)s.getAttribute("userId")).intValue());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return active!=null&&active>0;
    }
    // [BÁSICO] Función/método uid: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o segur…
    private int uid(HttpSession s){return ((Number)s.getAttribute("userId")).intValue();}
    // [BÁSICO] Función/método forbidden: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> forbidden(){return ResponseEntity.status(403).body(Map.of("mensaje","Se requiere sesión de Jefe de Departamento"));}
    // [BÁSICO] Función/método invalido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado invalido; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> invalido(String m){return ResponseEntity.badRequest().body(Map.of("mensaje",m));}
    // [BÁSICO] Función/método invalidoConRollback: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado invalidoConRollback; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> invalidoConRollback(String mensaje) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        org.springframework.transaction.interceptor.TransactionAspectSupport
            .currentTransactionStatus().setRollbackOnly();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return invalido(mensaje);
    }
    // [BÁSICO] Función/método recurso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado recurso; se reutiliza en las instrucciones siguientes.
    private Recurso recurso(String nombre){return "usuarios".equals(nombre)?null:RECURSOS.get(nombre);}
    // [BÁSICO] Función/método editable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado editable; se reutiliza en las instrucciones siguientes.
    private boolean editable(Recurso r){return !Set.of("roles","bitacora","rubricas","evaluables","evaluaciones").contains(r.key());}
    // [BÁSICO] Prepara un valor llamado BAJA_MANUAL_PERMITIDA; se reutiliza en las instrucciones siguientes.
    private static final Set<String> BAJA_MANUAL_PERMITIDA = Set.of(
        "alumnos", "actividades", "grupos", "inscripciones");
    // [BÁSICO] Prepara un valor llamado BORRADO_FISICO_PERMITIDO; se reutiliza en las instrucciones siguientes.
    private static final Set<String> BORRADO_FISICO_PERMITIDO = Set.of(
        "generos", "categorias", "disciplinas", "lugares", "turnos", "actividades", "periodos", "grupos");
    // [BÁSICO] Función/método eliminable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado eliminable; se reutiliza en las instrucciones siguientes.
    private boolean eliminable(Recurso r){return editable(r)&&BORRADO_FISICO_PERMITIDO.contains(r.key());}
    // [BÁSICO] Función/método tabla: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado tabla; se reutiliza en las instrucciones siguientes.
    private String tabla(Recurso r){return "dbo."+r.table();}
    // [BÁSICO] Función/método esAdmin: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado esAdmin; se reutiliza en las instrucciones siguientes.
    private boolean esAdmin(int id){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        Integer n=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND r.nombre_rol=N'Administrador'
        """,Integer.class,id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n!=null&&n>0;
    }
    // [BÁSICO] Función/método rolAdmin: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado rolAdmin; se reutiliza en las instrucciones siguientes.
    private boolean rolAdmin(Object id){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(id==null)return false;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado n; se reutiliza …
        Integer n=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.rol WHERE id_rol=? AND nombre_rol=N'Administrador'",Integer.class,id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n!=null&&n>0;
    }
    // [BÁSICO] Función/método grabables: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado grabables; se reutil…
    private List<Campo> grabables(Recurso r){return r.fields().stream().filter(f->!f.readonly()&&!f.name().equals("contrasenaNueva")).toList();}
    // [BÁSICO] Función/método audit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado audit; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private void audit(HttpSession s,String accion,Recurso r,Object id,String detalle){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,?,?,?,?)",
            uid(s),accion,r.table(),String.valueOf(id),detalle);
    }
    // [BÁSICO] Función/método convertir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private Object convertir(Campo c,Object v){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        if(v==null||v instanceof String st && st.isBlank())return null;
        // [BÁSICO] Prepara un valor llamado s; se reutiliza en las instrucciones siguientes.
        String s=String.valueOf(v).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return switch(c.type()){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            case "int","ref" -> {
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (!s.matches("-?[0-9]+"))
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException(c.label() + ": introduce un número entero, sin decimales.");
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                try { yield Integer.parseInt(s); }
                catch (NumberFormatException ex) { throw new IllegalArgumentException(c.label() + ": número entero fuera de rango."); }
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "decimal" -> new BigDecimal(s);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "bool" -> {
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (v instanceof Boolean b) yield b;
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if ("true".equalsIgnoreCase(s) || "1".equals(s)) yield true;
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if ("false".equalsIgnoreCase(s) || "0".equals(s)) yield false;
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException(c.label() + ": selecciona Sí o No.");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "date" -> {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                try { yield java.sql.Date.valueOf(LocalDate.parse(s)); }
                catch (java.time.DateTimeException ex) {
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException(c.label() + ": fecha inválida. Usa AAAA-MM-DD.", ex);
                }
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "datetime" -> {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                try { yield Timestamp.valueOf(LocalDateTime.parse(s.replace(" ","T"))); }
                catch (java.time.DateTimeException | IllegalArgumentException ex) {
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException(c.label() + ": fecha y hora inválidas.", ex);
                }
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "time" -> {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                try { yield java.sql.Time.valueOf(java.time.LocalTime.parse(s)); }
                catch (java.time.DateTimeException | IllegalArgumentException ex) {
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException(c.label() + ": hora inválida.", ex);
                }
            }
            // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
            default -> s;
        };
    }
    // [BÁSICO] Función/método datos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado datos; se reutiliza en las instrucciones siguientes.
    private Map<String,Object> datos(Recurso r,Map<String,Object> body,boolean creating){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(body==null)throw new IllegalArgumentException("No se recibieron campos");
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado allowed; se reutiliza en las instrucciones siguientes.
        Set<String> allowed=new LinkedHashSet<>();for(Campo f:r.fields())allowed.add(f.name());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(String key:body.keySet())if(!allowed.contains(key))throw new IllegalArgumentException("Campo desconocido: "+key);
        // [BÁSICO] Prepara un valor llamado vals; se reutiliza en las instrucciones siguientes.
        Map<String,Object> vals=new LinkedHashMap<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Campo c:grabables(r)){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!body.containsKey(c.name())){
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                if(creating&&c.required())throw new IllegalArgumentException("Falta "+c.label());
                // [BÁSICO] Instrucción continue: realiza el paso que aparece en esta línea dentro del bloque.
                continue;
            }
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object value=convertir(c,body.get(c.name()));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if("sesion_conjunta".equals(c.name())&&value==null)throw new IllegalArgumentException("Indica si autorizas la sesión conjunta.");
            // [BÁSICO] Prepara un valor llamado detalleInventario; se reutiliza en las instrucciones siguientes.
            boolean detalleInventario="inventario".equals(r.key())&&InventarioPrestamosService.CAMPOS_DETALLE.contains(c.name());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("enum".equals(c.type())&&value!=null&&!detalleInventario&&!List.of(c.ref().split("\\|",-1)).contains(value))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Opción inválida para "+c.label());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(c.required()&&value==null)throw new IllegalArgumentException("Obligatorio: "+c.label());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (!"inventario".equals(r.key()) || !InventarioPrestamosService.CAMPOS_DETALLE.contains(c.name()))
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.put(c.name(),value);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if ("alumnos".equals(r.key()) && vals.get("telefono_internacional") instanceof String tel) {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            vals.put("telefono_internacional", sgae.comun.validacion.IdentidadInclusiva.normalizarTelefono(tel));
        }
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (Map.Entry<String,Object> entry : vals.entrySet())
            // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            ValidacionesEntrada.validar(r.table(), entry.getKey(), entry.getValue());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(creating&&"usuarios".equals(r.key())){
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object pwd=body.get("contrasenaNueva");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!(pwd instanceof String p) || p.length()<10 || !sgae.comun.validacion.ClaveBcrypt.longitudAdmitida(p)
                    || !p.matches("(?s).*[A-Za-z].*") || !p.matches("(?s).*\\d.*"))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("La contraseña inicial requiere 10 caracteres como mínimo y máximo 72 bytes UTF-8, letras y números");
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            vals.put("contrasena_hash",encoder.encode((String)pwd));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if("alumnos".equals(r.key())&&vals.containsKey("numero_control")&& !String.valueOf(vals.get("numero_control")).matches("\\d{8}"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La matrícula debe tener exactamente 8 dígitos");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("generos".equals(r.key())&&vals.containsKey("codigo")){
            // [BÁSICO] Prepara un valor llamado codigo; se reutiliza en las instrucciones siguientes.
            String codigo=String.valueOf(vals.get("codigo"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(codigo.length()>30||codigo.isBlank())throw new IllegalArgumentException("El código del género debe tener entre 1 y 30 caracteres");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if("alumnos".equals(r.key()) && vals.get("pais_nacionalidad") instanceof String pais)
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            vals.put("pais_nacionalidad", pais.toUpperCase(java.util.Locale.ROOT));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("alumnos".equals(r.key()) && vals.containsKey("pais_nacionalidad") &&
                !sgae.comun.validacion.IdentidadInclusiva.paisValido(
                    (String)vals.get("pais_nacionalidad")))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Código de país no reconocido.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("alumnos".equals(r.key()) && vals.containsKey("idioma_comunicacion") &&
                !sgae.comun.validacion.IdentidadInclusiva.idiomaValido(
                    (String)vals.get("idioma_comunicacion")))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Idioma preferido inválido.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("alumnos".equals(r.key()) && vals.containsKey("telefono_internacional") &&
                !sgae.comun.validacion.IdentidadInclusiva.telefonoValido(
                    (String)vals.get("telefono_internacional")))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Teléfono internacional inválido (E.164).");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("alumnos".equals(r.key())&&vals.containsKey("id_carrera")&&vals.get("id_carrera")!=null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
            Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.carrera WHERE clave_carrera=? AND carrera_activa=1",Integer.class,vals.get("id_carrera"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(existe==null||existe==0)throw new IllegalArgumentException("La carrera seleccionada no está activa en el catálogo ITCH");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("alumnos".equals(r.key())&&vals.containsKey("id_genero")&&vals.get("id_genero")!=null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
            Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.genero_catalogo WHERE codigo=? AND activo=1",Integer.class,vals.get("id_genero"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(existe==null||existe==0)throw new IllegalArgumentException("El género seleccionado no existe en el catálogo de SQL Server");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("movimientos".equals(r.key())&&creating){
            // [BÁSICO] Prepara un valor llamado tipo; se reutiliza en las instrucciones siguientes.
            String tipo=String.valueOf(vals.get("tipo_movimiento"));
            // [BÁSICO] Prepara un valor llamado cantidad; se reutiliza en las instrucciones siguientes.
            Integer cantidad=(Integer)vals.get("cantidad");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!Set.of("Entrada","Salida").contains(tipo)||cantidad==null||cantidad<=0)
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Movimiento inválido: tipo Entrada/Salida y cantidad positiva");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("validaciones".equals(r.key())&&creating){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!Set.of("Validada","Rechazada").contains(String.valueOf(vals.get("resultado"))))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("El dictamen debe ser Validada o Rechazada");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            vals.put("id_usuario",0);  
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return vals;
    }
    // [BÁSICO] Función/método motivoNoAcreditable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado motivoNoAcreditable; se reutiliza en las instrucciones siguientes.
    private String motivoNoAcreditable(Integer idInscripcion){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(idInscripcion==null)return "Una inscripción nueva no puede registrarse como Acreditada; primero debe tener calificación y asistencias.";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado identidad; se reutiliza en las instrucciones siguientes.
        Map<String,Object> identidad=jdbc.queryForList("""
            SELECT i.estado_inscripcion, e.situacion_registro
            FROM dbo.inscripcion i JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
            WHERE i.id_inscripcion=?
            """,idInscripcion).stream().findFirst().orElse(Map.of());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(identidad.isEmpty())return "La inscripción no existe.";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!"Activo".equals(identidad.get("situacion_registro")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return "La identidad del estudiante requiere revisión antes de acreditar su actividad.";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!Set.of("Inscrito","Activo","Acreditado").contains(String.valueOf(identidad.get("estado_inscripcion"))))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return "No se acredita una inscripción pendiente, cancelada o rechazada.";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado cal; se reutiliz…
        List<BigDecimal> cal=jdbc.queryForList("SELECT calificacion FROM dbo.calificacion WHERE id_inscripcion=?",BigDecimal.class,idInscripcion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cal.size()>1)return "Existen varias calificaciones finales; revisa el expediente antes de acreditar.";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cal.isEmpty()||cal.get(0)==null)return "No se puede acreditar: el docente aún no registra la calificación final.";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cal.get(0).compareTo(BigDecimal.valueOf(100))>0)return "La calificación final excede 100; requiere revisión.";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(cal.get(0).compareTo(BigDecimal.valueOf(70))<0)return "No se puede acreditar: la calificación es menor a 70 ("+cal.get(0).toPlainString()+").";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (sgae.modulos.maestros.AsistenciaAcademica.tieneConflicto(jdbc,idInscripcion))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return "Asistencias contradictorias; requiere conciliación antes de acreditar.";
        // [BÁSICO] Prepara un valor llamado a; se reutiliza en las instrucciones siguientes.
        Map<String,Object> a=jdbc.queryForMap("""
            SELECT COUNT(DISTINCT CAST(a.fecha_clase AS date)) AS total,
                   (SELECT COUNT(DISTINCT CAST(p.fecha_clase AS date)) FROM dbo.asistencia p WHERE p.id_inscripcion=? AND p.estado_asistencia=N'Presente') AS presentes
            FROM dbo.asistencia a JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion
            WHERE i.id_grupo=(SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?)
            """,idInscripcion,idInscripcion);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long total=((Number)a.get("total")).longValue(),presentes=((Number)a.get("presentes")).longValue();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(total==0)return "No se puede acreditar: el grupo no tiene asistencias registradas.";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(presentes*100L<80L*total)return "No se puede acreditar: la asistencia no alcanza 80 % ("+presentes+"/"+total+" clases).";
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return null;
    }
    // [BÁSICO] Función/método bloquearExpedienteAcademico: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private void bloquearExpedienteAcademico(Object inscripcion){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante WHERE i.id_inscripcion=?",inscripcion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.queryForList("SELECT g.id_grupo FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_grupo=g.id_grupo WHERE i.id_inscripcion=?",inscripcion);
    }
    // [BÁSICO] Función/método fechaDia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private java.time.LocalDate fechaDia(Object fecha) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (fecha==null)return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (fecha instanceof java.sql.Date d) return d.toLocalDate();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (fecha instanceof java.sql.Timestamp t) return t.toLocalDateTime().toLocalDate();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (fecha instanceof LocalDate d) return d;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return LocalDate.parse(String.valueOf(fecha).substring(0, 10));
    }

    // [BÁSICO] Función/método instanteEvento: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private java.time.LocalDateTime instanteEvento(Object valor) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(valor instanceof java.sql.Timestamp t)return t.toLocalDateTime();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(valor instanceof java.time.LocalDateTime t)return t;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(valor instanceof java.util.Date d)return new java.sql.Timestamp(d.getTime()).toLocalDateTime();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return java.time.LocalDateTime.parse(String.valueOf(valor).replace(' ','T'));
    }
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final ZoneId ZONA_CAMPUS = ZoneId.of("America/Cancun");
    // [BÁSICO] Función/método diaCampus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private static LocalDate diaCampus() { return LocalDate.now(ZONA_CAMPUS); }
    // [BÁSICO] Función/método instanteCampus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private static LocalDateTime instanteCampus() { return LocalDateTime.now(ZONA_CAMPUS); }
    // [BÁSICO] Función/método reglas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado reglas; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> reglas(Recurso r,Map<String,Object> vals,boolean creating,Integer id){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("alumnos".equals(r.key()) && vals.get("numero_control")!=null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado personal; se reu…
            Integer personal=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario u WITH(HOLDLOCK) LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=? AND (r.nombre_rol IS NULL OR r.nombre_rol<>N'Estudiante' OR EXISTS(SELECT 1 FROM dbo.empleado em WHERE em.id_usuario=u.id_usuario))",Integer.class,vals.get("numero_control"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(personal!=null&&personal>0)return invalido("La matrícula coincide con una cuenta de personal. Solicita revisión institucional.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado repetidos; se reutiliza en las instrucciones siguientes.
            Integer repetidos=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.estudiante
                WHERE numero_control=? AND id_estudiante<>?
            """,Integer.class,vals.get("numero_control"),id==null?0:id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(repetidos!=null && repetidos>0)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(409).body(Map.of("mensaje","La matrícula ya está registrada. Consulta el padrón de estudiantes antes de continuar."));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (creating && Set.of("grupos", "evaluables").contains(r.key())) {
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            for (String campo : List.of("fecha_inicio", "fecha_fin", "fecha_cierre_inscripcion",
                    "fecha_limite_calificaciones", "fecha_limite_cambios", "fecha_entrega")) {
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                Object fecha = vals.get(campo);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (fecha != null && fechaDia(fecha).isBefore(diaCampus()))
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return invalido(campo + ": no puede ser anterior a hoy en Campus Chetumal.");
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("planteles".equals(r.key())) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object nombre = vals.get("nombre_plantel"), entidad=vals.get("entidad_federativa"), municipio=vals.get("municipio");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(id!=null && (nombre==null||entidad==null||municipio==null)){
                // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado prev; se reutiliza en las instrucciones siguientes.
                Map<String,Object> prev=jdbc.queryForMap("SELECT nombre_plantel,entidad_federativa,municipio FROM dbo.sgcc_plantel_destino WHERE id_plantel=?",id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(nombre==null)nombre=prev.get("nombre_plantel");if(entidad==null)entidad=prev.get("entidad_federativa");if(municipio==null)municipio=prev.get("municipio");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!SedeGeografica.nombreValido(nombre,160)||!SedeGeografica.estadoValido(entidad)||!SedeGeografica.nombreValido(municipio,100))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("Plantel: indica nombre, estado y municipio válidos.");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("lugares".equals(r.key())) {
            // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado anterior; se reutiliza en las instrucciones siguientes.
            Map<String,Object> anterior=id==null?Map.of():jdbc.queryForMap("SELECT ambito_espacio,entidad_federativa,municipio,localidad,institucion,id_plantel_destino,enlace_mapa FROM dbo.lugar WHERE id_lugar=?",id);
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object ambito=vals.containsKey("ambito_espacio")?vals.get("ambito_espacio"):anterior.get("ambito_espacio");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(ambito==null || String.valueOf(ambito).isBlank())ambito="Interno";
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object entidad=vals.containsKey("entidad_federativa")?vals.get("entidad_federativa"):anterior.get("entidad_federativa");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object municipio=vals.containsKey("municipio")?vals.get("municipio"):anterior.get("municipio");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object institucion=vals.containsKey("institucion")?vals.get("institucion"):anterior.get("institucion");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object plantel=vals.containsKey("id_plantel_destino")?vals.get("id_plantel_destino"):anterior.get("id_plantel_destino");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object enlace=vals.containsKey("enlace_mapa")?vals.get("enlace_mapa"):anterior.get("enlace_mapa");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!SedeGeografica.enlaceMapaValido(enlace))return invalido("El enlace del mapa debe ser HTTPS de Google Maps u OpenStreetMap.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("Externo".equals(ambito)) {
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(plantel!=null){
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado destino; se reut…
                    List<Map<String,Object>> destino=jdbc.queryForList("SELECT nombre_plantel,entidad_federativa,municipio,localidad FROM dbo.sgcc_plantel_destino WHERE id_plantel=? AND activo=1",plantel);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    if(destino.isEmpty())return invalido("El plantel seleccionado no está activo.");
                    // [BÁSICO] Prepara un valor llamado d; se reutiliza en las instrucciones siguientes.
                    Map<String,Object> d=destino.get(0);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                    if(entidad!=null&&!String.valueOf(entidad).equals(String.valueOf(d.get("entidad_federativa"))))return invalido("El estado de la sede no coincide con el plantel elegido.");
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                    if(municipio!=null&&!String.valueOf(municipio).equalsIgnoreCase(String.valueOf(d.get("municipio"))))return invalido("El municipio no coincide con el plantel elegido.");
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    entidad=d.get("entidad_federativa"); municipio=d.get("municipio"); institucion=d.get("nombre_plantel");
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    vals.put("entidad_federativa",entidad);vals.put("municipio",municipio);vals.put("institucion",institucion);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                    if(d.get("localidad")!=null && (vals.get("localidad")==null || String.valueOf(vals.get("localidad")).isBlank())) vals.put("localidad",d.get("localidad"));
                }
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(!SedeGeografica.estadoValido(entidad)||!SedeGeografica.nombreValido(municipio,100)
                        || !SedeGeografica.nombreValido(institucion,160))
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return invalido("Sede externa: indica estado, municipio e institución, o selecciona un plantel completo.");
            } else if("Interno".equals(ambito)) {
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.put("id_plantel_destino",null);vals.put("entidad_federativa",null);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.put("municipio",null);vals.put("localidad",null);vals.put("institucion",null);vals.put("direccion_externa",null);vals.put("enlace_mapa",null);
            } else return invalido("Ubicación: solo se permite Interno o Externo.");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (Set.of("periodos", "grupos").contains(r.key())) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object inicio = vals.get("fecha_inicio"), fin = vals.get("fecha_fin");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (id != null && (inicio == null || fin == null)) {
                // [BÁSICO] Prepara un valor llamado anterior; se reutiliza en las instrucciones siguientes.
                Map<String,Object> anterior = jdbc.queryForMap(
                    "SELECT fecha_inicio, fecha_fin FROM " + tabla(r) + " WHERE " + r.pk() + "=?",id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (inicio == null) inicio = anterior.get("fecha_inicio");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (fin == null) fin = anterior.get("fecha_fin");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (inicio != null && fin != null && fechaDia(fin).isBefore(fechaDia(inicio)))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("La fecha de fin no puede ser anterior al inicio.");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("turnos".equals(r.key())) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object inicio=vals.get("hora_inicio"), fin=vals.get("hora_fin");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (id != null && (inicio == null || fin == null)) {
                // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado anterior; se reutiliza en las instrucciones siguientes.
                Map<String,Object> anterior=jdbc.queryForMap("SELECT hora_inicio,hora_fin FROM dbo.turno WHERE id_turno=?",id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (inicio == null) inicio=anterior.get("hora_inicio");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (fin == null) fin=anterior.get("hora_fin");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (inicio != null && fin != null) {
                // [BÁSICO] Prepara un valor llamado a; se reutiliza en las instrucciones siguientes.
                java.time.LocalTime a=inicio instanceof java.sql.Time t?t.toLocalTime():java.time.LocalTime.parse(String.valueOf(inicio));
                // [BÁSICO] Prepara un valor llamado b; se reutiliza en las instrucciones siguientes.
                java.time.LocalTime b=fin instanceof java.sql.Time t?t.toLocalTime():java.time.LocalTime.parse(String.valueOf(fin));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if (!b.isAfter(a))return invalido("La hora final del turno debe ser posterior al inicio.");
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("eventos".equals(r.key()) && (creating || vals.containsKey("id_lugar"))) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object destino=vals.get("id_lugar");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(destino==null && creating)return invalido("El evento debe indicar el lugar o sede de destino.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(destino!=null){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado lugar; se reutil…
                List<Map<String,Object>> lugar=jdbc.queryForList("SELECT lugar_activo,ambito_espacio,entidad_federativa,municipio,institucion FROM dbo.lugar WHERE id_lugar=?",destino);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                if(lugar.isEmpty()||!Boolean.TRUE.equals(lugar.get(0).get("lugar_activo")) && !"1".equals(String.valueOf(lugar.get(0).get("lugar_activo"))))
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return invalido("El lugar seleccionado no está activo.");
                // [BÁSICO] Prepara un valor llamado d; se reutiliza en las instrucciones siguientes.
                Map<String,Object> d=lugar.get(0);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if("Externo".equals(d.get("ambito_espacio")) && (!SedeGeografica.estadoValido(d.get("entidad_federativa"))
                   || !SedeGeografica.nombreValido(d.get("municipio"),100) || !SedeGeografica.nombreValido(d.get("institucion"),160)))
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return invalido("La sede externa está incompleta: revisa estado, municipio e institución en Lugares.");
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("eventos".equals(r.key())) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object inicio=vals.get("fecha_inicio");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object fin=vals.get("fecha_fin");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(id!=null && (inicio==null || fin==null)) {
                // [BÁSICO] Prepara un valor llamado prev; se reutiliza en las instrucciones siguientes.
                Map<String,Object> prev=jdbc.queryForMap(
                    "SELECT fecha_inicio,fecha_fin FROM dbo.evento_departamento WHERE id_evento=?",id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(inicio==null)inicio=prev.get("fecha_inicio");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(fin==null)fin=prev.get("fecha_fin");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(inicio!=null && fin!=null) {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                try {
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    java.time.LocalDateTime a=instanteEvento(inicio), b=instanteEvento(fin);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    if(!b.isAfter(a))return invalido("El evento debe terminar después de la fecha y hora de inicio.");
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    if(creating && a.isBefore(instanteCampus().withSecond(0).withNano(0)))return invalido("No se pueden crear eventos cuya hora de inicio ya pasó.");
                }catch(Exception e){return invalido("Indica fechas y horas válidas para el evento.");}
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("periodos".equals(r.key())){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado periodos; se reu…
            var periodos=jdbc.queryForList("SELECT id_periodo,periodo_actual,periodo_activo,fecha_inicio,fecha_fin,fecha_limite_cambios,fecha_cierre_inscripcion,fecha_limite_calificaciones FROM dbo.periodo WITH(UPDLOCK,HOLDLOCK)");
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado viejo; se reutiliza en las instrucciones siguientes.
            var viejo=periodos.stream().filter(x->id!=null&&id.equals(x.get("id_periodo"))).findFirst().orElse(Map.of());
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            for (String campo : List.of("fecha_fin", "fecha_limite_cambios",
                    "fecha_cierre_inscripcion", "fecha_limite_calificaciones")) {
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                LocalDate nueva = fechaDia(vals.get(campo));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (nueva != null && nueva.isBefore(diaCampus())
                        && (creating || !Objects.equals(nueva, fechaDia(viejo.get(campo)))))
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return invalido(campo + ": no puede ser anterior a hoy en Campus Chetumal.");
            }
            // [BÁSICO] Prepara un valor llamado actual; se reutiliza en las instrucciones siguientes.
            boolean actual=Boolean.TRUE.equals(vals.getOrDefault("periodo_actual",viejo.getOrDefault("periodo_actual",false)));
            // [BÁSICO] Prepara un valor llamado activo; se reutiliza en las instrucciones siguientes.
            boolean activo=Boolean.TRUE.equals(vals.getOrDefault("periodo_activo",viejo.getOrDefault("periodo_activo",true)));
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            long otros=periodos.stream().filter(x->(id==null||!id.equals(x.get("id_periodo")))&&Boolean.TRUE.equals(x.get("periodo_actual"))).count();
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            long otrosActivos=periodos.stream().filter(x->(id==null||!id.equals(x.get("id_periodo")))&&Boolean.TRUE.equals(x.get("periodo_actual"))&&Boolean.TRUE.equals(x.get("periodo_activo"))).count();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(actual&&!activo)return invalido("Un periodo marcado como actual debe permanecer habilitado.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!actual&&(otros!=1||otrosActivos!=1))return invalido("Debe permanecer un periodo actual y habilitado. Selecciona primero el periodo sustituto.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(actual){vals.put("periodo_actual",true);vals.put("periodo_activo",true);}
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object fin=vals.getOrDefault("fecha_fin",viejo.get("fecha_fin")), limite=vals.getOrDefault("fecha_limite_cambios",viejo.get("fecha_limite_cambios"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(fin!=null&&limite!=null&&fechaDia(limite).isAfter(fechaDia(fin)))return invalido("El límite de cambios no puede ser posterior al fin del periodo.");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object cierre=vals.getOrDefault("fecha_cierre_inscripcion",viejo.get("fecha_cierre_inscripcion"));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object calif=vals.getOrDefault("fecha_limite_calificaciones",viejo.get("fecha_limite_calificaciones"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(fin!=null&&cierre!=null&&fechaDia(cierre).isAfter(fechaDia(fin)))return invalido("El cierre de inscripciones no puede ser posterior al fin del periodo.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(fin!=null&&calif!=null&&fechaDia(calif).isBefore(fechaDia(fin)))return invalido("El límite de calificaciones no puede ser anterior al fin del periodo.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(id!=null && (!actual||!activo) && List.of("fecha_cierre_inscripcion","fecha_limite_calificaciones").stream().anyMatch(k->vals.containsKey(k)&&!Objects.equals(fechaDia(vals.get(k)),fechaDia(viejo.get(k)))))return invalido("Solo se configuran plazos de grupos en el periodo actual habilitado.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(id!=null && actual && activo && (vals.containsKey("fecha_cierre_inscripcion")||vals.containsKey("fecha_limite_calificaciones"))){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado incompatibles; s…
                Integer incompatibles=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo WHERE id_periodo=? AND estado_grupo IN(N'Activo',N'Planeacion') AND ((?>COALESCE(fecha_fin,?)) OR (?<COALESCE(fecha_fin,?)))",Integer.class,id,cierre,fin,calif,fin);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(incompatibles!=null&&incompatibles>0)return invalido("Un grupo vigente tiene fechas históricas incompatibles con estos plazos. Revisa el periodo y sus grupos.");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(id!=null&&(vals.containsKey("fecha_inicio")||vals.containsKey("fecha_fin"))){
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                Object inicio=vals.getOrDefault("fecha_inicio",viejo.get("fecha_inicio"));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(inicio==null||fin==null)return invalido("El periodo requiere fechas completas.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if((!Objects.equals(fechaDia(inicio),fechaDia(viejo.get("fecha_inicio")))||!Objects.equals(fechaDia(fin),fechaDia(viejo.get("fecha_fin"))))&&jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i WHERE id_periodo=? AND (estado_inscripcion=N'Acreditado' OR EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=i.id_inscripcion))",Integer.class,id)>0)return invalido("El periodo contiene acreditaciones históricas; requiere rectificación autorizada de fechas.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente v JOIN dbo.grupo g ON g.id_grupo=v.id_grupo WHERE g.id_periodo=? AND (v.fecha<? OR v.fecha>?)",Integer.class,id,inicio,fin)>0)return invalido("Las nuevas fechas dejan ajustes de sesiones fuera del periodo.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado incompatibles; s…
                Integer incompatibles=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo WHERE id_periodo=? AND ((fecha_inicio IS NOT NULL AND (fecha_inicio<? OR fecha_inicio>?)) OR (fecha_fin IS NOT NULL AND (fecha_fin>? OR fecha_fin<?)) OR fecha_cierre_inscripcion>COALESCE(fecha_fin,?) OR fecha_limite_calificaciones<COALESCE(fecha_fin,?))",Integer.class,id,inicio,fin,fin,inicio,fin,fin);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(incompatibles!=null&&incompatibles>0)return invalido("Las nuevas fechas dejan grupos fuera del periodo. Revisa sus fechas primero.");
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("grupos".equals(r.key())){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(vals.get("id_lugar") instanceof Number lugar){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado anteriorLugar; s…
                Object anteriorLugar=id==null?null:jdbc.queryForObject("SELECT id_lugar FROM dbo.grupo WHERE id_grupo=?",Integer.class,id);
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(!Objects.equals(lugar,anteriorLugar)&&!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.lugar WHERE id_lugar=? AND lugar_activo=1 AND COALESCE(ambito_espacio,N'Interno')=N'Interno'",Integer.class,lugar)))return invalido("Selecciona un lugar interno activo para el grupo.");
            }
            // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado viejo; se reutiliza en las instrucciones siguientes.
            var viejo=id==null?Map.<String,Object>of():jdbc.queryForMap("SELECT id_periodo,fecha_inicio,fecha_fin,fecha_cierre_inscripcion,fecha_limite_calificaciones FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",id);
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object periodo=vals.getOrDefault("id_periodo",viejo.get("id_periodo"));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado filasPeriodo; se…
            var filasPeriodo=jdbc.queryForList("SELECT fecha_inicio,fecha_fin,fecha_cierre_inscripcion,fecha_limite_calificaciones FROM dbo.periodo WITH(HOLDLOCK) WHERE id_periodo=?",periodo);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(filasPeriodo.size()!=1)return invalido("El grupo requiere un periodo escolar válido.");
            // [BÁSICO] Prepara un valor llamado p; se reutiliza en las instrucciones siguientes.
            var p=filasPeriodo.get(0);
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object inicio=vals.getOrDefault("fecha_inicio",viejo.get("fecha_inicio")),fin=vals.getOrDefault("fecha_fin",viejo.get("fecha_fin"));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object cierre=vals.getOrDefault("fecha_cierre_inscripcion",viejo.get("fecha_cierre_inscripcion")),calif=vals.getOrDefault("fecha_limite_calificaciones",viejo.get("fecha_limite_calificaciones"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(p.get("fecha_inicio")==null||p.get("fecha_fin")==null)return invalido("El periodo requiere fechas completas.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(creating || !Objects.equals(periodo,viejo.get("id_periodo"))){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                inicio=p.get("fecha_inicio");fin=p.get("fecha_fin");vals.put("fecha_inicio",inicio);vals.put("fecha_fin",fin);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                cierre=p.get("fecha_cierre_inscripcion");calif=p.get("fecha_limite_calificaciones");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.put("fecha_cierre_inscripcion",cierre);vals.put("fecha_limite_calificaciones",calif);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(creating && !vals.containsKey("cupo_liberado") && vals.get("cupo_maximo") instanceof Number max)
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.put("cupo_liberado",max.intValue());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if((inicio!=null&&(fechaDia(inicio).isBefore(fechaDia(p.get("fecha_inicio")))||fechaDia(inicio).isAfter(fechaDia(p.get("fecha_fin")))))||(fin!=null&&(fechaDia(fin).isAfter(fechaDia(p.get("fecha_fin")))||fechaDia(fin).isBefore(fechaDia(p.get("fecha_inicio"))))))return invalido("Las fechas de actividad deben estar dentro del periodo escolar.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(id!=null&&(vals.containsKey("fecha_inicio")||vals.containsKey("fecha_fin"))&&
                (!Objects.equals(inicio==null?null:fechaDia(inicio),viejo.get("fecha_inicio")==null?null:fechaDia(viejo.get("fecha_inicio")))||!Objects.equals(fin==null?null:fechaDia(fin),viejo.get("fecha_fin")==null?null:fechaDia(viejo.get("fecha_fin"))))&&jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i WHERE id_grupo=? AND (estado_inscripcion=N'Acreditado' OR EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=i.id_inscripcion))",Integer.class,id)>0)return invalido("El grupo tiene acreditaciones históricas; requiere rectificación autorizada de fechas.");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object finEfectivo=fin==null?p.get("fecha_fin"):fin;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(cierre!=null&&fechaDia(cierre).isAfter(fechaDia(finEfectivo)))return invalido("El cierre de inscripciones no puede ser posterior al fin del grupo.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(calif!=null&&fechaDia(calif).isBefore(fechaDia(finEfectivo)))return invalido("El límite de calificaciones no puede ser anterior al fin del grupo.");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("inscripciones".equals(r.key())){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(id!=null && jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,id)>0)return invalido("La inscripción es evidencia de un crédito validado; no puede modificarse.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado antiguo; se reutiliza en las instrucciones siguientes.
            Map<String,Object> antiguo=id==null?Map.of():jdbc.query("""
                SELECT id_estudiante,id_grupo,id_periodo,estado_inscripcion,COALESCE(estado_admision,N'Pendiente') AS estado_admision
                FROM dbo.inscripcion WITH(UPDLOCK,HOLDLOCK) WHERE id_inscripcion=?
            """,rs->rs.next()?Map.of("id_estudiante",rs.getInt(1),"id_grupo",rs.getInt(2),
                "id_periodo",rs.getInt(3),"estado_inscripcion",rs.getString(4),"estado_admision",rs.getString(5)):Map.of(),id);
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object estudiante=vals.getOrDefault("id_estudiante",antiguo.get("id_estudiante"));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object grupo=vals.getOrDefault("id_grupo",antiguo.get("id_grupo"));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object estado=vals.getOrDefault("estado_inscripcion",antiguo.getOrDefault("estado_inscripcion","Pendiente"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!creating&&"Activo".equals(estado)&&!"Activo".equals(antiguo.get("estado_inscripcion")))return invalido("Activo es un estado histórico; no se puede asignar a una inscripción nueva.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("Cancelada".equals(estado)&&!"Cancelada".equals(antiguo.get("estado_inscripcion"))){
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                Object motivo=vals.get("motivo_baja");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
                if(!(motivo instanceof String m)||m.isBlank()||m.length()>300)return invalido("Indica el motivo de baja (1 a 300 caracteres).");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(estudiante!=null && ("Validada".equals(vals.get("estado_admision")) || "Acreditado".equals(estado))) {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado pendiente; se re…
                Integer pendiente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WHERE id_estudiante=? AND (numero_control LIKE N'REG-%' OR situacion_registro IN(N'Pendiente de validación',N'Requiere revisión'))",Integer.class,estudiante);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(pendiente!=null && pendiente>0) return invalido("Primero confirma el número de control y la identidad institucional del estudiante.");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(estudiante==null||grupo==null)return invalido("Estudiante y grupo son obligatorios");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!creating&&(antiguo.isEmpty()||!Objects.equals(estudiante,antiguo.get("id_estudiante"))||!Objects.equals(grupo,antiguo.get("id_grupo"))))return invalido("No reasignes el alumno o grupo de una inscripción existente. Usa el procedimiento autorizado de cambio de grupo.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!creating)vals.remove("semestre_estudiante");  
            // [BÁSICO] Prepara un valor llamado reactivar; se reutiliza en las instrucciones siguientes.
            boolean reactivar=!creating&&Set.of("Cancelada","Rechazada").contains(String.valueOf(antiguo.get("estado_inscripcion")))&&!Set.of("Cancelada","Rechazada").contains(String.valueOf(estado));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(creating||reactivar){int est=((Number)estudiante).intValue();if(!sgae.modulos.inscripciones.IdentidadInscripcion.valida(jdbc,est))return invalido("El expediente está vinculado a una cuenta incompatible; solicita revisión institucional.");var perfil=jdbc.queryForList("SELECT situacion_registro,numero_control,id_carrera,id_turno,semestre_actual FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",est);if(perfil.isEmpty()||!"Activo".equals(perfil.get(0).get("situacion_registro")))return invalido("El expediente no está activo.");var pf=perfil.get(0);if((!String.valueOf(pf.get("numero_control")).matches("[0-9]{8}")&&!nuevoIngreso.elegible(est))||pf.get("id_carrera")==null||pf.get("id_turno")==null||!(pf.get("semestre_actual") instanceof Number sem)||sem.intValue()<1||sem.intValue()>12)return invalido("Completa el padrón oficial antes de inscribir.");vals.put("semestre_estudiante",pf.get("semestre_actual"));if(nuevoIngreso.elegible(est))vals.put("via_inscripcion","Nuevo ingreso presencial");if(!creditos.permiteInscripcion(est))return invalido("El alumno alcanzó el límite de actividades o créditos; consulta su seguimiento académico.");}
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if("Acreditado".equals(String.valueOf(estado))&&!"Acreditado".equals(antiguo.get("estado_inscripcion"))){
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("La acreditación de actividades debe realizarse mediante Secretaría, con validación y auditoría.");
            }
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado detalle; se reutiliza en las instrucciones siguientes.
            List<Map<String,Object>> detalle=jdbc.queryForList("""
                SELECT id_periodo,COALESCE(cupo_liberado,cupo_maximo) AS cupo_maximo,estado_grupo,tipo_grupo,fecha_fin,fecha_cierre_inscripcion FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?
            """,grupo);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(detalle.isEmpty())return invalido("El grupo no existe");
            // [BÁSICO] Prepara un valor llamado dg; se reutiliza en las instrucciones siguientes.
            Map<String,Object> dg=detalle.get(0);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!creating&&!reactivar&&"Selectivo".equals(dg.get("tipo_grupo"))&&"Pendiente".equals(antiguo.get("estado_inscripcion")) &&
                (!Set.of("Pendiente","Cancelada").contains(String.valueOf(estado)) || (vals.containsKey("estado_admision")&&!Objects.equals(vals.get("estado_admision"),antiguo.get("estado_admision")))))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("Para aceptar o rechazar un selectivo registra el dictamen en Revisiones / Historial de validaciones.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(creating||reactivar){
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(!sgae.modulos.inscripciones.IdentidadInscripcion.tipoValido(dg.get("tipo_grupo")))return invalido("Tipo de grupo no reconocido.");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                estado="Selectivo".equals(dg.get("tipo_grupo"))?"Pendiente":"Inscrito";
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.put("estado_inscripcion",estado);
                // [BÁSICO] Prepara un valor llamado padronOrdinario; se reutiliza en las instrucciones siguientes.
                boolean padronOrdinario=creating && "Extraescolar".equals(dg.get("tipo_grupo")) && nuevoIngreso.elegible(((Number)estudiante).intValue());
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.put("estado_admision",padronOrdinario?"Validada":"Pendiente");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(creating)vals.put("via_inscripcion",nuevoIngreso.elegible(((Number)estudiante).intValue())?"Nuevo ingreso presencial":"Departamento");else vals.remove("via_inscripcion");
            }else vals.remove("via_inscripcion");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object periodo=((Number)dg.get("id_periodo")).intValue();
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            vals.put("id_periodo",periodo);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(creating||reactivar){Integer activo=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1 AND periodo_activo=1 AND fecha_fin>=? AND (fecha_inicio<=? OR EXISTS(SELECT 1 FROM dbo.sgcc_ventana_activacion w WHERE w.id_ventana=1 AND w.habilitado=1 AND ? BETWEEN w.fecha_inicio AND w.fecha_fin))",Integer.class,periodo,java.sql.Date.valueOf(diaCampus()),java.sql.Date.valueOf(diaCampus()),java.sql.Date.valueOf(diaCampus()));if(activo==null||activo==0)return invalido("No se permite alta o reactivación en periodos históricos o futuros sin ventana autorizada.");}
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(creating||reactivar){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo g JOIN dbo.actividad a ON a.id_actividad=g.id_actividad WHERE g.id_grupo=? AND a.estado_publicacion=N'Publicado'",Integer.class,grupo)))return invalido("La actividad no está publicada.");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(dg.get("fecha_fin")!=null&&fechaDia(dg.get("fecha_fin")).isBefore(diaCampus()))return invalido("El grupo ya terminó.");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(dg.get("fecha_cierre_inscripcion")!=null&&fechaDia(dg.get("fecha_cierre_inscripcion")).isBefore(diaCampus())&&!(creating&&vals.get("semestre_estudiante") instanceof Number sem&&sem.intValue()>1))return invalido("El plazo de inscripción ya terminó.");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!creating&&Set.of("Cancelada","Rechazada").contains(String.valueOf(estado))&&!Objects.equals(estado,antiguo.get("estado_inscripcion"))){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado vigente; se reut…
                Integer vigente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1 AND periodo_activo=1 AND fecha_fin>=?",Integer.class,periodo,java.sql.Date.valueOf(diaCampus()));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                if(!Integer.valueOf(1).equals(vigente)||(dg.get("fecha_fin")!=null&&fechaDia(dg.get("fecha_fin")).isBefore(diaCampus())))return invalido("La baja histórica requiere rectificación institucional.");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!Set.of("Cancelada","Rechazada").contains(String.valueOf(estado))){
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(!(dg.get("cupo_maximo") instanceof Number cupo)||cupo.intValue()<1)return invalido("El grupo requiere un cupo válido.");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                if((creating||reactivar)&&!"Activo".equals(String.valueOf(dg.get("estado_grupo"))))
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return invalido("No se puede inscribir a un grupo cerrado o inactivo");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado duplicados; se reutiliza en las instrucciones siguientes.
                Integer duplicados=jdbc.queryForObject("""
                    SELECT COUNT(*) FROM dbo.inscripcion WITH(UPDLOCK,HOLDLOCK)
                    WHERE id_estudiante=? AND id_periodo=?
                    AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada') AND id_inscripcion<>?
                """,Integer.class,estudiante,periodo,id==null?0:id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(duplicados!=null&&duplicados>0)return invalido("El estudiante ya tiene una inscripción vigente en este periodo");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ocupados; se reutiliza en las instrucciones siguientes.
                Integer ocupados=jdbc.queryForObject("""
                    SELECT COUNT(*) FROM dbo.inscripcion WITH(UPDLOCK,HOLDLOCK)
                    WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada') AND id_inscripcion<>?
                """,Integer.class,grupo,id==null?0:id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(ocupados!=null&&ocupados>=((Number)dg.get("cupo_maximo")).intValue())
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return invalido("El grupo no tiene cupo disponible. Amplía el cupo antes de registrar la inscripción.");
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("rubricas".equals(r.key())&&vals.get("ponderacion")!=null){
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object grupoRubrica=vals.get("id_grupo");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(grupoRubrica==null&&id!=null)grupoRubrica=jdbc.query(
                "SELECT id_grupo FROM dbo.rubrica_departamento WHERE id_rubrica=?",
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                rs->rs.next()?rs.getInt(1):null,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(grupoRubrica==null)return invalido("Selecciona un grupo válido para la rúbrica");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            BigDecimal otros=jdbc.queryForObject("""
                SELECT COALESCE(SUM(ponderacion),0) FROM dbo.rubrica_departamento
                WHERE id_grupo=? AND rubrica_activa=1 AND id_rubrica<>?
            """,BigDecimal.class,grupoRubrica,id==null?0:id);
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            BigDecimal nuevo=new BigDecimal(vals.get("ponderacion").toString());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(otros!=null&&otros.add(nuevo).compareTo(BigDecimal.valueOf(100))>0)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("La suma de ponderaciones activas del grupo excedería 100%");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("evaluaciones".equals(r.key())&&vals.containsKey("id_evaluable")&&vals.containsKey("id_inscripcion")){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado n; se reutiliza …
            Integer n=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.actividad_evaluable_departamento a ON a.id_grupo=i.id_grupo WHERE i.id_inscripcion=? AND a.id_evaluable=?",Integer.class,vals.get("id_inscripcion"),vals.get("id_evaluable"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(n==null||n==0)return invalido("La actividad evaluable debe pertenecer al grupo de la inscripción");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("evaluables".equals(r.key())&&vals.containsKey("id_rubrica")&&vals.get("id_rubrica")!=null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado grupo; se reutil…
            Integer grupo=jdbc.query("SELECT id_grupo FROM dbo.rubrica_departamento WHERE id_rubrica=?",rs->rs.next()?rs.getInt(1):null,vals.get("id_rubrica"));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object grupoEsperado=vals.get("id_grupo");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(grupoEsperado==null && id!=null)grupoEsperado=jdbc.query("SELECT id_grupo FROM dbo.actividad_evaluable_departamento WHERE id_evaluable=?",rs->rs.next()?rs.getInt(1):null,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(grupo==null||!grupo.equals(grupoEsperado))return invalido("La rúbrica debe corresponder al mismo grupo");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("grupos".equals(r.key())&&id!=null){
            // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado grupoAnterior; se reutiliza en las instrucciones siguientes.
            var grupoAnterior=jdbc.queryForMap("SELECT id_periodo,id_actividad,tipo_grupo FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",id);
            // [BÁSICO] Prepara un valor llamado identidadDistinta; se reutiliza en las instrucciones siguientes.
            boolean identidadDistinta=List.of("id_periodo","id_actividad","tipo_grupo").stream().anyMatch(k->vals.containsKey(k)&&!Objects.equals(vals.get(k),grupoAnterior.get(k)));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(identidadDistinta&&jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion WHERE id_grupo=?",Integer.class,id)>0)return invalido("Este grupo ya tiene historial. Crea otro grupo para una actividad, tipo o periodo diferente.");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("grupos".equals(r.key())&&(creating||vals.containsKey("cupo_maximo")||vals.containsKey("cupo_liberado"))){
            // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado cuposPrevios; se reutiliza en las instrucciones siguientes.
            var cuposPrevios=id==null?Map.<String,Object>of():jdbc.queryForMap("SELECT cupo_maximo,cupo_liberado FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",id);
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object total=vals.getOrDefault("cupo_maximo",cuposPrevios.get("cupo_maximo"));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object liberado=vals.getOrDefault("cupo_liberado",cuposPrevios.get("cupo_liberado"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!(total instanceof Number max))return invalido("Indica la capacidad total.");
            // [BÁSICO] Prepara un valor llamado efectivo; se reutiliza en las instrucciones siguientes.
            int efectivo=liberado==null?max.intValue():((Number)liberado).intValue();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(efectivo<0||efectivo>max.intValue())return invalido("Los cupos habilitados deben estar entre cero y la capacidad total.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(id!=null){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado activos; se reut…
                Integer activos=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')",Integer.class,id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(activos!=null&&efectivo<activos)return invalido("No reduzcas los cupos habilitados por debajo de los inscritos: "+activos);
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("grupos".equals(r.key())&&vals.containsKey("cupo_maximo")&&id!=null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado inscritos; se reutiliza en las instrucciones siguientes.
            Integer inscritos=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.inscripcion WHERE id_grupo=?
                AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
            """,Integer.class,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(inscritos!=null&&((Number)vals.get("cupo_maximo")).intValue()<inscritos)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("El cupo máximo no puede ser menor a las inscripciones vigentes: "+inscritos);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("calificaciones".equals(r.key())){
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object insc=vals.get("id_inscripcion");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(insc==null&&id!=null)insc=jdbc.query("SELECT id_inscripcion FROM dbo.calificacion WHERE id_calificacion=?",
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                rs->rs.next()?rs.getInt(1):null,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(insc!=null){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(id!=null&&!Objects.equals(String.valueOf(insc),String.valueOf(jdbc.queryForObject("SELECT id_inscripcion FROM dbo.calificacion WHERE id_calificacion=?",Integer.class,id))))return invalido("No reasignes una calificación a otra inscripción.");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                bloquearExpedienteAcademico(insc);
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.calificacion WHERE id_inscripcion=? AND id_calificacion<>?",Integer.class,insc,id==null?0:id)>0)return invalido("Ya existe una calificación final; modifica la existente o solicita revisión de duplicados.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,insc)>0)return invalido("La calificación es evidencia de un crédito validado.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado vigente; se reut…
                Integer vigente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion WHERE id_inscripcion=? AND estado_inscripcion IN(N'Inscrito',N'Activo')",Integer.class,insc);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(vigente==null||vigente==0)return invalido("La inscripción no está aceptada o está cerrada; no admite calificación");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado grupoNota; se re…
                Integer grupoNota=jdbc.queryForObject("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",Integer.class,insc);
                // [BÁSICO] Prepara un valor llamado esperada; se reutiliza en las instrucciones siguientes.
                Integer esperada=sgae.modulos.maestros.MaestroService.calificacionCalculada(jdbc,Integer.parseInt(String.valueOf(insc)),grupoNota);
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                Object propuesta=vals.containsKey("calificacion")?vals.get("calificacion"):id==null?null:jdbc.queryForObject("SELECT calificacion FROM dbo.calificacion WHERE id_calificacion=?",BigDecimal.class,id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                if(esperada==null||propuesta==null||new BigDecimal(String.valueOf(propuesta)).compareTo(BigDecimal.valueOf(esperada))!=0)
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return invalido("La nota debe coincidir con la rúbrica completa. Las rectificaciones requieren revisión institucional.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado constancia; se reutiliza en las instrucciones siguientes.
                Integer constancia=jdbc.queryForObject("""
                    SELECT COUNT(*) FROM dbo.constancia co
                    JOIN dbo.inscripcion i ON i.id_estudiante=co.id_estudiante
                    JOIN dbo.grupo g ON g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad
                    WHERE i.id_inscripcion=? AND co.estado_constancia<>N'Cancelada'
                    AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=co.id_constancia)
                    """,Integer.class,insc);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(constancia!=null&&constancia>0)return ResponseEntity.status(409).body(Map.of("mensaje",
                    "El estudiante ya tiene una constancia en esta actividad; cancélala antes de modificar la calificación"));
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("asistencias".equals(r.key())){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(vals.get("fecha_clase")!=null&&fechaDia(vals.get("fecha_clase")).isAfter(diaCampus()))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("No se admite asistencia de fechas futuras");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object ins=vals.get("id_inscripcion");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(ins==null && id!=null)ins=jdbc.query("SELECT id_inscripcion FROM dbo.asistencia WHERE id_asistencia=?",
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                rs->rs.next()?rs.getInt(1):null,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(ins!=null){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(id!=null&&!Objects.equals(String.valueOf(ins),String.valueOf(jdbc.queryForObject("SELECT id_inscripcion FROM dbo.asistencia WHERE id_asistencia=?",Integer.class,id))))return invalido("No reasignes una asistencia a otra inscripción.");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                bloquearExpedienteAcademico(ins);
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                Object fecha=vals.containsKey("fecha_clase")?vals.get("fecha_clase"):id==null?null:jdbc.query("SELECT fecha_clase FROM dbo.asistencia WHERE id_asistencia=?",rs->rs.next()?rs.getObject(1):null,id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(fecha==null||fechaDia(fecha).isAfter(diaCampus()))return invalido("Fecha de asistencia inválida o futura.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente v JOIN dbo.inscripcion i ON i.id_grupo=v.id_grupo WHERE i.id_inscripcion=? AND v.fecha=? AND v.tipo=N'SUSPENDIDA'",Integer.class,ins,java.sql.Date.valueOf(fechaDia(fecha)))>0)return invalido("Sesión suspendida; no se permiten asistencias.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE i.id_inscripcion=? AND p.periodo_actual=1 AND p.periodo_activo=1",Integer.class,ins)))return invalido("Asistencia histórica requiere rectificación institucional.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.asistencia a JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion WHERE i.id_grupo=(SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?) AND CAST(a.fecha_clase AS date)=?",Integer.class,ins,java.sql.Date.valueOf(fechaDia(fecha)))==0)return invalido("Una sesión nueva requiere el pase de lista completo del grupo desde Docente.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado dentro; se reutiliza en las instrucciones siguientes.
                Integer dentro=jdbc.queryForObject("""
                    SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
                    WHERE i.id_inscripcion=? AND CAST(? AS date) BETWEEN CAST(p.fecha_inicio AS date) AND CAST(p.fecha_fin AS date)
                      AND (g.fecha_inicio IS NULL OR CAST(? AS date)>=CAST(g.fecha_inicio AS date))
                      AND (g.fecha_fin IS NULL OR CAST(? AS date)<=CAST(g.fecha_fin AS date))
                    """,Integer.class,ins,java.sql.Date.valueOf(fechaDia(fecha)),java.sql.Date.valueOf(fechaDia(fecha)),java.sql.Date.valueOf(fechaDia(fecha)));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                if(!Integer.valueOf(1).equals(dentro))return invalido("La fecha de asistencia no pertenece al grupo o periodo.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado repetida; se reu…
                Integer repetida=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.asistencia WHERE id_inscripcion=? AND CAST(fecha_clase AS date)=? AND id_asistencia<>?",Integer.class,ins,java.sql.Date.valueOf(fechaDia(fecha)),id==null?0:id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(repetida!=null&&repetida>0)return invalido("Ya existe asistencia para esa inscripción y fecha; requiere revisión.");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado vigente; se reut…
                Integer vigente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion WHERE id_inscripcion=? AND estado_inscripcion IN(N'Inscrito',N'Activo')",Integer.class,ins);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(vigente==null||vigente==0)return invalido("La inscripción no está aceptada o está cerrada; no admite asistencia");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado finales; se reutiliza en las instrucciones siguientes.
                Integer finales=jdbc.queryForObject("""
                    SELECT COUNT(*) FROM dbo.calificacion c JOIN dbo.inscripcion i ON i.id_inscripcion=c.id_inscripcion
                    WHERE i.id_grupo=(SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?)
                    """,Integer.class,ins);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(finales!=null&&finales>0)return ResponseEntity.status(409).body(Map.of("mensaje",
                    "Hay calificaciones finales en este grupo. La asistencia no puede modificarse sin revisión académica."));
            }
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("constancias".equals(r.key()) && vals.get("fecha_terminacion")!=null
                && fechaDia(vals.get("fecha_terminacion")).isAfter(diaCampus()))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("La fecha real de terminación no puede estar en el futuro.");
        // [BÁSICO] Prepara un valor llamado revisarConstancia; se reutiliza en las instrucciones siguientes.
        boolean revisarConstancia="constancias".equals(r.key())&&creating;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object estConst=vals.get("id_estudiante"),actConst=vals.get("id_actividad");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("constancias".equals(r.key())&&!creating&&id!=null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado previa; se reuti…
            Map<String,Object> previa=jdbc.queryForList("SELECT id_estudiante,id_actividad,estado_constancia FROM dbo.constancia WHERE id_constancia=?",id)
                .stream().findFirst().orElse(Map.of());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(estConst==null)estConst=previa.get("id_estudiante");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(actConst==null)actConst=previa.get("id_actividad");
            // [BÁSICO] Prepara un valor llamado cambia; se reutiliza en las instrucciones siguientes.
            boolean cambia=!String.valueOf(estConst).equals(String.valueOf(previa.get("id_estudiante")))
                ||!String.valueOf(actConst).equals(String.valueOf(previa.get("id_actividad")));
            // [BÁSICO] Prepara un valor llamado reactiva; se reutiliza en las instrucciones siguientes.
            boolean reactiva="Cancelada".equals(String.valueOf(previa.get("estado_constancia")))
                &&vals.get("estado_constancia")!=null&&!"Cancelada".equals(String.valueOf(vals.get("estado_constancia")));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            revisarConstancia=cambia||reactiva;
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(revisarConstancia)return invalido("Las nuevas constancias se validan desde Secretaría > Seguimiento de créditos. Las históricas conservan su folio.");

        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return null;
    }

    // [BÁSICO] Función/método bloquearEstudianteConstancia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private void bloquearEstudianteConstancia(Object idEstudiante){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(idEstudiante==null)throw new IllegalArgumentException("Selecciona al estudiante de la constancia.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
        Integer existe=jdbc.query("SELECT id_estudiante FROM dbo.estudiante WITH (UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs->rs.next()?rs.getInt(1):null,idEstudiante);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(existe==null)throw new IllegalArgumentException("El estudiante de la constancia no existe.");
    }

    // [BÁSICO] Función/método constanciasElegibles: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> constanciasElegibles(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(410).body(Map.of("mensaje","La elegibilidad se consulta en Seguimiento de créditos; esta ruta antigua no emite constancias."));
    }
    // [BÁSICO] Función/método meta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> meta(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Prepara un valor llamado result; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> result=new ArrayList<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Recurso r:RECURSOS.values()){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("usuarios".equals(r.key()))continue;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!inventarioHabilitado && Set.of("inventario","movimientos").contains(r.key()))continue;
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            result.add(Map.of("key",r.key(),"title",r.title(),"pk",r.pk(),"display",r.display(),
                "editable",editable(r),"deletable",editable(r)&&r.softField()!=null&&BAJA_MANUAL_PERMITIDA.contains(r.key()),
                "hardDeletable",eliminable(r),
                "fields",r.fields()));
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(result);
    }
    // [BÁSICO] Función/método municipios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado municipios; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, pe…
    public ResponseEntity<?> municipios(String estado,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Prepara un valor llamado clave; se reutiliza en las instrucciones siguientes.
        String clave=SedeGeografica.codigoEstado(estado);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(clave==null)return invalido("Entidad federativa inválida.");
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            java.net.http.HttpClient client=java.net.http.HttpClient.newBuilder()
                .connectTimeout(java.time.Duration.ofSeconds(3)).followRedirects(java.net.http.HttpClient.Redirect.NEVER).build();
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            java.net.http.HttpRequest req=java.net.http.HttpRequest.newBuilder()
                .uri(java.net.URI.create("https://gaia.inegi.org.mx/wscatgeo/v2/mgem/"+clave))
                .timeout(java.time.Duration.ofSeconds(5)).header("Accept","application/json").GET().build();
            // [BÁSICO] Prepara un valor llamado rsp; se reutiliza en las instrucciones siguientes.
            java.net.http.HttpResponse<String> rsp=client.send(req,java.net.http.HttpResponse.BodyHandlers.ofString());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(rsp.statusCode()!=200 || rsp.body().length()>1_000_000)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(503).body(Map.of("mensaje","INEGI no respondió correctamente. Puedes capturar el municipio manualmente."));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok().contentType(org.springframework.http.MediaType.APPLICATION_JSON).body(rsp.body());
        }catch(java.io.IOException ex){return ResponseEntity.status(503).body(Map.of("mensaje","INEGI no está disponible. Puedes capturar el municipio manualmente."));}
         catch(InterruptedException ex){Thread.currentThread().interrupt();return ResponseEntity.status(503).body(Map.of("mensaje","Se interrumpió la consulta de municipios."));}
    }

    // [BÁSICO] Función/método directorioTecnm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado directorioTecnm; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, …
    public ResponseEntity<?> directorioTecnm(String estado,String buscar,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
        String e=estado==null?"":estado.trim(),q=buscar==null?"":buscar.trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(e.length()>40||q.length()>80||( !e.isEmpty() && !SedeGeografica.estadoValido(e)))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Filtros de estado o texto inválidos.");
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok(jdbc.queryForList("""
                SELECT TOP (400) nombre_plantel AS nombre, entidad_federativa AS estado,
                       region_numero AS region
                  FROM dbo.sgcc_directorio_tecnm_2026
                 WHERE (?=N'' OR entidad_federativa=?)
                   AND (?=N'' OR nombre_plantel LIKE N'%'+?+N'%')
                 ORDER BY entidad_federativa,nombre_plantel
                """, e,e,q,q));
        }catch(org.springframework.dao.DataAccessException ex){
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(503).body(Map.of("mensaje",
                "Falta el directorio TecNM. Ejecuta database/11_LUGARES_EXTERNOS_V20_26.sql en la base de pruebas."));
        }
    }

    // [BÁSICO] Función/método localidades: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado localidades; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, …
    public ResponseEntity<?> localidades(String estado,String municipioClave,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
        String e=SedeGeografica.codigoEstado(estado);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(e==null || municipioClave==null || !municipioClave.matches("[0-9]{3}"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Estado o clave municipal inválidos.");
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            java.net.http.HttpClient client=java.net.http.HttpClient.newBuilder()
                .connectTimeout(java.time.Duration.ofSeconds(3))
                .followRedirects(java.net.http.HttpClient.Redirect.NEVER).build();
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            java.net.http.HttpRequest request=java.net.http.HttpRequest.newBuilder()
                .uri(java.net.URI.create("https://gaia.inegi.org.mx/wscatgeo/v2/localidades/"+e+"/"+municipioClave))
                .timeout(java.time.Duration.ofSeconds(8)).header("Accept","application/json").GET().build();
            // [BÁSICO] Prepara un valor llamado response; se reutiliza en las instrucciones siguientes.
            java.net.http.HttpResponse<String> response=client.send(request,java.net.http.HttpResponse.BodyHandlers.ofString());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(response.statusCode()!=200 || response.body().length()>8_000_000)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(503).body(Map.of("mensaje","No se pudo cargar la lista de localidades. Captura la ciudad manualmente."));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok().contentType(org.springframework.http.MediaType.APPLICATION_JSON).body(response.body());
        }catch(java.io.IOException ex){return ResponseEntity.status(503).body(Map.of("mensaje","INEGI no está disponible. Puedes escribir la localidad manualmente."));}
         catch(InterruptedException ex){Thread.currentThread().interrupt();return ResponseEntity.status(503).body(Map.of("mensaje","Se interrumpió la consulta al INEGI."));}
    }

    // [BÁSICO] Función/método generos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> generos(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(repo.generos());
    }
    // [BÁSICO] Función/método carreras: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> carreras(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(repo.carreras());
    }

    // [BÁSICO] Función/método requiereMigracionV209: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado requiereMigracionV209; se reutiliza en las instrucciones siguientes.
    private boolean requiereMigracionV209(String key,boolean escritura){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!Set.of("lugares","planteles").contains(key) && !(escritura&&"eventos".equals(key)))return false;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado listo; se reutiliza en las instrucciones siguientes.
            Integer listo=jdbc.queryForObject("""
                SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_plantel_destino',N'U') IS NOT NULL
                    AND COL_LENGTH(N'dbo.lugar',N'ambito_espacio') IS NOT NULL
                    AND COL_LENGTH(N'dbo.lugar',N'id_plantel_destino') IS NOT NULL
                    AND COL_LENGTH(N'dbo.lugar',N'entidad_federativa') IS NOT NULL
                    AND COL_LENGTH(N'dbo.lugar',N'municipio') IS NOT NULL
                    AND COL_LENGTH(N'dbo.lugar',N'institucion') IS NOT NULL
                    AND COL_LENGTH(N'dbo.lugar',N'enlace_mapa') IS NOT NULL
                    THEN 1 ELSE 0 END
                """,Integer.class);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return listo==null||listo!=1;
        }catch(RuntimeException ex){throw ex;}
    }
    // [BÁSICO] Función/método faltaMigracionSesiones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado faltaMigracionSesiones; se reutiliza en las instrucciones siguientes.
    private boolean faltaMigracionSesiones(String key){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return "grupos".equals(key)&&!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT CASE WHEN COL_LENGTH(N'dbo.grupo',N'sesion_conjunta') IS NOT NULL AND OBJECT_ID(N'dbo.TR_sgcc_sesion_conjunta_ui1324',N'TR') IS NOT NULL THEN 1 ELSE 0 END",Integer.class));
    }
    // [BÁSICO] Función/método avisoMigracionSesiones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private static ResponseEntity<?> avisoMigracionSesiones(){return ResponseEntity.status(409).body(Map.of("mensaje","Aplica primero database/42_SGAE_BD_UI13_24_SESIONES_CONJUNTAS.sql sobre SGCC_BD."));}
    // [BÁSICO] Función/método avisoMigracionV209: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private static ResponseEntity<?> avisoMigracionV209(){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(409).body(Map.of("mensaje",
            "Este módulo requiere la migración 04 de SGAE V20.9. Haz un respaldo y aplícala primero en SGCC_QA; el resto del sistema sigue disponible."));
    }
    // [BÁSICO] Función/método obtener: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado obtener; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos…
    public ResponseEntity<?> obtener(String key,int id,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        Recurso r=recurso(key);if(r==null)return invalido("Apartado no disponible");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(requiereMigracionV209(key,false))return avisoMigracionV209();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(faltaMigracionSesiones(key))return avisoMigracionSesiones();
        // [BÁSICO] Prepara un valor llamado fila; se reutiliza en las instrucciones siguientes.
        Map<String,Object> fila=repo.obtener(r,id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return fila==null?ResponseEntity.status(404).body(Map.of("mensaje","Registro no encontrado"))
            :ResponseEntity.ok(fila);
    }

    // [BÁSICO] Función/método sincronizarDocenteGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado sincronizarDocenteGrupo; se reutiliza en las instrucciones siguientes.
    private void sincronizarDocenteGrupo(Map<String,Object> vals,Integer grupoId){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!vals.containsKey("id_empleado"))return;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object idEmpleado=vals.get("id_empleado");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(idEmpleado==null){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(grupoId!=null){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado actual; se reuti…
                Integer actual=jdbc.query("SELECT id_empleado FROM dbo.grupo WHERE id_grupo=?",
                    // [BÁSICO] Prepara un valor llamado rs; se reutiliza en las instrucciones siguientes.
                    rs->rs.next()?(Integer)rs.getObject(1):null,grupoId);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(actual!=null)vals.put("docente_texto",null);
            }
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado docente; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> docente=jdbc.queryForList("""
            SELECT nombres,primerApellido,segundoApellido,EstadoEmpleado
            FROM dbo.empleado WHERE id_empleado=?
        """,idEmpleado);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(docente.isEmpty()||!"Activo".equals(String.valueOf(docente.get(0).get("EstadoEmpleado"))))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Selecciona un docente activo del catálogo.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        Object actualDoc=grupoId==null?null:jdbc.query("SELECT id_empleado FROM dbo.grupo WHERE id_grupo=?",rs->rs.next()?rs.getObject(1):null,grupoId);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(actualDoc==null||!String.valueOf(actualDoc).equals(String.valueOf(idEmpleado))){
            // [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes.
            String motivo=motivoDocenteNoAsignable(idEmpleado);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(motivo!=null)throw new IllegalArgumentException(motivo);
        }
        // [BÁSICO] Prepara un valor llamado persona; se reutiliza en las instrucciones siguientes.
        Map<String,Object> persona=docente.get(0);
        // [BÁSICO] Prepara un valor llamado texto; se reutiliza en las instrucciones siguientes.
        String texto=java.util.stream.Stream.of(persona.get("nombres"),persona.get("primerApellido"),persona.get("segundoApellido"))
            .filter(x->x!=null&&!String.valueOf(x).isBlank()).map(String::valueOf)
            .collect(java.util.stream.Collectors.joining(" "));
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        ValidacionesEntrada.validar("grupo","docente_texto",texto);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        vals.put("docente_texto",texto);
    }
    // [BÁSICO] Función/método validarHorarioGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validarHorarioGrupo; se reutiliza en las instrucciones siguientes.
    private String validarHorarioGrupo(Map<String,Object> vals,Integer grupoId){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado actual; se reutiliza en las instrucciones siguientes.
        Map<String,Object> actual=grupoId==null?Map.of():jdbc.queryForList(
            "SELECT horario_texto,id_periodo,id_lugar,id_empleado,estado_grupo,horas_por_dia,tipo_grupo,id_actividad,cupo_maximo,sesion_conjunta FROM dbo.grupo WHERE id_grupo=?",grupoId)
            .stream().findFirst().orElse(Map.of());
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object horasDia=vals.get("horas_por_dia");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(horasDia!=null&&!String.valueOf(horasDia).isBlank()
           &&!HorarioSemanal.mismoValor(horasDia,actual.get("horas_por_dia"))){
            // [BÁSICO] Prepara un valor llamado h; se reutiliza en las instrucciones siguientes.
            int h;
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            try{h=Integer.parseInt(String.valueOf(horasDia).trim());}
            catch(NumberFormatException e){throw new IllegalArgumentException("Horas por día: escribe un número entero de horas");}
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(h<1||h>8)throw new IllegalArgumentException("Horas por día: permitido de 1 a 8 horas");
        }
        // [BÁSICO] Prepara un valor llamado horario; se reutiliza en las instrucciones siguientes.
        String horario=vals.containsKey("horario_texto")
            ?(vals.get("horario_texto")==null?null:String.valueOf(vals.get("horario_texto")))
            :(String)actual.get("horario_texto");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(grupoId!=null && java.util.stream.Stream.of("horario_texto","id_lugar","id_empleado","horas_por_dia","sesion_conjunta")
            .anyMatch(k->vals.containsKey(k)&&!HorarioSemanal.mismoValor(vals.get(k),actual.get(k)))) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado editable; se reutiliza en las instrucciones siguientes.
            Integer editable=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
                WHERE g.id_grupo=? AND g.estado_grupo IN(N'Activo',N'Planeacion') AND p.periodo_actual=1 AND p.periodo_activo=1
                  AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)>=?
                """,Integer.class,grupoId,java.sql.Date.valueOf(diaCampus()));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!Integer.valueOf(1).equals(editable))throw new IllegalArgumentException("Grupo histórico o cerrado: requiere rectificación autorizada.");
        }
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object estadoEfectivo=vals.getOrDefault("estado_grupo",actual.get("estado_grupo"));
        // [BÁSICO] Prepara un valor llamado activar; se reutiliza en las instrucciones siguientes.
        boolean activar="Activo".equals(estadoEfectivo)&&!"Activo".equals(actual.get("estado_grupo"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if("Activo".equals(estadoEfectivo)&&!activar&&List.of("id_empleado","id_lugar","horas_por_dia","horario_texto").stream().anyMatch(k->vals.containsKey(k)&&!HorarioSemanal.mismoValor(vals.get(k),actual.get(k))&&(vals.get(k)==null||String.valueOf(vals.get(k)).isBlank())))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Un grupo activo requiere docente, lugar, horas por día y horario semanal.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(activar){
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object periodo=vals.getOrDefault("id_periodo",actual.get("id_periodo"));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(periodo==null||!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1 AND periodo_activo=1 AND fecha_fin>=?",Integer.class,periodo,java.sql.Date.valueOf(diaCampus()))))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Solo se puede activar un grupo del periodo vigente.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(grupoId!=null && !Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE g.id_grupo=? AND g.estado_grupo IN(N'Activo',N'Planeacion',N'Inactivo') AND p.periodo_actual=1 AND p.periodo_activo=1 AND COALESCE(g.fecha_fin,p.fecha_fin)>=?",Integer.class,grupoId,java.sql.Date.valueOf(diaCampus()))))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Grupo histórico o cerrado: requiere rectificación autorizada.");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object docente=vals.getOrDefault("id_empleado",actual.get("id_empleado"));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object lugar=vals.getOrDefault("id_lugar",actual.get("id_lugar"));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object horas=vals.getOrDefault("horas_por_dia",actual.get("horas_por_dia"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(docente==null||lugar==null||horas==null||horario==null||horario.isBlank())
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Para activar el grupo completa docente, lugar, horas por día y horario semanal.");
            // [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes.
            String motivo=motivoDocenteNoAsignable(docente);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(motivo!=null)throw new IllegalArgumentException(motivo);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.lugar WHERE id_lugar=? AND lugar_activo=1 AND COALESCE(ambito_espacio,N'Interno')=N'Interno'",Integer.class,lugar)))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Selecciona un lugar interno activo para activar el grupo.");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(horario==null||horario.isBlank()){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(grupoId!=null&&vals.containsKey("horario_texto")&&!Objects.equals(actual.get("horario_texto"),horario))ProgramacionService.validarEdicionHabitual(jdbc,grupoId,horario,null,null);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return "Planeacion".equals(estadoEfectivo)?"Grupo guardado en Planeación; falta definir el horario.":null;
        }
        // [BÁSICO] Prepara un valor llamado horarioNuevo; se reutiliza en las instrucciones siguientes.
        boolean horarioNuevo=grupoId==null||!java.util.Objects.equals(actual.get("horario_texto"),horario);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(activar||horarioNuevo||vals.containsKey("tipo_grupo")&&!Objects.equals(actual.get("tipo_grupo"),vals.get("tipo_grupo")))HorarioSemanal.validar(horario,"Selectivo".equals(vals.getOrDefault("tipo_grupo",actual.get("tipo_grupo"))));  
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (activar || horarioNuevo || (horasDia != null && !String.valueOf(horasDia).isBlank()
                && !HorarioSemanal.mismoValor(horasDia,actual.get("horas_por_dia")))) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object limite = horasDia == null ? actual.get("horas_por_dia") : horasDia;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if (limite != null && !String.valueOf(limite).isBlank()) {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                try {
                    // [BÁSICO] Prepara un valor llamado horas; se reutiliza en las instrucciones siguientes.
                    int horas = new java.math.BigDecimal(String.valueOf(limite)).intValueExact();
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    HorarioSemanal.validarHorasPorDia(horario,horas);
                } catch (ArithmeticException | NumberFormatException ex) {
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException("Horas por día: solo se permiten enteros de 1 a 8.",ex);
                }
            }
        }
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object periodo=vals.containsKey("id_periodo")?vals.get("id_periodo"):actual.get("id_periodo");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object lugar=vals.containsKey("id_lugar")?vals.get("id_lugar"):actual.get("id_lugar");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object docente=vals.containsKey("id_empleado")?vals.get("id_empleado"):actual.get("id_empleado");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object estado=vals.containsKey("estado_grupo")?vals.get("estado_grupo"):actual.get("estado_grupo");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(periodo==null||Set.of("Inactivo","Cancelado","Cerrado","Concluido").contains(String.valueOf(estado)))return null;
        // [BÁSICO] Prepara un valor llamado cambioRelevante; se reutiliza en las instrucciones siguientes.
        boolean cambioRelevante=horarioNuevo||vals.containsKey("tipo_grupo")&&!Objects.equals(actual.get("tipo_grupo"),vals.get("tipo_grupo"))||!java.util.Objects.equals(actual.get("estado_grupo"),estado)||!java.util.Objects.equals(String.valueOf(actual.get("id_lugar")),String.valueOf(lugar))
            ||!java.util.Objects.equals(String.valueOf(actual.get("id_empleado")),String.valueOf(docente))
            ||!java.util.Objects.equals(String.valueOf(actual.get("id_periodo")),String.valueOf(periodo));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        cambioRelevante |= List.of("sesion_conjunta","id_actividad","cupo_maximo").stream().anyMatch(k->vals.containsKey(k)&&!HorarioSemanal.mismoValor(vals.get(k),actual.get(k)));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!cambioRelevante && !"Planeacion".equals(estado))return null;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        ProgramacionService.validarEdicionHabitual(jdbc,grupoId,horario,lugar,docente);
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Prepara un valor llamado contexto; se reutiliza en las instrucciones siguientes.
            Map<String,Object> contexto=new java.util.HashMap<>(jdbc.queryForMap(HorarioSemanal.SQL_CONTEXTO,lugar,vals.getOrDefault("id_actividad",actual.get("id_actividad"))));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            contexto.put("cupo_maximo",vals.getOrDefault("cupo_maximo",actual.get("cupo_maximo")));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            contexto.put("sesion_conjunta",vals.getOrDefault("sesion_conjunta",actual.get("sesion_conjunta")));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            HorarioSemanal.validarChoques(horario,lugar,docente,contexto,
                jdbc.queryForList(HorarioSemanal.SQL_GRUPOS_VIGENTES,periodo,grupoId==null?0:grupoId,lugar,lugar,docente,docente));
        } catch(IllegalArgumentException conflicto) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(!"Planeacion".equals(estado)||"Activo".equals(actual.get("estado_grupo")))throw conflicto;
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return "Guardado en Planeación, sin publicar. Advertencia: "+conflicto.getMessage();
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if("Planeacion".equals(estado)&&(docente==null||lugar==null))return "Guardado en Planeación; falta asignar docente o lugar.";
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return null;
    }
    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado listar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o…
    public ResponseEntity<?> listar(String key,HttpSession s){return listar(key,false,s);}
    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado listar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o…
    public ResponseEntity<?> listar(String key,boolean soloActual,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        Recurso r=recurso(key);if(r==null)return invalido("Apartado no disponible");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(requiereMigracionV209(key,false))return avisoMigracionV209();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(faltaMigracionSesiones(key))return avisoMigracionSesiones();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(repo.listar(r,soloActual));
    }
    // [BÁSICO] Función/método listarLugaresPorAmbito: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado listarLugaresPorAmbito; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir e…
    public ResponseEntity<?> listarLugaresPorAmbito(String ambito, HttpSession sesion) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!jefe(sesion)) return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!"Interno".equals(ambito) && !"Externo".equals(ambito))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("El ámbito debe ser Interno o Externo.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (requiereMigracionV209("lugares",false)) return avisoMigracionV209();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(repo.listarLugaresPorAmbito(ambito));
    }

    // [BÁSICO] Función/método listarEstudiantesPagina: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado listarEstudiantesPagina; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir…
    public ResponseEntity<?> listarEstudiantesPagina(int pagina, int limite, String buscar, HttpSession sesion) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!jefe(sesion)) return forbidden();
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok(repo.listarEstudiantesPagina(pagina,limite,buscar));
        } catch(IllegalArgumentException error) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido(error.getMessage());
        }
    }

    // [BÁSICO] Función/método reenviarInvitacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado reenviarInvitacion; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en valida…
    public ResponseEntity<?> reenviarInvitacion(int id, HttpSession sesion){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!jefe(sesion))return forbidden();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        invitaciones.reenviar(id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Se reenviaron códigos nuevos de correo y SMS. Los anteriores quedaron invalidados."));
    }

    // [BÁSICO] Función/método asignarNombreGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado asignarNombreGrupo; se reutiliza en las instrucciones siguientes.
    private void asignarNombreGrupo(Map<String,Object> vals,Integer id){
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado anterior; se reutiliza en las instrucciones siguientes.
        Map<String,Object> anterior=id==null?Map.of():jdbc.queryForMap("SELECT id_actividad,id_periodo,tipo_grupo FROM dbo.grupo WHERE id_grupo=?",id);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object actividad=vals.getOrDefault("id_actividad",anterior.get("id_actividad"));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object periodo=vals.getOrDefault("id_periodo",anterior.get("id_periodo"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!(actividad instanceof Number a)||!(periodo instanceof Number p))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Selecciona actividad y periodo antes de asignar el grupo.");
        // [BÁSICO] Prepara un valor llamado tipo; se reutiliza en las instrucciones siguientes.
        String tipo=String.valueOf(vals.getOrDefault("tipo_grupo",anterior.getOrDefault("tipo_grupo","Extraescolar")));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!Set.of("Extraescolar","Selectivo").contains(tipo))throw new IllegalArgumentException("Selecciona un tipo de grupo válido.");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        vals.put("nombre_grupo",sgae.modulos.actividades.AsignacionNombreGrupo.asignar(jdbc,a.intValue(),p.intValue(),tipo,id));
    }
    // [BÁSICO] Función/método nombresGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado nombresGrupo; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión…
    public ResponseEntity<?> nombresGrupo(int actividad,int periodo,String tipo,Integer excluir,HttpSession sesion){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(!jefe(sesion))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(actividad<=0||periodo<=0||!Set.of("Extraescolar","Selectivo").contains(tipo))return invalido("Selecciona actividad, periodo y tipo.");
        // [BÁSICO] Prepara un valor llamado usados; se reutiliza en las instrucciones siguientes.
        var usados=sgae.modulos.actividades.AsignacionNombreGrupo.usados(jdbc,actividad,periodo,tipo,excluir);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado ocupados; se reutiliza en las instrucciones siguientes.
        var ocupados=usados.stream().map(sgae.modulos.actividades.NombresGrupo::normalizar).toList();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado libres; se reutiliza en las instrucciones siguientes.
        var libres=sgae.modulos.actividades.NombresGrupo.OPCIONES.stream().filter(n->!ocupados.contains(n)).toList();
        // [BÁSICO] Prepara un valor llamado nombre; se reutiliza en las instrucciones siguientes.
        String nombre=libres.isEmpty()?"":libres.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(excluir!=null){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado filas; se reutil…
            var filas=jdbc.queryForList("SELECT nombre_grupo FROM dbo.grupo WHERE id_grupo=? AND id_actividad=? AND id_periodo=? AND tipo_grupo=?",excluir,actividad,periodo,tipo);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!filas.isEmpty())nombre=String.valueOf(filas.get(0).get("nombre_grupo"));
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("disponibles",libres,"automatico",nombre));
    }
    // [BÁSICO] Función/método crear: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> crear(String key,Map<String,Object> body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        Recurso r=recurso(key);if(r==null||!editable(r))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(requiereMigracionV209(key,true))return avisoMigracionV209();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(faltaMigracionSesiones(key))return avisoMigracionSesiones();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if("movimientos".equals(key)){try{return movimiento(body,s);}catch(IllegalArgumentException e){return invalidoConRollback(e.getMessage());}}
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Prepara un valor llamado detalleInventario; se reutiliza en las instrucciones siguientes.
            Map<String,Object> detalleInventario = "inventario".equals(key)
                ? inventarioAmpliado.extraerDetalle(body,true) : Map.of();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(Set.of("grupos","periodos").contains(key))BloqueoHorario.bloquearCambios(jdbc);
            // [BÁSICO] Prepara un valor llamado vals; se reutiliza en las instrucciones siguientes.
            Map<String,Object> vals=datos(r,body,true);
            // [BÁSICO] Prepara un valor llamado avisoGrupo; se reutiliza en las instrucciones siguientes.
            String avisoGrupo=null;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("grupos".equals(key)){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.putIfAbsent("estado_grupo","Planeacion");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.putIfAbsent("sesion_conjunta",false);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                asignarNombreGrupo(vals,null);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                sincronizarDocenteGrupo(vals,null);avisoGrupo=validarHorarioGrupo(vals,null);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("usuarios".equals(key)&&rolAdmin(vals.get("id_rol")))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("El Jefe de Departamento no administra el rol técnico Administrador");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("validaciones".equals(key)) {
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.put("id_usuario",uid(s));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                if(!Set.of("Validada","Rechazada").contains(String.valueOf(vals.get("resultado"))))return invalido("Selecciona Validada o Rechazada para registrar el dictamen.");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                bloquearExpedienteAcademico(vals.get("id_inscripcion"));
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE i.id_inscripcion=? AND i.estado_inscripcion IN(N'Pendiente',N'Inscrito',N'Activo') AND COALESCE(i.estado_admision,N'Pendiente')=N'Pendiente' AND p.periodo_actual=1 AND p.periodo_activo=1",Integer.class,vals.get("id_inscripcion"))))return invalido("La inscripción no admite validación ordinaria; requiere rectificación institucional.");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if("Validada".equals(vals.get("resultado"))) {
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado pendiente; se re…
                    Integer pendiente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante WHERE i.id_inscripcion=? AND (e.numero_control LIKE N'REG-%' OR e.situacion_registro IN(N'Pendiente de validación',N'Requiere revisión'))",Integer.class,vals.get("id_inscripcion"));
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    if(pendiente!=null && pendiente>0) return invalido("Primero confirma la identidad institucional del estudiante.");
                }
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("reportes".equals(key)){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                vals.put("id_usuario_genero",uid(s));
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("constancias".equals(key))vals.put("id_usuario_genero",uid(s));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("inscripciones".equals(key))vals.put("id_usuario_registro",uid(s));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("asistencias".equals(key))vals.put("id_usuario_registro",uid(s));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("calificaciones".equals(key))vals.put("id_usuario_registro",uid(s));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("constancias".equals(key))bloquearEstudianteConstancia(vals.get("id_estudiante"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            ResponseEntity<?> validation=reglas(r,vals,true,null);if(validation!=null)return validation;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(vals.isEmpty())return invalido("No hay campos para guardar");
            // [BÁSICO] Prepara un valor llamado existenciaInicial; se reutiliza en las instrucciones siguientes.
            Integer existenciaInicial = null;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if ("inventario".equals(key)) {
                // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                existenciaInicial = (Integer) vals.remove("existencia_inicial");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (existenciaInicial == null)
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException("Debes indicar existencias iniciales (0 o más).");
            }
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Number id;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("validaciones".equals(key)){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado previas; se reut…
                var previas=jdbc.queryForList("SELECT id_validacion,resultado,id_usuario,fecha_validacion,observaciones FROM dbo.validacion_departamento WITH(UPDLOCK,HOLDLOCK) WHERE id_inscripcion=?",vals.get("id_inscripcion"));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(previas.isEmpty()) id=repo.crear(r,vals);
                else {
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    if(previas.size()!=1||!"Pendiente".equals(previas.getFirst().get("resultado")))return invalido("Ya existe un dictamen definitivo o contradictorio; solicita revisión.");
                    // [BÁSICO] Prepara un valor llamado previo; se reutiliza en las instrucciones siguientes.
                    var previo=previas.getFirst();id=(Number)previo.get("id_validacion");
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    audit(s,"RESOLVER_DICTAMEN_PENDIENTE",r,id,"Dictamen anterior: "+previo);
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                    if(jdbc.update("UPDATE dbo.validacion_departamento SET resultado=?,id_usuario=?,fecha_validacion=SYSDATETIME(),observaciones=? WHERE id_validacion=? AND resultado=N'Pendiente'",vals.get("resultado"),uid(s),vals.get("observaciones"),id)!=1)throw new IllegalStateException("El dictamen cambió durante la revisión.");
                }
            } else id=repo.crear(r,vals);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("eventos".equals(key))eventosProgramados.avisarNuevoEvento(id.intValue());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if ("inventario".equals(key)) inventarioAmpliado.guardarDetalle(id.intValue(), detalleInventario);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if ("inventario".equals(key) && existenciaInicial > 0) {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado actualizado; se reutiliza en las instrucciones siguientes.
                int actualizado = jdbc.update("""
                    UPDATE dbo.inventario_articulo SET existencia=existencia+?
                    WHERE id_articulo=? AND existencia=0
                """, existenciaInicial, id.intValue());
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (actualizado != 1)
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalStateException("No se pudo inicializar el inventario del artículo");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
                Number movimientoInicial = jdbc.queryForObject("""
                    SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                    INSERT INTO dbo.inventario_movimiento(id_articulo,tipo_movimiento,cantidad,motivo,id_usuario)
                    OUTPUT INSERTED.id_movimiento INTO @nuevos VALUES(?,?,?,?,?);
                    SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                """, Number.class, id.intValue(), "Entrada", existenciaInicial,
                    "Existencias iniciales al registrar el artículo", uid(s));
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                audit(s, "MOVIMIENTO_INVENTARIO_INICIAL", RECURSOS.get("movimientos"), movimientoInicial,
                    "Artículo " + id + ": cantidad inicial " + existenciaInicial);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("periodos".equals(key)&&Boolean.TRUE.equals(vals.get("periodo_actual")))
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                jdbc.update("UPDATE dbo.periodo SET periodo_actual=0 WHERE id_periodo<>?",id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("inscripciones".equals(key)){
                // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                recontarGrupo((Integer) vals.get("id_grupo"));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if("Validada".equals(vals.get("estado_admision")))
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                    jdbc.update("UPDATE dbo.inscripcion SET fecha_validacion=SYSDATETIME(),id_usuario_validacion=? WHERE id_inscripcion=?",uid(s),id);
            }
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            audit(s,"CREAR",r,id,"Campos: "+String.join(", ",vals.keySet()));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            InvitacionExcepcionalService.Resultado invitacion=null;
            // [BÁSICO] Prepara un valor llamado credencial; se reutiliza en las instrucciones siguientes.
            Map<String,Object> credencial=null;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("alumnos".equals(key)){
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                Object sem=vals.get("semestre_actual");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(!(sem instanceof Number n)||n.intValue()<2||n.intValue()>12||!"Activo".equals(vals.get("situacion_registro"))||vals.get("id_carrera")==null||vals.get("id_turno")==null||vals.get("id_periodo_ingreso")==null)
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException("El registro excepcional requiere semestre 2 a 12, carrera, turno, periodo de ingreso y expediente activo. Nuevo ingreso utiliza el padrón.");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                credencial=credenciales.emitir(id.intValue(),uid(s));
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("inscripciones".equals(key) && vals.get("id_estudiante") instanceof Number est){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado semestre; se reu…
                Integer semestre=jdbc.queryForObject("SELECT semestre_actual FROM dbo.estudiante WHERE id_estudiante=?",Integer.class,est.intValue());
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(semestre!=null&&semestre>1)credencial=credenciales.emitir(est.intValue(),uid(s));
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("validaciones".equals(key)){
                // [BÁSICO] Prepara un valor llamado resultado; se reutiliza en las instrucciones siguientes.
                String resultado=(String)vals.get("resultado");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
                jdbc.update("""
                    UPDATE dbo.inscripcion SET estado_admision=?,fecha_validacion=SYSDATETIME(),
                        id_usuario_validacion=?,estado_inscripcion=CASE WHEN ?=N'Rechazada' THEN N'Rechazada'
                            WHEN ?=N'Validada' AND estado_inscripcion=N'Pendiente' AND EXISTS(SELECT 1 FROM dbo.grupo g WHERE g.id_grupo=inscripcion.id_grupo AND g.tipo_grupo=N'Selectivo') THEN N'Inscrito'
                            ELSE estado_inscripcion END
                    WHERE id_inscripcion=?
                """,resultado,uid(s),resultado,resultado,vals.get("id_inscripcion"));
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado grupo; se reutil…
                Integer grupo=jdbc.query("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",rs->rs.next()?rs.getInt(1):null,vals.get("id_inscripcion"));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(grupo!=null)recontarGrupo(grupo);
            }
            // [BÁSICO] Prepara un valor llamado respuesta; se reutiliza en las instrucciones siguientes.
            Map<String,Object> respuesta=new LinkedHashMap<>();
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            respuesta.put("mensaje","Registro guardado en SQL Server");respuesta.put("id",id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(avisoGrupo!=null)respuesta.put("advertencia",avisoGrupo);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(invitacion!=null)respuesta.put("invitacion",invitacion);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(credencial!=null)respuesta.put("credencial",credencial);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(201).header("Cache-Control","no-store").body(respuesta);
        }catch(IllegalArgumentException e){return invalidoConRollback(e.getMessage());}
    }
    // [BÁSICO] Función/método modificar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> modificar(String key,int id,Map<String,Object> body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        Recurso r=recurso(key);if(r==null||!editable(r)||Set.of("movimientos","validaciones").contains(key))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(requiereMigracionV209(key,true))return avisoMigracionV209();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(faltaMigracionSesiones(key))return avisoMigracionSesiones();
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if ("inventario".equals(key) && body != null && body.containsKey("existencia_inicial"))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("Para cambiar existencias registra una Entrada o Salida.");
            // [BÁSICO] Prepara un valor llamado detalleInventario; se reutiliza en las instrucciones siguientes.
            Map<String,Object> detalleInventario = "inventario".equals(key)
                ? inventarioAmpliado.extraerDetalle(body,false) : Map.of();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if ("alumnos".equals(key)) {
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado filas; se reutil…
                var filas = jdbc.queryForList("SELECT numero_control,id_usuario,situacion_registro FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                if(filas.isEmpty()) return ResponseEntity.status(404).body(Map.of("mensaje","No existe el estudiante."));
                // [BÁSICO] Prepara un valor llamado actual; se reutiliza en las instrucciones siguientes.
                var actual = filas.get(0);
                // [BÁSICO] Prepara un valor llamado matricula; se reutiliza en las instrucciones siguientes.
                String matricula = String.valueOf(actual.get("numero_control"));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(body!=null && body.containsKey("numero_control")) {
                    // [BÁSICO] Prepara un valor llamado solicitada; se reutiliza en las instrucciones siguientes.
                    String solicitada=String.valueOf(body.get("numero_control")).trim();
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                    if(solicitada.equals(matricula)) {
                        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                        body=new LinkedHashMap<>(body); body.remove("numero_control");
                    } else if(matricula.startsWith("REG-") || actual.get("id_usuario")!=null) {
                        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                        return invalido("No cambies una matrícula vinculada desde este formulario. Utiliza la conciliación de NoControl o solicita revisión institucional.");
                    }
                }
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(matricula.startsWith("REG-") && body!=null && "Activo".equals(body.get("situacion_registro")))
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return invalido("La cuenta provisional solo pasa a Activo mediante la conciliación institucional de NoControl.");
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(Set.of("grupos","periodos").contains(key))BloqueoHorario.bloquearCambios(jdbc);
            // [BÁSICO] Prepara un valor llamado vals; se reutiliza en las instrucciones siguientes.
            Map<String,Object> vals=datos(r,body,false);
            // [BÁSICO] Prepara un valor llamado avisoGrupo; se reutiliza en las instrucciones siguientes.
            String avisoGrupo=null;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("grupos".equals(key)&&!vals.keySet().equals(Set.of("cupo_liberado"))){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                asignarNombreGrupo(vals,id);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                sincronizarDocenteGrupo(vals,id);avisoGrupo=validarHorarioGrupo(vals,id);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("usuarios".equals(key)&&(esAdmin(id)||rolAdmin(vals.get("id_rol"))))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("Las cuentas y privilegios de Administrador se gestionan desde el rol técnico");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("generos".equals(key)&&vals.containsKey("codigo")){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado anterior; se reu…
                String anterior=jdbc.query("SELECT codigo FROM dbo.genero_catalogo WHERE id_genero_catalogo=?",
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    rs->rs.next()?rs.getString(1):null,id);
                // [BÁSICO] Prepara un valor llamado nuevo; se reutiliza en las instrucciones siguientes.
                String nuevo=String.valueOf(vals.get("codigo"));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(anterior!=null&&!anterior.equals(nuevo)){
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado usados; se reuti…
                    Integer usados=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WHERE id_genero=?",Integer.class,anterior);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    if(usados!=null&&usados>0)return invalido("Este código ya se usa en alumnos. Mantén el código y cambia solamente el nombre visible.");
                }
            }

            // [BÁSICO] Prepara un valor llamado grupoAnterior; se reutiliza en las instrucciones siguientes.
            Integer grupoAnterior=null;
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if("inscripciones".equals(key)) grupoAnterior=jdbc.query("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",rs->rs.next()?rs.getInt(1):null,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(vals.isEmpty())return invalido("No hay campos para actualizar");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if("usuarios".equals(key)&&id==uid(s)&&Boolean.FALSE.equals(vals.get("usuario_activo")))return invalido("No puedes desactivar tu propia cuenta");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("constancias".equals(key)){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_extraescolar WHERE id_constancia_historica=?",Integer.class,id)>0)return invalido("Constancia histórica vinculada a un crédito. Solicita revisión institucional.");
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                Object est=vals.get("id_estudiante");
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(est==null)est=jdbc.query("SELECT id_estudiante FROM dbo.constancia WHERE id_constancia=?",
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    rs->rs.next()?rs.getInt(1):null,id);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                bloquearEstudianteConstancia(est);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            ResponseEntity<?> validation=reglas(r,vals,false,id);if(validation!=null)return validation;
            // [BÁSICO] Prepara un valor llamado gruposBaja; se reutiliza en las instrucciones siguientes.
            List<Integer> gruposBaja=List.of();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("grupos".equals(key)&&"Inactivo".equals(vals.get("estado_grupo"))){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado actual; se reuti…
                String actual=jdbc.query("SELECT estado_grupo FROM dbo.grupo WHERE id_grupo=?",
                   // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                   rs->rs.next()?rs.getString(1):null,id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if("Activo".equals(actual))gruposBaja=List.of(id);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("actividades".equals(key)&&"Inactivo".equals(vals.get("estado_publicacion"))){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado actual; se reuti…
                String actual=jdbc.query("SELECT estado_publicacion FROM dbo.actividad WHERE id_actividad=?",
                       // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                       rs->rs.next()?rs.getString(1):null,id);
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if("Publicado".equals(actual))gruposBaja=jdbc.queryForList(
                    "SELECT id_grupo FROM dbo.grupo WHERE id_actividad=? AND estado_grupo=N'Activo'",Integer.class,id);
            }
            // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado horarioPrevio; se reutiliza en las instrucciones siguientes.
            Map<String,Object> horarioPrevio="grupos".equals(key)&&(vals.containsKey("horario_texto")||vals.containsKey("id_lugar"))?jdbc.queryForMap("SELECT horario_texto,id_lugar FROM dbo.grupo WHERE id_grupo=?",id):Map.of();
            // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado plazosPrevios; se reutiliza en las instrucciones siguientes.
            Map<String,Object> plazosPrevios="periodos".equals(key)?jdbc.queryForMap("SELECT fecha_cierre_inscripcion,fecha_limite_calificaciones FROM dbo.periodo WHERE id_periodo=?",id):Map.of();
            // [BÁSICO] Prepara un valor llamado changed; se reutiliza en las instrucciones siguientes.
            int changed=repo.modificar(r,id,vals);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(changed==0)return ResponseEntity.status(404).body(Map.of("mensaje","No existe el registro"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!horarioPrevio.isEmpty())ProgramacionService.avisarHabitual(jdbc,id,horarioPrevio);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("periodos".equals(key)){
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(vals.containsKey("fecha_cierre_inscripcion")&&!Objects.equals(fechaDia(vals.get("fecha_cierre_inscripcion")),fechaDia(plazosPrevios.get("fecha_cierre_inscripcion"))))
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                    jdbc.update("UPDATE g SET fecha_cierre_inscripcion=? FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE g.id_periodo=? AND p.periodo_actual=1 AND p.periodo_activo=1 AND g.estado_grupo IN(N'Activo',N'Planeacion') AND COALESCE(g.fecha_fin,p.fecha_fin)>=?",vals.get("fecha_cierre_inscripcion"),id,java.sql.Date.valueOf(diaCampus()));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(vals.containsKey("fecha_limite_calificaciones")&&!Objects.equals(fechaDia(vals.get("fecha_limite_calificaciones")),fechaDia(plazosPrevios.get("fecha_limite_calificaciones"))))
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                    jdbc.update("UPDATE g SET fecha_limite_calificaciones=? FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE g.id_periodo=? AND p.periodo_actual=1 AND p.periodo_activo=1 AND g.estado_grupo IN(N'Activo',N'Planeacion') ",vals.get("fecha_limite_calificaciones"),id);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("eventos".equals(key) && changed>0 &&
                (vals.containsKey("publico") || vals.containsKey("fecha_inicio")))
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                eventosProgramados.avisarNuevoEvento(id);
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            for(Integer gid:gruposBaja)avisos.avisarBajaGrupo(gid);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("inventario".equals(key)) inventarioAmpliado.guardarDetalle(id,detalleInventario);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("periodos".equals(key)&&Boolean.TRUE.equals(vals.get("periodo_actual")))
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                jdbc.update("UPDATE dbo.periodo SET periodo_actual=0 WHERE id_periodo<>?",id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("inscripciones".equals(key)){
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(grupoAnterior!=null)recontarGrupo(grupoAnterior);
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado nuevo; se reutil…
                Integer nuevo=jdbc.query("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",rs->rs.next()?rs.getInt(1):null,id);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(nuevo!=null&&!nuevo.equals(grupoAnterior))recontarGrupo(nuevo);
            }
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            audit(s,"MODIFICAR",r,id,"Campos: "+String.join(", ",vals.keySet()));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.ok(avisoGrupo==null?Map.of("mensaje","Cambios guardados en SQL Server"):Map.of("mensaje","Cambios guardados en SQL Server","advertencia",avisoGrupo));
        }catch(IllegalArgumentException e){return invalidoConRollback(e.getMessage());}
    }
    // [BÁSICO] Función/método desactivar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> desactivar(String key,int id,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        Recurso r=recurso(key);if(r==null||!editable(r)||r.softField()==null||!BAJA_MANUAL_PERMITIDA.contains(key))return invalido("Este apartado conserva sus registros y no admite bajas");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if("constancias".equals(key)&&jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_extraescolar WHERE id_constancia_historica=?",Integer.class,id)>0)return invalido("Constancia histórica vinculada a un crédito.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if("usuarios".equals(key)&&id==uid(s))return invalido("No puedes desactivar tu propia cuenta");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if("usuarios".equals(key)&&esAdmin(id))return invalido("La cuenta técnica del Administrador no puede ser desactivada por este rol");
        // [BÁSICO] Prepara un valor llamado notificarGrupo; se reutiliza en las instrucciones siguientes.
        boolean notificarGrupo=false;
        // [BÁSICO] Prepara un valor llamado gruposAviso; se reutiliza en las instrucciones siguientes.
        List<Integer> gruposAviso=List.of();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("grupos".equals(key)){
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            BloqueoHorario.bloquearCambios(jdbc);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado anterior; se reu…
            String anterior=jdbc.query("SELECT estado_grupo FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    rs->rs.next()?rs.getString(1):null,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(anterior==null)return ResponseEntity.status(404).body(Map.of("mensaje","Grupo inexistente"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!Set.of("Activo","Planeacion").contains(anterior))return invalido("Solo se pueden desactivar grupos activos o en planeación.");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            notificarGrupo="Activo".equalsIgnoreCase(anterior);
        } else if("actividades".equals(key)){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado anterior; se reu…
            String anterior=jdbc.query("SELECT estado_publicacion FROM dbo.actividad WHERE id_actividad=?",
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    rs->rs.next()?rs.getString(1):null,id);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if("Publicado".equalsIgnoreCase(anterior))gruposAviso=jdbc.queryForList(
                    "SELECT id_grupo FROM dbo.grupo WHERE id_actividad=? AND estado_grupo=N'Activo'",Integer.class,id);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if("inscripciones".equals(key))return invalido("Usa el formulario de inscripción para cancelar e indicar el motivo de baja.");
        // [BÁSICO] Prepara un valor llamado changed; se reutiliza en las instrucciones siguientes.
        int changed=repo.desactivar(r,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(changed==0)return ResponseEntity.status(404).body(Map.of("mensaje","Registro inexistente"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(notificarGrupo) avisos.avisarBajaGrupo(id);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(Integer gid:gruposAviso)avisos.avisarBajaGrupo(gid);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("inscripciones".equals(key)){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado gid; se reutiliz…
            Integer gid=jdbc.query("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",rs->rs.next()?rs.getInt(1):null,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(gid!=null)recontarGrupo(gid);
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        audit(s,"BAJA_LOGICA",r,id,"Desactivado; no se eliminaron referencias ni historial");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Baja lógica aplicada; historial conservado"));
    }
    // [BÁSICO] Función/método eliminarDefinitivo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> eliminarDefinitivo(String key,int id,
            // [BÁSICO] Prepara un valor llamado confirmacion; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            Map<String,String> confirmacion,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Recurso r=recurso(key);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(r==null||!eliminable(r))return invalido("El historial de este apartado está protegido y no admite eliminación definitiva");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(confirmacion==null||!"ELIMINAR".equals(confirmacion.get("confirmacion"))
                ||!String.valueOf(id).equals(confirmacion.get("id")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Se requiere escribir ELIMINAR y confirmar el ID exacto del registro");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("usuarios".equals(key)&&(id==uid(s)||esAdmin(id)))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("No se permite eliminar tu cuenta ni cuentas de Administrador");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("generos".equals(key)){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado usos; se reutiliza en las instrucciones siguientes.
            Integer usos=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.estudiante e JOIN dbo.genero_catalogo g ON g.codigo=e.id_genero
                WHERE g.id_genero_catalogo=?
            """,Integer.class,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(usos!=null&&usos>0)return ResponseEntity.status(409).body(Map.of("mensaje",
                "Este género está asignado a estudiantes. Para conservar sus datos, puedes darlo de baja, pero no eliminarlo."));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("periodos".equals(key)){
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            BloqueoHorario.bloquearCambios(jdbc);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado actual; se reuti…
            Integer actual=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1",Integer.class,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(actual!=null&&actual>0)return invalido("No se puede eliminar el periodo actual. Desmarca primero periodo_actual");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("actividades".equals(key)){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado grupos; se reuti…
            Integer grupos=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo WHERE id_actividad=?",Integer.class,id);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado constancias; se …
            Integer constancias=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.constancia WHERE id_actividad=?",Integer.class,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if((grupos!=null&&grupos>0)||(constancias!=null&&constancias>0))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(409).body(Map.of("mensaje",
                    "No se puede eliminar: tiene grupos o constancias relacionadas. Utiliza Dar de baja para ocultarla sin perder el historial."));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("grupos".equals(key)){
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            BloqueoHorario.bloquearCambios(jdbc);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
            Integer existe=jdbc.query("SELECT id_grupo FROM dbo.grupo WITH(XLOCK,HOLDLOCK) WHERE id_grupo=?",
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                rs->rs.next()?rs.getInt(1):null,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(existe==null)return ResponseEntity.status(404).body(Map.of("mensaje","Grupo inexistente"));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado inscritos; se re…
            Integer inscritos=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion WHERE id_grupo=?",Integer.class,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(inscritos!=null&&inscritos>0)return ResponseEntity.status(409).body(Map.of("mensaje",
                "El grupo tiene historial de inscripciones (incluidas canceladas o rechazadas). No se eliminó ni se desactivó. Usa Desactivar para conservar el historial."));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado deshabilitadas; …
            Integer deshabilitadas=jdbc.queryForObject("SELECT COUNT(*) FROM sys.foreign_keys WHERE referenced_object_id=OBJECT_ID(N'dbo.grupo') AND is_disabled=1",Integer.class);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(deshabilitadas!=null&&deshabilitadas>0)return ResponseEntity.status(409).body(Map.of("mensaje",
                "Hay relaciones del grupo deshabilitadas. Revisa la integridad de la base antes de eliminar."));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cascadas; se reutiliza en las instrucciones siguientes.
        Integer cascadas=jdbc.queryForObject("""
            SELECT COUNT(*) FROM sys.foreign_keys
            WHERE referenced_object_id=OBJECT_ID(?) AND delete_referential_action<>0
        """,Integer.class,tabla(r));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cascadas!=null&&cascadas>0)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","La tabla tiene relaciones con eliminación o modificación automática. Por seguridad se bloqueó el borrado físico; revisa las llaves foráneas en SSMS."));
        // [BÁSICO] Prepara un valor llamado grupo; se reutiliza en las instrucciones siguientes.
        Integer grupo=null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if("inscripciones".equals(key)) grupo=jdbc.query("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            rs->rs.next()?rs.getInt(1):null,id);
        // [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=repo.eliminar(r,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(n==0)return ResponseEntity.status(404).body(Map.of("mensaje","Registro inexistente"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("inscripciones".equals(key)&&grupo!=null)recontarGrupo(grupo);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        audit(s,"ELIMINAR_DEFINITIVO",r,id,"Eliminado físicamente de SQL Server por Jefe de Departamento, sin cascadas");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Registro #"+id+" eliminado definitivamente de SQL Server. Operación registrada en bitácora."));
    }
    // [BÁSICO] Función/método recontarGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado recontarGrupo; se reutiliza en las instrucciones siguientes.
    private void recontarGrupo(Integer gid){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(gid==null)return;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            UPDATE dbo.grupo SET lugares_reservados=(SELECT COUNT(*) FROM dbo.inscripcion
             WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada'))
            WHERE id_grupo=?
        """,gid,gid);
    }
    // [BÁSICO] Función/método movimiento: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado movimiento; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, pe…
    private ResponseEntity<?> movimiento(Map<String,Object> body,HttpSession s){
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Recurso r=RECURSOS.get("movimientos");
        // [BÁSICO] Prepara un valor llamado vals; se reutiliza en las instrucciones siguientes.
        Map<String,Object> vals=datos(r,body,true);
        // [BÁSICO] Prepara un valor llamado qty; se reutiliza en las instrucciones siguientes.
        BigDecimal qty=BigDecimal.valueOf(((Integer)vals.get("cantidad")).longValue());
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        int id=((Number)vals.get("id_articulo")).intValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=jdbc.update("""
            UPDATE dbo.inventario_articulo SET existencia=existencia+? WHERE id_articulo=?
            AND articulo_activo=1 AND existencia=FLOOR(existencia) AND existencia+?>=0
        """,qty.multiply("Salida".equals(vals.get("tipo_movimiento"))?BigDecimal.valueOf(-1):BigDecimal.ONE),id,
            qty.multiply("Salida".equals(vals.get("tipo_movimiento"))?BigDecimal.valueOf(-1):BigDecimal.ONE));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(n==0)return invalido("Artículo inexistente, inactivo, con saldo decimal antiguo o sin existencias suficientes");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        Number mov=jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.inventario_movimiento(id_articulo,tipo_movimiento,cantidad,motivo,id_usuario)
            OUTPUT INSERTED.id_movimiento INTO @nuevos VALUES(?,?,?,?,?);
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """,Number.class,id,vals.get("tipo_movimiento"),qty,vals.get("motivo"),uid(s));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        audit(s,"MOVIMIENTO_INVENTARIO",r,mov,"Artículo "+id+", "+vals.get("tipo_movimiento")+", cantidad "+qty);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(201).body(Map.of("mensaje","Movimiento registrado y existencias actualizadas","id",mov));
    }
    // [BÁSICO] Función/método yo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> yo(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado u; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> u=jdbc.queryForList("""
            SELECT u.id_usuario AS id,u.usuario_login AS usuario,r.nombre_rol AS rol,
                u.fecha_creacion AS creado,u.ultimo_acceso AS ultimoAcceso,u.requiere_cambio_contrasena AS requiereCambio,
                e.id_empleado AS empleadoId,e.nombres AS nombres,e.primerApellido AS paterno,
                e.segundoApellido AS materno,e.correoInstitucionalEmpleado AS correo,
                e.telefonoEmpleado AS telefono
            FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            LEFT JOIN dbo.empleado e ON e.id_usuario=u.id_usuario WHERE u.id_usuario=?
        """,uid(s));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(u.isEmpty()?Map.of():u.get(0));
    }
    // [BÁSICO] Función/método actualizarPerfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> actualizarPerfil(Map<String,String> body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Prepara un valor llamado nombre; se reutiliza en las instrucciones siguientes.
        String nombre=body==null?null:body.get("nombres");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(nombre==null||nombre.isBlank()||nombre.length()>100)return invalido("Nombre obligatorio (máximo 100 caracteres)");
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            ValidacionesEntrada.persona("nombres",nombre,100);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            ValidacionesEntrada.persona("primerApellido",limpiar(body.get("paterno")),80);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            ValidacionesEntrada.persona("segundoApellido",limpiar(body.get("materno")),80);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            ValidacionesEntrada.email("correo",limpiar(body.get("correo")),180);
            // [BÁSICO] Prepara un valor llamado tel; se reutiliza en las instrucciones siguientes.
            String tel=ValidacionesEntrada.telefono("telefono",limpiar(body.get("telefono")));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(tel!=null){Map<String,String> copia=new java.util.HashMap<>(body);copia.put("telefono",tel);body=copia;}
        }catch(IllegalArgumentException e){return invalido(e.getMessage());}
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado updated; se reutiliza en las instrucciones siguientes.
        int updated=jdbc.update("""
            UPDATE dbo.empleado SET nombres=?,primerApellido=?,segundoApellido=?,
                correoInstitucionalEmpleado=?,telefonoEmpleado=? WHERE id_usuario=?
        """,nombre.trim(),limpiar(body.get("paterno")),limpiar(body.get("materno")),limpiar(body.get("correo")),limpiar(body.get("telefono")),uid(s));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(updated==0){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.update("""
                INSERT INTO dbo.empleado(id_usuario,nombres,primerApellido,segundoApellido,
                  correoInstitucionalEmpleado,telefonoEmpleado,EstadoEmpleado)
                VALUES(?,?,?,?,?,?,N'Activo')
            """,uid(s),nombre.trim(),limpiar(body.get("paterno")),limpiar(body.get("materno")),limpiar(body.get("correo")),limpiar(body.get("telefono")));
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        audit(s,"ACTUALIZAR_PERFIL",RECURSOS.get("usuarios"),uid(s),"Perfil personal");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Perfil actualizado"));
    }
    // [BÁSICO] Función/método cambiarMiClave: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> cambiarMiClave(Map<String,String> body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(body==null)return invalido("Completa ambos campos de contraseña");
        // [BÁSICO] Prepara un valor llamado vieja; se reutiliza en las instrucciones siguientes.
        String vieja=body.get("actual"),nueva=body.get("nueva");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(nueva==null||nueva.length()<10||!sgae.comun.validacion.ClaveBcrypt.longitudAdmitida(nueva))return invalido("La nueva contraseña debe tener entre 10 caracteres como mínimo y 72 bytes UTF-8 como máximo");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!nueva.matches(".*[A-Za-z].*")||!nueva.matches(".*\\d.*"))return invalido("La nueva contraseña debe combinar letras y números");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(nueva.equals(vieja))return invalido("La nueva contraseña debe ser distinta de la actual");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado hash; se reutili…
        String hash=jdbc.queryForObject("SELECT contrasena_hash FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",String.class,uid(s));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(vieja==null||!encoder.matches(vieja,hash))return invalido("Contraseña actual incorrecta");
        // [BÁSICO] Prepara un valor llamado nuevoHash; se reutiliza en las instrucciones siguientes.
        String nuevoHash=encoder.encode(nueva);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.usuario SET contrasena_hash=?,requiere_cambio_contrasena=0 WHERE id_usuario=?",nuevoHash,uid(s));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?",uid(s));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado version; se reut…
        Integer version=jdbc.query("SELECT COALESCE(version_credencial,0) FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",rs->rs.next()?rs.getInt(1):null,uid(s));
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        org.springframework.transaction.support.TransactionSynchronizationManager.registerSynchronization(new org.springframework.transaction.support.TransactionSynchronization(){public void afterCommit(){try{sgae.comun.seguridad.CredencialesSesion.registrar(s,nuevoHash);s.setAttribute("credVersion",version==null?0:version);}catch(IllegalStateException ignored){}}});
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        audit(s,"CAMBIAR_MI_CLAVE",RECURSOS.get("usuarios"),uid(s),"Contraseña actualizada");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Contraseña actualizada"));
    }
    // [BÁSICO] Función/método limpiar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado limpiar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos…
    private String limpiar(String x){return x==null||x.isBlank()?null:x.trim();}

    // [BÁSICO] Función/método campoFisicoEnTabla: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado campoFisicoEnTabla; se reutiliza en las instrucciones siguientes.
    private boolean campoFisicoEnTabla(Recurso r, Campo f){
        // [BÁSICO] Prepara un valor llamado nombre; se reutiliza en las instrucciones siguientes.
        String nombre=f.name();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if ("contrasenaNueva".equals(nombre)) return false;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("inventario".equals(r.key()))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return !"existencia_inicial".equals(nombre)
                && !InventarioPrestamosService.CAMPOS_DETALLE.contains(nombre);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return true;
    }
    // [BÁSICO] Función/método diagnostico: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> diagnostico(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Prepara un valor llamado missing; se reutiliza en las instrucciones siguientes.
        List<String> missing=new ArrayList<>();
        // [BÁSICO] Prepara un valor llamado comprobaciones; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> comprobaciones=new ArrayList<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Recurso r:RECURSOS.values()){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado hasTable; se reutiliza en las instrucciones siguientes.
            Integer hasTable=jdbc.queryForObject("""
                SELECT COUNT(*) FROM sys.tables t JOIN sys.schemas sc ON sc.schema_id=t.schema_id
                WHERE sc.name=N'dbo' AND t.name=?
            """,Integer.class,r.table());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(hasTable==null||hasTable==0){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                missing.add("dbo."+r.table()+" (tabla)");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                comprobaciones.add(Map.of("modulo",r.key(),"estado","FALTA TABLA",
                    "detalle","No existe dbo."+r.table()+". Consulta LOCALIZAR_ERROR_208.sql para saber la migración."));
                // [BÁSICO] Instrucción continue: realiza el paso que aparece en esta línea dentro del bloque.
                continue;
            }
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado found; se reutiliza en las instrucciones siguientes.
            List<String> found=jdbc.queryForList("""
                SELECT c.name FROM sys.columns c WHERE c.object_id=OBJECT_ID(?)
            """,String.class,"dbo."+r.table());
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado names; se reutiliza en las instrucciones siguientes.
            Set<String> names=found.stream().map(x->x.toLowerCase(java.util.Locale.ROOT)).collect(Collectors.toSet());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!names.contains(r.pk().toLowerCase(java.util.Locale.ROOT)))missing.add(r.table()+"."+r.pk());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            for(Campo f:r.fields())if(campoFisicoEnTabla(r,f)&&!names.contains(f.name().toLowerCase(java.util.Locale.ROOT)))
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                missing.add(r.table()+"."+f.name());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(names.contains(r.pk().toLowerCase(java.util.Locale.ROOT))){
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                try{
                    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado cols; se reutiliza en las instrucciones siguientes.
                    String cols=r.fields().stream().filter(f->campoFisicoEnTabla(r,f))
                       .map(f->"["+f.name()+"]").collect(Collectors.joining(","));
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                    jdbc.queryForList("SELECT TOP (0) ["+r.pk()+"] "+(cols.isEmpty()?"":","+cols)+" FROM "+tabla(r));
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    comprobaciones.add(Map.of("modulo",r.key(),"estado","OK"));
                }catch(DataAccessException e){
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    comprobaciones.add(Map.of("modulo",r.key(),"estado","ERROR","detalle",diagnosticoError(e)));
                }
            }
        }
        // [BÁSICO] Prepara un valor llamado consultasEspeciales; se reutiliza en las instrucciones siguientes.
        Map<String,String> consultasEspeciales=new LinkedHashMap<>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        consultasEspeciales.put("inventarioDetalle",
            "SELECT TOP (0) id_articulo,tipo_articulo,tipo_baile,estilo_vestuario,"+
            "tipo_conjunto,numero_piezas,tipo_tablero,detalle_variante,tipo_otro "+
            "FROM dbo.inventario_detalle");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        consultasEspeciales.put("inventarioPrestamos",
            "SELECT TOP (0) id_prestamo,id_articulo,cantidad,prestatario,numero_control,"+
            "fecha_prestamo,fecha_prevista,fecha_devolucion,id_usuario_presta,"+
            "id_usuario_recibe,id_movimiento_salida,id_movimiento_entrada,cantidad_devuelta,cantidad_faltante "+
            "FROM dbo.inventario_prestamo");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        consultasEspeciales.put("inventarioSolicitudes",
            "SELECT TOP (0) id_solicitud,id_articulo,id_empleado,cantidad,estado_solicitud,id_prestamo "+
            "FROM dbo.inventario_solicitud_prestamo");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        consultasEspeciales.put("inventarioDevoluciones",
            "SELECT TOP (0) id_devolucion,id_prestamo,cantidad_devuelta,cantidad_faltante FROM dbo.inventario_devolucion");
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var extra:consultasEspeciales.entrySet()){
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try{
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
                jdbc.queryForList(extra.getValue());
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                comprobaciones.add(Map.of("modulo",extra.getKey(),"estado","OK"));
            }catch(DataAccessException e){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                comprobaciones.add(Map.of("modulo",extra.getKey(),"estado","ERROR",
                    "detalle",diagnosticoError(e)));
            }
        }
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var vista:VISTAS.entrySet()){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Maneja errores o controla la finalización…
            try{jdbc.queryForList("SELECT TOP (0) * FROM ("+vista.getValue()+") AS v");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                comprobaciones.add(Map.of("modulo",vista.getKey(),"estado","OK"));
            }catch(DataAccessException e){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                comprobaciones.add(Map.of("modulo",vista.getKey(),"estado","ERROR","detalle",diagnosticoError(e)));
            }
        }
        // [BÁSICO] Prepara un valor llamado fallos; se reutiliza en las instrucciones siguientes.
        boolean fallos=comprobaciones.stream().anyMatch(x->!"OK".equals(x.get("estado")));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return ResponseEntity.ok(Map.of("base",jdbc.queryForObject("SELECT DB_NAME()",String.class),
            "compatible",missing.isEmpty()&&!fallos,"faltantes",missing,"comprobaciones",comprobaciones));
    }
    // [BÁSICO] Función/método diagnosticoError: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado diagnosticoError; se reutiliza en las instrucciones siguientes.
    private String diagnosticoError(DataAccessException e){
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Throwable causa=e.getMostSpecificCause();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(causa instanceof java.sql.SQLException sql){
            // [BÁSICO] Prepara un valor llamado mensaje; se reutiliza en las instrucciones siguientes.
            String mensaje=sql.getMessage();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(mensaje!=null&&mensaje.length()>220)mensaje=mensaje.substring(0,220);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return "SQL "+sql.getErrorCode()+": "+(mensaje==null?"Error SQL":mensaje);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "Consulta incompatible con el esquema actual. Revisa el log Java";
    }
    // [BÁSICO] Función/método cancelarMiCuenta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> cancelarMiCuenta(Map<String,String> body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(body==null||!"CANCELAR".equals(body.get("confirmacion")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return invalido("Escribe CANCELAR para confirmar la baja de tu cuenta");
        // [BÁSICO] Prepara un valor llamado actual; se reutiliza en las instrucciones siguientes.
        String actual=body.get("actual");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.queryForList("SELECT id_rol FROM dbo.rol WITH(UPDLOCK,HOLDLOCK) WHERE nombre_rol IN(N'Administrador',N'Jefe de Departamento') ORDER BY id_rol");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado hash; se reutili…
        String hash=jdbc.queryForObject("SELECT contrasena_hash FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",String.class,uid(s));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(actual==null||!encoder.matches(actual,hash))return ResponseEntity.status(401).body(Map.of("mensaje","La contraseña actual es incorrecta"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado quedan; se reutiliza en las instrucciones siguientes.
        Integer quedan=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE r.nombre_rol=N'Jefe de Departamento' AND r.rol_activo=1 AND u.usuario_activo=1 AND u.id_usuario<>?
        """,Integer.class,uid(s));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(quedan==null||quedan<1)return invalido("No se puede cancelar la única cuenta activa de Jefe de Departamento");
        // [BÁSICO] Prepara un valor llamado userId; se reutiliza en las instrucciones siguientes.
        int userId=uid(s);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.usuario SET usuario_activo=0 WHERE id_usuario=?",userId);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        audit(s,"CANCELAR_CUENTA_PROPIA",RECURSOS.get("usuarios"),userId,"Baja voluntaria con confirmación de contraseña");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        s.invalidate();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Cuenta desactivada; historial conservado"));
    }
    // [BÁSICO] Función/método resumen: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> resumen(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Prepara un valor llamado result; se reutiliza en las instrucciones siguientes.
        Map<String,Object> result=new LinkedHashMap<>();
        // [BÁSICO] Prepara un valor llamado qs; se reutiliza en las instrucciones siguientes.
        Map<String,String> qs=new LinkedHashMap<>(Map.of(
          "alumnos","SELECT COUNT(*) FROM dbo.estudiante WHERE situacion_registro<>N'Baja'",
          "grupos","SELECT COUNT(*) FROM dbo.grupo WHERE estado_grupo NOT IN(N'Inactivo',N'Cancelado')",
          "inscripciones","SELECT COUNT(*) FROM dbo.inscripcion WHERE estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')",
          "constancias","SELECT COUNT(*) FROM dbo.constancia WHERE estado_constancia<>N'Cancelada'",
          "eventos","SELECT COUNT(*) FROM dbo.evento_departamento WHERE estado_evento<>N'Cancelado'",
          "articulos","SELECT COUNT(*) FROM dbo.inventario_articulo WHERE articulo_activo=1",
          "pendientes","SELECT COUNT(*) FROM dbo.inscripcion WHERE estado_inscripcion=N'Pendiente'",
          "periodos","SELECT COUNT(*) FROM dbo.periodo WHERE periodo_activo=1"
        ));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!inventarioHabilitado)qs.remove("articulos");
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        qs.put("padron","SELECT COUNT(*) FROM dbo.sgcc_padron_aspirante");
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        qs.put("padronActivado","SELECT COUNT(*) FROM dbo.sgcc_padron_aspirante p JOIN dbo.estudiante e ON e.id_estudiante=p.id_estudiante JOIN dbo.usuario u ON u.id_usuario=e.id_usuario WHERE u.usuario_activo=1");
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        qs.put("primerCredito","SELECT COUNT(*) FROM dbo.sgcc_credito_extraescolar WHERE numero=1");
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        qs.put("segundoCredito","SELECT COUNT(*) FROM dbo.sgcc_credito_extraescolar WHERE numero=2");
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        qs.put("inscripciones","SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE p.periodo_actual=1 AND i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')");
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        qs.put("pendientes","SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE p.periodo_actual=1 AND i.estado_inscripcion=N'Pendiente'");
        // [BÁSICO] Prepara un valor llamado errores; se reutiliza en las instrucciones siguientes.
        List<Map<String,String>> errores=new ArrayList<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var entry:qs.entrySet()){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            try{result.put(entry.getKey(),jdbc.queryForObject(entry.getValue(),Integer.class));}
            catch(DataAccessException ex){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                result.put(entry.getKey(),null);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                errores.add(Map.of("modulo",entry.getKey(),"detalle",diagnosticoError(ex)));
            }
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Maneja errores o controla la finalización…
        try{result.put("periodoActual",jdbc.queryForList("SELECT nombre_periodo FROM dbo.periodo WHERE periodo_actual=1 ORDER BY id_periodo DESC"));}
        catch(DataAccessException ex){
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            result.put("periodoActual",List.of());
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            errores.add(Map.of("modulo","periodoActual","detalle",diagnosticoError(ex)));
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        result.put("errores",errores);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(result);
    }
    // [BÁSICO] Prepara un valor llamado VISTAS; se reutiliza en las instrucciones siguientes.
    private static final Map<String,String> VISTAS=Map.of(
        "listas","""
            SELECT i.id_inscripcion AS id, e.numero_control AS matricula,
             CONCAT(e.nombreLegalEstudiante,N' ',COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',COALESCE(e.segundoApellidoLegalEstudiante,N'')) AS alumno,
             a.nombre_actividad AS actividad,g.nombre_grupo AS grupo,
             p.nombre_periodo AS periodo,i.estado_inscripcion AS estado,
             t.nombre_turno AS turno, g.id_grupo AS grupo_id,
             COALESCE(cat.nombre_categoria,N'Sin categoría') AS seccion
            FROM dbo.inscripcion i JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            LEFT JOIN dbo.turno t ON t.id_turno=g.id_turno
            LEFT JOIN dbo.categoria_actividad cat ON cat.id_categoria=a.id_categoria
            WHERE p.periodo_actual=1
            """,
        "porgrupo","""
            SELECT g.id_grupo AS id,a.nombre_actividad AS actividad,g.nombre_grupo AS grupo,
             p.nombre_periodo AS periodo,g.cupo_maximo AS cupo,
             (SELECT COUNT(*) FROM dbo.inscripcion i WHERE i.id_grupo=g.id_grupo
               AND i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')) AS inscritos,
             g.estado_grupo AS estado
            FROM dbo.grupo g JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
            WHERE p.periodo_actual=1
            """,
        "rendimiento","""
            SELECT i.id_inscripcion AS id,e.numero_control AS matricula,
             LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS alumno,
             a.nombre_actividad AS actividad,g.nombre_grupo AS grupo,
             c.calificacion AS calificacion,c.faltas_manual AS faltas, CASE WHEN COALESCE(c.cantidad,0)>1 THEN N'En revisión' ELSE N'Sin conflicto de duplicidad' END AS revision_calificacion,
             i.estado_inscripcion AS estado
            FROM dbo.inscripcion i JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            LEFT JOIN (SELECT id_inscripcion, CASE WHEN COUNT(*)=1 THEN MAX(calificacion) END AS calificacion, CASE WHEN COUNT(*)=1 THEN MAX(faltas_manual) END AS faltas_manual, COUNT(*) AS cantidad FROM dbo.calificacion GROUP BY id_inscripcion) c ON c.id_inscripcion=i.id_inscripcion
            """,
        "revisiones","""
            SELECT i.id_inscripcion AS id,e.numero_control AS matricula,
             LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS alumno,
             a.nombre_actividad AS actividad,g.nombre_grupo AS grupo,
             i.estado_inscripcion AS inscripcion,i.estado_admision AS admision,
             c.calificacion AS calificacion,c.faltas_manual AS faltas_manual, CASE WHEN COALESCE(c.cantidad,0)>1 THEN N'En revisión' ELSE N'Sin conflicto de duplicidad' END AS revision_calificacion,
             /* Mismo denominador que Secretaría y el portal docente: sesiones impartidas al GRUPO. */
             (SELECT CASE WHEN EXISTS(SELECT 1 FROM dbo.asistencia ax JOIN dbo.asistencia bx
                        ON ax.id_inscripcion=bx.id_inscripcion AND CAST(ax.fecha_clase AS date)=CAST(bx.fecha_clase AS date)
                        WHERE ax.id_inscripcion=i.id_inscripcion AND COALESCE(ax.estado_asistencia,N'')<>COALESCE(bx.estado_asistencia,N''))
                        OR COUNT(DISTINCT CAST(asi.fecha_clase AS date))=0 THEN CAST(NULL AS decimal(5,1))
               ELSE CAST(ROUND(100.0*(SELECT COUNT(DISTINCT CAST(p.fecha_clase AS date)) FROM dbo.asistencia p
                     WHERE p.id_inscripcion=i.id_inscripcion AND p.estado_asistencia=N'Presente')
                     /COUNT(DISTINCT CAST(asi.fecha_clase AS date)),0) AS decimal(5,1))
              END FROM dbo.asistencia asi JOIN dbo.inscripcion gi ON gi.id_inscripcion=asi.id_inscripcion
              WHERE gi.id_grupo=i.id_grupo) AS pct_asistencia
            FROM dbo.inscripcion i JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            LEFT JOIN (SELECT id_inscripcion, CASE WHEN COUNT(*)=1 THEN MAX(calificacion) END AS calificacion, CASE WHEN COUNT(*)=1 THEN MAX(faltas_manual) END AS faltas_manual, COUNT(*) AS cantidad FROM dbo.calificacion GROUP BY id_inscripcion) c ON c.id_inscripcion=i.id_inscripcion
            """
    );
    // UI11: la baja pertenece a la inscripción, NO al expediente ni a la cuenta.
    // [BÁSICO] Función/método filasEstudiantesGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado filasEstudiantesGrupo; se reutiliza en las instrucciones siguientes.
    private List<Map<String,Object>> filasEstudiantesGrupo(int id,boolean historial,boolean bloquear){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return jdbc.queryForList("""
            SELECT i.id_inscripcion AS id,e.id_estudiante AS id_estudiante,e.numero_control AS matricula,
              LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS alumno,
              i.estado_inscripcion AS estado,COALESCE(i.estado_admision,N'Sin validar') AS admision,
              i.motivo_baja,c.calificacion,c.faltas,
              CASE WHEN c.cantidad>1 THEN N'En revisión' ELSE N'Sin conflicto de duplicidad' END AS revision_calificacion,
              CASE WHEN i.estado_inscripcion IS NULL OR i.estado_inscripcion NOT IN(N'Inscrito',N'Activo',N'Pendiente')
                OR i.fecha_acreditacion IS NOT NULL OR i.id_usuario_acreditacion IS NOT NULL THEN N'Estado histórico o académico protegido'
              WHEN i.id_periodo<>g.id_periodo THEN N'Periodo inconsistente'
              WHEN p.periodo_actual<>1 OR p.periodo_activo<>1 OR p.fecha_fin<CAST(DATEADD(HOUR,-5,SYSUTCDATETIME()) AS date)
                OR g.fecha_fin<CAST(DATEADD(HOUR,-5,SYSUTCDATETIME()) AS date) THEN N'Periodo o grupo concluido; requiere revisión'
              WHEN EXISTS(SELECT 1 FROM dbo.asistencia t WITH(HOLDLOCK) WHERE t.id_inscripcion=i.id_inscripcion) THEN N'Tiene asistencias'
              WHEN c.cantidad>0 THEN N'Tiene calificaciones'
              WHEN EXISTS(SELECT 1 FROM dbo.calificacion_tarea t WITH(HOLDLOCK) WHERE t.id_inscripcion=i.id_inscripcion) THEN N'Tiene calificaciones de tareas'
              WHEN EXISTS(SELECT 1 FROM dbo.evaluacion_departamento t WITH(HOLDLOCK) WHERE t.id_inscripcion=i.id_inscripcion) THEN N'Tiene evaluaciones'
              WHEN EXISTS(SELECT 1 FROM dbo.validacion_departamento t WITH(HOLDLOCK) WHERE t.id_inscripcion=i.id_inscripcion) THEN N'Tiene dictámenes'
              WHEN EXISTS(SELECT 1 FROM dbo.sgcc_credito_evidencia t WITH(HOLDLOCK) WHERE t.id_inscripcion=i.id_inscripcion) THEN N'Tiene evidencia de crédito'
              WHEN EXISTS(SELECT 1 FROM dbo.constancia t WITH(HOLDLOCK) WHERE t.id_estudiante=i.id_estudiante AND t.id_actividad=g.id_actividad) THEN N'Tiene constancia'
              WHEN EXISTS(SELECT 1 FROM dbo.sgcc_revision_constancia_historica t WITH(HOLDLOCK) WHERE t.id_inscripcion=i.id_inscripcion) THEN N'Tiene revisión de constancia'
              WHEN EXISTS(SELECT 1 FROM dbo.solicitud_cambio t WITH(HOLDLOCK) WHERE t.id_inscripcion=i.id_inscripcion) THEN N'Tiene solicitudes de cambio'
              WHEN EXISTS(SELECT 1 FROM dbo.registro_abandono t WITH(HOLDLOCK) WHERE t.id_inscripcion=i.id_inscripcion) THEN N'Tiene historial de abandono'
              ELSE N'' END AS proteccion
            FROM dbo.inscripcion i %s JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
            OUTER APPLY (SELECT COUNT(*) AS cantidad,CASE WHEN COUNT(*)=1 THEN MAX(calificacion) END AS calificacion,
                CASE WHEN COUNT(*)=1 THEN MAX(faltas_manual) END AS faltas FROM dbo.calificacion WITH(HOLDLOCK) WHERE id_inscripcion=i.id_inscripcion) c
            WHERE i.id_grupo=? AND (?=1 OR i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada'))
            ORDER BY e.primerApellidoLegalEstudiante,e.nombreLegalEstudiante,i.id_inscripcion
            """.formatted(bloquear?"WITH(XLOCK,HOLDLOCK)":""),id,historial?1:0);
    }
    // [BÁSICO] Función/método inscritosPorGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado inscritosPorGrupo; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validaci…
    public ResponseEntity<?> inscritosPorGrupo(int id,boolean historial,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo WHERE id_grupo=?",Integer.class,id)))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(404).body(Map.of("mensaje","El grupo no existe."));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(filasEstudiantesGrupo(id,historial,false));
    }
    // [BÁSICO] Prepara un valor llamado ConfirmarBajaGrupo; se reutiliza en las instrucciones siguientes.
    public record ConfirmarBajaGrupo(String confirmacion,String motivo,List<Integer> ids) {}
    // [BÁSICO] Función/método bajaEstudiantesGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> bajaEstudiantesGrupo(int id,ConfirmarBajaGrupo body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(body==null||!"DAR DE BAJA".equals(body.confirmacion())||body.motivo()==null||body.motivo().isBlank()||body.motivo().trim().length()>300
            ||body.ids()==null||body.ids().isEmpty()||body.ids().size()>5000||body.ids().stream().anyMatch(n->n==null||n<=0)
            ||new LinkedHashSet<>(body.ids()).size()!=body.ids().size())return invalido("Selecciona las inscripciones e indica un motivo de baja de 1 a 300 caracteres.");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        BloqueoHorario.bloquearCambios(jdbc);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(jdbc.queryForList("SELECT id_grupo FROM dbo.grupo WITH(XLOCK,HOLDLOCK) WHERE id_grupo=?",id).isEmpty())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(404).body(Map.of("mensaje","El grupo no existe."));
        // [BÁSICO] Prepara un valor llamado permitidas; se reutiliza en las instrucciones siguientes.
        var permitidas=new LinkedHashMap<Integer,String>();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(var fila:filasEstudiantesGrupo(id,false,true))if("".equals(fila.get("proteccion")))
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            permitidas.put(((Number)fila.get("id")).intValue(),String.valueOf(fila.get("estado")));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!permitidas.keySet().containsAll(body.ids()))return ResponseEntity.status(409).body(Map.of("mensaje","Alguna inscripción ya cambió, pertenece a otro grupo o tiene historial protegido. No se aplicó ninguna baja. Actualiza la lista."));
        // [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes.
        String motivo=body.motivo().trim();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(Integer inscripcion:body.ids()){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado n; se reutiliza …
            int n=jdbc.update("UPDATE dbo.inscripcion SET estado_inscripcion=N'Cancelada',motivo_baja=? WHERE id_inscripcion=? AND id_grupo=? AND estado_inscripcion IN(N'Inscrito',N'Activo',N'Pendiente')",motivo,inscripcion,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(n!=1)return invalidoConRollback("La inscripción cambió. No se aplicó ninguna baja.");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            audit(s,"BAJA_INSCRIPCION",RECURSOS.get("inscripciones"),inscripcion,"Grupo #"+id+"; estado previo: "+permitidas.get(inscripcion)+"; motivo: "+motivo);
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        recontarGrupo(id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Se dieron de baja "+body.ids().size()+" inscripciones. Historial y cuentas conservados.","canceladas",body.ids().size()));
    }

    // [BÁSICO] Función/método vista: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado vista; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o s…
    public ResponseEntity<?> vista(String name,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        String sql=VISTAS.get(name);if(sql==null)return invalido("Consulta no disponible");
        // [BÁSICO] Prepara un valor llamado limite; se reutiliza en las instrucciones siguientes.
        String limite="";  
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return ResponseEntity.ok(jdbc.queryForList("SELECT "+limite+"* FROM ("+sql+") AS resultado ORDER BY id DESC"));
    }

    // [BÁSICO] Función/método listarMaestros: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> listarMaestros(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT e.id_empleado, e.numero_empleado, e.titulo, e.nombres,
                   e.primerApellido, e.segundoApellido,
                   e.correoInstitucionalEmpleado AS correo,
                   e.telefonoEmpleado AS telefono,
                   e.EstadoEmpleado AS estado,
                   u.id_usuario, u.usuario_login, u.usuario_activo,
                   (SELECT COUNT(*) FROM dbo.grupo g
                    WHERE g.id_empleado=e.id_empleado AND g.estado_grupo=N'Activo') AS num_grupos,
                   STUFF((SELECT N', '+g2.nombre_grupo
                          FROM dbo.grupo g2
                          WHERE g2.id_empleado=e.id_empleado AND g2.estado_grupo=N'Activo'
                          FOR XML PATH(''),TYPE).value('.','nvarchar(max)'),1,2,N'') AS grupos_activos
            FROM dbo.empleado e
            LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE e.id_usuario IS NULL OR r.nombre_rol=N'Docente'
            ORDER BY e.primerApellido, e.nombres
            """));
    }

    // [BÁSICO] Función/método cuentasSoloAdministracion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    private ResponseEntity<?> cuentasSoloAdministracion(){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(403).body(Map.of("mensaje",
            "Las cuentas de docentes las crea y valida Administración. Cuando la cuenta exista, el docente aparecerá aquí para asignarle grupos."));
    }
    // [BÁSICO] Función/método crearMaestro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado crearMaestro; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión…
    public ResponseEntity<?> crearMaestro(Map<String,Object> body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return cuentasSoloAdministracion();
    }
    // [BÁSICO] Función/método docentesConAcceso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> docentesConAcceso(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT e.id_empleado,e.nombres,e.primerApellido,e.segundoApellido,
                   e.numero_empleado,e.correoInstitucionalEmpleado AS correo,
                   e.EstadoEmpleado AS estado,u.id_usuario,u.usuario_login,u.usuario_activo,
                   r.nombre_rol
            FROM dbo.empleado e
            LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE e.id_usuario IS NULL OR r.nombre_rol=N'Docente'
            ORDER BY CASE WHEN e.EstadoEmpleado=N'Activo' THEN 0 ELSE 1 END,
                     e.primerApellido,e.nombres
        """));
    }

    // [BÁSICO] Función/método habilitarAccesoDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado habilitarAccesoDocente; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir e…
    public ResponseEntity<?> habilitarAccesoDocente(int id,Map<String,Object> datos,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return cuentasSoloAdministracion();
    }

    // [BÁSICO] Función/método motivoDocenteNoAsignable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado motivoDocenteNoAsignable; se reutiliza en las instrucciones siguientes.
    private String motivoDocenteNoAsignable(Object idEmpleado){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado d; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> d=jdbc.queryForList("""
            SELECT e.EstadoEmpleado, u.usuario_activo, r.nombre_rol, r.rol_activo, CASE WHEN EXISTS(SELECT 1 FROM dbo.estudiante es WHERE es.id_usuario=u.id_usuario) THEN 1 ELSE 0 END AS expediente_vinculado
            FROM dbo.empleado e LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE e.id_empleado=?
            """,idEmpleado);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(d.isEmpty())return "El docente no existe, está inactivo o no tiene acceso Docente vigente.";
        // [BÁSICO] Prepara un valor llamado x; se reutiliza en las instrucciones siguientes.
        Map<String,Object> x=d.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!"Activo".equals(String.valueOf(x.get("EstadoEmpleado"))))return "El docente no está activo.";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(Integer.valueOf(1).equals(x.get("expediente_vinculado"))||(!Boolean.TRUE.equals(x.get("rol_activo"))&&!Integer.valueOf(1).equals(x.get("rol_activo")))||!"Docente".equals(x.get("nombre_rol"))||!Boolean.TRUE.equals(x.get("usuario_activo"))&&!Integer.valueOf(1).equals(x.get("usuario_activo")))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return "Este docente aún no tiene una cuenta Docente activa. Pide a Administración que se la cree o la valide.";
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return null;
    }
    // [BÁSICO] Función/método asignarGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> asignarGrupo(int id,Map<String,Object> body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        try{BloqueoHorario.bloquearCambios(jdbc);}catch(IllegalArgumentException ex){return invalido(ex.getMessage());}
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object gObj=body==null?null:body.get("id_grupo");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(gObj!=null&&!String.valueOf(gObj).isBlank()){
            // [BÁSICO] Prepara un valor llamado gid; se reutiliza en las instrucciones siguientes.
            Integer gid;
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            try{gid=Integer.valueOf(gObj.toString());}catch(NumberFormatException e){return invalido("Grupo no válido");}
            // [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes.
            String motivo=motivoDocenteNoAsignable(id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(motivo!=null)return invalido(motivo);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado g; se reutiliza …
            List<Map<String,Object>> g=jdbc.queryForList("SELECT estado_grupo,id_empleado FROM dbo.grupo WHERE id_grupo=?",gid);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(g.isEmpty() || !"Activo".equals(String.valueOf(g.get(0).get("estado_grupo"))))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return invalido("El grupo no existe o no está activo");
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            try{validarHorarioGrupo(Map.of("id_empleado",id),gid);}catch(IllegalArgumentException ex){return invalido(ex.getMessage());}
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object anterior=g.get(0).get("id_empleado");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado docText; se reutiliza en las instrucciones siguientes.
            String docText=jdbc.queryForObject(
                "SELECT TRIM(COALESCE(titulo+' ','')+nombres+' '+primerApellido) FROM dbo.empleado WHERE id_empleado=?",
                String.class,id);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.grupo SET id_empleado=?,docente_texto=? WHERE id_grupo=?",id,docText,gid);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            audit(s,"ASIGNAR_DOCENTE",RECURSOS.get("grupos"),gid,"Docente "+docText+(anterior==null?"":" (sustituye al empleado "+anterior+")"));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            return ResponseEntity.ok(Map.of("mensaje",anterior==null||Integer.valueOf(id).equals(anterior)
                ?"Docente asignado al grupo":"Docente cambiado: el anterior ya no verá este grupo"));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=jdbc.update("""
            UPDATE g SET id_empleado=NULL,docente_texto=N'Por asignar' FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
            WHERE g.id_empleado=? AND g.estado_grupo=N'Activo' AND p.periodo_actual=1 AND p.periodo_activo=1
              AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)>=?
            """,id,java.sql.Date.valueOf(diaCampus()));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        audit(s,"DESASIGNAR_DOCENTE",RECURSOS.get("docentes"),id,"Se quitó de "+n+" grupo(s) activo(s)");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Docente quitado de "+n+" grupo(s) activo(s)"));
    }

    // [BÁSICO] Función/método resetarClaveMaestro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado resetarClaveMaestro; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en vali…
    public ResponseEntity<?> resetarClaveMaestro(int id,Map<String,Object> body,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return forbidden();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(410).body(Map.of("mensaje",
            "La recuperación de contraseñas se gestiona desde Administración o Mi cuenta."));
    }
}
