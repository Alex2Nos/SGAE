// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/JefeDepartamentoRepository.java.md
package sgae.modulos.jefatura;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.ArrayList;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.stream.Collectors;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Repository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.Recurso;

// [BÁSICO] Clase JefeDepartamentoRepository: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Repository
public class JefeDepartamentoRepository {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public JefeDepartamentoRepository(SqlRepository sql) { this.sql = sql; }

    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado listar; se reutiliza en las instrucciones siguientes.
    public List<Map<String,Object>> listar(Recurso recurso) {return listar(recurso,false);}
    // [BÁSICO] Función/método listar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado listar; se reutiliza en las instrucciones siguientes.
    public List<Map<String,Object>> listar(Recurso recurso,boolean soloActual) {
        // [BÁSICO] Prepara un valor llamado cols; se reutiliza en las instrucciones siguientes.
        String cols = recurso.pk() + " AS id," + recurso.fields().stream()
                .filter(f -> !f.name().equals("contrasenaNueva") && !f.name().equals("existencia_inicial")
                    && !sgae.modulos.inventario.InventarioPrestamosService.CAMPOS_DETALLE.contains(f.name()))
                .map(f -> "[" + f.name() + "]")
                .collect(Collectors.joining(","));
        // [BÁSICO] Prepara un valor llamado extras; se reutiliza en las instrucciones siguientes.
        String extras = "grupos".equals(recurso.key()) ? ",[docente_texto]" : "";
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado query; se reutiliza en las instrucciones siguientes.
        String query = "SELECT " + cols + extras + " FROM dbo." + recurso.table()
                + (soloActual && "inscripciones".equals(recurso.key()) ? " WHERE id_periodo IN (SELECT id_periodo FROM dbo.periodo WHERE periodo_actual=1)" : "")
                + " ORDER BY " + recurso.pk() + " DESC";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.queryForList(query);
    }

    // [BÁSICO] Función/método listarLugaresPorAmbito: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado listarLugaresPorAmbito; se reutiliza en las instrucciones siguientes.
    public List<Map<String,Object>> listarLugaresPorAmbito(String ambito) {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Recurso recurso = JefeDepartamentoCatalogo.recursos().get("lugares");
        // [BÁSICO] Prepara un valor llamado cols; se reutiliza en las instrucciones siguientes.
        String cols = recurso.pk() + " AS id," + recurso.fields().stream()
            .filter(f -> !f.name().equals("contrasenaNueva") && !f.name().equals("existencia_inicial")
                && !sgae.modulos.inventario.InventarioPrestamosService.CAMPOS_DETALLE.contains(f.name()))
            .map(f -> "[" + f.name() + "]").collect(Collectors.joining(","));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("Interno".equals(ambito)) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
            return sql.queryForList("SELECT " + cols + " FROM dbo.lugar "
                + "WHERE ambito_espacio IS NULL OR ambito_espacio=N'Interno' "
                + "ORDER BY " + recurso.pk() + " DESC");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if ("Externo".equals(ambito)) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
            return sql.queryForList("SELECT " + cols + " FROM dbo.lugar "
                + "WHERE ambito_espacio=N'Externo' ORDER BY " + recurso.pk() + " DESC");
        }
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        throw new IllegalArgumentException("Ámbito de lugar desconocido.");
    }

    // [BÁSICO] Función/método listarEstudiantesPagina: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado listarEstudiantesPagina; se reutiliza en las instrucciones siguientes.
    public Map<String,Object> listarEstudiantesPagina(int pagina, int limite, String busqueda) {
        // [BÁSICO] Prepara un valor llamado recurso; se reutiliza en las instrucciones siguientes.
        var recurso = sgae.modulos.jefatura.JefeDepartamentoCatalogo.recursos().get("alumnos");
        // [BÁSICO] Prepara un valor llamado paginaNormalizada; se reutiliza en las instrucciones siguientes.
        int paginaNormalizada = PaginacionConsulta.pagina(pagina);
        // [BÁSICO] Prepara un valor llamado limiteNormalizado; se reutiliza en las instrucciones siguientes.
        int limiteNormalizado = PaginacionConsulta.limite(limite);
        // [BÁSICO] Prepara un valor llamado busquedaNormalizada; se reutiliza en las instrucciones siguientes.
        String busquedaNormalizada = PaginacionConsulta.busqueda(busqueda);

        // [BÁSICO] Prepara un valor llamado columnas; se reutiliza en las instrucciones siguientes.
        String columnas = recurso.pk() + " AS id," + recurso.fields().stream()
            .filter(f -> !f.name().equals("contrasenaNueva") && !f.name().equals("existencia_inicial")
                && !sgae.modulos.inventario.InventarioPrestamosService.CAMPOS_DETALLE.contains(f.name()))
            .map(f -> "[" + f.name() + "]").collect(Collectors.joining(","));
        // [BÁSICO] Prepara un valor llamado condicion; se reutiliza en las instrucciones siguientes.
        String condicion = "";
        // [BÁSICO] Prepara un valor llamado argumentos; se reutiliza en las instrucciones siguientes.
        var argumentos = new ArrayList<Object>();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (!busquedaNormalizada.isBlank()) {
            // [BÁSICO] Prepara un valor llamado patron; se reutiliza en las instrucciones siguientes.
            String patron = PaginacionConsulta.patronLike(busquedaNormalizada);
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            condicion = " WHERE (" + String.join(" OR ", List.of(
                "TRY_CONVERT(NVARCHAR(200),[numero_control]) LIKE ? ESCAPE '~'",
                "[nombreLegalEstudiante] LIKE ? ESCAPE '~'",
                "[primerApellidoLegalEstudiante] LIKE ? ESCAPE '~'",
                "[segundoApellidoLegalEstudiante] LIKE ? ESCAPE '~'",
                "[correoEstudiante] LIKE ? ESCAPE '~'")) + ")";
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            for (int i=0;i<5;i++) argumentos.add(patron);
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado total; se reutil…
        Long total = sql.queryForObject("SELECT COUNT_BIG(*) FROM dbo.estudiante" + condicion,
                Long.class, argumentos.toArray());
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long encontrados = total == null ? 0L : total;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        long paginas = Math.max(1L, (encontrados + limiteNormalizado - 1L) / limiteNormalizado);
        // [BÁSICO] Prepara un valor llamado paginaReal; se reutiliza en las instrucciones siguientes.
        int paginaReal = (int)Math.min(paginaNormalizada, paginas);
        // [BÁSICO] Prepara un valor llamado parametrosPagina; se reutiliza en las instrucciones siguientes.
        var parametrosPagina = new ArrayList<Object>(argumentos);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        parametrosPagina.add((paginaReal - 1) * limiteNormalizado);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        parametrosPagina.add(limiteNormalizado);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado filas; se reutil…
        var filas = sql.queryForList("SELECT " + columnas + ", CASE WHEN EXISTS(SELECT 1 FROM dbo.sgcc_invitacion_excepcional inv JOIN dbo.usuario u ON u.id_usuario=inv.id_usuario WHERE inv.id_estudiante=estudiante.id_estudiante AND inv.id_usuario=estudiante.id_usuario AND inv.completado=0 AND u.usuario_activo=0 AND u.usuario_login=estudiante.numero_control AND estudiante.situacion_registro NOT IN(N'Baja',N'Inactivo',N'Cancelado',N'No registrado',N'Requiere revisión')) THEN 1 ELSE 0 END AS invitacion_pendiente, CASE WHEN (estudiante.id_usuario IS NOT NULL AND NOT EXISTS(SELECT 1 FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=estudiante.id_usuario AND u.usuario_login=estudiante.numero_control AND r.nombre_rol=N'Estudiante' AND r.rol_activo=1 AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WHERE em.id_usuario=u.id_usuario) AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario AND x.id_estudiante<>estudiante.id_estudiante))) OR EXISTS(SELECT 1 FROM dbo.usuario u LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=estudiante.numero_control AND (estudiante.id_usuario IS NULL OR u.id_usuario<>estudiante.id_usuario OR r.nombre_rol IS NULL OR r.nombre_rol<>N'Estudiante')) THEN 0 ELSE 1 END AS identidad_inscribible FROM dbo.estudiante" + condicion
                + " ORDER BY [" + recurso.pk() + "] DESC OFFSET ? ROWS FETCH NEXT ? ROWS ONLY",
                parametrosPagina.toArray());
        // [BÁSICO] Prepara un valor llamado resultado; se reutiliza en las instrucciones siguientes.
        var resultado = new java.util.LinkedHashMap<String,Object>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resultado.put("filas",filas);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resultado.put("pagina",paginaReal);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resultado.put("limite",limiteNormalizado);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resultado.put("total",encontrados);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        resultado.put("paginas",paginas);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return resultado;
    }

    // [BÁSICO] Función/método obtener: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado obtener; se reutiliza en las instrucciones siguientes.
    public Map<String,Object> obtener(Recurso recurso, int id) {
        // [BÁSICO] Prepara un valor llamado cols; se reutiliza en las instrucciones siguientes.
        String cols = recurso.pk() + " AS id," + recurso.fields().stream()
                .filter(f -> !f.name().equals("contrasenaNueva") && !f.name().equals("existencia_inicial")
                    && !sgae.modulos.inventario.InventarioPrestamosService.CAMPOS_DETALLE.contains(f.name()))
                .map(f -> "[" + f.name() + "]")
                .collect(Collectors.joining(","));
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado extras; se reutiliza en las instrucciones siguientes.
        String extras = "grupos".equals(recurso.key()) ? ",[docente_texto]" : "alumnos".equals(recurso.key()) ? ", CASE WHEN (estudiante.id_usuario IS NOT NULL AND NOT EXISTS(SELECT 1 FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=estudiante.id_usuario AND u.usuario_login=estudiante.numero_control AND r.nombre_rol=N'Estudiante' AND r.rol_activo=1 AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WHERE em.id_usuario=u.id_usuario) AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario AND x.id_estudiante<>estudiante.id_estudiante))) OR EXISTS(SELECT 1 FROM dbo.usuario u LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=estudiante.numero_control AND (estudiante.id_usuario IS NULL OR u.id_usuario<>estudiante.id_usuario OR r.nombre_rol IS NULL OR r.nombre_rol<>N'Estudiante')) THEN 0 ELSE 1 END AS identidad_inscribible" : "";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado datos; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> datos = sql.queryForList(
            "SELECT " + cols + extras + " FROM dbo." + recurso.table() + " WHERE " + recurso.pk() + "=?", id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return datos.isEmpty() ? null : datos.get(0);
    }
    // [BÁSICO] Función/método crear: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado crear; se reutiliza en las instrucciones siguientes.
    public Number crear(Recurso recurso, Map<String,Object> valores) {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado cols; se reutiliza en las instrucciones siguientes.
        String cols = valores.keySet().stream().map(c -> "[" + c + "]")
                .collect(Collectors.joining(","));
        // [BÁSICO] Prepara un valor llamado placeholders; se reutiliza en las instrucciones siguientes.
        String placeholders = String.join(",", java.util.Collections.nCopies(valores.size(), "?"));
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado query; se reutiliza en las instrucciones siguientes.
        String query = "SET NOCOUNT ON; BEGIN TRY DECLARE @ids TABLE(id int); INSERT INTO dbo." + recurso.table() + " (" + cols + ") OUTPUT INSERTED."
                + recurso.pk() + " INTO @ids VALUES (" + placeholders + "); SELECT id FROM @ids; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.queryForObject(query, Number.class, valores.values().toArray());
    }
    // [BÁSICO] Función/método modificar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado modificar; se reutiliza en las instrucciones siguientes.
    public int modificar(Recurso recurso, int id, Map<String,Object> valores) {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado sets; se reutiliza en las instrucciones siguientes.
        String sets = valores.keySet().stream().map(c -> "[" + c + "]= ?")
                .collect(Collectors.joining(","));
        // [BÁSICO] Prepara un valor llamado args; se reutiliza en las instrucciones siguientes.
        List<Object> args = new ArrayList<>(valores.values());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        args.add(id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return sql.update("UPDATE dbo." + recurso.table() + " SET " + sets
                + " WHERE " + recurso.pk() + "=?", args.toArray());
    }
    // [BÁSICO] Función/método desactivar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado desactivar; se reutiliza en las instrucciones siguientes.
    public int desactivar(Recurso recurso, int id) {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object valor = "0".equals(recurso.softValue()) ? 0 : recurso.softValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return sql.update("UPDATE dbo." + recurso.table() + " SET [" + recurso.softField()
                + "]=? WHERE " + recurso.pk() + "=?", valor, id);
    }
    // [BÁSICO] Función/método eliminar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado eliminar; se reutiliza en las instrucciones siguientes.
    public int eliminar(Recurso recurso, int id) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return sql.update("DELETE FROM dbo." + recurso.table() + " WHERE [" + recurso.pk() + "]= ?", id);
    }

    // [BÁSICO] Función/método generos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado generos; se reutiliza en las instrucciones siguientes.
    public List<Map<String,Object>> generos() {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return sql.queryForList("""
            SELECT codigo, nombre, activo, descripcion FROM dbo.genero_catalogo
            ORDER BY activo DESC,
              CASE UPPER(LTRIM(RTRIM(codigo)))
                WHEN N'F' THEN 0 WHEN N'M' THEN 1
                WHEN N'NB' THEN 2 WHEN N'OTRO' THEN 3 ELSE 4 END,
              CASE WHEN nombre LIKE N'Prefiero no%' OR nombre LIKE N'No especificado%'
                THEN 1 ELSE 0 END,
              nombre ASC, codigo ASC
        """);
    }

    // [BÁSICO] Función/método carreras: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado carreras; se reutiliza en las instrucciones siguientes.
    public List<Map<String,Object>> carreras() {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return sql.queryForList("SELECT clave_carrera AS codigo, nombre_carrera AS nombre, carrera_activa AS activo FROM dbo.carrera WHERE carrera_activa=1 ORDER BY nombre_carrera");
    }
}
