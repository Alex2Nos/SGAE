// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/seguridad/CabecerasSeguridadFilter.java.md
package sgae.comun.seguridad;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.FilterChain;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.ServletException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletResponse;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.io.IOException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Component;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.filter.OncePerRequestFilter;

// [BÁSICO] Clase CabecerasSeguridadFilter: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Component
public class CabecerasSeguridadFilter extends OncePerRequestFilter {
    // [BÁSICO] Función/método doFilterInternal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Override
    protected void doFilterInternal(HttpServletRequest solicitud,
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            HttpServletResponse respuesta, FilterChain cadena)
            throws ServletException, IOException {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        respuesta.setHeader("X-Content-Type-Options", "nosniff");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        respuesta.setHeader("X-Frame-Options", "DENY");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        respuesta.setHeader("Referrer-Policy", "same-origin");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (solicitud.getRequestURI().startsWith("/api/")) {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            respuesta.setHeader("Cache-Control", "no-store, private");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (solicitud.isSecure()) {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            respuesta.setHeader("Strict-Transport-Security", "max-age=31536000");
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        cadena.doFilter(solicitud,respuesta);
    }
}
