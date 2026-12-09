/*
 * GUÍA SGCC UI13.39 | Reglas del departamento para catálogos, actividades, grupos y otros recursos. Valida relaciones y operaciones antes de persistir mediante el repositorio.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: JefeDepartamentoService, jefe, uid, forbidden, invalido, invalidoConRollback, recurso, editable, eliminable.
 * Segmentos API: /api/jefe/lugares/por-ambito, /api/auth/mi-clave.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: jefe, uid, forbidden, invalido, invalidoConRollback, recurso, editable, eliminable, tabla, esAdmin, rolAdmin, grabables, audit, convertir, datos, motivoNoAcreditable, bloquearExpedienteAcademico, fechaDia (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: E09, F01, F07, G08, H01, H03, H04, H05, H06, H07, I05, I11, I12 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.jefatura;
import sgcc.comun.errores.ApiErrorHandler;
import sgcc.modulos.inventario.InventarioPrestamosService;
import sgcc.modulos.notificaciones.NotificacionService;
import sgcc.modulos.eventos.EventoProgramacionService;
import sgcc.modulos.recuperacion.RecuperacionService;
import sgcc.modulos.autenticacion.InvitacionExcepcionalService;

import org.springframework.stereotype.Service;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;
import sgcc.modulos.jefatura.JefeDepartamentoRepository;
import sgcc.comun.validacion.ValidacionesEntrada;

import jakarta.servlet.http.HttpSession;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.dao.DataAccessException;
import org.springframework.http.ResponseEntity;
import sgcc.comun.persistencia.SqlRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

/**
 * API del Jefe de Departamento. La tabla y las columnas SIEMPRE salen de un catálogo
 * de servidor, nunca del cliente. Los valores se enlazan con parámetros JDBC.
 * Todas las lecturas y escrituras requieren sesión de Jefe de Departamento.
 */
@Service
public class JefeDepartamentoService {
    // UI13.21 | Excluir inventario del catálogo exportable y de los indicadores cuando está suspendido.
    @org.springframework.beans.factory.annotation.Value("${sgcc.modulos.inventario.habilitado:false}")
    private boolean inventarioHabilitado;
    private final SqlRepository jdbc;
    private final JefeDepartamentoRepository repo;
    private final InventarioPrestamosService inventarioAmpliado;
    private final NotificacionService avisos;
    private final EventoProgramacionService eventosProgramados;
    private final RecuperacionService recuperacion;
    private final InvitacionExcepcionalService invitaciones;
    private final sgcc.modulos.autenticacion.CredencialesInscripcionService credenciales;
    private final sgcc.modulos.autenticacion.NuevoIngresoLocalService nuevoIngreso;
    private final sgcc.modulos.creditos.CreditoService creditos;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    public JefeDepartamentoService(SqlRepository jdbc, JefeDepartamentoRepository repo,
            InventarioPrestamosService inventarioAmpliado,NotificacionService avisos,
            RecuperacionService recuperacion,EventoProgramacionService eventosProgramados,
            InvitacionExcepcionalService invitaciones, sgcc.modulos.creditos.CreditoService creditos, sgcc.modulos.autenticacion.CredencialesInscripcionService credenciales, sgcc.modulos.autenticacion.NuevoIngresoLocalService nuevoIngreso) {
        this.jdbc=jdbc;this.repo=repo;this.inventarioAmpliado=inventarioAmpliado;this.avisos=avisos;this.recuperacion=recuperacion;
        this.eventosProgramados=eventosProgramados;this.invitaciones=invitaciones;this.creditos=creditos;this.credenciales=credenciales;this.nuevoIngreso=nuevoIngreso;
    }

    private static final Map<String,Recurso> RECURSOS = JefeDepartamentoCatalogo.recursos();
    // GUÍA: Auxiliar de jefe: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s.
    private boolean jefe(HttpSession s){
        if(!"departamento".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number))return false;
        Integer active=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
                AND r.nombre_rol=N'Jefe de Departamento'
        """,Integer.class,((Number)s.getAttribute("userId")).intValue());
        return active!=null&&active>0;
    }
    // GUÍA: Obtiene el identificador de usuario guardado en la sesión; no toma un usuario enviado arbitrariamente por el navegador.
    // Entradas: HttpSession s.
    private int uid(HttpSession s){return ((Number)s.getAttribute("userId")).intValue();}
    // GUÍA: Auxiliar de forbidden: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> forbidden(){return ResponseEntity.status(403).body(Map.of("mensaje","Se requiere sesión de Jefe de Departamento"));}
    // GUÍA: Auxiliar de invalido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String m.
    private ResponseEntity<?> invalido(String m){return ResponseEntity.badRequest().body(Map.of("mensaje",m));}
    /** Al interceptar una validación tardía dentro de @Transactional, no
     *  permitir que se confirme un INSERT/UPDATE anterior al error.
     *  Usar solo desde los métodos transaccionales de este servicio. */
    // GUÍA: Auxiliar de invalido con rollback: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String mensaje.
    private ResponseEntity<?> invalidoConRollback(String mensaje) {
        org.springframework.transaction.interceptor.TransactionAspectSupport
            .currentTransactionStatus().setRollbackOnly();
        return invalido(mensaje);
    }
    // GUÍA: Auxiliar de recurso: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String nombre.
    private Recurso recurso(String nombre){return "usuarios".equals(nombre)?null:RECURSOS.get(nombre);}
    // GUÍA: Auxiliar de editable: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Recurso r.
    private boolean editable(Recurso r){return !Set.of("roles","bitacora","rubricas","evaluables","evaluaciones").contains(r.key());}
    // Los eventos de auditoría, movimientos contables y dictámenes históricos son inmutables.
    /** Borrado físico únicamente de catálogos que puedan estar sin usar.
     *  Expedientes, calificaciones, asistencias, inscripciones, constancias,
     *  evaluaciones, inventario y auditorías conservan trazabilidad incluso
     *  cuando no existen claves foráneas que impidan un DELETE. */
    private static final Set<String> BAJA_MANUAL_PERMITIDA = Set.of(
        "alumnos", "actividades", "grupos", "inscripciones");
    private static final Set<String> BORRADO_FISICO_PERMITIDO = Set.of(
        "generos", "categorias", "disciplinas", "lugares", "turnos", "actividades", "periodos", "grupos");
    // GUÍA: Auxiliar de eliminable: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Recurso r.
    private boolean eliminable(Recurso r){return editable(r)&&BORRADO_FISICO_PERMITIDO.contains(r.key());}
    private String tabla(Recurso r){return "dbo."+r.table();}
    // GUÍA: Comprobación de es admin. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: int id.
    private boolean esAdmin(int id){
        Integer n=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND r.nombre_rol=N'Administrador'
        """,Integer.class,id);
        return n!=null&&n>0;
    }
    // GUÍA: Auxiliar de rol admin: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: rol. Llama a: queryForObject.
    // Entradas: Object id.
    private boolean rolAdmin(Object id){
        if(id==null)return false;
        Integer n=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.rol WHERE id_rol=? AND nombre_rol=N'Administrador'",Integer.class,id);
        return n!=null&&n>0;
    }
    // GUÍA: Auxiliar de grabables: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Recurso r.
    private List<Campo> grabables(Recurso r){return r.fields().stream().filter(f->!f.readonly()&&!f.name().equals("contrasenaNueva")).toList();}
    // GUÍA: Auxiliar de audit: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: auditoria. Llama a: update.
    // Entradas: HttpSession s, String accion, Recurso r, Object id, String detalle.
    private void audit(HttpSession s,String accion,Recurso r,Object id,String detalle){
        jdbc.update("INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,?,?,?,?)",
            uid(s),accion,r.table(),String.valueOf(id),detalle);
    }
    // GUÍA: Auxiliar de convertir: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: -?[0-9]+.
    // Entradas: Campo c, Object v.
    private Object convertir(Campo c,Object v){
        if(v==null||v instanceof String st && st.isBlank())return null;
        String s=String.valueOf(v).trim();
        return switch(c.type()){
            case "int","ref" -> {
                if (!s.matches("-?[0-9]+"))
                    throw new IllegalArgumentException(c.label() + ": introduce un número entero, sin decimales.");
                try { yield Integer.parseInt(s); }
                catch (NumberFormatException ex) { throw new IllegalArgumentException(c.label() + ": número entero fuera de rango."); }
            }
            case "decimal" -> new BigDecimal(s);
            case "bool" -> {
                if (v instanceof Boolean b) yield b;
                if ("true".equalsIgnoreCase(s) || "1".equals(s)) yield true;
                if ("false".equalsIgnoreCase(s) || "0".equals(s)) yield false;
                throw new IllegalArgumentException(c.label() + ": selecciona Sí o No.");
            }
            case "date" -> {
                try { yield java.sql.Date.valueOf(LocalDate.parse(s)); }
                catch (java.time.DateTimeException ex) {
                    throw new IllegalArgumentException(c.label() + ": fecha inválida. Usa AAAA-MM-DD.", ex);
                }
            }
            case "datetime" -> {
                try { yield Timestamp.valueOf(LocalDateTime.parse(s.replace(" ","T"))); }
                catch (java.time.DateTimeException | IllegalArgumentException ex) {
                    throw new IllegalArgumentException(c.label() + ": fecha y hora inválidas.", ex);
                }
            }
            case "time" -> {
                try { yield java.sql.Time.valueOf(java.time.LocalTime.parse(s)); }
                catch (java.time.DateTimeException | IllegalArgumentException ex) {
                    throw new IllegalArgumentException(c.label() + ": hora inválida.", ex);
                }
            }
            default -> s;
        };
    }
    // GUÍA: Auxiliar de datos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: carrera, genero_catalogo. Llama a: queryForObject.
    // Entradas: Recurso r, Map<String, Object> body, boolean creating.
    private Map<String,Object> datos(Recurso r,Map<String,Object> body,boolean creating){
        if(body==null)throw new IllegalArgumentException("No se recibieron campos");
        Set<String> allowed=new LinkedHashSet<>();for(Campo f:r.fields())allowed.add(f.name());
        for(String key:body.keySet())if(!allowed.contains(key))throw new IllegalArgumentException("Campo desconocido: "+key);
        Map<String,Object> vals=new LinkedHashMap<>();
        for(Campo c:grabables(r)){
            if(!body.containsKey(c.name())){
                if(creating&&c.required())throw new IllegalArgumentException("Falta "+c.label());
                continue;
            }
            Object value=convertir(c,body.get(c.name()));
            if("sesion_conjunta".equals(c.name())&&value==null)throw new IllegalArgumentException("Indica si autorizas la sesión conjunta.");
            boolean detalleInventario="inventario".equals(r.key())&&InventarioPrestamosService.CAMPOS_DETALLE.contains(c.name());
            // Los catálogos del inventario aceptan valores escritos por el usuario; los valida InventarioPrestamosService.
            if("enum".equals(c.type())&&value!=null&&!detalleInventario&&!List.of(c.ref().split("\\|",-1)).contains(value))
                throw new IllegalArgumentException("Opción inválida para "+c.label());
            if(c.required()&&value==null)throw new IllegalArgumentException("Obligatorio: "+c.label());
            // Los detalles especializados se validan y almacenan en dbo.inventario_detalle.
            if (!"inventario".equals(r.key()) || !InventarioPrestamosService.CAMPOS_DETALLE.contains(c.name()))
                vals.put(c.name(),value);
        }
        // SGCC V20.28.1 | Teléfono opcional: si se escribió 9831901086 y
        // guardar +529831901086. Nacionalidad NO condiciona el prefijo:
        // un estudiante extranjero también puede tener teléfono mexicano.
        // Aplicar ANTES del validador centralizado para que APIs y pantalla
        // acepten exactamente el mismo comportamiento. No cambia otros teléfonos.
        if ("alumnos".equals(r.key()) && vals.get("telefono_internacional") instanceof String tel) {
            vals.put("telefono_internacional", sgcc.comun.validacion.IdentidadInclusiva.normalizarTelefono(tel));
        }
        // Validación centralizada: evita texto malformado, longitudes excesivas y cantidades absurdas.
        // No depende de controles HTML: protege también llamadas directas a la API REST.
        for (Map.Entry<String,Object> entry : vals.entrySet())
            ValidacionesEntrada.validar(r.table(), entry.getKey(), entry.getValue());
        if(creating&&"usuarios".equals(r.key())){
            Object pwd=body.get("contrasenaNueva");
            if(!(pwd instanceof String p) || p.length()<10 || !sgcc.comun.validacion.ClaveBcrypt.longitudAdmitida(p)
                    || !p.matches("(?s).*[A-Za-z].*") || !p.matches("(?s).*\\d.*"))
                throw new IllegalArgumentException("La contraseña inicial requiere 10 caracteres como mínimo y máximo 72 bytes UTF-8, letras y números");
            vals.put("contrasena_hash",encoder.encode((String)pwd));
        }
        if("alumnos".equals(r.key())&&vals.containsKey("numero_control")&& !String.valueOf(vals.get("numero_control")).matches("\\d{8}"))
            throw new IllegalArgumentException("La matrícula debe tener exactamente 8 dígitos");
        if("generos".equals(r.key())&&vals.containsKey("codigo")){
            String codigo=String.valueOf(vals.get("codigo"));
            if(codigo.length()>30||codigo.isBlank())throw new IllegalArgumentException("El código del género debe tener entre 1 y 30 caracteres");
        }
        // Estandarizar país a mayúsculas para coincidir con selector ISO y reportes futuros.
        if("alumnos".equals(r.key()) && vals.get("pais_nacionalidad") instanceof String pais)
            vals.put("pais_nacionalidad", pais.toUpperCase(java.util.Locale.ROOT));
        // V20.28: una petición directa al API no puede inventar el país o el idioma.
        // El campo género NO es obligatorio y sus valores siguen viniendo del catálogo SQL.
        if("alumnos".equals(r.key()) && vals.containsKey("pais_nacionalidad") &&
                !sgcc.comun.validacion.IdentidadInclusiva.paisValido(
                    (String)vals.get("pais_nacionalidad")))
            throw new IllegalArgumentException("Código de país no reconocido.");
        if("alumnos".equals(r.key()) && vals.containsKey("idioma_comunicacion") &&
                !sgcc.comun.validacion.IdentidadInclusiva.idiomaValido(
                    (String)vals.get("idioma_comunicacion")))
            throw new IllegalArgumentException("Idioma preferido inválido.");
        if("alumnos".equals(r.key()) && vals.containsKey("telefono_internacional") &&
                !sgcc.comun.validacion.IdentidadInclusiva.telefonoValido(
                    (String)vals.get("telefono_internacional")))
            throw new IllegalArgumentException("Teléfono internacional inválido (E.164).");
        if("alumnos".equals(r.key())&&vals.containsKey("id_carrera")&&vals.get("id_carrera")!=null){
            Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.carrera WHERE clave_carrera=? AND carrera_activa=1",Integer.class,vals.get("id_carrera"));
            if(existe==null||existe==0)throw new IllegalArgumentException("La carrera seleccionada no está activa en el catálogo ITCH");
        }
        if("alumnos".equals(r.key())&&vals.containsKey("id_genero")&&vals.get("id_genero")!=null){
            Integer existe=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.genero_catalogo WHERE codigo=? AND activo=1",Integer.class,vals.get("id_genero"));
            if(existe==null||existe==0)throw new IllegalArgumentException("El género seleccionado no existe en el catálogo de SQL Server");
        }
        if("movimientos".equals(r.key())&&creating){
            String tipo=String.valueOf(vals.get("tipo_movimiento"));
            Integer cantidad=(Integer)vals.get("cantidad");
            if(!Set.of("Entrada","Salida").contains(tipo)||cantidad==null||cantidad<=0)
                throw new IllegalArgumentException("Movimiento inválido: tipo Entrada/Salida y cantidad positiva");
        }
        if("validaciones".equals(r.key())&&creating){
            if(!Set.of("Validada","Rechazada").contains(String.valueOf(vals.get("resultado"))))
                throw new IllegalArgumentException("El dictamen debe ser Validada o Rechazada");
            vals.put("id_usuario",0); /* será sustituido por la sesión */
        }
        return vals;
    }
    /**
     * Devuelve por qué una inscripción NO puede acreditarse (null si sí puede).
     * Reproduce la regla de SecretariaService.validarRegistro.
     */
    // GUÍA: Auxiliar de motivo no acreditable: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inscripcion, estudiante, calificacion, asistencia. Llama a: queryForList, queryForMap.
    // Entradas: Integer idInscripcion.
    private String motivoNoAcreditable(Integer idInscripcion){
        if(idInscripcion==null)return "Una inscripción nueva no puede registrarse como Acreditada; primero debe tener calificación y asistencias.";
        Map<String,Object> identidad=jdbc.queryForList("""
            SELECT i.estado_inscripcion, e.situacion_registro
            FROM dbo.inscripcion i JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
            WHERE i.id_inscripcion=?
            """,idInscripcion).stream().findFirst().orElse(Map.of());
        if(identidad.isEmpty())return "La inscripción no existe.";
        if(!"Activo".equals(identidad.get("situacion_registro")))
            return "La identidad del estudiante requiere revisión antes de acreditar su actividad.";
        if(!Set.of("Inscrito","Activo","Acreditado").contains(String.valueOf(identidad.get("estado_inscripcion"))))
            return "No se acredita una inscripción pendiente, cancelada o rechazada.";
        List<BigDecimal> cal=jdbc.queryForList("SELECT calificacion FROM dbo.calificacion WHERE id_inscripcion=?",BigDecimal.class,idInscripcion);
        if(cal.size()>1)return "Existen varias calificaciones finales; revisa el expediente antes de acreditar.";
        if(cal.isEmpty()||cal.get(0)==null)return "No se puede acreditar: el docente aún no registra la calificación final.";
        if(cal.get(0).compareTo(BigDecimal.valueOf(100))>0)return "La calificación final excede 100; requiere revisión.";
        if(cal.get(0).compareTo(BigDecimal.valueOf(70))<0)return "No se puede acreditar: la calificación es menor a 70 ("+cal.get(0).toPlainString()+").";
        if (sgcc.modulos.maestros.AsistenciaAcademica.tieneConflicto(jdbc,idInscripcion))
            return "Asistencias contradictorias; requiere conciliación antes de acreditar.";
        Map<String,Object> a=jdbc.queryForMap("""
            SELECT COUNT(DISTINCT CAST(a.fecha_clase AS date)) AS total,
                   (SELECT COUNT(DISTINCT CAST(p.fecha_clase AS date)) FROM dbo.asistencia p WHERE p.id_inscripcion=? AND p.estado_asistencia=N'Presente') AS presentes
            FROM dbo.asistencia a JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion
            WHERE i.id_grupo=(SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?)
            """,idInscripcion,idInscripcion);
        long total=((Number)a.get("total")).longValue(),presentes=((Number)a.get("presentes")).longValue();
        if(total==0)return "No se puede acreditar: el grupo no tiene asistencias registradas.";
        if(presentes*100L<80L*total)return "No se puede acreditar: la asistencia no alcanza 80 % ("+presentes+"/"+total+" clases).";
        return null;
    }
    /** V20.30.4: mismo orden expediente -> grupo que el servicio docente. */
    // GUÍA: Auxiliar de bloquear expediente academico: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante, inscripcion, grupo. Llama a: queryForList.
    // Entradas: Object inscripcion.
    private void bloquearExpedienteAcademico(Object inscripcion){
        jdbc.queryForList("SELECT e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante WHERE i.id_inscripcion=?",inscripcion);
        jdbc.queryForList("SELECT g.id_grupo FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.inscripcion i ON i.id_grupo=g.id_grupo WHERE i.id_inscripcion=?",inscripcion);
    }
    /** Comparación uniforme de DATE y DATETIME sin cambiar el tipo almacenado en SQL Server. */
    // GUÍA: Auxiliar de fecha dia: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object fecha.
    private java.time.LocalDate fechaDia(Object fecha) {
        if (fecha==null)return null;
        if (fecha instanceof java.sql.Date d) return d.toLocalDate();
        if (fecha instanceof java.sql.Timestamp t) return t.toLocalDateTime().toLocalDate();
        if (fecha instanceof LocalDate d) return d;
        return LocalDate.parse(String.valueOf(fecha).substring(0, 10));
    }

    // GUÍA: Auxiliar de instante evento: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: Timestamp.
    // Entradas: Object valor.
    private java.time.LocalDateTime instanteEvento(Object valor) {
        if(valor instanceof java.sql.Timestamp t)return t.toLocalDateTime();
        if(valor instanceof java.time.LocalDateTime t)return t;
        if(valor instanceof java.util.Date d)return new java.sql.Timestamp(d.getTime()).toLocalDateTime();
        return java.time.LocalDateTime.parse(String.valueOf(valor).replace(' ','T'));
    }
    private static final ZoneId ZONA_CAMPUS = ZoneId.of("America/Cancun");
    // GUÍA: Auxiliar de dia campus: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private static LocalDate diaCampus() { return LocalDate.now(ZONA_CAMPUS); }
    // GUÍA: Auxiliar de instante campus: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private static LocalDateTime instanteCampus() { return LocalDateTime.now(ZONA_CAMPUS); }
    // GUÍA: Auxiliar de reglas: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol, empleado, estudiante, sgcc_plantel_destino, lugar, turno, evento_departamento, periodo, grupo, inscripcion, calificacion. Llama a: queryForObject, queryForMap, queryForList, query, permiteInscripcion.
    // Entradas: Recurso r, Map<String, Object> vals, boolean creating, Integer id.
    private ResponseEntity<?> reglas(Recurso r,Map<String,Object> vals,boolean creating,Integer id){
        // La matrícula se comprueba antes del INSERT para ofrecer un mensaje útil.
        // La restricción UNIQUE en SQL Server sigue siendo la protección definitiva
        // frente a registros simultáneos.
        if("alumnos".equals(r.key()) && vals.get("numero_control")!=null){
            Integer personal=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario u WITH(HOLDLOCK) LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=? AND (r.nombre_rol IS NULL OR r.nombre_rol<>N'Estudiante' OR EXISTS(SELECT 1 FROM dbo.empleado em WHERE em.id_usuario=u.id_usuario))",Integer.class,vals.get("numero_control"));
            if(personal!=null&&personal>0)return invalido("La matrícula coincide con una cuenta de personal. Solicita revisión institucional.");
            Integer repetidos=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.estudiante
                WHERE numero_control=? AND id_estudiante<>?
            """,Integer.class,vals.get("numero_control"),id==null?0:id);
            if(repetidos!=null && repetidos>0)
                return ResponseEntity.status(409).body(Map.of("mensaje","La matrícula ya está registrada. Consulta el padrón de estudiantes antes de continuar."));
        }
        // UI13.3: grupos y evaluables conservan su validación original.
        // Periodos escolares valida sus plazos por separado, permitiendo solo el inicio pasado.
        if (creating && Set.of("grupos", "evaluables").contains(r.key())) {
            for (String campo : List.of("fecha_inicio", "fecha_fin", "fecha_cierre_inscripcion",
                    "fecha_limite_calificaciones", "fecha_limite_cambios", "fecha_entrega")) {
                Object fecha = vals.get(campo);
                if (fecha != null && fechaDia(fecha).isBefore(diaCampus()))
                    return invalido(campo + ": no puede ser anterior a hoy en Campus Chetumal.");
            }
        }
        // V20.9: ubicación verificada en el servidor (no basta con ocultar campos en la UI).
        if ("planteles".equals(r.key())) {
            Object nombre = vals.get("nombre_plantel"), entidad=vals.get("entidad_federativa"), municipio=vals.get("municipio");
            if(id!=null && (nombre==null||entidad==null||municipio==null)){
                Map<String,Object> prev=jdbc.queryForMap("SELECT nombre_plantel,entidad_federativa,municipio FROM dbo.sgcc_plantel_destino WHERE id_plantel=?",id);
                if(nombre==null)nombre=prev.get("nombre_plantel");if(entidad==null)entidad=prev.get("entidad_federativa");if(municipio==null)municipio=prev.get("municipio");
            }
            if(!SedeGeografica.nombreValido(nombre,160)||!SedeGeografica.estadoValido(entidad)||!SedeGeografica.nombreValido(municipio,100))
                return invalido("Plantel: indica nombre, estado y municipio válidos.");
        }
        if ("lugares".equals(r.key())) {
            Map<String,Object> anterior=id==null?Map.of():jdbc.queryForMap("SELECT ambito_espacio,entidad_federativa,municipio,localidad,institucion,id_plantel_destino,enlace_mapa FROM dbo.lugar WHERE id_lugar=?",id);
            Object ambito=vals.containsKey("ambito_espacio")?vals.get("ambito_espacio"):anterior.get("ambito_espacio");
            if(ambito==null || String.valueOf(ambito).isBlank())ambito="Interno";
            Object entidad=vals.containsKey("entidad_federativa")?vals.get("entidad_federativa"):anterior.get("entidad_federativa");
            Object municipio=vals.containsKey("municipio")?vals.get("municipio"):anterior.get("municipio");
            Object institucion=vals.containsKey("institucion")?vals.get("institucion"):anterior.get("institucion");
            Object plantel=vals.containsKey("id_plantel_destino")?vals.get("id_plantel_destino"):anterior.get("id_plantel_destino");
            Object enlace=vals.containsKey("enlace_mapa")?vals.get("enlace_mapa"):anterior.get("enlace_mapa");
            if(!SedeGeografica.enlaceMapaValido(enlace))return invalido("El enlace del mapa debe ser HTTPS de Google Maps u OpenStreetMap.");
            if("Externo".equals(ambito)) {
                if(plantel!=null){
                    List<Map<String,Object>> destino=jdbc.queryForList("SELECT nombre_plantel,entidad_federativa,municipio,localidad FROM dbo.sgcc_plantel_destino WHERE id_plantel=? AND activo=1",plantel);
                    if(destino.isEmpty())return invalido("El plantel seleccionado no está activo.");
                    Map<String,Object> d=destino.get(0);
                    if(entidad!=null&&!String.valueOf(entidad).equals(String.valueOf(d.get("entidad_federativa"))))return invalido("El estado de la sede no coincide con el plantel elegido.");
                    if(municipio!=null&&!String.valueOf(municipio).equalsIgnoreCase(String.valueOf(d.get("municipio"))))return invalido("El municipio no coincide con el plantel elegido.");
                    entidad=d.get("entidad_federativa"); municipio=d.get("municipio"); institucion=d.get("nombre_plantel");
                    vals.put("entidad_federativa",entidad);vals.put("municipio",municipio);vals.put("institucion",institucion);
                    if(d.get("localidad")!=null && (vals.get("localidad")==null || String.valueOf(vals.get("localidad")).isBlank())) vals.put("localidad",d.get("localidad"));
                }
                if(!SedeGeografica.estadoValido(entidad)||!SedeGeografica.nombreValido(municipio,100)
                        || !SedeGeografica.nombreValido(institucion,160))
                    return invalido("Sede externa: indica estado, municipio e institución, o selecciona un plantel completo.");
            } else if("Interno".equals(ambito)) {
                vals.put("id_plantel_destino",null);vals.put("entidad_federativa",null);
                vals.put("municipio",null);vals.put("localidad",null);vals.put("institucion",null);vals.put("direccion_externa",null);vals.put("enlace_mapa",null);
            } else return invalido("Ubicación: solo se permite Interno o Externo.");
        }
        // Reglas cronológicas comunes: evita periodos/eventos/grupos con inicio posterior al fin.
        if (Set.of("periodos", "grupos").contains(r.key())) {
            Object inicio = vals.get("fecha_inicio"), fin = vals.get("fecha_fin");
            if (id != null && (inicio == null || fin == null)) {
                Map<String,Object> anterior = jdbc.queryForMap(
                    "SELECT fecha_inicio, fecha_fin FROM " + tabla(r) + " WHERE " + r.pk() + "=?",id);
                if (inicio == null) inicio = anterior.get("fecha_inicio");
                if (fin == null) fin = anterior.get("fecha_fin");
            }
            if (inicio != null && fin != null && fechaDia(fin).isBefore(fechaDia(inicio)))
                return invalido("La fecha de fin no puede ser anterior al inicio.");
        }
        if ("turnos".equals(r.key())) {
            Object inicio=vals.get("hora_inicio"), fin=vals.get("hora_fin");
            if (id != null && (inicio == null || fin == null)) {
                Map<String,Object> anterior=jdbc.queryForMap("SELECT hora_inicio,hora_fin FROM dbo.turno WHERE id_turno=?",id);
                if (inicio == null) inicio=anterior.get("hora_inicio");
                if (fin == null) fin=anterior.get("hora_fin");
            }
            if (inicio != null && fin != null) {
                java.time.LocalTime a=inicio instanceof java.sql.Time t?t.toLocalTime():java.time.LocalTime.parse(String.valueOf(inicio));
                java.time.LocalTime b=fin instanceof java.sql.Time t?t.toLocalTime():java.time.LocalTime.parse(String.valueOf(fin));
                if (!b.isAfter(a))return invalido("La hora final del turno debe ser posterior al inicio.");
            }
        }
        if ("eventos".equals(r.key()) && (creating || vals.containsKey("id_lugar"))) {
            Object destino=vals.get("id_lugar");
            if(destino==null && creating)return invalido("El evento debe indicar el lugar o sede de destino.");
            if(destino!=null){
                List<Map<String,Object>> lugar=jdbc.queryForList("SELECT lugar_activo,ambito_espacio,entidad_federativa,municipio,institucion FROM dbo.lugar WHERE id_lugar=?",destino);
                if(lugar.isEmpty()||!Boolean.TRUE.equals(lugar.get(0).get("lugar_activo")) && !"1".equals(String.valueOf(lugar.get(0).get("lugar_activo"))))
                    return invalido("El lugar seleccionado no está activo.");
                Map<String,Object> d=lugar.get(0);
                if("Externo".equals(d.get("ambito_espacio")) && (!SedeGeografica.estadoValido(d.get("entidad_federativa"))
                   || !SedeGeografica.nombreValido(d.get("municipio"),100) || !SedeGeografica.nombreValido(d.get("institucion"),160)))
                    return invalido("La sede externa está incompleta: revisa estado, municipio e institución en Lugares.");
            }
        }
        if("eventos".equals(r.key())) {
            Object inicio=vals.get("fecha_inicio");
            Object fin=vals.get("fecha_fin");
            if(id!=null && (inicio==null || fin==null)) {
                Map<String,Object> prev=jdbc.queryForMap(
                    "SELECT fecha_inicio,fecha_fin FROM dbo.evento_departamento WHERE id_evento=?",id);
                if(inicio==null)inicio=prev.get("fecha_inicio");
                if(fin==null)fin=prev.get("fecha_fin");
            }
            if(inicio!=null && fin!=null) {
                try {
                    java.time.LocalDateTime a=instanteEvento(inicio), b=instanteEvento(fin);
                    if(!b.isAfter(a))return invalido("El evento debe terminar después de la fecha y hora de inicio.");
                    if(creating && a.isBefore(instanteCampus().withSecond(0).withNano(0)))return invalido("No se pueden crear eventos cuya hora de inicio ya pasó.");
                }catch(Exception e){return invalido("Indica fechas y horas válidas para el evento.");}
            }
        }
        // V20.30.2: fechas coherentes y exactamente un periodo actual habilitado al editar sus banderas.
        if("periodos".equals(r.key())){
            var periodos=jdbc.queryForList("SELECT id_periodo,periodo_actual,periodo_activo,fecha_inicio,fecha_fin,fecha_limite_cambios,fecha_cierre_inscripcion,fecha_limite_calificaciones FROM dbo.periodo WITH(UPDLOCK,HOLDLOCK)");
            var viejo=periodos.stream().filter(x->id!=null&&id.equals(x.get("id_periodo"))).findFirst().orElse(Map.of());
            // UI13.3: no aceptar nuevos plazos pasados ni por formulario ni por API.
            // No obligar a sobrescribir fechas históricas que no se modificaron.
            for (String campo : List.of("fecha_fin", "fecha_limite_cambios",
                    "fecha_cierre_inscripcion", "fecha_limite_calificaciones")) {
                LocalDate nueva = fechaDia(vals.get(campo));
                if (nueva != null && nueva.isBefore(diaCampus())
                        && (creating || !Objects.equals(nueva, fechaDia(viejo.get(campo)))))
                    return invalido(campo + ": no puede ser anterior a hoy en Campus Chetumal.");
            }
            boolean actual=Boolean.TRUE.equals(vals.getOrDefault("periodo_actual",viejo.getOrDefault("periodo_actual",false)));
            boolean activo=Boolean.TRUE.equals(vals.getOrDefault("periodo_activo",viejo.getOrDefault("periodo_activo",true)));
            long otros=periodos.stream().filter(x->(id==null||!id.equals(x.get("id_periodo")))&&Boolean.TRUE.equals(x.get("periodo_actual"))).count();
            long otrosActivos=periodos.stream().filter(x->(id==null||!id.equals(x.get("id_periodo")))&&Boolean.TRUE.equals(x.get("periodo_actual"))&&Boolean.TRUE.equals(x.get("periodo_activo"))).count();
            if(actual&&!activo)return invalido("Un periodo marcado como actual debe permanecer habilitado.");
            if(!actual&&(otros!=1||otrosActivos!=1))return invalido("Debe permanecer un periodo actual y habilitado. Selecciona primero el periodo sustituto.");
            if(actual){vals.put("periodo_actual",true);vals.put("periodo_activo",true);}
            Object fin=vals.getOrDefault("fecha_fin",viejo.get("fecha_fin")), limite=vals.getOrDefault("fecha_limite_cambios",viejo.get("fecha_limite_cambios"));
            if(fin!=null&&limite!=null&&fechaDia(limite).isAfter(fechaDia(fin)))return invalido("El límite de cambios no puede ser posterior al fin del periodo.");
            // UI4: fechas comunes del periodo; no inventar fechas para registros anteriores.
            Object cierre=vals.getOrDefault("fecha_cierre_inscripcion",viejo.get("fecha_cierre_inscripcion"));
            Object calif=vals.getOrDefault("fecha_limite_calificaciones",viejo.get("fecha_limite_calificaciones"));
            if(fin!=null&&cierre!=null&&fechaDia(cierre).isAfter(fechaDia(fin)))return invalido("El cierre de inscripciones no puede ser posterior al fin del periodo.");
            if(fin!=null&&calif!=null&&fechaDia(calif).isBefore(fechaDia(fin)))return invalido("El límite de calificaciones no puede ser anterior al fin del periodo.");
            // Los grupos históricos no se modifican. La fecha central se aplica al guardar el periodo vigente.
            if(id!=null && (!actual||!activo) && List.of("fecha_cierre_inscripcion","fecha_limite_calificaciones").stream().anyMatch(k->vals.containsKey(k)&&!Objects.equals(fechaDia(vals.get(k)),fechaDia(viejo.get(k)))))return invalido("Solo se configuran plazos de grupos en el periodo actual habilitado.");
            if(id!=null && actual && activo && (vals.containsKey("fecha_cierre_inscripcion")||vals.containsKey("fecha_limite_calificaciones"))){
                Integer incompatibles=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo WHERE id_periodo=? AND estado_grupo IN(N'Activo',N'Planeacion') AND ((?>COALESCE(fecha_fin,?)) OR (?<COALESCE(fecha_fin,?)))",Integer.class,id,cierre,fin,calif,fin);
                if(incompatibles!=null&&incompatibles>0)return invalido("Un grupo vigente tiene fechas históricas incompatibles con estos plazos. Revisa el periodo y sus grupos.");
            }
            if(id!=null&&(vals.containsKey("fecha_inicio")||vals.containsKey("fecha_fin"))){
                Object inicio=vals.getOrDefault("fecha_inicio",viejo.get("fecha_inicio"));
                if(inicio==null||fin==null)return invalido("El periodo requiere fechas completas.");
                // Conservar fechas originales de expedientes ya cursados, incluso si el grupo hereda fechas.
                if((!Objects.equals(fechaDia(inicio),fechaDia(viejo.get("fecha_inicio")))||!Objects.equals(fechaDia(fin),fechaDia(viejo.get("fecha_fin"))))&&jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i WHERE id_periodo=? AND (estado_inscripcion=N'Acreditado' OR EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=i.id_inscripcion))",Integer.class,id)>0)return invalido("El periodo contiene acreditaciones históricas; requiere rectificación autorizada de fechas.");
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente v JOIN dbo.grupo g ON g.id_grupo=v.id_grupo WHERE g.id_periodo=? AND (v.fecha<? OR v.fecha>?)",Integer.class,id,inicio,fin)>0)return invalido("Las nuevas fechas dejan ajustes de sesiones fuera del periodo.");
                Integer incompatibles=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo WHERE id_periodo=? AND ((fecha_inicio IS NOT NULL AND (fecha_inicio<? OR fecha_inicio>?)) OR (fecha_fin IS NOT NULL AND (fecha_fin>? OR fecha_fin<?)) OR fecha_cierre_inscripcion>COALESCE(fecha_fin,?) OR fecha_limite_calificaciones<COALESCE(fecha_fin,?))",Integer.class,id,inicio,fin,fin,inicio,fin,fin);
                if(incompatibles!=null&&incompatibles>0)return invalido("Las nuevas fechas dejan grupos fuera del periodo. Revisa sus fechas primero.");
            }
        }
        if("grupos".equals(r.key())){
            // UI4: el selector de grupos usa lugares internos; conservar asignaciones históricas sin modificarlas.
            if(vals.get("id_lugar") instanceof Number lugar){
                Object anteriorLugar=id==null?null:jdbc.queryForObject("SELECT id_lugar FROM dbo.grupo WHERE id_grupo=?",Integer.class,id);
                if(!Objects.equals(lugar,anteriorLugar)&&!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.lugar WHERE id_lugar=? AND lugar_activo=1 AND COALESCE(ambito_espacio,N'Interno')=N'Interno'",Integer.class,lugar)))return invalido("Selecciona un lugar interno activo para el grupo.");
            }
            var viejo=id==null?Map.<String,Object>of():jdbc.queryForMap("SELECT id_periodo,fecha_inicio,fecha_fin,fecha_cierre_inscripcion,fecha_limite_calificaciones FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",id);
            Object periodo=vals.getOrDefault("id_periodo",viejo.get("id_periodo"));
            var filasPeriodo=jdbc.queryForList("SELECT fecha_inicio,fecha_fin,fecha_cierre_inscripcion,fecha_limite_calificaciones FROM dbo.periodo WITH(HOLDLOCK) WHERE id_periodo=?",periodo);
            if(filasPeriodo.size()!=1)return invalido("El grupo requiere un periodo escolar válido.");
            var p=filasPeriodo.get(0);
            Object inicio=vals.getOrDefault("fecha_inicio",viejo.get("fecha_inicio")),fin=vals.getOrDefault("fecha_fin",viejo.get("fecha_fin"));
            Object cierre=vals.getOrDefault("fecha_cierre_inscripcion",viejo.get("fecha_cierre_inscripcion")),calif=vals.getOrDefault("fecha_limite_calificaciones",viejo.get("fecha_limite_calificaciones"));
            if(p.get("fecha_inicio")==null||p.get("fecha_fin")==null)return invalido("El periodo requiere fechas completas.");
            // Los grupos nuevos heredan fechas. No reescribir las fechas históricas al editar cupos.
            if(creating || !Objects.equals(periodo,viejo.get("id_periodo"))){
                inicio=p.get("fecha_inicio");fin=p.get("fecha_fin");vals.put("fecha_inicio",inicio);vals.put("fecha_fin",fin);
                cierre=p.get("fecha_cierre_inscripcion");calif=p.get("fecha_limite_calificaciones");
                vals.put("fecha_cierre_inscripcion",cierre);vals.put("fecha_limite_calificaciones",calif);
            }
            // UI6: al crear un grupo, se habilita su capacidad total salvo cupo explícito.
            // Los cupos existentes solo se modifican desde la administración del grupo.
            if(creating && !vals.containsKey("cupo_liberado") && vals.get("cupo_maximo") instanceof Number max)
                vals.put("cupo_liberado",max.intValue());
            if((inicio!=null&&(fechaDia(inicio).isBefore(fechaDia(p.get("fecha_inicio")))||fechaDia(inicio).isAfter(fechaDia(p.get("fecha_fin")))))||(fin!=null&&(fechaDia(fin).isAfter(fechaDia(p.get("fecha_fin")))||fechaDia(fin).isBefore(fechaDia(p.get("fecha_inicio"))))))return invalido("Las fechas de actividad deben estar dentro del periodo escolar.");
            if(id!=null&&(vals.containsKey("fecha_inicio")||vals.containsKey("fecha_fin"))&&
                (!Objects.equals(inicio==null?null:fechaDia(inicio),viejo.get("fecha_inicio")==null?null:fechaDia(viejo.get("fecha_inicio")))||!Objects.equals(fin==null?null:fechaDia(fin),viejo.get("fecha_fin")==null?null:fechaDia(viejo.get("fecha_fin"))))&&jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i WHERE id_grupo=? AND (estado_inscripcion=N'Acreditado' OR EXISTS(SELECT 1 FROM dbo.calificacion c WHERE c.id_inscripcion=i.id_inscripcion))",Integer.class,id)>0)return invalido("El grupo tiene acreditaciones históricas; requiere rectificación autorizada de fechas.");
            Object finEfectivo=fin==null?p.get("fecha_fin"):fin;
            if(cierre!=null&&fechaDia(cierre).isAfter(fechaDia(finEfectivo)))return invalido("El cierre de inscripciones no puede ser posterior al fin del grupo.");
            if(calif!=null&&fechaDia(calif).isBefore(fechaDia(finEfectivo)))return invalido("El límite de calificaciones no puede ser anterior al fin del grupo.");
        }
        if("inscripciones".equals(r.key())){
            if(id!=null && jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,id)>0)return invalido("La inscripción es evidencia de un crédito validado; no puede modificarse.");
            // En las modificaciones se combinan los campos enviados con la fila real
            // para validar duplicados, periodo, cupo y grupo incluso con PUT parciales.
            Map<String,Object> antiguo=id==null?Map.of():jdbc.query("""
                SELECT id_estudiante,id_grupo,id_periodo,estado_inscripcion,COALESCE(estado_admision,N'Pendiente') AS estado_admision
                FROM dbo.inscripcion WITH(UPDLOCK,HOLDLOCK) WHERE id_inscripcion=?
            """,rs->rs.next()?Map.of("id_estudiante",rs.getInt(1),"id_grupo",rs.getInt(2),
                "id_periodo",rs.getInt(3),"estado_inscripcion",rs.getString(4),"estado_admision",rs.getString(5)):Map.of(),id);
            Object estudiante=vals.getOrDefault("id_estudiante",antiguo.get("id_estudiante"));
            Object grupo=vals.getOrDefault("id_grupo",antiguo.get("id_grupo"));
            Object estado=vals.getOrDefault("estado_inscripcion",antiguo.getOrDefault("estado_inscripcion","Pendiente"));
            if(!creating&&"Activo".equals(estado)&&!"Activo".equals(antiguo.get("estado_inscripcion")))return invalido("Activo es un estado histórico; no se puede asignar a una inscripción nueva.");
            if("Cancelada".equals(estado)&&!"Cancelada".equals(antiguo.get("estado_inscripcion"))){
                Object motivo=vals.get("motivo_baja");
                if(!(motivo instanceof String m)||m.isBlank()||m.length()>300)return invalido("Indica el motivo de baja (1 a 300 caracteres).");
            }
            // V20.28.8: Jefatura no debe validar por otra ruta una cuenta REG- pendiente.
            if(estudiante!=null && ("Validada".equals(vals.get("estado_admision")) || "Acreditado".equals(estado))) {
                Integer pendiente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WHERE id_estudiante=? AND (numero_control LIKE N'REG-%' OR situacion_registro IN(N'Pendiente de validación',N'Requiere revisión'))",Integer.class,estudiante);
                if(pendiente!=null && pendiente>0) return invalido("Primero confirma el número de control y la identidad institucional del estudiante.");
            }
            if(estudiante==null||grupo==null)return invalido("Estudiante y grupo son obligatorios");
            // V20.29.1: las calificaciones y asistencias no pueden transferirse a otro alumno/grupo por el CRUD.
            if(!creating&&(antiguo.isEmpty()||!Objects.equals(estudiante,antiguo.get("id_estudiante"))||!Objects.equals(grupo,antiguo.get("id_grupo"))))return invalido("No reasignes el alumno o grupo de una inscripción existente. Usa el procedimiento autorizado de cambio de grupo.");
            if(!creating)vals.remove("semestre_estudiante"); // no reescribir semestre histórico en ediciones ordinarias
            boolean reactivar=!creating&&Set.of("Cancelada","Rechazada").contains(String.valueOf(antiguo.get("estado_inscripcion")))&&!Set.of("Cancelada","Rechazada").contains(String.valueOf(estado));
            if(creating||reactivar){int est=((Number)estudiante).intValue();if(!sgcc.modulos.inscripciones.IdentidadInscripcion.valida(jdbc,est))return invalido("El expediente está vinculado a una cuenta incompatible; solicita revisión institucional.");var perfil=jdbc.queryForList("SELECT situacion_registro,numero_control,id_carrera,id_turno,semestre_actual FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",est);if(perfil.isEmpty()||!"Activo".equals(perfil.get(0).get("situacion_registro")))return invalido("El expediente no está activo.");var pf=perfil.get(0);if((!String.valueOf(pf.get("numero_control")).matches("[0-9]{8}")&&!nuevoIngreso.elegible(est))||pf.get("id_carrera")==null||pf.get("id_turno")==null||!(pf.get("semestre_actual") instanceof Number sem)||sem.intValue()<1||sem.intValue()>12)return invalido("Completa el padrón oficial antes de inscribir.");vals.put("semestre_estudiante",pf.get("semestre_actual"));if(nuevoIngreso.elegible(est))vals.put("via_inscripcion","Nuevo ingreso presencial");if(!creditos.permiteInscripcion(est))return invalido("El alumno alcanzó el límite de actividades o créditos; consulta su seguimiento académico.");}
            // Acreditar desde este formulario exige las mismas condiciones que Secretaría
            // (calificación ≥ 70 y asistencia ≥ 80 % de las sesiones del grupo).
            if("Acreditado".equals(String.valueOf(estado))&&!"Acreditado".equals(antiguo.get("estado_inscripcion"))){
                return invalido("La acreditación de actividades debe realizarse mediante Secretaría, con validación y auditoría.");
            }
            List<Map<String,Object>> detalle=jdbc.queryForList("""
                SELECT id_periodo,COALESCE(cupo_liberado,cupo_maximo) AS cupo_maximo,estado_grupo,tipo_grupo,fecha_fin,fecha_cierre_inscripcion FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?
            """,grupo);
            if(detalle.isEmpty())return invalido("El grupo no existe");
            Map<String,Object> dg=detalle.get(0);
            // UI3: no aceptar un selectivo cambiando una celda en el CRUD; registrar dictamen.
            if(!creating&&!reactivar&&"Selectivo".equals(dg.get("tipo_grupo"))&&"Pendiente".equals(antiguo.get("estado_inscripcion")) &&
                (!Set.of("Pendiente","Cancelada").contains(String.valueOf(estado)) || (vals.containsKey("estado_admision")&&!Objects.equals(vals.get("estado_admision"),antiguo.get("estado_admision")))))
                return invalido("Para aceptar o rechazar un selectivo registra el dictamen en Revisiones / Historial de validaciones.");
            // U03/U05: el estado inicial y la vía proceden de la operación real, no del navegador.
            if(creating||reactivar){
                if(!sgcc.modulos.inscripciones.IdentidadInscripcion.tipoValido(dg.get("tipo_grupo")))return invalido("Tipo de grupo no reconocido.");
                estado="Selectivo".equals(dg.get("tipo_grupo"))?"Pendiente":"Inscrito";
                vals.put("estado_inscripcion",estado);
                boolean padronOrdinario=creating && "Extraescolar".equals(dg.get("tipo_grupo")) && nuevoIngreso.elegible(((Number)estudiante).intValue());
                vals.put("estado_admision",padronOrdinario?"Validada":"Pendiente");
                if(creating)vals.put("via_inscripcion",nuevoIngreso.elegible(((Number)estudiante).intValue())?"Nuevo ingreso presencial":"Departamento");else vals.remove("via_inscripcion");
            }else vals.remove("via_inscripcion");
            // El periodo de la inscripción siempre es el del grupo: no se captura a mano.
            Object periodo=((Number)dg.get("id_periodo")).intValue();
            vals.put("id_periodo",periodo);
            if(creating||reactivar){Integer activo=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1 AND periodo_activo=1 AND fecha_fin>=? AND (fecha_inicio<=? OR EXISTS(SELECT 1 FROM dbo.sgcc_ventana_activacion w WHERE w.id_ventana=1 AND w.habilitado=1 AND ? BETWEEN w.fecha_inicio AND w.fecha_fin))",Integer.class,periodo,java.sql.Date.valueOf(diaCampus()),java.sql.Date.valueOf(diaCampus()),java.sql.Date.valueOf(diaCampus()));if(activo==null||activo==0)return invalido("No se permite alta o reactivación en periodos históricos o futuros sin ventana autorizada.");}
            // V20.30.3: altas ordinarias y bajas no alteran periodos cerrados.
            if(creating||reactivar){
                if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo g JOIN dbo.actividad a ON a.id_actividad=g.id_actividad WHERE g.id_grupo=? AND a.estado_publicacion=N'Publicado'",Integer.class,grupo)))return invalido("La actividad no está publicada.");
                if(dg.get("fecha_fin")!=null&&fechaDia(dg.get("fecha_fin")).isBefore(diaCampus()))return invalido("El grupo ya terminó.");
                if(dg.get("fecha_cierre_inscripcion")!=null&&fechaDia(dg.get("fecha_cierre_inscripcion")).isBefore(diaCampus())&&!(creating&&vals.get("semestre_estudiante") instanceof Number sem&&sem.intValue()>1))return invalido("El plazo de inscripción ya terminó.");
            }
            if(!creating&&Set.of("Cancelada","Rechazada").contains(String.valueOf(estado))&&!Objects.equals(estado,antiguo.get("estado_inscripcion"))){
                Integer vigente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1 AND periodo_activo=1 AND fecha_fin>=?",Integer.class,periodo,java.sql.Date.valueOf(diaCampus()));
                if(!Integer.valueOf(1).equals(vigente)||(dg.get("fecha_fin")!=null&&fechaDia(dg.get("fecha_fin")).isBefore(diaCampus())))return invalido("La baja histórica requiere rectificación institucional.");
            }
            if(!Set.of("Cancelada","Rechazada").contains(String.valueOf(estado))){
                if(!(dg.get("cupo_maximo") instanceof Number cupo)||cupo.intValue()<1)return invalido("El grupo requiere un cupo válido.");
                if((creating||reactivar)&&!"Activo".equals(String.valueOf(dg.get("estado_grupo"))))
                    return invalido("No se puede inscribir a un grupo cerrado o inactivo");
                Integer duplicados=jdbc.queryForObject("""
                    SELECT COUNT(*) FROM dbo.inscripcion WITH(UPDLOCK,HOLDLOCK)
                    WHERE id_estudiante=? AND id_periodo=?
                    AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada') AND id_inscripcion<>?
                """,Integer.class,estudiante,periodo,id==null?0:id);
                if(duplicados!=null&&duplicados>0)return invalido("El estudiante ya tiene una inscripción vigente en este periodo");
                Integer ocupados=jdbc.queryForObject("""
                    SELECT COUNT(*) FROM dbo.inscripcion WITH(UPDLOCK,HOLDLOCK)
                    WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada') AND id_inscripcion<>?
                """,Integer.class,grupo,id==null?0:id);
                if(ocupados!=null&&ocupados>=((Number)dg.get("cupo_maximo")).intValue())
                    return invalido("El grupo no tiene cupo disponible. Amplía el cupo antes de registrar la inscripción.");
            }
        }
        if("rubricas".equals(r.key())&&vals.get("ponderacion")!=null){
            Object grupoRubrica=vals.get("id_grupo");
            if(grupoRubrica==null&&id!=null)grupoRubrica=jdbc.query(
                "SELECT id_grupo FROM dbo.rubrica_departamento WHERE id_rubrica=?",
                rs->rs.next()?rs.getInt(1):null,id);
            if(grupoRubrica==null)return invalido("Selecciona un grupo válido para la rúbrica");
            BigDecimal otros=jdbc.queryForObject("""
                SELECT COALESCE(SUM(ponderacion),0) FROM dbo.rubrica_departamento
                WHERE id_grupo=? AND rubrica_activa=1 AND id_rubrica<>?
            """,BigDecimal.class,grupoRubrica,id==null?0:id);
            BigDecimal nuevo=new BigDecimal(vals.get("ponderacion").toString());
            if(otros!=null&&otros.add(nuevo).compareTo(BigDecimal.valueOf(100))>0)
                return invalido("La suma de ponderaciones activas del grupo excedería 100%");
        }
        if("evaluaciones".equals(r.key())&&vals.containsKey("id_evaluable")&&vals.containsKey("id_inscripcion")){
            Integer n=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.actividad_evaluable_departamento a ON a.id_grupo=i.id_grupo WHERE i.id_inscripcion=? AND a.id_evaluable=?",Integer.class,vals.get("id_inscripcion"),vals.get("id_evaluable"));
            if(n==null||n==0)return invalido("La actividad evaluable debe pertenecer al grupo de la inscripción");
        }
        if("evaluables".equals(r.key())&&vals.containsKey("id_rubrica")&&vals.get("id_rubrica")!=null){
            Integer grupo=jdbc.query("SELECT id_grupo FROM dbo.rubrica_departamento WHERE id_rubrica=?",rs->rs.next()?rs.getInt(1):null,vals.get("id_rubrica"));
            Object grupoEsperado=vals.get("id_grupo");
            if(grupoEsperado==null && id!=null)grupoEsperado=jdbc.query("SELECT id_grupo FROM dbo.actividad_evaluable_departamento WHERE id_evaluable=?",rs->rs.next()?rs.getInt(1):null,id);
            if(grupo==null||!grupo.equals(grupoEsperado))return invalido("La rúbrica debe corresponder al mismo grupo");
        }
        if("grupos".equals(r.key())&&id!=null){
            var grupoAnterior=jdbc.queryForMap("SELECT id_periodo,id_actividad,tipo_grupo FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",id);
            boolean identidadDistinta=List.of("id_periodo","id_actividad","tipo_grupo").stream().anyMatch(k->vals.containsKey(k)&&!Objects.equals(vals.get(k),grupoAnterior.get(k)));
            if(identidadDistinta&&jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion WHERE id_grupo=?",Integer.class,id)>0)return invalido("Este grupo ya tiene historial. Crea otro grupo para una actividad, tipo o periodo diferente.");
        }
        if("grupos".equals(r.key())&&(creating||vals.containsKey("cupo_maximo")||vals.containsKey("cupo_liberado"))){
            var cuposPrevios=id==null?Map.<String,Object>of():jdbc.queryForMap("SELECT cupo_maximo,cupo_liberado FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",id);
            Object total=vals.getOrDefault("cupo_maximo",cuposPrevios.get("cupo_maximo"));
            Object liberado=vals.getOrDefault("cupo_liberado",cuposPrevios.get("cupo_liberado"));
            if(!(total instanceof Number max))return invalido("Indica la capacidad total.");
            int efectivo=liberado==null?max.intValue():((Number)liberado).intValue();
            if(efectivo<0||efectivo>max.intValue())return invalido("Los cupos habilitados deben estar entre cero y la capacidad total.");
            if(id!=null){
                Integer activos=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')",Integer.class,id);
                if(activos!=null&&efectivo<activos)return invalido("No reduzcas los cupos habilitados por debajo de los inscritos: "+activos);
            }
        }
        if("grupos".equals(r.key())&&vals.containsKey("cupo_maximo")&&id!=null){
            Integer inscritos=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.inscripcion WHERE id_grupo=?
                AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')
            """,Integer.class,id);
            if(inscritos!=null&&((Number)vals.get("cupo_maximo")).intValue()<inscritos)
                return invalido("El cupo máximo no puede ser menor a las inscripciones vigentes: "+inscritos);
        }
        if("calificaciones".equals(r.key())){
            Object insc=vals.get("id_inscripcion");
            if(insc==null&&id!=null)insc=jdbc.query("SELECT id_inscripcion FROM dbo.calificacion WHERE id_calificacion=?",
                rs->rs.next()?rs.getInt(1):null,id);
            if(insc!=null){
                if(id!=null&&!Objects.equals(String.valueOf(insc),String.valueOf(jdbc.queryForObject("SELECT id_inscripcion FROM dbo.calificacion WHERE id_calificacion=?",Integer.class,id))))return invalido("No reasignes una calificación a otra inscripción.");
                bloquearExpedienteAcademico(insc);
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.calificacion WHERE id_inscripcion=? AND id_calificacion<>?",Integer.class,insc,id==null?0:id)>0)return invalido("Ya existe una calificación final; modifica la existente o solicita revisión de duplicados.");
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_evidencia WHERE id_inscripcion=?",Integer.class,insc)>0)return invalido("La calificación es evidencia de un crédito validado.");
                Integer vigente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion WHERE id_inscripcion=? AND estado_inscripcion IN(N'Inscrito',N'Activo')",Integer.class,insc);
                if(vigente==null||vigente==0)return invalido("La inscripción no está aceptada o está cerrada; no admite calificación");
                // V20.30.5: misma rúbrica para captura administrativa y docente.
                Integer grupoNota=jdbc.queryForObject("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",Integer.class,insc);
                Integer esperada=sgcc.modulos.maestros.MaestroService.calificacionCalculada(jdbc,Integer.parseInt(String.valueOf(insc)),grupoNota);
                Object propuesta=vals.containsKey("calificacion")?vals.get("calificacion"):id==null?null:jdbc.queryForObject("SELECT calificacion FROM dbo.calificacion WHERE id_calificacion=?",BigDecimal.class,id);
                if(esperada==null||propuesta==null||new BigDecimal(String.valueOf(propuesta)).compareTo(BigDecimal.valueOf(esperada))!=0)
                    return invalido("La nota debe coincidir con la rúbrica completa. Las rectificaciones requieren revisión institucional.");
                // Misma protección que en el portal docente: con constancia emitida la nota queda fija.
                Integer constancia=jdbc.queryForObject("""
                    SELECT COUNT(*) FROM dbo.constancia co
                    JOIN dbo.inscripcion i ON i.id_estudiante=co.id_estudiante
                    JOIN dbo.grupo g ON g.id_grupo=i.id_grupo AND g.id_actividad=co.id_actividad
                    WHERE i.id_inscripcion=? AND co.estado_constancia<>N'Cancelada'
                    AND NOT EXISTS(SELECT 1 FROM dbo.sgcc_credito_extraescolar k WHERE k.id_constancia_historica=co.id_constancia)
                    """,Integer.class,insc);
                if(constancia!=null&&constancia>0)return ResponseEntity.status(409).body(Map.of("mensaje",
                    "El estudiante ya tiene una constancia en esta actividad; cancélala antes de modificar la calificación"));
            }
        }
        if("asistencias".equals(r.key())){
            if(vals.get("fecha_clase")!=null&&fechaDia(vals.get("fecha_clase")).isAfter(diaCampus()))
                return invalido("No se admite asistencia de fechas futuras");
            Object ins=vals.get("id_inscripcion");
            if(ins==null && id!=null)ins=jdbc.query("SELECT id_inscripcion FROM dbo.asistencia WHERE id_asistencia=?",
                rs->rs.next()?rs.getInt(1):null,id);
            if(ins!=null){
                if(id!=null&&!Objects.equals(String.valueOf(ins),String.valueOf(jdbc.queryForObject("SELECT id_inscripcion FROM dbo.asistencia WHERE id_asistencia=?",Integer.class,id))))return invalido("No reasignes una asistencia a otra inscripción.");
                bloquearExpedienteAcademico(ins);
                Object fecha=vals.containsKey("fecha_clase")?vals.get("fecha_clase"):id==null?null:jdbc.query("SELECT fecha_clase FROM dbo.asistencia WHERE id_asistencia=?",rs->rs.next()?rs.getObject(1):null,id);
                if(fecha==null||fechaDia(fecha).isAfter(diaCampus()))return invalido("Fecha de asistencia inválida o futura.");
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_sesion_vigente v JOIN dbo.inscripcion i ON i.id_grupo=v.id_grupo WHERE i.id_inscripcion=? AND v.fecha=? AND v.tipo=N'SUSPENDIDA'",Integer.class,ins,java.sql.Date.valueOf(fechaDia(fecha)))>0)return invalido("Sesión suspendida; no se permiten asistencias.");
                if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE i.id_inscripcion=? AND p.periodo_actual=1 AND p.periodo_activo=1",Integer.class,ins)))return invalido("Asistencia histórica requiere rectificación institucional.");
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.asistencia a JOIN dbo.inscripcion i ON i.id_inscripcion=a.id_inscripcion WHERE i.id_grupo=(SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?) AND CAST(a.fecha_clase AS date)=?",Integer.class,ins,java.sql.Date.valueOf(fechaDia(fecha)))==0)return invalido("Una sesión nueva requiere el pase de lista completo del grupo desde Docente.");
                Integer dentro=jdbc.queryForObject("""
                    SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.grupo g ON g.id_grupo=i.id_grupo JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
                    WHERE i.id_inscripcion=? AND CAST(? AS date) BETWEEN CAST(p.fecha_inicio AS date) AND CAST(p.fecha_fin AS date)
                      AND (g.fecha_inicio IS NULL OR CAST(? AS date)>=CAST(g.fecha_inicio AS date))
                      AND (g.fecha_fin IS NULL OR CAST(? AS date)<=CAST(g.fecha_fin AS date))
                    """,Integer.class,ins,java.sql.Date.valueOf(fechaDia(fecha)),java.sql.Date.valueOf(fechaDia(fecha)),java.sql.Date.valueOf(fechaDia(fecha)));
                if(!Integer.valueOf(1).equals(dentro))return invalido("La fecha de asistencia no pertenece al grupo o periodo.");
                Integer repetida=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.asistencia WHERE id_inscripcion=? AND CAST(fecha_clase AS date)=? AND id_asistencia<>?",Integer.class,ins,java.sql.Date.valueOf(fechaDia(fecha)),id==null?0:id);
                if(repetida!=null&&repetida>0)return invalido("Ya existe asistencia para esa inscripción y fecha; requiere revisión.");
                Integer vigente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion WHERE id_inscripcion=? AND estado_inscripcion IN(N'Inscrito',N'Activo')",Integer.class,ins);
                if(vigente==null||vigente==0)return invalido("La inscripción no está aceptada o está cerrada; no admite asistencia");
                Integer finales=jdbc.queryForObject("""
                    SELECT COUNT(*) FROM dbo.calificacion c JOIN dbo.inscripcion i ON i.id_inscripcion=c.id_inscripcion
                    WHERE i.id_grupo=(SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?)
                    """,Integer.class,ins);
                if(finales!=null&&finales>0)return ResponseEntity.status(409).body(Map.of("mensaje",
                    "Hay calificaciones finales en este grupo. La asistencia no puede modificarse sin revisión académica."));
            }
        }
        if("constancias".equals(r.key()) && vals.get("fecha_terminacion")!=null
                && fechaDia(vals.get("fecha_terminacion")).isAfter(diaCampus()))
            return invalido("La fecha real de terminación no puede estar en el futuro.");
        // Al editar también: cambiar de estudiante/actividad o reactivar una cancelada exige el mismo requisito.
        boolean revisarConstancia="constancias".equals(r.key())&&creating;
        Object estConst=vals.get("id_estudiante"),actConst=vals.get("id_actividad");
        if("constancias".equals(r.key())&&!creating&&id!=null){
            Map<String,Object> previa=jdbc.queryForList("SELECT id_estudiante,id_actividad,estado_constancia FROM dbo.constancia WHERE id_constancia=?",id)
                .stream().findFirst().orElse(Map.of());
            if(estConst==null)estConst=previa.get("id_estudiante");
            if(actConst==null)actConst=previa.get("id_actividad");
            boolean cambia=!String.valueOf(estConst).equals(String.valueOf(previa.get("id_estudiante")))
                ||!String.valueOf(actConst).equals(String.valueOf(previa.get("id_actividad")));
            boolean reactiva="Cancelada".equals(String.valueOf(previa.get("estado_constancia")))
                &&vals.get("estado_constancia")!=null&&!"Cancelada".equals(String.valueOf(vals.get("estado_constancia")));
            revisarConstancia=cambia||reactiva;
        }
        if(revisarConstancia)return invalido("Las nuevas constancias se validan desde Secretaría > Seguimiento de créditos. Las históricas conservan su folio.");

        return null;
    }

    /** Serializa contra Secretaría y otras emisiones: evita dos constancias
     * activas simultáneas para el mismo alumno. Requiere @Transactional.
     * La restricción UNIQUE filtrada se recomienda solo tras sanear legados. */
    // GUÍA: Auxiliar de bloquear estudiante constancia: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante. Llama a: query.
    // Entradas: Object idEstudiante.
    private void bloquearEstudianteConstancia(Object idEstudiante){
        if(idEstudiante==null)throw new IllegalArgumentException("Selecciona al estudiante de la constancia.");
        Integer existe=jdbc.query("SELECT id_estudiante FROM dbo.estudiante WITH (UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",
            rs->rs.next()?rs.getInt(1):null,idEstudiante);
        if(existe==null)throw new IllegalArgumentException("El estudiante de la constancia no existe.");
    }

    /** Estudiante + actividad que YA cumplen el requisito de constancia y aún no tienen una activa. */
    // GUÍA: Auxiliar de constancias elegibles: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession s.
    public ResponseEntity<?> constanciasElegibles(HttpSession s){
        if(!jefe(s))return forbidden();
        // H02: una ruta retirada no debe simular que no existen estudiantes elegibles.
        return ResponseEntity.status(410).body(Map.of("mensaje","La elegibilidad se consulta en Seguimiento de créditos; esta ruta antigua no emite constancias."));
    }
    // GUÍA: Auxiliar de meta: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession s.
    public ResponseEntity<?> meta(HttpSession s){
        if(!jefe(s))return forbidden();
        List<Map<String,Object>> result=new ArrayList<>();
        for(Recurso r:RECURSOS.values()){
            if("usuarios".equals(r.key()))continue;
            if(!inventarioHabilitado && Set.of("inventario","movimientos").contains(r.key()))continue;
            result.add(Map.of("key",r.key(),"title",r.title(),"pk",r.pk(),"display",r.display(),
                "editable",editable(r),"deletable",editable(r)&&r.softField()!=null&&BAJA_MANUAL_PERMITIDA.contains(r.key()),
                "hardDeletable",eliminable(r),
                "fields",r.fields()));
        }
        return ResponseEntity.ok(result);
    }
    /** Proxy de sólo lectura al catálogo de municipios del INEGI; nunca recibe un URL arbitrario. */
    // GUÍA: Auxiliar de municipios: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String estado, HttpSession s.
    public ResponseEntity<?> municipios(String estado,HttpSession s){
        if(!jefe(s))return forbidden();
        String clave=SedeGeografica.codigoEstado(estado);
        if(clave==null)return invalido("Entidad federativa inválida.");
        try{
            java.net.http.HttpClient client=java.net.http.HttpClient.newBuilder()
                .connectTimeout(java.time.Duration.ofSeconds(3)).followRedirects(java.net.http.HttpClient.Redirect.NEVER).build();
            java.net.http.HttpRequest req=java.net.http.HttpRequest.newBuilder()
                .uri(java.net.URI.create("https://gaia.inegi.org.mx/wscatgeo/v2/mgem/"+clave))
                .timeout(java.time.Duration.ofSeconds(5)).header("Accept","application/json").GET().build();
            java.net.http.HttpResponse<String> rsp=client.send(req,java.net.http.HttpResponse.BodyHandlers.ofString());
            if(rsp.statusCode()!=200 || rsp.body().length()>1_000_000)
                return ResponseEntity.status(503).body(Map.of("mensaje","INEGI no respondió correctamente. Puedes capturar el municipio manualmente."));
            return ResponseEntity.ok().contentType(org.springframework.http.MediaType.APPLICATION_JSON).body(rsp.body());
        }catch(java.io.IOException ex){return ResponseEntity.status(503).body(Map.of("mensaje","INEGI no está disponible. Puedes capturar el municipio manualmente."));}
         catch(InterruptedException ex){Thread.currentThread().interrupt();return ResponseEntity.status(503).body(Map.of("mensaje","Se interrumpió la consulta de municipios."));}
    }

    /** SGCC V20.26 | Directorio oficial TecNM descargado de un anexo institucional de 2026.
     * No se insertan automáticamente 254/256 registros si la fuente solo presenta 225.
     * Filtra por entidad federativa y texto; no modifica destinos guardados. */
    // GUÍA: Auxiliar de directorio tecnm: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_directorio_tecnm_2026. Llama a: queryForList.
    // Entradas: String estado, String buscar, HttpSession s.
    public ResponseEntity<?> directorioTecnm(String estado,String buscar,HttpSession s){
        if(!jefe(s))return forbidden();
        String e=estado==null?"":estado.trim(),q=buscar==null?"":buscar.trim();
        if(e.length()>40||q.length()>80||( !e.isEmpty() && !SedeGeografica.estadoValido(e)))
            return invalido("Filtros de estado o texto inválidos.");
        try{
            return ResponseEntity.ok(jdbc.queryForList("""
                SELECT TOP (400) nombre_plantel AS nombre, entidad_federativa AS estado,
                       region_numero AS region
                  FROM dbo.sgcc_directorio_tecnm_2026
                 WHERE (?=N'' OR entidad_federativa=?)
                   AND (?=N'' OR nombre_plantel LIKE N'%'+?+N'%')
                 ORDER BY entidad_federativa,nombre_plantel
                """, e,e,q,q));
        }catch(org.springframework.dao.DataAccessException ex){
            return ResponseEntity.status(503).body(Map.of("mensaje",
                "Falta el directorio TecNM. Ejecuta database/11_LUGARES_EXTERNOS_V20_26.sql en la base de pruebas."));
        }
    }

    /** SGCC V20.26 | Consulta bajo URL fija al Catálogo Geoestadístico INEGI V2.
     * municipioClave debe ser la clave de tres dígitos devuelta por /municipios;
     * no se aceptan URLs suministradas por el navegador. */
    // GUÍA: Auxiliar de localidades: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: [0-9]{3}.
    // Entradas: String estado, String municipioClave, HttpSession s.
    public ResponseEntity<?> localidades(String estado,String municipioClave,HttpSession s){
        if(!jefe(s))return forbidden();
        String e=SedeGeografica.codigoEstado(estado);
        if(e==null || municipioClave==null || !municipioClave.matches("[0-9]{3}"))
            return invalido("Estado o clave municipal inválidos.");
        try{
            java.net.http.HttpClient client=java.net.http.HttpClient.newBuilder()
                .connectTimeout(java.time.Duration.ofSeconds(3))
                .followRedirects(java.net.http.HttpClient.Redirect.NEVER).build();
            java.net.http.HttpRequest request=java.net.http.HttpRequest.newBuilder()
                .uri(java.net.URI.create("https://gaia.inegi.org.mx/wscatgeo/v2/localidades/"+e+"/"+municipioClave))
                .timeout(java.time.Duration.ofSeconds(8)).header("Accept","application/json").GET().build();
            java.net.http.HttpResponse<String> response=client.send(request,java.net.http.HttpResponse.BodyHandlers.ofString());
            if(response.statusCode()!=200 || response.body().length()>8_000_000)
                return ResponseEntity.status(503).body(Map.of("mensaje","No se pudo cargar la lista de localidades. Captura la ciudad manualmente."));
            return ResponseEntity.ok().contentType(org.springframework.http.MediaType.APPLICATION_JSON).body(response.body());
        }catch(java.io.IOException ex){return ResponseEntity.status(503).body(Map.of("mensaje","INEGI no está disponible. Puedes escribir la localidad manualmente."));}
         catch(InterruptedException ex){Thread.currentThread().interrupt();return ResponseEntity.status(503).body(Map.of("mensaje","Se interrumpió la consulta al INEGI."));}
    }

    /** Los géneros se consultan exclusivamente desde el catálogo SQL, nunca desde opciones fijas del HTML. */
    // GUÍA: Auxiliar de generos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: generos.
    // Entradas: HttpSession s.
    public ResponseEntity<?> generos(HttpSession s){
        if(!jefe(s))return forbidden();
        return ResponseEntity.ok(repo.generos());
    }
    /** Catálogo de carreras ofertadas por el ITCH. Se guarda el código de la carrera en estudiante.id_carrera. */
    // GUÍA: Auxiliar de carreras: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: carreras.
    // Entradas: HttpSession s.
    public ResponseEntity<?> carreras(HttpSession s){
        if(!jefe(s))return forbidden();
        return ResponseEntity.ok(repo.carreras());
    }

    /** El formulario de edición usa la fila completa, no la proyección de Grupos y cupos. */
    /** Evita errores SQL 207 al abrir sedes de V20.9 en bases aún sin migrar. */
    // GUÍA: Auxiliar de requiere migracion v209: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_plantel_destino, lugar. Llama a: queryForObject.
    // Entradas: String key, boolean escritura.
    private boolean requiereMigracionV209(String key,boolean escritura){
        if(!Set.of("lugares","planteles").contains(key) && !(escritura&&"eventos".equals(key)))return false;
        try{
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
            return listo==null||listo!=1;
        }catch(RuntimeException ex){throw ex;}
    }
    // UI13.24: no abrir el editor si aún falta instalar su columna persistente.
    // GUÍA: Auxiliar de falta migracion sesiones: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo, TR_sgcc_sesion_conjunta_ui1324. Llama a: queryForObject.
    // Entradas: String key.
    private boolean faltaMigracionSesiones(String key){
        return "grupos".equals(key)&&!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT CASE WHEN COL_LENGTH(N'dbo.grupo',N'sesion_conjunta') IS NOT NULL AND OBJECT_ID(N'dbo.TR_sgcc_sesion_conjunta_ui1324',N'TR') IS NOT NULL THEN 1 ELSE 0 END",Integer.class));
    }
    // GUÍA: Auxiliar de aviso migracion sesiones: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private static ResponseEntity<?> avisoMigracionSesiones(){return ResponseEntity.status(409).body(Map.of("mensaje","Aplica primero database/42_SGCC_BD_UI13_24_SESIONES_CONJUNTAS.sql sobre SGCC_BD."));}
    // GUÍA: Auxiliar de aviso migracion v209: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private static ResponseEntity<?> avisoMigracionV209(){
        return ResponseEntity.status(409).body(Map.of("mensaje",
            "Este módulo requiere la migración 04 de SGCC V20.9. Haz un respaldo y aplícala primero en SGCC_QA; el resto del sistema sigue disponible."));
    }
    // GUÍA: Consulta o preparación de obtener. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Llama a: obtener.
    // Entradas: String key, int id, HttpSession s.
    public ResponseEntity<?> obtener(String key,int id,HttpSession s){
        if(!jefe(s))return forbidden();
        Recurso r=recurso(key);if(r==null)return invalido("Apartado no disponible");
        if(requiereMigracionV209(key,false))return avisoMigracionV209();
        if(faltaMigracionSesiones(key))return avisoMigracionSesiones();
        Map<String,Object> fila=repo.obtener(r,id);
        return fila==null?ResponseEntity.status(404).body(Map.of("mensaje","Registro no encontrado"))
            :ResponseEntity.ok(fila);
    }

    /** Actualiza el nombre visible del profesor desde la cuenta del empleado, no desde texto libre. */
    // GUÍA: Auxiliar de sincronizar docente grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo, empleado. Llama a: query, queryForList.
    // Entradas: Map<String, Object> vals, Integer grupoId.
    private void sincronizarDocenteGrupo(Map<String,Object> vals,Integer grupoId){
        if(!vals.containsKey("id_empleado"))return;
        Object idEmpleado=vals.get("id_empleado");
        if(idEmpleado==null){
            if(grupoId!=null){
                Integer actual=jdbc.query("SELECT id_empleado FROM dbo.grupo WHERE id_grupo=?",
                    rs->rs.next()?(Integer)rs.getObject(1):null,grupoId);
                // Si es un registro legado SIN FK, conservar docente_texto histórico.
                if(actual!=null)vals.put("docente_texto",null);
            }
            return;
        }
        List<Map<String,Object>> docente=jdbc.queryForList("""
            SELECT nombres,primerApellido,segundoApellido,EstadoEmpleado
            FROM dbo.empleado WHERE id_empleado=?
        """,idEmpleado);
        if(docente.isEmpty()||!"Activo".equals(String.valueOf(docente.get(0).get("EstadoEmpleado"))))
            throw new IllegalArgumentException("Selecciona un docente activo del catálogo.");
        Object actualDoc=grupoId==null?null:jdbc.query("SELECT id_empleado FROM dbo.grupo WHERE id_grupo=?",rs->rs.next()?rs.getObject(1):null,grupoId);
        if(actualDoc==null||!String.valueOf(actualDoc).equals(String.valueOf(idEmpleado))){
            String motivo=motivoDocenteNoAsignable(idEmpleado);
            if(motivo!=null)throw new IllegalArgumentException(motivo);
        }
        Map<String,Object> persona=docente.get(0);
        String texto=java.util.stream.Stream.of(persona.get("nombres"),persona.get("primerApellido"),persona.get("segundoApellido"))
            .filter(x->x!=null&&!String.valueOf(x).isBlank()).map(String::valueOf)
            .collect(java.util.stream.Collectors.joining(" "));
        ValidacionesEntrada.validar("grupo","docente_texto",texto);
        vals.put("docente_texto",texto);
    }
    // GUÍA: Comprobación de validar horario grupo. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: grupo, periodo, lugar. Llama a: queryForList, queryForObject, queryForMap.
    // Entradas: Map<String, Object> vals, Integer grupoId.
    private String validarHorarioGrupo(Map<String,Object> vals,Integer grupoId){
        // Datos actuales del grupo para lo que no venga en la petición.
        Map<String,Object> actual=grupoId==null?Map.of():jdbc.queryForList(
            "SELECT horario_texto,id_periodo,id_lugar,id_empleado,estado_grupo,horas_por_dia,tipo_grupo,id_actividad,cupo_maximo,sesion_conjunta FROM dbo.grupo WHERE id_grupo=?",grupoId)
            .stream().findFirst().orElse(Map.of());
        Object horasDia=vals.get("horas_por_dia");
        if(horasDia!=null&&!String.valueOf(horasDia).isBlank()
           &&!HorarioSemanal.mismoValor(horasDia,actual.get("horas_por_dia"))){
            int h;
            try{h=Integer.parseInt(String.valueOf(horasDia).trim());}
            catch(NumberFormatException e){throw new IllegalArgumentException("Horas por día: escribe un número entero de horas");}
            if(h<1||h>8)throw new IllegalArgumentException("Horas por día: permitido de 1 a 8 horas");
        }
        String horario=vals.containsKey("horario_texto")
            ?(vals.get("horario_texto")==null?null:String.valueOf(vals.get("horario_texto")))
            :(String)actual.get("horario_texto");
        if(grupoId!=null && java.util.stream.Stream.of("horario_texto","id_lugar","id_empleado","horas_por_dia","sesion_conjunta")
            .anyMatch(k->vals.containsKey(k)&&!HorarioSemanal.mismoValor(vals.get(k),actual.get(k)))) {
            Integer editable=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.grupo g WITH(UPDLOCK,HOLDLOCK) JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
                WHERE g.id_grupo=? AND g.estado_grupo IN(N'Activo',N'Planeacion') AND p.periodo_actual=1 AND p.periodo_activo=1
                  AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)>=?
                """,Integer.class,grupoId,java.sql.Date.valueOf(diaCampus()));
            if(!Integer.valueOf(1).equals(editable))throw new IllegalArgumentException("Grupo histórico o cerrado: requiere rectificación autorizada.");
        }
        // UI13.22: Planeacion es editable; solo activar una propuesta completa y vigente.
        Object estadoEfectivo=vals.getOrDefault("estado_grupo",actual.get("estado_grupo"));
        boolean activar="Activo".equals(estadoEfectivo)&&!"Activo".equals(actual.get("estado_grupo"));
        // No borrar datos indispensables de un grupo que continúa activo mediante este editor.
        if("Activo".equals(estadoEfectivo)&&!activar&&List.of("id_empleado","id_lugar","horas_por_dia","horario_texto").stream().anyMatch(k->vals.containsKey(k)&&!HorarioSemanal.mismoValor(vals.get(k),actual.get(k))&&(vals.get(k)==null||String.valueOf(vals.get(k)).isBlank())))
            throw new IllegalArgumentException("Un grupo activo requiere docente, lugar, horas por día y horario semanal.");
        if(activar){
            Object periodo=vals.getOrDefault("id_periodo",actual.get("id_periodo"));
            if(periodo==null||!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1 AND periodo_activo=1 AND fecha_fin>=?",Integer.class,periodo,java.sql.Date.valueOf(diaCampus()))))
                throw new IllegalArgumentException("Solo se puede activar un grupo del periodo vigente.");
            if(grupoId!=null && !Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE g.id_grupo=? AND g.estado_grupo IN(N'Activo',N'Planeacion',N'Inactivo') AND p.periodo_actual=1 AND p.periodo_activo=1 AND COALESCE(g.fecha_fin,p.fecha_fin)>=?",Integer.class,grupoId,java.sql.Date.valueOf(diaCampus()))))
                throw new IllegalArgumentException("Grupo histórico o cerrado: requiere rectificación autorizada.");
            Object docente=vals.getOrDefault("id_empleado",actual.get("id_empleado"));
            Object lugar=vals.getOrDefault("id_lugar",actual.get("id_lugar"));
            Object horas=vals.getOrDefault("horas_por_dia",actual.get("horas_por_dia"));
            if(docente==null||lugar==null||horas==null||horario==null||horario.isBlank())
                throw new IllegalArgumentException("Para activar el grupo completa docente, lugar, horas por día y horario semanal.");
            String motivo=motivoDocenteNoAsignable(docente);
            if(motivo!=null)throw new IllegalArgumentException(motivo);
            if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.lugar WHERE id_lugar=? AND lugar_activo=1 AND COALESCE(ambito_espacio,N'Interno')=N'Interno'",Integer.class,lugar)))
                throw new IllegalArgumentException("Selecciona un lugar interno activo para activar el grupo.");
        }
        if(horario==null||horario.isBlank()){
            if(grupoId!=null&&vals.containsKey("horario_texto")&&!Objects.equals(actual.get("horario_texto"),horario))ProgramacionService.validarEdicionHabitual(jdbc,grupoId,horario,null,null);
            return "Planeacion".equals(estadoEfectivo)?"Grupo guardado en Planeación; falta definir el horario.":null;
        }
        boolean horarioNuevo=grupoId==null||!java.util.Objects.equals(actual.get("horario_texto"),horario);
        if(activar||horarioNuevo||vals.containsKey("tipo_grupo")&&!Objects.equals(actual.get("tipo_grupo"),vals.get("tipo_grupo")))HorarioSemanal.validar(horario,"Selectivo".equals(vals.getOrDefault("tipo_grupo",actual.get("tipo_grupo")))); // Los horarios legados no se reescriben.
        // UI3: enviar el mismo valor del formulario no es cambiar un horario histórico.
        if (activar || horarioNuevo || (horasDia != null && !String.valueOf(horasDia).isBlank()
                && !HorarioSemanal.mismoValor(horasDia,actual.get("horas_por_dia")))) {
            Object limite = horasDia == null ? actual.get("horas_por_dia") : horasDia;
            if (limite != null && !String.valueOf(limite).isBlank()) {
                try {
                    int horas = new java.math.BigDecimal(String.valueOf(limite)).intValueExact();
                    HorarioSemanal.validarHorasPorDia(horario,horas);
                } catch (ArithmeticException | NumberFormatException ex) {
                    throw new IllegalArgumentException("Horas por día: solo se permiten enteros de 1 a 8.",ex);
                }
            }
        }
        Object periodo=vals.containsKey("id_periodo")?vals.get("id_periodo"):actual.get("id_periodo");
        Object lugar=vals.containsKey("id_lugar")?vals.get("id_lugar"):actual.get("id_lugar");
        Object docente=vals.containsKey("id_empleado")?vals.get("id_empleado"):actual.get("id_empleado");
        Object estado=vals.containsKey("estado_grupo")?vals.get("estado_grupo"):actual.get("estado_grupo");
        if(periodo==null||Set.of("Inactivo","Cancelado","Cerrado","Concluido").contains(String.valueOf(estado)))return null;
        boolean cambioRelevante=horarioNuevo||vals.containsKey("tipo_grupo")&&!Objects.equals(actual.get("tipo_grupo"),vals.get("tipo_grupo"))||!java.util.Objects.equals(actual.get("estado_grupo"),estado)||!java.util.Objects.equals(String.valueOf(actual.get("id_lugar")),String.valueOf(lugar))
            ||!java.util.Objects.equals(String.valueOf(actual.get("id_empleado")),String.valueOf(docente))
            ||!java.util.Objects.equals(String.valueOf(actual.get("id_periodo")),String.valueOf(periodo));
        // UI13.24: cambios de autorización, deporte o capacidad deben revalidar el empalme.
        cambioRelevante |= List.of("sesion_conjunta","id_actividad","cupo_maximo").stream().anyMatch(k->vals.containsKey(k)&&!HorarioSemanal.mismoValor(vals.get(k),actual.get(k)));
        if(!cambioRelevante && !"Planeacion".equals(estado))return null;
        // No omitir la protección de ajustes de sesiones de un grupo operativo.
        ProgramacionService.validarEdicionHabitual(jdbc,grupoId,horario,lugar,docente);
        try {
            Map<String,Object> contexto=new java.util.HashMap<>(jdbc.queryForMap(HorarioSemanal.SQL_CONTEXTO,lugar,vals.getOrDefault("id_actividad",actual.get("id_actividad"))));
            contexto.put("cupo_maximo",vals.getOrDefault("cupo_maximo",actual.get("cupo_maximo")));
            contexto.put("sesion_conjunta",vals.getOrDefault("sesion_conjunta",actual.get("sesion_conjunta")));
            HorarioSemanal.validarChoques(horario,lugar,docente,contexto,
                jdbc.queryForList(HorarioSemanal.SQL_GRUPOS_VIGENTES,periodo,grupoId==null?0:grupoId,lugar,lugar,docente,docente));
        } catch(IllegalArgumentException conflicto) {
            // Una propuesta puede conservar un empalme sin abrir inscripciones.
            if(!"Planeacion".equals(estado)||"Activo".equals(actual.get("estado_grupo")))throw conflicto;
            return "Guardado en Planeación, sin publicar. Advertencia: "+conflicto.getMessage();
        }
        if("Planeacion".equals(estado)&&(docente==null||lugar==null))return "Guardado en Planeación; falta asignar docente o lugar.";
        return null;
    }
    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Entradas: String key, HttpSession s.
    public ResponseEntity<?> listar(String key,HttpSession s){return listar(key,false,s);}
    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Llama a: listar.
    // Entradas: String key, boolean soloActual, HttpSession s.
    public ResponseEntity<?> listar(String key,boolean soloActual,HttpSession s){
        if(!jefe(s))return forbidden();
        Recurso r=recurso(key);if(r==null)return invalido("Apartado no disponible");
        if(requiereMigracionV209(key,false))return avisoMigracionV209();
        if(faltaMigracionSesiones(key))return avisoMigracionSesiones();
        return ResponseEntity.ok(repo.listar(r,soloActual));
    }
    /**
     * SGCC V20.27.2 | LUGARES: listado separado por ámbito, siempre autorizado
     * por Jefatura. Conservamos /datos/lugares (legacy) para no romper módulos.
     * La pantalla usa ahora /api/jefe/lugares/por-ambito?ambito=Interno|Externo.
     */
    // GUÍA: Consulta o preparación de listar lugares por ambito. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Llama a: listarLugaresPorAmbito.
    // Entradas: String ambito, HttpSession sesion.
    public ResponseEntity<?> listarLugaresPorAmbito(String ambito, HttpSession sesion) {
        if (!jefe(sesion)) return forbidden();
        if (!"Interno".equals(ambito) && !"Externo".equals(ambito))
            return invalido("El ámbito debe ser Interno o Externo.");
        if (requiereMigracionV209("lugares",false)) return avisoMigracionV209();
        return ResponseEntity.ok(repo.listarLugaresPorAmbito(ambito));
    }

    /**
     * SGCC V20.27 | Lista paginada del apartado Estudiantes.
     * Solo Jefatura autenticada puede consultarla; se preserva /datos/{key}
     * para todos los selectores y referencias de módulos previos.
     */
    // GUÍA: Consulta o preparación de listar estudiantes pagina. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Llama a: listarEstudiantesPagina.
    // Entradas: int pagina, int limite, String buscar, HttpSession sesion.
    public ResponseEntity<?> listarEstudiantesPagina(int pagina, int limite, String buscar, HttpSession sesion) {
        if(!jefe(sesion)) return forbidden();
        try {
            return ResponseEntity.ok(repo.listarEstudiantesPagina(pagina,limite,buscar));
        } catch(IllegalArgumentException error) {
            return invalido(error.getMessage());
        }
    }

    /** SGCC V20.28.3 | Reemisión solamente por Jefatura autorizada. */
    // GUÍA: Auxiliar de reenviar invitacion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int id, HttpSession sesion.
    public ResponseEntity<?> reenviarInvitacion(int id, HttpSession sesion){
        if(!jefe(sesion))return forbidden();
        invitaciones.reenviar(id);
        return ResponseEntity.ok(Map.of("mensaje","Se reenviaron códigos nuevos de correo y SMS. Los anteriores quedaron invalidados."));
    }

    // V20.28.9: resolver nombre en servidor, también para peticiones REST directas.
    // GUÍA: Auxiliar de asignar nombre grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo. Llama a: queryForMap.
    // Entradas: Map<String, Object> vals, Integer id.
    private void asignarNombreGrupo(Map<String,Object> vals,Integer id){
        Map<String,Object> anterior=id==null?Map.of():jdbc.queryForMap("SELECT id_actividad,id_periodo,tipo_grupo FROM dbo.grupo WHERE id_grupo=?",id);
        Object actividad=vals.getOrDefault("id_actividad",anterior.get("id_actividad"));
        Object periodo=vals.getOrDefault("id_periodo",anterior.get("id_periodo"));
        if(!(actividad instanceof Number a)||!(periodo instanceof Number p))
            throw new IllegalArgumentException("Selecciona actividad y periodo antes de asignar el grupo.");
        // UI13.25: el nombre enviado por el cliente nunca decide la asignación.
        String tipo=String.valueOf(vals.getOrDefault("tipo_grupo",anterior.getOrDefault("tipo_grupo","Extraescolar")));
        if(!Set.of("Extraescolar","Selectivo").contains(tipo))throw new IllegalArgumentException("Selecciona un tipo de grupo válido.");
        vals.put("nombre_grupo",sgcc.modulos.actividades.AsignacionNombreGrupo.asignar(jdbc,a.intValue(),p.intValue(),tipo,id));
    }
    /** Vista previa de la asignación automática por actividad, periodo y tipo. */
    // GUÍA: Auxiliar de nombres grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo. Llama a: queryForList.
    // Entradas: int actividad, int periodo, String tipo, Integer excluir, HttpSession sesion.
    public ResponseEntity<?> nombresGrupo(int actividad,int periodo,String tipo,Integer excluir,HttpSession sesion){
        if(!jefe(sesion))return forbidden();
        if(actividad<=0||periodo<=0||!Set.of("Extraescolar","Selectivo").contains(tipo))return invalido("Selecciona actividad, periodo y tipo.");
        var usados=sgcc.modulos.actividades.AsignacionNombreGrupo.usados(jdbc,actividad,periodo,tipo,excluir);
        var ocupados=usados.stream().map(sgcc.modulos.actividades.NombresGrupo::normalizar).toList();
        var libres=sgcc.modulos.actividades.NombresGrupo.OPCIONES.stream().filter(n->!ocupados.contains(n)).toList();
        String nombre=libres.isEmpty()?"":libres.get(0);
        if(excluir!=null){
            var filas=jdbc.queryForList("SELECT nombre_grupo FROM dbo.grupo WHERE id_grupo=? AND id_actividad=? AND id_periodo=? AND tipo_grupo=?",excluir,actividad,periodo,tipo);
            if(!filas.isEmpty())nombre=String.valueOf(filas.get(0).get("nombre_grupo"));
        }
        return ResponseEntity.ok(Map.of("disponibles",libres,"automatico",nombre));
    }
    // GUÍA: Operación de crear. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: inscripcion, periodo, estudiante, validacion_departamento, inventario_articulo, inventario_movimiento, grupo.
    // Entradas: String key, Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> crear(String key,Map<String,Object> body,HttpSession s){
        if(!jefe(s))return forbidden();
        Recurso r=recurso(key);if(r==null||!editable(r))return forbidden();
        if(requiereMigracionV209(key,true))return avisoMigracionV209();
        if(faltaMigracionSesiones(key))return avisoMigracionSesiones();
        if("movimientos".equals(key)){try{return movimiento(body,s);}catch(IllegalArgumentException e){return invalidoConRollback(e.getMessage());}}
        try{
            Map<String,Object> detalleInventario = "inventario".equals(key)
                ? inventarioAmpliado.extraerDetalle(body,true) : Map.of();
            if(Set.of("grupos","periodos").contains(key))BloqueoHorario.bloquearCambios(jdbc);
            Map<String,Object> vals=datos(r,body,true);
            String avisoGrupo=null;
            if("grupos".equals(key)){
                // UI13.22: usar el mismo estado predeterminado que SQL Server.
                vals.putIfAbsent("estado_grupo","Planeacion");
                vals.putIfAbsent("sesion_conjunta",false);
                asignarNombreGrupo(vals,null);
                sincronizarDocenteGrupo(vals,null);avisoGrupo=validarHorarioGrupo(vals,null);
            }
            if("usuarios".equals(key)&&rolAdmin(vals.get("id_rol")))
                return invalido("El Jefe de Departamento no administra el rol técnico Administrador");
            if("validaciones".equals(key)) {
                vals.put("id_usuario",uid(s));
                // UI3: un dictamen es una decisión final, no una segunda solicitud pendiente.
                if(!Set.of("Validada","Rechazada").contains(String.valueOf(vals.get("resultado"))))return invalido("Selecciona Validada o Rechazada para registrar el dictamen.");
                // V20.30.6: no mutar admisión histórica o cerrada.
                bloquearExpedienteAcademico(vals.get("id_inscripcion"));
                if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i WITH(UPDLOCK,HOLDLOCK) JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE i.id_inscripcion=? AND i.estado_inscripcion IN(N'Pendiente',N'Inscrito',N'Activo') AND COALESCE(i.estado_admision,N'Pendiente')=N'Pendiente' AND p.periodo_actual=1 AND p.periodo_activo=1",Integer.class,vals.get("id_inscripcion"))))return invalido("La inscripción no admite validación ordinaria; requiere rectificación institucional.");
                // V20.28.8: la validación administrativa no reemplaza la conciliación REG-.
                if("Validada".equals(vals.get("resultado"))) {
                    Integer pendiente=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante WHERE i.id_inscripcion=? AND (e.numero_control LIKE N'REG-%' OR e.situacion_registro IN(N'Pendiente de validación',N'Requiere revisión'))",Integer.class,vals.get("id_inscripcion"));
                    if(pendiente!=null && pendiente>0) return invalido("Primero confirma la identidad institucional del estudiante.");
                }
            }
            if("reportes".equals(key)){
                vals.put("id_usuario_genero",uid(s));
            }
            if("constancias".equals(key))vals.put("id_usuario_genero",uid(s));
            if("inscripciones".equals(key))vals.put("id_usuario_registro",uid(s));
            if("asistencias".equals(key))vals.put("id_usuario_registro",uid(s));
            if("calificaciones".equals(key))vals.put("id_usuario_registro",uid(s));
            if("constancias".equals(key))bloquearEstudianteConstancia(vals.get("id_estudiante"));
            ResponseEntity<?> validation=reglas(r,vals,true,null);if(validation!=null)return validation;
            if(vals.isEmpty())return invalido("No hay campos para guardar");
            // Existencias iniciales es campo VIRTUAL; no existe en la tabla SQL.
            Integer existenciaInicial = null;
            if ("inventario".equals(key)) {
                existenciaInicial = (Integer) vals.remove("existencia_inicial");
                if (existenciaInicial == null)
                    throw new IllegalArgumentException("Debes indicar existencias iniciales (0 o más).");
            }
            Number id;
            // UI3: el dictamen antiguo Pendiente ocupa una fila única. Resolverlo sin duplicarla,
            // conservando en auditoría el resultado, responsable, fecha y observación anteriores.
            if("validaciones".equals(key)){
                var previas=jdbc.queryForList("SELECT id_validacion,resultado,id_usuario,fecha_validacion,observaciones FROM dbo.validacion_departamento WITH(UPDLOCK,HOLDLOCK) WHERE id_inscripcion=?",vals.get("id_inscripcion"));
                if(previas.isEmpty()) id=repo.crear(r,vals);
                else {
                    if(previas.size()!=1||!"Pendiente".equals(previas.getFirst().get("resultado")))return invalido("Ya existe un dictamen definitivo o contradictorio; solicita revisión.");
                    var previo=previas.getFirst();id=(Number)previo.get("id_validacion");
                    audit(s,"RESOLVER_DICTAMEN_PENDIENTE",r,id,"Dictamen anterior: "+previo);
                    if(jdbc.update("UPDATE dbo.validacion_departamento SET resultado=?,id_usuario=?,fecha_validacion=SYSDATETIME(),observaciones=? WHERE id_validacion=? AND resultado=N'Pendiente'",vals.get("resultado"),uid(s),vals.get("observaciones"),id)!=1)throw new IllegalStateException("El dictamen cambió durante la revisión.");
                }
            } else id=repo.crear(r,vals);
            // Un evento nuevo visible al público genera avisos internos de manera idempotente.
            if("eventos".equals(key))eventosProgramados.avisarNuevoEvento(id.intValue());
            if ("inventario".equals(key)) inventarioAmpliado.guardarDetalle(id.intValue(), detalleInventario);
            if ("inventario".equals(key) && existenciaInicial > 0) {
                int actualizado = jdbc.update("""
                    UPDATE dbo.inventario_articulo SET existencia=existencia+?
                    WHERE id_articulo=? AND existencia=0
                """, existenciaInicial, id.intValue());
                if (actualizado != 1)
                    throw new IllegalStateException("No se pudo inicializar el inventario del artículo");
                Number movimientoInicial = jdbc.queryForObject("""
                    SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                    INSERT INTO dbo.inventario_movimiento(id_articulo,tipo_movimiento,cantidad,motivo,id_usuario)
                    OUTPUT INSERTED.id_movimiento INTO @nuevos VALUES(?,?,?,?,?);
                    SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                """, Number.class, id.intValue(), "Entrada", existenciaInicial,
                    "Existencias iniciales al registrar el artículo", uid(s));
                audit(s, "MOVIMIENTO_INVENTARIO_INICIAL", RECURSOS.get("movimientos"), movimientoInicial,
                    "Artículo " + id + ": cantidad inicial " + existenciaInicial);
            }
            if("periodos".equals(key)&&Boolean.TRUE.equals(vals.get("periodo_actual")))
                jdbc.update("UPDATE dbo.periodo SET periodo_actual=0 WHERE id_periodo<>?",id);
            if("inscripciones".equals(key)){
                recontarGrupo((Integer) vals.get("id_grupo"));
                // UI3: la admisión del padrón se registra con el actor real del alta administrativa.
                if("Validada".equals(vals.get("estado_admision")))
                    jdbc.update("UPDATE dbo.inscripcion SET fecha_validacion=SYSDATETIME(),id_usuario_validacion=? WHERE id_inscripcion=?",uid(s),id);
            }
            // V20.28.7: el alta y la cuenta inactiva son atómicas. El envío se intenta
            // después del commit, y una caída de SMTP/SMS no deshace el expediente.
            audit(s,"CREAR",r,id,"Campos: "+String.join(", ",vals.keySet()));
            InvitacionExcepcionalService.Resultado invitacion=null;
            // Nuevo ingreso se importa por padrón. El formulario excepcional es para semestre avanzado.
            Map<String,Object> credencial=null;
            if("alumnos".equals(key)){
                Object sem=vals.get("semestre_actual");
                if(!(sem instanceof Number n)||n.intValue()<2||n.intValue()>12||!"Activo".equals(vals.get("situacion_registro"))||vals.get("id_carrera")==null||vals.get("id_turno")==null||vals.get("id_periodo_ingreso")==null)
                    throw new IllegalArgumentException("El registro excepcional requiere semestre 2 a 12, carrera, turno, periodo de ingreso y expediente activo. Nuevo ingreso utiliza el padrón.");
                credencial=credenciales.emitir(id.intValue(),uid(s));
            }
            if("inscripciones".equals(key) && vals.get("id_estudiante") instanceof Number est){
                Integer semestre=jdbc.queryForObject("SELECT semestre_actual FROM dbo.estudiante WHERE id_estudiante=?",Integer.class,est.intValue());
                if(semestre!=null&&semestre>1)credencial=credenciales.emitir(est.intValue(),uid(s));
            }
            if("validaciones".equals(key)){
                String resultado=(String)vals.get("resultado");
                jdbc.update("""
                    UPDATE dbo.inscripcion SET estado_admision=?,fecha_validacion=SYSDATETIME(),
                        id_usuario_validacion=?,estado_inscripcion=CASE WHEN ?=N'Rechazada' THEN N'Rechazada'
                            WHEN ?=N'Validada' AND estado_inscripcion=N'Pendiente' AND EXISTS(SELECT 1 FROM dbo.grupo g WHERE g.id_grupo=inscripcion.id_grupo AND g.tipo_grupo=N'Selectivo') THEN N'Inscrito'
                            ELSE estado_inscripcion END
                    WHERE id_inscripcion=?
                """,resultado,uid(s),resultado,resultado,vals.get("id_inscripcion"));
                Integer grupo=jdbc.query("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",rs->rs.next()?rs.getInt(1):null,vals.get("id_inscripcion"));
                if(grupo!=null)recontarGrupo(grupo);
            }
            Map<String,Object> respuesta=new LinkedHashMap<>();
            respuesta.put("mensaje","Registro guardado en SQL Server");respuesta.put("id",id);
            if(avisoGrupo!=null)respuesta.put("advertencia",avisoGrupo);
            if(invitacion!=null)respuesta.put("invitacion",invitacion);
            if(credencial!=null)respuesta.put("credencial",credencial);
            return ResponseEntity.status(201).header("Cache-Control","no-store").body(respuesta);
        }catch(IllegalArgumentException e){return invalidoConRollback(e.getMessage());}
    }
    // GUÍA: Operación de modificar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: estudiante, genero_catalogo, inscripcion, sgcc_credito_extraescolar, constancia, grupo, actividad, periodo.
    // Entradas: String key, int id, Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> modificar(String key,int id,Map<String,Object> body,HttpSession s){
        if(!jefe(s))return forbidden();
        Recurso r=recurso(key);if(r==null||!editable(r)||Set.of("movimientos","validaciones").contains(key))return forbidden();
        if(requiereMigracionV209(key,true))return avisoMigracionV209();
        if(faltaMigracionSesiones(key))return avisoMigracionSesiones();
        try{
            // No permitir editar el saldo inicial: los ajustes posteriores son movimientos.
            if ("inventario".equals(key) && body != null && body.containsKey("existencia_inicial"))
                return invalido("Para cambiar existencias registra una Entrada o Salida.");
            Map<String,Object> detalleInventario = "inventario".equals(key)
                ? inventarioAmpliado.extraerDetalle(body,false) : Map.of();
            // V20.28.8: la matrícula provisional se visualiza pero no se reescribe desde el CRUD.
            // El proceso NoControl es el único que concilia expediente, usuario e historial.
            if ("alumnos".equals(key)) {
                var filas = jdbc.queryForList("SELECT numero_control,id_usuario,situacion_registro FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",id);
                if(filas.isEmpty()) return ResponseEntity.status(404).body(Map.of("mensaje","No existe el estudiante."));
                var actual = filas.get(0);
                String matricula = String.valueOf(actual.get("numero_control"));
                if(body!=null && body.containsKey("numero_control")) {
                    String solicitada=String.valueOf(body.get("numero_control")).trim();
                    if(solicitada.equals(matricula)) {
                        body=new LinkedHashMap<>(body); body.remove("numero_control");
                    } else if(matricula.startsWith("REG-") || actual.get("id_usuario")!=null) {
                        return invalido("No cambies una matrícula vinculada desde este formulario. Utiliza la conciliación de NoControl o solicita revisión institucional.");
                    }
                }
                if(matricula.startsWith("REG-") && body!=null && "Activo".equals(body.get("situacion_registro")))
                    return invalido("La cuenta provisional solo pasa a Activo mediante la conciliación institucional de NoControl.");
            }
            if(Set.of("grupos","periodos").contains(key))BloqueoHorario.bloquearCambios(jdbc);
            Map<String,Object> vals=datos(r,body,false);
            String avisoGrupo=null;
            if("grupos".equals(key)&&!vals.keySet().equals(Set.of("cupo_liberado"))){
                asignarNombreGrupo(vals,id);
                sincronizarDocenteGrupo(vals,id);avisoGrupo=validarHorarioGrupo(vals,id);
            }
            if("usuarios".equals(key)&&(esAdmin(id)||rolAdmin(vals.get("id_rol"))))
                return invalido("Las cuentas y privilegios de Administrador se gestionan desde el rol técnico");
            if("generos".equals(key)&&vals.containsKey("codigo")){
                String anterior=jdbc.query("SELECT codigo FROM dbo.genero_catalogo WHERE id_genero_catalogo=?",
                    rs->rs.next()?rs.getString(1):null,id);
                String nuevo=String.valueOf(vals.get("codigo"));
                if(anterior!=null&&!anterior.equals(nuevo)){
                    Integer usados=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WHERE id_genero=?",Integer.class,anterior);
                    if(usados!=null&&usados>0)return invalido("Este código ya se usa en alumnos. Mantén el código y cambia solamente el nombre visible.");
                }
            }

            Integer grupoAnterior=null;
            if("inscripciones".equals(key)) grupoAnterior=jdbc.query("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",rs->rs.next()?rs.getInt(1):null,id);
            if(vals.isEmpty())return invalido("No hay campos para actualizar");
            if("usuarios".equals(key)&&id==uid(s)&&Boolean.FALSE.equals(vals.get("usuario_activo")))return invalido("No puedes desactivar tu propia cuenta");
            if("constancias".equals(key)){
                if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_extraescolar WHERE id_constancia_historica=?",Integer.class,id)>0)return invalido("Constancia histórica vinculada a un crédito. Solicita revisión institucional.");
                Object est=vals.get("id_estudiante");
                if(est==null)est=jdbc.query("SELECT id_estudiante FROM dbo.constancia WHERE id_constancia=?",
                    rs->rs.next()?rs.getInt(1):null,id);
                bloquearEstudianteConstancia(est);
            }
            ResponseEntity<?> validation=reglas(r,vals,false,id);if(validation!=null)return validation;
            List<Integer> gruposBaja=List.of();
            if("grupos".equals(key)&&"Inactivo".equals(vals.get("estado_grupo"))){
                String actual=jdbc.query("SELECT estado_grupo FROM dbo.grupo WHERE id_grupo=?",
                   rs->rs.next()?rs.getString(1):null,id);
                if("Activo".equals(actual))gruposBaja=List.of(id);
            }
            if("actividades".equals(key)&&"Inactivo".equals(vals.get("estado_publicacion"))){
                String actual=jdbc.query("SELECT estado_publicacion FROM dbo.actividad WHERE id_actividad=?",
                       rs->rs.next()?rs.getString(1):null,id);
                if("Publicado".equals(actual))gruposBaja=jdbc.queryForList(
                    "SELECT id_grupo FROM dbo.grupo WHERE id_actividad=? AND estado_grupo=N'Activo'",Integer.class,id);
            }
            // UI4: detectar cambios de plazos antes de guardar; editar otro campo no borra plazos legados.
            Map<String,Object> horarioPrevio="grupos".equals(key)&&(vals.containsKey("horario_texto")||vals.containsKey("id_lugar"))?jdbc.queryForMap("SELECT horario_texto,id_lugar FROM dbo.grupo WHERE id_grupo=?",id):Map.of();
            Map<String,Object> plazosPrevios="periodos".equals(key)?jdbc.queryForMap("SELECT fecha_cierre_inscripcion,fecha_limite_calificaciones FROM dbo.periodo WHERE id_periodo=?",id):Map.of();
            int changed=repo.modificar(r,id,vals);
            if(changed==0)return ResponseEntity.status(404).body(Map.of("mensaje","No existe el registro"));
            if(!horarioPrevio.isEmpty())ProgramacionService.avisarHabitual(jdbc,id,horarioPrevio);
            // Los servicios de inscripción/docencia siguen leyendo las columnas de grupo.
            // Sincronizar solamente los plazos modificados y los grupos vigentes; nunca tocar créditos o notas.
            if("periodos".equals(key)){
                if(vals.containsKey("fecha_cierre_inscripcion")&&!Objects.equals(fechaDia(vals.get("fecha_cierre_inscripcion")),fechaDia(plazosPrevios.get("fecha_cierre_inscripcion"))))
                    jdbc.update("UPDATE g SET fecha_cierre_inscripcion=? FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE g.id_periodo=? AND p.periodo_actual=1 AND p.periodo_activo=1 AND g.estado_grupo IN(N'Activo',N'Planeacion') AND COALESCE(g.fecha_fin,p.fecha_fin)>=?",vals.get("fecha_cierre_inscripcion"),id,java.sql.Date.valueOf(diaCampus()));
                if(vals.containsKey("fecha_limite_calificaciones")&&!Objects.equals(fechaDia(vals.get("fecha_limite_calificaciones")),fechaDia(plazosPrevios.get("fecha_limite_calificaciones"))))
                    jdbc.update("UPDATE g SET fecha_limite_calificaciones=? FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo WHERE g.id_periodo=? AND p.periodo_actual=1 AND p.periodo_activo=1 AND g.estado_grupo IN(N'Activo',N'Planeacion') ",vals.get("fecha_limite_calificaciones"),id);
            }
            if("eventos".equals(key) && changed>0 &&
                (vals.containsKey("publico") || vals.containsKey("fecha_inicio")))
                eventosProgramados.avisarNuevoEvento(id);
            for(Integer gid:gruposBaja)avisos.avisarBajaGrupo(gid);
            if("inventario".equals(key)) inventarioAmpliado.guardarDetalle(id,detalleInventario);
            if("periodos".equals(key)&&Boolean.TRUE.equals(vals.get("periodo_actual")))
                jdbc.update("UPDATE dbo.periodo SET periodo_actual=0 WHERE id_periodo<>?",id);
            if("inscripciones".equals(key)){
                if(grupoAnterior!=null)recontarGrupo(grupoAnterior);
                Integer nuevo=jdbc.query("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",rs->rs.next()?rs.getInt(1):null,id);
                if(nuevo!=null&&!nuevo.equals(grupoAnterior))recontarGrupo(nuevo);
            }
            audit(s,"MODIFICAR",r,id,"Campos: "+String.join(", ",vals.keySet()));
            return ResponseEntity.ok(avisoGrupo==null?Map.of("mensaje","Cambios guardados en SQL Server"):Map.of("mensaje","Cambios guardados en SQL Server","advertencia",avisoGrupo));
        }catch(IllegalArgumentException e){return invalidoConRollback(e.getMessage());}
    }
    // GUÍA: Auxiliar de desactivar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_credito_extraescolar, grupo, actividad, inscripcion.
    // Entradas: String key, int id, HttpSession s.
    @Transactional
    public ResponseEntity<?> desactivar(String key,int id,HttpSession s){
        if(!jefe(s))return forbidden();
        Recurso r=recurso(key);if(r==null||!editable(r)||r.softField()==null||!BAJA_MANUAL_PERMITIDA.contains(key))return invalido("Este apartado conserva sus registros y no admite bajas");
        if("constancias".equals(key)&&jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_credito_extraescolar WHERE id_constancia_historica=?",Integer.class,id)>0)return invalido("Constancia histórica vinculada a un crédito.");
        if("usuarios".equals(key)&&id==uid(s))return invalido("No puedes desactivar tu propia cuenta");
        if("usuarios".equals(key)&&esAdmin(id))return invalido("La cuenta técnica del Administrador no puede ser desactivada por este rol");
        // Avisar solo al pasar de vigente a inactivo; la baja se ejecuta dentro de la transacción.
        boolean notificarGrupo=false;
        List<Integer> gruposAviso=List.of();
        if("grupos".equals(key)){
            // UI8: serializar con modificaciones de horarios y no alterar estados históricos.
            BloqueoHorario.bloquearCambios(jdbc);
            String anterior=jdbc.query("SELECT estado_grupo FROM dbo.grupo WITH(UPDLOCK,HOLDLOCK) WHERE id_grupo=?",
                    rs->rs.next()?rs.getString(1):null,id);
            if(anterior==null)return ResponseEntity.status(404).body(Map.of("mensaje","Grupo inexistente"));
            if(!Set.of("Activo","Planeacion").contains(anterior))return invalido("Solo se pueden desactivar grupos activos o en planeación.");
            notificarGrupo="Activo".equalsIgnoreCase(anterior);
        } else if("actividades".equals(key)){
            String anterior=jdbc.query("SELECT estado_publicacion FROM dbo.actividad WHERE id_actividad=?",
                    rs->rs.next()?rs.getString(1):null,id);
            if("Publicado".equalsIgnoreCase(anterior))gruposAviso=jdbc.queryForList(
                    "SELECT id_grupo FROM dbo.grupo WHERE id_actividad=? AND estado_grupo=N'Activo'",Integer.class,id);
        }
        if("inscripciones".equals(key))return invalido("Usa el formulario de inscripción para cancelar e indicar el motivo de baja.");
        int changed=repo.desactivar(r,id);
        if(changed==0)return ResponseEntity.status(404).body(Map.of("mensaje","Registro inexistente"));
        if(notificarGrupo) avisos.avisarBajaGrupo(id);
        for(Integer gid:gruposAviso)avisos.avisarBajaGrupo(gid);
        if("inscripciones".equals(key)){
            Integer gid=jdbc.query("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",rs->rs.next()?rs.getInt(1):null,id);
            if(gid!=null)recontarGrupo(gid);
        }
        audit(s,"BAJA_LOGICA",r,id,"Desactivado; no se eliminaron referencias ni historial");
        return ResponseEntity.ok(Map.of("mensaje","Baja lógica aplicada; historial conservado"));
    }
    /** Borrado físico sin cascadas: si la fila está referenciada por otras tablas SQL Server
     * rechaza DELETE y devuelve 409. Se registra auditoría en la misma transacción.
     * No se ejecutan cascadas ni eliminación manual de tablas dependientes. */
    // GUÍA: Operación de eliminar definitivo. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: estudiante, genero_catalogo, periodo, grupo, constancia, inscripcion.
    // Entradas: String key, int id, Map<String, String> confirmacion, HttpSession s.
    @Transactional
    public ResponseEntity<?> eliminarDefinitivo(String key,int id,
            Map<String,String> confirmacion,HttpSession s){
        if(!jefe(s))return forbidden();
        Recurso r=recurso(key);
        if(r==null||!eliminable(r))return invalido("El historial de este apartado está protegido y no admite eliminación definitiva");
        if(confirmacion==null||!"ELIMINAR".equals(confirmacion.get("confirmacion"))
                ||!String.valueOf(id).equals(confirmacion.get("id")))
            return invalido("Se requiere escribir ELIMINAR y confirmar el ID exacto del registro");
        if("usuarios".equals(key)&&(id==uid(s)||esAdmin(id)))
            return invalido("No se permite eliminar tu cuenta ni cuentas de Administrador");
        if("generos".equals(key)){
            Integer usos=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.estudiante e JOIN dbo.genero_catalogo g ON g.codigo=e.id_genero
                WHERE g.id_genero_catalogo=?
            """,Integer.class,id);
            if(usos!=null&&usos>0)return ResponseEntity.status(409).body(Map.of("mensaje",
                "Este género está asignado a estudiantes. Para conservar sus datos, puedes darlo de baja, pero no eliminarlo."));
        }
        if("periodos".equals(key)){
            BloqueoHorario.bloquearCambios(jdbc);
            Integer actual=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1",Integer.class,id);
            if(actual!=null&&actual>0)return invalido("No se puede eliminar el periodo actual. Desmarca primero periodo_actual");
        }
        if("actividades".equals(key)){
            Integer grupos=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo WHERE id_actividad=?",Integer.class,id);
            Integer constancias=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.constancia WHERE id_actividad=?",Integer.class,id);
            if((grupos!=null&&grupos>0)||(constancias!=null&&constancias>0))
                return ResponseEntity.status(409).body(Map.of("mensaje",
                    "No se puede eliminar: tiene grupos o constancias relacionadas. Utiliza Dar de baja para ocultarla sin perder el historial."));
        }
        if("grupos".equals(key)){
            // UI8: no basta que el cupo ocupado sea cero: incluso inscripciones canceladas
            // o rechazadas forman parte del historial. Bloquear la fila antes de consultar.
            BloqueoHorario.bloquearCambios(jdbc);
            Integer existe=jdbc.query("SELECT id_grupo FROM dbo.grupo WITH(XLOCK,HOLDLOCK) WHERE id_grupo=?",
                rs->rs.next()?rs.getInt(1):null,id);
            if(existe==null)return ResponseEntity.status(404).body(Map.of("mensaje","Grupo inexistente"));
            Integer inscritos=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.inscripcion WHERE id_grupo=?",Integer.class,id);
            if(inscritos!=null&&inscritos>0)return ResponseEntity.status(409).body(Map.of("mensaje",
                "El grupo tiene historial de inscripciones (incluidas canceladas o rechazadas). No se eliminó ni se desactivó. Usa Desactivar para conservar el historial."));
            // No confiar en relaciones deshabilitadas por mantenimiento de la BD.
            Integer deshabilitadas=jdbc.queryForObject("SELECT COUNT(*) FROM sys.foreign_keys WHERE referenced_object_id=OBJECT_ID(N'dbo.grupo') AND is_disabled=1",Integer.class);
            if(deshabilitadas!=null&&deshabilitadas>0)return ResponseEntity.status(409).body(Map.of("mensaje",
                "Hay relaciones del grupo deshabilitadas. Revisa la integridad de la base antes de eliminar."));
        }
        // Si hay cascadas configuradas externamente, bloquear para no eliminar hijos involuntariamente.
        Integer cascadas=jdbc.queryForObject("""
            SELECT COUNT(*) FROM sys.foreign_keys
            WHERE referenced_object_id=OBJECT_ID(?) AND delete_referential_action<>0
        """,Integer.class,tabla(r));
        if(cascadas!=null&&cascadas>0)
            return ResponseEntity.status(409).body(Map.of("mensaje","La tabla tiene relaciones con eliminación o modificación automática. Por seguridad se bloqueó el borrado físico; revisa las llaves foráneas en SSMS."));
        Integer grupo=null;
        if("inscripciones".equals(key)) grupo=jdbc.query("SELECT id_grupo FROM dbo.inscripcion WHERE id_inscripcion=?",
            rs->rs.next()?rs.getInt(1):null,id);
        // No interceptar excepciones SQL dentro de @Transactional: si una FK bloquea
        // el DELETE, Spring revierte la transacción y ApiErrorHandler explica el 409.
        int n=repo.eliminar(r,id);
        if(n==0)return ResponseEntity.status(404).body(Map.of("mensaje","Registro inexistente"));
        if("inscripciones".equals(key)&&grupo!=null)recontarGrupo(grupo);
        audit(s,"ELIMINAR_DEFINITIVO",r,id,"Eliminado físicamente de SQL Server por Jefe de Departamento, sin cascadas");
        return ResponseEntity.ok(Map.of("mensaje","Registro #"+id+" eliminado definitivamente de SQL Server. Operación registrada en bitácora."));
    }
    // GUÍA: Auxiliar de recontar grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo, inscripcion. Llama a: update.
    // Entradas: Integer gid.
    private void recontarGrupo(Integer gid){
        if(gid==null)return;
        jdbc.update("""
            UPDATE dbo.grupo SET lugares_reservados=(SELECT COUNT(*) FROM dbo.inscripcion
             WHERE id_grupo=? AND estado_inscripcion NOT IN(N'Cancelada',N'Rechazada'))
            WHERE id_grupo=?
        """,gid,gid);
    }
    // GUÍA: Auxiliar de movimiento: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_articulo, inventario_movimiento. Llama a: update, queryForObject.
    // Entradas: Map<String, Object> body, HttpSession s.
    private ResponseEntity<?> movimiento(Map<String,Object> body,HttpSession s){
        Recurso r=RECURSOS.get("movimientos");
        Map<String,Object> vals=datos(r,body,true);
        BigDecimal qty=BigDecimal.valueOf(((Integer)vals.get("cantidad")).longValue());
        int id=((Number)vals.get("id_articulo")).intValue();
        int n=jdbc.update("""
            UPDATE dbo.inventario_articulo SET existencia=existencia+? WHERE id_articulo=?
            AND articulo_activo=1 AND existencia=FLOOR(existencia) AND existencia+?>=0
        """,qty.multiply("Salida".equals(vals.get("tipo_movimiento"))?BigDecimal.valueOf(-1):BigDecimal.ONE),id,
            qty.multiply("Salida".equals(vals.get("tipo_movimiento"))?BigDecimal.valueOf(-1):BigDecimal.ONE));
        if(n==0)return invalido("Artículo inexistente, inactivo, con saldo decimal antiguo o sin existencias suficientes");
        Number mov=jdbc.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT INTO dbo.inventario_movimiento(id_articulo,tipo_movimiento,cantidad,motivo,id_usuario)
            OUTPUT INSERTED.id_movimiento INTO @nuevos VALUES(?,?,?,?,?);
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """,Number.class,id,vals.get("tipo_movimiento"),qty,vals.get("motivo"),uid(s));
        audit(s,"MOVIMIENTO_INVENTARIO",r,mov,"Artículo "+id+", "+vals.get("tipo_movimiento")+", cantidad "+qty);
        return ResponseEntity.status(201).body(Map.of("mensaje","Movimiento registrado y existencias actualizadas","id",mov));
    }
    // GUÍA: Auxiliar de yo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol, empleado. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> yo(HttpSession s){
        if(!jefe(s))return forbidden();
        List<Map<String,Object>> u=jdbc.queryForList("""
            SELECT u.id_usuario AS id,u.usuario_login AS usuario,r.nombre_rol AS rol,
                u.fecha_creacion AS creado,u.ultimo_acceso AS ultimoAcceso,u.requiere_cambio_contrasena AS requiereCambio,
                e.id_empleado AS empleadoId,e.nombres AS nombres,e.primerApellido AS paterno,
                e.segundoApellido AS materno,e.correoInstitucionalEmpleado AS correo,
                e.telefonoEmpleado AS telefono
            FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            LEFT JOIN dbo.empleado e ON e.id_usuario=u.id_usuario WHERE u.id_usuario=?
        """,uid(s));
        return ResponseEntity.ok(u.isEmpty()?Map.of():u.get(0));
    }
    // GUÍA: Operación de actualizar perfil. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: empleado.
    // Entradas: Map<String, String> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> actualizarPerfil(Map<String,String> body,HttpSession s){
        if(!jefe(s))return forbidden();
        String nombre=body==null?null:body.get("nombres");
        if(nombre==null||nombre.isBlank()||nombre.length()>100)return invalido("Nombre obligatorio (máximo 100 caracteres)");
        try{
            ValidacionesEntrada.persona("nombres",nombre,100);
            ValidacionesEntrada.persona("primerApellido",limpiar(body.get("paterno")),80);
            ValidacionesEntrada.persona("segundoApellido",limpiar(body.get("materno")),80);
            ValidacionesEntrada.email("correo",limpiar(body.get("correo")),180);
            String tel=ValidacionesEntrada.telefono("telefono",limpiar(body.get("telefono")));
            if(tel!=null){Map<String,String> copia=new java.util.HashMap<>(body);copia.put("telefono",tel);body=copia;}
        }catch(IllegalArgumentException e){return invalido(e.getMessage());}
        int updated=jdbc.update("""
            UPDATE dbo.empleado SET nombres=?,primerApellido=?,segundoApellido=?,
                correoInstitucionalEmpleado=?,telefonoEmpleado=? WHERE id_usuario=?
        """,nombre.trim(),limpiar(body.get("paterno")),limpiar(body.get("materno")),limpiar(body.get("correo")),limpiar(body.get("telefono")),uid(s));
        if(updated==0){
            jdbc.update("""
                INSERT INTO dbo.empleado(id_usuario,nombres,primerApellido,segundoApellido,
                  correoInstitucionalEmpleado,telefonoEmpleado,EstadoEmpleado)
                VALUES(?,?,?,?,?,?,N'Activo')
            """,uid(s),nombre.trim(),limpiar(body.get("paterno")),limpiar(body.get("materno")),limpiar(body.get("correo")),limpiar(body.get("telefono")));
        }
        audit(s,"ACTUALIZAR_PERFIL",RECURSOS.get("usuarios"),uid(s),"Perfil personal");
        return ResponseEntity.ok(Map.of("mensaje","Perfil actualizado"));
    }
    // GUÍA: Auxiliar de cambiar mi clave: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: usuario, sgcc_usuario_recuperacion.
    // Entradas: Map<String, String> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> cambiarMiClave(Map<String,String> body,HttpSession s){
        if(!jefe(s))return forbidden();
        if(body==null)return invalido("Completa ambos campos de contraseña");
        String vieja=body.get("actual"),nueva=body.get("nueva");
        // Mismas reglas que Administración y /api/auth/mi-clave.
        if(nueva==null||nueva.length()<10||!sgcc.comun.validacion.ClaveBcrypt.longitudAdmitida(nueva))return invalido("La nueva contraseña debe tener entre 10 caracteres como mínimo y 72 bytes UTF-8 como máximo");
        if(!nueva.matches(".*[A-Za-z].*")||!nueva.matches(".*\\d.*"))return invalido("La nueva contraseña debe combinar letras y números");
        if(nueva.equals(vieja))return invalido("La nueva contraseña debe ser distinta de la actual");
        String hash=jdbc.queryForObject("SELECT contrasena_hash FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",String.class,uid(s));
        // 400 y no 401: un 401 haría que la página creyera que la sesión terminó.
        if(vieja==null||!encoder.matches(vieja,hash))return invalido("Contraseña actual incorrecta");
        String nuevoHash=encoder.encode(nueva);
        jdbc.update("UPDATE dbo.usuario SET contrasena_hash=?,requiere_cambio_contrasena=0 WHERE id_usuario=?",nuevoHash,uid(s));
        // Cierra las demás sesiones abiertas con la contraseña anterior y conserva esta.
        jdbc.update("UPDATE dbo.sgcc_usuario_recuperacion SET version_credencial=version_credencial+1 WHERE id_usuario=?",uid(s));
        Integer version=jdbc.query("SELECT COALESCE(version_credencial,0) FROM dbo.sgcc_usuario_recuperacion WHERE id_usuario=?",rs->rs.next()?rs.getInt(1):null,uid(s));
        org.springframework.transaction.support.TransactionSynchronizationManager.registerSynchronization(new org.springframework.transaction.support.TransactionSynchronization(){public void afterCommit(){try{sgcc.comun.seguridad.CredencialesSesion.registrar(s,nuevoHash);s.setAttribute("credVersion",version==null?0:version);}catch(IllegalStateException ignored){}}});
        audit(s,"CAMBIAR_MI_CLAVE",RECURSOS.get("usuarios"),uid(s),"Contraseña actualizada");
        return ResponseEntity.ok(Map.of("mensaje","Contraseña actualizada"));
    }
    // GUÍA: Auxiliar de limpiar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String x.
    private String limpiar(String x){return x==null||x.isBlank()?null:x.trim();}

    /** Solo valida columnas fisicas: los campos de formulario y el detalle de
     *  inventario se almacenan en otras tablas, no en inventario_articulo. */
    // GUÍA: Auxiliar de campo fisico en tabla: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Recurso r, Campo f.
    private boolean campoFisicoEnTabla(Recurso r, Campo f){
        String nombre=f.name();
        if ("contrasenaNueva".equals(nombre)) return false;
        if ("inventario".equals(r.key()))
            return !"existencia_inicial".equals(nombre)
                && !InventarioPrestamosService.CAMPOS_DETALLE.contains(nombre);
        return true;
    }
    // GUÍA: Auxiliar de diagnostico: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_detalle, inventario_prestamo, inventario_solicitud_prestamo, inventario_devolucion. Llama a: queryForObject, queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> diagnostico(HttpSession s){
        if(!jefe(s))return forbidden();
        List<String> missing=new ArrayList<>();
        List<Map<String,Object>> comprobaciones=new ArrayList<>();
        for(Recurso r:RECURSOS.values()){
            Integer hasTable=jdbc.queryForObject("""
                SELECT COUNT(*) FROM sys.tables t JOIN sys.schemas sc ON sc.schema_id=t.schema_id
                WHERE sc.name=N'dbo' AND t.name=?
            """,Integer.class,r.table());
            if(hasTable==null||hasTable==0){
                missing.add("dbo."+r.table()+" (tabla)");
                comprobaciones.add(Map.of("modulo",r.key(),"estado","FALTA TABLA",
                    "detalle","No existe dbo."+r.table()+". Consulta LOCALIZAR_ERROR_208.sql para saber la migración."));
                continue;
            }
            List<String> found=jdbc.queryForList("""
                SELECT c.name FROM sys.columns c WHERE c.object_id=OBJECT_ID(?)
            """,String.class,"dbo."+r.table());
            Set<String> names=found.stream().map(x->x.toLowerCase(java.util.Locale.ROOT)).collect(Collectors.toSet());
            if(!names.contains(r.pk().toLowerCase(java.util.Locale.ROOT)))missing.add(r.table()+"."+r.pk());
            for(Campo f:r.fields())if(campoFisicoEnTabla(r,f)&&!names.contains(f.name().toLowerCase(java.util.Locale.ROOT)))
                missing.add(r.table()+"."+f.name());
            // TOP 0 valida columnas y tipos sin acceder a datos personales.
            if(names.contains(r.pk().toLowerCase(java.util.Locale.ROOT))){
                try{
                    String cols=r.fields().stream().filter(f->campoFisicoEnTabla(r,f))
                       .map(f->"["+f.name()+"]").collect(Collectors.joining(","));
                    jdbc.queryForList("SELECT TOP (0) ["+r.pk()+"] "+(cols.isEmpty()?"":","+cols)+" FROM "+tabla(r));
                    comprobaciones.add(Map.of("modulo",r.key(),"estado","OK"));
                }catch(DataAccessException e){
                    comprobaciones.add(Map.of("modulo",r.key(),"estado","ERROR","detalle",diagnosticoError(e)));
                }
            }
        }
        // Verificar en su tabla verdadera el vestuario, tableros y prestamos V11.
        Map<String,String> consultasEspeciales=new LinkedHashMap<>();
        consultasEspeciales.put("inventarioDetalle",
            "SELECT TOP (0) id_articulo,tipo_articulo,tipo_baile,estilo_vestuario,"+
            "tipo_conjunto,numero_piezas,tipo_tablero,detalle_variante,tipo_otro "+
            "FROM dbo.inventario_detalle");
        consultasEspeciales.put("inventarioPrestamos",
            "SELECT TOP (0) id_prestamo,id_articulo,cantidad,prestatario,numero_control,"+
            "fecha_prestamo,fecha_prevista,fecha_devolucion,id_usuario_presta,"+
            "id_usuario_recibe,id_movimiento_salida,id_movimiento_entrada,cantidad_devuelta,cantidad_faltante "+
            "FROM dbo.inventario_prestamo");
        consultasEspeciales.put("inventarioSolicitudes",
            "SELECT TOP (0) id_solicitud,id_articulo,id_empleado,cantidad,estado_solicitud,id_prestamo "+
            "FROM dbo.inventario_solicitud_prestamo");
        consultasEspeciales.put("inventarioDevoluciones",
            "SELECT TOP (0) id_devolucion,id_prestamo,cantidad_devuelta,cantidad_faltante FROM dbo.inventario_devolucion");
        for(var extra:consultasEspeciales.entrySet()){
            try{
                jdbc.queryForList(extra.getValue());
                comprobaciones.add(Map.of("modulo",extra.getKey(),"estado","OK"));
            }catch(DataAccessException e){
                comprobaciones.add(Map.of("modulo",extra.getKey(),"estado","ERROR",
                    "detalle",diagnosticoError(e)));
            }
        }
        for(var vista:VISTAS.entrySet()){
            try{jdbc.queryForList("SELECT TOP (0) * FROM ("+vista.getValue()+") AS v");
                comprobaciones.add(Map.of("modulo",vista.getKey(),"estado","OK"));
            }catch(DataAccessException e){
                comprobaciones.add(Map.of("modulo",vista.getKey(),"estado","ERROR","detalle",diagnosticoError(e)));
            }
        }
        boolean fallos=comprobaciones.stream().anyMatch(x->!"OK".equals(x.get("estado")));
        return ResponseEntity.ok(Map.of("base",jdbc.queryForObject("SELECT DB_NAME()",String.class),
            "compatible",missing.isEmpty()&&!fallos,"faltantes",missing,"comprobaciones",comprobaciones));
    }
    // GUÍA: Auxiliar de diagnostico error: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: getMessage, getErrorCode.
    // Entradas: DataAccessException e.
    private String diagnosticoError(DataAccessException e){
        Throwable causa=e.getMostSpecificCause();
        if(causa instanceof java.sql.SQLException sql){
            String mensaje=sql.getMessage();
            if(mensaje!=null&&mensaje.length()>220)mensaje=mensaje.substring(0,220);
            return "SQL "+sql.getErrorCode()+": "+(mensaje==null?"Error SQL":mensaje);
        }
        return "Consulta incompatible con el esquema actual. Revisa el log Java";
    }
    // GUÍA: Comprobación de cancelar mi cuenta. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: rol, usuario.
    // Entradas: Map<String, String> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> cancelarMiCuenta(Map<String,String> body,HttpSession s){
        if(!jefe(s))return forbidden();
        if(body==null||!"CANCELAR".equals(body.get("confirmacion")))
            return invalido("Escribe CANCELAR para confirmar la baja de tu cuenta");
        String actual=body.get("actual");
        // V20.30.7 J09/J10: serializar cambios de responsables antes de bloquear cuentas.
        jdbc.queryForList("SELECT id_rol FROM dbo.rol WITH(UPDLOCK,HOLDLOCK) WHERE nombre_rol IN(N'Administrador',N'Jefe de Departamento') ORDER BY id_rol");
        String hash=jdbc.queryForObject("SELECT contrasena_hash FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",String.class,uid(s));
        if(actual==null||!encoder.matches(actual,hash))return ResponseEntity.status(401).body(Map.of("mensaje","La contraseña actual es incorrecta"));
        Integer quedan=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE r.nombre_rol=N'Jefe de Departamento' AND r.rol_activo=1 AND u.usuario_activo=1 AND u.id_usuario<>?
        """,Integer.class,uid(s));
        if(quedan==null||quedan<1)return invalido("No se puede cancelar la única cuenta activa de Jefe de Departamento");
        int userId=uid(s);
        jdbc.update("UPDATE dbo.usuario SET usuario_activo=0 WHERE id_usuario=?",userId);
        audit(s,"CANCELAR_CUENTA_PROPIA",RECURSOS.get("usuarios"),userId,"Baja voluntaria con confirmación de contraseña");
        s.invalidate();
        return ResponseEntity.ok(Map.of("mensaje","Cuenta desactivada; historial conservado"));
    }
    // GUÍA: Auxiliar de resumen: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante, grupo, inscripcion, constancia, evento_departamento, inventario_articulo, periodo, sgcc_padron_aspirante, usuario, sgcc_credito_extraescolar. Llama a: queryForObject, queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> resumen(HttpSession s){
        if(!jefe(s))return forbidden();
        Map<String,Object> result=new LinkedHashMap<>();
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
        if(!inventarioHabilitado)qs.remove("articulos");
        // V20.29: indicadores acumulados; no confundir constancias históricas con créditos conciliados.
        qs.put("padron","SELECT COUNT(*) FROM dbo.sgcc_padron_aspirante");
        qs.put("padronActivado","SELECT COUNT(*) FROM dbo.sgcc_padron_aspirante p JOIN dbo.estudiante e ON e.id_estudiante=p.id_estudiante JOIN dbo.usuario u ON u.id_usuario=e.id_usuario WHERE u.usuario_activo=1");
        qs.put("primerCredito","SELECT COUNT(*) FROM dbo.sgcc_credito_extraescolar WHERE numero=1");
        qs.put("segundoCredito","SELECT COUNT(*) FROM dbo.sgcc_credito_extraescolar WHERE numero=2");
        qs.put("inscripciones","SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE p.periodo_actual=1 AND i.estado_inscripcion NOT IN(N'Cancelada',N'Rechazada')");
        qs.put("pendientes","SELECT COUNT(*) FROM dbo.inscripcion i JOIN dbo.periodo p ON p.id_periodo=i.id_periodo WHERE p.periodo_actual=1 AND i.estado_inscripcion=N'Pendiente'");
        List<Map<String,String>> errores=new ArrayList<>();
        for(var entry:qs.entrySet()){
            try{result.put(entry.getKey(),jdbc.queryForObject(entry.getValue(),Integer.class));}
            catch(DataAccessException ex){
                result.put(entry.getKey(),null);
                errores.add(Map.of("modulo",entry.getKey(),"detalle",diagnosticoError(ex)));
            }
        }
        try{result.put("periodoActual",jdbc.queryForList("SELECT nombre_periodo FROM dbo.periodo WHERE periodo_actual=1 ORDER BY id_periodo DESC"));}
        catch(DataAccessException ex){
            result.put("periodoActual",List.of());
            errores.add(Map.of("modulo","periodoActual","detalle",diagnosticoError(ex)));
        }
        result.put("errores",errores);
        return ResponseEntity.ok(result);
    }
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
    // La misma consulta muestra vigentes e historial y se repite bajo bloqueo antes de escribir.
    // GUÍA: Auxiliar de filas estudiantes grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: asistencia, calificacion_tarea, evaluacion_departamento, validacion_departamento, sgcc_credito_evidencia, constancia, sgcc_revision_constancia_historica, solicitud_cambio, registro_abandono, inscripcion, grupo, periodo. Llama a: queryForList.
    // Entradas: int id, boolean historial, boolean bloquear.
    private List<Map<String,Object>> filasEstudiantesGrupo(int id,boolean historial,boolean bloquear){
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
    // GUÍA: Auxiliar de inscritos por grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: grupo. Llama a: queryForObject.
    // Entradas: int id, boolean historial, HttpSession s.
    public ResponseEntity<?> inscritosPorGrupo(int id,boolean historial,HttpSession s){
        if(!jefe(s))return forbidden();
        if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.grupo WHERE id_grupo=?",Integer.class,id)))
            return ResponseEntity.status(404).body(Map.of("mensaje","El grupo no existe."));
        return ResponseEntity.ok(filasEstudiantesGrupo(id,historial,false));
    }
    public record ConfirmarBajaGrupo(String confirmacion,String motivo,List<Integer> ids) {}
    // GUÍA: Operación de baja estudiantes grupo. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: grupo, inscripcion.
    // Entradas: int id, ConfirmarBajaGrupo body, HttpSession s.
    @Transactional
    public ResponseEntity<?> bajaEstudiantesGrupo(int id,ConfirmarBajaGrupo body,HttpSession s){
        if(!jefe(s))return forbidden();
        if(body==null||!"DAR DE BAJA".equals(body.confirmacion())||body.motivo()==null||body.motivo().isBlank()||body.motivo().trim().length()>300
            ||body.ids()==null||body.ids().isEmpty()||body.ids().size()>5000||body.ids().stream().anyMatch(n->n==null||n<=0)
            ||new LinkedHashSet<>(body.ids()).size()!=body.ids().size())return invalido("Selecciona las inscripciones e indica un motivo de baja de 1 a 300 caracteres.");
        BloqueoHorario.bloquearCambios(jdbc);
        if(jdbc.queryForList("SELECT id_grupo FROM dbo.grupo WITH(XLOCK,HOLDLOCK) WHERE id_grupo=?",id).isEmpty())
            return ResponseEntity.status(404).body(Map.of("mensaje","El grupo no existe."));
        var permitidas=new LinkedHashMap<Integer,String>();
        for(var fila:filasEstudiantesGrupo(id,false,true))if("".equals(fila.get("proteccion")))
            permitidas.put(((Number)fila.get("id")).intValue(),String.valueOf(fila.get("estado")));
        if(!permitidas.keySet().containsAll(body.ids()))return ResponseEntity.status(409).body(Map.of("mensaje","Alguna inscripción ya cambió, pertenece a otro grupo o tiene historial protegido. No se aplicó ninguna baja. Actualiza la lista."));
        String motivo=body.motivo().trim();
        // UPDATE, no DELETE: los triggers de integridad, datos previos y auditoría se conservan.
        for(Integer inscripcion:body.ids()){
            int n=jdbc.update("UPDATE dbo.inscripcion SET estado_inscripcion=N'Cancelada',motivo_baja=? WHERE id_inscripcion=? AND id_grupo=? AND estado_inscripcion IN(N'Inscrito',N'Activo',N'Pendiente')",motivo,inscripcion,id);
            if(n!=1)return invalidoConRollback("La inscripción cambió. No se aplicó ninguna baja.");
            audit(s,"BAJA_INSCRIPCION",RECURSOS.get("inscripciones"),inscripcion,"Grupo #"+id+"; estado previo: "+permitidas.get(inscripcion)+"; motivo: "+motivo);
        }
        recontarGrupo(id);
        return ResponseEntity.ok(Map.of("mensaje","Se dieron de baja "+body.ids().size()+" inscripciones. Historial y cuentas conservados.","canceladas",body.ids().size()));
    }

    // GUÍA: Auxiliar de vista: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForList.
    // Entradas: String name, HttpSession s.
    public ResponseEntity<?> vista(String name,HttpSession s){
        if(!jefe(s))return forbidden();
        String sql=VISTAS.get(name);if(sql==null)return invalido("Consulta no disponible");
        // V20.29.3: las dos listas del periodo incluyen los 1200+ estudiantes; las otras vistas conservan su tope.
        String limite=""; // V20.30: no truncar reportes de una cohorte de 1200.
        return ResponseEntity.ok(jdbc.queryForList("SELECT "+limite+"* FROM ("+sql+") AS resultado ORDER BY id DESC"));
    }

    // ── Gestión de Maestros ────────────────────────────────────────────────────
    // GUÍA: Consulta o preparación de listar maestros. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: grupo, empleado, usuario. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> listarMaestros(HttpSession s){
        if(!jefe(s))return forbidden();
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
            LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            ORDER BY e.primerApellido, e.nombres
            """));
    }

    // GUÍA: Auxiliar de cuentas solo administracion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    @Transactional
    /** Flujo acordado: Administración crea y valida las cuentas; Jefatura solo asigna docentes a grupos. */
    private ResponseEntity<?> cuentasSoloAdministracion(){
        return ResponseEntity.status(403).body(Map.of("mensaje",
            "Las cuentas de docentes las crea y valida Administración. Cuando la cuenta exista, el docente aparecerá aquí para asignarle grupos."));
    }
    /** Alta de accesos reservada a Administración con recuperación verificada. */
    // GUÍA: Operación de crear maestro. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Entradas: Map<String, Object> body, HttpSession s.
    public ResponseEntity<?> crearMaestro(Map<String,Object> body,HttpSession s){
        if(!jefe(s))return forbidden();
        return cuentasSoloAdministracion();
    }
    // GUÍA: Auxiliar de docentes con acceso: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: empleado, usuario, rol. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> docentesConAcceso(HttpSession s){
        if(!jefe(s))return forbidden();
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT e.id_empleado,e.nombres,e.primerApellido,e.segundoApellido,
                   e.numero_empleado,e.correoInstitucionalEmpleado AS correo,
                   e.EstadoEmpleado AS estado,u.id_usuario,u.usuario_login,u.usuario_activo,
                   r.nombre_rol
            FROM dbo.empleado e
            LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol
            ORDER BY CASE WHEN e.EstadoEmpleado=N'Activo' THEN 0 ELSE 1 END,
                     e.primerApellido,e.nombres
        """));
    }

    /** Compatibilidad: no crear contraseñas por Jefatura ni duplicar cuentas. */
    // GUÍA: Auxiliar de habilitar acceso docente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int id, Map<String, Object> datos, HttpSession s.
    public ResponseEntity<?> habilitarAccesoDocente(int id,Map<String,Object> datos,HttpSession s){
        if(!jefe(s))return forbidden();
        return cuentasSoloAdministracion();
    }

    /** Un docente asignable es un empleado Activo con cuenta Docente activa (la crea Administración). */
    // GUÍA: Auxiliar de motivo docente no asignable: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante, empleado, usuario, rol. Llama a: queryForList.
    // Entradas: Object idEmpleado.
    private String motivoDocenteNoAsignable(Object idEmpleado){
        List<Map<String,Object>> d=jdbc.queryForList("""
            SELECT e.EstadoEmpleado, u.usuario_activo, r.nombre_rol, r.rol_activo, CASE WHEN EXISTS(SELECT 1 FROM dbo.estudiante es WHERE es.id_usuario=u.id_usuario) THEN 1 ELSE 0 END AS expediente_vinculado
            FROM dbo.empleado e LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE e.id_empleado=?
            """,idEmpleado);
        if(d.isEmpty())return "El docente no existe, está inactivo o no tiene acceso Docente vigente.";
        Map<String,Object> x=d.get(0);
        if(!"Activo".equals(String.valueOf(x.get("EstadoEmpleado"))))return "El docente no está activo.";
        if(Integer.valueOf(1).equals(x.get("expediente_vinculado"))||(!Boolean.TRUE.equals(x.get("rol_activo"))&&!Integer.valueOf(1).equals(x.get("rol_activo")))||!"Docente".equals(x.get("nombre_rol"))||!Boolean.TRUE.equals(x.get("usuario_activo"))&&!Integer.valueOf(1).equals(x.get("usuario_activo")))
            return "Este docente aún no tiene una cuenta Docente activa. Pide a Administración que se la cree o la valide.";
        return null;
    }
    // GUÍA: Auxiliar de asignar grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: grupo, empleado, periodo.
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> asignarGrupo(int id,Map<String,Object> body,HttpSession s){
        if(!jefe(s))return forbidden();
        try{BloqueoHorario.bloquearCambios(jdbc);}catch(IllegalArgumentException ex){return invalido(ex.getMessage());}
        Object gObj=body==null?null:body.get("id_grupo");
        if(gObj!=null&&!String.valueOf(gObj).isBlank()){
            Integer gid;
            try{gid=Integer.valueOf(gObj.toString());}catch(NumberFormatException e){return invalido("Grupo no válido");}
            String motivo=motivoDocenteNoAsignable(id);
            if(motivo!=null)return invalido(motivo);
            List<Map<String,Object>> g=jdbc.queryForList("SELECT estado_grupo,id_empleado FROM dbo.grupo WHERE id_grupo=?",gid);
            if(g.isEmpty() || !"Activo".equals(String.valueOf(g.get(0).get("estado_grupo"))))
                return invalido("El grupo no existe o no está activo");
            try{validarHorarioGrupo(Map.of("id_empleado",id),gid);}catch(IllegalArgumentException ex){return invalido(ex.getMessage());}
            Object anterior=g.get(0).get("id_empleado");
            String docText=jdbc.queryForObject(
                "SELECT TRIM(COALESCE(titulo+' ','')+nombres+' '+primerApellido) FROM dbo.empleado WHERE id_empleado=?",
                String.class,id);
            // Reasignar sustituye al docente anterior: este pierde el acceso al grupo de inmediato.
            jdbc.update("UPDATE dbo.grupo SET id_empleado=?,docente_texto=? WHERE id_grupo=?",id,docText,gid);
            audit(s,"ASIGNAR_DOCENTE",RECURSOS.get("grupos"),gid,"Docente "+docText+(anterior==null?"":" (sustituye al empleado "+anterior+")"));
            return ResponseEntity.ok(Map.of("mensaje",anterior==null||Integer.valueOf(id).equals(anterior)
                ?"Docente asignado al grupo":"Docente cambiado: el anterior ya no verá este grupo"));
        }
        int n=jdbc.update("""
            UPDATE g SET id_empleado=NULL,docente_texto=N'Por asignar' FROM dbo.grupo g JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
            WHERE g.id_empleado=? AND g.estado_grupo=N'Activo' AND p.periodo_actual=1 AND p.periodo_activo=1
              AND CAST(COALESCE(g.fecha_fin,p.fecha_fin) AS date)>=?
            """,id,java.sql.Date.valueOf(diaCampus()));
        audit(s,"DESASIGNAR_DOCENTE",RECURSOS.get("docentes"),id,"Se quitó de "+n+" grupo(s) activo(s)");
        return ResponseEntity.ok(Map.of("mensaje","Docente quitado de "+n+" grupo(s) activo(s)"));
    }

    /** Ruta heredada deshabilitada: restablecimientos solo en Administración o recuperación segura. */
    // GUÍA: Auxiliar de resetar clave maestro: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    public ResponseEntity<?> resetarClaveMaestro(int id,Map<String,Object> body,HttpSession s){
        if(!jefe(s))return forbidden();
        return ResponseEntity.status(410).body(Map.of("mensaje",
            "La recuperación de contraseñas se gestiona desde Administración o Mi cuenta."));
    }
}
