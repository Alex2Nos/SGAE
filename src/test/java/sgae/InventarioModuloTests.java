// [BÁSICO] Código de apoyo y pruebas que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/test/java/sgae/InventarioModuloTests.java.md
package sgae;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.junit.jupiter.api.Test;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.seguridad.InventarioModulo;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import static org.junit.jupiter.api.Assertions.*;

// [BÁSICO] Clase InventarioModuloTests: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
class InventarioModuloTests {
    // [BÁSICO] Función/método bloqueaOperacionesInventario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void bloqueaOperacionesInventario() {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (String ruta : java.util.List.of("/api/jefe/inventario/prestamos/3/devolver", "/api/maestro/inventario/solicitudes", "/api/articulos", "/api/maestro/grupos/3/inventario", "/api/jefe/datos/inventario/5/definitivo", "/api/jefe/datos/movimientos")) {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            assertTrue(InventarioModulo.esRutaOperativa(ruta, ruta, null), ruta);
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(InventarioModulo.esRutaOperativa("/api/jefe/datos/%69nventario/1", "/api/jefe/datos/{key}/{id}", "inventario"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        assertTrue(InventarioModulo.esRutaOperativa("/api/maestro/grupos/3/%69nventario", "/api/maestro/grupos/{idGrupo}/inventario", null));
    }
    // [BÁSICO] Función/método conservaLosDemasModulos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Test void conservaLosDemasModulos() {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (String ruta : java.util.List.of("/api/jefe/datos/grupos", "/api/jefe/datos/actividades", "/api/maestro/grupos/3/asistencias", "/api/jefe/resumen", "/api/admin/actualizaciones/inventario-v20-5", "/api/auth/me")) {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            assertFalse(InventarioModulo.esRutaOperativa(ruta, ruta, null), ruta);
        }
    }
}
