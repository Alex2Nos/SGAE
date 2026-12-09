/*
 * GUÍA SGCC UI13.39 | Servicio de Administración: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/administracion/ActualizacionBaseService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ActualizacionBaseService, adminId, prohibido, estado, aplicarInventarioV205, cuenta, columnaFalta.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/administracion/ActualizacionBaseService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ActualizacionBaseService, adminId, prohibido, estado, aplicarInventarioV205, cuenta, columnaFalta
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/administracion/ActualizacionBaseService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
/**
 * SGCC - ActualizacionBaseService | Service (reglas, casos de uso).
 * Módulo: administración; base configurada (SGCC_BD por defecto).
 * Implementa desde la app la actualización histórica V20.5 de inventario (el SQL separado ya no se distribuye),
 * para no depender de sqlcmd. Solo Administración, solo cuando lo pide (botón en Estado del sistema),
 * en una transacción, idempotente, sin borrar datos y con registro en auditoría.
 */
package sgcc.modulos.administracion;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;
import sgcc.modulos.inventario.EsquemaInventario;

@Service
public class ActualizacionBaseService {
    private final SqlRepository sql;
    private final EsquemaInventario esquema;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository sql, EsquemaInventario esquema.
    public ActualizacionBaseService(SqlRepository sql, EsquemaInventario esquema){this.sql=sql;this.esquema=esquema;}
    // GUÍA: Auxiliar de admin identificador: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s.
    private Integer adminId(HttpSession s){
        if(!"administrador".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n))return null;
        Integer ok=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N'Administrador'
            """,Integer.class,n.intValue());
        return ok!=null&&ok>0?n.intValue():null;
    }
    // GUÍA: Auxiliar de prohibido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private static ResponseEntity<?> prohibido(){return ResponseEntity.status(403).body(Map.of("mensaje","Se requiere sesión de Administrador del sistema."));}
    // GUÍA: Comprobación de estado. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: sgcc_plantel_destino, lugar, inventario_detalle. Llama a: queryForObject.
    // Entradas: HttpSession s.
    public ResponseEntity<?> estado(HttpSession s){
        if(adminId(s)==null)return prohibido();
        Map<String,Object> r=new LinkedHashMap<>();
        boolean ok=esquema.actualizado();
        r.put("pendientes",ok?List.of():List.of(Map.of("clave","inventario-v20-5",
            "titulo","Inventario V20.5",
            "detalle","Devoluciones parciales y faltantes, solicitudes de préstamo de docentes, «Genérico» en lugar de «Unisex» y tipos de artículo escritos por el usuario.")));
        // La actualización geográfica de V20.9 se instala en una copia revisada
        // mediante SQL transaccional. No se ejecuta DDL adicional desde la web.
        Integer v209=sql.queryForObject("""
            SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_plantel_destino',N'U') IS NOT NULL
                AND COL_LENGTH(N'dbo.lugar',N'ambito_espacio') IS NOT NULL
                AND COL_LENGTH(N'dbo.lugar',N'id_plantel_destino') IS NOT NULL
                    AND COL_LENGTH(N'dbo.lugar',N'entidad_federativa') IS NOT NULL
                    AND COL_LENGTH(N'dbo.lugar',N'municipio') IS NOT NULL
                    AND COL_LENGTH(N'dbo.lugar',N'institucion') IS NOT NULL
                    AND COL_LENGTH(N'dbo.lugar',N'enlace_mapa') IS NOT NULL
                AND COL_LENGTH(N'dbo.inventario_detalle',N'piezas_otro_detalle') IS NOT NULL
                THEN 1 ELSE 0 END
            """, Integer.class);
        if(v209==null || v209!=1){
            r.put("migracionesManuales",List.of(Map.of(
                "titulo","SGCC V20.9 — Sedes e inventario",
                "detalle","Primero respalda la base; ejecuta database/05_SEDES_EXTERNAS_V20_9_PRERREQUISITO.sql y database/11_LUGARES_EXTERNOS_V20_26.sql en una copia SGCC_QA y valida la estructura antes de usarla en la base oficial. Este cambio no se instala automáticamente desde el navegador.")));
        } else r.put("migracionesManuales",List.of());
        Integer v30=sgcc.modulos.sistema.HealthService.esquemaAcademicoCompleto(sql)?1:0;
        if(!Integer.valueOf(1).equals(v30)){
            @SuppressWarnings("unchecked") var previas=(List<Map<String,String>>)r.get("migracionesManuales");
            var pendientes=new java.util.ArrayList<Map<String,String>>(previas);
            pendientes.add(Map.of("titulo","SGCC V20.30.10 — Integridad académica","detalle","Ejecutar diagnóstico 32 y aplicar SQL único 31 en una copia restaurada. No ejecutar scripts históricos sobre la base principal."));
            r.put("migracionesManuales",pendientes);
        }
        r.put("actualizada",ok && v209!=null && v209==1 && Integer.valueOf(1).equals(v30));
        return ResponseEntity.ok(r);
    }

    /** Actualización histórica V20.5; no ejecutar sobre la base vigente sin verificar el esquema. */
    // GUÍA: Auxiliar de aplicar inventario v205: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: inventario_detalle, inventario_prestamo, inventario_articulo, empleado, inventario_devolucion, usuario, inventario_solicitud_prestamo, auditoria.
    // Entradas: HttpSession s, HttpServletRequest req.
    @Transactional
    public ResponseEntity<?> aplicarInventarioV205(HttpSession s, HttpServletRequest req){
        Integer yo=adminId(s);if(yo==null)return prohibido();
        if(esquema.actualizado())return ResponseEntity.ok(Map.of("mensaje","La base ya estaba actualizada. No se hizo ningún cambio."));
        Integer base=sql.queryForObject("""
            SELECT CASE WHEN OBJECT_ID(N'dbo.inventario_detalle',N'U') IS NOT NULL AND OBJECT_ID(N'dbo.inventario_prestamo',N'U') IS NOT NULL
                    AND OBJECT_ID(N'dbo.inventario_articulo',N'U') IS NOT NULL AND OBJECT_ID(N'dbo.empleado',N'U') IS NOT NULL THEN 1 ELSE 0 END
            """,Integer.class);
        if(base==null||base!=1)return ResponseEntity.status(409).body(Map.of("mensaje","Faltan tablas de inventario: aplica primero las migraciones 00 y 01."));
        // 1. Conjunto: quitar la restricción vieja (nombre generado), migrar «Unisex» y crear la nueva.
        for(String ck:sql.queryForList("""
              SELECT name FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N'dbo.inventario_detalle')
                AND definition LIKE N'%tipo_conjunto%Unisex%'""",String.class))
            sql.update("ALTER TABLE dbo.inventario_detalle DROP CONSTRAINT ["+ck.replace("]","]]")+"]");
        sql.update("UPDATE dbo.inventario_detalle SET tipo_conjunto=N'Genérico' WHERE tipo_conjunto=N'Unisex'");
        if(cuenta("SELECT COUNT(*) FROM sys.check_constraints WHERE name=N'CK_sgcc_inv_tipo_conjunto'")==0)
            sql.update("""
              ALTER TABLE dbo.inventario_detalle WITH CHECK ADD CONSTRAINT CK_sgcc_inv_tipo_conjunto
              CHECK (tipo_conjunto IS NULL OR tipo_conjunto IN (N'Masculino', N'Femenino', N'Genérico', N'Otro'))""");
        // 2. Tipo escrito por el usuario.
        if(columnaFalta("inventario_detalle","tipo_otro"))sql.update("ALTER TABLE dbo.inventario_detalle ADD tipo_otro NVARCHAR(60) NULL");
        // 3. Devoluciones parciales y faltantes.
        if(columnaFalta("inventario_prestamo","cantidad_devuelta"))
            sql.update("ALTER TABLE dbo.inventario_prestamo ADD cantidad_devuelta INT NOT NULL CONSTRAINT DF_sgcc_prestamo_devuelta DEFAULT (0)");
        if(columnaFalta("inventario_prestamo","cantidad_faltante"))
            sql.update("ALTER TABLE dbo.inventario_prestamo ADD cantidad_faltante INT NOT NULL CONSTRAINT DF_sgcc_prestamo_faltante DEFAULT (0)");
        sql.update("""
            UPDATE dbo.inventario_prestamo SET cantidad_devuelta=cantidad
            WHERE fecha_devolucion IS NOT NULL AND cantidad_devuelta=0 AND cantidad_faltante=0""");
        if(cuenta("SELECT COUNT(*) FROM sys.check_constraints WHERE name=N'CK_sgcc_prestamo_saldo'")==0)
            sql.update("""
              ALTER TABLE dbo.inventario_prestamo WITH CHECK ADD CONSTRAINT CK_sgcc_prestamo_saldo
              CHECK (cantidad_devuelta>=0 AND cantidad_faltante>=0 AND cantidad_devuelta+cantidad_faltante<=cantidad)""");
        if(cuenta("SELECT COUNT(*) FROM sys.objects WHERE object_id=OBJECT_ID(N'dbo.inventario_devolucion') AND type=N'U'")==0)
            sql.update("""
              CREATE TABLE dbo.inventario_devolucion(
                id_devolucion INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_sgcc_inventario_devolucion PRIMARY KEY,
                id_prestamo INT NOT NULL CONSTRAINT FK_sgcc_devolucion_prestamo REFERENCES dbo.inventario_prestamo(id_prestamo),
                cantidad_devuelta INT NOT NULL CONSTRAINT CK_sgcc_devolucion_cantidad CHECK (cantidad_devuelta>=0),
                cantidad_faltante INT NOT NULL CONSTRAINT CK_sgcc_devolucion_faltante CHECK (cantidad_faltante>=0),
                observaciones NVARCHAR(400) NULL,
                id_usuario INT NOT NULL CONSTRAINT FK_sgcc_devolucion_usuario REFERENCES dbo.usuario(id_usuario),
                id_movimiento INT NULL,
                fecha DATETIME2(0) NOT NULL CONSTRAINT DF_sgcc_devolucion_fecha DEFAULT (SYSDATETIME()),
                CONSTRAINT CK_sgcc_devolucion_algo CHECK (cantidad_devuelta+cantidad_faltante>=1))""");
        // 4. Solicitudes del docente.
        if(cuenta("SELECT COUNT(*) FROM sys.objects WHERE object_id=OBJECT_ID(N'dbo.inventario_solicitud_prestamo') AND type=N'U'")==0)
            sql.update("""
              CREATE TABLE dbo.inventario_solicitud_prestamo(
                id_solicitud INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_sgcc_inv_solicitud PRIMARY KEY,
                id_articulo INT NOT NULL CONSTRAINT FK_sgcc_inv_solicitud_articulo REFERENCES dbo.inventario_articulo(id_articulo),
                id_empleado INT NOT NULL CONSTRAINT FK_sgcc_inv_solicitud_empleado REFERENCES dbo.empleado(id_empleado),
                cantidad INT NOT NULL CONSTRAINT CK_sgcc_inv_solicitud_cantidad CHECK (cantidad>=1),
                fecha_prevista DATE NULL,
                motivo NVARCHAR(400) NULL,
                estado_solicitud NVARCHAR(20) NOT NULL CONSTRAINT DF_sgcc_inv_solicitud_estado DEFAULT (N'Pendiente')
                  CONSTRAINT CK_sgcc_inv_solicitud_estado CHECK (estado_solicitud IN (N'Pendiente',N'Autorizada',N'Rechazada',N'Cancelada')),
                respuesta NVARCHAR(400) NULL,
                id_prestamo INT NULL CONSTRAINT FK_sgcc_inv_solicitud_prestamo REFERENCES dbo.inventario_prestamo(id_prestamo),
                id_usuario_resuelve INT NULL CONSTRAINT FK_sgcc_inv_solicitud_resuelve REFERENCES dbo.usuario(id_usuario),
                fecha_solicitud DATETIME2(0) NOT NULL CONSTRAINT DF_sgcc_inv_solicitud_fecha DEFAULT (SYSDATETIME()),
                fecha_resolucion DATETIME2(0) NULL)""");
        if(cuenta("SELECT COUNT(*) FROM sys.indexes WHERE name=N'IX_sgcc_inv_solicitud_estado' AND object_id=OBJECT_ID(N'dbo.inventario_solicitud_prestamo')")==0)
            sql.update("CREATE INDEX IX_sgcc_inv_solicitud_estado ON dbo.inventario_solicitud_prestamo(estado_solicitud, fecha_solicitud)");
        sql.update("""
            INSERT INTO dbo.auditoria (id_usuario, accion_auditoria, tabla_afectada, id_registro_afectado, detalle, ip_origen, fecha)
            VALUES (?, N'ACTUALIZAR_BASE', N'inventario', N'V20.5', N'Actualización de inventario V20.5 aplicada desde Administración', ?, SYSDATETIME())
            """,yo,req==null?null:req.getRemoteAddr());
        esquema.marcarActualizado();
        return ResponseEntity.ok(Map.of("mensaje","Base de datos actualizada: inventario V20.5 listo (devoluciones parciales, faltantes y solicitudes)."));
    }
    // GUÍA: Auxiliar de cuenta: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForObject.
    // Entradas: String q.
    private int cuenta(String q){Integer n=sql.queryForObject(q,Integer.class);return n==null?0:n;}
    // GUÍA: Auxiliar de columna falta: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String tabla, String columna.
    private boolean columnaFalta(String tabla,String columna){
        return cuenta("SELECT CASE WHEN COL_LENGTH(N'dbo."+tabla+"', N'"+columna+"') IS NULL THEN 1 ELSE 0 END")==1;
    }
}
