/*
 * GUÍA SGCC UI13.39 | Verificaciones de esquema de inventario. No confundir disponibilidad de tablas con habilitación del módulo; se conserva aunque inventario esté suspendido.
 * Ubicación: src/main/java/sgcc/modulos/inventario/EsquemaInventario.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: EsquemaInventario, actualizado, piezasOtroActualizado, marcarActualizado.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/EsquemaInventario.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: EsquemaInventario, actualizado, piezasOtroActualizado, marcarActualizado
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/EsquemaInventario.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
/**
 * SGCC - EsquemaInventario | Infraestructura.
 * Módulo: inventario. Comprueba si la base conectada dispone del esquema de inventario introducido en V20.5
 * El script V20.5 es histórico y no está en este paquete; revisar el esquema vigente de SGCC_BD y la operación autorizada de Administración.
 * Sin ella el inventario sigue funcionando con lo anterior (sin devoluciones parciales, faltantes ni solicitudes).
 */
package sgcc.modulos.inventario;

import org.springframework.stereotype.Component;
import sgcc.comun.persistencia.SqlRepository;

@Component
public class EsquemaInventario {
    public static final String CONSULTA = """
        SELECT CASE WHEN COL_LENGTH(N'dbo.inventario_prestamo', N'cantidad_devuelta') IS NOT NULL
                     AND COL_LENGTH(N'dbo.inventario_prestamo', N'cantidad_faltante') IS NOT NULL
                     AND COL_LENGTH(N'dbo.inventario_detalle', N'tipo_otro') IS NOT NULL
                     AND OBJECT_ID(N'dbo.inventario_devolucion', N'U') IS NOT NULL
                     AND OBJECT_ID(N'dbo.inventario_solicitud_prestamo', N'U') IS NOT NULL
                     AND EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = N'CK_sgcc_inv_tipo_conjunto')
                    THEN 1 ELSE 0 END
        """;
    public static final String AVISO = "Falta actualizar la base de datos del inventario (V20.5). "
        + "Pide a Administración que entre a Estado del sistema y pulse «Actualizar base de datos».";
    private final SqlRepository sql;
    private volatile boolean listo;
    public EsquemaInventario(SqlRepository sql){this.sql=sql;}
    /** Una vez actualizado ya no se vuelve a consultar. */
    // GUÍA: Auxiliar de actualizado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Llama a: queryForObject.
    public boolean actualizado(){
        if(listo)return true;
        try{
            Integer r=sql.queryForObject(CONSULTA,Integer.class);
            listo=r!=null&&r==1;
        }catch(RuntimeException e){listo=false;}
        return listo;
    }
    // GUÍA: Auxiliar de piezas otro actualizado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_detalle. Llama a: queryForObject.
    public boolean piezasOtroActualizado(){
        try { Integer n=sql.queryForObject("SELECT CASE WHEN COL_LENGTH(N'dbo.inventario_detalle',N'piezas_otro_detalle') IS NOT NULL THEN 1 ELSE 0 END",Integer.class);return n!=null&&n==1; }
        catch(RuntimeException ex){return false;}
    }
    public void marcarActualizado(){listo=true;}
}
