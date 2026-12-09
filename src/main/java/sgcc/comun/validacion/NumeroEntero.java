/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar NumeroEntero del área Validación de datos. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/comun/validacion/NumeroEntero.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: NumeroEntero, entre.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/comun/validacion/NumeroEntero.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: NumeroEntero, entre
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/comun/validacion/NumeroEntero.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.comun.validacion;

import java.math.BigInteger;

/**
 * Convierte exclusivamente enteros enviados en JSON (sin punto, exponente ni cast a double).
 * No convertir columnas DECIMAL históricas en la base: se validan solamente entradas nuevas.
 * Se devuelve null en entradas inválidas, para que el controlador responda HTTP 400.
 */
public final class NumeroEntero {
    private NumeroEntero() {}
    // GUÍA: Auxiliar de entre: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: -?[0-9]+.
    // Entradas: Object valor, int minimo, int maximo.
    public static Integer entre(Object valor, int minimo, int maximo) {
        if (!(valor instanceof Number numero)) return null;
        String texto = numero.toString();
        if (!texto.matches("-?[0-9]+")) return null;
        try {
            int entero = new BigInteger(texto).intValueExact();
            return entero >= minimo && entero <= maximo ? entero : null;
        } catch (ArithmeticException ex) {
            return null;
        }
    }
}
