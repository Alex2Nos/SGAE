// [BÁSICO] Código de Java / inventario que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/inventario/EsquemaInventario.java.md
package sgae.modulos.inventario;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Component;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase EsquemaInventario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Component
public class EsquemaInventario {
    // [BÁSICO] Prepara un valor llamado CONSULTA; se reutiliza en las instrucciones siguientes.
    public static final String CONSULTA = """
        SELECT CASE WHEN COL_LENGTH(N'dbo.inventario_prestamo', N'cantidad_devuelta') IS NOT NULL
                     AND COL_LENGTH(N'dbo.inventario_prestamo', N'cantidad_faltante') IS NOT NULL
                     AND COL_LENGTH(N'dbo.inventario_detalle', N'tipo_otro') IS NOT NULL
                     AND OBJECT_ID(N'dbo.inventario_devolucion', N'U') IS NOT NULL
                     AND OBJECT_ID(N'dbo.inventario_solicitud_prestamo', N'U') IS NOT NULL
                     AND EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = N'CK_sgcc_inv_tipo_conjunto')
                    THEN 1 ELSE 0 END
        """;
    // [BÁSICO] Prepara un valor llamado AVISO; se reutiliza en las instrucciones siguientes.
    public static final String AVISO = "Falta actualizar la base de datos del inventario (V20.5). "
        + "Pide a Administración que entre a Estado del sistema y pulse «Actualizar base de datos».";
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Prepara un valor llamado listo; se reutiliza en las instrucciones siguientes.
    private volatile boolean listo;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public EsquemaInventario(SqlRepository sql){this.sql=sql;}
    // [BÁSICO] Función/método actualizado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado actualizado; se reutiliza en las instrucciones siguientes.
    public boolean actualizado(){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(listo)return true;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
            Integer r=sql.queryForObject(CONSULTA,Integer.class);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            listo=r!=null&&r==1;
        }catch(RuntimeException e){listo=false;}
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return listo;
    }
    // [BÁSICO] Función/método piezasOtroActualizado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado piezasOtroActualizado; se reutiliza en las instrucciones siguientes.
    public boolean piezasOtroActualizado(){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Maneja errores o controla la finalización…
        try { Integer n=sql.queryForObject("SELECT CASE WHEN COL_LENGTH(N'dbo.inventario_detalle',N'piezas_otro_detalle') IS NOT NULL THEN 1 ELSE 0 END",Integer.class);return n!=null&&n==1; }
        catch(RuntimeException ex){return false;}
    }
    // [BÁSICO] Función/método marcarActualizado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public void marcarActualizado(){listo=true;}
}
