// [BÁSICO] Código de Java / reportes que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/reportes/ReporteDepartamentoService.java.md
package sgae.modulos.reportes;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase ReporteDepartamentoService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class ReporteDepartamentoService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public ReporteDepartamentoService(SqlRepository sql) { this.sql = sql; }
    // [BÁSICO] Función/método autorizado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado autorizado; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private boolean autorizado(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!"departamento".equals(s.getAttribute("role")) || !(s.getAttribute("userId") instanceof Number uid)) return false;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ok; se reutiliza en las instrucciones siguientes.
        Integer ok = sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
              AND r.nombre_rol=N'Jefe de Departamento'
            """, Integer.class, uid.intValue());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ok != null && ok > 0;
    }
    // [BÁSICO] Función/método prohibido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private ResponseEntity<?> prohibido() { return ResponseEntity.status(403).body(Map.of("mensaje", "Sesión de Jefatura requerida")); }

    // [BÁSICO] Función/método gruposClasificados: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> gruposClasificados(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!autorizado(s)) return prohibido();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado filas; se reutiliza en las instrucciones siguientes.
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
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(filas);
    }

    // [BÁSICO] Función/método datosReporte: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> datosReporte(HttpSession s) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!autorizado(s)) return prohibido();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
