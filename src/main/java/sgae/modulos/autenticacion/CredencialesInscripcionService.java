// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/CredencialesInscripcionService.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.security.SecureRandom;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.inscripciones.IdentidadInscripcion;

// [BÁSICO] Clase CredencialesInscripcionService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class CredencialesInscripcionService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SecureRandom random=new SecureRandom();
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public CredencialesInscripcionService(SqlRepository sql){this.sql=sql;}
    // [BÁSICO] Función/método emitir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public Map<String,Object> emitir(int est,int actor){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado filas; se reutil…
        var filas=sql.queryForList("SELECT id_usuario,numero_control,situacion_registro FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante=?",est);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(filas.size()!=1||!"Activo".equals(filas.getFirst().get("situacion_registro"))||!IdentidadInscripcion.valida(sql,est))throw new IllegalArgumentException("Expediente o cuenta incompatible; requiere revisión.");
        // [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
        var e=filas.getFirst();String login=String.valueOf(e.get("numero_control"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(e.get("id_usuario")!=null)return Map.of("usuario",login,"estado","CUENTA_EXISTENTE_SIN_CAMBIOS");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado roles; se reutil…
        var roles=sql.queryForList("SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante' AND rol_activo=1",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(roles.size()!=1)throw new IllegalStateException("Rol Estudiante no disponible.");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        byte[] bytes=new byte[15];random.nextBytes(bytes);
        // [BÁSICO] Prepara un valor llamado clave; se reutiliza en las instrucciones siguientes.
        String clave="Aa9!"+Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado uid; se reutiliza en las instrucciones siguientes.
        Integer uid=sql.queryForObject("""
            SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
            INSERT dbo.usuario(id_rol,usuario_login,contrasena_hash,requiere_cambio_contrasena,usuario_activo,fecha_creacion)
            OUTPUT INSERTED.id_usuario INTO @nuevos VALUES(?,?,?,1,1,SYSDATETIME());
            SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Integer.class,roles.getFirst(),login,bcrypt.encode(clave));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(sql.update("UPDATE dbo.estudiante SET id_usuario=? WHERE id_estudiante=? AND id_usuario IS NULL",uid,est)!=1)throw new IllegalStateException("El expediente cambió durante la emisión.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        sql.update("INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha) VALUES(?,N'EMITIR_CREDENCIAL_INSCRIPCION',N'estudiante',?,N'Credencial temporal emitida sin almacenar el secreto',SYSDATETIME())",actor,String.valueOf(est));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return Map.of("usuario",login,"contrasenaTemporal",clave,"estado","GENERADA");
    }
    // [BÁSICO] Función/método lote: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public Map<String,Object> lote(int actor){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado cerrada; se reut…
        var cerrada=sql.queryForList("SELECT id_ventana FROM dbo.sgcc_ventana_activacion WITH(UPDLOCK,HOLDLOCK) WHERE id_ventana=1 AND (? > fecha_fin OR (habilitado=0 AND cierre_confirmado_en IS NOT NULL))",NuevoIngresoLocalService.hoy());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(cerrada.size()!=1)throw new IllegalArgumentException("Primero cierra el periodo de inscripciones.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado periodos; se reu…
        var periodos=sql.queryForList("SELECT id_periodo FROM dbo.periodo WITH(HOLDLOCK) WHERE periodo_actual=1",Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(periodos.size()!=1)throw new IllegalArgumentException("Debe existir un periodo actual inequívoco.");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ids; se reutiliza en las instrucciones siguientes.
        var ids=sql.queryForList("""
            SELECT DISTINCT TOP(25) e.id_estudiante FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.sgcc_padron_aspirante a ON a.id_estudiante=e.id_estudiante AND a.matricula=e.numero_aspirante
            JOIN dbo.inscripcion i ON i.id_estudiante=e.id_estudiante AND i.id_periodo=e.id_periodo_ingreso
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            WHERE e.id_periodo_ingreso=? AND a.id_periodo_ingreso=e.id_periodo_ingreso AND a.semestre_actual=1 AND e.semestre_actual=1
            AND a.habilitado=1 AND e.situacion_registro=N'Activo' AND e.id_usuario IS NULL
            AND i.estado_inscripcion IN(N'Inscrito',N'Activo',N'Acreditado')
            AND g.tipo_grupo IN(N'Extraescolar',N'Selectivo') AND COALESCE(i.estado_admision,N'')<>N'Rechazada'
            ORDER BY e.id_estudiante
            """,Integer.class,periodos.getFirst());
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
        var filas=new ArrayList<Map<String,Object>>();for(int id:ids)filas.add(emitir(id,actor));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return Map.of("filas",filas,"generadas",filas.size(),"mensaje","Credenciales temporales: entregar presencialmente. No se mostrarán nuevamente.");
    }
}
