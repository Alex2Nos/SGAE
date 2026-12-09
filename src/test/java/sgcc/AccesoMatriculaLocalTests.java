/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de acceso matricula local tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/AccesoMatriculaLocalTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: local, alumno, controlador, deshabilitadoOProxificadoNoConsulta, consultaSinCuentaNiRol, identidadNoPermitidaOAmbigua, noReemplazaUnaSesionDelPersonal.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/AccesoMatriculaLocalTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: local, alumno, controlador
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc;

import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import sgcc.comun.persistencia.SqlRepository;
import sgcc.modulos.autenticacion.AccesoMatriculaLocalController;
import sgcc.modulos.autenticacion.NuevoIngresoLocalService;
import sgcc.modulos.inscripciones.InscripcionService;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

/** Prueba de las reglas del controlador con JDBC simulado. Ejecutar con Maven. */
class AccesoMatriculaLocalTests {
    private MockHttpServletRequest local(){
        var r=new MockHttpServletRequest();r.setRemoteAddr("127.0.0.1");r.setLocalAddr("127.0.0.1");r.setServerName("127.0.0.1");return r;
    }
    private static Map<String,Object> alumno(int permitido){return Map.of("id_estudiante",7,"matricula","26990001","nombre","Alumno QA","permitido",permitido);}
    private AccesoMatriculaLocalController controlador(SqlRepository sql,boolean habilitado){
        var nuevo=mock(NuevoIngresoLocalService.class);when(nuevo.abierta()).thenReturn(true);when(nuevo.localizarOCrear("26990001")).thenReturn(7);when(nuevo.elegible(7)).thenReturn(true);when(nuevo.sello()).thenReturn("ventana-QA");
        return new AccesoMatriculaLocalController(sql,nuevo,mock(InscripcionService.class),habilitado,"127.0.0.1","none");
    }
    @Test void deshabilitadoOProxificadoNoConsulta(){
        var sql=mock(SqlRepository.class);var r=local();
        var off=controlador(sql,false);
        assertEquals(403,off.entrar(new AccesoMatriculaLocalController.Solicitud("26990001"),r).getStatusCode().value());
        var on=controlador(sql,true);r.addHeader("X-Forwarded-For","192.0.2.1");
        assertEquals(403,on.entrar(new AccesoMatriculaLocalController.Solicitud("26990001"),r).getStatusCode().value());verifyNoInteractions(sql);
    }
    @Test void consultaSinCuentaNiRol(){
        var sql=mock(SqlRepository.class);when(sql.queryForList(anyString(),eq("26990001"))).thenReturn(List.of(alumno(1)));
        var c=controlador(sql,true);var r=local();
        assertEquals(200,c.entrar(new AccesoMatriculaLocalController.Solicitud("26990001"),r).getStatusCode().value());
        assertNull(r.getSession().getAttribute("role"));assertNull(r.getSession().getAttribute("userId"));
        assertEquals(200,c.perfil(r).getStatusCode().value());
    }
    @Test void identidadNoPermitidaOAmbigua(){
        var sql=mock(SqlRepository.class);when(sql.queryForList(anyString(),eq("26990001"))).thenReturn(List.of(alumno(0)),List.of(alumno(1),alumno(1)));
        var c=controlador(sql,true);var solicitud=new AccesoMatriculaLocalController.Solicitud("26990001");
        assertEquals(404,c.entrar(solicitud,local()).getStatusCode().value());assertEquals(404,c.entrar(solicitud,local()).getStatusCode().value());
    }
    @Test void noReemplazaUnaSesionDelPersonal(){
        var sql=mock(SqlRepository.class);var c=controlador(sql,true);var r=local();r.getSession().setAttribute("userId",1);r.getSession().setAttribute("role","administrador");
        assertEquals(409,c.entrar(new AccesoMatriculaLocalController.Solicitud("26990001"),r).getStatusCode().value());assertEquals("administrador",r.getSession().getAttribute("role"));verifyNoInteractions(sql);
    }
}
