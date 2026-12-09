/*
 * GUÍA SGCC UI13.39 | Interpreta y valida horarios semanales en el servidor. Es la contraparte de la captura visual; conservar los intervalos y las restricciones institucionales.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/HorarioSemanal.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: HorarioSemanal, mismoValor, seCruzaCon, toString, validar, validarHorasPorDia, bloques, bloquesReserva, diaCanonico.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/HorarioSemanal.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: HorarioSemanal, Bloque, validar, validarHorasPorDia, bloques, bloquesReserva, diaCanonico, interpretar, validarChoques
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/HorarioSemanal.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.jefatura;

import java.time.LocalTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Formato de horario semanal guardado en dbo.grupo.horario_texto (NVARCHAR(150)).
 * Ejemplo: "Lun 07:00-08:30; Mié 09:00-11:00; Vie 08:00-10:00".
 * Cada día tiene su intervalo independiente. Los horarios legados no se reescriben
 * al editar otros campos: solo se validan cuando el usuario cambia el horario.
 */
public final class HorarioSemanal {
    private static final Pattern BLOQUE = Pattern.compile(
        "^(Lun|Mar|Mié|Jue|Vie|Sáb|Dom) ([0-2][0-9]:[0-5][0-9])-([0-2][0-9]:[0-5][0-9])$");
    /** Ventana institucional de clases, con minutos configurables. */
    public static final LocalTime PRIMERA_HORA = LocalTime.of(7, 0);
    public static final LocalTime ULTIMA_HORA = LocalTime.of(22, 0);
    /** Grupos que siguen ocupando lugar y docente. */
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
    private HorarioSemanal() {}

    /** UI13.22: SQL DECIMAL devuelve 2.00 y el formulario envía 2; representan el mismo valor. */
    // GUÍA: Auxiliar de mismo valor: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object a, Object b.
    public static boolean mismoValor(Object a,Object b) {
        if(a==null||b==null)return a==b;
        if(a instanceof Number && b instanceof Number)
            return new java.math.BigDecimal(a.toString()).compareTo(new java.math.BigDecimal(b.toString()))==0;
        return java.util.Objects.equals(a,b);
    }

    /** Intervalo de un día. */
    public record Bloque(String dia, LocalTime inicio, LocalTime fin) {
        // GUÍA: Auxiliar de se cruza con: revisar la transformación de entradas y el resultado utilizado por el módulo.
        // Entradas: Bloque o.
        boolean seCruzaCon(Bloque o) { return dia.equals(o.dia) && inicio.isBefore(o.fin) && o.inicio.isBefore(fin); }
        // GUÍA: Auxiliar de to string: revisar la transformación de entradas y el resultado utilizado por el módulo.
        @Override public String toString() { return dia + " " + inicio + "-" + fin; }
    }

    /** Valida un horario nuevo: formato HH:mm, minutos libres y ventana institucional. */
    public static void validar(String valor) { validar(valor,false); }
    // UI5: solo selectivos admiten hasta las 23:00.
    // GUÍA: Comprobación de validar. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: String valor, boolean selectivo.
    public static void validar(String valor, boolean selectivo) {
        if (valor == null || valor.isBlank()) return;
        if (valor.length() > 150) throw new IllegalArgumentException("Horario: máximo 150 caracteres.");
        Set<String> dias = new HashSet<>();
        for (String parte : valor.split(";", -1)) {
            Matcher m = BLOQUE.matcher(parte.trim());
            if (!m.matches()) throw new IllegalArgumentException(
                "Horario inválido. Usa los días y horas del selector semanal.");
            if (!dias.add(m.group(1))) throw new IllegalArgumentException("Horario: día repetido: " + m.group(1));
            LocalTime inicio, fin;
            try {
                inicio = LocalTime.parse(m.group(2));
                fin = LocalTime.parse(m.group(3));
            } catch (java.time.DateTimeException ex) {
                throw new IllegalArgumentException("Horario: formato de hora inválido.", ex);
            }
            if (!inicio.isBefore(fin)) throw new IllegalArgumentException(
                "Horario: la hora final debe ser posterior a la inicial (" + m.group(1) + ").");
            if (java.time.Duration.between(inicio,fin).toMinutes() > 8L * 60) throw new IllegalArgumentException(
                "Horario: un bloque de clase no puede superar 8 horas por día (" + m.group(1) + ").");
            if (inicio.isBefore(PRIMERA_HORA) || fin.isAfter(selectivo?LocalTime.of(23,0):ULTIMA_HORA)) throw new IllegalArgumentException(
                "Horario: las clases deben quedar entre 07:00 y "+(selectivo?"23:00":"22:00")+" (" + m.group(1) + ").");
        }
    }

    /** Una jornada no puede superar el número de horas por día declarado. */
    // GUÍA: Comprobación de validar horas por dia. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: String horario, int horas.
    public static void validarHorasPorDia(String horario, int horas) {
        if (horas < 1 || horas > 8) throw new IllegalArgumentException("Horas por día: permitido de 1 a 8.");
        Map<String,Long> porDia=new java.util.HashMap<>();
        for (Bloque bloque : bloques(horario)) {
            long duracionMinutos = porDia.merge(bloque.dia(),java.time.Duration.between(bloque.inicio(), bloque.fin()).toMinutes(),Long::sum);
            if (duracionMinutos > horas * 60L) throw new IllegalArgumentException(
                "Horario: " + bloque.dia() + " dura " + duracionMinutos + " minutos y supera las " + horas + " horas por día capturadas.");
        }
    }

    /** UI3: un horario con guion entre días puede ser rango o días sueltos.
     * No guardar ni interpretar ese dato como definitivo sin confirmación del operador.
     * Para detectar choques con OTROS grupos se reserva conservadoramente el rango completo.
     */
    // GUÍA: Auxiliar de bloques: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String valor.
    public static List<Bloque> bloques(String valor) { return interpretar(valor,false); }
    // GUÍA: Auxiliar de bloques reserva: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String valor.
    public static List<Bloque> bloquesReserva(String valor) { return interpretar(valor,true); }
    private static List<String> DIAS = List.of("Lun","Mar","Mié","Jue","Vie","Sáb","Dom");
    // GUÍA: Auxiliar de dia canonico: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String texto.
    private static String diaCanonico(String texto) {
        return switch(texto.trim()) {
            case "lun","lunes" -> "Lun"; case "mar","martes" -> "Mar";
            case "mie","miercoles" -> "Mié"; case "jue","jueves" -> "Jue";
            case "vie","viernes" -> "Vie"; case "sab","sabado" -> "Sáb";
            case "dom","domingo" -> "Dom";
            default -> throw new IllegalArgumentException("Día de horario histórico no reconocido: "+texto);
        };
    }
    // GUÍA: Convierte el texto de horario en días e intervalos estructurados; devuelve un resultado nulo si no puede interpretarlo de forma válida.
    // Busca elementos: .*[-\u2013\u2014].*.
    // Entradas: String valor, boolean reservaConservadora.
    private static List<Bloque> interpretar(String valor, boolean reservaConservadora) {
        List<Bloque> salida = new ArrayList<>();
        if (valor == null || valor.isBlank()) return salida;
        Set<String> dias = new HashSet<>();
        Pattern legado=Pattern.compile("^([a-z,\\s–—-]+?)\\s+([0-9]{1,2}:[0-5][0-9])\\s*[-–—]\\s*([0-9]{1,2}:[0-5][0-9])$");
        for (String parte : valor.split(";",-1)) {
            String normal=java.text.Normalizer.normalize(parte.trim().toLowerCase(java.util.Locale.ROOT),java.text.Normalizer.Form.NFD).replaceAll("\\p{M}","");
            Matcher m=legado.matcher(normal);
            if (!m.matches()) throw new IllegalArgumentException("Horario histórico no interpretable: "+parte.trim()+". Edita el grupo y selecciona sus días y horas.");
            String etiqueta=m.group(1).trim();
            List<String> seleccion = new ArrayList<>();
            if(etiqueta.matches(".*[-–—].*")){
                String[] extremos=etiqueta.split("\\s*[-–—]\\s*",-1);
                if(extremos.length!=2)throw new IllegalArgumentException("Horario histórico ambiguo: "+parte+". Selecciona los días exactos.");
                int primero=DIAS.indexOf(diaCanonico(extremos[0])),ultimo=DIAS.indexOf(diaCanonico(extremos[1]));
                if(primero>ultimo||!reservaConservadora)throw new IllegalArgumentException("Confirma los días exactos del horario histórico: "+parte+". Selecciona los días y guarda el grupo.");
                seleccion.addAll(DIAS.subList(primero,ultimo+1));
            }else for(String d:etiqueta.split("\\s+y\\s+|\\s*,\\s*",-1))seleccion.add(diaCanonico(d));
            try {
                LocalTime i=LocalTime.parse(m.group(2).length()==4?"0"+m.group(2):m.group(2));
                LocalTime f=LocalTime.parse(m.group(3).length()==4?"0"+m.group(3):m.group(3));
                if(!i.isBefore(f))throw new IllegalArgumentException("Intervalo histórico invertido: "+parte);
                for(String dia:seleccion){
                    if(!dias.add(dia))throw new IllegalArgumentException("Día de horario repetido: "+dia);
                    salida.add(new Bloque(dia,i,f));
                }
            } catch(java.time.DateTimeException ex) { throw new IllegalArgumentException("Hora histórica inválida: "+parte,ex); }
        }
        return salida;
    }

    /** UI13.24: metadatos del catálogo, nunca se confía en etiquetas enviadas por el navegador. */
    public static final String SQL_CONTEXTO = """
        SELECT a.nombre_actividad,c.nombre_categoria,l.nombre_lugar,l.capacidad
        FROM dbo.actividad a LEFT JOIN dbo.categoria_actividad c ON c.id_categoria=a.id_categoria
        LEFT JOIN dbo.lugar l ON l.id_lugar=? WHERE a.id_actividad=?
        """;
    private static String normal(Object v) {
        return java.text.Normalizer.normalize(String.valueOf(v).strip().toLowerCase(java.util.Locale.ROOT),java.text.Normalizer.Form.NFD).replaceAll("\\p{M}","");
    }
    // GUÍA: Auxiliar de deporte: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> g.
    public static String deporte(Map<String,Object> g) {
        if(!Set.of("deportiva","deportes","deportivas","deportivo").contains(normal(g.get("nombre_categoria"))))return "";
        return normal(g.get("nombre_actividad")).replaceFirst(" (femenil|varonil|femenino|masculino)$", "");
    }
    // GUÍA: Comprueba el rol de la sesión antes de permitir el flujo correspondiente.
    // Entradas: Object v.
    public static boolean autorizado(Object v) {return Boolean.TRUE.equals(v)||"1".equals(String.valueOf(v));}
    // GUÍA: Auxiliar de igual identificador: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object a, Object b.
    private static boolean igualId(Object a,Object b){return a!=null&&b!=null&&a.toString().equals(b.toString());}
    // GUÍA: Auxiliar de capacidad: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Object v.
    private static int capacidad(Object v){return v instanceof Number n?n.intValue():0;}
    // GUÍA: Auxiliar de domo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> g.
    private static boolean domo(Map<String,Object> g){return normal(g.get("nombre_lugar")).replace('–','-').replace('—','-').equals("domo itch - cancha");}
    /** Se permite como máximo una pareja de grupos por docente; el Domo tiene dos canchas
     * por disciplina confirmada. Para deportes diferentes se conserva la reserva conservadora.
     * La capacidad del Domo se interpreta por cancha (no se modifica su catálogo). */
    // GUÍA: Comprobación de validar choques. Revisar qué condición permite o impide continuar antes de modificarla.
    // Entradas: String horario, Object idLugar, Object idEmpleado, Map<String, Object> candidato, List<Map<String, Object>> otros.
    public static void validarChoques(String horario,Object idLugar,Object idEmpleado,Map<String,Object> candidato,List<Map<String,Object>> otros) {
        String deporte=deporte(candidato); int cupo=capacidad(candidato.get("cupo_maximo")), limite=capacidad(candidato.get("capacidad"));
        boolean dosCanchas=domo(candidato)&&Set.of("basquetbol","voleibol").contains(deporte);
        for(Bloque n:bloques(horario)) {
            int docentes=0, suma=cupo;
            List<Bloque> ocupaciones=new ArrayList<>();
            for(var g:otros) {
                boolean mismoLugar=igualId(idLugar,g.get("id_lugar")), mismoDocente=igualId(idEmpleado,g.get("id_empleado"));
                if(!mismoLugar&&!mismoDocente)continue;
                for(Bloque b:bloquesReserva((String)g.get("horario_texto"))) {
                    if(!n.seCruzaCon(b))continue;
                    boolean mismaDisciplina=!deporte.isEmpty()&&deporte.equals(deporte(g));
                    boolean conjunta=mismoDocente&&mismoLugar&&mismaDisciplina&&n.equals(b)
                        &&autorizado(candidato.get("sesion_conjunta"))&&autorizado(g.get("sesion_conjunta"));
                    if(mismoDocente&&(!conjunta||++docentes>1))throw conflicto(n,g,"el mismo docente (requiere sesión conjunta autorizada en ambos grupos, mismo deporte, lugar y horario exacto; máximo dos grupos)");
                    if(mismoLugar) {
                        int otroCupo=capacidad(g.get("cupo_maximo"));
                        if(dosCanchas&&mismaDisciplina) {
                            if(limite<=0||cupo<=0||otroCupo<=0||cupo>limite||otroCupo>limite)throw conflicto(n,g,"capacidad por cancha insuficiente o sin confirmar");
                            // Comprobar simultaneidad real: dos reservas consecutivas no ocupan dos canchas a la vez.
                            if(ocupaciones.stream().anyMatch(x->x.seCruzaCon(b)))throw conflicto(n,g,"las dos canchas de esta disciplina ocupadas");
                            ocupaciones.add(b);
                        } else if(conjunta&&!domo(candidato)) {
                            suma+=otroCupo;
                            if(limite<=0||cupo<=0||otroCupo<=0||suma>limite)throw conflicto(n,g,"capacidad conjunta insuficiente o sin confirmar");
                        } else throw conflicto(n,g,"el mismo lugar (sin disponibilidad compatible)");
                    }
                }
            }
        }
    }
    // GUÍA: Auxiliar de conflicto: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Bloque n, Map<String, Object> g, String motivo.
    private static IllegalArgumentException conflicto(Bloque n,Map<String,Object> g,String motivo){
        return new IllegalArgumentException("Horario: el "+n+" se cruza con "+g.get("nombre_actividad")+" · "+g.get("nombre_grupo")+", que tiene "+motivo+".");
    }

    /**
     * Revisa choques con otros grupos vigentes del mismo periodo que comparten lugar o docente.
     * @param otros filas de {@link #SQL_GRUPOS_VIGENTES}
     */
    // GUÍA: Comprobación de validar choques. Revisar qué condición permite o impide continuar antes de modificarla.
    // Busca elementos: (?s).*\\p{L}\\s*[-\u2013\u2014]\\s*\\p{L}.*.
    // Entradas: String horario, Object idLugar, Object idEmpleado, List<Map<String, Object>> otros.
    public static void validarChoques(String horario, Object idLugar, Object idEmpleado, List<Map<String, Object>> otros) {
        List<Bloque> nuevos = bloques(horario);
        if (nuevos.isEmpty() || otros == null) return;
        for (Map<String, Object> g : otros) {
            List<Bloque> previos;
            try { previos=interpretar((String)g.get("horario_texto"),true); }
            catch(IllegalArgumentException ex){throw new IllegalArgumentException("Revisa el horario histórico del grupo "+g.get("nombre_grupo")+" (ID "+g.get("id_grupo")+"): "+ex.getMessage(),ex);}
            for (Bloque b : previos) {
                for (Bloque n : nuevos) {
                    if (!n.seCruzaCon(b)) continue;
                    boolean mismoLugar = idLugar != null && String.valueOf(idLugar).equals(String.valueOf(g.get("id_lugar")));
                    String motivo = mismoLugar ? "el mismo lugar" : "el mismo docente";
                    String aviso = String.valueOf(g.get("horario_texto")).matches("(?s).*\\p{L}\\s*[-–—]\\s*\\p{L}.*") ? " Confirma los días del horario histórico de ese grupo para descartar el conflicto." : "";
                    throw new IllegalArgumentException("Horario: el " + n + " se cruza con " + g.get("nombre_actividad")
                        + " · " + g.get("nombre_grupo") + " (" + b + "), que tiene " + motivo + "." + aviso);
                }
            }
        }
    }
}
