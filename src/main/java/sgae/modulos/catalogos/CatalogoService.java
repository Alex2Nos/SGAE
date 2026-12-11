// [BÁSICO] Código de Java / catalogos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/catalogos/CatalogoService.java.md
package sgae.modulos.catalogos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.*;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalTime;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.format.DateTimeParseException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.dao.DataIntegrityViolationException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.ValidacionesEntrada;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.bind.annotation.*;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;

// [BÁSICO] Clase CatalogoService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class CatalogoService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final sgae.modulos.jefatura.JefeDepartamentoService jefatura;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public CatalogoService(SqlRepository jdbc,sgae.modulos.jefatura.JefeDepartamentoService jefatura) { this.jdbc = jdbc; this.jefatura=jefatura; }
    // [BÁSICO] Función/método jefe: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado jefe; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seg…
    private boolean jefe(HttpSession s) { return "departamento".equals(s.getAttribute("role")); }
    // [BÁSICO] Función/método denegado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> denegado() { return ResponseEntity.status(403).body(Map.of("mensaje", "Acceso reservado al Jefe de Departamento")); }


    // [BÁSICO] Función/método carrerasPublicas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    public ResponseEntity<?> carrerasPublicas() {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(jdbc.queryForList("""
            SELECT clave_carrera AS codigo, nombre_carrera AS nombre
            FROM dbo.carrera WHERE carrera_activa=1 ORDER BY nombre_carrera
        """));
    }
    // [BÁSICO] Función/método generosPublicos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    public ResponseEntity<?> generosPublicos() {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
    // [BÁSICO] Función/método periodos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> periodos(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!jefe(s)) return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return ResponseEntity.ok(jdbc.queryForList("SELECT id_periodo AS id, nombre_periodo AS nombre, CONVERT(varchar(10),fecha_inicio,23) AS inicio, CONVERT(varchar(10),fecha_fin,23) AS fin, periodo_actual AS actual FROM dbo.periodo ORDER BY fecha_inicio DESC, id_periodo DESC"));
    }
    // [BÁSICO] Función/método datosPeriodo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado datosPeriodo; se reutiliza en las instrucciones siguientes.
    private Map<String,Object> datosPeriodo(Periodo d){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return Map.of("nombre_periodo",d.nombre().trim(),"fecha_inicio",d.inicio().toString(),"fecha_fin",d.fin().toString(),"periodo_actual",d.actual());
    }
    // [BÁSICO] Función/método periodoValido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado periodoValido; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesi…
    private boolean periodoValido(Periodo d){return d!=null&&d.nombre()!=null&&!d.nombre().isBlank()&&d.nombre().length()<=80&&d.inicio()!=null&&d.fin()!=null&&!d.fin().isBefore(d.inicio());}
    // [BÁSICO] Función/método crearPeriodo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> crearPeriodo(Periodo d, HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!periodoValido(d))return ResponseEntity.badRequest().body(Map.of("mensaje","Periodo inválido"));
        // [BÁSICO] Prepara un valor llamado datos; se reutiliza en las instrucciones siguientes.
        var datos=new java.util.LinkedHashMap<>(datosPeriodo(d));datos.put("periodo_activo",true);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return jefatura.crear("periodos",datos,s);
    }
    // [BÁSICO] Función/método cambiarPeriodo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado cambiarPeriodo; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, se…
    public ResponseEntity<?> cambiarPeriodo(int id,Periodo d,HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!periodoValido(d))return ResponseEntity.badRequest().body(Map.of("mensaje","Periodo inválido"));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return jefatura.modificar("periodos",id,datosPeriodo(d),s);
    }
    // [BÁSICO] Función/método eliminarPeriodo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> eliminarPeriodo(int id,HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return denegado();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        sgae.modulos.jefatura.BloqueoHorario.bloquearCambios(jdbc);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado actual; se reuti…
        Integer actual=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.periodo WHERE id_periodo=? AND periodo_actual=1",Integer.class,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(actual!=null&&actual>0)return ResponseEntity.status(409).body(Map.of("mensaje","No se puede eliminar el periodo actual."));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return jefatura.eliminarDefinitivo("periodos",id,Map.of("id",String.valueOf(id),"confirmacion","ELIMINAR"),s);
    }
    // [BÁSICO] Función/método turnos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> turnos(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!jefe(s)) return denegado();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return ResponseEntity.ok(jdbc.queryForList("SELECT id_turno AS id,nombre_turno AS nombre,CONVERT(varchar(5),hora_inicio,108) AS inicio,CONVERT(varchar(5),hora_fin,108) AS fin FROM dbo.turno WHERE turno_activo=1 ORDER BY nombre_turno"));
    }
    // [BÁSICO] Función/método horarioTurnoValido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado horarioTurnoValido; se reutiliza en las instrucciones siguientes.
    private boolean horarioTurnoValido(Turno d) {
        // [BÁSICO] Prepara un valor llamado ini; se reutiliza en las instrucciones siguientes.
        String ini = d.inicio() == null ? "" : d.inicio().trim();
        // [BÁSICO] Prepara un valor llamado fin; se reutiliza en las instrucciones siguientes.
        String fin = d.fin() == null ? "" : d.fin().trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (ini.isEmpty() && fin.isEmpty()) return true;  
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (ini.isEmpty() || fin.isEmpty()) return false;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            LocalTime comienzo = LocalTime.parse(ini);
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            LocalTime termino = LocalTime.parse(fin);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return termino.isAfter(comienzo);
        } catch (DateTimeParseException e) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return false;
        }
    }
    // [BÁSICO] Función/método datosTurno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado datosTurno; se reutiliza en las instrucciones siguientes.
    private Map<String,Object> datosTurno(Turno d){
        // [BÁSICO] Prepara un valor llamado datos; se reutiliza en las instrucciones siguientes.
        Map<String,Object> datos=new java.util.LinkedHashMap<>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        datos.put("nombre_turno",d.nombre().trim());
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        datos.put("hora_inicio",d.inicio()==null||d.inicio().isBlank()?null:d.inicio().trim());
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        datos.put("hora_fin",d.fin()==null||d.fin().isBlank()?null:d.fin().trim());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return datos;
    }
    // [BÁSICO] Función/método crearTurno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> crearTurno(Turno d,HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!jefe(s)) return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(d==null||d.nombre()==null||d.nombre().isBlank()||d.nombre().length()>40||!horarioTurnoValido(d))return ResponseEntity.badRequest().body(Map.of("mensaje","Nombre obligatorio y horas válidas (HH:mm; fin posterior al inicio)"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado existentes; se r…
        var existentes=jdbc.queryForList("SELECT id_turno,turno_activo FROM dbo.turno WHERE nombre_turno=?",d.nombre().trim());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(existentes.size()>1)return ResponseEntity.status(409).body(Map.of("mensaje","Turnos históricos duplicados; requiere revisión."));
        // [BÁSICO] Prepara un valor llamado datos; se reutiliza en las instrucciones siguientes.
        Map<String,Object> datos=datosTurno(d);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!existentes.isEmpty()){
            // [BÁSICO] Prepara un valor llamado t; se reutiliza en las instrucciones siguientes.
            var t=existentes.get(0);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(Boolean.TRUE.equals(t.get("turno_activo"))||"1".equals(String.valueOf(t.get("turno_activo"))))return ResponseEntity.status(409).body(Map.of("mensaje","Ya existe un turno activo con ese nombre"));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            datos.put("turno_activo",true);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return jefatura.modificar("turnos",((Number)t.get("id_turno")).intValue(),datos,s);
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        datos.put("turno_activo",true);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return jefatura.crear("turnos",datos,s);
    }
    // [BÁSICO] Función/método editarTurno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado editarTurno; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, …
    public ResponseEntity<?> editarTurno(int id,Turno d,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s))return denegado();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(d==null||d.nombre()==null||d.nombre().isBlank()||d.nombre().length()>40||!horarioTurnoValido(d))return ResponseEntity.badRequest().body(Map.of("mensaje","Turno inválido: nombre u horas (HH:mm; fin posterior al inicio)"));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return jefatura.modificar("turnos",id,datosTurno(d),s);
    }
    // [BÁSICO] Función/método borrarTurno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado borrarTurno; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, …
    public ResponseEntity<?> borrarTurno(int id,HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!jefe(s)) return denegado();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(409).body(Map.of("mensaje","Los turnos no admiten baja manual; solicita revisión institucional."));
    }
}
