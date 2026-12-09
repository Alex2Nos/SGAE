/*
 * GUÍA SGCC UI13.39 | Servicio de Números de control: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/matriculas/NoControlService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: NoControlService, campo, migracion, autorizado, leer, comprobar, comprobarLibre, cargarLibre, aplicarUnoLibre.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/matriculas/NoControlService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: NoControlService, campo, migracion, autorizado, Fila, leer, comprobar, comprobarLibre, cargarLibre, aplicarUnoLibre, previsualizar, cargar, cerrado, aplicarUno, resumenProvisionales, programado, procesar, posponer (más en el archivo)
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.30.6 | Hallazgos: H10 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/matriculas/NoControlService.java
 * QUE HACE: Service: valida operaciones y permisos antes de tocar datos.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
package sgcc.modulos.matriculas;

import jakarta.servlet.http.HttpSession;
import java.sql.Date;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Pattern;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionTemplate;

/**
 * SGCC V20.15 - Transición de matrícula provisional a NoControl.
 * Un NoControl únicamente se acepta del padrón oficial cargado por personal habilitado;
 * jamás se inventa ni se calcula a partir de la matrícula o la fecha.
 * La inscripción permanece unida a id_estudiante: no se transfiere ni reescribe.
 */
@Service
public class NoControlService {
    private static final Pattern MATRICULA=Pattern.compile("[A-Za-z0-9._-]{6,30}");
    private static final Pattern OFICIAL=Pattern.compile("[0-9]{8}");
    private static final ZoneId ZONA=ZoneId.of("America/Cancun");
    private final JdbcTemplate jdbc;
    private final TransactionTemplate transacciones;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: JdbcTemplate jdbc, PlatformTransactionManager tm.
    public NoControlService(JdbcTemplate jdbc,PlatformTransactionManager tm){
        this.jdbc=jdbc;this.transacciones=new TransactionTemplate(tm);
    }
    // GUÍA: Auxiliar de campo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> f, String nombre.
    private static String campo(Map<String,Object> f,String nombre){
        Object valor=f.get(nombre);return valor==null?"":String.valueOf(valor).trim();
    }
    // GUÍA: Auxiliar de migracion: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_asignacion_no_control. Llama a: queryForObject.
    private void migracion(){
        Integer lista=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control',N'U') IS NULL THEN 0 ELSE 1 END",Integer.class);
        if(lista==null||lista!=1)throw new IllegalStateException("Ejecuta el SQL 09_TRANSICION_MATRICULA_NOCONTROL_V20_15.sql antes de usar esta sección.");
    }
    // GUÍA: Comprueba el rol de la sesión antes de permitir el flujo correspondiente.
    // Tablas SQL citadas: usuario, rol. Llama a: queryForObject.
    // Entradas: HttpSession sesion.
    private int autorizado(HttpSession sesion){
        if(sesion==null||!(sesion.getAttribute("userId") instanceof Number n))throw new SecurityException("Sesión requerida.");
        String rol=switch(String.valueOf(sesion.getAttribute("role"))){
            case "administrador" -> "Administrador";
            case "departamento" -> "Jefe de Departamento";
            default -> "";
        };
        if(rol.isEmpty())throw new SecurityException("Solo Administrador o Jefatura pueden importar NoControl oficiales.");
        Integer valido=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.usuario u JOIN dbo.rol r ON r.id_rol=u.id_rol
            WHERE u.id_usuario=? AND u.usuario_activo=1 AND r.rol_activo=1 AND r.nombre_rol=?
            """,Integer.class,n.intValue(),rol);
        if(valido==null||valido!=1)throw new SecurityException("Cuenta no autorizada.");
        return n.intValue();
    }
    private record Fila(String matricula,String noControl){}
    // GUÍA: Auxiliar de leer: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> cuerpo.
    private List<Fila> leer(Map<String,Object> cuerpo){
        if(cuerpo==null||!(cuerpo.get("filas") instanceof List<?> datos)||datos.isEmpty()||datos.size()>200)
            throw new IllegalArgumentException("Envía entre 1 y 200 equivalencias por lote.");
        List<Fila> filas=new ArrayList<>();Set<String> mat=new HashSet<>(),nc=new HashSet<>();
        for(Object o:datos){
            if(!(o instanceof Map<?,?> r))throw new IllegalArgumentException("Hay una fila de formato inválido.");
            Map<String,Object> x=new LinkedHashMap<>();r.forEach((k,v)->{if(k instanceof String s)x.put(s,v);});
            String m=campo(x,"matricula"),n=campo(x,"noControl");
            if(!MATRICULA.matcher(m).matches()||!OFICIAL.matcher(n).matches()||m.equals(n))
                throw new IllegalArgumentException("La matrícula debe tener 6-30 caracteres y el NoControl 8 dígitos diferentes.");
            if(!mat.add(m)||!nc.add(n))throw new IllegalArgumentException("El CSV contiene matrículas o NoControl repetidos.");
            filas.add(new Fila(m,n));
        }
        return filas;
    }
    /** Verifica la relación con el padrón cargado y rechaza colisiones existentes. */
    // GUÍA: Comprobación de comprobar. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: sgcc_padron_aspirante, estudiante, usuario, rol, sgcc_asignacion_no_control, sgcc_asignacion_no_control_libre. Llama a: queryForList, queryForObject.
    // Entradas: Fila f, boolean bloquear.
    private String comprobar(Fila f,boolean bloquear){
        // V20.20: los identificadores REG- no están en el padrón institucional previo.
        // Fueron generados tras comprobar la posesión de un correo, NO la identidad académica.
        if(f.matricula().startsWith("REG-"))return comprobarLibre(f,bloquear);
        String hint=bloquear?" WITH(UPDLOCK,HOLDLOCK) ":" ";
        List<Map<String,Object>> padron=jdbc.queryForList("""
            SELECT matricula,id_estudiante FROM dbo.sgcc_padron_aspirante
            WHERE matricula=? AND habilitado=1
            """,f.matricula());
        if(padron.size()!=1)throw new IllegalArgumentException("La matrícula "+f.matricula()+" no pertenece al padrón institucional habilitado.");
        Integer idEst=padron.get(0).get("id_estudiante") instanceof Number n?n.intValue():null;
        List<Map<String,Object>> estudiantes=jdbc.queryForList(
            "SELECT id_estudiante,numero_control,numero_aspirante,id_usuario,situacion_registro FROM dbo.estudiante"+hint+
            "WHERE numero_control=? OR numero_aspirante=?",f.matricula(),f.matricula());
        if(estudiantes.size()>1)throw new IllegalArgumentException("Expedientes ambiguos para matrícula "+f.matricula());
        if(estudiantes.isEmpty())return "ESPERA_ACTIVACION";
        Map<String,Object> e=estudiantes.get(0);
        int id=((Number)e.get("id_estudiante")).intValue();
        if(idEst==null||idEst!=id)throw new IllegalArgumentException("La matrícula "+f.matricula()+" no está vinculada al expediente autorizado del padrón.");
        if(Set.of("Baja","Inactivo","Cancelado","No registrado","Requiere revisión").contains(String.valueOf(e.get("situacion_registro"))))
            throw new IllegalArgumentException("Expediente suspendido o en revisión: "+f.matricula());
        if(!f.matricula().equals(String.valueOf(e.get("numero_aspirante"))))
            throw new IllegalArgumentException("La matrícula provisional guardada no coincide: "+f.matricula());
        String numeroActual=String.valueOf(e.get("numero_control"));
        if(!numeroActual.equals(f.matricula())&&!numeroActual.equals(f.noControl()))
            throw new IllegalArgumentException("El expediente ya tiene otro número de control: "+f.matricula());
        if(!(e.get("id_usuario") instanceof Number u))return "ESPERA_ACTIVACION";
        List<Map<String,Object>> cuentas=jdbc.queryForList("SELECT usuario_login FROM dbo.usuario"+hint+
            "WHERE id_usuario=? AND id_rol IN(SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante')",u.intValue());
        if(cuentas.size()!=1)throw new IllegalArgumentException("La cuenta asociada no corresponde a Estudiante.");
        String login=String.valueOf(cuentas.get(0).get("usuario_login"));
        if(numeroActual.equals(f.noControl())&&login.equals(f.noControl()))return "YA_ASIGNADO";
        if(!numeroActual.equals(f.matricula())||!login.equals(f.matricula()))
            throw new IllegalArgumentException("Cuenta o expediente desincronizados para "+f.matricula());
        Integer reservado=jdbc.queryForObject("""
            SELECT COUNT(*) FROM dbo.sgcc_asignacion_no_control
            WHERE no_control=? AND matricula<>?
            """,Integer.class,f.noControl(),f.matricula());
        if(reservado!=null&&reservado>0)
            throw new IllegalArgumentException("NoControl ya reservado para otra matrícula: "+f.noControl());
        // Evitar reservas cruzadas entre padrones anteriores y alumnos nuevos REG-.
        Integer nuevoEsquema=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NOT NULL THEN 1 ELSE 0 END",Integer.class);
        if(nuevoEsquema!=null&&nuevoEsquema==1){
            Integer libre=jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_asignacion_no_control_libre WHERE no_control=?",Integer.class,f.noControl());
            if(libre!=null&&libre>0)throw new IllegalArgumentException("NoControl ya reservado para un alumno de nuevo ingreso: "+f.noControl());
        }
        Integer otros=jdbc.queryForObject("""
            SELECT (SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE numero_control=? AND id_estudiante<>?)
                 + (SELECT COUNT(*) FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE usuario_login=? AND id_usuario<>?)
            """,Integer.class,f.noControl(),id,f.noControl(),u.intValue());
        if(otros!=null&&otros>0)throw new IllegalArgumentException("NoControl ya asignado a otra persona: "+f.noControl());
        return "LISTO_PARA_CAMBIO";
    }
    /**
     * Equivalencias de alumnado autoinscrito sin matrícula. La relación oficial la aporta
     * Jefatura/Administración; nunca se genera automáticamente a partir de un REG-.
     * Tabla: sgcc_autoregistro_libre. No modifica inscripciones (usan id_estudiante).
     */
    // GUÍA: Comprobación de comprobar libre. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: sgcc_autoregistro_libre, estudiante, usuario, rol, sgcc_asignacion_no_control, sgcc_asignacion_no_control_libre. Llama a: queryForList, queryForObject.
    // Entradas: Fila f, boolean bloquear.
    private String comprobarLibre(Fila f,boolean bloquear){
        String hint=bloquear?" WITH(UPDLOCK,HOLDLOCK) ":" ";
        List<Map<String,Object>> registros=jdbc.queryForList("""
            SELECT identificador_provisional,id_estudiante FROM dbo.sgcc_autoregistro_libre
            WHERE identificador_provisional=? AND consumido=1 AND id_estudiante IS NOT NULL
            """,f.matricula());
        if(registros.size()!=1)throw new IllegalArgumentException("Registro provisional desconocido: "+f.matricula());
        int est=((Number)registros.get(0).get("id_estudiante")).intValue();
        List<Map<String,Object>> alumnos=jdbc.queryForList(
            "SELECT numero_control,id_usuario,situacion_registro FROM dbo.estudiante"+hint+" WHERE id_estudiante=?",est);
        if(alumnos.size()!=1||!(alumnos.get(0).get("id_usuario") instanceof Number n))
            throw new IllegalArgumentException("El identificador provisional no tiene una cuenta válida.");
        Map<String,Object> alumno=alumnos.get(0);
        if(Set.of("Baja","Inactivo","Cancelado","No registrado","Requiere revisión").contains(String.valueOf(alumno.get("situacion_registro"))))
            throw new IllegalArgumentException("El expediente provisional está restringido.");
        int uid=n.intValue();
        List<Map<String,Object>> cuentas=jdbc.queryForList(
            "SELECT usuario_login,usuario_activo FROM dbo.usuario"+hint+" WHERE id_usuario=? "+
            "AND id_rol IN(SELECT id_rol FROM dbo.rol WHERE nombre_rol=N'Estudiante')",uid);
        if(cuentas.size()!=1||!Boolean.TRUE.equals(cuentas.get(0).get("usuario_activo")))
            throw new IllegalArgumentException("La cuenta provisional no está activa.");
        String anterior=String.valueOf(alumno.get("numero_control"));
        String login=String.valueOf(cuentas.get(0).get("usuario_login"));
        if(anterior.equals(f.noControl())&&login.equals(f.noControl()))return "YA_ASIGNADO";
        if(!anterior.equals(f.matricula())||!login.equals(f.matricula()))
            throw new IllegalArgumentException("La cuenta provisional y el expediente no coinciden.");
        Integer colisiones=jdbc.queryForObject("""
            SELECT (SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE numero_control=? AND id_estudiante<>?)
                 + (SELECT COUNT(*) FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE usuario_login=? AND id_usuario<>?)
                 + (SELECT COUNT(*) FROM dbo.sgcc_asignacion_no_control WHERE no_control=?)
                 + (SELECT COUNT(*) FROM dbo.sgcc_asignacion_no_control_libre WHERE no_control=? AND identificador_provisional<>?)
            """,Integer.class,f.noControl(),est,f.noControl(),uid,f.noControl(),f.noControl(),f.matricula());
        if(colisiones!=null&&colisiones>0)throw new IllegalArgumentException("NoControl ocupado o reservado: "+f.noControl());
        return "LISTO_PARA_CAMBIO";
    }
    /** REG- -> NoControl oficial: crear una relación separada sin falsificar el padrón institucional. */
    // GUÍA: Consulta o preparación de cargar libre. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tablas SQL citadas: sgcc_asignacion_no_control_libre. Llama a: queryForList, update.
    // Entradas: Fila f, String estado, int actor.
    private void cargarLibre(Fila f,String estado,int actor){
        List<Map<String,Object>> previo=jdbc.queryForList("""
            SELECT no_control,estado FROM dbo.sgcc_asignacion_no_control_libre WITH(UPDLOCK,HOLDLOCK)
            WHERE identificador_provisional=?
            """,f.matricula());
        if(!previo.isEmpty()){
            if(!f.noControl().equals(String.valueOf(previo.get(0).get("no_control")).trim()))
                throw new IllegalArgumentException("Ya existe otra equivalencia para "+f.matricula());
            if("Revision".equals(String.valueOf(previo.get(0).get("estado"))))
                jdbc.update("UPDATE dbo.sgcc_asignacion_no_control_libre SET estado=N'Pendiente',detalle=NULL WHERE identificador_provisional=?",f.matricula());
            return;
        }
        jdbc.update("""
            INSERT dbo.sgcc_asignacion_no_control_libre(identificador_provisional,no_control,estado,id_usuario_autorizo)
            VALUES(?,?,?,?)
            """,f.matricula(),f.noControl(),"YA_ASIGNADO".equals(estado)?"Aplicado":"Pendiente",actor);
        if("YA_ASIGNADO".equals(estado))jdbc.update("""
            UPDATE dbo.sgcc_asignacion_no_control_libre SET aplicado_en=SYSDATETIME() WHERE identificador_provisional=?
            """,f.matricula());
    }
    // GUÍA: Auxiliar de aplicar uno libre: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_asignacion_no_control_libre, sgcc_autoregistro_libre, estudiante, usuario, auditoria. Llama a: queryForList, queryForMap, update.
    // Entradas: String provisional.
    private String aplicarUnoLibre(String provisional){
        if(!cerrado())return "VENTANA_ABIERTA";
        List<Map<String,Object>> filas=jdbc.queryForList("""
            SELECT identificador_provisional,no_control FROM dbo.sgcc_asignacion_no_control_libre WITH(UPDLOCK,HOLDLOCK)
            WHERE identificador_provisional=? AND estado=N'Pendiente'
            """,provisional);
        if(filas.isEmpty())return "SIN_CAMBIO";
        Fila f=new Fila(provisional,String.valueOf(filas.get(0).get("no_control")).trim());
        String estado=comprobarLibre(f,true);
        if("LISTO_PARA_CAMBIO".equals(estado)){
            Map<String,Object> e=jdbc.queryForMap("""
                SELECT e.id_estudiante,e.id_usuario FROM dbo.sgcc_autoregistro_libre l
                JOIN dbo.estudiante e ON e.id_estudiante=l.id_estudiante
                WHERE l.identificador_provisional=? AND l.consumido=1
                """,provisional);
            int est=((Number)e.get("id_estudiante")).intValue();
            int uid=((Number)e.get("id_usuario")).intValue();
            // V20.28.4: la equivalencia REG- -> NoControl se recibe del listado OFICIAL
            // revisado por Jefatura. Sólo entonces se abandona el estado de identidad pendiente.
            // La inscripción sigue con estado_admision=Pendiente: Secretaría debe validarla aparte.
            if(jdbc.update("""
                UPDATE dbo.estudiante SET numero_control=?,
                    situacion_registro=CASE WHEN situacion_registro=N'Pendiente de validación'
                                            THEN N'Activo' ELSE situacion_registro END
                WHERE id_estudiante=? AND numero_control=?
                """,f.noControl(),est,provisional)!=1)
                throw new IllegalStateException("El expediente provisional cambió durante la asignación.");
            if(jdbc.update("UPDATE dbo.usuario SET usuario_login=? WHERE id_usuario=? AND usuario_login=?",f.noControl(),uid,provisional)!=1)
                throw new IllegalStateException("La cuenta provisional cambió durante la asignación.");
            jdbc.update("""
                INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
                SELECT id_usuario_autorizo,N'ASIGNAR_NOCONTROL_LIBRE',N'estudiante',?, ?,SYSDATETIME()
                FROM dbo.sgcc_asignacion_no_control_libre WHERE identificador_provisional=?
                """,String.valueOf(est),"Usuario provisional "+provisional+" convertido a NoControl oficial",provisional);
        }
        jdbc.update("""
            UPDATE dbo.sgcc_asignacion_no_control_libre SET estado=N'Aplicado',detalle=NULL,aplicado_en=SYSDATETIME()
            WHERE identificador_provisional=?
            """,provisional);
        return "APLICADO";
    }
    // GUÍA: Auxiliar de previsualizar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: Map<String, Object> cuerpo, HttpSession sesion.
    public ResponseEntity<?> previsualizar(Map<String,Object> cuerpo,HttpSession sesion){
        autorizado(sesion);migracion();List<Map<String,Object>> salida=new ArrayList<>();
        for(Fila f:leer(cuerpo))salida.add(Map.of("matricula",f.matricula(),"noControl",f.noControl(),"estado",comprobar(f,false)));
        return ResponseEntity.ok(Map.of("filas",salida,"cantidad",salida.size(),"mensaje","Previsualización sin escrituras."));
    }
    // GUÍA: Consulta o preparación de cargar. Revisar los criterios de selección y el resultado que usa la función llamadora.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: sgcc_asignacion_no_control, auditoria.
    // Entradas: Map<String, Object> cuerpo, HttpSession sesion.
    @Transactional
    public ResponseEntity<?> cargar(Map<String,Object> cuerpo,HttpSession sesion){
        int actor=autorizado(sesion);migracion();List<Fila> filas=leer(cuerpo);
        // La relación es preparada por el personal, y nunca se aplica mientras la ventana esté abierta.
        for(Fila f:filas){
            String estado=comprobar(f,true);
            if(f.matricula().startsWith("REG-")){
                cargarLibre(f,estado,actor);
                continue;
            }
            List<Map<String,Object>> previos=jdbc.queryForList("SELECT no_control,estado FROM dbo.sgcc_asignacion_no_control WITH(UPDLOCK,HOLDLOCK) WHERE matricula=?",f.matricula());
            if(!previos.isEmpty()){
                if(!f.noControl().equals(String.valueOf(previos.get(0).get("no_control")).trim()))
                    throw new IllegalArgumentException("Ya existe una relación distinta para "+f.matricula()+". Solicita revisión institucional.");
                if("Revision".equals(String.valueOf(previos.get(0).get("estado"))))
                    jdbc.update("UPDATE dbo.sgcc_asignacion_no_control SET estado=N'Pendiente',detalle=NULL WHERE matricula=?",f.matricula());
                continue;
            }
            jdbc.update("""
                INSERT dbo.sgcc_asignacion_no_control(matricula,no_control,estado,id_usuario_autorizo)
                VALUES(?,?,?,?)
                """,f.matricula(),f.noControl(),"YA_ASIGNADO".equals(estado)?"Aplicado":"Pendiente",actor);
            if("YA_ASIGNADO".equals(estado))jdbc.update("UPDATE dbo.sgcc_asignacion_no_control SET aplicado_en=SYSDATETIME() WHERE matricula=?",f.matricula());
        }
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,detalle,fecha)
            VALUES(?,N'CARGAR_NOCONTROL_OFICIAL',N'sgcc_asignacion_no_control',?,SYSDATETIME())
            """,actor,"Equivalencias verificadas: "+filas.size());
        return ResponseEntity.ok(Map.of("mensaje","Equivalencias oficiales recibidas. El sistema las aplicará cuando cierre el periodo.","cantidad",filas.size()));
    }
    // GUÍA: Auxiliar de cerrado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_ventana_activacion. Llama a: queryForList.
    private boolean cerrado(){
        List<Map<String,Object>> v=jdbc.queryForList("""
            SELECT habilitado,fecha_inicio,fecha_fin,cierre_confirmado_en FROM dbo.sgcc_ventana_activacion WITH(UPDLOCK,HOLDLOCK)
            WHERE id_ventana=1
            """);
        if(v.isEmpty())return false;
        LocalDate hoy=LocalDate.now(ZONA);
        LocalDate ini=((Date)v.get(0).get("fecha_inicio")).toLocalDate();
        LocalDate fin=((Date)v.get(0).get("fecha_fin")).toLocalDate();
        boolean habilitado=Boolean.TRUE.equals(v.get(0).get("habilitado"));
        // Puede concluir por fecha o por cierre explícito una vez iniciado.
        boolean cerradoAdministrativamente=hoy.isAfter(fin)||(!habilitado&&!hoy.isBefore(ini)
            &&v.get(0).get("cierre_confirmado_en")!=null);
        // V20.28.4: el número oficial se recibe siete días después de la fecha fin.
        // Un cierre anticipado no acorta el plazo. Sólo listas institucionales autorizadas.
        return cerradoAdministrativamente && PlazoValidacionInstitucional.puedeAplicar(hoy,fin);
    }
    /** Una equivalencia se aplica por transacción; conserva id_estudiante y id_usuario. */
    // GUÍA: Auxiliar de aplicar uno: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_asignacion_no_control, estudiante, usuario, auditoria. Llama a: queryForList, queryForMap, update.
    // Entradas: String matricula.
    private String aplicarUno(String matricula){
        if(!cerrado())return "VENTANA_ABIERTA";
        List<Map<String,Object>> filas=jdbc.queryForList("""
            SELECT matricula,no_control FROM dbo.sgcc_asignacion_no_control WITH(UPDLOCK,HOLDLOCK)
            WHERE matricula=? AND estado=N'Pendiente'
            """,matricula);
        if(filas.isEmpty())return "SIN_CAMBIO";
        Fila f=new Fila(matricula,String.valueOf(filas.get(0).get("no_control")).trim());
        String estado=comprobar(f,true);
        if("ESPERA_ACTIVACION".equals(estado))return estado;
        if("LISTO_PARA_CAMBIO".equals(estado)){
            Map<String,Object> e=jdbc.queryForMap("SELECT id_estudiante,id_usuario FROM dbo.estudiante WHERE numero_control=? AND numero_aspirante=?",matricula,matricula);
            int est=((Number)e.get("id_estudiante")).intValue();
            int usuario=((Number)e.get("id_usuario")).intValue();
            if(jdbc.update("UPDATE dbo.estudiante SET numero_control=? WHERE id_estudiante=? AND numero_control=?",f.noControl(),est,matricula)!=1)
                throw new IllegalStateException("El expediente cambió durante la asignación.");
            if(jdbc.update("UPDATE dbo.usuario SET usuario_login=? WHERE id_usuario=? AND usuario_login=?",f.noControl(),usuario,matricula)!=1)
                throw new IllegalStateException("La cuenta cambió durante la asignación.");
            jdbc.update("""
                INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
                SELECT id_usuario_autorizo,N'ASIGNAR_NOCONTROL',N'estudiante',?, ?,SYSDATETIME()
                FROM dbo.sgcc_asignacion_no_control WHERE matricula=?
                """,String.valueOf(est),"Matrícula provisional "+matricula+" actualizada a NoControl oficial",matricula);
        }
        jdbc.update("UPDATE dbo.sgcc_asignacion_no_control SET estado=N'Aplicado',detalle=NULL,aplicado_en=SYSDATETIME() WHERE matricula=?",matricula);
        return "APLICADO";
    }
    /** V20.28.4: Registro provisional REG-.. se conserva sin NoControl hasta que Servicios Escolares
     * entregue la relación oficial. Nunca se borra un expediente sólo por no aparecer en el listado. */
    // GUÍA: Auxiliar de resumen provisionales: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_autoregistro_libre, sgcc_asignacion_no_control_libre, sgcc_ventana_activacion. Llama a: queryForObject, queryForMap, queryForList.
    // Entradas: HttpSession sesion.
    public ResponseEntity<?> resumenProvisionales(HttpSession sesion){
        autorizado(sesion);
        Integer existe=jdbc.queryForObject("""
            SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_autoregistro_libre',N'U') IS NOT NULL
               AND OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NOT NULL THEN 1 ELSE 0 END
            """,Integer.class);
        if(existe==null||existe!=1)
            return ResponseEntity.status(409).body(Map.of("mensaje","Falta el SQL 10 de autorregistro sin padrón."));
        Map<String,Object> datos=jdbc.queryForMap("""
            SELECT COUNT(*) AS totalProvisionales,
              COALESCE(SUM(CASE WHEN n.estado=N'Aplicado' THEN 1 ELSE 0 END),0) AS confirmados,
              COALESCE(SUM(CASE WHEN n.estado=N'Pendiente' THEN 1 ELSE 0 END),0) AS enEspera,
              COALESCE(SUM(CASE WHEN n.estado=N'Revision' THEN 1 ELSE 0 END),0) AS revision,
              COALESCE(SUM(CASE WHEN n.identificador_provisional IS NULL THEN 1 ELSE 0 END),0) AS sinRelacionOficial
            FROM dbo.sgcc_autoregistro_libre r
            LEFT JOIN dbo.sgcc_asignacion_no_control_libre n
              ON n.identificador_provisional=r.identificador_provisional
            WHERE r.consumido=1
            """);
        List<Map<String,Object>> ventana=jdbc.queryForList("""
            SELECT fecha_fin FROM dbo.sgcc_ventana_activacion WHERE id_ventana=1
            """);
        String desde=ventana.isEmpty()?"No configurada":
            PlazoValidacionInstitucional.primeraFecha(
                ((Date)ventana.get(0).get("fecha_fin")).toLocalDate()).toString();
        return ResponseEntity.ok(Map.of("conteos",datos,"aplicarDesde",desde,
            "nota","Sin equivalencia oficial no significa baja confirmada: revisar con Servicios Escolares."));
    }

    /** Procesamiento automático recurrente: nunca asigna antes del cierre, ni inventa números. */
    // GUÍA: Auxiliar de programado: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_asignacion_no_control. Llama a: queryForObject.
    @Scheduled(fixedDelayString="${sgcc.no-control.intervalo-ms:60000}",initialDelay=30000)
    public void programado(){
        try{
            Integer existe=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control',N'U') IS NULL THEN 0 ELSE 1 END",Integer.class);
            if(existe==null||existe!=1)return;
            procesar();
        }catch(RuntimeException ex){
            // Se mantiene pendiente y el siguiente ciclo reintenta. No exponer datos personales en logs.
            System.err.println("SGCC NoControl: no fue posible completar una ejecución; revisar SQL/estado de asignaciones.");
        }
    }
    // GUÍA: Auxiliar de procesar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_asignacion_no_control, estudiante, sgcc_asignacion_no_control_libre. Llama a: queryForList, update, queryForObject.
    private Map<String,Integer> procesar(){
        List<String> pendientes=jdbc.queryForList("SELECT TOP(200) a.matricula FROM dbo.sgcc_asignacion_no_control a WHERE a.estado=N'Pendiente' AND (a.reintentar_desde IS NULL OR a.reintentar_desde<=SYSUTCDATETIME()) ORDER BY CASE WHEN EXISTS(SELECT 1 FROM dbo.estudiante e WHERE (e.numero_control=a.matricula OR e.numero_aspirante=a.matricula) AND e.id_usuario IS NOT NULL) THEN 0 ELSE 1 END,a.registrado_en,a.matricula",String.class);
        int aplicados=0,enEspera=0,enRevision=0;
        for(String m:pendientes){
            try{
                String r=transacciones.execute(st->aplicarUno(m));
                if("APLICADO".equals(r))aplicados++;
                else if("ESPERA_ACTIVACION".equals(r)){enEspera++; posponer(false,m);}
                else if("VENTANA_ABIERTA".equals(r))break;
            }catch(org.springframework.dao.DataAccessException ex){
                enEspera++; posponer(false,m); // Un error SQL no demuestra un conflicto de identidad.
            }catch(RuntimeException ex){
                enRevision++;
                try{transacciones.executeWithoutResult(st->jdbc.update("""
                    UPDATE dbo.sgcc_asignacion_no_control SET estado=N'Revision',detalle=N'No se pudo verificar la equivalencia; revisión manual requerida.'
                    WHERE matricula=? AND estado=N'Pendiente'
                    """,m));}catch(RuntimeException ignored){/* se podrá reintentar en próximo ciclo */}
            }
        }
        // V20.20: el mismo programador también convierte identificadores REG-.
        Integer libre=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NULL THEN 0 ELSE 1 END",Integer.class);
        if(libre!=null&&libre==1){
            List<String> registros=jdbc.queryForList("""
                SELECT TOP(200) identificador_provisional FROM dbo.sgcc_asignacion_no_control_libre
                WHERE estado=N'Pendiente' AND (reintentar_desde IS NULL OR reintentar_desde<=SYSUTCDATETIME()) ORDER BY registrado_en,identificador_provisional
                """,String.class);
            for(String provisional:registros){
                try{
                    String resultado=transacciones.execute(st->aplicarUnoLibre(provisional));
                    if("APLICADO".equals(resultado))aplicados++;
                    else if("VENTANA_ABIERTA".equals(resultado))break;
                    else if(!"APLICADO".equals(resultado))posponer(true,provisional);
                }catch(org.springframework.dao.DataAccessException ex){
                    enEspera++;posponer(true,provisional);
                }catch(RuntimeException ex){
                    enRevision++;
                    try{transacciones.executeWithoutResult(st->jdbc.update("""
                        UPDATE dbo.sgcc_asignacion_no_control_libre SET estado=N'Revision',
                            detalle=N'No se pudo verificar la equivalencia; revisión manual requerida.'
                        WHERE identificador_provisional=? AND estado=N'Pendiente'
                        """,provisional));}catch(RuntimeException ignored){/* reintentar por mantenimiento */}
                }
            }
        }
        return Map.of("aplicados",aplicados,"enEspera",enEspera,"revision",enRevision);
    }
    // H10: una fila en espera cede lugar a las demás; no se elimina ni se descarta automáticamente.
    // GUÍA: Auxiliar de posponer: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: sgcc_asignacion_no_control_libre, sgcc_asignacion_no_control. Llama a: update.
    // Entradas: boolean libre, String identificador.
    private void posponer(boolean libre,String identificador){
        try{transacciones.executeWithoutResult(st->jdbc.update(libre?
            "UPDATE dbo.sgcc_asignacion_no_control_libre SET reintentar_desde=DATEADD(MINUTE,5,SYSUTCDATETIME()) WHERE identificador_provisional=? AND estado=N'Pendiente'":
            "UPDATE dbo.sgcc_asignacion_no_control SET reintentar_desde=DATEADD(MINUTE,5,SYSUTCDATETIME()) WHERE matricula=? AND estado=N'Pendiente'",identificador));}
        catch(RuntimeException ex){System.err.println("SGCC NoControl: no fue posible programar el siguiente intento.");}
    }
    // GUÍA: Auxiliar de aplicar: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession sesion.
    public ResponseEntity<?> aplicar(HttpSession sesion){
        autorizado(sesion);migracion();
        if(!Boolean.TRUE.equals(transacciones.execute(st->cerrado())))
            return ResponseEntity.status(409).body(Map.of("mensaje","El NoControl sólo se aplica siete días después del fin del periodo, con relación oficial autorizada. No se modificó ninguna matrícula."));
        return ResponseEntity.ok(procesar());
    }
    // GUÍA: Comprobación de estado. Revisar qué condición permite o impide continuar antes de modificarla.
    // Tablas SQL citadas: sgcc_asignacion_no_control, sgcc_asignacion_no_control_libre. Llama a: queryForList, queryForObject.
    // Entradas: HttpSession sesion.
    public ResponseEntity<?> estado(HttpSession sesion){
        autorizado(sesion);migracion();
        List<Map<String,Object>> filas=jdbc.queryForList("""
            SELECT m.matricula,m.no_control AS noControl,m.estado,m.detalle,m.registrado_en AS registradoEn,m.aplicado_en AS aplicadoEn
            FROM dbo.sgcc_asignacion_no_control m
            ORDER BY CASE WHEN m.estado=N'Revision' THEN 0 ELSE 1 END,m.registrado_en DESC,m.matricula
            """);
        List<Map<String,Object>> conteos=jdbc.queryForList("""
            SELECT estado,COUNT(*) AS total FROM dbo.sgcc_asignacion_no_control GROUP BY estado
            """);
        Integer libre=jdbc.queryForObject("SELECT CASE WHEN OBJECT_ID(N'dbo.sgcc_asignacion_no_control_libre',N'U') IS NULL THEN 0 ELSE 1 END",Integer.class);
        if(libre!=null&&libre==1){
            filas.addAll(jdbc.queryForList("""
                SELECT identificador_provisional AS matricula,no_control AS noControl,
                    estado,detalle,registrado_en AS registradoEn,aplicado_en AS aplicadoEn
                FROM dbo.sgcc_asignacion_no_control_libre ORDER BY registrado_en DESC
                """));
            conteos.addAll(jdbc.queryForList("""
                SELECT estado,COUNT(*) AS total FROM dbo.sgcc_asignacion_no_control_libre GROUP BY estado
                """));
        }
        Map<String,Integer> resumen=new LinkedHashMap<>();int total=0;
        for(Map<String,Object> c:conteos){int cantidad=((Number)c.get("total")).intValue();
            resumen.merge(String.valueOf(c.get("estado")),cantidad,Integer::sum);total+=cantidad;}
        return ResponseEntity.ok(Map.of("filas",filas,"cantidad",total,"resumen",resumen));
    }
}
