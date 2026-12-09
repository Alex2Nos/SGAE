/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar HttpSession del área http. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: tests/ui5-java-simulacion/jakarta/servlet/http/HttpSession.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: getAttribute.
 */
package jakarta.servlet.http; public interface HttpSession { Object getAttribute(String s); }