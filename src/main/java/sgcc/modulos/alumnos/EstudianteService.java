/*
 * GUÍA SGCC UI13.39 | Servicio de Expediente estudiantil: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/alumnos/EstudianteService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: EstudianteService, autorizado, puedeEscribir, puedeDarBaja, denegado, valido, generoValido, listar, validarContenido.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/alumnos/EstudianteService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: EstudianteService, autorizado, puedeEscribir, puedeDarBaja, denegado, valido, generoValido, listar, validarContenido, crear, editar, baja
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: G01, I08 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/alumnos/EstudianteService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.alumnos;

import org.springframework.stereotype.Service;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

import jakarta.servlet.http.HttpSession;
import java.util.List;
import java.util.Map;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import sgcc.modulos.alumnos.EstudianteRepository;
import sgcc.comun.validacion.ValidacionesEntrada;
import org.springframework.web.bind.annotation.*;

@Service
public class EstudianteService {
    private final EstudianteRepository repo;
    public EstudianteService(EstudianteRepository repo) { this.repo = repo; }
    // GUÍA: Comprueba el rol de la sesión antes de permitir el flujo correspondiente.
    // Entradas: HttpSession s.
    private boolean autorizado(HttpSession s) {
        String rol = (String) s.getAttribute("role");
        return "departamento".equals(rol) || "secretaria".equals(rol);
    }
    // Secretaría administra el padrón (alta y correcciones); la baja queda reservada al Departamento.
    private boolean puedeEscribir(HttpSession s) { return autorizado(s); }
    // GUÍA: Comprobación de puede dar baja. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: HttpSession s.
    private boolean puedeDarBaja(HttpSession s) { return "departamento".equals(s.getAttribute("role")); }
    // GUÍA: Auxiliar de denegado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> denegado() { return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso insuficiente para esta operación")); }
    // GUÍA: Auxiliar de valido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: carreraExiste. Busca elementos: \\d{8}.
    // Entradas: Alumno a.
    private boolean valido(Alumno a) {
        return a != null && a.nc() != null && a.nc().matches("\\d{8}")
            && a.name() != null && !a.name().isBlank() && a.name().trim().length() <= 100
            && (a.paterno() == null || a.paterno().length()<=80)
            && (a.materno() == null || a.materno().length()<=80)
            && (a.career() == null || a.career().length() <= 30)
            && generoValido(a.gender())
            && (a.career()==null || a.career().isBlank() || repo.carreraExiste(a.career().trim()));
    }
    // GUÍA: Auxiliar de genero valido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: generoExiste.
    // Entradas: String value.
    private boolean generoValido(String value) {
        if(value==null||value.isBlank())return true;
        return repo.generoExiste(value.trim());
    }
    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: listar.
    // Entradas: HttpSession session.
    public ResponseEntity<?> listar(HttpSession session) {
        if (!autorizado(session)) return denegado();
        List<Map<String,Object>> alumnos = repo.listar();
        return ResponseEntity.ok(alumnos);
    }

    /** Validación independiente de los controles HTML: no se aceptan nombres ficticios ni texto arbitrario. */
    // GUÍA: Comprobación de validar contenido. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: Alumno a.
    private void validarContenido(Alumno a) {
        ValidacionesEntrada.validar("estudiante", "numero_control", a.nc());
        ValidacionesEntrada.validar("estudiante", "nombreLegalEstudiante", a.name());
        ValidacionesEntrada.validar("estudiante", "primerApellidoLegalEstudiante", a.paterno());
        ValidacionesEntrada.validar("estudiante", "segundoApellidoLegalEstudiante", a.materno());
        if(a.turnoId()!=null) ValidacionesEntrada.validarNumero("id_turno", java.math.BigDecimal.valueOf(a.turnoId()));
        if(a.periodoId()!=null) ValidacionesEntrada.validarNumero("id_periodo", java.math.BigDecimal.valueOf(a.periodoId()));
    }
    // GUÍA: Operación de crear. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: crear.
    // Entradas: Alumno a, HttpSession session.
    public ResponseEntity<?> crear(Alumno a, HttpSession session) {
        if (!puedeEscribir(session)) return denegado();
        if(a.semestreActual()!=null) ValidacionesEntrada.validarNumero("semestre_actual", java.math.BigDecimal.valueOf(a.semestreActual()));
        if (!valido(a)) return ResponseEntity.badRequest().body(Map.of("mensaje", "Matrícula, nombre, género o carrera inválidos. Elige opciones del catálogo."));
        try {
            validarContenido(a);
            repo.crear(a);
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("mensaje", "Estudiante registrado en SQL Server"));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(409).body(Map.of("mensaje", "Matrícula duplicada o turno/periodo inválido"));
        }
    }
    // GUÍA: Auxiliar de editar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente. Llama a: modificar, existe.
    // Entradas: int id, Alumno a, HttpSession session.
    public ResponseEntity<?> editar(int id, Alumno a, HttpSession session) {
        if (!puedeEscribir(session)) return denegado();
        if(a.semestreActual()!=null) ValidacionesEntrada.validarNumero("semestre_actual", java.math.BigDecimal.valueOf(a.semestreActual()));
        if (!valido(a)) return ResponseEntity.badRequest().body(Map.of("mensaje", "Datos del estudiante, carrera o género no válidos."));
        try {
            validarContenido(a);
            int n = repo.modificar(id, a);
            return n == 0 ? (repo.existe(id)?ResponseEntity.status(409).body(Map.of("mensaje","La matrícula no se cambia desde esta ruta. Usa la conciliación institucional.")):ResponseEntity.notFound().build()) : ResponseEntity.ok(Map.of("mensaje", "Estudiante actualizado"));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(409).body(Map.of("mensaje", "Matrícula duplicada o turno/periodo inválido"));
        }
    }
    // GUÍA: Operación de baja. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Utiliza el contexto de sesión; no sustituirlo por una identidad enviada por el cliente.
    // Entradas: int id, HttpSession session.
    public ResponseEntity<?> baja(int id, HttpSession session) {
        if (!puedeDarBaja(session)) return denegado();
        // Baja lógica: conserva inscripciones y constancias vinculadas al estudiante.
        return ResponseEntity.status(409).body(Map.of("mensaje", "Utiliza Jefatura > Alumnos para registrar la baja con auditoría y motivo."));
    }
}
