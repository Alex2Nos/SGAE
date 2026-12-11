// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/errores/ApiErrorHandler.java.md
package sgae.comun.errores;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.sql.SQLException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.DateTimeException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.slf4j.Logger;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.slf4j.LoggerFactory;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.dao.DataAccessException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.dao.DataIntegrityViolationException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.converter.HttpMessageNotReadableException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.ExceptionHandler;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RestControllerAdvice;

// [BÁSICO] Clase ApiErrorHandler: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestControllerAdvice
public class ApiErrorHandler {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final Logger log=LoggerFactory.getLogger(ApiErrorHandler.class);
    // [BÁSICO] Función/método causaSql: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private SQLException causaSql(Throwable ex){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        while(ex!=null){if(ex instanceof SQLException x)return x;ex=ex.getCause();}
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return null;
    }
    // [BÁSICO] Función/método objetoFaltante: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado objetoFaltante; se reutiliza en las instrucciones siguientes.
    private String objetoFaltante(SQLException ex){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ex==null || ex.getErrorCode()!=208 || ex.getMessage()==null)return null;
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        java.util.regex.Matcher m=java.util.regex.Pattern
            .compile("(?i)(?:invalid object name|nombre de objeto\\s+no v[aá]lido|nombre de objeto\\s+inv[aá]lido)\\s+['\"]([^'\"]+)['\"]")
            .matcher(ex.getMessage());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!m.find())return null;
        // [BÁSICO] Prepara un valor llamado name; se reutiliza en las instrucciones siguientes.
        String name=m.group(1);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return name.matches("[A-Za-z_][A-Za-z_0-9.]{0,127}")?name:null;
    }
    // [BÁSICO] Función/método nombreRestriccion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado nombreRestriccion; se reutiliza en las instrucciones siguientes.
    private String nombreRestriccion(SQLException sql){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(sql==null)return null;
        // [BÁSICO] Prepara un valor llamado msg; se reutiliza en las instrucciones siguientes.
        String msg=sql.getMessage();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(msg==null)return null;
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        java.util.regex.Matcher m=java.util.regex.Pattern.compile(
            "(?i)(?:constraint|restricci[oó]n|index|[ií]ndice)\\s+['\"]([A-Za-z_][A-Za-z_0-9]{0,127})['\"]")
            .matcher(msg);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return m.find()?m.group(1):null;
    }
    // [BÁSICO] Función/método restriccion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<?> restriccion(DataIntegrityViolationException ex){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        log.warn("SQL Server rechazó operación con restricción: {}",ex.getClass().getSimpleName());
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        SQLException sql=causaSql(ex);
        // [BÁSICO] Prepara un valor llamado numero; se reutiliza en las instrucciones siguientes.
        int numero=sql==null?0:sql.getErrorCode();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        log.warn("Restricción SQL número {}",numero);
        // [BÁSICO] Prepara un valor llamado restriccion; se reutiliza en las instrucciones siguientes.
        String restriccion=nombreRestriccion(sql);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor llamado mensaje; se reutiliza en las instrucciones siguientes.
        String mensaje=switch(numero){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 547 -> "No se puede completar: el registro está relacionado con otras tablas o infringe una regla de la base de datos. Conserva las dependencias o utiliza Dar de baja.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 2601,2627 -> switch(restriccion==null?"":restriccion){
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                case "UX_sgcc_inscripcion_periodo_v29" -> "Ya existe una inscripción vigente del estudiante en ese periodo.";
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                case "UQ_estudiante_numero_control" -> "La matrícula ya existe en el padrón de estudiantes.";
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                case "UQ_estudiante_usuario" -> "La cuenta seleccionada ya está asignada a otro estudiante. Revisa el índice filtrado de id_usuario.";
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                case "UQ_usuario_login" -> "El nombre de usuario ya está registrado.";
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                case "UQ_empleado_usuario" -> "La cuenta seleccionada ya está asignada a otro empleado.";
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                case "UQ_empleado_numero" -> "El número de empleado ya está registrado.";
                // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
                default -> "SQL Server encontró una clave duplicada. Comprueba la restricción indicada y los datos del registro.";
            };
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 515 -> "Falta un campo obligatorio requerido por SQL Server. Revisa las columnas NOT NULL de la tabla.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 2628,8152 -> "Algún texto es más largo que el tamaño permitido por SQL Server.";
            // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
            default -> "SQL Server rechazó el cambio por una restricción de datos. Consulta la consola Java para ver la causa.";
        };
        // [BÁSICO] Prepara un valor llamado salida; se reutiliza en las instrucciones siguientes.
        Map<String,Object> salida=new LinkedHashMap<>();salida.put("mensaje",mensaje);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(numero!=0)salida.put("codigoSQL",numero);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(restriccion!=null)salida.put("restriccion",restriccion);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(409).body(salida);
    }
    // [BÁSICO] Función/método errorSql: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @ExceptionHandler(DataAccessException.class)
    public ResponseEntity<?> errorSql(DataAccessException ex){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        log.error("Error al consultar SQL Server: {}",ex.getClass().getSimpleName());
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        SQLException sql=causaSql(ex);
        // [BÁSICO] Prepara un valor llamado numero; se reutiliza en las instrucciones siguientes.
        int numero=sql==null?0:sql.getErrorCode();
        // [BÁSICO] Prepara un valor llamado referencia; se reutiliza en las instrucciones siguientes.
        String referencia=java.util.UUID.randomUUID().toString();
        // [BÁSICO] Prepara un valor llamado contexto; se reutiliza en las instrucciones siguientes.
        var contexto=org.springframework.web.context.request.RequestContextHolder.getRequestAttributes();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(contexto instanceof org.springframework.web.context.request.ServletRequestAttributes atributos){
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Object ruta=atributos.getRequest().getAttribute(org.springframework.web.servlet.HandlerMapping.BEST_MATCHING_PATTERN_ATTRIBUTE);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            log.error("SGAE incidencia {} método={} ruta={}",referencia,atributos.getRequest().getMethod(),ruta);
        }
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        log.error("SGAE incidencia {} SQL={} origen={}",referencia,numero,java.util.Arrays.stream(ex.getStackTrace()).filter(x->x.getClassName().startsWith("sgae.")).limit(12).map(StackTraceElement::toString).toList());
        // [BÁSICO] Prepara un valor llamado objeto; se reutiliza en las instrucciones siguientes.
        String objeto=objetoFaltante(sql);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor llamado mensaje; se reutiliza en las instrucciones siguientes.
        String mensaje=switch(numero){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 207 -> "SQL Server indica una columna inexistente (error 207). Consulta /api/jefe/diagnostico para conocer el módulo y la columna faltante.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 208 -> objeto!=null
                ? "SQL Server no encuentra la tabla o vista "+objeto+" (208). Verifica la migración que la crea y consulta Estado de módulos SQL."
                : "SQL Server no encuentra una tabla o vista (208). Revisa la base conectada, el esquema y Estado de módulos SQL.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 245,8114,8115 -> "SQL Server no pudo convertir un valor al tipo de columna esperado. Comprueba los tipos y límites en la tabla.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 213 -> "El formato de columnas del INSERT no coincide con la tabla real. Revisa /api/jefe/diagnostico.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 102 -> "SQL Server rechazó la sintaxis de la consulta. Revisa la traza completa en la consola Spring Boot.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 52917 -> "La actividad ya está acreditada o tiene resultados que requieren revisión institucional.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 52910,52911,52912,52913,52914,52915,52916 -> "El registro es evidencia de un crédito validado o dejó de cumplir sus requisitos. Solicita revisión a Secretaría.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 334 -> "SQL Server no permite OUTPUT directo en una tabla con trigger activo. Revisa el diagnóstico de triggers y el método de alta; no desactives el trigger.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 544 -> "Se intentó asignar manualmente un ID de tipo IDENTITY. Verifica el esquema de la tabla.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 229 -> "El usuario que conecta SQL Server no tiene permisos suficientes para esta consulta.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 1205 -> "SQL Server detectó un bloqueo entre operaciones; vuelve a intentarlo.";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case 4060 -> "No fue posible abrir la base de datos SGCC_DB. Verifica la configuración de conexión.";
            // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
            default -> "No se pudo ejecutar la consulta. Comprueba /api/jefe/diagnostico y revisa la consola Spring Boot para identificar la tabla, columna o restricción.";
        };
        // [BÁSICO] Prepara un valor llamado salida; se reutiliza en las instrucciones siguientes.
        Map<String,Object> salida=new LinkedHashMap<>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        salida.put("referencia",referencia);salida.put("mensaje",mensaje);salida.put("diagnostico","/api/jefe/diagnostico");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(numero!=0)salida.put("codigoSQL",numero);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(objeto!=null)salida.put("tablaFaltante",objeto);
        // [BÁSICO] Prepara un valor llamado estado; se reutiliza en las instrucciones siguientes.
        int estado=numero==1205||numero>=52910&&numero<=52917?409:500;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(estado).body(salida);
    }
    // [BÁSICO] Función/método servicioVerificacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @ExceptionHandler(sgae.modulos.autenticacion.ServicioVerificacionException.class)
    public ResponseEntity<?> servicioVerificacion(sgae.modulos.autenticacion.ServicioVerificacionException ex){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        log.warn("Servicio de verificación no disponible: {}",ex.motivo().codigo);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(503).header("Cache-Control","no-store")
            .body(Map.of("mensaje",ex.motivo().mensaje,"codigo",ex.motivo().codigo));
    }
    // [BÁSICO] Función/método errorInterno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @ExceptionHandler({IllegalStateException.class,org.springframework.transaction.TransactionException.class})
    public ResponseEntity<?> errorInterno(RuntimeException ex){
        // [BÁSICO] Prepara un valor llamado referencia; se reutiliza en las instrucciones siguientes.
        String referencia=java.util.UUID.randomUUID().toString();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        SQLException sql=causaSql(ex);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        log.error("SGAE incidencia {} tipo={} SQL={}",referencia,ex.getClass().getSimpleName(),sql==null?0:sql.getErrorCode());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(500).body(Map.of("mensaje","No se pudo completar la operación. Comprueba si el registro existe antes de repetirla y consulta la consola del servidor con la referencia "+referencia+".","referencia",referencia));
    }
    // [BÁSICO] Función/método libroInconsistente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @ExceptionHandler(sgae.modulos.creditos.CreditoService.LibroInconsistente.class)
    public ResponseEntity<?> libroInconsistente(sgae.modulos.creditos.CreditoService.LibroInconsistente ex){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(409).body(Map.of("mensaje","El libro de créditos requiere revisión por Secretaría. No se modificó el expediente."));
    }
    // [BÁSICO] Función/método errorAutorizacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @ExceptionHandler(SecurityException.class)
    public ResponseEntity<?> errorAutorizacion(SecurityException ex){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(403).body(Map.of("mensaje","No tienes permisos para realizar esta operación con la sesión actual."));
    }
    // [BÁSICO] Función/método errorValidacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<?> errorValidacion(IllegalArgumentException ex) {
        // [BÁSICO] Prepara un valor llamado mensaje; se reutiliza en las instrucciones siguientes.
        String mensaje = ex.getMessage();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (mensaje == null || mensaje.length() > 220 || mensaje.contains("\n") || mensaje.contains("\r"))
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            mensaje = "Datos inválidos: revisa los campos y los valores permitidos.";
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.badRequest().body(Map.of("mensaje", mensaje));
    }

    // [BÁSICO] Función/método errorFormato: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @ExceptionHandler({HttpMessageNotReadableException.class,DateTimeException.class})
    public ResponseEntity<?> errorFormato(Exception ex){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.badRequest().body(Map.of("mensaje","Datos inválidos: comprueba números, fechas y campos obligatorios."));
    }
}
