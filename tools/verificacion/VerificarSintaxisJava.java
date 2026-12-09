/*
 * GUÍA SGCC UI13.39 | Utilidad Java de verificación: verificar sintaxis java. Se ejecuta aparte del servidor; consultar tools/README.md.
 * Ubicación: tools/verificacion/VerificarSintaxisJava.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: main.
 */
import javax.tools.*;
import com.sun.source.util.JavacTask;
import java.nio.file.*;
import java.util.*;

/** Solo verifica sintaxis: NO necesita descargar Spring Boot ni conectar SQL Server. */
public final class VerificarSintaxisJava {
  public static void main(String[] args) throws Exception {
    Path root = Path.of(args[0]);
    List<java.io.File> files;
    try (var stream = Files.walk(root)) {
      files = stream.filter(p -> p.toString().endsWith(".java"))
                    .map(Path::toFile).toList();
    }
    DiagnosticCollector<JavaFileObject> diagnostics = new DiagnosticCollector<>();
    JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
    try (StandardJavaFileManager fm = compiler.getStandardFileManager(diagnostics, null, null)) {
      var units = fm.getJavaFileObjectsFromFiles(files);
      var task = (JavacTask) compiler.getTask(null, fm, diagnostics, List.of("-proc:none","-source","21"), null, units);
      task.parse();
    }
    int errors=0;
    for (Diagnostic<? extends JavaFileObject> d: diagnostics.getDiagnostics()) {
      if(d.getKind() == Diagnostic.Kind.ERROR){
        errors++;
        System.out.println(d.getSource().getName()+":"+d.getLineNumber()+" "+d.getMessage(null));
      }
    }
    System.out.println("JAVA_SYNTAX_FILES="+files.size()+" ERRORS="+errors);
    if(errors>0) System.exit(1);
  }
}
