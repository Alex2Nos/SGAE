/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de sgcc application tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/SgccApplicationTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: rutasYPaquetesDeLaAplicacion, capasSeparadasYCatalogoDisponible.
 * Segmentos API: /api/estudiantes, /api/actividades, /api/catalogos, /api/jefe, /api/secretaria.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/SgccApplicationTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/*
 * GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
 * ARCHIVO: src/test/java/sgcc/SgccApplicationTests.java
 * ÁREA: Componente común o pruebas.
 * TIPO: PRUEBA AUTOMÁTICA: confirma que partes del proyecto siguen funcionando.
 * EN PALABRAS SENCILLAS: la página muestra datos con HTML/JS; Java responde
 * las consultas y comprueba las reglas; Repository es quien habla con SQL Server.
 * SI TE PIDEN CAMBIAR UN TÍTULO/BOTÓN: NO empieces aquí salvo que la etiqueta
 * se defina expresamente en este código. Busca primero el texto con Ctrl+Shift+F.
 * SI TE PIDEN CAMBIAR CÓMO SE GUARDA/VALIDA: revisar Controller + Service +
 * Repository y la tabla SQL relacionada, con un respaldo antes de probar.
 * NO cambiar nombres de clases, métodos, endpoints /api/, nombres de tabla o
 * campos SQL para una simple edición visual; rompería otras pantallas.
 */
/** SGCC | Prueba Java. Depende de JDK 21, JUnit 5/Spring Test y clases de src/main/java.
 * No debe alterar SGCC_DB; verifica contratos de módulo o reglas. */
package sgcc;

import org.junit.jupiter.api.Test;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.stereotype.Service;
import org.springframework.stereotype.Repository;
import sgcc.modulos.actividades.ActividadController;
import sgcc.modulos.catalogos.CatalogoController;
import sgcc.modulos.alumnos.EstudianteController;
import sgcc.modulos.jefatura.JefeDepartamentoController;
import sgcc.modulos.secretaria.SecretariaController;
import sgcc.modulos.jefatura.JefeDepartamentoService;
import sgcc.modulos.jefatura.JefeDepartamentoCatalogo;
import sgcc.modulos.alumnos.EstudianteRepository;
import sgcc.modulos.autenticacion.AuthRepository;
import static org.junit.jupiter.api.Assertions.*;

class SgccApplicationTests {
    @Test
    void rutasYPaquetesDeLaAplicacion() {
        assertEquals("sgcc", SgccApplication.class.getPackageName());
        assertTrue(EstudianteController.class.isAnnotationPresent(RestController.class));
        assertEquals("/api/estudiantes", EstudianteController.class.getAnnotation(RequestMapping.class).value()[0]);
        assertEquals("/api/actividades", ActividadController.class.getAnnotation(RequestMapping.class).value()[0]);
        assertEquals("/api/catalogos", CatalogoController.class.getAnnotation(RequestMapping.class).value()[0]);
        assertEquals("/api/jefe", JefeDepartamentoController.class.getAnnotation(RequestMapping.class).value()[0]);
        assertEquals("/api/secretaria", SecretariaController.class.getAnnotation(RequestMapping.class).value()[0]);
    }

    @Test
    void capasSeparadasYCatalogoDisponible() {
        assertTrue(JefeDepartamentoService.class.isAnnotationPresent(Service.class));
        assertTrue(AuthRepository.class.isAnnotationPresent(Repository.class));
        assertTrue(EstudianteRepository.class.isAnnotationPresent(Repository.class));
        assertTrue(JefeDepartamentoCatalogo.recursos().containsKey("alumnos"));
        assertTrue(JefeDepartamentoCatalogo.recursos().containsKey("generos"));
    }
}
