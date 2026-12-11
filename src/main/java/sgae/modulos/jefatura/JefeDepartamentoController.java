// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java.md
package sgae.modulos.jefatura;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.math.BigDecimal;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.sql.Timestamp;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDateTime;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.ArrayList;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashSet;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.stream.Collectors;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.dao.DataAccessException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.jefatura.JefeDepartamentoService;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.*;

// [BÁSICO] Clase JefeDepartamentoController: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@RestController
// [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
@RequestMapping("/api/jefe")
public class JefeDepartamentoController {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JefeDepartamentoService service;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public JefeDepartamentoController(JefeDepartamentoService service) { this.service = service; }

    // [BÁSICO] Función/método meta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/meta")
    public ResponseEntity<?> meta(HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.meta(s);
    }

    // [BÁSICO] Función/método municipios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/geografia/municipios")
    public ResponseEntity<?> municipios(@RequestParam String estado,HttpSession s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.municipios(estado,s);
    }

    // [BÁSICO] Función/método directorioTecnm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/geografia/tecnm")
    public ResponseEntity<?> directorioTecnm(@RequestParam(required=false) String estado,
                              // [BÁSICO] Prepara un valor llamado buscar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                             @RequestParam(required=false) String buscar,
                              // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                             HttpSession s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.directorioTecnm(estado,buscar,s);
    }

    // [BÁSICO] Función/método localidades: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/geografia/localidades")
    public ResponseEntity<?> localidades(@RequestParam String estado,@RequestParam String municipioClave,
                              // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
                                          HttpSession s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.localidades(estado,municipioClave,s);
    }

    // [BÁSICO] Función/método generos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/generos")
    public ResponseEntity<?> generos(HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.generos(s);
    }

    // [BÁSICO] Función/método carreras: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/carreras")
    public ResponseEntity<?> carreras(HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.carreras(s);
    }

    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/datos/{key}")
    public ResponseEntity<?> listar(@PathVariable String key,@RequestParam(defaultValue="false") boolean soloActual,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.listar(key,soloActual,s);
    }

    // [BÁSICO] Función/método listarLugaresPorAmbito: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/lugares/por-ambito")
    public ResponseEntity<?> listarLugaresPorAmbito(
            // [BÁSICO] Prepara un valor llamado ambito; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            @RequestParam(defaultValue="Interno") String ambito, HttpSession sesion) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.listarLugaresPorAmbito(ambito,sesion);
    }

    // [BÁSICO] Función/método nombresGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/grupos/nombres-disponibles")
    public ResponseEntity<?> nombresGrupo(@RequestParam int actividad,@RequestParam int periodo,
            // [BÁSICO] Prepara un valor llamado tipo; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            @RequestParam(defaultValue="Extraescolar") String tipo, @RequestParam(required=false) Integer excluir,HttpSession sesion){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.nombresGrupo(actividad,periodo,tipo,excluir,sesion);
    }

    // [BÁSICO] Función/método listarEstudiantesPagina: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/datos/alumnos/pagina")
    public ResponseEntity<?> listarEstudiantesPagina(
            // [BÁSICO] Prepara un valor llamado pagina; se reutiliza en las instrucciones siguientes.
            @RequestParam(defaultValue="1") int pagina,
            // [BÁSICO] Prepara un valor llamado limite; se reutiliza en las instrucciones siguientes.
            @RequestParam(defaultValue="25") int limite,
            // [BÁSICO] Prepara un valor llamado buscar; se reutiliza en las instrucciones siguientes.
            @RequestParam(defaultValue="") String buscar,
            // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            HttpSession sesion) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.listarEstudiantesPagina(pagina,limite,buscar,sesion);
    }

    // [BÁSICO] Función/método obtener: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/datos/{key}/{id}")
    public ResponseEntity<?> obtener(@PathVariable String key,@PathVariable int id,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.obtener(key,id,s);
    }

    // [BÁSICO] Función/método reenviarInvitacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/estudiantes/{id}/reenviar-invitacion")
    public ResponseEntity<?> reenviarInvitacion(@PathVariable int id, HttpSession sesion){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        return service.reenviarInvitacion(id,sesion);
    }

    // [BÁSICO] Función/método crear: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/datos/{key}")
    public ResponseEntity<?> crear(@PathVariable String key,@RequestBody Map<String,Object> body,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.crear(key, body, s);
    }

    // [BÁSICO] Función/método modificar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PutMapping("/datos/{key}/{id}")
    public ResponseEntity<?> modificar(@PathVariable String key,@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.modificar(key, id, body, s);
    }

    // [BÁSICO] Función/método desactivar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @DeleteMapping("/datos/{key}/{id}")
    public ResponseEntity<?> desactivar(@PathVariable String key,@PathVariable int id,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.desactivar(key, id, s);
    }

    // [BÁSICO] Función/método eliminarDefinitivo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @DeleteMapping("/datos/{key}/{id}/definitivo")
    public ResponseEntity<?> eliminarDefinitivo(@PathVariable String key,@PathVariable int id,
            // [BÁSICO] Prepara un valor llamado confirmacion; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            @RequestBody(required=false) Map<String,String> confirmacion,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.eliminarDefinitivo(key, id, confirmacion, s);
    }

    // [BÁSICO] Función/método yo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/yo")
    public ResponseEntity<?> yo(HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.yo(s);
    }

    // [BÁSICO] Función/método actualizarPerfil: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PutMapping("/yo")
    public ResponseEntity<?> actualizarPerfil(@RequestBody Map<String,String> body,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.actualizarPerfil(body, s);
    }

    // [BÁSICO] Función/método cambiarMiClave: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/yo/clave")
    public ResponseEntity<?> cambiarMiClave(@RequestBody Map<String,String> body,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.cambiarMiClave(body, s);
    }

    // [BÁSICO] Función/método diagnostico: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/diagnostico")
    public ResponseEntity<?> diagnostico(HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.diagnostico(s);
    }

    // [BÁSICO] Función/método cancelarMiCuenta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/yo/cancelar")
    public ResponseEntity<?> cancelarMiCuenta(@RequestBody Map<String,String> body,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.cancelarMiCuenta(body, s);
    }

    // [BÁSICO] Función/método resumen: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/resumen")
    public ResponseEntity<?> resumen(HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.resumen(s);
    }

    // [BÁSICO] Función/método constanciasElegibles: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/constancias/elegibles")
    public ResponseEntity<?> constanciasElegibles(HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.constanciasElegibles(s);
    }

    // [BÁSICO] Función/método limpiezaRetirada: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @RequestMapping(value="/grupos/{id}/limpieza-pruebas",method={RequestMethod.GET,RequestMethod.DELETE})
    public ResponseEntity<?> limpiezaRetirada(){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(410).body(Map.of("mensaje","Herramienta retirada. Actualiza la página y usa Ver estudiantes > Dar de baja."));
    }
    // [BÁSICO] Función/método inscritosPorGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/grupos/{id}/inscritos")
    public ResponseEntity<?> inscritosPorGrupo(@PathVariable int id,@RequestParam(name="historial",defaultValue="false") boolean historial,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.inscritosPorGrupo(id,historial,s);
    }
    // [BÁSICO] Función/método bajaEstudiantesGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PutMapping("/grupos/{id}/bajas")
    public ResponseEntity<?> bajaEstudiantesGrupo(@PathVariable int id,@RequestBody JefeDepartamentoService.ConfirmarBajaGrupo body,HttpSession s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.bajaEstudiantesGrupo(id,body,s);
    }

    // [BÁSICO] Función/método vista: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/vistas/{name}")
    public ResponseEntity<?> vista(@PathVariable String name,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.vista(name, s);
    }

    // [BÁSICO] Función/método docentesAccesos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/docentes/accesos")
    public ResponseEntity<?> docentesAccesos(HttpSession s){return service.docentesConAcceso(s);}

    // [BÁSICO] Función/método crearAccesoDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/docentes/{id}/acceso")
    public ResponseEntity<?> crearAccesoDocente(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.habilitarAccesoDocente(id,body,s);
    }

    // [BÁSICO] Función/método listarMaestros: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @GetMapping("/maestros")
    public ResponseEntity<?> listarMaestros(HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.listarMaestros(s);
    }

    // [BÁSICO] Función/método crearMaestro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PostMapping("/maestros")
    public ResponseEntity<?> crearMaestro(@RequestBody Map<String,Object> body,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.crearMaestro(body, s);
    }

    // [BÁSICO] Función/método asignarGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método.
    @PutMapping("/maestros/{id}/grupo")
    public ResponseEntity<?> asignarGrupo(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.asignarGrupo(id, body, s);
    }

    // [BÁSICO] Función/método resetarClaveMaestro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ruta HTTP: URL que conecta el navegador con Java. GET consulta, POST registra o acciona, PUT actualiza, DELETE elimina/desactiva según el método. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas compr…
    @PutMapping("/maestros/{id}/contrasena")
    public ResponseEntity<?> resetarClaveMaestro(@PathVariable int id,@RequestBody Map<String,Object> body,HttpSession s) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return service.resetarClaveMaestro(id, body, s);
    }
}
