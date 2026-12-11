// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/NuevoIngresoLocalService.java.md
package sgae.modulos.autenticacion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.sql.Date;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.ZoneId;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase NuevoIngresoLocalService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class NuevoIngresoLocalService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public NuevoIngresoLocalService(SqlRepository sql){this.sql=sql;}
    // [BÁSICO] Función/método hoy: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    public static Date hoy(){return Date.valueOf(LocalDate.now(ZoneId.of("America/Cancun")));}
    // [BÁSICO] Función/método abierta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁS…
    public boolean abierta(){return Integer.valueOf(1).equals(sql.queryForObject("""
        SELECT COUNT(*) FROM dbo.sgcc_ventana_activacion w WHERE w.id_ventana=1 AND w.habilitado=1
        AND ? BETWEEN w.fecha_inicio AND w.fecha_fin
        AND (SELECT COUNT(*) FROM dbo.periodo WHERE periodo_actual=1 AND periodo_activo=1 AND fecha_fin>=?)=1
        """,Integer.class,hoy(),hoy()));}
    // [BÁSICO] Función/método sello: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DEL…
    public String sello(){return sql.queryForObject("SELECT CONVERT(nvarchar(40),actualizado_en,126) FROM dbo.sgcc_ventana_activacion WHERE id_ventana=1",String.class);}
    // [BÁSICO] Función/método elegible: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁ…
    public boolean elegible(int est){return Integer.valueOf(1).equals(sql.queryForObject("""
        SELECT COUNT(*) FROM dbo.estudiante e JOIN dbo.sgcc_padron_aspirante a ON a.id_estudiante=e.id_estudiante
        JOIN dbo.periodo p ON p.id_periodo=e.id_periodo_ingreso
        JOIN dbo.sgcc_ventana_activacion w WITH(HOLDLOCK) ON w.id_ventana=1
        WHERE e.id_estudiante=? AND a.habilitado=1 AND a.matricula=e.numero_aspirante
          AND a.id_periodo_ingreso=p.id_periodo AND a.semestre_actual=1 AND e.semestre_actual=1
          AND e.situacion_registro=N'Activo' AND e.id_usuario IS NULL
          AND p.periodo_actual=1 AND p.periodo_activo=1 AND p.fecha_fin>=?
          AND w.habilitado=1 AND ? BETWEEN w.fecha_inicio AND w.fecha_fin
          AND NOT EXISTS(SELECT 1 FROM dbo.usuario u WHERE u.usuario_login IN(e.numero_control,e.numero_aspirante))
          AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WHERE x.id_estudiante<>e.id_estudiante
              AND (x.numero_control IN(e.numero_control,e.numero_aspirante) OR x.numero_aspirante IN(e.numero_control,e.numero_aspirante)))
        """,Integer.class,est,hoy(),hoy()));}
    // [BÁSICO] Función/método localizarOCrear: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public Integer localizarOCrear(String matricula){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(sql.queryForList("SELECT id_ventana FROM dbo.sgcc_ventana_activacion WITH(UPDLOCK,HOLDLOCK) WHERE id_ventana=1 AND habilitado=1 AND ? BETWEEN fecha_inicio AND fecha_fin",hoy()).size()!=1)return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado padron; se reutiliza en las instrucciones siguientes.
        var padron=sql.queryForList("""
            SELECT a.* FROM dbo.sgcc_padron_aspirante a WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.periodo p ON p.id_periodo=a.id_periodo_ingreso
            WHERE a.matricula=? AND a.habilitado=1 AND a.semestre_actual=1 AND p.periodo_actual=1 AND p.periodo_activo=1 AND p.fecha_fin>=?
            AND a.clave_carrera IS NOT NULL AND a.id_turno IS NOT NULL
            """,matricula,hoy());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(padron.size()!=1)return null;
        // [BÁSICO] Prepara un valor llamado a; se reutiliza en las instrucciones siguientes.
        Map<String,Object> a=padron.getFirst();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado encontrados; se …
        var encontrados=sql.queryForList("SELECT id_estudiante,numero_aspirante FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE numero_control=? OR numero_aspirante=?",matricula,matricula);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(encontrados.size()>1)return null;
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        Integer id;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(encontrados.isEmpty()){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(a.get("id_estudiante")!=null||!sql.queryForList("SELECT id_usuario FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE usuario_login=?",matricula).isEmpty())return null;
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            id=sql.queryForObject("""
                SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                INSERT dbo.estudiante(numero_control,numero_aspirante,situacion_registro,nombreLegalEstudiante,
                    primerApellidoLegalEstudiante,segundoApellidoLegalEstudiante,correoEstudiante,id_carrera,id_genero,id_turno,id_periodo_ingreso,semestre_actual)
                OUTPUT INSERTED.id_estudiante INTO @nuevos VALUES(?,?,N'Activo',?,?,?,?,?,?,?,?,1);
                SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                """,Integer.class,matricula,matricula,a.get("nombres"),a.get("apellido_paterno"),a.get("apellido_materno"),a.get("correo_autorizado"),a.get("clave_carrera"),a.get("codigo_genero"),a.get("id_turno"),a.get("id_periodo_ingreso"));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            sql.update("UPDATE dbo.sgcc_padron_aspirante SET id_estudiante=?,utilizado_en=COALESCE(utilizado_en,SYSUTCDATETIME()) WHERE matricula=? AND id_estudiante IS NULL",id,matricula);
        }else{
            // [BÁSICO] Prepara un valor llamado e; se reutiliza en las instrucciones siguientes.
            var e=encontrados.getFirst();id=((Number)e.get("id_estudiante")).intValue();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!(a.get("id_estudiante") instanceof Number n)||n.intValue()!=id)return null;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(e.get("numero_aspirante")==null){
                // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
                if(sql.update("UPDATE dbo.estudiante SET numero_aspirante=? WHERE id_estudiante=? AND numero_control=? AND numero_aspirante IS NULL AND id_usuario IS NULL AND semestre_actual=1 AND id_periodo_ingreso=? AND situacion_registro=N'Activo'",matricula,id,matricula,a.get("id_periodo_ingreso"))!=1)return null;
            }else if(!matricula.equals(e.get("numero_aspirante")))return null;
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!elegible(id))throw new IllegalStateException("El expediente de nuevo ingreso requiere revisión.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return id;
    }
}
