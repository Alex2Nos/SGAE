// [BÁSICO] Código de Java / administracion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/administracion/ActualizacionBaseService.java.md
package sgae.modulos.administracion;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.inventario.EsquemaInventario;

// [BÁSICO] Clase ActualizacionBaseService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class ActualizacionBaseService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final EsquemaInventario esquema;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public ActualizacionBaseService(SqlRepository sql, EsquemaInventario esquema){this.sql=sql;this.esquema=esquema;}
    // [BÁSICO] Función/método adminId: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado adminId; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private Integer adminId(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!"administrador".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n))return null;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado ok; se reutiliza en las instrucciones siguientes.
        Integer ok=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=N'Administrador'
            """,Integer.class,n.intValue());
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ok!=null&&ok>0?n.intValue():null;
    }
    // [BÁSICO] Función/método prohibido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    private static ResponseEntity<?> prohibido(){return ResponseEntity.status(403).body(Map.of("mensaje","Se requiere sesión de Administrador del sistema."));}
    // [BÁSICO] Función/método estado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> estado(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(adminId(s)==null)return prohibido();
        // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        Map<String,Object> r=new LinkedHashMap<>();
        // [BÁSICO] Prepara un valor llamado ok; se reutiliza en las instrucciones siguientes.
        boolean ok=esquema.actualizado();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        r.put("pendientes",ok?List.of():List.of(Map.of("clave","inventario-v20-5",
            "titulo","Inventario V20.5",
            "detalle","Devoluciones parciales y faltantes, solicitudes de préstamo de docentes, «Genérico» en lugar de «Unisex» y tipos de artículo escritos por el usuario.")));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado v209; se reutiliza en las instrucciones siguientes.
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
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(v209==null || v209!=1){
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            r.put("migracionesManuales",List.of(Map.of(
                "titulo","SGAE V20.9 — Sedes e inventario",
                "detalle","Primero respalda la base; ejecuta database/05_SEDES_EXTERNAS_V20_9_PRERREQUISITO.sql y database/11_LUGARES_EXTERNOS_V20_26.sql en una copia SGCC_QA y valida la estructura antes de usarla en la base oficial. Este cambio no se instala automáticamente desde el navegador.")));
        } else r.put("migracionesManuales",List.of());
        // [BÁSICO] Prepara un valor llamado v30; se reutiliza en las instrucciones siguientes.
        Integer v30=sgae.modulos.sistema.HealthService.esquemaAcademicoCompleto(sql)?1:0;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!Integer.valueOf(1).equals(v30)){
            // [BÁSICO] Prepara un valor llamado previas; se reutiliza en las instrucciones siguientes.
            @SuppressWarnings("unchecked") var previas=(List<Map<String,String>>)r.get("migracionesManuales");
            // [BÁSICO] Prepara un valor llamado pendientes; se reutiliza en las instrucciones siguientes.
            var pendientes=new java.util.ArrayList<Map<String,String>>(previas);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            pendientes.add(Map.of("titulo","SGAE V20.30.10 — Integridad académica","detalle","Ejecutar diagnóstico 32 y aplicar SQL único 31 en una copia restaurada. No ejecutar scripts históricos sobre la base principal."));
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            r.put("migracionesManuales",pendientes);
        }
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        r.put("actualizada",ok && v209!=null && v209==1 && Integer.valueOf(1).equals(v30));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(r);
    }

    // [BÁSICO] Función/método aplicarInventarioV205: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> aplicarInventarioV205(HttpSession s, HttpServletRequest req){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado yo; se reutiliza en las instrucciones siguientes.
        Integer yo=adminId(s);if(yo==null)return prohibido();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(esquema.actualizado())return ResponseEntity.ok(Map.of("mensaje","La base ya estaba actualizada. No se hizo ningún cambio."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado base; se reutiliza en las instrucciones siguientes.
        Integer base=sql.queryForObject("""
            SELECT CASE WHEN OBJECT_ID(N'dbo.inventario_detalle',N'U') IS NOT NULL AND OBJECT_ID(N'dbo.inventario_prestamo',N'U') IS NOT NULL
                    AND OBJECT_ID(N'dbo.inventario_articulo',N'U') IS NOT NULL AND OBJECT_ID(N'dbo.empleado',N'U') IS NOT NULL THEN 1 ELSE 0 END
            """,Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(base==null||base!=1)return ResponseEntity.status(409).body(Map.of("mensaje","Faltan tablas de inventario: aplica primero las migraciones 00 y 01."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(String ck:sql.queryForList("""
              SELECT name FROM sys.check_constraints WHERE parent_object_id=OBJECT_ID(N'dbo.inventario_detalle')
                AND definition LIKE N'%tipo_conjunto%Unisex%'""",String.class))
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            sql.update("ALTER TABLE dbo.inventario_detalle DROP CONSTRAINT ["+ck.replace("]","]]")+"]");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("UPDATE dbo.inventario_detalle SET tipo_conjunto=N'Genérico' WHERE tipo_conjunto=N'Unisex'");
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cuenta("SELECT COUNT(*) FROM sys.check_constraints WHERE name=N'CK_sgcc_inv_tipo_conjunto'")==0)
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            sql.update("""
              ALTER TABLE dbo.inventario_detalle WITH CHECK ADD CONSTRAINT CK_sgcc_inv_tipo_conjunto
              CHECK (tipo_conjunto IS NULL OR tipo_conjunto IN (N'Masculino', N'Femenino', N'Genérico', N'Otro'))""");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(columnaFalta("inventario_detalle","tipo_otro"))sql.update("ALTER TABLE dbo.inventario_detalle ADD tipo_otro NVARCHAR(60) NULL");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(columnaFalta("inventario_prestamo","cantidad_devuelta"))
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            sql.update("ALTER TABLE dbo.inventario_prestamo ADD cantidad_devuelta INT NOT NULL CONSTRAINT DF_sgcc_prestamo_devuelta DEFAULT (0)");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(columnaFalta("inventario_prestamo","cantidad_faltante"))
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            sql.update("ALTER TABLE dbo.inventario_prestamo ADD cantidad_faltante INT NOT NULL CONSTRAINT DF_sgcc_prestamo_faltante DEFAULT (0)");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            UPDATE dbo.inventario_prestamo SET cantidad_devuelta=cantidad
            WHERE fecha_devolucion IS NOT NULL AND cantidad_devuelta=0 AND cantidad_faltante=0""");
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cuenta("SELECT COUNT(*) FROM sys.check_constraints WHERE name=N'CK_sgcc_prestamo_saldo'")==0)
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            sql.update("""
              ALTER TABLE dbo.inventario_prestamo WITH CHECK ADD CONSTRAINT CK_sgcc_prestamo_saldo
              CHECK (cantidad_devuelta>=0 AND cantidad_faltante>=0 AND cantidad_devuelta+cantidad_faltante<=cantidad)""");
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cuenta("SELECT COUNT(*) FROM sys.objects WHERE object_id=OBJECT_ID(N'dbo.inventario_devolucion') AND type=N'U'")==0)
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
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
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cuenta("SELECT COUNT(*) FROM sys.objects WHERE object_id=OBJECT_ID(N'dbo.inventario_solicitud_prestamo') AND type=N'U'")==0)
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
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
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cuenta("SELECT COUNT(*) FROM sys.indexes WHERE name=N'IX_sgcc_inv_solicitud_estado' AND object_id=OBJECT_ID(N'dbo.inventario_solicitud_prestamo')")==0)
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            sql.update("CREATE INDEX IX_sgcc_inv_solicitud_estado ON dbo.inventario_solicitud_prestamo(estado_solicitud, fecha_solicitud)");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
            INSERT INTO dbo.auditoria (id_usuario, accion_auditoria, tabla_afectada, id_registro_afectado, detalle, ip_origen, fecha)
            VALUES (?, N'ACTUALIZAR_BASE', N'inventario', N'V20.5', N'Actualización de inventario V20.5 aplicada desde Administración', ?, SYSDATETIME())
            """,yo,req==null?null:req.getRemoteAddr());
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        esquema.marcarActualizado();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Base de datos actualizada: inventario V20.5 listo (devoluciones parciales, faltantes y solicitudes)."));
    }
    // [BÁSICO] Función/método cuenta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSI…
    private int cuenta(String q){Integer n=sql.queryForObject(q,Integer.class);return n==null?0:n;}
    // [BÁSICO] Función/método columnaFalta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado columnaFalta; se reutiliza en las instrucciones siguientes.
    private boolean columnaFalta(String tabla,String columna){
        // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return cuenta("SELECT CASE WHEN COL_LENGTH(N'dbo."+tabla+"', N'"+columna+"') IS NULL THEN 1 ELSE 0 END")==1;
    }
}
