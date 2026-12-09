/*
 * GUÍA SGCC UI13.39 | Servicio de Catálogos institucionales: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/catalogos/CatalogoService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: CatalogoService, jefe, denegado, carrerasPublicas, generosPublicos, periodos, datosPeriodo, periodoValido, crearPeriodo.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/catalogos/CatalogoService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: CatalogoService, jefe, denegado, carrerasPublicas, generosPublicos, periodos, datosPeriodo, periodoValido, crearPeriodo, cambiarPeriodo, eliminarPeriodo, turnos, horarioTurnoValido, datosTurno, crearTurno, editarTurno, borrarTurno
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: I14 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/catalogos/CatalogoService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.catalogos;

import org.springframework.stereotype.Service;
import sgcc.comun.dtos.*;
import sgcc.comun.modelos.*;

import jakarta.servlet.http.HttpSession;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Map;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import sgcc.comun.persistencia.SqlRepository;
import sgcc.comun.validacion.ValidacionesEntrada;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CatalogoService {
    private final SqlRepository jdbc;
    private final sgcc.modulos.jefatura.JefeDepartamentoService jefatura;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository jdbc, sgcc.modulos.jefatura.JefeDepartamentoService jefatura.
    public CatalogoService(SqlRepository jdbc,sgcc.modulos.jefatura.JefeDepartamentoService jefatura) { this.jdbc = jdbc; this.jefatura=jefatura; }
    // GUÍA: Auxiliar de jefe: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession s.
    private boolean jefe(HttpSession s) { return "departamento".equals(s.getAttribute("role")); }
    // GUÍA: Auxiliar de denegado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> denegado() { return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso reservado al Jefe de Departamento")); }


    /** Se devuelven claves de SQL Server; no hay listas inventadas en JavaScript. */
    // GUÍA: Auxiliar de carreras publicas: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: carrera. Llama a: queryForList.
    public ResponseEntity<?> carrerasPublicas() {
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT clave_carrera AS codigo, nombre_carrera AS nombre
            FROM dbo.carrera WHERE carrera_activa=1 ORDER BY nombre_carrera
        """));
    }
    /** SGCC V20.28.1 | Orden amigable del catálogo, sin borrar opciones.
     * El orden es de PRESENTACIÓN, no una clasificación ni una restricción.
     * Primero F/M/NB/OTRO, después las demás opciones en orden alfabético.
     * "Prefiero no ..." y "No especificado" van al final; elegir el valor
     * vacío del formulario sigue guardando NULL. El catálogo sigue en SQL.
     * Editar también JefeDepartamentoRepository.generos() si cambia el orden.
     */
    // GUÍA: Auxiliar de generos publicos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: genero_catalogo. Llama a: queryForList.
    public ResponseEntity<?> generosPublicos() {
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT codigo, nombre FROM dbo.genero_catalogo
            WHERE activo=1
            ORDER BY
              CASE UPPER(LTRIM(RTRIM(codigo)))
                WHEN N'F' THEN 0 WHEN N'M' THEN 1
                WHEN N'NB' THEN 2 WHEN N'OTRO' THEN 3 ELSE 4 END,
              CASE WHEN nombre LIKE N'Prefiero no%' OR nombre LIKE N'No especificado%'
                THEN 1 ELSE 0 END,
              nombre ASC, codigo ASC
        """));
    }
    // GUÍA: Auxiliar de periodos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: periodo. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> periodos(HttpSession s) {
        if (!jefe(s)) return denegado();
        return ResponseEntity.ok(jdbc.queryForList("SELECT id_periodo AS id, nombre_periodo AS nombre, CONVERT(varchar(10),fecha_inicio,23) AS inicio, CONVERT(varchar(10),fecha_fin,23) AS fin, periodo_actual AS actual FROM dbo.periodo ORDER BY fecha_inicio DESC, id_periodo DESC"));
    }
    // V20.30.3: rutas de compatibilidad utilizan las mismas reglas que el CRUD actual.
    // GUÍA: Auxiliar de datos periodo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Periodo d.
    private Map<String,Object> datosPeriodo(Periodo d){
        return Map.of("nombre_periodo",d.nombre().trim(),"fecha_inicio",d.inicio().toString(),"fecha_fin",d.fin().toString(),"periodo_actual",d.actual());
    }
    // GUÍA: Auxiliar de periodo valido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Periodo d.
    private boolean periodoValido(Periodo d){return d!=null&&d.nombre()!=null&&!d.nombre().isBlank()&&d.nombre().length()<=80&&d.inicio()!=null&&d.fin()!=null&&!d.fin().isBefore(d.inicio());}
    // GUÍA: Operación de crear periodo. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Entradas: Periodo d, HttpSession s.
    public ResponseEntity<?> crearPeriodo(Periodo d, HttpSession s) {
        if(!jefe(s))return denegado();
        if(!periodoValido(d))return ResponseEntity.badRequest().body(Map.of("mensaje","Periodo inválido"));
        var datos=new java.util.LinkedHashMap<>(datosPeriodo(d));datos.put("periodo_activo",true);
        return jefatura.crear("periodos",datos,s);
    }
    // GUÍA: Auxiliar de cambiar periodo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int id, Periodo d, HttpSession s.
    public ResponseEntity<?> cambiarPeriodo(int id,Periodo d,HttpSession s) {
        if(!jefe(s))return denegado();
        if(!periodoValido(d))return ResponseEntity.badRequest().body(Map.of("mensaje","Periodo inválido"));
        return jefatura.modificar("periodos",id,datosPeriodo(d),s);
    }
    // GUÍA: Operación de eliminar periodo. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: periodo.
    // Entradas: int id, HttpSession s.
    @Transactional
    public ResponseEntity<?> eliminarPeriodo(int id,HttpSession s) {
        if(!jefe(s))return denegado();
        sgcc.modulos.jefatura.BloqueoHorario.bloquearCambios(jdbc);
        Integer actual=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1",Integer.class,id);
        if(actual!=null&&actual>0)return ResponseEntity.status(409).body(Map.of("mensaje","No se puede eliminar el periodo actual."));
        // El procedimiento canónico protege dependencias y registra auditoría.
        return jefatura.eliminarDefinitivo("periodos",id,Map.of("id",String.valueOf(id),"confirmacion","ELIMINAR"),s);
    }
    // GUÍA: Auxiliar de turnos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: turno. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> turnos(HttpSession s) {
        if (!jefe(s)) return denegado();
        return ResponseEntity.ok(jdbc.queryForList("SELECT id_turno AS id,nombre_turno AS nombre,CONVERT(varchar(5),hora_inicio,108) AS inicio,CONVERT(varchar(5),hora_fin,108) AS fin FROM dbo.turno WHERE turno_activo=1 ORDER BY nombre_turno"));
    }
    /** Horas opcionadas en pareja: si se indican, deben ser ISO HH:mm y tener fin posterior.
     *  Evita TRY_CONVERT(time, valorIncorrecto) => NULL silencioso en SQL Server. */
    // GUÍA: Auxiliar de horario turno valido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Turno d.
    private boolean horarioTurnoValido(Turno d) {
        String ini = d.inicio() == null ? "" : d.inicio().trim();
        String fin = d.fin() == null ? "" : d.fin().trim();
        if (ini.isEmpty() && fin.isEmpty()) return true; // Turnos sin horario fijado aún
        if (ini.isEmpty() || fin.isEmpty()) return false;
        try {
            LocalTime comienzo = LocalTime.parse(ini);
            LocalTime termino = LocalTime.parse(fin);
            return termino.isAfter(comienzo);
        } catch (DateTimeParseException e) {
            return false;
        }
    }
    // I14: las rutas de catálogo delegan al CRUD canónico; no duplicar escrituras ni omitir auditoría.
    // GUÍA: Auxiliar de datos turno: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Turno d.
    private Map<String,Object> datosTurno(Turno d){
        Map<String,Object> datos=new java.util.LinkedHashMap<>();
        datos.put("nombre_turno",d.nombre().trim());
        datos.put("hora_inicio",d.inicio()==null||d.inicio().isBlank()?null:d.inicio().trim());
        datos.put("hora_fin",d.fin()==null||d.fin().isBlank()?null:d.fin().trim());
        return datos;
    }
    // GUÍA: Operación de crear turno. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: turno. Llama a: queryForList.
    // Entradas: Turno d, HttpSession s.
    public ResponseEntity<?> crearTurno(Turno d,HttpSession s) {
        if (!jefe(s)) return denegado();
        if(d==null||d.nombre()==null||d.nombre().isBlank()||d.nombre().length()>40||!horarioTurnoValido(d))return ResponseEntity.badRequest().body(Map.of("mensaje","Nombre obligatorio y horas válidas (HH:mm; fin posterior al inicio)"));
        var existentes=jdbc.queryForList("SELECT id_turno,turno_activo FROM dbo.turno WHERE nombre_turno=?",d.nombre().trim());
        if(existentes.size()>1)return ResponseEntity.status(409).body(Map.of("mensaje","Turnos históricos duplicados; requiere revisión."));
        Map<String,Object> datos=datosTurno(d);
        if(!existentes.isEmpty()){
            var t=existentes.get(0);
            if(Boolean.TRUE.equals(t.get("turno_activo"))||"1".equals(String.valueOf(t.get("turno_activo"))))return ResponseEntity.status(409).body(Map.of("mensaje","Ya existe un turno activo con ese nombre"));
            datos.put("turno_activo",true);
            return jefatura.modificar("turnos",((Number)t.get("id_turno")).intValue(),datos,s);
        }
        datos.put("turno_activo",true);
        return jefatura.crear("turnos",datos,s);
    }
    // GUÍA: Auxiliar de editar turno: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int id, Turno d, HttpSession s.
    public ResponseEntity<?> editarTurno(int id,Turno d,HttpSession s){
        if(!jefe(s))return denegado();
        if(d==null||d.nombre()==null||d.nombre().isBlank()||d.nombre().length()>40||!horarioTurnoValido(d))return ResponseEntity.badRequest().body(Map.of("mensaje","Turno inválido: nombre u horas (HH:mm; fin posterior al inicio)"));
        return jefatura.modificar("turnos",id,datosTurno(d),s);
    }
    // GUÍA: Auxiliar de borrar turno: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int id, HttpSession s.
    public ResponseEntity<?> borrarTurno(int id,HttpSession s){
        if(!jefe(s)) return denegado();
        return ResponseEntity.status(409).body(Map.of("mensaje","Los turnos no admiten baja manual; solicita revisión institucional."));
    }
}
