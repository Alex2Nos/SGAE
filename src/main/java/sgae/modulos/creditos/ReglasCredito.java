// [BÁSICO] Código de Java / creditos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/creditos/ReglasCredito.java.md
package sgae.modulos.creditos;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.*;
// [BÁSICO] Clase ReglasCredito: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class ReglasCredito {
    // [BÁSICO] Prepara un valor llamado MAX_CREDITOS; se reutiliza en las instrucciones siguientes.
    public static final int MAX_CREDITOS=2, ACTIVIDADES_POR_CREDITO=2;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private ReglasCredito(){}
    // [BÁSICO] Función/método constanciaConciliable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado constanciaConciliable; se reutiliza en las instrucciones siguientes.
    public static boolean constanciaConciliable(String estado,Object cantidad){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(estado==null||!Set.of("Generada","Enviada","Entregada","Autorizada","Emitida").contains(estado)||!(cantidad instanceof Number))return false;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        try{return new java.math.BigDecimal(cantidad.toString()).compareTo(java.math.BigDecimal.ONE)==0;}
        catch(NumberFormatException ex){return false;}
    }
    // [BÁSICO] Función/método cronologiaHistoricaValida: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado cronologiaHistoricaValida; se reutiliza en las instrucciones siguientes.
    public static boolean cronologiaHistoricaValida(String fin,String aprobacion,String emision){
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
            // [BÁSICO] Prepara un valor llamado f; se reutiliza en las instrucciones siguientes.
            var f=java.time.LocalDate.parse(fin);var a=java.time.LocalDate.parse(aprobacion);var e=java.time.LocalDate.parse(emision);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return !f.isAfter(e)&&!a.isAfter(e)&&!a.isBefore(f);
        }catch(java.time.DateTimeException|NullPointerException ex){return false;}
    }
    // [BÁSICO] Prepara un valor llamado Aprobacion; se reutiliza en las instrucciones siguientes.
    public record Aprobacion(int inscripcion,int periodo,int actividad){}
    // [BÁSICO] Función/método pareja: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado pareja; se reutiliza en las instrucciones siguientes.
    public static List<Aprobacion> pareja(List<Aprobacion> libres,boolean mismaDisciplina){
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(int i=0;i<libres.size();i++)for(int j=i+1;j<libres.size();j++){
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Aprobacion a=libres.get(i),b=libres.get(j);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(a.inscripcion()!=b.inscripcion()&&a.periodo()!=b.periodo()&&(!mismaDisciplina||a.actividad()==b.actividad()))return List.of(a,b);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return List.of();
    }
    // [BÁSICO] Función/método parejas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado parejas; se reutiliza en las instrucciones siguientes.
    public static int parejas(List<Aprobacion> libres,boolean mismaDisciplina){
        // [BÁSICO] Prepara un valor llamado copia; se reutiliza en las instrucciones siguientes.
        List<Aprobacion> copia=new ArrayList<>(libres);int n=0;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        while(n<MAX_CREDITOS){var par=pareja(copia,mismaDisciplina);if(par.isEmpty())break;
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            copia.removeIf(a->par.stream().anyMatch(b->a.periodo()==b.periodo()));n++;}
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n;
    }
}
