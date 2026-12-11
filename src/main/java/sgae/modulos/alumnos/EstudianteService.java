// [BÁSICO] Código de Java / alumnos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/alumnos/EstudianteService.java.md
package sgae.modulos.alumnos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.*;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.dao.DataIntegrityViolationException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.HttpStatus;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.alumnos.EstudianteRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.ValidacionesEntrada;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;

// [BÁSICO] Clase EstudianteService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class EstudianteService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final EstudianteRepository repo;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public EstudianteService(EstudianteRepository repo) { this.repo = repo; }
    // [BÁSICO] Función/método autorizado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado autorizado; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean autorizado(HttpSession s) {
        // [BÁSICO] Prepara un valor llamado rol; se reutiliza en las instrucciones siguientes.
        String rol = (String) s.getAttribute("role");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return "departamento".equals(rol) || "secretaria".equals(rol);
    }
    // [BÁSICO] Función/método puedeEscribir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado puedeEscribir; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesi…
    private boolean puedeEscribir(HttpSession s) { return autorizado(s); }
    // [BÁSICO] Función/método puedeDarBaja: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado puedeDarBaja; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión…
    private boolean puedeDarBaja(HttpSession s) { return "departamento".equals(s.getAttribute("role")); }
    // [BÁSICO] Función/método denegado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> denegado() { return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso insuficiente para esta operación")); }
    // [BÁSICO] Función/método valido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado valido; se reutiliza en las instrucciones siguientes.
    private boolean valido(Alumno a) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return a != null && a.nc() != null && a.nc().matches("\\d{8}")
            && a.name() != null && !a.name().isBlank() && a.name().trim().length() <= 100
            && (a.paterno() == null || a.paterno().length()<=80)
            && (a.materno() == null || a.materno().length()<=80)
            && (a.career() == null || a.career().length() <= 30)
            && generoValido(a.gender())
            && (a.career()==null || a.career().isBlank() || repo.carreraExiste(a.career().trim()));
    }
    // [BÁSICO] Función/método generoValido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado generoValido; se reutiliza en las instrucciones siguientes.
    private boolean generoValido(String value) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(value==null||value.isBlank())return true;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return repo.generoExiste(value.trim());
    }
    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> listar(HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!autorizado(session)) return denegado();
        // [BÁSICO] Prepara un valor llamado alumnos; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> alumnos = repo.listar();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(alumnos);
    }

    // [BÁSICO] Función/método validarContenido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private void validarContenido(Alumno a) {
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        ValidacionesEntrada.validar("estudiante", "numero_control", a.nc());
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        ValidacionesEntrada.validar("estudiante", "nombreLegalEstudiante", a.name());
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        ValidacionesEntrada.validar("estudiante", "primerApellidoLegalEstudiante", a.paterno());
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        ValidacionesEntrada.validar("estudiante", "segundoApellidoLegalEstudiante", a.materno());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(a.turnoId()!=null) ValidacionesEntrada.validarNumero("id_turno", java.math.BigDecimal.valueOf(a.turnoId()));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(a.periodoId()!=null) ValidacionesEntrada.validarNumero("id_periodo", java.math.BigDecimal.valueOf(a.periodoId()));
    }
    // [BÁSICO] Función/método crear: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> crear(Alumno a, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!puedeEscribir(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(a.semestreActual()!=null) ValidacionesEntrada.validarNumero("semestre_actual", java.math.BigDecimal.valueOf(a.semestreActual()));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!valido(a)) return ResponseEntity.badRequest().body(Map.of("mensaje", "Matrícula, nombre, género o carrera inválidos. Elige opciones del catálogo."));
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            validarContenido(a);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            repo.crear(a);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("mensaje", "Estudiante registrado en SQL Server"));
        } catch (DataIntegrityViolationException ex) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje", "Matrícula duplicada o turno/periodo inválido"));
        }
    }
    // [BÁSICO] Función/método editar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado editar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o…
    public ResponseEntity<?> editar(int id, Alumno a, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!puedeEscribir(session)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(a.semestreActual()!=null) ValidacionesEntrada.validarNumero("semestre_actual", java.math.BigDecimal.valueOf(a.semestreActual()));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!valido(a)) return ResponseEntity.badRequest().body(Map.of("mensaje", "Datos del estudiante, carrera o género no válidos."));
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            validarContenido(a);
            // [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
            int n = repo.modificar(id, a);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return n == 0 ? (repo.existe(id)?ResponseEntity.status(409).body(Map.of("mensaje","La matrícula no se cambia desde esta ruta. Usa la conciliación institucional.")):ResponseEntity.notFound().build()) : ResponseEntity.ok(Map.of("mensaje", "Estudiante actualizado"));
        } catch (DataIntegrityViolationException ex) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(409).body(Map.of("mensaje", "Matrícula duplicada o turno/periodo inválido"));
        }
    }
    // [BÁSICO] Función/método baja: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado baja; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seg…
    public ResponseEntity<?> baja(int id, HttpSession session) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!puedeDarBaja(session)) return denegado();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(409).body(Map.of("mensaje", "Utiliza Jefatura > Alumnos para registrar la baja con auditoría y motivo."));
    }
}
