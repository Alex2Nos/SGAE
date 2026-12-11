// [BÁSICO] Código de Java / matriculas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/matriculas/NoControlService.java.md
package sgae.modulos.matriculas;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.sql.Date;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.ZoneId;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.ArrayList;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.HashSet;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.regex.Pattern;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.jdbc.core.JdbcTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.scheduling.annotation.Scheduled;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.PlatformTransactionManager;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.support.TransactionTemplate;

// [BÁSICO] Clase NoControlService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class NoControlService {
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern MATRICULA=Pattern.compile("[A-Za-z0-9._-]{6,30}");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern OFICIAL=Pattern.compile("[0-9]{8}");
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private static final ZoneId ZONA=ZoneId.of("America/Cancun");
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final TransactionTemplate transacciones;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public NoControlService(JdbcTemplate jdbc,PlatformTransactionManager tm){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.jdbc=jdbc;this.transacciones=new TransactionTemplate(tm);
    }
    // [BÁSICO] Función/método campo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado campo; se reutiliza en las instrucciones siguientes.
    private static String campo(Map<String,Object> f,String nombre){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado valor; se reutiliza en las instrucciones siguientes.
        Object valor=f.get(nombre);return valor==null?"":String.valueOf(valor).trim();
    }
    // [BÁSICO] Función/método migracion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private void migracion(){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado lista; se reutil…
        Integer lista=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control',N'U') IS NULL THEN 0 ELSE 1 END",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(lista==null||lista!=1)throw new IllegalStateException("Ejecuta el SQL 09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql antes de usar esta sección.");
    }
    // [BÁSICO] Función/método autorizado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado autorizado; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private int autorizado(HttpSession sesion){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(sesion==null||!(sesion.getAttribute("userId") instanceof Number n))throw new SecurityException("Sesión requerida.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor llamado rol; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String rol=switch(String.valueOf(sesion.getAttribute("role"))){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "administrador" -> "Administrador";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "departamento" -> "Jefe de Departamento";
            // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
            default -> "";
        };
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(rol.isEmpty())throw new SecurityException("Solo Administrador o Jefatura pueden importar NoControl oficiales.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado valido; se reutiliza en las instrucciones siguientes.
        Integer valido=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=?
            """,Integer.class,n.intValue(),rol);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(valido==null||valido!=1)throw new SecurityException("Cuenta no autorizada.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n.intValue();
    }
    // [BÁSICO] Prepara un valor llamado Fila; se reutiliza en las instrucciones siguientes.
    private record Fila(String matricula,String noControl){}
    // [BÁSICO] Función/método leer: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado leer; se reutiliza en las instrucciones siguientes.
    private List<Fila> leer(Map<String,Object> cuerpo){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cuerpo==null||!(cuerpo.get("filas") instanceof List<?> datos)||datos.isEmpty()||datos.size()>200)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Envía entre 1 y 200 equivalencias por lote.");
        // [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        List<Fila> filas=new ArrayList<>();Set<String> mat=new HashSet<>(),nc=new HashSet<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Object o:datos){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(!(o instanceof Map<?,?> r))throw new IllegalArgumentException("Hay una fila de formato inválido.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado x; se reutiliza en las instrucciones siguientes.
            Map<String,Object> x=new LinkedHashMap<>();r.forEach((k,v)->{if(k instanceof String s)x.put(s,v);});
            // [BÁSICO] Prepara un valor llamado m; se reutiliza en las instrucciones siguientes.
            String m=campo(x,"matricula"),n=campo(x,"noControl");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!MATRICULA.matcher(m).matches()||!OFICIAL.matcher(n).matches()||m.equals(n))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("La matrícula debe tener 6-30 caracteres y el NoControl 8 dígitos diferentes.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(!mat.add(m)||!nc.add(n))throw new IllegalArgumentException("El CSV contiene matrículas o NoControl repetidos.");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            filas.add(new Fila(m,n));
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return filas;
    }
    // [BÁSICO] Función/método comprobar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado comprobar; se reutiliza en las instrucciones siguientes.
    private String comprobar(Fila f,boolean bloquear){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(f.matricula().startsWith("REG-"))return comprobarLibre(f,bloquear);
        // [BÁSICO] Prepara un valor llamado hint; se reutiliza en las instrucciones siguientes.
        String hint=bloquear?" WITH(UPDLOCK,HOLDLOCK) ":" ";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado padron; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> padron=jdbc.queryForList("""
            SELECT matricula,id_estudiante FROM dbo.sgcc_padron_aspirante
            WHERE matricula=? AND habilitado=1
            """,f.matricula());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(padron.size()!=1)throw new IllegalArgumentException("La matrícula "+f.matricula()+" no pertenece al padrón institucional habilitado.");
        // [BÁSICO] Prepara un valor llamado idEst; se reutiliza en las instrucciones siguientes.
        Integer idEst=padron.get(0).get("id_estudiante") instanceof Number n?n.intValue():null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado estudiantes; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> estudiantes=jdbc.queryForList(
            "SELECT id_estudiante,numero_control,numero_aspirante,id_usuario,situacion_registro FROM dbo.estudiante"+hint+
            "WHERE numero_control=? OR numero_aspirante=?",f.matricula(),f.matricula());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(estudiantes.size()>1)throw new IllegalArgumentException("Expedientes ambiguos para matrícula "+f.matricula());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(estudiantes.isEmpty())return "ESPERA_ACTIVACION";
        // [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
        Map<String,Object> e=estudiantes.get(0);
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        int id=((Number)e.get("id_estudiante")).intValue();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(idEst==null||idEst!=id)throw new IllegalArgumentException("La matrícula "+f.matricula()+" no está vinculada al expediente autorizado del padrón.");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(Set.of("Baja","Inactivo","Cancelado","No registrado","Requiere revisión").contains(String.valueOf(e.get("situacion_registro"))))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Expediente suspendido o en revisión: "+f.matricula());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!f.matricula().equals(String.valueOf(e.get("numero_aspirante"))))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La matrícula provisional guardada no coincide: "+f.matricula());
        // [BÁSICO] Prepara un valor llamado numeroActual; se reutiliza en las instrucciones siguientes.
        String numeroActual=String.valueOf(e.get("numero_control"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!numeroActual.equals(f.matricula())&&!numeroActual.equals(f.noControl()))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El expediente ya tiene otro número de control: "+f.matricula());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!(e.get("id_usuario") instanceof Number u))return "ESPERA_ACTIVACION";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado cuentas; se reut…
        List<Map<String,Object>> cuentas=jdbc.queryForList("SELECT usuario_login FROM dbo.usuario"+hint+
            "WHERE id_usuario=? AND id_rol IN(SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante')",u.intValue());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(cuentas.size()!=1)throw new IllegalArgumentException("La cuenta asociada no corresponde a Estudiante.");
        // [BÁSICO] Prepara un valor llamado login; se reutiliza en las instrucciones siguientes.
        String login=String.valueOf(cuentas.get(0).get("usuario_login"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(numeroActual.equals(f.noControl())&&login.equals(f.noControl()))return "YA_ASIGNADO";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!numeroActual.equals(f.matricula())||!login.equals(f.matricula()))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("Cuenta o expediente desincronizados para "+f.matricula());
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado reservado; se reutiliza en las instrucciones siguientes.
        Integer reservado=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_asignacion_no_control
            WHERE no_control=? AND matricula<>?
            """,Integer.class,f.noControl(),f.matricula());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(reservado!=null&&reservado>0)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("NoControl ya reservado para otra matrícula: "+f.noControl());
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado nuevoEsquema; se…
        Integer nuevoEsquema=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NOT NULL THEN 1 ELSE 0 END",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(nuevoEsquema!=null&&nuevoEsquema==1){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado libre; se reutil…
            Integer libre=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_asignacion_no_control_libre WHERE no_control=?",Integer.class,f.noControl());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(libre!=null&&libre>0)throw new IllegalArgumentException("NoControl ya reservado para un alumno de nuevo ingreso: "+f.noControl());
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado otros; se reutiliza en las instrucciones siguientes.
        Integer otros=jdbc.queryForObject("""
            SELECT (SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE numero_control=? AND id_estudiante<>?)
                 + (SELECT COUNT(*) FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE usuario_login=? AND id_usuario<>?)
            """,Integer.class,f.noControl(),id,f.noControl(),u.intValue());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(otros!=null&&otros>0)throw new IllegalArgumentException("NoControl ya asignado a otra persona: "+f.noControl());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "LISTO_PARA_CAMBIO";
    }
    // [BÁSICO] Función/método comprobarLibre: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado comprobarLibre; se reutiliza en las instrucciones siguientes.
    private String comprobarLibre(Fila f,boolean bloquear){
        // [BÁSICO] Prepara un valor llamado hint; se reutiliza en las instrucciones siguientes.
        String hint=bloquear?" WITH(UPDLOCK,HOLDLOCK) ":" ";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado registros; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> registros=jdbc.queryForList("""
            SELECT identificador_provisional,id_estudiante FROM dbo.sgcc_autoregistro_libre
            WHERE identificador_provisional=? AND consumido=1 AND id_estudiante IS NOT NULL
            """,f.matricula());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(registros.size()!=1)throw new IllegalArgumentException("Registro provisional desconocido: "+f.matricula());
        // [BÁSICO] Prepara un valor llamado est; se reutiliza en las instrucciones siguientes.
        int est=((Number)registros.get(0).get("id_estudiante")).intValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado alumnos; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> alumnos=jdbc.queryForList(
            "SELECT numero_control,id_usuario,situacion_registro FROM dbo.estudiante"+hint+" WHERE id_estudiante=?",est);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(alumnos.size()!=1||!(alumnos.get(0).get("id_usuario") instanceof Number n))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El identificador provisional no tiene una cuenta válida.");
        // [BÁSICO] Prepara un valor llamado alumno; se reutiliza en las instrucciones siguientes.
        Map<String,Object> alumno=alumnos.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(Set.of("Baja","Inactivo","Cancelado","No registrado","Requiere revisión").contains(String.valueOf(alumno.get("situacion_registro"))))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("El expediente provisional está restringido.");
        // [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes.
        int uid=n.intValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cuentas; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> cuentas=jdbc.queryForList(
            "SELECT usuario_login,usuario_activo FROM dbo.usuario"+hint+" WHERE id_usuario=? "+
            "AND id_rol IN(SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante')",uid);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cuentas.size()!=1||!Boolean.TRUE.equals(cuentas.get(0).get("usuario_activo")))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La cuenta provisional no está activa.");
        // [BÁSICO] Prepara un valor llamado anterior; se reutiliza en las instrucciones siguientes.
        String anterior=String.valueOf(alumno.get("numero_control"));
        // [BÁSICO] Prepara un valor llamado login; se reutiliza en las instrucciones siguientes.
        String login=String.valueOf(cuentas.get(0).get("usuario_login"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(anterior.equals(f.noControl())&&login.equals(f.noControl()))return "YA_ASIGNADO";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!anterior.equals(f.matricula())||!login.equals(f.matricula()))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La cuenta provisional y el expediente no coinciden.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado colisiones; se reutiliza en las instrucciones siguientes.
        Integer colisiones=jdbc.queryForObject("""
            SELECT (SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE numero_control=? AND id_estudiante<>?)
                 + (SELECT COUNT(*) FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE usuario_login=? AND id_usuario<>?)
                 + (SELECT COUNT(*) FROM dbo.sgcc_asignacion_no_control WHERE no_control=?)
                 + (SELECT COUNT(*) FROM dbo.sgcc_asignacion_no_control_libre WHERE no_control=? AND identificador_provisional<>?)
            """,Integer.class,f.noControl(),est,f.noControl(),uid,f.noControl(),f.noControl(),f.matricula());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(colisiones!=null&&colisiones>0)throw new IllegalArgumentException("NoControl ocupado o reservado: "+f.noControl());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "LISTO_PARA_CAMBIO";
    }
    // [BÁSICO] Función/método cargarLibre: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado cargarLibre; se reutiliza en las instrucciones siguientes.
    private void cargarLibre(Fila f,String estado,int actor){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado previo; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> previo=jdbc.queryForList("""
            SELECT no_control,estado FROM dbo.sgcc_asignacion_no_control_libre WITH(UPDLOCK,HOLDLOCK)
            WHERE identificador_provisional=?
            """,f.matricula());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!previo.isEmpty()){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!f.noControl().equals(String.valueOf(previo.get(0).get("no_control")).trim()))
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Ya existe otra equivalencia para "+f.matricula());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if("Revision".equals(String.valueOf(previo.get(0).get("estado"))))
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                jdbc.update("UPDATE dbo.sgcc_asignacion_no_control_libre SET estado=N'Pendiente',detalle=NULL WHERE identificador_provisional=?",f.matricula());
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT dbo.sgcc_asignacion_no_control_libre(identificador_provisional,no_control,estado,id_usuario_autorizo)
            VALUES(?,?,?,?)
            """,f.matricula(),f.noControl(),"YA_ASIGNADO".equals(estado)?"Aplicado":"Pendiente",actor);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("YA_ASIGNADO".equals(estado))jdbc.update("""
            UPDATE dbo.sgcc_asignacion_no_control_libre SET aplicado_en=SYSDATETIME() WHERE identificador_provisional=?
            """,f.matricula());
    }
    // [BÁSICO] Función/método aplicarUnoLibre: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado aplicarUnoLibre; se reutiliza en las instrucciones siguientes.
    private String aplicarUnoLibre(String provisional){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!cerrado())return "VENTANA_ABIERTA";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> filas=jdbc.queryForList("""
            SELECT identificador_provisional,no_control FROM dbo.sgcc_asignacion_no_control_libre WITH(UPDLOCK,HOLDLOCK)
            WHERE identificador_provisional=? AND estado=N'Pendiente'
            """,provisional);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(filas.isEmpty())return "SIN_CAMBIO";
        // [BÁSICO] Prepara un valor llamado f; se reutiliza en las instrucciones siguientes.
        Fila f=new Fila(provisional,String.valueOf(filas.get(0).get("no_control")).trim());
        // [BÁSICO] Prepara un valor llamado estado; se reutiliza en las instrucciones siguientes.
        String estado=comprobarLibre(f,true);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("LISTO_PARA_CAMBIO".equals(estado)){
            // [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
            Map<String,Object> e=jdbc.queryForMap("""
                SELECT e.id_estudiante,e.id_usuario FROM dbo.sgcc_autoregistro_libre l
                JOIN dbo.estudiante e ON e.id_estudiante=l.id_estudiante
                WHERE l.identificador_provisional=? AND l.consumido=1
                """,provisional);
            // [BÁSICO] Prepara un valor llamado est; se reutiliza en las instrucciones siguientes.
            int est=((Number)e.get("id_estudiante")).intValue();
            // [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes.
            int uid=((Number)e.get("id_usuario")).intValue();
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(jdbc.update("""
                UPDATE dbo.estudiante SET numero_control=?,
                    situacion_registro=CASE WHEN situacion_registro=N'Pendiente de validación'
                                            THEN N'Activo' ELSE situacion_registro END
                WHERE id_estudiante=? AND numero_control=?
                """,f.noControl(),est,provisional)!=1)
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalStateException("El expediente provisional cambió durante la asignación.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(jdbc.update("UPDATE dbo.usuario SET usuario_login=? WHERE id_usuario=? AND usuario_login=?",f.noControl(),uid,provisional)!=1)
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalStateException("La cuenta provisional cambió durante la asignación.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.update("""
                INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
                SELECT id_usuario_autorizo,N'ASIGNAR_NOCONTROL_LIBRE',N'estudiante',?, ?,SYSDATETIME()
                FROM dbo.sgcc_asignacion_no_control_libre WHERE identificador_provisional=?
                """,String.valueOf(est),"Usuario provisional "+provisional+" convertido a NoControl oficial",provisional);
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            UPDATE dbo.sgcc_asignacion_no_control_libre SET estado=N'Aplicado',detalle=NULL,aplicado_en=SYSDATETIME()
            WHERE identificador_provisional=?
            """,provisional);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "APLICADO";
    }
    // [BÁSICO] Función/método previsualizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado previsualizar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesi…
    public ResponseEntity<?> previsualizar(Map<String,Object> cuerpo,HttpSession sesion){
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        autorizado(sesion);migracion();List<Map<String,Object>> salida=new ArrayList<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Fila f:leer(cuerpo))salida.add(Map.of("matricula",f.matricula(),"noControl",f.noControl(),"estado",comprobar(f,false)));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("filas",salida,"cantidad",salida.size(),"mensaje","Previsualización sin escrituras."));
    }
    // [BÁSICO] Función/método cargar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> cargar(Map<String,Object> cuerpo,HttpSession sesion){
        // [BÁSICO] Prepara un valor llamado actor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        int actor=autorizado(sesion);migracion();List<Fila> filas=leer(cuerpo);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Fila f:filas){
            // [BÁSICO] Prepara un valor llamado estado; se reutiliza en las instrucciones siguientes.
            String estado=comprobar(f,true);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(f.matricula().startsWith("REG-")){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                cargarLibre(f,estado,actor);
                // [BÁSICO] Instrucción continue: realiza el paso que aparece en esta línea dentro del bloque.
                continue;
            }
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado previos; se reut…
            List<Map<String,Object>> previos=jdbc.queryForList("SELECT no_control,estado FROM dbo.sgcc_asignacion_no_control WITH(UPDLOCK,HOLDLOCK) WHERE matricula=?",f.matricula());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!previos.isEmpty()){
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                if(!f.noControl().equals(String.valueOf(previos.get(0).get("no_control")).trim()))
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException("Ya existe una relación distinta para "+f.matricula()+". Solicita revisión institucional.");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                if("Revision".equals(String.valueOf(previos.get(0).get("estado"))))
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
                    jdbc.update("UPDATE dbo.sgcc_asignacion_no_control SET estado=N'Pendiente',detalle=NULL WHERE matricula=?",f.matricula());
                // [BÁSICO] Instrucción continue: realiza el paso que aparece en esta línea dentro del bloque.
                continue;
            }
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.update("""
                INSERT dbo.sgcc_asignacion_no_control(matricula,no_control,estado,id_usuario_autorizo)
                VALUES(?,?,?,?)
                """,f.matricula(),f.noControl(),"YA_ASIGNADO".equals(estado)?"Aplicado":"Pendiente",actor);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if("YA_ASIGNADO".equals(estado))jdbc.update("UPDATE dbo.sgcc_asignacion_no_control SET aplicado_en=SYSDATETIME() WHERE matricula=?",f.matricula());
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,detalle,fecha)
            VALUES(?,N'CARGAR_NOCONTROL_OFICIAL',N'sgcc_asignacion_no_control',?,SYSDATETIME())
            """,actor,"Equivalencias verificadas: "+filas.size());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Equivalencias oficiales recibidas. El sistema las aplicará cuando cierre el periodo.","cantidad",filas.size()));
    }
    // [BÁSICO] Función/método cerrado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado cerrado; se reutiliza en las instrucciones siguientes.
    private boolean cerrado(){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado v; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> v=jdbc.queryForList("""
            SELECT habilitado,fecha_inicio,fecha_fin,cierre_confirmado_en FROM dbo.sgcc_ventana_activacion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_ventana=1
            """);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(v.isEmpty())return false;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate hoy=LocalDate.now(ZONA);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate ini=((Date)v.get(0).get("fecha_inicio")).toLocalDate();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate fin=((Date)v.get(0).get("fecha_fin")).toLocalDate();
        // [BÁSICO] Prepara un valor llamado habilitado; se reutiliza en las instrucciones siguientes.
        boolean habilitado=Boolean.TRUE.equals(v.get(0).get("habilitado"));
        // [BÁSICO] Prepara un valor llamado cerradoAdministrativamente; se reutiliza en las instrucciones siguientes.
        boolean cerradoAdministrativamente=hoy.isAfter(fin)||(!habilitado&&!hoy.isBefore(ini)
            &&v.get(0).get("cierre_confirmado_en")!=null);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return cerradoAdministrativamente && PlazoValidacionInstitucional.puedeAplicar(hoy,fin);
    }
    // [BÁSICO] Función/método aplicarUno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado aplicarUno; se reutiliza en las instrucciones siguientes.
    private String aplicarUno(String matricula){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!cerrado())return "VENTANA_ABIERTA";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> filas=jdbc.queryForList("""
            SELECT matricula,no_control FROM dbo.sgcc_asignacion_no_control WITH(UPDLOCK,HOLDLOCK)
            WHERE matricula=? AND estado=N'Pendiente'
            """,matricula);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(filas.isEmpty())return "SIN_CAMBIO";
        // [BÁSICO] Prepara un valor llamado f; se reutiliza en las instrucciones siguientes.
        Fila f=new Fila(matricula,String.valueOf(filas.get(0).get("no_control")).trim());
        // [BÁSICO] Prepara un valor llamado estado; se reutiliza en las instrucciones siguientes.
        String estado=comprobar(f,true);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if("ESPERA_ACTIVACION".equals(estado))return estado;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("LISTO_PARA_CAMBIO".equals(estado)){
            // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
            Map<String,Object> e=jdbc.queryForMap("SELECT id_estudiante,id_usuario FROM dbo.estudiante WHERE numero_control=? AND numero_aspirante=?",matricula,matricula);
            // [BÁSICO] Prepara un valor llamado est; se reutiliza en las instrucciones siguientes.
            int est=((Number)e.get("id_estudiante")).intValue();
            // [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes.
            int usuario=((Number)e.get("id_usuario")).intValue();
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(jdbc.update("UPDATE dbo.estudiante SET numero_control=? WHERE id_estudiante=? AND numero_control=?",f.noControl(),est,matricula)!=1)
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalStateException("El expediente cambió durante la asignación.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(jdbc.update("UPDATE dbo.usuario SET usuario_login=? WHERE id_usuario=? AND usuario_login=?",f.noControl(),usuario,matricula)!=1)
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalStateException("La cuenta cambió durante la asignación.");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.update("""
                INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
                SELECT id_usuario_autorizo,N'ASIGNAR_NOCONTROL',N'estudiante',?, ?,SYSDATETIME()
                FROM dbo.sgcc_asignacion_no_control WHERE matricula=?
                """,String.valueOf(est),"Matrícula provisional "+matricula+" actualizada a NoControl oficial",matricula);
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("UPDATE dbo.sgcc_asignacion_no_control SET estado=N'Aplicado',detalle=NULL,aplicado_en=SYSDATETIME() WHERE matricula=?",matricula);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "APLICADO";
    }
    // [BÁSICO] Función/método resumenProvisionales: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> resumenProvisionales(HttpSession sesion){
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        autorizado(sesion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado existe; se reutiliza en las instrucciones siguientes.
        Integer existe=jdbc.queryForObject("""
            SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_autoregistro_libre',N'U') IS NOT NULL
               AND OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NOT NULL THEN 1 ELSE 0 END
            """,Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(existe==null||existe!=1)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","Falta el SQL 10 de autorregistro sin padrón."));
        // [BÁSICO] Prepara un valor llamado datos; se reutiliza en las instrucciones siguientes.
        Map<String,Object> datos=jdbc.queryForMap("""
            SELECT COUNT(*) AS totalProvisionales,
              COALESCE(SUM(CASE WHEN n.estado=N'Aplicado' THEN 1 ELSE 0 END),0) AS confirmados,
              COALESCE(SUM(CASE WHEN n.estado=N'Pendiente' THEN 1 ELSE 0 END),0) AS enEspera,
              COALESCE(SUM(CASE WHEN n.estado=N'Revision' THEN 1 ELSE 0 END),0) AS revision,
              COALESCE(SUM(CASE WHEN n.identificador_provisional IS NULL THEN 1 ELSE 0 END),0) AS sinRelacionOficial
            FROM dbo.sgcc_autoregistro_libre r
            LEFT JOIN dbo.sgcc_asignacion_no_control_libre n
              ON n.identificador_provisional=r.identificador_provisional
            WHERE r.consumido=1
            """);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ventana; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> ventana=jdbc.queryForList("""
            SELECT fecha_fin FROM dbo.sgcc_ventana_activacion WHERE id_ventana=1
            """);
        // [BÁSICO] Prepara un valor llamado desde; se reutiliza en las instrucciones siguientes.
        String desde=ventana.isEmpty()?"No configurada":
            PlazoValidacionInstitucional.primeraFecha(
                ((Date)ventana.get(0).get("fecha_fin")).toLocalDate()).toString();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("conteos",datos,"aplicarDesde",desde,
            "nota","Sin equivalencia oficial no significa baja confirmada: revisar con Servicios Escolares."));
    }

    // [BÁSICO] Función/método programado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Scheduled(fixedDelayString="${sgae.no-control.intervalo-ms:60000}",initialDelay=30000)
    public void programado(){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existe; se reuti…
            Integer existe=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control',N'U') IS NULL THEN 0 ELSE 1 END",Integer.class);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(existe==null||existe!=1)return;
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            procesar();
        }catch(RuntimeException ex){
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            System.err.println("SGAE NoControl: no fue posible completar una ejecución; revisar SQL/estado de asignaciones.");
        }
    }
    // [BÁSICO] Función/método procesar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado procesar; se reutiliza en las instrucciones siguientes.
    private Map<String,Integer> procesar(){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado pendientes; se r…
        List<String> pendientes=jdbc.queryForList("SELECT TOP(200) a.matricula FROM dbo.sgcc_asignacion_no_control a WHERE a.estado=N'Pendiente' AND (a.reintentar_desde IS NULL OR a.reintentar_desde<=SYSUTCDATETIME()) ORDER BY CASE WHEN EXISTS(SELECT 1 FROM dbo.estudiante e WHERE (e.numero_control=a.matricula OR e.numero_aspirante=a.matricula) AND e.id_usuario IS NOT NULL) THEN 0 ELSE 1 END,a.registrado_en,a.matricula",String.class);
        // [BÁSICO] Prepara un valor llamado aplicados; se reutiliza en las instrucciones siguientes.
        int aplicados=0,enEspera=0,enRevision=0;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(String m:pendientes){
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try{
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
                String r=transacciones.execute(st->aplicarUno(m));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if("APLICADO".equals(r))aplicados++;
                else if("ESPERA_ACTIVACION".equals(r)){enEspera++; posponer(false,m);}
                else if("VENTANA_ABIERTA".equals(r))break;
            }catch(org.springframework.dao.DataAccessException ex){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                enEspera++; posponer(false,m);  
            }catch(RuntimeException ex){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                enRevision++;
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                try{transacciones.executeWithoutResult(st->jdbc.update("""
                    UPDATE dbo.sgcc_asignacion_no_control SET estado=N'Revision',detalle=N'No se pudo verificar la equivalencia; revisión manual requerida.'
                    WHERE matricula=? AND estado=N'Pendiente'
                    """,m));}catch(RuntimeException ignored){ }
            }
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado libre; se reutil…
        Integer libre=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NULL THEN 0 ELSE 1 END",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(libre!=null&&libre==1){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado registros; se reutiliza en las instrucciones siguientes.
            List<String> registros=jdbc.queryForList("""
                SELECT TOP(200) identificador_provisional FROM dbo.sgcc_asignacion_no_control_libre
                WHERE estado=N'Pendiente' AND (reintentar_desde IS NULL OR reintentar_desde<=SYSUTCDATETIME()) ORDER BY registrado_en,identificador_provisional
                """,String.class);
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            for(String provisional:registros){
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                try{
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado resultado; se reutiliza en las instrucciones siguientes.
                    String resultado=transacciones.execute(st->aplicarUnoLibre(provisional));
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                    if("APLICADO".equals(resultado))aplicados++;
                    else if("VENTANA_ABIERTA".equals(resultado))break;
                    else if(!"APLICADO".equals(resultado))posponer(true,provisional);
                }catch(org.springframework.dao.DataAccessException ex){
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    enEspera++;posponer(true,provisional);
                }catch(RuntimeException ex){
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    enRevision++;
                    // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    try{transacciones.executeWithoutResult(st->jdbc.update("""
                        UPDATE dbo.sgcc_asignacion_no_control_libre SET estado=N'Revision',
                            detalle=N'No se pudo verificar la equivalencia; revisión manual requerida.'
                        WHERE identificador_provisional=? AND estado=N'Pendiente'
                        """,provisional));}catch(RuntimeException ignored){ }
                }
            }
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return Map.of("aplicados",aplicados,"enEspera",enEspera,"revision",enRevision);
    }
    // [BÁSICO] Función/método posponer: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado posponer; se reutiliza en las instrucciones siguientes.
    private void posponer(boolean libre,String identificador){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{transacciones.executeWithoutResult(st->jdbc.update(libre?
            "UPDATE dbo.sgcc_asignacion_no_control_libre SET reintentar_desde=DATEADD(MINUTE,5,SYSUTCDATETIME()) WHERE identificador_provisional=? AND estado=N'Pendiente'":
            "UPDATE dbo.sgcc_asignacion_no_control SET reintentar_desde=DATEADD(MINUTE,5,SYSUTCDATETIME()) WHERE matricula=? AND estado=N'Pendiente'",identificador));}
        catch(RuntimeException ex){System.err.println("SGAE NoControl: no fue posible programar el siguiente intento.");}
    }
    // [BÁSICO] Función/método aplicar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> aplicar(HttpSession sesion){
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        autorizado(sesion);migracion();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!Boolean.TRUE.equals(transacciones.execute(st->cerrado())))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje","El NoControl sólo se aplica siete días después del fin del periodo, con relación oficial autorizada. No se modificó ninguna matrícula."));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(procesar());
    }
    // [BÁSICO] Función/método estado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> estado(HttpSession sesion){
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        autorizado(sesion);migracion();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> filas=jdbc.queryForList("""
            SELECT m.matricula,m.no_control AS noControl,m.estado,m.detalle,m.registrado_en AS registradoEn,m.aplicado_en AS aplicadoEn
            FROM dbo.sgcc_asignacion_no_control m
            ORDER BY CASE WHEN m.estado=N'Revision' THEN 0 ELSE 1 END,m.registrado_en DESC,m.matricula
            """);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado conteos; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> conteos=jdbc.queryForList("""
            SELECT estado,COUNT(*) AS total FROM dbo.sgcc_asignacion_no_control GROUP BY estado
            """);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado libre; se reutil…
        Integer libre=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NULL THEN 0 ELSE 1 END",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(libre!=null&&libre==1){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            filas.addAll(jdbc.queryForList("""
                SELECT identificador_provisional AS matricula,no_control AS noControl,
                    estado,detalle,registrado_en AS registradoEn,aplicado_en AS aplicadoEn
                FROM dbo.sgcc_asignacion_no_control_libre ORDER BY registrado_en DESC
                """));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            conteos.addAll(jdbc.queryForList("""
                SELECT estado,COUNT(*) AS total FROM dbo.sgcc_asignacion_no_control_libre GROUP BY estado
                """));
        }
        // [BÁSICO] Prepara un valor llamado resumen; se reutiliza en las instrucciones siguientes.
        Map<String,Integer> resumen=new LinkedHashMap<>();int total=0;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(Map<String,Object> c:conteos){int cantidad=((Number)c.get("total")).intValue();
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            resumen.merge(String.valueOf(c.get("estado")),cantidad,Integer::sum);total+=cantidad;}
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("filas",filas,"cantidad",total,"resumen",resumen));
    }
}
