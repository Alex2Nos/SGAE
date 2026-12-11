// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/SedeGeografica.java.md
package sgae.modulos.jefatura;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.net.URI;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;

// [BÁSICO] Clase SedeGeografica: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class SedeGeografica {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private SedeGeografica(){}
    // [BÁSICO] Prepara un valor llamado ESTADOS; se reutiliza en las instrucciones siguientes.
    private static final Set<String> ESTADOS = Set.of(
        "Aguascalientes", "Baja California", "Baja California Sur", "Campeche", "Chiapas", "Chihuahua",
        "Ciudad de México", "Coahuila", "Colima", "Durango", "Estado de México", "Guanajuato",
        "Guerrero", "Hidalgo", "Jalisco", "Michoacán", "Morelos", "Nayarit", "Nuevo León",
        "Oaxaca", "Puebla", "Querétaro", "Quintana Roo", "San Luis Potosí", "Sinaloa", "Sonora",
        "Tabasco", "Tamaulipas", "Tlaxcala", "Veracruz", "Yucatán", "Zacatecas");

    // [BÁSICO] Prepara un valor llamado CLAVES; se reutiliza en las instrucciones siguientes.
    private static final java.util.Map<String,String> CLAVES = java.util.Map.ofEntries(
        java.util.Map.entry("Aguascalientes","01"),java.util.Map.entry("Baja California","02"),
        java.util.Map.entry("Baja California Sur","03"),java.util.Map.entry("Campeche","04"),
        java.util.Map.entry("Coahuila","05"),java.util.Map.entry("Colima","06"),
        java.util.Map.entry("Chiapas","07"),java.util.Map.entry("Chihuahua","08"),
        java.util.Map.entry("Ciudad de México","09"),java.util.Map.entry("Durango","10"),
        java.util.Map.entry("Guanajuato","11"),java.util.Map.entry("Guerrero","12"),
        java.util.Map.entry("Hidalgo","13"),java.util.Map.entry("Jalisco","14"),
        java.util.Map.entry("Estado de México","15"),java.util.Map.entry("Michoacán","16"),
        java.util.Map.entry("Morelos","17"),java.util.Map.entry("Nayarit","18"),
        java.util.Map.entry("Nuevo León","19"),java.util.Map.entry("Oaxaca","20"),
        java.util.Map.entry("Puebla","21"),java.util.Map.entry("Querétaro","22"),
        java.util.Map.entry("Quintana Roo","23"),java.util.Map.entry("San Luis Potosí","24"),
        java.util.Map.entry("Sinaloa","25"),java.util.Map.entry("Sonora","26"),
        java.util.Map.entry("Tabasco","27"),java.util.Map.entry("Tamaulipas","28"),
        java.util.Map.entry("Tlaxcala","29"),java.util.Map.entry("Veracruz","30"),
        java.util.Map.entry("Yucatán","31"),java.util.Map.entry("Zacatecas","32"));
    // [BÁSICO] Función/método codigoEstado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado codigoEstado; se reutiliza en las instrucciones siguientes.
    public static String codigoEstado(String nombre){return CLAVES.get(nombre);}
    // [BÁSICO] Función/método estadoValido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado estadoValido; se reutiliza en las instrucciones siguientes.
    public static boolean estadoValido(Object valor){return valor instanceof String s && ESTADOS.contains(s.trim());}
    // [BÁSICO] Función/método nombreValido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado nombreValido; se reutiliza en las instrucciones siguientes.
    public static boolean nombreValido(Object valor,int max){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!(valor instanceof String s))return false;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        s=s.trim();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return s.length()>=2 && s.length()<=max && s.chars().anyMatch(Character::isLetter)
            && s.matches("[\\p{L}\\p{M}0-9 .,'()/#º°-]+") && !s.contains("<") && !s.contains(">");
    }
    // [BÁSICO] Función/método enlaceMapaValido: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado enlaceMapaValido; se reutiliza en las instrucciones siguientes.
    public static boolean enlaceMapaValido(Object valor){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comp…
        if(valor==null || String.valueOf(valor).isBlank())return true;
        // [BÁSICO] Prepara un valor llamado texto; se reutiliza en las instrucciones siguientes.
        String texto=String.valueOf(valor).trim();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(texto.length()>500)return false;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            URI url=URI.create(texto);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!"https".equalsIgnoreCase(url.getScheme()) || url.getUserInfo()!=null || url.getHost()==null)return false;
            // [BÁSICO] Prepara un valor llamado host; se reutiliza en las instrucciones siguientes.
            String host=url.getHost().toLowerCase(java.util.Locale.ROOT);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(Set.of("maps.google.com","maps.app.goo.gl","www.openstreetmap.org","openstreetmap.org").contains(host))return true;
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return Set.of("www.google.com","google.com").contains(host) && url.getPath().startsWith("/maps");
        }catch(IllegalArgumentException ex){return false;}
    }
}
