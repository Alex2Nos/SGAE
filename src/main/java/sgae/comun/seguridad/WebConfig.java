// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/seguridad/WebConfig.java.md
package sgae.comun.seguridad;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.context.annotation.Configuration;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

// [BÁSICO] Clase WebConfig: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Configuration
public class WebConfig implements WebMvcConfigurer {

    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final CuentaActivaInterceptor cuentaActiva;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final PermisosInterceptor permisos;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public WebConfig(CuentaActivaInterceptor cuentaActiva, PermisosInterceptor permisos) { this.cuentaActiva = cuentaActiva; this.permisos=permisos; }

    // [BÁSICO] Función/método addResourceHandlers: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        registry.addResourceHandler("/assets/img/**")
                .addResourceLocations("classpath:/static/compartido/img/");
    }

    // [BÁSICO] Función/método addInterceptors: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        registry.addInterceptor(cuentaActiva)
                .addPathPatterns("/api/**")
                .excludePathPatterns("/api/auth/login", "/api/auth/logout", "/api/auth/recuperacion/**", "/api/auth/correo/verificar", "/api/activacion-excepcional/confirmar");
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        registry.addInterceptor(permisos).addPathPatterns("/api/**");
    }
}
