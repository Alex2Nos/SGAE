/*
 * GUÍA SGCC UI13.39 | Servicio de Eventos y asistencia: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/eventos/EventoProgramacionService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: EventoProgramacionService, avisarNuevoEvento, afterCommit, sincronizar, distribuirAviso.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/eventos/EventoProgramacionService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: EventoProgramacionService, avisarNuevoEvento, sincronizar, distribuirAviso
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/eventos/EventoProgramacionService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.eventos;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;

/**
 * Estados cronológicos y avisos persistentes de eventos.
 * Fecha y hora se comparan con SYSDATETIME() en el propio SQL Server.
 * Notificación única por estudiante/evento/tipo gracias a un índice UNIQUE filtrado.
 * Referencia histórica V20.2: el SQL separado ya no se distribuye. Verificar las tablas de eventos del instalador completo SGCC_BD.
 */
@Service
public class EventoProgramacionService {
    private final SqlRepository sql;
    private final org.springframework.transaction.support.TransactionTemplate avisosTx;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository sql, org.springframework.transaction.PlatformTransactionManager gestor.
    public EventoProgramacionService(SqlRepository sql,org.springframework.transaction.PlatformTransactionManager gestor) {
        this.sql=sql;this.avisosTx=new org.springframework.transaction.support.TransactionTemplate(gestor);
        this.avisosTx.setPropagationBehavior(org.springframework.transaction.TransactionDefinition.PROPAGATION_REQUIRES_NEW);
    }

    /** V20.30: los avisos se persisten después de confirmar el evento, en otra transacción. */
    // GUÍA: Auxiliar de avisar nuevo evento: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int evento.
    public void avisarNuevoEvento(int evento) {
        Runnable envio=()->{try{avisosTx.executeWithoutResult(tx->distribuirAviso(evento,"EVENTO_NUEVO"));}
            catch(RuntimeException ex){org.slf4j.LoggerFactory.getLogger(EventoProgramacionService.class).warn("No se pudo emitir aviso para evento {}: {}",evento,ex.getClass().getSimpleName());}};
        if(org.springframework.transaction.support.TransactionSynchronizationManager.isSynchronizationActive())
            org.springframework.transaction.support.TransactionSynchronizationManager.registerSynchronization(new org.springframework.transaction.support.TransactionSynchronization(){@Override public void afterCommit(){envio.run();}});
        else envio.run();
    }

    /**
     * El cierre se persiste aunque nadie tenga abierta la página.
     * Si el proceso estuvo detenido, se regulariza al siguiente arranque.
     * Los eventos CANCELADOS nunca se reactivan ni se finalizan por la tarea.
     */
    // GUÍA: Auxiliar de sincronizar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: evento_departamento, sgcc_notificacion, estudiante, usuario, rol. Llama a: update, queryForList.
    @Scheduled(initialDelayString="${sgcc.eventos.inicio-ms:10000}",
               fixedDelayString="${sgcc.eventos.intervalo-ms:60000}")
    // V20.30: dos sentencias independientes; un fallo del aviso no revierte el cierre.
    public void sincronizar() {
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
        // Reintento idempotente: si se perdió el aviso inicial, recuperar eventos futuros publicados.
        for(Integer id:sql.queryForList("SELECT id_evento FROM dbo.evento_departamento WHERE publico=1 AND estado_evento<>N'Cancelado' AND fecha_inicio>SYSDATETIME()",Integer.class))avisarNuevoEvento(id);
        // Recordatorio una única vez por evento/alumno cuando faltan <=24 horas.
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
    // GUÍA: Auxiliar de distribuir aviso: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_notificacion, evento_departamento, estudiante, usuario, rol. Llama a: update.
    // Entradas: int idEvento, String tipo.
    private void distribuirAviso(int idEvento,String tipo) {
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
