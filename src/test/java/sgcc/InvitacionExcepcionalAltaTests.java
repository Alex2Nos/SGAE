/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de invitacion excepcional alta tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/InvitacionExcepcionalAltaTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: queryForList, queryForObject, update, comprobar, sinConfiguracionSeConservaCuentaPendiente, smsRechazadoVenceAmbosCodigos, ambosEnviosAceptadosSinActivarCuenta.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/InvitacionExcepcionalAltaTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: comprobar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc;

import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.TransactionDefinition;
import org.springframework.transaction.support.SimpleTransactionStatus;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import sgcc.modulos.autenticacion.InvitacionExcepcionalService;
import sgcc.modulos.autenticacion.ServicioVerificacionException;
import sgcc.modulos.autenticacion.SgccSmsGateway;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

/** V20.28.7: simula JDBC y proveedores. No usa alumnos reales ni envía mensajes.
 * Ejecutar con mvnw.cmd clean test. No sustituye una prueba con SQL Server. */
class InvitacionExcepcionalAltaTests {
    static class BaseSimulada extends JdbcTemplate {
        boolean cuentaCreada,invitacionCreada,codigosEmitidos,codigosVencidos;
        @Override public List<Map<String,Object>> queryForList(String sql,Object... args){
            if(sql.contains("FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante"))
                return List.of(Map.of("id_estudiante",7,"numero_control","26123456","correoEstudiante","prueba@example.com","telefono_internacional","+529831234567"));
            if(sql.contains("FROM dbo.sgcc_invitacion_excepcional i WITH"))
                return List.of(Map.of("id_estudiante",7,"id_usuario",42,"correo","prueba@example.com","telefono","+529831234567","completado",false,"correoEstudiante","prueba@example.com","telefono_internacional","+529831234567","usuario_login","26123456"));
            throw new AssertionError("Consulta simulada desconocida");
        }
        @Override public <T> List<T> queryForList(String sql,Class<T> tipo,Object... args){
            assertTrue(sql.contains("dbo.rol"));return List.of(tipo.cast(4));
        }
        @Override public <T> T queryForObject(String sql,Class<T> tipo,Object... args){
            if(sql.contains("INSERT dbo.usuario")){
                assertTrue(sql.contains("VALUES(?,?,?,1,0,")); // cuenta INACTIVA
                cuentaCreada=true;return tipo.cast(42);
            }
            if(sql.contains("FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK)"))return tipo.cast(1); // U01: identidad académica válida en este fixture.
            if(sql.contains("COUNT(*)"))return tipo.cast(0);
            throw new AssertionError("Consulta simulada desconocida");
        }
        @Override public int update(String sql,Object... args){
            if(sql.contains("INSERT dbo.sgcc_invitacion_excepcional")){
                assertTrue(sql.contains("SYSUTCDATETIME(),CONVERT"));
                for(int i=4;i<=6;i++)assertEquals(32,((byte[])args[i]).length);
                invitacionCreada=true;
            }
            if(sql.contains("SET hash_token="))codigosEmitidos=true;
            if(sql.contains("SET vence=SYSUTCDATETIME()"))codigosVencidos=true;
            return 1;
        }
    }
    @SuppressWarnings("unchecked")
    private void comprobar(String secreto,boolean fallaSms,String esperado){
        BaseSimulada base=new BaseSimulada();
        SgccSmsGateway sms=mock(SgccSmsGateway.class);
        JavaMailSender correo=mock(JavaMailSender.class);
        ObjectProvider<JavaMailSender> proveedor=mock(ObjectProvider.class);
        when(proveedor.getIfAvailable()).thenReturn(correo);
        when(proveedor.getObject()).thenReturn(correo);
        PlatformTransactionManager tx=mock(PlatformTransactionManager.class);
        when(tx.getTransaction(any(TransactionDefinition.class))).thenReturn(new SimpleTransactionStatus());
        if(fallaSms)doThrow(new ServicioVerificacionException(ServicioVerificacionException.Motivo.SMS)).when(sms).enviar(anyString(),anyString());
        var servicio=new InvitacionExcepcionalService(base,sms,proveedor,"prueba@example.com",secreto,"http://localhost:8082","smtp.example.com",tx);
        // Simular únicamente la coordinación de transacciones. Un rollback real no invoca afterCommit.
        TransactionSynchronizationManager.setActualTransactionActive(true);
        TransactionSynchronizationManager.initSynchronization();
        try{
            var resultado=servicio.preparar(7);
            assertTrue(base.cuentaCreada);assertTrue(base.invitacionCreada);
            assertEquals("PREPARADA",resultado.getEstado());
            verifyNoInteractions(sms,correo);
            assertFalse(base.codigosEmitidos);
            var callbacks=TransactionSynchronizationManager.getSynchronizations();
            assertEquals(1,callbacks.size());
            callbacks.forEach(TransactionSynchronization::afterCommit);
            assertEquals(esperado,resultado.getEstado());
            if(secreto.isEmpty()){
                assertFalse(base.codigosEmitidos);verifyNoInteractions(sms,correo);
            }else{
                assertTrue(base.codigosEmitidos);
                verify(correo).send(any(SimpleMailMessage.class));
                verify(sms).enviar(anyString(),anyString());
                assertEquals(fallaSms,base.codigosVencidos);
            }
        }finally{
            TransactionSynchronizationManager.clearSynchronization();
            TransactionSynchronizationManager.setActualTransactionActive(false);
        }
    }
    @Test void sinConfiguracionSeConservaCuentaPendiente(){comprobar("",false,"PENDIENTE_ENVIO");}
    @Test void smsRechazadoVenceAmbosCodigos(){comprobar("secreto-de-pruebas-no-productivo-123456",true,"PENDIENTE_ENVIO");}
    @Test void ambosEnviosAceptadosSinActivarCuenta(){comprobar("secreto-de-pruebas-no-productivo-123456",false,"ENVIO_ACEPTADO");}
}
