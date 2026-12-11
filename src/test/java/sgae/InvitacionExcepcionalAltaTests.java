// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/InvitacionExcepcionalAltaTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.beans.factory.ObjectProvider;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.jdbc.core.JdbcTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mail.SimpleMailMessage;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mail.javamail.JavaMailSender;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.PlatformTransactionManager;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.TransactionDefinition;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.support.SimpleTransactionStatus;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.support.TransactionSynchronization;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.support.TransactionSynchronizationManager;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.InvitacionExcepcionalService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.ServicioVerificacionException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.SgaeSmsGateway;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.mockito.Mockito.*;

// [BÁSICO] Clase InvitacionExcepcionalAltaTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class InvitacionExcepcionalAltaTests {
    // [BÁSICO] Clase BaseSimulada: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    static class BaseSimulada extends JdbcTemplate {
        // [BÁSICO] Prepara un valor llamado cuentaCreada; se reutiliza en las instrucciones siguientes.
        boolean cuentaCreada,invitacionCreada,codigosEmitidos,codigosVencidos;
        // [BÁSICO] Función/método queryForList: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado queryForList; se reutiliza en las instrucciones siguientes.
        @Override public List<Map<String,Object>> queryForList(String sql,Object... args){
            // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(sql.contains("FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_estudiante"))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return List.of(Map.of("id_estudiante",7,"numero_control","26123456","correoEstudiante","prueba@example.com","telefono_internacional","+529831234567"));
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(sql.contains("FROM dbo.sgcc_invitacion_excepcional i WITH"))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return List.of(Map.of("id_estudiante",7,"id_usuario",42,"correo","prueba@example.com","telefono","+529831234567","completado",false,"correoEstudiante","prueba@example.com","telefono_internacional","+529831234567","usuario_login","26123456"));
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new AssertionError("Consulta simulada desconocida");
        }
        // [BÁSICO] Función/método queryForList: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado queryForList; se reutiliza en las instrucciones siguientes.
        @Override public <T> List<T> queryForList(String sql,Class<T> tipo){
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            assertTrue(sql.contains("dbo.rol"));return List.of(tipo.cast(4));
        }
        // [BÁSICO] Función/método queryForObject: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado queryForObject; se reutiliza en las instrucciones siguientes.
        @Override public <T> T queryForObject(String sql,Class<T> tipo,Object... args){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(sql.contains("INSERT dbo.usuario")){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                assertTrue(sql.contains("VALUES(?,?,?,1,0,"));  
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                cuentaCreada=true;return tipo.cast(42);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(sql.contains("FROM dbo.estudiante e WITH(UPDLOCK,HOLDLOCK)"))return tipo.cast(1);  
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(sql.contains("COUNT(*)"))return tipo.cast(0);
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new AssertionError("Consulta simulada desconocida");
        }
        // [BÁSICO] Función/método update: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado update; se reutiliza en las instrucciones siguientes.
        @Override public int update(String sql,Object... args){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(sql.contains("INSERT dbo.sgcc_invitacion_excepcional")){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                assertTrue(sql.contains("SYSUTCDATETIME(),CONVERT"));
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                for(int i=4;i<=6;i++)assertEquals(32,((byte[])args[i]).length);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                invitacionCreada=true;
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(sql.contains("SET hash_token="))codigosEmitidos=true;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(sql.contains("SET vence=SYSUTCDATETIME()"))codigosVencidos=true;
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return 1;
        }
    }
    // [BÁSICO] Función/método comprobar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @SuppressWarnings("unchecked")
    private void comprobar(String secreto,boolean fallaSms,String esperado){
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        BaseSimulada base=new BaseSimulada();
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        SgaeSmsGateway sms=mock(SgaeSmsGateway.class);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        JavaMailSender correo=mock(JavaMailSender.class);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        ObjectProvider<JavaMailSender> proveedor=mock(ObjectProvider.class);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        when(proveedor.getIfAvailable()).thenReturn(correo);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        when(proveedor.getObject()).thenReturn(correo);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        PlatformTransactionManager tx=mock(PlatformTransactionManager.class);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        when(tx.getTransaction(any(TransactionDefinition.class))).thenReturn(new SimpleTransactionStatus());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(fallaSms)doThrow(new ServicioVerificacionException(ServicioVerificacionException.Motivo.SMS)).when(sms).enviar(anyString(),anyString());
        // [BÁSICO] Prepara un valor llamado servicio; se reutiliza en las instrucciones siguientes.
        var servicio=new InvitacionExcepcionalService(base,sms,proveedor,"prueba@example.com",secreto,"http://localhost:8082","smtp.example.com",tx);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        TransactionSynchronizationManager.setActualTransactionActive(true);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        TransactionSynchronizationManager.initSynchronization();
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Prepara un valor llamado resultado; se reutiliza en las instrucciones siguientes.
            var resultado=servicio.preparar(7);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            assertTrue(base.cuentaCreada);assertTrue(base.invitacionCreada);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            assertEquals("PREPARADA",resultado.getEstado());
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            verifyNoInteractions(sms,correo);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            assertFalse(base.codigosEmitidos);
            // [BÁSICO] Prepara un valor llamado callbacks; se reutiliza en las instrucciones siguientes.
            var callbacks=TransactionSynchronizationManager.getSynchronizations();
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            assertEquals(1,callbacks.size());
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            callbacks.forEach(TransactionSynchronization::afterCommit);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            assertEquals(esperado,resultado.getEstado());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(secreto.isEmpty()){
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                assertFalse(base.codigosEmitidos);verifyNoInteractions(sms,correo);
            }else{
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                assertTrue(base.codigosEmitidos);
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                verify(correo).send(any(SimpleMailMessage.class));
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                verify(sms).enviar(anyString(),anyString());
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                assertEquals(fallaSms,base.codigosVencidos);
            }
        }finally{
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            TransactionSynchronizationManager.clearSynchronization();
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            TransactionSynchronizationManager.setActualTransactionActive(false);
        }
    }
    // [BÁSICO] Función/método sinConfiguracionSeConservaCuentaPendiente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void sinConfiguracionSeConservaCuentaPendiente(){comprobar("",false,"PENDIENTE_ENVIO");}
    // [BÁSICO] Función/método smsRechazadoVenceAmbosCodigos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void smsRechazadoVenceAmbosCodigos(){comprobar("secreto-de-pruebas-no-productivo-123456",true,"PENDIENTE_ENVIO");}
    // [BÁSICO] Función/método ambosEnviosAceptadosSinActivarCuenta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void ambosEnviosAceptadosSinActivarCuenta(){comprobar("secreto-de-pruebas-no-productivo-123456",false,"ENVIO_ACEPTADO");}
}
