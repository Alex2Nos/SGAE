// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/RutasUnicasTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.lang.reflect.Method;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Arrays;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.HashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.beans.factory.config.BeanDefinition;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.context.annotation.ClassPathScanningCandidateComponentProvider;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.core.type.filter.AnnotationTypeFilter;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.DeleteMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.GetMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.PatchMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.PostMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.PutMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RequestMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RestController;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.assertNull;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.assertTrue;

// [BÁSICO] Clase RutasUnicasTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class RutasUnicasTests {
    // [BÁSICO] Función/método endpointsDeControladoresNoSeDuplican: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test
    void endpointsDeControladoresNoSeDuplican() throws Exception {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        ClassPathScanningCandidateComponentProvider scanner =
                new ClassPathScanningCandidateComponentProvider(false);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        scanner.addIncludeFilter(new AnnotationTypeFilter(RestController.class));
        // [BÁSICO] Prepara un valor llamado seen; se reutiliza en las instrucciones siguientes.
        Map<String, String> seen = new HashMap<>();
        // [BÁSICO] Prepara un valor llamado total; se reutiliza en las instrucciones siguientes.
        int total = 0;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for (BeanDefinition def : scanner.findCandidateComponents("sgae.modulos")) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Class<?> cls = Class.forName(def.getBeanClassName());
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            RequestMapping root = cls.getAnnotation(RequestMapping.class);
            // [BÁSICO] Prepara un valor llamado prefix; se reutiliza en las instrucciones siguientes.
            String prefix = root == null ? "" : first(root.path(), root.value());
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            for (Method method : cls.getDeclaredMethods()) {
                // [BÁSICO] Prepara un valor llamado verb; se reutiliza en las instrucciones siguientes.
                String verb = null;
                // [BÁSICO] Prepara un valor llamado paths; se reutiliza en las instrucciones siguientes.
                String[] paths = null;
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (method.isAnnotationPresent(GetMapping.class)) {
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    GetMapping a = method.getAnnotation(GetMapping.class);
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    verb = "GET"; paths = paths(a.path(), a.value());
                } else if (method.isAnnotationPresent(PostMapping.class)) {
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    PostMapping a = method.getAnnotation(PostMapping.class);
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    verb = "POST"; paths = paths(a.path(), a.value());
                } else if (method.isAnnotationPresent(PutMapping.class)) {
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    PutMapping a = method.getAnnotation(PutMapping.class);
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    verb = "PUT"; paths = paths(a.path(), a.value());
                } else if (method.isAnnotationPresent(DeleteMapping.class)) {
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    DeleteMapping a = method.getAnnotation(DeleteMapping.class);
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    verb = "DELETE"; paths = paths(a.path(), a.value());
                } else if (method.isAnnotationPresent(PatchMapping.class)) {
                    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                    PatchMapping a = method.getAnnotation(PatchMapping.class);
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    verb = "PATCH"; paths = paths(a.path(), a.value());
                }
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if (verb == null) continue;
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                for (String path : paths) {
                    // [BÁSICO] Prepara un valor llamado full; se reutiliza en las instrucciones siguientes.
                    String full = (prefix + "/" + path).replaceAll("/+", "/");
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                    if (full.length() > 1 && full.endsWith("/")) full = full.substring(0, full.length() - 1);
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    full = full.replaceAll("\\{[^}]+}", "{}");
                    // [BÁSICO] Prepara un valor llamado key; se reutiliza en las instrucciones siguientes.
                    String key = verb + " " + full;
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    assertNull(seen.putIfAbsent(key, cls.getSimpleName() + "." + method.getName()),
                            () -> "Ruta duplicada: " + key + " => " + seen.get(key) +
                                " y " + cls.getSimpleName() + "." + method.getName());
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    total++;
                }
            }
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(total > 80, "No se escanearon suficientes controladores SGAE");
    }

    // [BÁSICO] Función/método first: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado first; se reutiliza en las instrucciones siguientes.
    private static String first(String[] path, String[] value) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return path.length > 0 ? path[0] : value.length > 0 ? value[0] : "";
    }
    // [BÁSICO] Función/método paths: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado paths; se reutiliza en las instrucciones siguientes.
    private static String[] paths(String[] path, String[] value) {
        // [BÁSICO] Prepara un valor llamado result; se reutiliza en las instrucciones siguientes.
        String[] result = path.length > 0 ? path : value;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return result.length > 0 ? result : new String[]{""};
    }
}
