// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/HorarioSemanal.java.md
package sgae.modulos.jefatura;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.time.LocalTime;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.ArrayList;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.HashSet;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.regex.Matcher;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.regex.Pattern;

// [BÁSICO] Clase HorarioSemanal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class HorarioSemanal {
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private static final Pattern BLOQUE = Pattern.compile(
        "^(Lun|Mar|Mié|Jue|Vie|Sáb|Dom) ([0-2][0-9]:[0-5][0-9])-([0-2][0-9]:[0-5][0-9])$");
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    public static final LocalTime PRIMERA_HORA = LocalTime.of(7, 0);
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    public static final LocalTime ULTIMA_HORA = LocalTime.of(22, 0);
    // [BÁSICO] Prepara un valor llamado SQL_GRUPOS_VIGENTES; se reutiliza en las instrucciones siguientes.
    public static final String SQL_GRUPOS_VIGENTES = """
        SELECT g.id_grupo, g.nombre_grupo, g.horario_texto, g.id_lugar, g.id_empleado,
               a.nombre_actividad, c.nombre_categoria, g.cupo_maximo, g.sesion_conjunta,
               l.nombre_lugar, l.capacidad
        FROM dbo.grupo g JOIN dbo.actividad a ON a.id_actividad = g.id_actividad
        LEFT JOIN dbo.categoria_actividad c ON c.id_categoria=a.id_categoria
        LEFT JOIN dbo.lugar l ON l.id_lugar=g.id_lugar
        WHERE g.id_periodo = ? AND g.id_grupo <> ?
          AND g.estado_grupo NOT IN (N'Inactivo', N'Cancelado', N'Cerrado', N'Concluido')
          AND g.horario_texto IS NOT NULL
          AND ((? IS NOT NULL AND g.id_lugar = ?) OR (? IS NOT NULL AND g.id_empleado = ?))
        """;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private HorarioSemanal() {}

    // [BÁSICO] Función/método mismoValor: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado mismoValor; se reutiliza en las instrucciones siguientes.
    public static boolean mismoValor(Object a,Object b) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(a==null||b==null)return a==b;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(a instanceof Number && b instanceof Number)
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return new java.math.BigDecimal(a.toString()).compareTo(new java.math.BigDecimal(b.toString()))==0;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return java.util.Objects.equals(a,b);
    }

    // [BÁSICO] Prepara un valor llamado Bloque; se reutiliza en las instrucciones siguientes.
    public record Bloque(String dia, LocalTime inicio, LocalTime fin) {
        // [BÁSICO] Función/método seCruzaCon: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado seCruzaCon; se reutiliza en las instrucciones siguientes.
        boolean seCruzaCon(Bloque o) { return dia.equals(o.dia) && inicio.isBefore(o.fin) && o.inicio.isBefore(fin); }
        // [BÁSICO] Función/método toString: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado toString; se reutiliza en las instrucciones siguientes.
        @Override public String toString() { return dia + " " + inicio + "-" + fin; }
    }

    // [BÁSICO] Función/método validar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public static void validar(String valor) { validar(valor,false); }
    // [BÁSICO] Función/método validar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validar; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public static void validar(String valor, boolean selectivo) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (valor == null || valor.isBlank()) return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (valor.length() > 150) throw new IllegalArgumentException("Horario: máximo 150 caracteres.");
        // [BÁSICO] Prepara un valor llamado dias; se reutiliza en las instrucciones siguientes.
        Set<String> dias = new HashSet<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (String parte : valor.split(";", -1)) {
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Matcher m = BLOQUE.matcher(parte.trim());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (!m.matches()) throw new IllegalArgumentException(
                "Horario inválido. Usa los días y horas del selector semanal.");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (!dias.add(m.group(1))) throw new IllegalArgumentException("Horario: día repetido: " + m.group(1));
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            LocalTime inicio, fin;
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try {
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                inicio = LocalTime.parse(m.group(2));
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                fin = LocalTime.parse(m.group(3));
            } catch (java.time.DateTimeException ex) {
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new IllegalArgumentException("Horario: formato de hora inválido.", ex);
            }
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (!inicio.isBefore(fin)) throw new IllegalArgumentException(
                "Horario: la hora final debe ser posterior a la inicial (" + m.group(1) + ").");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (java.time.Duration.between(inicio,fin).toMinutes() > 8L * 60) throw new IllegalArgumentException(
                "Horario: un bloque de clase no puede superar 8 horas por día (" + m.group(1) + ").");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (inicio.isBefore(PRIMERA_HORA) || fin.isAfter(selectivo?LocalTime.of(23,0):ULTIMA_HORA)) throw new IllegalArgumentException(
                "Horario: las clases deben quedar entre 07:00 y "+(selectivo?"23:00":"22:00")+" (" + m.group(1) + ").");
        }
    }

    // [BÁSICO] Función/método validarHorasPorDia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validarHorasPorDia; se reutiliza en las instrucciones siguientes.
    public static void validarHorasPorDia(String horario, int horas) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if (horas < 1 || horas > 8) throw new IllegalArgumentException("Horas por día: permitido de 1 a 8.");
        // [BÁSICO] Prepara un valor llamado porDia; se reutiliza en las instrucciones siguientes.
        Map<String,Long> porDia=new java.util.HashMap<>();
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for (Bloque bloque : bloques(horario)) {
            // [BÁSICO] Prepara un valor llamado duracionMinutos; se reutiliza en las instrucciones siguientes.
            long duracionMinutos = porDia.merge(bloque.dia(),java.time.Duration.between(bloque.inicio(), bloque.fin()).toMinutes(),Long::sum);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (duracionMinutos > horas * 60L) throw new IllegalArgumentException(
                "Horario: " + bloque.dia() + " dura " + duracionMinutos + " minutos y supera las " + horas + " horas por día capturadas.");
        }
    }

    // [BÁSICO] Función/método bloques: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado bloques; se reutiliza en las instrucciones siguientes.
    public static List<Bloque> bloques(String valor) { return interpretar(valor,false); }
    // [BÁSICO] Función/método bloquesReserva: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado bloquesReserva; se reutiliza en las instrucciones siguientes.
    public static List<Bloque> bloquesReserva(String valor) { return interpretar(valor,true); }
    // [BÁSICO] Prepara un valor llamado DIAS; se reutiliza en las instrucciones siguientes.
    private static List<String> DIAS = List.of("Lun","Mar","Mié","Jue","Vie","Sáb","Dom");
    // [BÁSICO] Función/método diaCanonico: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado diaCanonico; se reutiliza en las instrucciones siguientes.
    private static String diaCanonico(String texto) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return switch(texto.trim()) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "lun","lunes" -> "Lun"; case "mar","martes" -> "Mar";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "mie","miercoles" -> "Mié"; case "jue","jueves" -> "Jue";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "vie","viernes" -> "Vie"; case "sab","sabado" -> "Sáb";
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            case "dom","domingo" -> "Dom";
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            default -> throw new IllegalArgumentException("Día de horario histórico no reconocido: "+texto);
        };
    }
    // [BÁSICO] Función/método interpretar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado interpretar; se reutiliza en las instrucciones siguientes.
    private static List<Bloque> interpretar(String valor, boolean reservaConservadora) {
        // [BÁSICO] Prepara un valor llamado salida; se reutiliza en las instrucciones siguientes.
        List<Bloque> salida = new ArrayList<>();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if (valor == null || valor.isBlank()) return salida;
        // [BÁSICO] Prepara un valor llamado dias; se reutiliza en las instrucciones siguientes.
        Set<String> dias = new HashSet<>();
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        Pattern legado=Pattern.compile("^([a-z,\\s–—-]+?)\\s+([0-9]{1,2}:[0-5][0-9])\\s*[-–—]\\s*([0-9]{1,2}:[0-5][0-9])$");
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (String parte : valor.split(";",-1)) {
            // [BÁSICO] Prepara un valor llamado normal; se reutiliza en las instrucciones siguientes.
            String normal=java.text.Normalizer.normalize(parte.trim().toLowerCase(java.util.Locale.ROOT),java.text.Normalizer.Form.NFD).replaceAll("\\p{M}","");
            // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
            Matcher m=legado.matcher(normal);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (!m.matches()) throw new IllegalArgumentException("Horario histórico no interpretable: "+parte.trim()+". Edita el grupo y selecciona sus días y horas.");
            // [BÁSICO] Prepara un valor llamado etiqueta; se reutiliza en las instrucciones siguientes.
            String etiqueta=m.group(1).trim();
            // [BÁSICO] Prepara un valor llamado seleccion; se reutiliza en las instrucciones siguientes.
            List<String> seleccion = new ArrayList<>();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(etiqueta.matches(".*[-–—].*")){
                // [BÁSICO] Prepara un valor llamado extremos; se reutiliza en las instrucciones siguientes.
                String[] extremos=etiqueta.split("\\s*[-–—]\\s*",-1);
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(extremos.length!=2)throw new IllegalArgumentException("Horario histórico ambiguo: "+parte+". Selecciona los días exactos.");
                // [BÁSICO] Prepara un valor llamado primero; se reutiliza en las instrucciones siguientes.
                int primero=DIAS.indexOf(diaCanonico(extremos[0])),ultimo=DIAS.indexOf(diaCanonico(extremos[1]));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(primero>ultimo||!reservaConservadora)throw new IllegalArgumentException("Confirma los días exactos del horario histórico: "+parte+". Selecciona los días y guarda el grupo.");
                // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                seleccion.addAll(DIAS.subList(primero,ultimo+1));
            }else for(String d:etiqueta.split("\\s+y\\s+|\\s*,\\s*",-1))seleccion.add(diaCanonico(d));
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try {
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                LocalTime i=LocalTime.parse(m.group(2).length()==4?"0"+m.group(2):m.group(2));
                // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
                LocalTime f=LocalTime.parse(m.group(3).length()==4?"0"+m.group(3):m.group(3));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(!i.isBefore(f))throw new IllegalArgumentException("Intervalo histórico invertido: "+parte);
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                for(String dia:seleccion){
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if(!dias.add(dia))throw new IllegalArgumentException("Día de horario repetido: "+dia);
                    // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                    salida.add(new Bloque(dia,i,f));
                }
            } catch(java.time.DateTimeException ex) { throw new IllegalArgumentException("Hora histórica inválida: "+parte,ex); }
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return salida;
    }

    // [BÁSICO] Prepara un valor llamado SQL_CONTEXTO; se reutiliza en las instrucciones siguientes.
    public static final String SQL_CONTEXTO = """
        SELECT a.nombre_actividad,c.nombre_categoria,l.nombre_lugar,l.capacidad
        FROM dbo.actividad a LEFT JOIN dbo.categoria_actividad c ON c.id_categoria=a.id_categoria
        LEFT JOIN dbo.lugar l ON l.id_lugar=? WHERE a.id_actividad=?
        """;
    // [BÁSICO] Función/método normal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado normal; se reutiliza en las instrucciones siguientes.
    private static String normal(Object v) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        return java.text.Normalizer.normalize(String.valueOf(v).strip().toLowerCase(java.util.Locale.ROOT),java.text.Normalizer.Form.NFD).replaceAll("\\p{M}","");
    }
    // [BÁSICO] Función/método deporte: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado deporte; se reutiliza en las instrucciones siguientes.
    public static String deporte(Map<String,Object> g) {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!Set.of("deportiva","deportes","deportivas","deportivo").contains(normal(g.get("nombre_categoria"))))return "";
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return normal(g.get("nombre_actividad")).replaceFirst(" (femenil|varonil|femenino|masculino)$", "");
    }
    // [BÁSICO] Función/método autorizado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado autorizado; se reutiliza en las instrucciones siguientes.
    public static boolean autorizado(Object v) {return Boolean.TRUE.equals(v)||"1".equals(String.valueOf(v));}
    // [BÁSICO] Función/método igualId: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado igualId; se reutiliza en las instrucciones siguientes.
    private static boolean igualId(Object a,Object b){return a!=null&&b!=null&&a.toString().equals(b.toString());}
    // [BÁSICO] Función/método capacidad: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado capacidad; se reutiliza en las instrucciones siguientes.
    private static int capacidad(Object v){return v instanceof Number n?n.intValue():0;}
    // [BÁSICO] Función/método domo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado domo; se reutiliza en las instrucciones siguientes.
    private static boolean domo(Map<String,Object> g){return normal(g.get("nombre_lugar")).replace('–','-').replace('—','-').equals("domo itch - cancha");}
    // [BÁSICO] Función/método validarChoques: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validarChoques; se reutiliza en las instrucciones siguientes.
    public static void validarChoques(String horario,Object idLugar,Object idEmpleado,Map<String,Object> candidato,List<Map<String,Object>> otros) {
        // [BÁSICO] Prepara un valor llamado deporte; se reutiliza en las instrucciones siguientes.
        String deporte=deporte(candidato); int cupo=capacidad(candidato.get("cupo_maximo")), limite=capacidad(candidato.get("capacidad"));
        // [BÁSICO] Prepara un valor llamado dosCanchas; se reutiliza en las instrucciones siguientes.
        boolean dosCanchas=domo(candidato)&&Set.of("basquetbol","voleibol").contains(deporte);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        for(Bloque n:bloques(horario)) {
            // [BÁSICO] Prepara un valor llamado docentes; se reutiliza en las instrucciones siguientes.
            int docentes=0, suma=cupo;
            // [BÁSICO] Prepara un valor llamado ocupaciones; se reutiliza en las instrucciones siguientes.
            List<Bloque> ocupaciones=new ArrayList<>();
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            for(var g:otros) {
                // [BÁSICO] Prepara un valor llamado mismoLugar; se reutiliza en las instrucciones siguientes.
                boolean mismoLugar=igualId(idLugar,g.get("id_lugar")), mismoDocente=igualId(idEmpleado,g.get("id_empleado"));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if(!mismoLugar&&!mismoDocente)continue;
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                for(Bloque b:bloquesReserva((String)g.get("horario_texto"))) {
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                    if(!n.seCruzaCon(b))continue;
                    // [BÁSICO] Prepara un valor llamado mismaDisciplina; se reutiliza en las instrucciones siguientes.
                    boolean mismaDisciplina=!deporte.isEmpty()&&deporte.equals(deporte(g));
                    // [BÁSICO] Prepara un valor llamado conjunta; se reutiliza en las instrucciones siguientes.
                    boolean conjunta=mismoDocente&&mismoLugar&&mismaDisciplina&&n.equals(b)
                        &&autorizado(candidato.get("sesion_conjunta"))&&autorizado(g.get("sesion_conjunta"));
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    if(mismoDocente&&(!conjunta||++docentes>1))throw conflicto(n,g,"el mismo docente (requiere sesión conjunta autorizada en ambos grupos, mismo deporte, lugar y horario exacto; máximo dos grupos)");
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                    if(mismoLugar) {
                        // [BÁSICO] Prepara un valor llamado otroCupo; se reutiliza en las instrucciones siguientes.
                        int otroCupo=capacidad(g.get("cupo_maximo"));
                        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                        if(dosCanchas&&mismaDisciplina) {
                            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                            if(limite<=0||cupo<=0||otroCupo<=0||cupo>limite||otroCupo>limite)throw conflicto(n,g,"capacidad por cancha insuficiente o sin confirmar");
                            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                            if(ocupaciones.stream().anyMatch(x->x.seCruzaCon(b)))throw conflicto(n,g,"las dos canchas de esta disciplina ocupadas");
                            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                            ocupaciones.add(b);
                        } else if(conjunta&&!domo(candidato)) {
                            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
                            suma+=otroCupo;
                            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                            if(limite<=0||cupo<=0||otroCupo<=0||suma>limite)throw conflicto(n,g,"capacidad conjunta insuficiente o sin confirmar");
                        } else throw conflicto(n,g,"el mismo lugar (sin disponibilidad compatible)");
                    }
                }
            }
        }
    }
    // [BÁSICO] Función/método conflicto: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado conflicto; se reutiliza en las instrucciones siguientes.
    private static IllegalArgumentException conflicto(Bloque n,Map<String,Object> g,String motivo){
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return new IllegalArgumentException("Horario: el "+n+" se cruza con "+g.get("nombre_actividad")+" · "+g.get("nombre_grupo")+", que tiene "+motivo+".");
    }

    // [BÁSICO] Función/método validarChoques: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado validarChoques; se reutiliza en las instrucciones siguientes.
    public static void validarChoques(String horario, Object idLugar, Object idEmpleado, List<Map<String, Object>> otros) {
        // [BÁSICO] Prepara un valor llamado nuevos; se reutiliza en las instrucciones siguientes.
        List<Bloque> nuevos = bloques(horario);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (nuevos.isEmpty() || otros == null) return;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (Map<String, Object> g : otros) {
            // [BÁSICO] Prepara un valor llamado previos; se reutiliza en las instrucciones siguientes.
            List<Bloque> previos;
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            try { previos=interpretar((String)g.get("horario_texto"),true); }
            catch(IllegalArgumentException ex){throw new IllegalArgumentException("Revisa el horario histórico del grupo "+g.get("nombre_grupo")+" (ID "+g.get("id_grupo")+"): "+ex.getMessage(),ex);}
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            for (Bloque b : previos) {
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
                for (Bloque n : nuevos) {
                    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                    if (!n.seCruzaCon(b)) continue;
                    // [BÁSICO] Prepara un valor llamado mismoLugar; se reutiliza en las instrucciones siguientes.
                    boolean mismoLugar = idLugar != null && String.valueOf(idLugar).equals(String.valueOf(g.get("id_lugar")));
                    // [BÁSICO] Prepara un valor llamado motivo; se reutiliza en las instrucciones siguientes.
                    String motivo = mismoLugar ? "el mismo lugar" : "el mismo docente";
                    // [BÁSICO] Prepara un valor llamado aviso; se reutiliza en las instrucciones siguientes.
                    String aviso = String.valueOf(g.get("horario_texto")).matches("(?s).*\\p{L}\\s*[-–—]\\s*\\p{L}.*") ? " Confirma los días del horario histórico de ese grupo para descartar el conflicto." : "";
                    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                    throw new IllegalArgumentException("Horario: el " + n + " se cruza con " + g.get("nombre_actividad")
                        + " · " + g.get("nombre_grupo") + " (" + b + "), que tiene " + motivo + "." + aviso);
                }
            }
        }
    }
}
