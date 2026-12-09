/*
 * GUÍA SGCC UI13.39 | Reglas de cálculo y elegibilidad de créditos; modificar solamente tras confirmar la política institucional y probar los casos límite.
 * Ubicación: src/main/java/sgcc/modulos/creditos/ReglasCredito.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: ReglasCredito, constanciaConciliable, cronologiaHistoricaValida, pareja, parejas.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/creditos/ReglasCredito.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ReglasCredito, constanciaConciliable, cronologiaHistoricaValida, Aprobacion, pareja, parejas
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.creditos;
import java.util.*;
/** Reglas académicas V20.29. Dos aprobaciones de semestres distintos por crédito.
 * Los intentos reprobados no llegan a esta lista. No se exige continuidad cronológica. */
public final class ReglasCredito {
    public static final int MAX_CREDITOS=2, ACTIVIDADES_POR_CREDITO=2;
    private ReglasCredito(){}
    /** Estados históricos del catálogo y estados legados. La autorización documental se verifica aparte. */
    // GUÍA: Auxiliar de constancia conciliable: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String estado, Object cantidad.
    public static boolean constanciaConciliable(String estado,Object cantidad){
        if(estado==null||!Set.of("Generada","Enviada","Entregada","Autorizada","Emitida").contains(estado)||!(cantidad instanceof Number))return false;
        try{return new java.math.BigDecimal(cantidad.toString()).compareTo(java.math.BigDecimal.ONE)==0;}
        catch(NumberFormatException ex){return false;}
    }
    /** V20.30.2: fecha de evidencia debe ser comprobable y no posterior a emisión. */
    // GUÍA: Auxiliar de cronologia historica valida: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String fin, String aprobacion, String emision.
    public static boolean cronologiaHistoricaValida(String fin,String aprobacion,String emision){
        try{
            var f=java.time.LocalDate.parse(fin);var a=java.time.LocalDate.parse(aprobacion);var e=java.time.LocalDate.parse(emision);
            return !f.isAfter(e)&&!a.isAfter(e)&&!a.isBefore(f);
        }catch(java.time.DateTimeException|NullPointerException ex){return false;}
    }
    public record Aprobacion(int inscripcion,int periodo,int actividad){}
    // GUÍA: Auxiliar de pareja: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: List<Aprobacion> libres, boolean mismaDisciplina.
    public static List<Aprobacion> pareja(List<Aprobacion> libres,boolean mismaDisciplina){
        for(int i=0;i<libres.size();i++)for(int j=i+1;j<libres.size();j++){
            Aprobacion a=libres.get(i),b=libres.get(j);
            if(a.inscripcion()!=b.inscripcion()&&a.periodo()!=b.periodo()&&(!mismaDisciplina||a.actividad()==b.actividad()))return List.of(a,b);
        }
        return List.of();
    }
    // GUÍA: Auxiliar de parejas: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: List<Aprobacion> libres, boolean mismaDisciplina.
    public static int parejas(List<Aprobacion> libres,boolean mismaDisciplina){
        List<Aprobacion> copia=new ArrayList<>(libres);int n=0;
        while(n<MAX_CREDITOS){var par=pareja(copia,mismaDisciplina);if(par.isEmpty())break;
            copia.removeIf(a->par.stream().anyMatch(b->a.periodo()==b.periodo()));n++;}
        return n;
    }
}
