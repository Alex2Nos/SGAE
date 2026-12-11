// [BÁSICO] Código de Java / alumnos que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/alumnos/DatosPersonalesAlumnoService.java.md
package sgae.modulos.alumnos;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.beans.factory.annotation.Value;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.http.ResponseEntity;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.jdbc.core.JdbcTemplate;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Service;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.transaction.annotation.Transactional;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.validacion.IdentidadInclusiva;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.SgaeOtp;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.autenticacion.SgaeSmsGateway;

// [BÁSICO] Clase DatosPersonalesAlumnoService: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Service
public class DatosPersonalesAlumnoService {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final JdbcTemplate jdbc;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final SgaeSmsGateway sms;
    // [BÁSICO] Prepara un valor llamado secret; se reutiliza en las instrucciones siguientes.
    private final String secret;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final org.springframework.transaction.support.TransactionTemplate transaccion;
    // [BÁSICO] Prepara un valor llamado Desafio; se reutiliza en las instrucciones siguientes.
    private record Desafio(String telefono,String codigo,byte[] digest){}
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private final BCryptPasswordEncoder bcrypt=new BCryptPasswordEncoder();
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado <init>; se reutiliza en las instrucciones siguientes.
    public DatosPersonalesAlumnoService(JdbcTemplate jdbc,SgaeSmsGateway sms,@Value("${sgae.otp.secret:}") String secret,org.springframework.transaction.PlatformTransactionManager gestor){
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        this.jdbc=jdbc;this.sms=sms;this.secret=secret;this.transaccion=new org.springframework.transaction.support.TransactionTemplate(gestor);
    }
    // [BÁSICO] Función/método usuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado usuario; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    private int usuario(HttpSession s){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(s==null||!"alumno".equals(s.getAttribute("role"))||!(s.getAttribute("userId") instanceof Number n))
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            throw new SecurityException("Esta operación requiere iniciar sesión como estudiante.");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return n.intValue();
    }
    // [BÁSICO] Función/método propios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    public ResponseEntity<?> propios(HttpSession sesion){
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        int id=usuario(sesion);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado datos; se reutiliza en las instrucciones siguientes.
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
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(datos.size()>1)return ResponseEntity.status(409).body(Map.of("mensaje","Vínculo de expediente ambiguo; solicita revisión."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(datos.isEmpty())return ResponseEntity.status(404).body(Map.of("mensaje","No existe expediente vinculado a tu cuenta."));
        // [BÁSICO] Prepara un valor llamado v; se reutiliza en las instrucciones siguientes.
        Map<String,Object> v=new LinkedHashMap<>(datos.get(0));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok().header("Cache-Control","no-store").body(v);
    }
    // [BÁSICO] Función/método solicitarTelefono: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado solicitarTelefono; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validaci…
    public ResponseEntity<?> solicitarTelefono(HttpSession s,Map<String,String> datos){
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
        int id=usuario(s);
        // [BÁSICO] Prepara un valor llamado nuevo; se reutiliza en las instrucciones siguientes.
        String nuevo=datos==null?"":IdentidadInclusiva.normalizarTelefono(datos.get("telefono"));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(nuevo==null||!IdentidadInclusiva.telefonoValido(nuevo)||nuevo.isBlank())
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","Escribe un teléfono con prefijo internacional válido."));
        // [BÁSICO] Prepara un valor llamado clave; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        String clave=datos==null?"":datos.getOrDefault("contrasena","");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        Object reservado=transaccion.execute(tx->{
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado cuenta; se reuti…
        List<Map<String,Object>> cuenta=jdbc.queryForList("SELECT contrasena_hash FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=? AND usuario_activo=1",id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(cuenta.size()!=1||!bcrypt.matches(clave,String.valueOf(cuenta.get(0).get("contrasena_hash"))))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(403).body(Map.of("mensaje","La contraseña actual no es correcta."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",Integer.class,id)))return ResponseEntity.status(409).body(Map.of("mensaje","Vínculo de expediente no inequívoco."));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(secret.length()<32)throw new sgae.modulos.autenticacion.ServicioVerificacionException(sgae.modulos.autenticacion.ServicioVerificacionException.Motivo.CONFIGURACION);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        sms.comprobarConfiguracion();
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado prev; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> prev=jdbc.queryForList("""
            SELECT solicitado,estado_envio FROM dbo.sgcc_telefono_pendiente WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?
            """,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!prev.isEmpty()){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado reciente; se reutiliza en las instrucciones siguientes.
            Integer reciente=jdbc.queryForObject("""
                SELECT COUNT(*) FROM dbo.sgcc_telefono_pendiente
                WHERE id_usuario=? AND solicitado>DATEADD(MINUTE,-2,SYSUTCDATETIME())
                """,Integer.class,id);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(reciente!=null&&reciente>0)return ResponseEntity.status(429).body(Map.of("mensaje","Espera dos minutos antes de pedir otro código."));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado cuota; se reutiliza en las instrucciones siguientes.
        int cuota=jdbc.update("""
            UPDATE dbo.sgcc_telefono_cuota SET envios=CASE WHEN dia=CONVERT(date,SYSUTCDATETIME()) THEN envios+1 ELSE 1 END,
              dia=CONVERT(date,SYSUTCDATETIME()),ultimo=SYSUTCDATETIME()
            WHERE id_usuario=? AND (dia<>CONVERT(date,SYSUTCDATETIME()) OR envios<5)
              AND ultimo<=DATEADD(MINUTE,-2,SYSUTCDATETIME())
            """,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(cuota==0){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
            if(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.sgcc_telefono_cuota WHERE id_usuario=?",Integer.class,id)>0)
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return ResponseEntity.status(429).body(Map.of("mensaje","Límite de solicitudes de teléfono; inténtalo más tarde."));
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
            jdbc.update("INSERT dbo.sgcc_telefono_cuota(id_usuario,dia,envios,ultimo) VALUES(?,CONVERT(date,SYSUTCDATETIME()),1,SYSUTCDATETIME())",id);
        }
        // [BÁSICO] Prepara un valor llamado codigo; se reutiliza en las instrucciones siguientes.
        String codigo=SgaeOtp.codigo();byte[] digest=SgaeOtp.hash(secret,"CAMBIO-TELEFONO",String.valueOf(id),codigo);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(prev.isEmpty())jdbc.update("""
            INSERT dbo.sgcc_telefono_pendiente(id_usuario,telefono_nuevo,hash_sms,vence,estado_envio)
            VALUES(?,?,?,DATEADD(MINUTE,10,SYSUTCDATETIME()),N'Reservado')
            """,id,nuevo,digest);
        else jdbc.update("""
            UPDATE dbo.sgcc_telefono_pendiente SET telefono_nuevo=?,hash_sms=?,vence=DATEADD(MINUTE,10,SYSUTCDATETIME()),
               intentos=0,solicitado=SYSUTCDATETIME(),estado_envio=N'Reservado',proveedor_sid=NULL WHERE id_usuario=?
            """,nuevo,digest,id);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return new Desafio(nuevo,codigo,digest);
        });
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(reservado instanceof ResponseEntity<?> respuesta)return respuesta;
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Desafio desafio=(Desafio)java.util.Objects.requireNonNull(reservado);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        SgaeSmsGateway.ResultadoEnvio envio;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {envio=sms.enviarConResultado(desafio.telefono(),"SGAE: codigo para cambiar telefono "+desafio.codigo()+". Vigente 10 minutos. No lo compartas.");}
        catch(sgae.modulos.autenticacion.ServicioVerificacionException ex){envio=new SgaeSmsGateway.ResultadoEnvio("Incierto",null);}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("Incierto".equals(envio.estado())){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado incierto; se reu…
            int incierto=jdbc.update("UPDATE dbo.sgcc_telefono_pendiente SET estado_envio=N'Incierto' WHERE id_usuario=? AND hash_sms=?",id,desafio.digest());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(incierto!=1)return ResponseEntity.status(409).body(Map.of("mensaje","La solicitud cambió o fue utilizada. Consulta tu teléfono actual."));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(202).body(Map.of("mensaje","No se confirmó el envío. Si recibes el código, puedes validarlo; si no, solicita otro después de dos minutos. No se cambió tu teléfono."));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if("Rechazado".equals(envio.estado())){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado rechazo; se reut…
            int rechazo=jdbc.update("UPDATE dbo.sgcc_telefono_pendiente SET estado_envio=N'Rechazado',vence=SYSUTCDATETIME() WHERE id_usuario=? AND hash_sms=?",id,desafio.digest());
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(rechazo!=1)return ResponseEntity.status(409).body(Map.of("mensaje","La solicitud cambió. Consulta tu teléfono actual."));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(503).body(Map.of("mensaje","El proveedor rechazó el SMS. No se cambió tu teléfono. Respeta la pausa antes de solicitar otro."));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado marcado; se reut…
        int marcado=jdbc.update("UPDATE dbo.sgcc_telefono_pendiente SET estado_envio=N'Aceptado',proveedor_sid=? WHERE id_usuario=? AND hash_sms=?",envio.referencia(),id,desafio.digest());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(marcado!=1)return ResponseEntity.status(409).body(Map.of("mensaje","La solicitud ya cambió o fue utilizada. Consulta tu teléfono actual antes de solicitar otro código."));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","El proveedor aceptó la solicitud SMS; la entrega no está garantizada. Confirma el código para guardar el cambio."));
    }
    // [BÁSICO] Función/método confirmarTelefono: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    @Transactional
    public ResponseEntity<?> confirmarTelefono(HttpSession sesion,String codigo){
        // [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        int id=usuario(sesion);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(secret.length()<32)throw new sgae.modulos.autenticacion.ServicioVerificacionException(sgae.modulos.autenticacion.ServicioVerificacionException.Motivo.CONFIGURACION);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(codigo==null||!codigo.matches("[0-9]{6}"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.badRequest().body(Map.of("mensaje","El código debe contener seis dígitos."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.usuario WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=? AND usuario_activo=1",Integer.class,id))||!Integer.valueOf(1).equals(jdbc.queryForObject("SELECT COUNT(*) FROM dbo.estudiante WITH(UPDLOCK,HOLDLOCK) WHERE id_usuario=?",Integer.class,id)))return ResponseEntity.status(409).body(Map.of("mensaje","Vínculo de expediente no inequívoco."));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado items; se reutiliza en las instrucciones siguientes.
        List<Map<String,Object>> items=jdbc.queryForList("""
            SELECT telefono_nuevo,hash_sms,intentos FROM dbo.sgcc_telefono_pendiente WITH(UPDLOCK,HOLDLOCK)
            WHERE id_usuario=? AND vence>SYSUTCDATETIME() AND intentos<5
            """,id);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(items.isEmpty())return ResponseEntity.status(400).body(Map.of("mensaje","Código vencido o agotado. Solicita uno nuevo."));
        // [BÁSICO] Prepara un valor llamado d; se reutiliza en las instrucciones siguientes.
        Map<String,Object> d=items.get(0);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!SgaeOtp.mismo((byte[])d.get("hash_sms"),SgaeOtp.hash(secret,"CAMBIO-TELEFONO",String.valueOf(id),codigo))){
            // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
            jdbc.update("UPDATE dbo.sgcc_telefono_pendiente SET intentos=intentos+1 WHERE id_usuario=?",id);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return ResponseEntity.status(400).body(Map.of("mensaje","Código incorrecto o agotado."));
        }
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado expediente; se r…
        Integer expediente=jdbc.queryForObject("SELECT id_estudiante FROM dbo.estudiante WHERE id_usuario=?",Integer.class,id);
        // [BÁSICO] Prepara un valor llamado tel; se reutiliza en las instrucciones siguientes.
        String tel=String.valueOf(d.get("telefono_nuevo"));
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según…
        if(jdbc.update("UPDATE dbo.estudiante SET telefono_internacional=? WHERE id_usuario=?",tel,id)!=1)throw new IllegalStateException("Vínculo de expediente modificado");
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BÁSICO] Prepara un valor llamado n; se reutiliza …
        int n=jdbc.update("UPDATE dbo.sgcc_telefono_verificado SET telefono=?,confirmado=SYSUTCDATETIME() WHERE id_usuario=?",tel,id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(n==0)jdbc.update("INSERT dbo.sgcc_telefono_verificado(id_usuario,telefono) VALUES(?,?)",id,tel);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación.
        jdbc.update("DELETE FROM dbo.sgcc_telefono_pendiente WHERE id_usuario=?",id);
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros.
        jdbc.update("""
            INSERT dbo.auditoria(id_usuario,accion_auditoria,tabla_afectada,id_registro_afectado,detalle,fecha)
            VALUES(?,N'TELEFONO_VERIFICADO',N'estudiante',?,N'Contacto telefónico cambiado tras código SMS',SYSDATETIME())
            """,id,String.valueOf(expediente));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return ResponseEntity.ok(Map.of("mensaje","Teléfono verificado y actualizado."));
    }
}
