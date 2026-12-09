/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar PaginacionConsulta del área Gestión de Jefatura. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/PaginacionConsulta.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: PaginacionConsulta, pagina, limite, busqueda, patronLike.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/PaginacionConsulta.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: PaginacionConsulta, pagina, limite, busqueda, patronLike
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/PaginacionConsulta.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.jefatura;

/**
 * SGCC V20.27 | Estudiantes > búsqueda paginada en SQL Server.
 * Aquí se controlan los límites antes de consultar la base.
 * Para cambiar la cantidad de filas de cada página, editar LIMITE_PREDETERMINADO
 * y el selector en 05-render-resource.js; nunca permitir límites sin control.
 */
public final class PaginacionConsulta {
    public static final int LIMITE_PREDETERMINADO = 25;
    public static final int LIMITE_MAXIMO = 100;
    private PaginacionConsulta() {}

    // GUÍA: Auxiliar de pagina: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int valor.
    public static int pagina(int valor) {
        if(valor < 1 || valor > 100_000)
            throw new IllegalArgumentException("La página debe estar entre 1 y 100000.");
        return valor;
    }
    // GUÍA: Auxiliar de limite: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: int valor.
    public static int limite(int valor) {
        if(valor < 1 || valor > LIMITE_MAXIMO)
            throw new IllegalArgumentException("El límite debe estar entre 1 y 100 registros.");
        return valor;
    }
    // GUÍA: Auxiliar de busqueda: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String texto.
    public static String busqueda(String texto) {
        if(texto == null) return "";
        String limpio = texto.trim();
        if(limpio.length() > 100) throw new IllegalArgumentException("La búsqueda permite máximo 100 caracteres.");
        return limpio;
    }
    /** Escapa los comodines de LIKE: %, _, [ y el propio carácter de escape ~. */
    // GUÍA: Auxiliar de patron like: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String texto.
    public static String patronLike(String texto) {
        String limpio = busqueda(texto);
        return "%" + limpio.replace("~", "~~").replace("%", "~%")
            .replace("_", "~_").replace("[", "~[") + "%";
    }
}
