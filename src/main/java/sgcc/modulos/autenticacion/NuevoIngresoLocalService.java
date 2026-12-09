/*
 * GUÍA SGCC UI13.39 | Gestiona el flujo presencial de nuevo ingreso con número de control y contexto de sesión. Se relaciona con el padrón, la ventana y el expediente; no reemplazar este flujo por generación anticipada de cuentas.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/NuevoIngresoLocalService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: NuevoIngresoLocalService, hoy, abierta, sello, elegible, localizarOCrear.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/NuevoIngresoLocalService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: NuevoIngresoLocalService, hoy, abierta, sello, elegible, localizarOCrear
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.autenticacion;

import java.sql.Date;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;

/** V20.30.13: padrón LOCAL autorizado por Jefatura; futuro punto de integración ITCH.
 * No consulta servicios externos. Un aspirante solo puede acceder en su periodo de ingreso,
 * semestre 1, con padrón habilitado y sin cuenta existente. No equipara matrícula con identidad.
 */
@Service
public class NuevoIngresoLocalService {
    private final SqlRepository sql;
    public NuevoIngresoLocalService(SqlRepository sql){this.sql=sql;}
    // GUÍA: Auxiliar de hoy: revisar la transformación de entradas y el resultado utilizado por el módulo.
    public static Date hoy(){return Date.valueOf(LocalDate.now(ZoneId.of("America/Cancun")));}
    // GUÍA: Auxiliar de abierta: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_ventana_activacion, periodo. Llama a: queryForObject.
    public boolean abierta(){return Integer.valueOf(1).equals(sql.queryForObject("""
        SELECT COUNT(*) FROM dbo.sgcc_ventana_activacion w WHERE w.id_ventana=1 AND w.habilitado=1
        AND ? BETWEEN w.fecha_inicio AND w.fecha_fin
        AND (SELECT COUNT(*) FROM dbo.periodo WHERE periodo_actual=1 AND periodo_activo=1 AND fecha_fin>=?)=1
        """,Integer.class,hoy(),hoy()));}
    // GUÍA: Auxiliar de sello: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_ventana_activacion. Llama a: queryForObject.
    public String sello(){return sql.queryForObject("SELECT CONVERT(nvarchar(40),actualizado_en,126) FROM dbo.sgcc_ventana_activacion WHERE id_ventana=1",String.class);}
    // Esta condición se vuelve a evaluar en cada operación y dentro de la transacción de inscripción.
    // GUÍA: Auxiliar de elegible: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante, sgcc_padron_aspirante, periodo, sgcc_ventana_activacion, usuario. Llama a: queryForObject.
    // Entradas: int est.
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
    // GUÍA: Auxiliar de localizar o crear: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_ventana_activacion, sgcc_padron_aspirante, periodo, estudiante, usuario.
    // Entradas: String matricula.
    @Transactional
    public Integer localizarOCrear(String matricula){
        // Bloquear ventana antes del padrón: serializa con cierre y evita creación posterior al plazo.
        if(sql.queryForList("SELECT id_ventana FROM dbo.sgcc_ventana_activacion WITH(UPDLOCK,HOLDLOCK) WHERE id_ventana=1 AND habilitado=1 AND ? BETWEEN fecha_inicio AND fecha_fin",hoy()).size()!=1)return null;
        var padron=sql.queryForList("""
            SELECT a.* FROM dbo.sgcc_padron_aspirante a WITH(UPDLOCK,HOLDLOCK)
            JOIN dbo.periodo p ON p.id_periodo=a.id_periodo_ingreso
            WHERE a.matricula=? AND a.habilitado=1 AND a.semestre_actual=1 AND p.periodo_actual=1 AND p.periodo_activo=1 AND p.fecha_fin>=?
            AND a.clave_carrera IS NOT NULL AND a.id_turno IS NOT NULL
            """,matricula,hoy());
        if(padron.size()!=1)return null;
        Map<String,Object> a=padron.getFirst();
        var encontrados=sql.queryForList("SELECT id_estudiante,numero_aspirante FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE numero_control=? OR numero_aspirante=?",matricula,matricula);
        if(encontrados.size()>1)return null;
        Integer id;
        if(encontrados.isEmpty()){
            if(a.get("id_estudiante")!=null||!sql.queryForList("SELECT id_usuario FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE usuario_login=?",matricula).isEmpty())return null;
            id=sql.queryForObject("""
                SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
                INSERT dbo.estudiante(numero_control,numero_aspirante,situacion_registro,nombreLegalEstudiante,
                    primerApellidoLegalEstudiante,segundoApellidoLegalEstudiante,correoEstudiante,id_carrera,id_genero,id_turno,id_periodo_ingreso,semestre_actual)
                OUTPUT INSERTED.id_estudiante INTO @nuevos VALUES(?,?,N'Activo',?,?,?,?,?,?,?,?,1);
                SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
                """,Integer.class,matricula,matricula,a.get("nombres"),a.get("apellido_paterno"),a.get("apellido_materno"),a.get("correo_autorizado"),a.get("clave_carrera"),a.get("codigo_genero"),a.get("id_turno"),a.get("id_periodo_ingreso"));
            sql.update("UPDATE dbo.sgcc_padron_aspirante SET id_estudiante=?,utilizado_en=COALESCE(utilizado_en,SYSUTCDATETIME()) WHERE matricula=? AND id_estudiante IS NULL",id,matricula);
        }else{
            var e=encontrados.getFirst();id=((Number)e.get("id_estudiante")).intValue();
            // No vincular por nombres ni convertir un NoControl de alumno avanzado en aspirante.
            if(!(a.get("id_estudiante") instanceof Number n)||n.intValue()!=id)return null;
            if(e.get("numero_aspirante")==null){
                // El importador ya comprobó identidad; completar solo el vínculo autorizado del mismo primer semestre.
                if(sql.update("UPDATE dbo.estudiante SET numero_aspirante=? WHERE id_estudiante=? AND numero_control=? AND numero_aspirante IS NULL AND id_usuario IS NULL AND semestre_actual=1 AND id_periodo_ingreso=? AND situacion_registro=N'Activo'",matricula,id,matricula,a.get("id_periodo_ingreso"))!=1)return null;
            }else if(!matricula.equals(e.get("numero_aspirante")))return null;
        }
        if(!elegible(id))throw new IllegalStateException("El expediente de nuevo ingreso requiere revisión.");
        return id;
    }
}
