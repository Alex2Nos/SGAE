// [BÁSICO] Código de Java / eventos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/eventos/EventoProgramacionService.java.md
package sgae.modulos.eventos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.scheduling.annotation.Scheduled;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase EventoProgramacionService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class EventoProgramacionService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final org.springframework.transaction.support.TransactionTemplate avisosTx;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public EventoProgramacionService(SqlRepository sql,org.springframework.transaction.PlatformTransactionManager gestor) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.sql=sql;this.avisosTx=new org.springframework.transaction.support.TransactionTemplate(gestor);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.avisosTx.setPropagationBehavior(org.springframework.transaction.TransactionDefinition.PROPAGATION_REQUIRES_NEW);
    }

    // [BÁSICO] Función/método avisarNuevoEvento: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado avisarNuevoEvento; se reutiliza en las instrucciones siguientes.
    public void avisarNuevoEvento(int evento) {
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        Runnable envio=()->{try{avisosTx.executeWithoutResult(tx->distribuirAviso(evento,"EVENTO_NUEVO"));}
            catch(RuntimeException ex){org.slf4j.LoggerFactory.getLogger(EventoProgramacionService.class).warn("No se pudo emitir aviso para evento {}: {}",evento,ex.getClass().getSimpleName());}};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(org.springframework.transaction.support.TransactionSynchronizationManager.isSynchronizationActive())
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            org.springframework.transaction.support.TransactionSynchronizationManager.registerSynchronization(new org.springframework.transaction.support.TransactionSynchronization(){@Override public void afterCommit(){envio.run();}});
        else envio.run();
    }

    // [BÁSICO] Función/método sincronizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Scheduled(initialDelayString="${sgae.eventos.inicio-ms:10000}",
               fixedDelayString="${sgae.eventos.intervalo-ms:60000}")
    public void sincronizar() {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            UPDATE dbo.evento_departamento
            SET estado_evento=CASE
              WHEN fecha_fin<=SYSDATETIME() THEN N'Finalizado'
              WHEN fecha_inicio<=SYSDATETIME() THEN N'En curso'
              ELSE N'Programado' END
            WHERE estado_evento IS NULL
               OR (estado_evento<>N'Cancelado'
                 AND estado_evento<>CASE
                   WHEN fecha_fin<=SYSDATETIME() THEN N'Finalizado'
                   WHEN fecha_inicio<=SYSDATETIME() THEN N'En curso'
                   ELSE N'Programado' END)
            """);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Recorre, transforma o filtra una colecció…
        for(Integer id:sql.queryForList("SELECT id_evento FROM dbo.evento_departamento WHERE publico=1 AND estado_evento<>N'Cancelado' AND fecha_inicio>SYSDATETIME()",Integer.class))avisarNuevoEvento(id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            INSERT INTO dbo.sgcc_notificacion(id_estudiante,id_grupo,id_evento,tipo,mensaje)
            SELECT DISTINCT e.id_estudiante,NULL,ev.id_evento,N'EVENTO_RECORDATORIO',
               LEFT(CONCAT(N'Recordatorio: ',ev.nombre_evento,N' inicia el ',
                  CONVERT(nvarchar(16),ev.fecha_inicio,120),N'. Consulta el lugar y horario en Eventos.'),300)
            FROM dbo.evento_departamento ev
            CROSS JOIN dbo.estudiante e
            JOIN dbo.usuario u ON u.id_usuario=e.id_usuario AND u.usuario_activo=1 AND e.situacion_registro=N'Activo'
            JOIN dbo.rol r ON r.id_rol=u.id_rol AND r.rol_activo=1 AND r.nombre_rol=N'Estudiante'
            WHERE ev.publico=1 AND ev.estado_evento NOT IN(N'Cancelado',N'Finalizado')
              AND ev.fecha_inicio>SYSDATETIME()
              AND ev.fecha_inicio<=DATEADD(HOUR,24,SYSDATETIME())
              AND NOT EXISTS (
                SELECT 1 FROM dbo.sgcc_notificacion n WITH (UPDLOCK,HOLDLOCK)
                WHERE n.id_estudiante=e.id_estudiante AND n.id_evento=ev.id_evento
                  AND n.tipo=N'EVENTO_RECORDATORIO')
            """);
    }
    // [BÁSICO] Función/método distribuirAviso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado distribuirAviso; se reutiliza en las instrucciones siguientes.
    private void distribuirAviso(int idEvento,String tipo) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            INSERT INTO dbo.sgcc_notificacion(id_estudiante,id_grupo,id_evento,tipo,mensaje)
            SELECT DISTINCT e.id_estudiante,NULL,ev.id_evento,?,
                 LEFT(CONCAT(N'Nuevo evento: ',ev.nombre_evento,N', fecha ',
                     CONVERT(nvarchar(16),ev.fecha_inicio,120),N'. Revisa Eventos para más información.'),300)
            FROM dbo.evento_departamento ev
            CROSS JOIN dbo.estudiante e
            JOIN dbo.usuario u ON u.id_usuario=e.id_usuario AND u.usuario_activo=1 AND e.situacion_registro=N'Activo'
            JOIN dbo.rol r ON r.id_rol=u.id_rol AND r.rol_activo=1 AND r.nombre_rol=N'Estudiante'
            WHERE ev.id_evento=? AND ev.publico=1
              AND ev.estado_evento<>N'Cancelado' AND ev.fecha_fin>SYSDATETIME()
              AND NOT EXISTS(
                SELECT 1 FROM dbo.sgcc_notificacion n WITH (UPDLOCK,HOLDLOCK)
                WHERE n.id_estudiante=e.id_estudiante AND n.id_evento=ev.id_evento AND n.tipo=?)
            """,tipo,idEvento,tipo);
    }
}
