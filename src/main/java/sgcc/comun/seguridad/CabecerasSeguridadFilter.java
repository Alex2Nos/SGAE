/*
 * GUÍA SGCC UI13.39 | Filtro de cabeceras HTTP de seguridad. Actúa antes de la interfaz; revisar efectos globales antes de tocar políticas del navegador.
 * Ubicación: src/main/java/sgcc/comun/seguridad/CabecerasSeguridadFilter.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: doFilterInternal.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/seguridad/CabecerasSeguridadFilter.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/comun/seguridad/CabecerasSeguridadFilter.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.comun.seguridad;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * SGCC V20.27 | Protección transversal de respuestas.
 * Protege TODOS los roles sin cambiar HTML ni JavaScript.
 * No agregar CSP estricta aquí sin adaptar antes los eventos inline existentes.
 * HTTPS y cookie Secure se configuran en application.properties / proxy de producción.
 */
@Component
public class CabecerasSeguridadFilter extends OncePerRequestFilter {
    // GUÍA: Auxiliar de do filtrar internal: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpServletRequest solicitud, HttpServletResponse respuesta, FilterChain cadena.
    @Override
    protected void doFilterInternal(HttpServletRequest solicitud,
            HttpServletResponse respuesta, FilterChain cadena)
            throws ServletException, IOException {
        respuesta.setHeader("X-Content-Type-Options", "nosniff");
        respuesta.setHeader("X-Frame-Options", "DENY");
        respuesta.setHeader("Referrer-Policy", "same-origin");
        // Los datos de alumnos, créditos y sesiones no deben guardarse en cachés compartidas.
        if (solicitud.getRequestURI().startsWith("/api/")) {
            respuesta.setHeader("Cache-Control", "no-store, private");
        }
        if (solicitud.isSecure()) {
            respuesta.setHeader("Strict-Transport-Security", "max-age=31536000");
        }
        cadena.doFilter(solicitud,respuesta);
    }
}
