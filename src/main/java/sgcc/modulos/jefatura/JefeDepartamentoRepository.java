/*
 * GUÍA SGCC UI13.39 | Persistencia de catálogos de Jefatura: consultas, registros y relaciones SQL. Revisar campos y parámetros junto con Catalogo y Service.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoRepository.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: JefeDepartamentoRepository, listar, listarLugaresPorAmbito, listarEstudiantesPagina, obtener, crear, modificar, desactivar, eliminar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoRepository.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: JefeDepartamentoRepository, listar, listarLugaresPorAmbito, listarEstudiantesPagina, obtener, crear, modificar, desactivar, eliminar, generos, carreras
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoRepository.java
 * QUE HACE: Repository: operaciones SQL; NO cambiar nombres de columnas sin migración.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.jefatura;
import sgcc.comun.persistencia.SqlRepository;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.stereotype.Repository;
import sgcc.comun.modelos.Recurso;

/** CRUD genérico: las tablas/columnas solo proceden del catálogo inmutable del servidor. */
@Repository
public class JefeDepartamentoRepository {
    private final SqlRepository sql;
    public JefeDepartamentoRepository(SqlRepository sql) { this.sql = sql; }

    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Entradas: Recurso recurso.
    public List<Map<String,Object>> listar(Recurso recurso) {return listar(recurso,false);}
    // GUÍA: Consulta o preparación de listar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: periodo. Llama a: queryForList.
    // Entradas: Recurso recurso, boolean soloActual.
    public List<Map<String,Object>> listar(Recurso recurso,boolean soloActual) {
        String cols = recurso.pk() + " AS id," + recurso.fields().stream()
                .filter(f -> !f.name().equals("contrasenaNueva") && !f.name().equals("existencia_inicial")
                    && !sgcc.modulos.inventario.InventarioPrestamosService.CAMPOS_DETALLE.contains(f.name()))
                .map(f -> "[" + f.name() + "]")
                .collect(Collectors.joining(","));
        // UI13.32: Horarios y lugares usa el listado genérico; incluir el mismo docente textual que el detalle del grupo.
        String extras = "grupos".equals(recurso.key()) ? ",[docente_texto]" : "";
        String query = "SELECT " + cols + extras + " FROM dbo." + recurso.table()
                + (soloActual && "inscripciones".equals(recurso.key()) ? " WHERE id_periodo IN (SELECT id_periodo FROM dbo.periodo WHERE periodo_actual=1)" : "")
                + " ORDER BY " + recurso.pk() + " DESC";
        return sql.queryForList(query);
    }

    /**
     * SGCC V20.27.2 | JEFATURA > LUGARES INTERNOS Y EXTERNOS.
     * Problema corregido: la vista filtraba en JavaScript DESPUÉS de cargar
     * solo 500 lugares. Con muchos destinos externos, los internos desaparecían.
     * Ahora SQL Server separa ambos ámbitos ANTES de aplicar TOP (500).
     * No modificar este filtro por presentación: hacerlo rompería los listados.
     * Los lugares sin ámbito (registros anteriores a V20.26) son internos.
     * Si un ámbito necesita más de 500 lugares, agregar paginación a la API.
     */
    // GUÍA: Consulta o preparación de listar lugares por ambito. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: lugar. Llama a: queryForList.
    // Entradas: String ambito.
    public List<Map<String,Object>> listarLugaresPorAmbito(String ambito) {
        Recurso recurso = JefeDepartamentoCatalogo.recursos().get("lugares");
        String cols = recurso.pk() + " AS id," + recurso.fields().stream()
            .filter(f -> !f.name().equals("contrasenaNueva") && !f.name().equals("existencia_inicial")
                && !sgcc.modulos.inventario.InventarioPrestamosService.CAMPOS_DETALLE.contains(f.name()))
            .map(f -> "[" + f.name() + "]").collect(Collectors.joining(","));
        // Se usa una lista blanca: NUNCA introducir texto del navegador como SQL.
        if ("Interno".equals(ambito)) {
            return sql.queryForList("SELECT " + cols + " FROM dbo.lugar "
                + "WHERE ambito_espacio IS NULL OR ambito_espacio=N'Interno' "
                + "ORDER BY " + recurso.pk() + " DESC");
        }
        if ("Externo".equals(ambito)) {
            return sql.queryForList("SELECT " + cols + " FROM dbo.lugar "
                + "WHERE ambito_espacio=N'Externo' ORDER BY " + recurso.pk() + " DESC");
        }
        throw new IllegalArgumentException("Ámbito de lugar desconocido.");
    }

    /**
     * SGCC V20.27 | ESTUDIANTES > Paginación segura.
     * Consulta la base de datos, no filtra únicamente los 500 registros recientes.
     * Los nombres SQL son constantes del catálogo de servidor; el texto de búsqueda
     * siempre se envía por parámetros JDBC para evitar inyección SQL.
     * El endpoint anterior listar() sigue intacto para los módulos existentes.
     */
    // GUÍA: Consulta o preparación de listar estudiantes pagina. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: estudiante, sgcc_invitacion_excepcional, usuario, rol, empleado. Llama a: queryForObject, queryForList.
    // Entradas: int pagina, int limite, String busqueda.
    public Map<String,Object> listarEstudiantesPagina(int pagina, int limite, String busqueda) {
        var recurso = sgcc.modulos.jefatura.JefeDepartamentoCatalogo.recursos().get("alumnos");
        int paginaNormalizada = PaginacionConsulta.pagina(pagina);
        int limiteNormalizado = PaginacionConsulta.limite(limite);
        String busquedaNormalizada = PaginacionConsulta.busqueda(busqueda);

        String columnas = recurso.pk() + " AS id," + recurso.fields().stream()
            .filter(f -> !f.name().equals("contrasenaNueva") && !f.name().equals("existencia_inicial")
                && !sgcc.modulos.inventario.InventarioPrestamosService.CAMPOS_DETALLE.contains(f.name()))
            .map(f -> "[" + f.name() + "]").collect(Collectors.joining(","));
        String condicion = "";
        var argumentos = new ArrayList<Object>();
        if (!busquedaNormalizada.isBlank()) {
            // Solo campos del catálogo de estudiantes; no aceptar nombres de columna desde la petición.
            String patron = PaginacionConsulta.patronLike(busquedaNormalizada);
            condicion = " WHERE (" + String.join(" OR ", List.of(
                "TRY_CONVERT(NVARCHAR(200),[numero_control]) LIKE ? ESCAPE '~'",
                "[nombreLegalEstudiante] LIKE ? ESCAPE '~'",
                "[primerApellidoLegalEstudiante] LIKE ? ESCAPE '~'",
                "[segundoApellidoLegalEstudiante] LIKE ? ESCAPE '~'",
                "[correoEstudiante] LIKE ? ESCAPE '~'")) + ")";
            for (int i=0;i<5;i++) argumentos.add(patron);
        }
        Long total = sql.queryForObject("SELECT COUNT_BIG(*) FROM dbo.estudiante" + condicion,
                Long.class, argumentos.toArray());
        long encontrados = total == null ? 0L : total;
        long paginas = Math.max(1L, (encontrados + limiteNormalizado - 1L) / limiteNormalizado);
        int paginaReal = (int)Math.min(paginaNormalizada, paginas);
        var parametrosPagina = new ArrayList<Object>(argumentos);
        parametrosPagina.add((paginaReal - 1) * limiteNormalizado);
        parametrosPagina.add(limiteNormalizado);
        var filas = sql.queryForList("SELECT " + columnas + ", CASE WHEN EXISTS(SELECT 1 FROM dbo.sgcc_invitacion_excepcional inv JOIN dbo.usuario u ON u.id_usuario=inv.id_usuario WHERE inv.id_estudiante=estudiante.id_estudiante AND inv.id_usuario=estudiante.id_usuario AND inv.completado=0 AND u.usuario_activo=0 AND u.usuario_login=estudiante.numero_control AND estudiante.situacion_registro NOT IN(N'Baja',N'Inactivo',N'Cancelado',N'No registrado',N'Requiere revisión')) THEN 1 ELSE 0 END AS invitacion_pendiente, CASE WHEN (estudiante.id_usuario IS NOT NULL AND NOT EXISTS(SELECT 1 FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=estudiante.id_usuario AND u.usuario_login=estudiante.numero_control AND r.nombre_rol=N'Estudiante' AND r.rol_activo=1 AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WHERE em.id_usuario=u.id_usuario) AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario AND x.id_estudiante<>estudiante.id_estudiante))) OR EXISTS(SELECT 1 FROM dbo.usuario u LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=estudiante.numero_control AND (estudiante.id_usuario IS NULL OR u.id_usuario<>estudiante.id_usuario OR r.nombre_rol IS NULL OR r.nombre_rol<>N'Estudiante')) THEN 0 ELSE 1 END AS identidad_inscribible FROM dbo.estudiante" + condicion
                + " ORDER BY [" + recurso.pk() + "] DESC OFFSET ? ROWS FETCH NEXT ? ROWS ONLY",
                parametrosPagina.toArray());
        var resultado = new java.util.LinkedHashMap<String,Object>();
        resultado.put("filas",filas);
        resultado.put("pagina",paginaReal);
        resultado.put("limite",limiteNormalizado);
        resultado.put("total",encontrados);
        resultado.put("paginas",paginas);
        return resultado;
    }

    /** Devuelve una fila completa por clave primaria; evita poblar editores con vistas resumidas.
     * Las columnas se obtienen del catálogo del servidor, nunca de parámetros del cliente.
     */
    // GUÍA: Consulta o preparación de obtener. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: usuario, rol, empleado, estudiante. Llama a: queryForList.
    // Entradas: Recurso recurso, int id.
    public Map<String,Object> obtener(Recurso recurso, int id) {
        String cols = recurso.pk() + " AS id," + recurso.fields().stream()
                .filter(f -> !f.name().equals("contrasenaNueva") && !f.name().equals("existencia_inicial")
                    && !sgcc.modulos.inventario.InventarioPrestamosService.CAMPOS_DETALLE.contains(f.name()))
                .map(f -> "[" + f.name() + "]")
                .collect(Collectors.joining(","));
        String extras = "grupos".equals(recurso.key()) ? ",[docente_texto]" : "alumnos".equals(recurso.key()) ? ", CASE WHEN (estudiante.id_usuario IS NOT NULL AND NOT EXISTS(SELECT 1 FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.id_usuario=estudiante.id_usuario AND u.usuario_login=estudiante.numero_control AND r.nombre_rol=N'Estudiante' AND r.rol_activo=1 AND NOT EXISTS(SELECT 1 FROM dbo.empleado em WHERE em.id_usuario=u.id_usuario) AND NOT EXISTS(SELECT 1 FROM dbo.estudiante x WHERE x.id_usuario=u.id_usuario AND x.id_estudiante<>estudiante.id_estudiante))) OR EXISTS(SELECT 1 FROM dbo.usuario u LEFT JOIN dbo.rol r ON r.id_rol=u.id_rol WHERE u.usuario_login=estudiante.numero_control AND (estudiante.id_usuario IS NULL OR u.id_usuario<>estudiante.id_usuario OR r.nombre_rol IS NULL OR r.nombre_rol<>N'Estudiante')) THEN 0 ELSE 1 END AS identidad_inscribible" : "";
        List<Map<String,Object>> datos = sql.queryForList(
            "SELECT " + cols + extras + " FROM dbo." + recurso.table() + " WHERE " + recurso.pk() + "=?", id);
        return datos.isEmpty() ? null : datos.get(0);
    }
    // GUÍA: Operación de crear. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Llama a: queryForObject.
    // Entradas: Recurso recurso, Map<String, Object> valores.
    public Number crear(Recurso recurso, Map<String,Object> valores) {
        String cols = valores.keySet().stream().map(c -> "[" + c + "]")
                .collect(Collectors.joining(","));
        String placeholders = String.join(",", java.util.Collections.nCopies(valores.size(), "?"));
        // V20.29: OUTPUT INTO funciona cuando SQL Server tiene triggers activos en la tabla.
        String query = "SET NOCOUNT ON; BEGIN TRY DECLARE @ids TABLE(id int); INSERT INTO dbo." + recurso.table() + " (" + cols + ") OUTPUT INSERTED."
                + recurso.pk() + " INTO @ids VALUES (" + placeholders + "); SELECT id FROM @ids; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;";
        return sql.queryForObject(query, Number.class, valores.values().toArray());
    }
    // GUÍA: Operación de modificar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Llama a: update.
    // Entradas: Recurso recurso, int id, Map<String, Object> valores.
    public int modificar(Recurso recurso, int id, Map<String,Object> valores) {
        String sets = valores.keySet().stream().map(c -> "[" + c + "]= ?")
                .collect(Collectors.joining(","));
        List<Object> args = new ArrayList<>(valores.values());
        args.add(id);
        return sql.update("UPDATE dbo." + recurso.table() + " SET " + sets
                + " WHERE " + recurso.pk() + "=?", args.toArray());
    }
    // GUÍA: Auxiliar de desactivar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: update.
    // Entradas: Recurso recurso, int id.
    public int desactivar(Recurso recurso, int id) {
        Object valor = "0".equals(recurso.softValue()) ? 0 : recurso.softValue();
        return sql.update("UPDATE dbo." + recurso.table() + " SET [" + recurso.softField()
                + "]=? WHERE " + recurso.pk() + "=?", valor, id);
    }
    // GUÍA: Operación de eliminar. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Llama a: update.
    // Entradas: Recurso recurso, int id.
    public int eliminar(Recurso recurso, int id) {
        return sql.update("DELETE FROM dbo." + recurso.table() + " WHERE [" + recurso.pk() + "]= ?", id);
    }

    /** SGCC V20.28.1 | Orden consistente en Jefatura y portal público.
     * Nunca se eliminan géneros anteriores: sólo se reorganiza su visualización.
     * Para cambiar prioridades, ajustar también CatalogoService.generosPublicos().
     */
    // GUÍA: Auxiliar de generos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: genero_catalogo. Llama a: queryForList.
    public List<Map<String,Object>> generos() {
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

    // GUÍA: Auxiliar de carreras: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: carrera. Llama a: queryForList.
    public List<Map<String,Object>> carreras() {
        return sql.queryForList("SELECT clave_carrera AS codigo, nombre_carrera AS nombre, carrera_activa AS activo FROM dbo.carrera WHERE carrera_activa=1 ORDER BY nombre_carrera");
    }
}
