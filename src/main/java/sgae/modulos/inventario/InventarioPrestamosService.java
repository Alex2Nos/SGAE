// [BÁSICO] Código de Java / inventario que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/inventario/InventarioPrestamosService.java.md
package sgae.modulos.inventario;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalDate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.format.DateTimeParseException;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.persistencia.SqlRepository;

// [BÁSICO] Clase InventarioPrestamosService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class InventarioPrestamosService {
    // [BÁSICO] Prepara un valor llamado CAMPOS_DETALLE; se reutiliza en las instrucciones siguientes.
    public static final Set<String> CAMPOS_DETALLE = Set.of(
        "tipo_articulo", "tipo_baile", "estilo_vestuario", "tipo_conjunto",
        "numero_piezas", "piezas_otro_detalle", "tipo_tablero", "detalle_variante", "tipo_otro",
        "tipo_baile_texto", "estilo_vestuario_texto", "tipo_tablero_texto");
    // [BÁSICO] Prepara un valor llamado BAILES; se reutiliza en las instrucciones siguientes.
    public static final List<String> BAILES = List.of("Carnaval","Regional","Son jarocho (Veracruz)","Folclórico");
    // [BÁSICO] Prepara un valor llamado ESTILOS; se reutiliza en las instrucciones siguientes.
    public static final List<String> ESTILOS = List.of("Carnaval","Regional","Veracruz / Jarocho");
    // [BÁSICO] Prepara un valor llamado TABLEROS; se reutiliza en las instrucciones siguientes.
    public static final List<String> TABLEROS = List.of("Estándar","Escolar","Torneo","Magnético","Plegable","Electrónico");
    // [BÁSICO] Prepara un valor llamado CONJUNTOS; se reutiliza en las instrucciones siguientes.
    public static final List<String> CONJUNTOS = List.of("Masculino","Femenino","Genérico","Otro");
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final java.util.regex.Pattern TEXTO_CATALOGO =
        java.util.regex.Pattern.compile("^[\\p{L}\\p{M}0-9 ./()&-]{2,60}$");
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SqlRepository sql;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final EsquemaInventario esquema;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public InventarioPrestamosService(SqlRepository sql,EsquemaInventario esquema){this.sql=sql;this.esquema=esquema;}
    // [BÁSICO] Función/método v205: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado v205; se reutiliza en las instrucciones siguientes.
    private boolean v205(){return esquema!=null&&esquema.actualizado();}
    // [BÁSICO] Función/método estado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> estado(HttpSession s){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        usuario(s);
        // [BÁSICO] Prepara un valor llamado ok; se reutiliza en las instrucciones siguientes.
        boolean ok=v205();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(ok?Map.of("actualizado",true):Map.of("actualizado",false,"mensaje",EsquemaInventario.AVISO));
    }
    // [BÁSICO] Función/método clave: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado clave; se reutiliza en las instrucciones siguientes.
    private static String clave(String s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return java.text.Normalizer.normalize(s,java.text.Normalizer.Form.NFD)
            .replaceAll("\\p{M}","").toLowerCase(java.util.Locale.ROOT).trim();
    }
    // [BÁSICO] Función/método catalogoAbierto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado catalogoAbierto; se reutiliza en las instrucciones siguientes.
    String catalogoAbierto(Object valor,Object escrito,String campo,boolean requerido,List<String> base,String columna){
        // [BÁSICO] Prepara un valor llamado v; se reutiliza en las instrucciones siguientes.
        String v=cadena(valor,60,campo,requerido);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(v==null)return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("Otro".equals(v)){
            // [BÁSICO] Prepara un valor llamado libre; se reutiliza en las instrucciones siguientes.
            String libre=cadena(escrito,60,campo+" (especifica cuál)",false);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(libre==null)throw new IllegalArgumentException(campo+": escribe cuál es en «Especifica»");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            v=libre;
        }
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        v=v.replaceAll("\\s+"," ");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(String b:base)if(clave(b).equals(clave(v)))return b;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!TEXTO_CATALOGO.matcher(v).matches()||v.chars().noneMatch(Character::isLetter))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo+": usa de 2 a 60 letras, números o espacios");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(String existente:valoresEscritos(columna))if(clave(existente).equals(clave(v)))return existente;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return v;
    }
    // [BÁSICO] Función/método valoresEscritos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado valoresEscritos; se reutiliza en las instrucciones siguientes.
    private List<String> valoresEscritos(String columna){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!Set.of("tipo_baile","estilo_vestuario","tipo_tablero","tipo_otro").contains(columna))return List.of();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if("tipo_otro".equals(columna)&&Integer.valueOf(0).equals(sql.queryForObject("SELECT CASE WHEN COL_LENGTH(N'dbo.inventario_detalle',N'tipo_otro') IS NULL THEN 0 ELSE 1 END",Integer.class)))return List.of();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Devuelve el resultado al código que llamó…
        return sql.queryForList("SELECT DISTINCT "+columna+" FROM dbo.inventario_detalle WHERE "+columna+" IS NOT NULL",String.class);
    }
    // [BÁSICO] Función/método opciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> opciones(HttpSession s){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        usuario(s);
        // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        Map<String,Object> r=new LinkedHashMap<>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        r.put("tipo_baile",unir(BAILES,valoresEscritos("tipo_baile")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        r.put("estilo_vestuario",unir(ESTILOS,valoresEscritos("estilo_vestuario")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        r.put("tipo_tablero",unir(TABLEROS,valoresEscritos("tipo_tablero")));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        r.put("tipo_conjunto",v205()?CONJUNTOS:List.of("Masculino","Femenino","Genérico"));
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        r.put("tipo_otro",unir(List.of(),valoresEscritos("tipo_otro")));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(r);
    }
    // [BÁSICO] Función/método unir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado unir; se reutiliza en las instrucciones siguientes.
    private static List<String> unir(List<String> base,List<String> extra){
        // [BÁSICO] Prepara un valor llamado salida; se reutiliza en las instrucciones siguientes.
        List<String> salida=new java.util.ArrayList<>(base);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        for(String e:extra)if(e!=null&&!e.isBlank()&&salida.stream().noneMatch(x->clave(x).equals(clave(e)))&&!"Otro".equals(e))salida.add(e);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return salida;
    }
    // [BÁSICO] Función/método usuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private int usuario(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!"departamento".equals(s.getAttribute("role")) ||
           !(s.getAttribute("userId") instanceof Number n))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new SecurityException("Se requiere sesión de Jefe de Departamento");
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        int id=n.intValue();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado activo; se reutiliza en las instrucciones siguientes.
        Integer activo=sql.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1
            AND r.nombre_rol=N'Jefe de Departamento'
            """, Integer.class, id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(activo==null||activo<1)throw new SecurityException("La cuenta no está autorizada");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return id;
    }
    // [BÁSICO] Función/método cadena: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado cadena; se reutiliza en las instrucciones siguientes.
    private static String cadena(Object value, int max, String campo, boolean requerido){
        // [BÁSICO] Prepara un valor llamado s; se reutiliza en las instrucciones siguientes.
        String s=value==null?"":String.valueOf(value).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(requerido&&s.isEmpty())throw new IllegalArgumentException("Falta "+campo);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(s.length()>max)throw new IllegalArgumentException(campo+": longitud máxima "+max);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(s.indexOf('\0')>=0)throw new IllegalArgumentException(campo+": contiene caracteres no permitidos");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return s.isEmpty()?null:s;
    }
    // [BÁSICO] Función/método entero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado entero; se reutiliza en las instrucciones siguientes.
    private static int entero(Object value,String campo,int minimo,int maximo){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(value==null || !String.valueOf(value).matches("[0-9]+"))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(campo+": introduce un número entero, sin decimales");
        // [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        try{n=Integer.parseInt(String.valueOf(value));}
        catch(NumberFormatException e){throw new IllegalArgumentException(campo+": fuera de rango");}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(n<minimo||n>maximo)throw new IllegalArgumentException(campo+": permitido entre "+minimo+" y "+maximo);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n;
    }
    // [BÁSICO] Función/método opcion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado opcion; se reutiliza en las instrucciones siguientes.
    private static String opcion(Object value,String campo,boolean requerida,String... opciones){
        // [BÁSICO] Prepara un valor llamado s; se reutiliza en las instrucciones siguientes.
        String s=cadena(value,120,campo,requerida);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(s!=null && !Set.of(opciones).contains(s))throw new IllegalArgumentException(campo+": opción inválida");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return s;
    }
    // [BÁSICO] Función/método fecha: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado fecha; se reutiliza en las instrucciones siguientes.
    private static LocalDate fecha(Object valor,String campo){
        // [BÁSICO] Prepara un valor llamado s; se reutiliza en las instrucciones siguientes.
        String s=cadena(valor,10,campo,false);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(s==null)return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        try{LocalDate d=LocalDate.parse(s);if(!d.toString().equals(s))throw new DateTimeParseException("Formato",s,0);return d;}
        catch(DateTimeParseException e){throw new IllegalArgumentException(campo+": usa AAAA-MM-DD");}
    }

    // [BÁSICO] Función/método extraerDetalle: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado extraerDetalle; se reutiliza en las instrucciones siguientes.
    public Map<String,Object> extraerDetalle(Map<String,Object> entrada,boolean nuevo){
        // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
        Map<String,Object> r=new LinkedHashMap<>();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(String key:CAMPOS_DETALLE)if(entrada.containsKey(key))r.put(key,entrada.get(key));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!nuevo && r.isEmpty())return r;
        // [BÁSICO] Prepara un valor llamado tipo; se reutiliza en las instrucciones siguientes.
        String tipo=opcion(r.get("tipo_articulo"),"Tipo de artículo",nuevo,
                "Vestuario de danza","Tablero de ajedrez","Otro");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(tipo==null)throw new IllegalArgumentException("Selecciona un tipo de artículo");
        // [BÁSICO] Prepara un valor llamado baile; se reutiliza en las instrucciones siguientes.
        String baile=null,estilo=null,conjunto=null,tablero=null,otro=null,detalle=cadena(r.get("detalle_variante"),150,"Detalle de la variante",false);
        // [BÁSICO] Prepara un valor llamado piezas; se reutiliza en las instrucciones siguientes.
        Integer piezas=null;
        // [BÁSICO] Prepara un valor llamado piezasOtro; se reutiliza en las instrucciones siguientes.
        String piezasOtro=null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        switch(tipo){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "Vestuario de danza" -> {
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                baile=catalogoAbierto(r.get("tipo_baile"),r.get("tipo_baile_texto"),"Tipo de baile",true,BAILES,"tipo_baile");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                estilo=catalogoAbierto(r.get("estilo_vestuario"),r.get("estilo_vestuario_texto"),"Estilo de vestuario",true,ESTILOS,"estilo_vestuario");
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                Object c=r.get("tipo_conjunto");
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if("Unisex".equals(c))c="Genérico";  
                // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                conjunto=opcion(c,"Conjunto",true,CONJUNTOS.toArray(String[]::new));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(!v205()){  
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if("Otro".equals(conjunto))throw new IllegalArgumentException("Conjunto «Otro»: "+EsquemaInventario.AVISO);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                    if("Genérico".equals(conjunto))conjunto="Unisex";
                }
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                piezas=entero(r.get("numero_piezas"),"Piezas del conjunto",1,2);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if("Otro".equals(conjunto)){
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if(!esquema.piezasOtroActualizado())throw new IllegalArgumentException("Conjunto Otro requiere la migración 04 de V20.9 para conservar la descripción de piezas.");
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    piezasOtro=cadena(r.get("piezas_otro_detalle"),250,"Descripción de piezas del conjunto Otro",true);
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if(piezasOtro.chars().noneMatch(Character::isLetter))throw new IllegalArgumentException("Describe las piezas reales del conjunto Otro.");
                }
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "Tablero de ajedrez" -> tablero=catalogoAbierto(r.get("tipo_tablero"),r.get("tipo_tablero_texto"),"Tipo de tablero",true,TABLEROS,"tipo_tablero");
            // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
            default -> otro=v205()?catalogoAbierto(r.get("tipo_otro"),null,"¿Qué tipo de artículo es?",false,List.of(),"tipo_otro"):null;
        }
        // [BÁSICO] Prepara un valor llamado limpio; se reutiliza en las instrucciones siguientes.
        Map<String,Object> limpio=new LinkedHashMap<>();
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        limpio.put("tipo_articulo",tipo);limpio.put("tipo_baile",baile);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        limpio.put("estilo_vestuario",estilo);limpio.put("tipo_conjunto",conjunto);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        limpio.put("numero_piezas",piezas);limpio.put("piezas_otro_detalle",piezasOtro);limpio.put("tipo_tablero",tablero);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        limpio.put("detalle_variante",detalle);limpio.put("tipo_otro",otro);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return limpio;
    }
    // [BÁSICO] Función/método guardarDetalle: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado guardarDetalle; se reutiliza en las instrucciones siguientes.
    public void guardarDetalle(int id,Map<String,Object> detalle){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(detalle==null||detalle.isEmpty())return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!v205()){guardarDetalleAnterior(id,detalle);return;}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!esquema.piezasOtroActualizado()){guardarDetalleV205(id,detalle);return;}
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
          UPDATE dbo.inventario_detalle SET tipo_articulo=?,tipo_baile=?,estilo_vestuario=?,
            tipo_conjunto=?,numero_piezas=?,tipo_tablero=?,detalle_variante=?,tipo_otro=?,piezas_otro_detalle=? WHERE id_articulo=?
        """,detalle.get("tipo_articulo"),detalle.get("tipo_baile"),detalle.get("estilo_vestuario"),
          detalle.get("tipo_conjunto"),detalle.get("numero_piezas"),detalle.get("tipo_tablero"),
          detalle.get("detalle_variante"),detalle.get("tipo_otro"),detalle.get("piezas_otro_detalle"),id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(n==0)sql.update("""
           INSERT INTO dbo.inventario_detalle
            (id_articulo,tipo_articulo,tipo_baile,estilo_vestuario,tipo_conjunto,numero_piezas,tipo_tablero,detalle_variante,tipo_otro,piezas_otro_detalle)
           VALUES(?,?,?,?,?,?,?,?,?,?)
        """,id,detalle.get("tipo_articulo"),detalle.get("tipo_baile"),detalle.get("estilo_vestuario"),
          detalle.get("tipo_conjunto"),detalle.get("numero_piezas"),detalle.get("tipo_tablero"),detalle.get("detalle_variante"),
          detalle.get("tipo_otro"),detalle.get("piezas_otro_detalle"));
    }
    // [BÁSICO] Función/método guardarDetalleV205: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado guardarDetalleV205; se reutiliza en las instrucciones siguientes.
    private void guardarDetalleV205(int id,Map<String,Object> d){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
          UPDATE dbo.inventario_detalle SET tipo_articulo=?,tipo_baile=?,estilo_vestuario=?,
            tipo_conjunto=?,numero_piezas=?,tipo_tablero=?,detalle_variante=?,tipo_otro=? WHERE id_articulo=?
        """,d.get("tipo_articulo"),d.get("tipo_baile"),d.get("estilo_vestuario"),d.get("tipo_conjunto"),
            d.get("numero_piezas"),d.get("tipo_tablero"),d.get("detalle_variante"),d.get("tipo_otro"),id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(n==0)sql.update("""
           INSERT INTO dbo.inventario_detalle
            (id_articulo,tipo_articulo,tipo_baile,estilo_vestuario,tipo_conjunto,numero_piezas,tipo_tablero,detalle_variante,tipo_otro)
           VALUES(?,?,?,?,?,?,?,?,?)
        """,id,d.get("tipo_articulo"),d.get("tipo_baile"),d.get("estilo_vestuario"),
            d.get("tipo_conjunto"),d.get("numero_piezas"),d.get("tipo_tablero"),d.get("detalle_variante"),d.get("tipo_otro"));
    }
    // [BÁSICO] Función/método guardarDetalleAnterior: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado guardarDetalleAnterior; se reutiliza en las instrucciones siguientes.
    private void guardarDetalleAnterior(int id,Map<String,Object> d){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
          UPDATE dbo.inventario_detalle SET tipo_articulo=?,tipo_baile=?,estilo_vestuario=?,
            tipo_conjunto=?,numero_piezas=?,tipo_tablero=?,detalle_variante=? WHERE id_articulo=?
        """,d.get("tipo_articulo"),d.get("tipo_baile"),d.get("estilo_vestuario"),d.get("tipo_conjunto"),
          d.get("numero_piezas"),d.get("tipo_tablero"),d.get("detalle_variante"),id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(n==0)sql.update("""
           INSERT INTO dbo.inventario_detalle
            (id_articulo,tipo_articulo,tipo_baile,estilo_vestuario,tipo_conjunto,numero_piezas,tipo_tablero,detalle_variante)
           VALUES(?,?,?,?,?,?,?,?)
        """,id,d.get("tipo_articulo"),d.get("tipo_baile"),d.get("estilo_vestuario"),d.get("tipo_conjunto"),
          d.get("numero_piezas"),d.get("tipo_tablero"),d.get("detalle_variante"));
    }
    // [BÁSICO] Función/método detalles: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> detalles(HttpSession s){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        usuario(s);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
        // [BÁSICO] Prepara un valor llamado piezaSQL; se reutiliza en las instrucciones siguientes.
        String piezaSQL=esquema.piezasOtroActualizado()?"d.piezas_otro_detalle":"CAST(NULL AS NVARCHAR(250)) AS piezas_otro_detalle";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
    // [BÁSICO] Función/método prestatarios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> prestatarios(HttpSession s){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        usuario(s);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
    // [BÁSICO] Función/método prestamos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> prestamos(HttpSession s){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        usuario(s);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
    // [BÁSICO] Función/método prestar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> prestar(Map<String,Object> body,HttpSession s){
        // [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes.
        int usuario=usuario(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(body==null)throw new IllegalArgumentException("Faltan datos del préstamo");
        // [BÁSICO] Prepara un valor llamado articulo; se reutiliza en las instrucciones siguientes.
        int articulo=entero(body.get("id_articulo"),"Artículo",1,Integer.MAX_VALUE);
        // [BÁSICO] Prepara un valor llamado cantidad; se reutiliza en las instrucciones siguientes.
        int cantidad=entero(body.get("cantidad"),"Cantidad",1,1000000);
        // [BÁSICO] Prepara un valor llamado empleado; se reutiliza en las instrucciones siguientes.
        int empleado=entero(body.get("id_empleado"),"Personal seleccionado",1,Integer.MAX_VALUE);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate prevista=fecha(body.get("fecha_prevista"),"Fecha prevista de devolución");
        // [BÁSICO] Prepara un valor llamado observaciones; se reutiliza en las instrucciones siguientes.
        String observaciones=cadena(body.get("observaciones"),400,"Observaciones",false);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Number id=registrarPrestamo(usuario,articulo,cantidad,empleado,prevista,observaciones);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.status(201).body(Map.of("mensaje","Préstamo registrado y existencias descontadas","id",id));
    }
    // [BÁSICO] Función/método registrarPrestamo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado registrarPrestamo; se reutiliza en las instrucciones siguientes.
    Number registrarPrestamo(int usuario,int articulo,int cantidad,int empleado,LocalDate prevista,String observaciones){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado prestatario; se reutiliza en las instrucciones siguientes.
        String prestatario=sql.query("""
            SELECT LTRIM(RTRIM(CONCAT(COALESCE(e.titulo,N''),N' ',e.nombres,N' ',
                     COALESCE(e.primerApellido,N''),N' ',COALESCE(e.segundoApellido,N''))))
            FROM dbo.empleado e LEFT JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            WHERE e.id_empleado=? AND e.EstadoEmpleado=N'Activo'
                  AND (e.id_usuario IS NULL OR u.usuario_activo=1)
        """,rs->rs.next()?rs.getString(1):null,empleado);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(prestatario==null)throw new IllegalArgumentException("El personal ya no está activo. Actualiza la lista.");
        // [BÁSICO] Prepara un valor llamado matricula; se reutiliza en las instrucciones siguientes.
        String matricula=null;  
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate hoy=LocalDate.now(java.time.ZoneId.of("America/Cancun"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(prevista!=null && (prevista.isBefore(hoy)||prevista.isAfter(hoy.plusYears(2))))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException("La fecha prevista debe ser hoy o posterior (máximo dos años)");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado changed; se reutiliza en las instrucciones siguientes.
        int changed=sql.update("""
          UPDATE dbo.inventario_articulo SET existencia=existencia-?
          WHERE id_articulo=? AND articulo_activo=1 AND existencia=FLOOR(existencia) AND existencia>=?
        """, cantidad,articulo,cantidad);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(changed!=1){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            Number disponible=sql.query("SELECT existencia FROM dbo.inventario_articulo WHERE id_articulo=? AND articulo_activo=1",
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                rs->rs.next()?rs.getBigDecimal(1):null,articulo);
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalArgumentException(disponible==null?"El artículo no está activo"
                :"Solo hay "+disponible.intValue()+" disponible(s); no se pueden prestar "+cantidad);
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        Number mov=sql.queryForObject("""
          SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
          INSERT INTO dbo.inventario_movimiento(id_articulo,tipo_movimiento,cantidad,motivo,id_usuario)
          OUTPUT INSERTED.id_movimiento INTO @nuevos VALUES(?,N'Salida',?,?,?);
          SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """,Number.class,articulo,cantidad,"Préstamo a "+prestatario,usuario);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        Number id=sql.queryForObject("""
          SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
          INSERT INTO dbo.inventario_prestamo
            (id_articulo,cantidad,prestatario,numero_control,fecha_prevista,observaciones,id_usuario_presta,id_movimiento_salida,id_empleado)
          OUTPUT INSERTED.id_prestamo INTO @nuevos VALUES(?,?,?,?,?,?,?,?,?);
          SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """,Number.class,articulo,cantidad,prestatario,matricula,prevista,observaciones,usuario,mov,empleado);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,?,?,?,?)",
            usuario,"PRESTAMO_INVENTARIO","inventario_prestamo",String.valueOf(id),"Artículo " + articulo + "; cantidad " + cantidad);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return id;
    }
    // [BÁSICO] Función/método devolver: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> devolver(int id,Map<String,Object> body,HttpSession s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return devolverInterno(id,body,s,false);
    }
    // [BÁSICO] Función/método devolverDesdeSolicitud: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> devolverDesdeSolicitud(int id,Map<String,Object> body,HttpSession s){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return devolverInterno(id,body,s,true);
    }
    // [BÁSICO] Función/método devolverInterno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado devolverInterno; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, …
    private ResponseEntity<?> devolverInterno(int id,Map<String,Object> body,HttpSession s,boolean desdeSolicitud){
        // [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes.
        int usuario=usuario(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!v205())return devolverTodoAnterior(id,body,usuario);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado p; se reutiliza en las instrucciones siguientes.
        Map<String,Object> p=sql.query("""
           SELECT id_articulo,cantidad-cantidad_devuelta-cantidad_faltante FROM dbo.inventario_prestamo WITH (UPDLOCK, ROWLOCK)
           WHERE id_prestamo=? AND fecha_devolucion IS NULL
        """,rs->{if(!rs.next())return null;return Map.of("articulo",rs.getInt(1),"pendiente",rs.getInt(2));},id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(p==null)return ResponseEntity.status(409).body(Map.of("mensaje","El préstamo no existe o ya se cerró"));
        // [BÁSICO] Prepara un valor llamado articulo; se reutiliza en las instrucciones siguientes.
        int articulo=(Integer)p.get("articulo"),pendiente=(Integer)p.get("pendiente");
        // [BÁSICO] Prepara un valor llamado sinCuerpo; se reutiliza en las instrucciones siguientes.
        boolean sinCuerpo=body==null||(!body.containsKey("cantidad")&&!body.containsKey("faltante"));
        // [BÁSICO] Prepara un valor llamado devuelve; se reutiliza en las instrucciones siguientes.
        int devuelve=sinCuerpo?pendiente:entero(body.getOrDefault("cantidad","0"),"Unidades devueltas",0,1000000);
        // [BÁSICO] Prepara un valor llamado faltante; se reutiliza en las instrucciones siguientes.
        int faltante=sinCuerpo?0:entero(body.getOrDefault("faltante","0"),"Unidades faltantes",0,1000000);
        // [BÁSICO] Prepara un valor llamado observaciones; se reutiliza en las instrucciones siguientes.
        String observaciones=body==null?null:cadena(body.get("observaciones"),400,"Observaciones",false);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(devuelve+faltante<1)throw new IllegalArgumentException("Indica cuántas unidades regresan o faltan (al menos 1)");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(devuelve+faltante>pendiente)throw new IllegalArgumentException(
            "Solo quedan "+pendiente+" unidad(es) pendientes; devueltas + faltantes no puede ser mayor");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(faltante>0&&observaciones==null)throw new IllegalArgumentException("Explica el faltante en Observaciones");
        // [BÁSICO] Prepara un valor llamado cierra; se reutiliza en las instrucciones siguientes.
        boolean cierra=devuelve+faltante==pendiente;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado marcado; se reutiliza en las instrucciones siguientes.
        int marcado=sql.update("""
            UPDATE dbo.inventario_prestamo SET cantidad_devuelta=cantidad_devuelta+?,cantidad_faltante=cantidad_faltante+?,
              fecha_devolucion=CASE WHEN ? = 1 THEN CONVERT(date,GETDATE()) ELSE fecha_devolucion END,
              id_usuario_recibe=?
            WHERE id_prestamo=? AND fecha_devolucion IS NULL AND cantidad-cantidad_devuelta-cantidad_faltante>=?
        """,devuelve,faltante,cierra?1:0,usuario,id,devuelve+faltante);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(marcado!=1)throw new IllegalStateException("La devolución ya fue procesada; actualiza la pantalla");
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Number mov=null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(devuelve>0){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado cambiado; se reu…
            int cambiado=sql.update("UPDATE dbo.inventario_articulo SET existencia=existencia+? WHERE id_articulo=?",devuelve,articulo);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(cambiado!=1)throw new IllegalStateException("Artículo de préstamo no encontrado");
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            mov=sql.queryForObject("""
              SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
              INSERT INTO dbo.inventario_movimiento(id_articulo,tipo_movimiento,cantidad,motivo,id_usuario)
              OUTPUT INSERTED.id_movimiento INTO @nuevos VALUES(?,N'Entrada',?,?,?);
              SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
            """,Number.class,articulo,devuelve,(cierra?"Devolución del préstamo #":"Devolución parcial del préstamo #")+id,usuario);
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            sql.update("UPDATE dbo.inventario_prestamo SET id_movimiento_entrada=? WHERE id_prestamo=?",mov,id);
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
          INSERT INTO dbo.inventario_devolucion(id_prestamo,cantidad_devuelta,cantidad_faltante,observaciones,id_usuario,id_movimiento)
          VALUES(?,?,?,?,?,?)
        """,id,devuelve,faltante,observaciones,usuario,mov);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,?,?,?,?)",
            usuario,faltante>0?"FALTANTE_INVENTARIO":"DEVOLUCION_INVENTARIO","inventario_prestamo",String.valueOf(id),
            "Artículo "+articulo+"; devueltas "+devuelve+"; faltantes "+faltante);
        // [BÁSICO] Prepara un valor llamado resta; se reutiliza en las instrucciones siguientes.
        int resta=pendiente-devuelve-faltante;
        // [BÁSICO] Prepara un valor llamado solicitudesCanceladas; se reutiliza en las instrucciones siguientes.
        int solicitudesCanceladas=0;
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!desdeSolicitud && Integer.valueOf(1).equals(sql.queryForObject(
            "SELECT CASE WHEN OBJECT_ID(N'dbo.inventario_solicitud_devolucion',N'U') IS NOT NULL THEN 1 ELSE 0 END",Integer.class))) {
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            solicitudesCanceladas=sql.update("""
                UPDATE dbo.inventario_solicitud_devolucion SET estado_solicitud=N'Cancelada',
                    respuesta=N'Saldo modificado por devolución directa de Jefatura; solicita nuevamente si quedan unidades.',
                    id_usuario_resuelve=?,fecha_resolucion=SYSDATETIME()
                WHERE id_prestamo=? AND estado_solicitud=N'Pendiente'
                """,usuario,id);
        }
        // [BÁSICO] Prepara un valor llamado mensaje; se reutiliza en las instrucciones siguientes.
        String mensaje=cierra
            ?(faltante>0?"Préstamo cerrado con "+faltante+" unidad(es) faltante(s).":"Devolución completa. Existencias reintegradas.")
            :"Devolución parcial registrada. Quedan "+resta+" unidad(es) por devolver.";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(solicitudesCanceladas>0)mensaje+=" Solicitud pendiente cancelada por cambio de saldo; no genera otra entrada de inventario.";
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje",mensaje,"pendiente",resta));
    }

    // [BÁSICO] Función/método devolverTodoAnterior: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado devolverTodoAnterior; se reutiliza en las instrucciones siguientes.
    private ResponseEntity<?> devolverTodoAnterior(int id,Map<String,Object> body,int usuario){
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado p; se reutiliza en las instrucciones siguientes.
        Map<String,Object> p=sql.query("""
           SELECT id_articulo,cantidad FROM dbo.inventario_prestamo WITH (UPDLOCK, ROWLOCK)
           WHERE id_prestamo=? AND fecha_devolucion IS NULL
        """,rs->{if(!rs.next())return null;return Map.of("articulo",rs.getInt(1),"cantidad",rs.getInt(2));},id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(p==null)return ResponseEntity.status(409).body(Map.of("mensaje","El préstamo no existe o ya fue devuelto"));
        // [BÁSICO] Prepara un valor llamado cantidad; se reutiliza en las instrucciones siguientes.
        int cantidad=(Integer)p.get("cantidad"),articulo=(Integer)p.get("articulo");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(body!=null&&(body.containsKey("cantidad")||body.containsKey("faltante"))){
            // [BÁSICO] Prepara un valor llamado c; se reutiliza en las instrucciones siguientes.
            String c=String.valueOf(body.getOrDefault("cantidad","")).trim(),f=String.valueOf(body.getOrDefault("faltante","0")).trim();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(!c.equals(String.valueOf(cantidad))||!(f.isEmpty()||f.equals("0")))
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(409).body(Map.of("mensaje","Por ahora solo se puede devolver todo ("+cantidad+"). "
                    +"Para devoluciones parciales o faltantes: "+EsquemaInventario.AVISO));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(sql.update("UPDATE dbo.inventario_prestamo SET fecha_devolucion=CONVERT(date,GETDATE()),id_usuario_recibe=? WHERE id_prestamo=? AND fecha_devolucion IS NULL",usuario,id)!=1)
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new IllegalStateException("La devolución ya fue procesada");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("UPDATE dbo.inventario_articulo SET existencia=existencia+? WHERE id_articulo=?",cantidad,articulo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        Number mov=sql.queryForObject("""
          SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos TABLE(id int);
          INSERT INTO dbo.inventario_movimiento(id_articulo,tipo_movimiento,cantidad,motivo,id_usuario)
          OUTPUT INSERTED.id_movimiento INTO @nuevos VALUES(?,N'Entrada',?,?,?);
          SELECT id FROM @nuevos; SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;
        """,Number.class,articulo,cantidad,"Devolución del préstamo #"+id,usuario);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("UPDATE dbo.inventario_prestamo SET id_movimiento_entrada=? WHERE id_prestamo=?",mov,id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        sql.update("INSERT INTO dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle) VALUES(?,?,?,?,?)",
            usuario,"DEVOLUCION_INVENTARIO","inventario_prestamo",String.valueOf(id),"Artículo "+articulo+"; cantidad "+cantidad);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Devolución confirmada. Existencias reintegradas.","pendiente",0));
    }

    // [BÁSICO] Función/método solicitudes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> solicitudes(HttpSession s){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        usuario(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!v205())return ResponseEntity.status(503).body(Map.of("mensaje",EsquemaInventario.AVISO));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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
    // [BÁSICO] Función/método autorizarSolicitud: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> autorizarSolicitud(int id,Map<String,Object> body,HttpSession s){
        // [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes.
        int usuario=usuario(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!v205())return ResponseEntity.status(409).body(Map.of("mensaje",EsquemaInventario.AVISO));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado so; se reutiliza en las instrucciones siguientes.
        Map<String,Object> so=sql.query("""
          SELECT id_articulo,id_empleado,cantidad,fecha_prevista,motivo FROM dbo.inventario_solicitud_prestamo WITH (UPDLOCK, ROWLOCK)
          WHERE id_solicitud=? AND estado_solicitud=N'Pendiente'
        """,rs->{if(!rs.next())return null;Map<String,Object> m=new LinkedHashMap<>();
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            m.put("articulo",rs.getInt(1));m.put("empleado",rs.getInt(2));m.put("cantidad",rs.getInt(3));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            java.sql.Date f=rs.getDate(4);m.put("prevista",f==null?null:f.toLocalDate());m.put("motivo",rs.getString(5));return m;},id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(so==null)return ResponseEntity.status(409).body(Map.of("mensaje","La solicitud ya fue atendida o no existe"));
        // [BÁSICO] Prepara un valor llamado solicitada; se reutiliza en las instrucciones siguientes.
        int solicitada=(Integer)so.get("cantidad");
        // [BÁSICO] Prepara un valor llamado cantidad; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        int cantidad=body==null||body.get("cantidad")==null||String.valueOf(body.get("cantidad")).isBlank()
            ?solicitada:entero(body.get("cantidad"),"Cantidad autorizada",1,solicitada);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        LocalDate prevista=(LocalDate)so.get("prevista");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(prevista!=null&&prevista.isBefore(LocalDate.now(java.time.ZoneId.of("America/Cancun"))))prevista=null;
        // [BÁSICO] Prepara un valor llamado prestamo; se reutiliza en las instrucciones siguientes.
        Number prestamo=registrarPrestamo(usuario,(Integer)so.get("articulo"),cantidad,(Integer)so.get("empleado"),prevista,
            "Solicitud #"+id+(so.get("motivo")==null?"":" · "+so.get("motivo")));
        // [BÁSICO] Prepara un valor llamado respuesta; se reutiliza en las instrucciones siguientes.
        String respuesta=body==null?null:cadena(body.get("respuesta"),400,"Respuesta",false);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cantidad<solicitada&&respuesta==null)respuesta="Se autorizaron "+cantidad+" de "+solicitada+" unidad(es).";
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        sql.update("""
          UPDATE dbo.inventario_solicitud_prestamo SET estado_solicitud=N'Autorizada',id_prestamo=?,respuesta=?,
                 id_usuario_resuelve=?,fecha_resolucion=SYSDATETIME() WHERE id_solicitud=?
        """,prestamo,respuesta,usuario,id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Solicitud autorizada: préstamo registrado por "+cantidad+" unidad(es)."));
    }
    // [BÁSICO] Función/método rechazarSolicitud: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> rechazarSolicitud(int id,Map<String,Object> body,HttpSession s){
        // [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes.
        int usuario=usuario(s);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!v205())return ResponseEntity.status(409).body(Map.of("mensaje",EsquemaInventario.AVISO));
        // [BÁSICO] Prepara un valor llamado respuesta; se reutiliza en las instrucciones siguientes.
        String respuesta=cadena(body==null?null:body.get("respuesta"),400,"Motivo del rechazo",true);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado n; se reutiliza en las instrucciones siguientes.
        int n=sql.update("""
          UPDATE dbo.inventario_solicitud_prestamo SET estado_solicitud=N'Rechazada',respuesta=?,
                 id_usuario_resuelve=?,fecha_resolucion=SYSDATETIME()
          WHERE id_solicitud=? AND estado_solicitud=N'Pendiente'
        """,respuesta,usuario,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(n!=1)return ResponseEntity.status(409).body(Map.of("mensaje","La solicitud ya fue atendida o no existe"));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Solicitud rechazada. El docente verá el motivo."));
    }
}
