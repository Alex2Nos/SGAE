/*
 * GUÍA SGCC UI13.39 | Servicio de Inventario y préstamos: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/inventario/InventarioPrestamosService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: InventarioPrestamosService, v205, estado, clave, catalogoAbierto, valoresEscritos, opciones, unir, usuario.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/InventarioPrestamosService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: InventarioPrestamosService, v205, estado, clave, valoresEscritos, opciones, unir, usuario, cadena, entero, opcion, fecha, extraerDetalle, guardarDetalle, guardarDetalleV205, guardarDetalleAnterior, detalles, prestatarios (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: H09 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/inventario/InventarioPrestamosService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.inventario;

import jakarta.servlet.http.HttpSession;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.persistencia.SqlRepository;

/**
 * Control de vestuario, tableros de ajedrez y préstamos.
 * UI: /jefe.html -> /js/jefe.js -> InventarioPrestamosController -> este servicio -> SQL Server.
 * Referencia histórica V16; ese SQL ya no se distribuye. SGCC_BD se instala mediante el instalador completo; comprobar esquema antes de operar.
 */
@Service
public class InventarioPrestamosService {
    public static final Set<String> CAMPOS_DETALLE = Set.of(
        "tipo_articulo", "tipo_baile", "estilo_vestuario", "tipo_conjunto",
        "numero_piezas", "piezas_otro_detalle", "tipo_tablero", "detalle_variante", "tipo_otro",
        "tipo_baile_texto", "estilo_vestuario_texto", "tipo_tablero_texto");
    /** Opciones base; el usuario puede escribir otras (opción «Otro») y quedan disponibles en adelante. */
    public static final List<String> BAILES = List.of("Carnaval","Regional","Son jarocho (Veracruz)","Folclórico");
    public static final List<String> ESTILOS = List.of("Carnaval","Regional","Veracruz / Jarocho");
    public static final List<String> TABLEROS = List.of("Estándar","Escolar","Torneo","Magnético","Plegable","Electrónico");
    public static final List<String> CONJUNTOS = List.of("Masculino","Femenino","Genérico","Otro");
    private static final java.util.regex.Pattern TEXTO_CATALOGO =
        java.util.regex.Pattern.compile("^[\\p{L}\\p{M}0-9 ./()&-]{2,60}$");
    private final SqlRepository sql;
    private final EsquemaInventario esquema;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: SqlRepository sql, EsquemaInventario esquema.
    public InventarioPrestamosService(SqlRepository sql,EsquemaInventario esquema){this.sql=sql;this.esquema=esquema;}
    /** Sin la actualización V20.5 se usa lo anterior y no se lanzan errores 207. */
    // GUÍA: Auxiliar de v205: revisar la transformación de entradas y el resultado utilizado por el módulo.
    private boolean v205(){return esquema!=null&&esquema.actualizado();}
    // GUÍA: Comprobación de estado. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: HttpSession s.
    public ResponseEntity<?> estado(HttpSession s){
        usuario(s);
        boolean ok=v205();
        return ResponseEntity.ok(ok?Map.of("actualizado",true):Map.of("actualizado",false,"mensaje",EsquemaInventario.AVISO));
    }
    // GUÍA: Auxiliar de clave: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String s.
    private static String clave(String s){
        return java.text.Normalizer.normalize(s,java.text.Normalizer.Form.NFD)
            .replaceAll("\\p{M}","").toLowerCase(java.util.Locale.ROOT).trim();
    }
    /**
     * Valor de catálogo abierto: una opción base o un texto escrito por el usuario.
     * El texto se valida y, si ya existe con otra escritura (mayúsculas/acentos), se reutiliza el existente
     * para que no aparezcan secciones u opciones duplicadas.
     */
    // GUÍA: Auxiliar de catalogo abierto: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object valor, Object escrito, String campo, boolean requerido, List<String> base, String columna.
    String catalogoAbierto(Object valor,Object escrito,String campo,boolean requerido,List<String> base,String columna){
        String v=cadena(valor,60,campo,requerido);
        if(v==null)return null;
        if("Otro".equals(v)){
            String libre=cadena(escrito,60,campo+" (especifica cuál)",false);
            if(libre==null)throw new IllegalArgumentException(campo+": escribe cuál es en «Especifica»");
            v=libre;
        }
        v=v.replaceAll("\\s+"," ");
        for(String b:base)if(clave(b).equals(clave(v)))return b;
        if(!TEXTO_CATALOGO.matcher(v).matches()||v.chars().noneMatch(Character::isLetter))
            throw new IllegalArgumentException(campo+": usa de 2 a 60 letras, números o espacios");
        for(String existente:valoresEscritos(columna))if(clave(existente).equals(clave(v)))return existente;
        return v;
    }
    // GUÍA: Auxiliar de valores escritos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_detalle. Llama a: queryForObject, queryForList.
    // Entradas: String columna.
    private List<String> valoresEscritos(String columna){
        if(!Set.of("tipo_baile","estilo_vestuario","tipo_tablero","tipo_otro").contains(columna))return List.of();
        if("tipo_otro".equals(columna)&&Integer.valueOf(0).equals(sql.queryForObject("SELECT CASE WHEN COL_LENGTH(N'dbo.inventario_detalle',N'tipo_otro') IS NULL THEN 0 ELSE 1 END",Integer.class)))return List.of();
        return sql.queryForList("SELECT DISTINCT "+columna+" FROM dbo.inventario_detalle WHERE "+columna+" IS NOT NULL",String.class);
    }
    /** Opciones vigentes (base + escritas) para los formularios de Jefatura. */
    // GUÍA: Auxiliar de opciones: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession s.
    public ResponseEntity<?> opciones(HttpSession s){
        usuario(s);
        Map<String,Object> r=new LinkedHashMap<>();
        r.put("tipo_baile",unir(BAILES,valoresEscritos("tipo_baile")));
        r.put("estilo_vestuario",unir(ESTILOS,valoresEscritos("estilo_vestuario")));
        r.put("tipo_tablero",unir(TABLEROS,valoresEscritos("tipo_tablero")));
        r.put("tipo_conjunto",v205()?CONJUNTOS:List.of("Masculino","Femenino","Genérico"));
        r.put("tipo_otro",unir(List.of(),valoresEscritos("tipo_otro")));
        return ResponseEntity.ok(r);
    }
    // GUÍA: Auxiliar de unir: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: List<String> base, List<String> extra.
    private static List<String> unir(List<String> base,List<String> extra){
        List<String> salida=new java.util.ArrayList<>(base);
        for(String e:extra)if(e!=null&&!e.isBlank()&&salida.stream().noneMatch(x->clave(x).equals(clave(e)))&&!"Otro".equals(e))salida.add(e);
        return salida;
    }
    // GUÍA: Auxiliar de usuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession s.
    private int usuario(HttpSession s){
        if(!"departamento".equals(s.getAttribute("role")) ||
           !(s.getAttribute("userId") instanceof Number n))
            throw new SecurityException("Se requiere sesión de Jefe de Departamento");
        int id=n.intValue();
        Integer activo=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
            AND r.nombre_rol=N'Jefe de Departamento'
            """, Integer.class, id);
        if(activo==null||activo<1)throw new SecurityException("La cuenta no está autorizada");
        return id;
    }
    // GUÍA: Auxiliar de cadena: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object value, int max, String campo, boolean requerido.
    private static String cadena(Object value, int max, String campo, boolean requerido){
        String s=value==null?"":String.valueOf(value).trim();
        if(requerido&&s.isEmpty())throw new IllegalArgumentException("Falta "+campo);
        if(s.length()>max)throw new IllegalArgumentException(campo+": longitud máxima "+max);
        if(s.indexOf('\0')>=0)throw new IllegalArgumentException(campo+": contiene caracteres no permitidos");
        return s.isEmpty()?null:s;
    }
    // GUÍA: Auxiliar de entero: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: [0-9]+.
    // Entradas: Object value, String campo, int minimo, int maximo.
    private static int entero(Object value,String campo,int minimo,int maximo){
        if(value==null || !String.valueOf(value).matches("[0-9]+"))
            throw new IllegalArgumentException(campo+": introduce un número entero, sin decimales");
        int n;
        try{n=Integer.parseInt(String.valueOf(value));}
        catch(NumberFormatException e){throw new IllegalArgumentException(campo+": fuera de rango");}
        if(n<minimo||n>maximo)throw new IllegalArgumentException(campo+": permitido entre "+minimo+" y "+maximo);
        return n;
    }
    // GUÍA: Auxiliar de opcion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object value, String campo, boolean requerida, String[] opciones.
    private static String opcion(Object value,String campo,boolean requerida,String... opciones){
        String s=cadena(value,120,campo,requerida);
        if(s!=null && !Set.of(opciones).contains(s))throw new IllegalArgumentException(campo+": opción inválida");
        return s;
    }
    // GUÍA: Auxiliar de fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object valor, String campo.
    private static LocalDate fecha(Object valor,String campo){
        String s=cadena(valor,10,campo,false);
        if(s==null)return null;
        try{LocalDate d=LocalDate.parse(s);if(!d.toString().equals(s))throw new DateTimeParseException("Formato",s,0);return d;}
        catch(DateTimeParseException e){throw new IllegalArgumentException(campo+": usa AAAA-MM-DD");}
    }

    /** Valida primero; no permite datos de vestuario en un tablero y viceversa. */
    // GUÍA: Auxiliar de extraer detalle: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> entrada, boolean nuevo.
    public Map<String,Object> extraerDetalle(Map<String,Object> entrada,boolean nuevo){
        Map<String,Object> r=new LinkedHashMap<>();
        for(String key:CAMPOS_DETALLE)if(entrada.containsKey(key))r.put(key,entrada.get(key));
        if(!nuevo && r.isEmpty())return r;
        String tipo=opcion(r.get("tipo_articulo"),"Tipo de artículo",nuevo,
                "Vestuario de danza","Tablero de ajedrez","Otro");
        if(tipo==null)throw new IllegalArgumentException("Selecciona un tipo de artículo");
        String baile=null,estilo=null,conjunto=null,tablero=null,otro=null,detalle=cadena(r.get("detalle_variante"),150,"Detalle de la variante",false);
        Integer piezas=null;
        String piezasOtro=null;
        switch(tipo){
            case "Vestuario de danza" -> {
                baile=catalogoAbierto(r.get("tipo_baile"),r.get("tipo_baile_texto"),"Tipo de baile",true,BAILES,"tipo_baile");
                estilo=catalogoAbierto(r.get("estilo_vestuario"),r.get("estilo_vestuario_texto"),"Estilo de vestuario",true,ESTILOS,"estilo_vestuario");
                Object c=r.get("tipo_conjunto");
                if("Unisex".equals(c))c="Genérico"; // Valor anterior a V20.5.
                conjunto=opcion(c,"Conjunto",true,CONJUNTOS.toArray(String[]::new));
                if(!v205()){ // La restricción anterior de la base solo admite Masculino/Femenino/Unisex.
                    if("Otro".equals(conjunto))throw new IllegalArgumentException("Conjunto «Otro»: "+EsquemaInventario.AVISO);
                    if("Genérico".equals(conjunto))conjunto="Unisex";
                }
                piezas=entero(r.get("numero_piezas"),"Piezas del conjunto",1,2);
                if("Otro".equals(conjunto)){
                    if(!esquema.piezasOtroActualizado())throw new IllegalArgumentException("Conjunto Otro requiere la migración 04 de V20.9 para conservar la descripción de piezas.");
                    piezasOtro=cadena(r.get("piezas_otro_detalle"),250,"Descripción de piezas del conjunto Otro",true);
                    if(piezasOtro.chars().noneMatch(Character::isLetter))throw new IllegalArgumentException("Describe las piezas reales del conjunto Otro.");
                }
            }
            case "Tablero de ajedrez" -> tablero=catalogoAbierto(r.get("tipo_tablero"),r.get("tipo_tablero_texto"),"Tipo de tablero",true,TABLEROS,"tipo_tablero");
            default -> otro=v205()?catalogoAbierto(r.get("tipo_otro"),null,"¿Qué tipo de artículo es?",false,List.of(),"tipo_otro"):null;
        }
        Map<String,Object> limpio=new LinkedHashMap<>();
        limpio.put("tipo_articulo",tipo);limpio.put("tipo_baile",baile);
        limpio.put("estilo_vestuario",estilo);limpio.put("tipo_conjunto",conjunto);
        limpio.put("numero_piezas",piezas);limpio.put("piezas_otro_detalle",piezasOtro);limpio.put("tipo_tablero",tablero);
        limpio.put("detalle_variante",detalle);limpio.put("tipo_otro",otro);
        return limpio;
    }
    /** Debe ejecutarse en la misma transacción que INSERT/UPDATE del artículo. */
    // GUÍA: Operación de guardar detalle. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: inventario_detalle. Llama a: update.
    // Entradas: int id, Map<String, Object> detalle.
    public void guardarDetalle(int id,Map<String,Object> detalle){
        if(detalle==null||detalle.isEmpty())return;
        if(!v205()){guardarDetalleAnterior(id,detalle);return;}
        if(!esquema.piezasOtroActualizado()){guardarDetalleV205(id,detalle);return;}
        int n=sql.update("""
          UPDATE dbo.inventario_detalle SET tipo_articulo=?,tipo_baile=?,estilo_vestuario=?,
            tipo_conjunto=?,numero_piezas=?,tipo_tablero=?,detalle_variante=?,tipo_otro=?,piezas_otro_detalle=? WHERE id_articulo=?
        """,detalle.get("tipo_articulo"),detalle.get("tipo_baile"),detalle.get("estilo_vestuario"),
          detalle.get("tipo_conjunto"),detalle.get("numero_piezas"),detalle.get("tipo_tablero"),
          detalle.get("detalle_variante"),detalle.get("tipo_otro"),detalle.get("piezas_otro_detalle"),id);
        if(n==0)sql.update("""
           INSERT INTO dbo.inventario_detalle
            (id_articulo,tipo_articulo,tipo_baile,estilo_vestuario,tipo_conjunto,numero_piezas,tipo_tablero,detalle_variante,tipo_otro,piezas_otro_detalle)
           VALUES(?,?,?,?,?,?,?,?,?,?)
        """,id,detalle.get("tipo_articulo"),detalle.get("tipo_baile"),detalle.get("estilo_vestuario"),
          detalle.get("tipo_conjunto"),detalle.get("numero_piezas"),detalle.get("tipo_tablero"),detalle.get("detalle_variante"),
          detalle.get("tipo_otro"),detalle.get("piezas_otro_detalle"));
    }
    /** Compatible con bases que aplicaron V20.5 pero todavía no V20.9. */
    // GUÍA: Operación de guardar detalle v205. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: inventario_detalle. Llama a: update.
    // Entradas: int id, Map<String, Object> d.
    private void guardarDetalleV205(int id,Map<String,Object> d){
        int n=sql.update("""
          UPDATE dbo.inventario_detalle SET tipo_articulo=?,tipo_baile=?,estilo_vestuario=?,
            tipo_conjunto=?,numero_piezas=?,tipo_tablero=?,detalle_variante=?,tipo_otro=? WHERE id_articulo=?
        """,d.get("tipo_articulo"),d.get("tipo_baile"),d.get("estilo_vestuario"),d.get("tipo_conjunto"),
            d.get("numero_piezas"),d.get("tipo_tablero"),d.get("detalle_variante"),d.get("tipo_otro"),id);
        if(n==0)sql.update("""
           INSERT INTO dbo.inventario_detalle
            (id_articulo,tipo_articulo,tipo_baile,estilo_vestuario,tipo_conjunto,numero_piezas,tipo_tablero,detalle_variante,tipo_otro)
           VALUES(?,?,?,?,?,?,?,?,?)
        """,id,d.get("tipo_articulo"),d.get("tipo_baile"),d.get("estilo_vestuario"),
            d.get("tipo_conjunto"),d.get("numero_piezas"),d.get("tipo_tablero"),d.get("detalle_variante"),d.get("tipo_otro"));
    }
    // GUÍA: Operación de guardar detalle anterior. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: inventario_detalle. Llama a: update.
    // Entradas: int id, Map<String, Object> d.
    private void guardarDetalleAnterior(int id,Map<String,Object> d){
        int n=sql.update("""
          UPDATE dbo.inventario_detalle SET tipo_articulo=?,tipo_baile=?,estilo_vestuario=?,
            tipo_conjunto=?,numero_piezas=?,tipo_tablero=?,detalle_variante=? WHERE id_articulo=?
        """,d.get("tipo_articulo"),d.get("tipo_baile"),d.get("estilo_vestuario"),d.get("tipo_conjunto"),
          d.get("numero_piezas"),d.get("tipo_tablero"),d.get("detalle_variante"),id);
        if(n==0)sql.update("""
           INSERT INTO dbo.inventario_detalle
            (id_articulo,tipo_articulo,tipo_baile,estilo_vestuario,tipo_conjunto,numero_piezas,tipo_tablero,detalle_variante)
           VALUES(?,?,?,?,?,?,?,?)
        """,id,d.get("tipo_articulo"),d.get("tipo_baile"),d.get("estilo_vestuario"),d.get("tipo_conjunto"),
          d.get("numero_piezas"),d.get("tipo_tablero"),d.get("detalle_variante"));
    }
    // GUÍA: Auxiliar de detalles: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_detalle, inventario_prestamo. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> detalles(HttpSession s){
        usuario(s);
        if(!v205())return ResponseEntity.ok(sql.queryForList("""
         SELECT d.id_articulo,d.tipo_articulo,d.tipo_baile,d.estilo_vestuario,
                CASE WHEN d.tipo_conjunto=N'Unisex' THEN N'Genérico' ELSE d.tipo_conjunto END AS tipo_conjunto,
                d.numero_piezas,d.tipo_tablero,d.detalle_variante,CAST(NULL AS NVARCHAR(60)) AS tipo_otro,
                CAST(NULL AS NVARCHAR(250)) AS piezas_otro_detalle,
                COALESCE(p.prestadas,0) AS prestadas, 0 AS faltantes
         FROM dbo.inventario_detalle d
         LEFT JOIN (SELECT id_articulo,SUM(cantidad) AS prestadas FROM dbo.inventario_prestamo
                    WHERE fecha_devolucion IS NULL GROUP BY id_articulo) p ON p.id_articulo=d.id_articulo
         ORDER BY d.id_articulo DESC
        """));
        String piezaSQL=esquema.piezasOtroActualizado()?"d.piezas_otro_detalle":"CAST(NULL AS NVARCHAR(250)) AS piezas_otro_detalle";
        return ResponseEntity.ok(sql.queryForList("""
         SELECT d.id_articulo,d.tipo_articulo,d.tipo_baile,d.estilo_vestuario,d.tipo_conjunto,
                d.numero_piezas,d.tipo_tablero,d.detalle_variante,d.tipo_otro, %s,
                COALESCE(p.prestadas,0) AS prestadas, COALESCE(p.faltantes,0) AS faltantes
         FROM dbo.inventario_detalle d
         LEFT JOIN (SELECT id_articulo,
                       SUM(CASE WHEN fecha_devolucion IS NULL THEN cantidad-cantidad_devuelta-cantidad_faltante ELSE 0 END) AS prestadas,
                       SUM(cantidad_faltante) AS faltantes
                    FROM dbo.inventario_prestamo GROUP BY id_articulo) p ON p.id_articulo=d.id_articulo
         ORDER BY d.id_articulo DESC
        """.formatted(piezaSQL)));
    }
    /** Personal activo desde dbo.empleado; las bajas desaparecen del desplegable. */
    // GUÍA: Auxiliar de prestatarios: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: empleado, usuario. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> prestatarios(HttpSession s){
        usuario(s);
        return ResponseEntity.ok(sql.queryForList("""
            SELECT e.id_empleado,e.numero_empleado,
                   LTRIM(RTRIM(CONCAT(COALESCE(e.titulo,N''),N' ',e.nombres,N' ',
                       COALESCE(e.primerApellido,N''),N' ',COALESCE(e.segundoApellido,N'')))) AS nombre
            FROM dbo.empleado e
            LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            WHERE e.EstadoEmpleado=N'Activo'
              AND (e.id_usuario IS NULL OR u.usuario_activo=1)
            ORDER BY e.primerApellido,e.nombres
        """));
    }
    // GUÍA: Auxiliar de prestamos: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_prestamo, inventario_articulo, inventario_detalle. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> prestamos(HttpSession s){
        usuario(s);
        if(!v205())return ResponseEntity.ok(sql.queryForList("""
          SELECT p.id_prestamo AS id, p.id_articulo, a.nombre_articulo,
             d.tipo_articulo,d.tipo_tablero, p.cantidad,
             CASE WHEN p.fecha_devolucion IS NULL THEN 0 ELSE p.cantidad END AS cantidad_devuelta, 0 AS cantidad_faltante,
             CASE WHEN p.fecha_devolucion IS NULL THEN p.cantidad ELSE 0 END AS pendiente,
             p.prestatario, p.numero_control,p.id_empleado,
             CONVERT(char(10),p.fecha_prestamo,23) AS fecha_prestamo,
             CONVERT(char(10),p.fecha_prevista,23) AS fecha_prevista,
             CONVERT(char(10),p.fecha_devolucion,23) AS fecha_devolucion,
             DATEDIFF(DAY,p.fecha_prestamo,COALESCE(p.fecha_devolucion,CONVERT(date,GETDATE()))) AS dias_transcurridos,
             CASE WHEN p.fecha_devolucion IS NULL AND p.fecha_prevista IS NOT NULL
                  AND p.fecha_prevista < CONVERT(date,GETDATE())
                  THEN DATEDIFF(DAY,p.fecha_prevista,CONVERT(date,GETDATE())) ELSE 0 END AS dias_retraso,
             CASE WHEN p.fecha_devolucion IS NULL THEN N'Prestado' ELSE N'Devuelto' END AS estado,
             p.observaciones
          FROM dbo.inventario_prestamo p JOIN dbo.inventario_articulo a ON a.id_articulo=p.id_articulo
          LEFT JOIN dbo.inventario_detalle d ON d.id_articulo=a.id_articulo
          ORDER BY p.id_prestamo DESC
        """));
        return ResponseEntity.ok(sql.queryForList("""
          SELECT p.id_prestamo AS id, p.id_articulo, a.nombre_articulo,
             d.tipo_articulo,d.tipo_tablero,d.tipo_otro, p.cantidad, p.cantidad_devuelta, p.cantidad_faltante,
             p.cantidad-p.cantidad_devuelta-p.cantidad_faltante AS pendiente,
             p.prestatario, p.numero_control,p.id_empleado,
             CONVERT(char(10),p.fecha_prestamo,23) AS fecha_prestamo,
             CONVERT(char(10),p.fecha_prevista,23) AS fecha_prevista,
             CONVERT(char(10),p.fecha_devolucion,23) AS fecha_devolucion,
             DATEDIFF(DAY,p.fecha_prestamo,COALESCE(p.fecha_devolucion,CONVERT(date,GETDATE()))) AS dias_transcurridos,
             CASE WHEN p.fecha_devolucion IS NULL AND p.fecha_prevista IS NOT NULL
                  AND p.fecha_prevista < CONVERT(date,GETDATE())
                  THEN DATEDIFF(DAY,p.fecha_prevista,CONVERT(date,GETDATE())) ELSE 0 END AS dias_retraso,
             CASE WHEN p.fecha_devolucion IS NULL AND p.cantidad_devuelta+p.cantidad_faltante>0 THEN N'Devolución parcial'
                  WHEN p.fecha_devolucion IS NULL THEN N'Prestado'
                  WHEN p.cantidad_faltante>0 THEN N'Cerrado con faltante' ELSE N'Devuelto' END AS estado,
             p.observaciones
          FROM dbo.inventario_prestamo p JOIN dbo.inventario_articulo a ON a.id_articulo=p.id_articulo
          LEFT JOIN dbo.inventario_detalle d ON d.id_articulo=a.id_articulo
          ORDER BY p.id_prestamo DESC
        """));
    }
    // GUÍA: Auxiliar de prestar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> prestar(Map<String,Object> body,HttpSession s){
        int usuario=usuario(s);
        if(body==null)throw new IllegalArgumentException("Faltan datos del préstamo");
        int articulo=entero(body.get("id_articulo"),"Artículo",1,Integer.MAX_VALUE);
        int cantidad=entero(body.get("cantidad"),"Cantidad",1,1000000);
        int empleado=entero(body.get("id_empleado"),"Personal seleccionado",1,Integer.MAX_VALUE);
        LocalDate prevista=fecha(body.get("fecha_prevista"),"Fecha prevista de devolución");
        String observaciones=cadena(body.get("observaciones"),400,"Observaciones",false);
        Number id=registrarPrestamo(usuario,articulo,cantidad,empleado,prevista,observaciones);
        return ResponseEntity.status(201).body(Map.of("mensaje","Préstamo registrado y existencias descontadas","id",id));
    }
    /** Descuenta existencias y deja el préstamo y su movimiento de salida. Usado por el registro directo y por solicitudes autorizadas. */
    // GUÍA: Operación de registrar prestamo. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tablas SQL citadas: empleado, usuario, inventario_articulo, inventario_movimiento, inventario_prestamo, auditoria. Llama a: query, update, queryForObject.
    // Entradas: int usuario, int articulo, int cantidad, int empleado, LocalDate prevista, String observaciones.
    Number registrarPrestamo(int usuario,int articulo,int cantidad,int empleado,LocalDate prevista,String observaciones){
        String prestatario=sql.query("""
            SELECT LTRIM(RTRIM(CONCAT(COALESCE(e.titulo,N''),N' ',e.nombres,N' ',
                     COALESCE(e.primerApellido,N''),N' ',COALESCE(e.segundoApellido,N''))))
            FROM dbo.empleado e LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            WHERE e.id_empleado=? AND e.EstadoEmpleado=N'Activo'
                  AND (e.id_usuario IS NULL OR u.usuario_activo=1)
        """,rs->rs.next()?rs.getString(1):null,empleado);
        if(prestatario==null)throw new IllegalArgumentException("El personal ya no está activo. Actualiza la lista.");
        String matricula=null; // Los préstamos institucionales se vinculan a empleados, no a matrículas.
        LocalDate hoy=LocalDate.now(java.time.ZoneId.of("America/Cancun"));
        if(prevista!=null && (prevista.isBefore(hoy)||prevista.isAfter(hoy.plusYears(2))))
            throw new IllegalArgumentException("La fecha prevista debe ser hoy o posterior (máximo dos años)");
        int changed=sql.update("""
          UPDATE dbo.inventario_articulo SET existencia=existencia-?
          WHERE id_articulo=? AND articulo_activo=1 AND existencia=FLOOR(existencia) AND existencia>=?
        """, cantidad,articulo,cantidad);
        if(changed!=1){
            Number disponible=sql.query("SELECT existencia FROM dbo.inventario_articulo WHERE id_articulo=? AND articulo_activo=1",
                rs->rs.next()?rs.getBigDecimal(1):null,articulo);
            throw new IllegalArgumentException(disponible==null?"El artículo no está activo"
                :"Solo hay "+disponible.intValue()+" disponible(s); no se pueden prestar "+cantidad);
        }
        Number mov=sql.queryForObject("""
          SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
          INSERT INTO dbo.inventario_movimiento(id_articulo,tipo_movimiento,cantidad,motivo,id_usuario)
          OUTPUT INSERTED.id_movimiento INTO @nuevos VALUES(?,N'Salida',?,?,?);
          SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """,Number.class,articulo,cantidad,"Préstamo a "+prestatario,usuario);
        Number id=sql.queryForObject("""
          SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
          INSERT INTO dbo.inventario_prestamo
            (id_articulo,cantidad,prestatario,numero_control,fecha_prevista,observaciones,id_usuario_presta,id_movimiento_salida,id_empleado)
          OUTPUT INSERTED.id_prestamo INTO @nuevos VALUES(?,?,?,?,?,?,?,?,?);
          SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """,Number.class,articulo,cantidad,prestatario,matricula,prevista,observaciones,usuario,mov,empleado);
        sql.update("INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,?,?,?,?)",
            usuario,"PRESTAMO_INVENTARIO","inventario_prestamo",String.valueOf(id),"Artículo " + articulo + "; cantidad " + cantidad);
        return id;
    }
    /**
     * Devolución de una parte o de todo lo pendiente. Lo que no regresa se puede registrar como faltante:
     * no vuelve a existencias y el préstamo se cierra cuando devuelto + faltante = prestado.
     * Sin cuerpo (versiones anteriores) se devuelve todo lo pendiente.
     */
    // GUÍA: Auxiliar de devolver: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> devolver(int id,Map<String,Object> body,HttpSession s){
        return devolverInterno(id,body,s,false);
    }
    // Solo invocado desde SolicitudDevolucionService dentro de su transacción.
    // GUÍA: Auxiliar de devolver desde solicitud: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método.
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> devolverDesdeSolicitud(int id,Map<String,Object> body,HttpSession s){
        return devolverInterno(id,body,s,true);
    }
    // GUÍA: Auxiliar de devolver interno: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_prestamo, inventario_articulo, inventario_movimiento, inventario_devolucion, auditoria, inventario_solicitud_devolucion. Llama a: query, update, queryForObject.
    // Entradas: int id, Map<String, Object> body, HttpSession s, boolean desdeSolicitud.
    private ResponseEntity<?> devolverInterno(int id,Map<String,Object> body,HttpSession s,boolean desdeSolicitud){
        int usuario=usuario(s);
        if(!v205())return devolverTodoAnterior(id,body,usuario);
        Map<String,Object> p=sql.query("""
           SELECT id_articulo,cantidad-cantidad_devuelta-cantidad_faltante FROM dbo.inventario_prestamo WITH (UPDLOCK, ROWLOCK)
           WHERE id_prestamo=? AND fecha_devolucion IS NULL
        """,rs->{if(!rs.next())return null;return Map.of("articulo",rs.getInt(1),"pendiente",rs.getInt(2));},id);
        if(p==null)return ResponseEntity.status(409).body(Map.of("mensaje","El préstamo no existe o ya se cerró"));
        int articulo=(Integer)p.get("articulo"),pendiente=(Integer)p.get("pendiente");
        boolean sinCuerpo=body==null||(!body.containsKey("cantidad")&&!body.containsKey("faltante"));
        int devuelve=sinCuerpo?pendiente:entero(body.getOrDefault("cantidad","0"),"Unidades devueltas",0,1000000);
        int faltante=sinCuerpo?0:entero(body.getOrDefault("faltante","0"),"Unidades faltantes",0,1000000);
        String observaciones=body==null?null:cadena(body.get("observaciones"),400,"Observaciones",false);
        if(devuelve+faltante<1)throw new IllegalArgumentException("Indica cuántas unidades regresan o faltan (al menos 1)");
        if(devuelve+faltante>pendiente)throw new IllegalArgumentException(
            "Solo quedan "+pendiente+" unidad(es) pendientes; devueltas + faltantes no puede ser mayor");
        if(faltante>0&&observaciones==null)throw new IllegalArgumentException("Explica el faltante en Observaciones");
        boolean cierra=devuelve+faltante==pendiente;
        int marcado=sql.update("""
            UPDATE dbo.inventario_prestamo SET cantidad_devuelta=cantidad_devuelta+?,cantidad_faltante=cantidad_faltante+?,
              fecha_devolucion=CASE WHEN ? = 1 THEN CONVERT(date,GETDATE()) ELSE fecha_devolucion END,
              id_usuario_recibe=?
            WHERE id_prestamo=? AND fecha_devolucion IS NULL AND cantidad-cantidad_devuelta-cantidad_faltante>=?
        """,devuelve,faltante,cierra?1:0,usuario,id,devuelve+faltante);
        if(marcado!=1)throw new IllegalStateException("La devolución ya fue procesada; actualiza la pantalla");
        Number mov=null;
        if(devuelve>0){
            int cambiado=sql.update("UPDATE dbo.inventario_articulo SET existencia=existencia+? WHERE id_articulo=?",devuelve,articulo);
            if(cambiado!=1)throw new IllegalStateException("Artículo de préstamo no encontrado");
            mov=sql.queryForObject("""
              SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
              INSERT INTO dbo.inventario_movimiento(id_articulo,tipo_movimiento,cantidad,motivo,id_usuario)
              OUTPUT INSERTED.id_movimiento INTO @nuevos VALUES(?,N'Entrada',?,?,?);
              SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Number.class,articulo,devuelve,(cierra?"Devolución del préstamo #":"Devolución parcial del préstamo #")+id,usuario);
            sql.update("UPDATE dbo.inventario_prestamo SET id_movimiento_entrada=? WHERE id_prestamo=?",mov,id);
        }
        sql.update("""
          INSERT INTO dbo.inventario_devolucion(id_prestamo,cantidad_devuelta,cantidad_faltante,observaciones,id_usuario,id_movimiento)
          VALUES(?,?,?,?,?,?)
        """,id,devuelve,faltante,observaciones,usuario,mov);
        sql.update("INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,?,?,?,?)",
            usuario,faltante>0?"FALTANTE_INVENTARIO":"DEVOLUCION_INVENTARIO","inventario_prestamo",String.valueOf(id),
            "Artículo "+articulo+"; devueltas "+devuelve+"; faltantes "+faltante);
        int resta=pendiente-devuelve-faltante;
        // La devolución directa cambia el saldo; cancelar la solicitud anterior sin fingir recepción.
        // La ruta de confirmación cierra su propia solicitud y no pasa por esta rama.
        int solicitudesCanceladas=0;
        if(!desdeSolicitud && Integer.valueOf(1).equals(sql.queryForObject(
            "SELECT CASE WHEN OBJECT_ID(N'dbo.inventario_solicitud_devolucion',N'U') IS NOT NULL THEN 1 ELSE 0 END",Integer.class))) {
            solicitudesCanceladas=sql.update("""
                UPDATE dbo.inventario_solicitud_devolucion SET estado_solicitud=N'Cancelada',
                    respuesta=N'Saldo modificado por devolución directa de Jefatura; solicita nuevamente si quedan unidades.',
                    id_usuario_resuelve=?,fecha_resolucion=SYSDATETIME()
                WHERE id_prestamo=? AND estado_solicitud=N'Pendiente'
                """,usuario,id);
        }
        String mensaje=cierra
            ?(faltante>0?"Préstamo cerrado con "+faltante+" unidad(es) faltante(s).":"Devolución completa. Existencias reintegradas.")
            :"Devolución parcial registrada. Quedan "+resta+" unidad(es) por devolver.";
        if(solicitudesCanceladas>0)mensaje+=" Solicitud pendiente cancelada por cambio de saldo; no genera otra entrada de inventario.";
        return ResponseEntity.ok(Map.of("mensaje",mensaje,"pendiente",resta));
    }

    /** Antes de V20.5 solo existe la devolución completa. */
    // GUÍA: Auxiliar de devolver todo anterior: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_prestamo, inventario_articulo, inventario_movimiento, auditoria. Llama a: query, update, queryForObject.
    // Entradas: int id, Map<String, Object> body, int usuario.
    private ResponseEntity<?> devolverTodoAnterior(int id,Map<String,Object> body,int usuario){
        Map<String,Object> p=sql.query("""
           SELECT id_articulo,cantidad FROM dbo.inventario_prestamo WITH (UPDLOCK, ROWLOCK)
           WHERE id_prestamo=? AND fecha_devolucion IS NULL
        """,rs->{if(!rs.next())return null;return Map.of("articulo",rs.getInt(1),"cantidad",rs.getInt(2));},id);
        if(p==null)return ResponseEntity.status(409).body(Map.of("mensaje","El préstamo no existe o ya fue devuelto"));
        int cantidad=(Integer)p.get("cantidad"),articulo=(Integer)p.get("articulo");
        if(body!=null&&(body.containsKey("cantidad")||body.containsKey("faltante"))){
            String c=String.valueOf(body.getOrDefault("cantidad","")).trim(),f=String.valueOf(body.getOrDefault("faltante","0")).trim();
            if(!c.equals(String.valueOf(cantidad))||!(f.isEmpty()||f.equals("0")))
                return ResponseEntity.status(409).body(Map.of("mensaje","Por ahora solo se puede devolver todo ("+cantidad+"). "
                    +"Para devoluciones parciales o faltantes: "+EsquemaInventario.AVISO));
        }
        if(sql.update("UPDATE dbo.inventario_prestamo SET fecha_devolucion=CONVERT(date,GETDATE()),id_usuario_recibe=? WHERE id_prestamo=? AND fecha_devolucion IS NULL",usuario,id)!=1)
            throw new IllegalStateException("La devolución ya fue procesada");
        sql.update("UPDATE dbo.inventario_articulo SET existencia=existencia+? WHERE id_articulo=?",cantidad,articulo);
        Number mov=sql.queryForObject("""
          SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
          INSERT INTO dbo.inventario_movimiento(id_articulo,tipo_movimiento,cantidad,motivo,id_usuario)
          OUTPUT INSERTED.id_movimiento INTO @nuevos VALUES(?,N'Entrada',?,?,?);
          SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """,Number.class,articulo,cantidad,"Devolución del préstamo #"+id,usuario);
        sql.update("UPDATE dbo.inventario_prestamo SET id_movimiento_entrada=? WHERE id_prestamo=?",mov,id);
        sql.update("INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,?,?,?,?)",
            usuario,"DEVOLUCION_INVENTARIO","inventario_prestamo",String.valueOf(id),"Artículo "+articulo+"; cantidad "+cantidad);
        return ResponseEntity.ok(Map.of("mensaje","Devolución confirmada. Existencias reintegradas.","pendiente",0));
    }

    /* ── Solicitudes de préstamo hechas por el docente ───────────────────── */
    // GUÍA: Auxiliar de solicitudes: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: inventario_solicitud_prestamo, inventario_articulo, empleado. Llama a: queryForList.
    // Entradas: HttpSession s.
    public ResponseEntity<?> solicitudes(HttpSession s){
        usuario(s);
        if(!v205())return ResponseEntity.status(503).body(Map.of("mensaje",EsquemaInventario.AVISO));
        return ResponseEntity.ok(sql.queryForList("""
          SELECT so.id_solicitud AS id, so.id_articulo, a.nombre_articulo, a.unidad, a.existencia,
                 so.id_empleado, LTRIM(RTRIM(CONCAT(COALESCE(e.titulo,N''),N' ',e.nombres,N' ',COALESCE(e.primerApellido,N'')))) AS docente,
                 so.cantidad, CONVERT(char(10),so.fecha_prevista,23) AS fecha_prevista, so.motivo,
                 so.estado_solicitud, so.respuesta, so.id_prestamo,
                 CONVERT(char(16),so.fecha_solicitud,120) AS fecha_solicitud
          FROM dbo.inventario_solicitud_prestamo so
          JOIN dbo.inventario_articulo a ON a.id_articulo=so.id_articulo
          JOIN dbo.empleado e ON e.id_empleado=so.id_empleado
          ORDER BY CASE WHEN so.estado_solicitud=N'Pendiente' THEN 0 ELSE 1 END, so.id_solicitud DESC
        """));
    }
    // GUÍA: Operación de autorizar solicitud. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: inventario_solicitud_prestamo.
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> autorizarSolicitud(int id,Map<String,Object> body,HttpSession s){
        int usuario=usuario(s);
        if(!v205())return ResponseEntity.status(409).body(Map.of("mensaje",EsquemaInventario.AVISO));
        Map<String,Object> so=sql.query("""
          SELECT id_articulo,id_empleado,cantidad,fecha_prevista,motivo FROM dbo.inventario_solicitud_prestamo WITH (UPDLOCK, ROWLOCK)
          WHERE id_solicitud=? AND estado_solicitud=N'Pendiente'
        """,rs->{if(!rs.next())return null;Map<String,Object> m=new LinkedHashMap<>();
            m.put("articulo",rs.getInt(1));m.put("empleado",rs.getInt(2));m.put("cantidad",rs.getInt(3));
            java.sql.Date f=rs.getDate(4);m.put("prevista",f==null?null:f.toLocalDate());m.put("motivo",rs.getString(5));return m;},id);
        if(so==null)return ResponseEntity.status(409).body(Map.of("mensaje","La solicitud ya fue atendida o no existe"));
        int solicitada=(Integer)so.get("cantidad");
        int cantidad=body==null||body.get("cantidad")==null||String.valueOf(body.get("cantidad")).isBlank()
            ?solicitada:entero(body.get("cantidad"),"Cantidad autorizada",1,solicitada);
        LocalDate prevista=(LocalDate)so.get("prevista");
        if(prevista!=null&&prevista.isBefore(LocalDate.now(java.time.ZoneId.of("America/Cancun"))))prevista=null;
        Number prestamo=registrarPrestamo(usuario,(Integer)so.get("articulo"),cantidad,(Integer)so.get("empleado"),prevista,
            "Solicitud #"+id+(so.get("motivo")==null?"":" · "+so.get("motivo")));
        String respuesta=body==null?null:cadena(body.get("respuesta"),400,"Respuesta",false);
        if(cantidad<solicitada&&respuesta==null)respuesta="Se autorizaron "+cantidad+" de "+solicitada+" unidad(es).";
        sql.update("""
          UPDATE dbo.inventario_solicitud_prestamo SET estado_solicitud=N'Autorizada',id_prestamo=?,respuesta=?,
                 id_usuario_resuelve=?,fecha_resolucion=SYSDATETIME() WHERE id_solicitud=?
        """,prestamo,respuesta,usuario,id);
        return ResponseEntity.ok(Map.of("mensaje","Solicitud autorizada: préstamo registrado por "+cantidad+" unidad(es)."));
    }
    // GUÍA: Operación de rechazar solicitud. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: inventario_solicitud_prestamo.
    // Entradas: int id, Map<String, Object> body, HttpSession s.
    @Transactional
    public ResponseEntity<?> rechazarSolicitud(int id,Map<String,Object> body,HttpSession s){
        int usuario=usuario(s);
        if(!v205())return ResponseEntity.status(409).body(Map.of("mensaje",EsquemaInventario.AVISO));
        String respuesta=cadena(body==null?null:body.get("respuesta"),400,"Motivo del rechazo",true);
        int n=sql.update("""
          UPDATE dbo.inventario_solicitud_prestamo SET estado_solicitud=N'Rechazada',respuesta=?,
                 id_usuario_resuelve=?,fecha_resolucion=SYSDATETIME()
          WHERE id_solicitud=? AND estado_solicitud=N'Pendiente'
        """,respuesta,usuario,id);
        if(n!=1)return ResponseEntity.status(409).body(Map.of("mensaje","La solicitud ya fue atendida o no existe"));
        return ResponseEntity.ok(Map.of("mensaje","Solicitud rechazada. El docente verá el motivo."));
    }
}
