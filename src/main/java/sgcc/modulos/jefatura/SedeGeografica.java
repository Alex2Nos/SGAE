/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar SedeGeografica del área Gestión de Jefatura. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/SedeGeografica.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: SedeGeografica, codigoEstado, estadoValido, nombreValido, enlaceMapaValido.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/SedeGeografica.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: SedeGeografica, codigoEstado, estadoValido, nombreValido, enlaceMapaValido
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/SedeGeografica.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.jefatura;

import java.net.URI;
import java.util.Set;

/** Reglas puras de captación de sedes; también comprobables sin conexión a SQL Server. */
public final class SedeGeografica {
    private SedeGeografica(){}
    private static final Set<String> ESTADOS = Set.of(
        "Aguascalientes", "Baja California", "Baja California Sur", "Campeche", "Chiapas", "Chihuahua",
        "Ciudad de México", "Coahuila", "Colima", "Durango", "Estado de México", "Guanajuato",
        "Guerrero", "Hidalgo", "Jalisco", "Michoacán", "Morelos", "Nayarit", "Nuevo León",
        "Oaxaca", "Puebla", "Querétaro", "Quintana Roo", "San Luis Potosí", "Sinaloa", "Sonora",
        "Tabasco", "Tamaulipas", "Tlaxcala", "Veracruz", "Yucatán", "Zacatecas");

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
    public static String codigoEstado(String nombre){return CLAVES.get(nombre);}
    // GUÍA: Comprobación de estado valido. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: Object valor.
    public static boolean estadoValido(Object valor){return valor instanceof String s && ESTADOS.contains(s.trim());}
    // GUÍA: Auxiliar de nombre valido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: [\\p{L}\\p{M}0-9 .,\.
    // Entradas: Object valor, int max.
    public static boolean nombreValido(Object valor,int max){
        if(!(valor instanceof String s))return false;
        s=s.trim();
        return s.length()>=2 && s.length()<=max && s.chars().anyMatch(Character::isLetter)
            && s.matches("[\\p{L}\\p{M}0-9 .,'()/#º°-]+") && !s.contains("<") && !s.contains(">");
    }
    /** Nunca reenviar al navegador un enlace de protocolo arbitrario. */
    // GUÍA: Auxiliar de enlace mapa valido: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object valor.
    public static boolean enlaceMapaValido(Object valor){
        if(valor==null || String.valueOf(valor).isBlank())return true;
        String texto=String.valueOf(valor).trim();
        if(texto.length()>500)return false;
        try{
            URI url=URI.create(texto);
            if(!"https".equalsIgnoreCase(url.getScheme()) || url.getUserInfo()!=null || url.getHost()==null)return false;
            String host=url.getHost().toLowerCase(java.util.Locale.ROOT);
            if(Set.of("maps.google.com","maps.app.goo.gl","www.openstreetmap.org","openstreetmap.org").contains(host))return true;
            return Set.of("www.google.com","google.com").contains(host) && url.getPath().startsWith("/maps");
        }catch(IllegalArgumentException ex){return false;}
    }
}
