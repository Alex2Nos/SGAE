// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/seguridad/PermisosInterceptor.java.md
package sgae.comun.seguridad;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletRequest;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpServletResponse;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import jakarta.servlet.http.HttpSession;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.nio.charset.StandardCharsets;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Set;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.stereotype.Component;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import org.springframework.web.servlet.HandlerInterceptor;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.modulos.administracion.PermisosServicio;

// [BÁSICO] Clase PermisosInterceptor: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
@Component
public class PermisosInterceptor implements HandlerInterceptor {
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    @org.springframework.beans.factory.annotation.Value("${sgae.modulos.inventario.habilitado:false}")
    private boolean inventarioHabilitado;
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final PermisosServicio permisos;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public PermisosInterceptor(PermisosServicio permisos){this.permisos=permisos;}
    // [BÁSICO] Prepara un valor llamado Acceso; se reutiliza en las instrucciones siguientes.
    record Acceso(String recurso,String accion){}
    // [BÁSICO] Función/método accion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado accion; se reuti…
    private static String accion(String metodo){return switch(metodo){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "GET","HEAD"->"LEER"; case "POST"->"CREAR";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "PUT","PATCH"->"ACTUALIZAR"; case "DELETE"->"ELIMINAR";
        // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
        default->null;};}
    // [BÁSICO] Función/método recursoJefe: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado recursoJefe…
    private static String recursoJefe(String key){return switch(key){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "alumnos"->"alumnos";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "actividades","categorias","disciplinas"->"actividades";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "grupos"->"grupos";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "inscripciones","validaciones"->"inscripciones";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "calificaciones","rubricas","evaluables","evaluaciones"->"calificaciones";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "asistencias"->"asistencias";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "constancias"->"constancias";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "inventario","movimientos"->"inventario";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "docentes"->"docentes";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "periodos","turnos"->"periodos";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "eventos","generos","lugares","planteles"->"catalogos";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "reportes"->"reportes";
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        case "usuarios"->"usuarios";
        // [BÁSICO] Instrucción case: realiza el paso que aparece en esta línea dentro del bloque.
        default->"catalogos";};}
    // [BÁSICO] Función/método resolver: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado resolver; se reutiliza en las instrucciones siguientes.
    private static Acceso resolver(String ruta,String metodo){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado a; se reutiliza en las instrucciones siguientes.
        String a=accion(metodo);if(a==null)return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/auth/")||ruta.equals("/api/health"))return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/autoregistro/abierto/"))return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.equals("/api/autoregistro/solicitar-codigo")||ruta.equals("/api/autoregistro/confirmar"))return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/autoregistro/gestion/"))return new Acceso("alumnos",ruta.endsWith("/previsualizar")?"CREAR":a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.equals("/api/altas/estado")||ruta.equals("/api/altas/activar"))return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(ruta.startsWith("/api/numcontrol/gestion/")) {
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return new Acceso("alumnos",ruta.endsWith("/estado")||ruta.endsWith("/resumen-provisionales")||ruta.endsWith("/previsualizar")
                ?"LEER":ruta.endsWith("/cargar")?"CREAR":"ACTUALIZAR");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(ruta.startsWith("/api/altas/gestion/")) {
            // [BÁSICO] Prepara un valor llamado operacion; se reutiliza en las instrucciones siguientes.
            String operacion=ruta.endsWith("/ventana")&&!"GET".equals(metodo)?"ACTUALIZAR":ruta.endsWith("/importar")?"CREAR":"LEER";
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return new Acceso("alumnos",operacion);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(ruta.startsWith("/api/admin/")){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(ruta.contains("/cuenta"))return null;  
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(ruta.contains("/permisos"))return new Acceso("permisos",a);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            if(ruta.startsWith("/api/admin/usuarios"))return new Acceso("usuarios",ruta.endsWith("/relevo")||ruta.endsWith("/contrasena")?"ACTUALIZAR":a);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(ruta.startsWith("/api/admin/roles"))return new Acceso("permisos","LEER");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(ruta.startsWith("/api/admin/bitacora"))return new Acceso("auditoria","LEER");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(ruta.startsWith("/api/admin/respaldos"))return new Acceso("respaldos",a);
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(ruta.equals("/api/admin/actualizaciones/inventario-v20-5"))return new Acceso("inventario","ACTUALIZAR");
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return new Acceso("sistema",ruta.equals("/api/admin/servicios/comprobar")?"LEER":ruta.startsWith("/api/admin/actualizaciones/")?"ACTUALIZAR":a);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(ruta.startsWith("/api/constancias-historicas/")) {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(ruta.endsWith("/autorizar"))return new Acceso("constancias","ACTUALIZAR");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(ruta.endsWith("/emitir"))return new Acceso("constancias","CREAR");
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return new Acceso("constancias","LEER");
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.equals("/api/jefe/lugares/por-ambito"))return new Acceso("catalogos","LEER");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/jefe/geografia/"))return new Acceso("catalogos","LEER");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.matches("/api/jefe/estudiantes/[0-9]+/reenviar-invitacion"))return new Acceso("alumnos","ACTUALIZAR");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.equals("/api/jefe/grupos/clasificados")||ruta.equals("/api/jefe/grupos/nombres-disponibles"))return new Acceso("grupos","LEER");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.matches("/api/jefe/actividades/[0-9]+/grupos(?:/[0-9]+/horario)?"))return new Acceso("grupos",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/jefe/actividades/"))return new Acceso("actividades",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/jefe/docentes/"))return new Acceso("docentes",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/alumnos/notificaciones"))return new Acceso("inscripciones",a.equals("LEER")?"LEER":"ACTUALIZAR");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/secretaria/creditos"))return new Acceso("constancias",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.equals("/api/jefe/regla-creditos"))return new Acceso("constancias",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/alumno/creditos"))return new Acceso("inscripciones","LEER");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/alumno/expediente"))return new Acceso("inscripciones","LEER");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/alumno/mis-datos"))return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.equals("/api/jefe/reportes/datos"))return new Acceso("reportes","LEER");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.equals("/api/jefe/constancias/elegibles"))return new Acceso("constancias","LEER");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/jefe/inventario/"))return new Acceso("inventario",ruta.endsWith("/devolver")||ruta.endsWith("/autorizar")||ruta.endsWith("/rechazar")||ruta.endsWith("/confirmar")?"ACTUALIZAR":a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(ruta.startsWith("/api/jefe/datos/")){
            // [BÁSICO] Prepara un valor llamado p; se reutiliza en las instrucciones siguientes.
            String[] p=ruta.split("/");
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(p.length>=5)return new Acceso(recursoJefe(p[4]),a);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.equals("/api/jefe/yo/clave"))return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/jefe/maestros"))return new Acceso("docentes",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/jefe/usuarios/"))return new Acceso("usuarios",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/jefe/programacion/"))return new Acceso("grupos",a.equals("LEER")?"LEER":"ACTUALIZAR");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/jefe/grupos/"))return new Acceso("inscripciones",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(ruta.startsWith("/api/jefe/vistas/")){String vista=ruta.substring("/api/jefe/vistas/".length());return new Acceso(Set.of("calificaciones","asistencias","inscripciones","validaciones").contains(vista)?recursoJefe(vista):"reportes","LEER");}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(Set.of("/api/jefe/generos","/api/jefe/carreras").contains(ruta))return new Acceso("catalogos",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/jefe/"))return new Acceso("sistema",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/estudiantes"))return new Acceso("alumnos",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/actividades"))return new Acceso("actividades",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/usuarios"))return new Acceso("usuarios",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/catalogos/turnos"))return new Acceso("periodos",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/catalogos/periodos"))return new Acceso("periodos",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/catalogos/"))return new Acceso("catalogos",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/maestro/eventos"))return new Acceso("asistencias",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(ruta.startsWith("/api/maestro/")){
            // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
            String r=ruta.contains("/inventario")?"inventario":ruta.contains("/asistencias")?"asistencias":
                ruta.contains("/calificacion")||ruta.contains("/rubrica")||ruta.contains("/evaluables")?"calificaciones":"grupos";
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return new Acceso(r,ruta.endsWith("/cancelar")?"ACTUALIZAR":a);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(ruta.startsWith("/api/secretaria/validar/") || ruta.startsWith("/api/secretaria/validar-datos/"))
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return new Acceso("inscripciones","ACTUALIZAR");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.equals("/api/secretaria/grupos"))return new Acceso("grupos","LEER");
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(ruta.startsWith("/api/secretaria/")){
            // [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
            String r=ruta.contains("constancia")?"constancias":ruta.contains("reporte")||ruta.contains("historial")?"reportes":
              ruta.contains("validar")||ruta.contains("validacion")||ruta.contains("inscritos-por-grupo")||ruta.contains("/listas/")?"inscripciones":"alumnos";
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            return new Acceso(r,ruta.contains("/validar/")?"ACTUALIZAR":a);
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/mis-inscripciones"))return new Acceso("inscripciones",ruta.endsWith("/baja")?"ELIMINAR":a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/grupos/"))return new Acceso("inscripciones",a);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(ruta.startsWith("/api/articulos"))return new Acceso("inventario","LEER");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return null;
    }
    // [BÁSICO] Función/método preHandle: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado preHandle; se reutiliza en las instrucciones siguientes.
    @Override public boolean preHandle(HttpServletRequest req,HttpServletResponse res,Object handler) throws Exception {
        // [BÁSICO] Prepara un valor llamado ruta; se reutiliza en las instrucciones siguientes.
        String ruta=req.getRequestURI().substring(req.getContextPath().length());
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Acceso a=resolver(ruta,req.getMethod());
        // [BÁSICO] Prepara un valor llamado patron; se reutiliza en las instrucciones siguientes.
        String patron=String.valueOf(req.getAttribute(org.springframework.web.servlet.HandlerMapping.BEST_MATCHING_PATTERN_ATTRIBUTE));
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object variables=req.getAttribute(org.springframework.web.servlet.HandlerMapping.URI_TEMPLATE_VARIABLES_ATTRIBUTE);
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        Object clave=variables instanceof java.util.Map<?,?> mapa ? mapa.get("key") : null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!inventarioHabilitado && (InventarioModulo.esRutaOperativa(ruta,patron,clave)
                || (a!=null && "inventario".equals(a.recurso) && !ruta.equals("/api/admin/actualizaciones/inventario-v20-5")))) {
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            res.setStatus(HttpServletResponse.SC_FORBIDDEN);
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            res.setContentType("application/json;charset=UTF-8");
            // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
            res.getWriter().write("{\"mensaje\":\"El módulo de inventario está temporalmente deshabilitado.\"}");
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return false;
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(a==null)return true;
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        HttpSession session=req.getSession(false);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        if(session==null || !(session.getAttribute("userId") instanceof Number n))return true;  
        // [BÁSICO] Prepara un valor llamado estructura; se reutiliza en las instrucciones siguientes.
        boolean estructura=ruta.equals("/api/admin/actualizaciones/inventario-v20-5")&&permisos.denegado(n.intValue(),"sistema","ACTUALIZAR");
        // [BÁSICO] Prepara un valor llamado escritura; se reutiliza en las instrucciones siguientes.
        boolean escritura=!"LEER".equals(a.accion);
        // [BÁSICO] Prepara un valor llamado extra; se reutiliza en las instrucciones siguientes.
        boolean extra=escritura&&(
            (ruta.matches("/api/jefe/actividades/[0-9]+/grupos/[0-9]+/horario")&&permisos.denegado(n.intValue(),"actividades","ACTUALIZAR"))||
            (ruta.matches("/api/jefe/maestros/[0-9]+/grupo")&&permisos.denegado(n.intValue(),"grupos","ACTUALIZAR"))||
            (ruta.startsWith("/api/actividades")&&permisos.denegado(n.intValue(),"grupos",a.accion))||
            (ruta.startsWith("/api/catalogos/periodos")&&permisos.denegado(n.intValue(),"catalogos",a.accion)));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!estructura&&!extra&&!permisos.denegado(n.intValue(),a.recurso,a.accion))return true;
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        res.setStatus(HttpServletResponse.SC_FORBIDDEN);
        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        res.setContentType("application/json;charset=UTF-8");
        // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        res.getWriter().write("{\"mensaje\":\"Tu permiso individual para esta operación está deshabilitado por Administración.\"}");
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return false;
    }
}
