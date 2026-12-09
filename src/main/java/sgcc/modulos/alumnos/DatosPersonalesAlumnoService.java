/*
 * GUÍA SGCC UI13.39 | Servicio de Expediente estudiantil: contiene las operaciones y reglas que se ejecutan en el servidor. Revisar validaciones, consultas y métodos que lo invocan.
 * Ubicación: src/main/java/sgcc/modulos/alumnos/DatosPersonalesAlumnoService.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: DatosPersonalesAlumnoService, usuario, propios, solicitarTelefono, confirmarTelefono.
 * Segmentos API: /api/auth/mi-correo.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/alumnos/DatosPersonalesAlumnoService.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: Desafio, DatosPersonalesAlumnoService, usuario, propios, solicitarTelefono, confirmarTelefono
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* V20.30.10 M09: reserva sin respuesta se muestra como incierta; no reenviar automáticamente. */
/* SGCC V20.30.6 | Hallazgos: I09, I10 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
package sgcc.modulos.alumnos;

import jakarta.servlet.http.HttpSession;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sgcc.comun.validacion.IdentidadInclusiva;
import sgcc.modulos.autenticacion.SgccOtp;
import sgcc.modulos.autenticacion.SgccSmsGateway;

/** V20.28.3 | Mis datos: consulta propia y cambio de teléfono SOLO con confirmación SMS.
 * Matrícula, nombre, carrera, turno, etc. no tienen endpoints de modificación.
 * El cambio de correo reutiliza /api/auth/mi-correo del SGCC y su OTP existente.
 */
@Service
public class DatosPersonalesAlumnoService {
    private final JdbcTemplate jdbc;
    private final SgccSmsGateway sms;
    private final String secret;
    private final org.springframework.transaction.support.TransactionTemplate transaccion;
    private record Desafio(String telefono,String codigo,byte[] digest){}
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: JdbcTemplate jdbc, SgccSmsGateway sms, String secret, org.springframework.transaction.PlatformTransactionManager gestor.
    public DatosPersonalesAlumnoService(JdbcTemplate jdbc,SgccSmsGateway sms,@Value("${sgcc.otp.secret:}") String secret,org.springframework.transaction.PlatformTransactionManager gestor){
        this.jdbc=jdbc;this.sms=sms;this.secret=secret;this.transaccion=new org.springframework.transaction.support.TransactionTemplate(gestor);
    }
    // GUÍA: Auxiliar de usuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: HttpSession s.
    private int usuario(HttpSession s){
        if(s==null||!"alumno".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n))
            throw new SecurityException("Esta operación requiere iniciar sesión como estudiante.");
        return n.intValue();
    }
    // GUÍA: Auxiliar de propios: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: estudiante, usuario, carrera, genero_catalogo, turno, periodo, sgcc_usuario_recuperacion, sgcc_telefono_verificado, sgcc_telefono_pendiente. Llama a: queryForList.
    // Entradas: HttpSession sesion.
    public ResponseEntity<?> propios(HttpSession sesion){
        int id=usuario(sesion);
        List<Map<String,Object>> datos=jdbc.queryForList("""
            SELECT e.numero_control AS matricula,e.nombreLegalEstudiante AS nombres,
              e.primerApellidoLegalEstudiante AS primerApellido,
              e.segundoApellidoLegalEstudiante AS segundoApellido,
              c.nombre_carrera AS carrera, COALESCE(gc.nombre,e.id_genero) AS genero,
              e.semestre_actual AS semestre,e.pais_nacionalidad AS pais,
              e.idioma_comunicacion AS idioma,e.situacion_registro AS situacion,
              t.nombre_turno AS turno, p.nombre_periodo AS periodoIngreso,
              CONVERT(varchar(10),p.fecha_inicio,23) AS inicioPeriodoIngreso,
              e.correoEstudiante AS correoExpediente,
              e.telefonoEstudiante AS telefonoExpediente,
              COALESCE(r.correo,e.correoEstudiante) AS correo,
              COALESCE(r.verificado,0) AS correoVerificado,
              e.telefono_internacional AS telefono,
              CASE WHEN tv.id_usuario IS NOT NULL AND tv.telefono=e.telefono_internacional
                   THEN CAST(1 AS bit) ELSE CAST(0 AS bit) END AS telefonoVerificado,
              CASE WHEN tp.vence>SYSUTCDATETIME() THEN CASE WHEN tp.estado_envio=N'Reservado' AND tp.solicitado<=DATEADD(MINUTE,-2,SYSUTCDATETIME()) THEN N'Incierto' ELSE COALESCE(tp.estado_envio,N'Incierto') END END AS telefonoEnvio
            FROM dbo.estudiante e JOIN dbo.usuario u ON u.id_usuario=e.id_usuario
            LEFT JOIN dbo.carrera c ON c.clave_carrera=e.id_carrera
            LEFT JOIN dbo.genero_catalogo gc ON gc.codigo=e.id_genero
            LEFT JOIN dbo.turno t ON t.id_turno=e.id_turno
            LEFT JOIN dbo.periodo p ON p.id_periodo=e.id_periodo_ingreso
            LEFT JOIN dbo.sgcc_usuario_recuperacion r ON r.id_usuario=u.id_usuario
            LEFT JOIN dbo.sgcc_telefono_verificado tv ON tv.id_usuario=u.id_usuario
            LEFT JOIN dbo.sgcc_telefono_pendiente tp ON tp.id_usuario=u.id_usuario
            WHERE u.id_usuario=? AND u.usuario_activo=1
            """,id);
        if(datos.size()>1)return ResponseEntity.status(409).body(Map.of("mensaje","Vínculo de expediente ambiguo; solicita revisión."));
        if(datos.isEmpty())return ResponseEntity.status(404).body(Map.of("mensaje","No existe expediente vinculado a tu cuenta."));
        Map<String,Object> v=new LinkedHashMap<>(datos.get(0));
        return ResponseEntity.ok().header("Cache-Control","no-store").body(v);
    }
    // V20.28.8: conservar la pausa de reenvío aunque el proveedor rechace el mensaje.
    // GUÍA: Auxiliar de solicitar telefono: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Tablas SQL citadas: usuario, estudiante, sgcc_telefono_pendiente, sgcc_telefono_cuota. Llama a: isBlank, queryForList, queryForObject, update.
    // Entradas: HttpSession s, Map<String, String> datos.
    public ResponseEntity<?> solicitarTelefono(HttpSession s,Map<String,String> datos){
        int id=usuario(s);
        String nuevo=datos==null?"":IdentidadInclusiva.normalizarTelefono(datos.get("telefono"));
        if(nuevo==null||!IdentidadInclusiva.telefonoValido(nuevo)||nuevo.isBlank())
            return ResponseEntity.badRequest().body(Map.of("mensaje","Escribe un teléfono con prefijo internacional válido."));
        String clave=datos==null?"":datos.getOrDefault("contrasena","");
        // K12: reservar cuota y desafío en una transacción corta; enviar después del commit.
        Object reservado=transaccion.execute(tx->{
        List<Map<String,Object>> cuenta=jdbc.queryForList("SELECT contrasena_hash FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=? AND usuario_activo=1",id);
        if(cuenta.size()!=1||!bcrypt.matches(clave,String.valueOf(cuenta.get(0).get("contrasena_hash"))))
            return ResponseEntity.status(403).body(Map.of("mensaje","La contraseña actual no es correcta."));
        if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",Integer.class,id)))return ResponseEntity.status(409).body(Map.of("mensaje","Vínculo de expediente no inequívoco."));
        if(secret.length()<32)throw new sgcc.modulos.autenticacion.ServicioVerificacionException(sgcc.modulos.autenticacion.ServicioVerificacionException.Motivo.CONFIGURACION);
        sms.comprobarConfiguracion();
        List<Map<String,Object>> prev=jdbc.queryForList("""
            SELECT solicitado,estado_envio FROM dbo.sgcc_telefono_pendiente WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?
            """,id);
        if(!prev.isEmpty()){
            Integer reciente=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.sgcc_telefono_pendiente
                WHERE id_usuario=? AND solicitado>DATEADD(MINUTE,-2,SYSUTCDATETIME())
                """,Integer.class,id);
            if(reciente!=null&&reciente>0)return ResponseEntity.status(429).body(Map.of("mensaje","Espera dos minutos antes de pedir otro código."));
        }
        // J13: confirmar/eliminar el OTP no reinicia el límite de envíos (5 por día UTC y pausa de 2 minutos).
        int cuota=jdbc.update("""
            UPDATE dbo.sgcc_telefono_cuota SET envios=CASE WHEN dia=CONVERT(date,SYSUTCDATETIME()) THEN envios+1 ELSE 1 END,
              dia=CONVERT(date,SYSUTCDATETIME()),ultimo=SYSUTCDATETIME()
            WHERE id_usuario=? AND (dia<>CONVERT(date,SYSUTCDATETIME()) OR envios<5)
              AND ultimo<=DATEADD(MINUTE,-2,SYSUTCDATETIME())
            """,id);
        if(cuota==0){
            if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_telefono_cuota WHERE id_usuario=?",Integer.class,id)>0)
                return ResponseEntity.status(429).body(Map.of("mensaje","Límite de solicitudes de teléfono; inténtalo más tarde."));
            jdbc.update("INSERT dbo.sgcc_telefono_cuota(id_usuario,dia,envios,ultimo) VALUES(?,CONVERT(date,SYSUTCDATETIME()),1,SYSUTCDATETIME())",id);
        }
        String codigo=SgccOtp.codigo();byte[] digest=SgccOtp.hash(secret,"CAMBIO-TELEFONO",String.valueOf(id),codigo);
        if(prev.isEmpty())jdbc.update("""
            INSERT dbo.sgcc_telefono_pendiente(id_usuario,telefono_nuevo,hash_sms,vence,estado_envio)
            VALUES(?,?,?,DATEADD(MINUTE,10,SYSUTCDATETIME()),N'Reservado')
            """,id,nuevo,digest);
        else jdbc.update("""
            UPDATE dbo.sgcc_telefono_pendiente SET telefono_nuevo=?,hash_sms=?,vence=DATEADD(MINUTE,10,SYSUTCDATETIME()),
               intentos=0,solicitado=SYSUTCDATETIME(),estado_envio=N'Reservado',proveedor_sid=NULL WHERE id_usuario=?
            """,nuevo,digest,id);
        return new Desafio(nuevo,codigo,digest);
        });
        if(reservado instanceof ResponseEntity<?> respuesta)return respuesta;
        Desafio desafio=(Desafio)java.util.Objects.requireNonNull(reservado);
        SgccSmsGateway.ResultadoEnvio envio;
        try {envio=sms.enviarConResultado(desafio.telefono(),"SGCC: codigo para cambiar telefono "+desafio.codigo()+". Vigente 10 minutos. No lo compartas.");}
        catch(sgcc.modulos.autenticacion.ServicioVerificacionException ex){envio=new SgccSmsGateway.ResultadoEnvio("Incierto",null);}
        if("Incierto".equals(envio.estado())){
            // No reenviar automáticamente ni invalidar un desafío posterior.
            int incierto=jdbc.update("UPDATE dbo.sgcc_telefono_pendiente SET estado_envio=N'Incierto' WHERE id_usuario=? AND hash_sms=?",id,desafio.digest());
            if(incierto!=1)return ResponseEntity.status(409).body(Map.of("mensaje","La solicitud cambió o fue utilizada. Consulta tu teléfono actual."));
            return ResponseEntity.status(202).body(Map.of("mensaje","No se confirmó el envío. Si recibes el código, puedes validarlo; si no, solicita otro después de dos minutos. No se cambió tu teléfono."));
        }
        if("Rechazado".equals(envio.estado())){
            int rechazo=jdbc.update("UPDATE dbo.sgcc_telefono_pendiente SET estado_envio=N'Rechazado',vence=SYSUTCDATETIME() WHERE id_usuario=? AND hash_sms=?",id,desafio.digest());
            if(rechazo!=1)return ResponseEntity.status(409).body(Map.of("mensaje","La solicitud cambió. Consulta tu teléfono actual."));
            return ResponseEntity.status(503).body(Map.of("mensaje","El proveedor rechazó el SMS. No se cambió tu teléfono. Respeta la pausa antes de solicitar otro."));
        }
        int marcado=jdbc.update("UPDATE dbo.sgcc_telefono_pendiente SET estado_envio=N'Aceptado',proveedor_sid=? WHERE id_usuario=? AND hash_sms=?",envio.referencia(),id,desafio.digest());
        if(marcado!=1)return ResponseEntity.status(409).body(Map.of("mensaje","La solicitud ya cambió o fue utilizada. Consulta tu teléfono actual antes de solicitar otro código."));
        return ResponseEntity.ok(Map.of("mensaje","El proveedor aceptó la solicitud SMS; la entrega no está garantizada. Confirma el código para guardar el cambio."));
    }
    // GUÍA: Operación de confirmar telefono. Revisar sus entradas y las comprobaciones que preceden a la operación.
    // Tiene @Transactional: Spring agrupa las operaciones de base de datos de este método. Tablas SQL citadas: usuario, estudiante, sgcc_telefono_pendiente, sgcc_telefono_verificado, auditoria.
    // Entradas: HttpSession sesion, String codigo.
    @Transactional
    public ResponseEntity<?> confirmarTelefono(HttpSession sesion,String codigo){
        int id=usuario(sesion);
        if(secret.length()<32)throw new sgcc.modulos.autenticacion.ServicioVerificacionException(sgcc.modulos.autenticacion.ServicioVerificacionException.Motivo.CONFIGURACION);
        if(codigo==null||!codigo.matches("[0-9]{6}"))
            return ResponseEntity.badRequest().body(Map.of("mensaje","El código debe contener seis dígitos."));
        if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=? AND usuario_activo=1",Integer.class,id))||!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",Integer.class,id)))return ResponseEntity.status(409).body(Map.of("mensaje","Vínculo de expediente no inequívoco."));
        List<Map<String,Object>> items=jdbc.queryForList("""
            SELECT telefono_nuevo,hash_sms,intentos FROM dbo.sgcc_telefono_pendiente WITH(UPDLOCK,HOLDLOCK)
            WHERE id_usuario=? AND vence>SYSUTCDATETIME() AND intentos<5
            """,id);
        if(items.isEmpty())return ResponseEntity.status(400).body(Map.of("mensaje","Código vencido o agotado. Solicita uno nuevo."));
        Map<String,Object> d=items.get(0);
        if(!SgccOtp.mismo((byte[])d.get("hash_sms"),SgccOtp.hash(secret,"CAMBIO-TELEFONO",String.valueOf(id),codigo))){
            jdbc.update("UPDATE dbo.sgcc_telefono_pendiente SET intentos=intentos+1 WHERE id_usuario=?",id);
            return ResponseEntity.status(400).body(Map.of("mensaje","Código incorrecto o agotado."));
        }
        // K10: el registro afectado es el expediente, no la cuenta.
        Integer expediente=jdbc.queryForObject("SELECT id_estudiante FROM dbo.estudiante WHERE id_usuario=?",Integer.class,id);
        String tel=String.valueOf(d.get("telefono_nuevo"));
        if(jdbc.update("UPDATE dbo.estudiante SET telefono_internacional=? WHERE id_usuario=?",tel,id)!=1)throw new IllegalStateException("Vínculo de expediente modificado");
        int n=jdbc.update("UPDATE dbo.sgcc_telefono_verificado SET telefono=?,confirmado=SYSUTCDATETIME() WHERE id_usuario=?",tel,id);
        if(n==0)jdbc.update("INSERT dbo.sgcc_telefono_verificado(id_usuario,telefono) VALUES(?,?)",id,tel);
        jdbc.update("DELETE FROM dbo.sgcc_telefono_pendiente WHERE id_usuario=?",id);
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
            VALUES(?,N'TELEFONO_VERIFICADO',N'estudiante',?,N'Contacto telefónico cambiado tras código SMS',SYSDATETIME())
            """,id,String.valueOf(expediente));
        return ResponseEntity.ok(Map.of("mensaje","Teléfono verificado y actualizado."));
    }
}
