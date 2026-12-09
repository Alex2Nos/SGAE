/*
 * GUÍA SGCC UI13.39 | Configuración web de Spring: registro de interceptores y comportamiento de rutas. Cambios aquí afectan a más de un portal.
 * Ubicación: src/main/java/sgcc/comun/seguridad/WebConfig.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: WebConfig, addResourceHandlers, addInterceptors.
 * Segmentos API: /api/auth/login, /api/auth/logout, /api/auth/recuperacion, /api/auth/correo/verificar, /api/activacion-excepcional/confirmar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/seguridad/WebConfig.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: WebConfig, addResourceHandlers, addInterceptors
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/comun/seguridad/WebConfig.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.comun.seguridad;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final CuentaActivaInterceptor cuentaActiva;
    private final PermisosInterceptor permisos;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: CuentaActivaInterceptor cuentaActiva, PermisosInterceptor permisos.
    public WebConfig(CuentaActivaInterceptor cuentaActiva, PermisosInterceptor permisos) { this.cuentaActiva = cuentaActiva; this.permisos=permisos; }

    /** Recursos guardados antiguamente con /assets/img/... en registros existentes. */
    // GUÍA: Auxiliar de add resource handlers: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: ResourceHandlerRegistry registry.
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/assets/img/**")
                .addResourceLocations("classpath:/static/compartido/img/");
    }

    // GUÍA: Auxiliar de add interceptors: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Segmentos o rutas API: /api/auth/login, /api/auth/logout, /api/auth/recuperacion, /api/auth/correo/verificar, /api/activacion-excepcional/confirmar.
    // Entradas: InterceptorRegistry registry.
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(cuentaActiva)
                .addPathPatterns("/api/**")
                .excludePathPatterns("/api/auth/login", "/api/auth/logout", "/api/auth/recuperacion/**", "/api/auth/correo/verificar", "/api/activacion-excepcional/confirmar");
        registry.addInterceptor(permisos).addPathPatterns("/api/**");
    }
}
