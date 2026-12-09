/*
 * GUÍA SGCC UI13.39 | Prueba o simulación Java de rutas unicas tests. Sirve para verificar comportamiento, no es una página del sistema.
 * Ubicación: src/test/java/sgcc/RutasUnicasTests.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: endpointsDeControladoresNoSeDuplican, first, paths.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/test/java/sgcc/RutasUnicasTests.java
 * ÁMBITO: Pruebas Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: first, paths
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/*
 * GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
 * ARCHIVO: src/test/java/sgcc/RutasUnicasTests.java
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
 * NOMBRES DE MÉTODOS PARA BUSCAR CON Ctrl+F: first, paths.
 */
/** SGCC | Prueba Java. Depende de JDK 21, JUnit 5/Spring Test y clases de src/main/java.
 * No debe alterar SGCC_DB; verifica contratos de módulo o reglas. */
package sgcc;

import java.lang.reflect.Method;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.config.BeanDefinition;
import org.springframework.context.annotation.ClassPathScanningCandidateComponentProvider;
import org.springframework.core.type.filter.AnnotationTypeFilter;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Evita que dos controladores registren el mismo verbo y patrón HTTP.
 * No inicia Spring Boot, no abre una conexión a SQL Server y no modifica datos.
 * Se ejecuta automáticamente con: .\mvnw.cmd test
 */
class RutasUnicasTests {
    @Test
    void endpointsDeControladoresNoSeDuplican() throws Exception {
        ClassPathScanningCandidateComponentProvider scanner =
                new ClassPathScanningCandidateComponentProvider(false);
        scanner.addIncludeFilter(new AnnotationTypeFilter(RestController.class));
        Map<String, String> seen = new HashMap<>();
        int total = 0;
        for (BeanDefinition def : scanner.findCandidateComponents("sgcc.modulos")) {
            Class<?> cls = Class.forName(def.getBeanClassName());
            RequestMapping root = cls.getAnnotation(RequestMapping.class);
            String prefix = root == null ? "" : first(root.path(), root.value());
            for (Method method : cls.getDeclaredMethods()) {
                String verb = null;
                String[] paths = null;
                if (method.isAnnotationPresent(GetMapping.class)) {
                    GetMapping a = method.getAnnotation(GetMapping.class);
                    verb = "GET"; paths = paths(a.path(), a.value());
                } else if (method.isAnnotationPresent(PostMapping.class)) {
                    PostMapping a = method.getAnnotation(PostMapping.class);
                    verb = "POST"; paths = paths(a.path(), a.value());
                } else if (method.isAnnotationPresent(PutMapping.class)) {
                    PutMapping a = method.getAnnotation(PutMapping.class);
                    verb = "PUT"; paths = paths(a.path(), a.value());
                } else if (method.isAnnotationPresent(DeleteMapping.class)) {
                    DeleteMapping a = method.getAnnotation(DeleteMapping.class);
                    verb = "DELETE"; paths = paths(a.path(), a.value());
                } else if (method.isAnnotationPresent(PatchMapping.class)) {
                    PatchMapping a = method.getAnnotation(PatchMapping.class);
                    verb = "PATCH"; paths = paths(a.path(), a.value());
                }
                if (verb == null) continue;
                for (String path : paths) {
                    String full = (prefix + "/" + path).replaceAll("/+", "/");
                    if (full.length() > 1 && full.endsWith("/")) full = full.substring(0, full.length() - 1);
                    // Coinciden también rutas con distinto nombre del parámetro PathVariable.
                    full = full.replaceAll("\\{[^}]+}", "{}");
                    String key = verb + " " + full;
                    assertNull(seen.putIfAbsent(key, cls.getSimpleName() + "." + method.getName()),
                            () -> "Ruta duplicada: " + key + " => " + seen.get(key) +
                                " y " + cls.getSimpleName() + "." + method.getName());
                    total++;
                }
            }
        }
        assertTrue(total > 80, "No se escanearon suficientes controladores SGCC");
    }

    private static String first(String[] path, String[] value) {
        return path.length > 0 ? path[0] : value.length > 0 ? value[0] : "";
    }
    private static String[] paths(String[] path, String[] value) {
        String[] result = path.length > 0 ? path : value;
        return result.length > 0 ? result : new String[]{""};
    }
}
