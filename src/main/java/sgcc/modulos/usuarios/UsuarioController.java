/*
 * GUÍA SGCC UI13.39 | Controlador de Usuarios y cuentas: recibe solicitudes HTTP y las dirige a las operaciones de esta área. Las anotaciones Mapping definen sus rutas.
 * Ubicación: src/main/java/sgcc/modulos/usuarios/UsuarioController.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: UsuarioController, obtenerUsuarios, crearUsuario.
 * Segmentos API: /api/usuarios.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/usuarios/UsuarioController.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: UsuarioController, obtenerUsuarios, crearUsuario
 * RUTAS LITERALES (en Java pueden ser segmentos relativos a la clase): /api/usuarios
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/usuarios/UsuarioController.java
 * QUE HACE: Controller: coordina rutas HTTP y delega reglas de negocio.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.usuarios;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import sgcc.modulos.usuarios.UsuarioService;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {
    private final UsuarioService service;
    public UsuarioController(UsuarioService service) { this.service = service; }

    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.obtenerUsuarios; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: obtenerUsuarios.
    // Entradas: HttpSession session.
    @GetMapping
    public ResponseEntity<?> obtenerUsuarios(HttpSession session) {
        return service.obtenerUsuarios(session);
    }

    // GUÍA: Recibe la solicitud de la ruta anotada y delega la operación a service.crearUsuario; buscar ese método en la clase del servicio.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: crearUsuario.
    // Entradas: NuevoUsuario d, HttpSession session.
    @PostMapping
    public ResponseEntity<Map<String, Object>> crearUsuario(@RequestBody NuevoUsuario d, HttpSession session) {
        return service.crearUsuario(d, session);
    }
}
