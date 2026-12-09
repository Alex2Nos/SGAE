/*
 * GUÍA SGCC UI13.39 | Utilidad Java de verificación: parse sgcc. Se ejecuta aparte del servidor; consultar tools/README.md.
 * Ubicación: tools/qa/ParseSGCC.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: main.
 */
import javax.tools.*; import com.sun.source.util.JavacTask; import java.nio.file.*; import java.util.*;
class ParseSGCC {public static void main(String[] args)throws Exception{var compiler=ToolProvider.getSystemJavaCompiler();var diagnostics=new DiagnosticCollector<JavaFileObject>();try(var fm=compiler.getStandardFileManager(diagnostics,null,java.nio.charset.StandardCharsets.UTF_8);var paths=Files.walk(Path.of(args[0]))){var files=paths.filter(p->p.toString().endsWith(".java")).toList();var task=(JavacTask)compiler.getTask(null,fm,diagnostics,List.of("--release","21","-proc:none"),null,fm.getJavaFileObjectsFromPaths(files));task.parse();long errors=diagnostics.getDiagnostics().stream().filter(d->d.getKind()==Diagnostic.Kind.ERROR).peek(System.err::println).count();System.out.println("Java analizados="+files.size()+" errores sintácticos="+errors);if(errors>0)System.exit(1);}}}
