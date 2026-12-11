// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/SgaeApplicationTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RequestMapping;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.RestController;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Repository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.actividades.ActividadController;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.catalogos.CatalogoController;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.alumnos.EstudianteController;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.jefatura.JefeDepartamentoController;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.secretaria.SecretariaController;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.jefatura.JefeDepartamentoService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.jefatura.JefeDepartamentoCatalogo;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.alumnos.EstudianteRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.AuthRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;

// [BÁSICO] Clase SgaeApplicationTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class SgaeApplicationTests {
    // [BÁSICO] Función/método rutasYPaquetesDeLaAplicacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test
    void rutasYPaquetesDeLaAplicacion() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("sgae", SgaeApplication.class.getPackageName());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(EstudianteController.class.isAnnotationPresent(RestController.class));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("/api/estudiantes", EstudianteController.class.getAnnotation(RequestMapping.class).value()[0]);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("/api/actividades", ActividadController.class.getAnnotation(RequestMapping.class).value()[0]);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("/api/catalogos", CatalogoController.class.getAnnotation(RequestMapping.class).value()[0]);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("/api/jefe", JefeDepartamentoController.class.getAnnotation(RequestMapping.class).value()[0]);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertEquals("/api/secretaria", SecretariaController.class.getAnnotation(RequestMapping.class).value()[0]);
    }

    // [BÁSICO] Función/método capasSeparadasYCatalogoDisponible: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test
    void capasSeparadasYCatalogoDisponible() {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(JefeDepartamentoService.class.isAnnotationPresent(Service.class));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(AuthRepository.class.isAnnotationPresent(Repository.class));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(EstudianteRepository.class.isAnnotationPresent(Repository.class));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(JefeDepartamentoCatalogo.recursos().containsKey("alumnos"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(JefeDepartamentoCatalogo.recursos().containsKey("generos"));
    }
}
