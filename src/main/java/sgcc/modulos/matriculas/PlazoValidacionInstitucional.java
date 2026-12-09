/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar PlazoValidacionInstitucional del área Números de control. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/matriculas/PlazoValidacionInstitucional.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: PlazoValidacionInstitucional, primeraFecha, puedeAplicar.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/matriculas/PlazoValidacionInstitucional.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: PlazoValidacionInstitucional, primeraFecha, puedeAplicar
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.matriculas;

import java.time.LocalDate;

/** SGCC V20.28.4 — Regla independiente de base de datos.
 * Si termina el 30 de noviembre, la primera fecha permitida es el 7 de diciembre.
 * Cambiar este plazo exige autorización institucional y actualizar las pruebas.
 * No asigna ni inventa un número de control; únicamente regula CUÁNDO puede aplicarse.
 */
public final class PlazoValidacionInstitucional {
    private PlazoValidacionInstitucional() {}
    // GUÍA: Auxiliar de primera fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: LocalDate ultimoDiaInscripcion.
    public static LocalDate primeraFecha(LocalDate ultimoDiaInscripcion){
        return ultimoDiaInscripcion.plusDays(7);
    }
    // GUÍA: Comprobación de puede aplicar. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: LocalDate hoy, LocalDate ultimoDiaInscripcion.
    public static boolean puedeAplicar(LocalDate hoy,LocalDate ultimoDiaInscripcion){
        return !hoy.isBefore(primeraFecha(ultimoDiaInscripcion));
    }
}
