// [BÁSICO] Código de Java / administracion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/administracion/AdministracionController.java.md
package sgae.modulos.administracion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase AdministracionController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/admin")
public class AdministracionController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final AdministracionService service;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final PermisosServicio permisos;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final ActualizacionBaseService actualizaciones;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.autenticacion.EstadoVerificacionService estadoVerificacion;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public AdministracionController(AdministracionService service, PermisosServicio permisos, ActualizacionBaseService actualizaciones,
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            sgae.modulos.autenticacion.EstadoVerificacionService estadoVerificacion) {
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.service = service; this.permisos=permisos; this.actualizaciones=actualizaciones; this.estadoVerificacion=estadoVerificacion; }

    // [BÁSICO] Función/método actualizaciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/actualizaciones")
    public ResponseEntity<?> actualizaciones(HttpSession session) { return actualizaciones.estado(session); }

    // [BÁSICO] Función/método aplicarInventario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/actualizaciones/inventario-v20-5")
    public ResponseEntity<?> aplicarInventario(HttpSession session, jakarta.servlet.http.HttpServletRequest request) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return actualizaciones.aplicarInventarioV205(session, request);
    }

    // [BÁSICO] Función/método usuarios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/usuarios")
    public ResponseEntity<?> usuarios(HttpSession session) { return service.usuarios(session); }

    // [BÁSICO] Función/método empleadosSinCuenta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/usuarios/empleados-sin-cuenta")
    public ResponseEntity<?> empleadosSinCuenta(HttpSession session) { return service.empleadosSinCuenta(session); }

    // [BÁSICO] Función/método roles: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/roles")
    public ResponseEntity<?> roles(HttpSession session) { return service.roles(session); }

    // [BÁSICO] Función/método crear: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/usuarios")
    public ResponseEntity<?> crear(@RequestBody Map<String,Object> body, HttpSession session, HttpServletRequest request) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.crearUsuario(body,session,request);
    }

    // [BÁSICO] Función/método editar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PutMapping("/usuarios/{id}")
    public ResponseEntity<?> editar(@PathVariable int id,@RequestBody Map<String,Object> body,
            // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            HttpSession session,HttpServletRequest request) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.modificarUsuario(id,body,session,request);
    }

    // [BÁSICO] Función/método relevo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/usuarios/{id}/relevo")
    public ResponseEntity<?> relevo(@PathVariable int id,@RequestBody Map<String,Object> body,
            // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            HttpSession session,HttpServletRequest request) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.relevo(id,body,session,request);
    }

    // [BÁSICO] Función/método restablecer: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobacione…
    @PostMapping("/usuarios/{id}/contrasena")
    public ResponseEntity<?> restablecer(@PathVariable int id,@RequestBody Map<String,Object> body,
            // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            HttpSession session,HttpServletRequest request) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.restablecer(id,body,session,request);
    }

    // [BÁSICO] Función/método bitacora: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/bitacora")
    public ResponseEntity<?> bitacora(@RequestParam(required=false) String usuario,
            // [BÁSICO] Prepara un valor llamado accion; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            @RequestParam(required=false) String accion,@RequestParam(required=false) String tabla,
            // [BÁSICO] Prepara un valor llamado desde; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            @RequestParam(required=false) String desde,@RequestParam(required=false) String hasta,HttpSession session) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.bitacora(usuario,accion,tabla,desde,hasta,session);
    }

    // [BÁSICO] Función/método filtros: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/bitacora/filtros")
    public ResponseEntity<?> filtros(HttpSession session) { return service.filtrosBitacora(session); }

    // [BÁSICO] Función/método estado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/estado")
    public ResponseEntity<?> estado(HttpSession session) { return service.estado(session); }

    // [BÁSICO] Función/método servicios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/servicios")
    public ResponseEntity<?> servicios(HttpSession session){return estadoServicios(session,false);}
    // [BÁSICO] Función/método comprobarServicios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/servicios/comprobar")
    public ResponseEntity<?> comprobarServicios(HttpSession session){return estadoServicios(session,true);}
    // [BÁSICO] Función/método estadoServicios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado estadoServicios; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, …
    private ResponseEntity<?> estadoServicios(HttpSession session,boolean probar){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(service.adminId(session)==null)return ResponseEntity.status(403).body(Map.of("mensaje","Se requiere sesión de Administrador."));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().header("Cache-Control","no-store").body(estadoVerificacion.estado(probar));
    }


    // [BÁSICO] Función/método respaldos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/respaldos")
    public ResponseEntity<?> respaldos(HttpSession session) { return service.respaldos(session); }

    // [BÁSICO] Función/método respaldar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/respaldos")
    public ResponseEntity<?> respaldar(HttpSession session,HttpServletRequest request) { return service.respaldar(session,request); }

    // [BÁSICO] Función/método cuenta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/cuenta")
    public ResponseEntity<?> cuenta(HttpSession session) { return service.cuenta(session); }

    // [BÁSICO] Función/método cambiarClave: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobacion…
    @PostMapping("/cuenta/contrasena")
    public ResponseEntity<?> cambiarClave(@RequestBody Map<String,Object> body,HttpSession session,HttpServletRequest request) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.cambiarMiClave(body,session,request);
    }

    // [BÁSICO] Función/método catalogoPermisos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/permisos/catalogo")
    public ResponseEntity<?> catalogoPermisos(HttpSession session) { return permisos.catalogo(session); }

    // [BÁSICO] Función/método permisosUsuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/usuarios/{id}/permisos")
    public ResponseEntity<?> permisosUsuario(@PathVariable int id,HttpSession session) { return permisos.listar(id,session); }

    // [BÁSICO] Función/método guardarPermisos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PutMapping("/usuarios/{id}/permisos")
    public ResponseEntity<?> guardarPermisos(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession session,HttpServletRequest request) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return permisos.guardar(id,body,session,request);
    }

    // [BÁSICO] Función/método actualizarRecuperacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PutMapping("/usuarios/{id}/recuperacion")
    public ResponseEntity<?> actualizarRecuperacion(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession session,HttpServletRequest request) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.actualizarRecuperacion(id,body,session,request);
    }

    // [BÁSICO] Función/método permisos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/permisos")
    public ResponseEntity<?> permisos(HttpSession session) { return service.permisos(session); }
}
