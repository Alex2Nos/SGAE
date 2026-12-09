/*
 * GUÍA SGCC UI13.39 | Centraliza respuestas de error de la API; conservar la separación entre mensajes útiles y detalles internos del servidor.
 * Ubicación: src/main/java/sgcc/comun/errores/ApiErrorHandler.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: causaSql, objetoFaltante, nombreRestriccion, restriccion, errorSql, servicioVerificacion, errorInterno, libroInconsistente, errorAutorizacion.
 * Segmentos API: /api/jefe/diagnostico.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/errores/ApiErrorHandler.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: causaSql, objetoFaltante, nombreRestriccion, restriccion, errorSql, servicioVerificacion, errorInterno, libroInconsistente, errorAutorizacion, errorValidacion, errorFormato
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: H11 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/comun/errores/ApiErrorHandler.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.comun.errores;

import java.sql.SQLException;
import java.time.DateTimeException;
import java.util.LinkedHashMap;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/** Devuelve mensajes accionables sin publicar SQL ni datos sensibles. */
@RestControllerAdvice
public class ApiErrorHandler {
    private static final Logger log=LoggerFactory.getLogger(ApiErrorHandler.class);
    // GUÍA: Auxiliar de causa SQL: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Throwable ex.
    private SQLException causaSql(Throwable ex){
        while(ex!=null){if(ex instanceof SQLException x)return x;ex=ex.getCause();}
        return null;
    }
    /** SQL Server 208 suele incluir el nombre exacto del objeto entre comillas simples. */
    // GUÍA: Auxiliar de objeto faltante: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: [A-Za-z_][A-Za-z_0-9.]{0,127}.
    // Entradas: SQLException ex.
    private String objetoFaltante(SQLException ex){
        if(ex==null || ex.getErrorCode()!=208 || ex.getMessage()==null)return null;
        java.util.regex.Matcher m=java.util.regex.Pattern
            .compile("(?i)(?:invalid object name|nombre de objeto\\s+no v[aá]lido|nombre de objeto\\s+inv[aá]lido)\\s+['\"]([^'\"]+)['\"]")
            .matcher(ex.getMessage());
        if(!m.find())return null;
        String name=m.group(1);
        return name.matches("[A-Za-z_][A-Za-z_0-9.]{0,127}")?name:null;
    }
    /** Devuelve solo el nombre seguro de una restricción o índice, nunca el SQL crudo. */
    // GUÍA: Auxiliar de nombre restriccion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: getMessage.
    // Entradas: SQLException sql.
    private String nombreRestriccion(SQLException sql){
        if(sql==null)return null;
        // SQL Server puede emitir el texto del driver en inglés o en español.
        String msg=sql.getMessage();
        if(msg==null)return null;
        java.util.regex.Matcher m=java.util.regex.Pattern.compile(
            "(?i)(?:constraint|restricci[oó]n|index|[ií]ndice)\\s+['\"]([A-Za-z_][A-Za-z_0-9]{0,127})['\"]")
            .matcher(msg);
        return m.find()?m.group(1):null;
    }
    // GUÍA: Auxiliar de restriccion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: getErrorCode.
    // Entradas: DataIntegrityViolationException ex.
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<?> restriccion(DataIntegrityViolationException ex){
        log.warn("SQL Server rechazó operación con restricción: {}",ex.getClass().getSimpleName());
        SQLException sql=causaSql(ex);
        int numero=sql==null?0:sql.getErrorCode();
        log.warn("Restricción SQL número {}",numero);
        String restriccion=nombreRestriccion(sql);
        String mensaje=switch(numero){
            case 547 -> "No se puede completar: el registro está relacionado con otras tablas o infringe una regla de la base de datos. Conserva las dependencias o utiliza Dar de baja.";
            case 2601,2627 -> switch(restriccion==null?"":restriccion){
                case "UX_sgcc_inscripcion_periodo_v29" -> "Ya existe una inscripción vigente del estudiante en ese periodo.";
                case "UQ_estudiante_numero_control" -> "La matrícula ya existe en el padrón de estudiantes.";
                case "UQ_estudiante_usuario" -> "La cuenta seleccionada ya está asignada a otro estudiante. Revisa el índice filtrado de id_usuario.";
                case "UQ_usuario_login" -> "El nombre de usuario ya está registrado.";
                case "UQ_empleado_usuario" -> "La cuenta seleccionada ya está asignada a otro empleado.";
                case "UQ_empleado_numero" -> "El número de empleado ya está registrado.";
                default -> "SQL Server encontró una clave duplicada. Comprueba la restricción indicada y los datos del registro.";
            };
            case 515 -> "Falta un campo obligatorio requerido por SQL Server. Revisa las columnas NOT NULL de la tabla.";
            case 2628,8152 -> "Algún texto es más largo que el tamaño permitido por SQL Server.";
            default -> "SQL Server rechazó el cambio por una restricción de datos. Consulta la consola Java para ver la causa.";
        };
        Map<String,Object> salida=new LinkedHashMap<>();salida.put("mensaje",mensaje);
        if(numero!=0)salida.put("codigoSQL",numero);
        if(restriccion!=null)salida.put("restriccion",restriccion);
        return ResponseEntity.status(409).body(salida);
    }
    // GUÍA: Auxiliar de error SQL: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Segmentos o rutas API: /api/jefe/diagnostico. Llama a: getErrorCode.
    // Entradas: DataAccessException ex.
    @ExceptionHandler(DataAccessException.class)
    public ResponseEntity<?> errorSql(DataAccessException ex){
        log.error("Error al consultar SQL Server: {}",ex.getClass().getSimpleName());
        SQLException sql=causaSql(ex);
        int numero=sql==null?0:sql.getErrorCode();
        String referencia=java.util.UUID.randomUUID().toString();
        // H11: registrar la plantilla de ruta, no parámetros ni datos personales.
        var contexto=org.springframework.web.context.request.RequestContextHolder.getRequestAttributes();
        if(contexto instanceof org.springframework.web.context.request.ServletRequestAttributes atributos){
            Object ruta=atributos.getRequest().getAttribute(org.springframework.web.servlet.HandlerMapping.BEST_MATCHING_PATTERN_ATTRIBUTE);
            log.error("SGCC incidencia {} método={} ruta={}",referencia,atributos.getRequest().getMethod(),ruta);
        }
        log.error("SGCC incidencia {} SQL={} origen={}",referencia,numero,java.util.Arrays.stream(ex.getStackTrace()).filter(x->x.getClassName().startsWith("sgcc.")).limit(12).map(StackTraceElement::toString).toList());
        String objeto=objetoFaltante(sql);
        String mensaje=switch(numero){
            case 207 -> "SQL Server indica una columna inexistente (error 207). Consulta /api/jefe/diagnostico para conocer el módulo y la columna faltante.";
            case 208 -> objeto!=null
                ? "SQL Server no encuentra la tabla o vista "+objeto+" (208). Verifica la migración que la crea y consulta Estado de módulos SQL."
                : "SQL Server no encuentra una tabla o vista (208). Revisa la base conectada, el esquema y Estado de módulos SQL.";
            case 245,8114,8115 -> "SQL Server no pudo convertir un valor al tipo de columna esperado. Comprueba los tipos y límites en la tabla.";
            case 213 -> "El formato de columnas del INSERT no coincide con la tabla real. Revisa /api/jefe/diagnostico.";
            case 102 -> "SQL Server rechazó la sintaxis de la consulta. Revisa la traza completa en la consola Spring Boot.";
            case 52917 -> "La actividad ya está acreditada o tiene resultados que requieren revisión institucional.";
            case 52910,52911,52912,52913,52914,52915,52916 -> "El registro es evidencia de un crédito validado o dejó de cumplir sus requisitos. Solicita revisión a Secretaría.";
            case 334 -> "SQL Server no permite OUTPUT directo en una tabla con trigger activo. Revisa el diagnóstico de triggers y el método de alta; no desactives el trigger.";
            case 544 -> "Se intentó asignar manualmente un ID de tipo IDENTITY. Verifica el esquema de la tabla.";
            case 229 -> "El usuario que conecta SQL Server no tiene permisos suficientes para esta consulta.";
            case 1205 -> "SQL Server detectó un bloqueo entre operaciones; vuelve a intentarlo.";
            case 4060 -> "No fue posible abrir la base de datos SGCC_DB. Verifica la configuración de conexión.";
            default -> "No se pudo ejecutar la consulta. Comprueba /api/jefe/diagnostico y revisa la consola Spring Boot para identificar la tabla, columna o restricción.";
        };
        Map<String,Object> salida=new LinkedHashMap<>();
        salida.put("referencia",referencia);salida.put("mensaje",mensaje);salida.put("diagnostico","/api/jefe/diagnostico");
        if(numero!=0)salida.put("codigoSQL",numero);
        if(objeto!=null)salida.put("tablaFaltante",objeto);
        int estado=numero==1205||numero>=52910&&numero<=52917?409:500;
        return ResponseEntity.status(estado).body(salida);
    }
    /** Reglas del dominio: mensaje breve sin payload SQL ni valores enviados. */
    // V20.28.6: solo errores tipados de servicios. No publicar mensajes de excepciones arbitrarias.
    // GUÍA: Auxiliar de servicio verificacion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: sgcc.modulos.autenticacion.ServicioVerificacionException ex.
    @ExceptionHandler(sgcc.modulos.autenticacion.ServicioVerificacionException.class)
    public ResponseEntity<?> servicioVerificacion(sgcc.modulos.autenticacion.ServicioVerificacionException ex){
        log.warn("Servicio de verificación no disponible: {}",ex.motivo().codigo);
        return ResponseEntity.status(503).header("Cache-Control","no-store")
            .body(Map.of("mensaje",ex.motivo().mensaje,"codigo",ex.motivo().codigo));
    }
    // V20.28.7: no devolver una página 500 sin explicación si falla una regla interna
    // o la transacción. El identificador permite al operador localizar el incidente.
    // GUÍA: Auxiliar de error interno: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: getErrorCode.
    // Entradas: RuntimeException ex.
    @ExceptionHandler({IllegalStateException.class,org.springframework.transaction.TransactionException.class})
    public ResponseEntity<?> errorInterno(RuntimeException ex){
        String referencia=java.util.UUID.randomUUID().toString();
        SQLException sql=causaSql(ex);
        log.error("SGCC incidencia {} tipo={} SQL={}",referencia,ex.getClass().getSimpleName(),sql==null?0:sql.getErrorCode());
        return ResponseEntity.status(500).body(Map.of("mensaje","No se pudo completar la operación. Comprueba si el registro existe antes de repetirla y consulta la consola del servidor con la referencia "+referencia+".","referencia",referencia));
    }
    // GUÍA: Auxiliar de libro inconsistente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: sgcc.modulos.creditos.CreditoService.LibroInconsistente ex.
    @ExceptionHandler(sgcc.modulos.creditos.CreditoService.LibroInconsistente.class)
    public ResponseEntity<?> libroInconsistente(sgcc.modulos.creditos.CreditoService.LibroInconsistente ex){
        return ResponseEntity.status(409).body(Map.of("mensaje","El libro de créditos requiere revisión por Secretaría. No se modificó el expediente."));
    }
    // GUÍA: Auxiliar de error autorizacion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: SecurityException ex.
    @ExceptionHandler(SecurityException.class)
    public ResponseEntity<?> errorAutorizacion(SecurityException ex){
        return ResponseEntity.status(403).body(Map.of("mensaje","No tienes permisos para realizar esta operación con la sesión actual."));
    }
    // GUÍA: Auxiliar de error validacion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: IllegalArgumentException ex.
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<?> errorValidacion(IllegalArgumentException ex) {
        String mensaje = ex.getMessage();
        if (mensaje == null || mensaje.length() > 220 || mensaje.contains("\n") || mensaje.contains("\r"))
            mensaje = "Datos inválidos: revisa los campos y los valores permitidos.";
        return ResponseEntity.badRequest().body(Map.of("mensaje", mensaje));
    }

    // GUÍA: Auxiliar de error formato: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Exception ex.
    @ExceptionHandler({HttpMessageNotReadableException.class,DateTimeException.class})
    public ResponseEntity<?> errorFormato(Exception ex){
        return ResponseEntity.badRequest().body(Map.of("mensaje","Datos inválidos: comprueba números, fechas y campos obligatorios."));
    }
}
