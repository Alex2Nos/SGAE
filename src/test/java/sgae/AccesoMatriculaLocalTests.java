// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/AccesoMatriculaLocalTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.mock.web.MockHttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.AccesoMatriculaLocalController;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.NuevoIngresoLocalService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.inscripciones.InscripcionService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.mockito.Mockito.*;

// [BÁSICO] Clase AccesoMatriculaLocalTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class AccesoMatriculaLocalTests {
    // [BÁSICO] Función/método local: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private MockHttpServletRequest local(){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        var r=new MockHttpServletRequest();r.setRemoteAddr("127.0.0.1");r.setLocalAddr("127.0.0.1");r.setServerName("127.0.0.1");return r;
    }
    // [BÁSICO] Función/método alumno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado alumno; se reutiliza en las instrucciones siguientes.
    private static Map<String,Object> alumno(int permitido){return Map.of("id_estudiante",7,"matricula","26990001","nombre","Alumno QA","permitido",permitido);}
    // [BÁSICO] Función/método controlador: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado controlador; se reutiliza en las instrucciones siguientes.
    private AccesoMatriculaLocalController controlador(SqlRepository sql,boolean habilitado){
        // [BÁSICO] Prepara un valor llamado nuevo; se reutiliza en las instrucciones siguientes.
        var nuevo=mock(NuevoIngresoLocalService.class);when(nuevo.abierta()).thenReturn(true);when(nuevo.localizarOCrear("26990001")).thenReturn(7);when(nuevo.elegible(7)).thenReturn(true);when(nuevo.sello()).thenReturn("ventana-QA");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return new AccesoMatriculaLocalController(sql,nuevo,mock(InscripcionService.class),habilitado,"127.0.0.1","none");
    }
    // [BÁSICO] Función/método deshabilitadoOProxificadoNoConsulta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void deshabilitadoOProxificadoNoConsulta(){
        // [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        var sql=mock(SqlRepository.class);var r=local();
        // [BÁSICO] Prepara un valor llamado off; se reutiliza en las instrucciones siguientes.
        var off=controlador(sql,false);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals(403,off.entrar(new AccesoMatriculaLocalController.Solicitud("26990001"),r).getStatusCode().value());
        // [BÁSICO] Prepara un valor llamado on; se reutiliza en las instrucciones siguientes.
        var on=controlador(sql,true);r.addHeader("X-Forwarded-For","192.0.2.1");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals(403,on.entrar(new AccesoMatriculaLocalController.Solicitud("26990001"),r).getStatusCode().value());verifyNoInteractions(sql);
    }
    // [BÁSICO] Función/método consultaSinCuentaNiRol: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void consultaSinCuentaNiRol(){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        var sql=mock(SqlRepository.class);when(sql.queryForList(anyString(),eq("26990001"))).thenReturn(List.of(alumno(1)));
        // [BÁSICO] Prepara un valor llamado c; se reutiliza en las instrucciones siguientes.
        var c=controlador(sql,true);var r=local();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals(200,c.entrar(new AccesoMatriculaLocalController.Solicitud("26990001"),r).getStatusCode().value());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertNull(r.getSession().getAttribute("role"));assertNull(r.getSession().getAttribute("userId"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals(200,c.perfil(r).getStatusCode().value());
    }
    // [BÁSICO] Función/método identidadNoPermitidaOAmbigua: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void identidadNoPermitidaOAmbigua(){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        var sql=mock(SqlRepository.class);when(sql.queryForList(anyString(),eq("26990001"))).thenReturn(List.of(alumno(0)),List.of(alumno(1),alumno(1)));
        // [BÁSICO] Prepara un valor llamado c; se reutiliza en las instrucciones siguientes.
        var c=controlador(sql,true);var solicitud=new AccesoMatriculaLocalController.Solicitud("26990001");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals(404,c.entrar(solicitud,local()).getStatusCode().value());assertEquals(404,c.entrar(solicitud,local()).getStatusCode().value());
    }
    // [BÁSICO] Función/método noReemplazaUnaSesionDelPersonal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void noReemplazaUnaSesionDelPersonal(){
        // [BÁSICO] Prepara un valor llamado sql; se reutiliza en las instrucciones siguientes.
        var sql=mock(SqlRepository.class);var c=controlador(sql,true);var r=local();r.getSession().setAttribute("userId",1);r.getSession().setAttribute("role","administrador");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals(409,c.entrar(new AccesoMatriculaLocalController.Solicitud("26990001"),r).getStatusCode().value());assertEquals("administrador",r.getSession().getAttribute("role"));verifyNoInteractions(sql);
    }
}
