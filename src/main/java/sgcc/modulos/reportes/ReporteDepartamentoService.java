/*
 * GUÍA SGCC UI13.39 | Servicio de Reportes: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ReporteDepartamentoService, autorizado, prohibido, gruposClasificados, datosReporte.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ReporteDepartamentoService, autorizado, prohibido, gruposClasificados, datosReporte
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.reportes;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import sgcc.comun.persistencia.SqlRepository;

/** Lecturas estructuradas para los reportes combinables y los grupos por categoría. */
@Service
public class ReporteDepartamentoService {
    private final SqlRepository sql;
    public ReporteDepartamentoService(SqlRepository sql) { this.sql = sql; }
    // GUÍA: Comprueba el rol de la sesión antes de permitir el flujo correspondiente.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s.
    private boolean autorizado(HttpSession s) {
        if (!"departamento".equals(s.getAttribute("role")) || !(s.getAttribute("userId") instanceof Number uid)) return false;
        Integer ok = sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
              AND r.nombre_rol=N'Jefe de Departamento'
            """, Integer.class, uid.intValue());
        return ok != null && ok > 0;
    }
    // GUÍA: Auxiliar de prohibido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private ResponseEntity<?> prohibido() { return ResponseEntity.status(403).body(Map.of("mensaje", "Sesión de Jefatura requerida")); }

    /** Las categorías vienen del catálogo SQL; ninguna disciplina se clasifica por heurísticas. */
    // GUÍA: Consulta la clasificación de grupos para Jefatura; revisar la autorización, las columnas devueltas y las consultas de este método.
    // Tablas SQL citadas: inscripcion, grupo, actividad, periodo, categoria_actividad. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> gruposClasificados(HttpSession s) {
        if (!autorizado(s)) return prohibido();
        var filas=sql.queryForList("""
            SELECT g.id_grupo AS id, g.nombre_grupo,
                   a.id_actividad, a.nombre_actividad AS actividad,
                   CASE WHEN cat.nombre_categoria IN(N'Deportiva',N'Deportivo',N'Deportes') THEN N'Deportes'
                        ELSE COALESCE(cat.nombre_categoria,N'Sin categoría') END AS categoria,
                   g.tipo_grupo, g.estado_grupo, g.cupo_maximo, g.cupo_liberado, -- UI3: la vista usa el cupo habilitado real
                   g.docente_texto, g.horario_texto,
                   p.nombre_periodo AS periodo,
                   (SELECT COUNT(*) FROM dbo.inscripcion i
                    WHERE i.id_grupo=g.id_grupo
                      AND i.estado_inscripcion NOT IN (N'Cancelada',N'Rechazada')) AS inscritos
            FROM dbo.grupo g
            JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=g.id_periodo
            LEFT JOIN dbo.categoria_actividad cat ON cat.id_categoria=a.id_categoria
            ORDER BY CASE WHEN cat.nombre_categoria IN(N'Deportiva',N'Deportivo',N'Deportes') THEN N'Deportes'
                          ELSE COALESCE(cat.nombre_categoria,N'Sin categoría') END,
                     a.nombre_actividad,g.nombre_grupo
            """);
        return ResponseEntity.ok(filas);
    }

    /** Consulta completa; filtros y agrupaciones en la vista. Paginación SQL pendiente de prueba de volumen. */
    // GUÍA: Auxiliar de datos reporte: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inscripcion, estudiante, grupo, actividad, periodo, categoria_actividad, genero_catalogo, calificacion, sgcc_credito_evidencia, sgcc_credito_extraescolar. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> datosReporte(HttpSession s) {
        if (!autorizado(s)) return prohibido();
        return ResponseEntity.ok(sql.queryForList("""
            SELECT i.id_inscripcion AS id,
                   e.id_estudiante, e.numero_control AS matricula,
                   LTRIM(RTRIM(CONCAT(e.nombreLegalEstudiante,N' ',
                       COALESCE(e.primerApellidoLegalEstudiante,N''),N' ',
                       COALESCE(e.segundoApellidoLegalEstudiante,N'')))) AS alumno,
                   COALESCE(gen.nombre,N'Sin registrar') AS genero,
                   COALESCE(e.id_genero,N'') AS genero_codigo,
                   a.id_actividad, a.nombre_actividad AS actividad,
                   g.id_grupo, g.nombre_grupo AS grupo,
                   CASE WHEN cat.nombre_categoria IN(N'Deportiva',N'Deportivo',N'Deportes') THEN N'Deportes'
                        ELSE COALESCE(cat.nombre_categoria,N'Sin categoría') END AS categoria,
                   p.nombre_periodo AS periodo,
                   i.estado_inscripcion AS estado,
                   c.calificacion, c.faltas_manual AS faltas,CASE WHEN c.total>1 THEN N'Revisión: notas duplicadas' ELSE N'' END AS revision_calificacion,
                   k.numero AS numero_credito,k.folio AS folio_credito
            FROM dbo.inscripcion i
            JOIN dbo.estudiante e ON e.id_estudiante=i.id_estudiante
            JOIN dbo.grupo g ON g.id_grupo=i.id_grupo
            JOIN dbo.actividad a ON a.id_actividad=g.id_actividad
            JOIN dbo.periodo p ON p.id_periodo=i.id_periodo
            LEFT JOIN dbo.categoria_actividad cat ON cat.id_categoria=a.id_categoria
            LEFT JOIN dbo.genero_catalogo gen ON gen.codigo=e.id_genero
            -- V20.30.2: una fila por inscripción; no elegir una nota arbitraria si hay duplicados.
            OUTER APPLY (SELECT COUNT(*) AS total,CASE WHEN COUNT(*)=1 THEN MAX(c0.calificacion) END AS calificacion,
                CASE WHEN COUNT(*)=1 THEN MAX(c0.faltas_manual) END AS faltas_manual FROM dbo.calificacion c0 WHERE c0.id_inscripcion=i.id_inscripcion) c
            LEFT JOIN dbo.sgcc_credito_evidencia ev ON ev.id_inscripcion=i.id_inscripcion
            LEFT JOIN dbo.sgcc_credito_extraescolar k ON k.id_credito=ev.id_credito
            ORDER BY i.id_inscripcion DESC
            """));
    }
}
