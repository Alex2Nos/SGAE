// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/JefeDepartamentoCatalogo.java.md
package sgae.modulos.jefatura;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.Actividad;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.Alumno;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.Periodo;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.dtos.Turno;

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.List;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.Map;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import java.util.LinkedHashMap;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.Campo;
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import sgae.comun.modelos.Recurso;

// [BÁSICO] Clase JefeDepartamentoCatalogo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class JefeDepartamentoCatalogo {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private JefeDepartamentoCatalogo() {}
    // [BÁSICO] Función/método f: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado f; se reutiliza en las instrucciones siguientes.
    private static Campo f(String name, String label, String type) { return new Campo(name,label,type,null,false,false); }
    // [BÁSICO] Función/método r: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado r; se reutiliza en las instrucciones siguientes.
    private static Campo r(String name, String label, String ref) { return new Campo(name,label,"ref",ref,false,false); }
    // [BÁSICO] Función/método req: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado req; se reutiliza en las instrucciones siguientes.
    private static Campo req(String name, String label, String type) { return new Campo(name,label,type,null,true,false); }
    // [BÁSICO] Función/método rr: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado rr; se reutiliza en las instrucciones siguientes.
    private static Campo rr(String name, String label, String ref) { return new Campo(name,label,"ref",ref,true,false); }
    // [BÁSICO] Función/método choice: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado choice; se reutiliza en las instrucciones siguientes.
    private static Campo choice(String name,String label,String choices){return new Campo(name,label,"enum",choices,false,false);}
    // [BÁSICO] Función/método choiceReq: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado choiceReq; se reutiliza en las instrucciones siguientes.
    private static Campo choiceReq(String name,String label,String choices){return new Campo(name,label,"enum",choices,true,false);}
    // [BÁSICO] Función/método ro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado ro; se reutiliza en las instrucciones siguientes.
    private static Campo ro(String name, String label, String type) { return new Campo(name,label,type,null,false,true); }
    // [BÁSICO] Función/método spec: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado spec; se reutiliza en las instrucciones siguientes.
    private static Recurso spec(String key,String title,String table,String pk,String display,String softField,String softValue,Campo...fields) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return new Recurso(key,title,table,pk,display,softField,softValue,List.of(fields));
    }
    // [BÁSICO] Prepara un valor llamado RECURSOS; se reutiliza en las instrucciones siguientes.
    private static final Map<String,Recurso> RECURSOS = crearRecursos();
    // [BÁSICO] Función/método crearRecursos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado crearRecursos; se reutiliza en las instrucciones siguientes.
    private static Map<String,Recurso> crearRecursos() {
        // [BÁSICO] Prepara un valor llamado m; se reutiliza en las instrucciones siguientes.
        Map<String,Recurso> m=new LinkedHashMap<>();

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("alumnos","Registro de estudiantes","estudiante","id_estudiante","numero_control","situacion_registro","Baja",
            req("numero_control","Matrícula","text"),req("nombreLegalEstudiante","Nombre(s)","text"),
            f("primerApellidoLegalEstudiante","Primer apellido","text"), f("segundoApellidoLegalEstudiante","Segundo apellido","text"),
            new Campo("id_carrera","Carrera","carrera",null,false,false),
            new Campo("id_genero","Género (opcional)","genero",null,false,false),
            new Campo("pais_nacionalidad","País de nacionalidad (opcional)","pais",null,false,false),
            f("idioma_comunicacion","Idioma preferido (opcional, ej. es-MX)","text"),
            f("telefono_internacional","Teléfono de contacto","text"),
            r("id_turno","Turno","turnos"),r("id_periodo_ingreso","Periodo de ingreso","periodos"),
            f("semestre_actual","Semestre actual (1 a 12)","int"),
            f("correoEstudiante","Correo","text"),
            choice("situacion_registro","Situación","Pendiente de validación|Activo|Registrado|Baja|Inactivo|Aspirante|No registrado"),ro("fecha_registro","Fecha de registro","datetime")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("generos","Catálogo de géneros","genero_catalogo","id_genero_catalogo","nombre","activo","0",
            req("codigo","Código (máximo 30 caracteres)","text"), req("nombre","Nombre del género","text"),
            f("descripcion","Descripción","textarea"), f("activo","Activo","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("actividades","Actividades","actividad","id_actividad","nombre_actividad","estado_publicacion","Inactivo",
            req("nombre_actividad","Actividad","text"),r("id_categoria","Categoría","categorias"),
            f("descripcion_actividad","Descripción","textarea"),
            req("creditos","Créditos","decimal"),choice("estado_publicacion","Publicación","Borrador|Publicado|Inactivo")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("grupos","Grupos y cupos","grupo","id_grupo","nombre_grupo","estado_grupo","Inactivo",
            rr("id_actividad","Actividad","actividades"),rr("id_periodo","Periodo","periodos"),
            r("id_turno","Turno","turnos"),r("id_lugar","Lugar","lugares"),r("id_empleado","Docente","docentes"),
            f("nombre_grupo","Nombre del grupo","text"),choice("tipo_grupo","Tipo","Extraescolar|Selectivo"),
            ro("fecha_inicio","Inicio (heredado del periodo)","date"),ro("fecha_fin","Fin (heredado del periodo)","date"),
            ro("fecha_cierre_inscripcion","Cierre heredado del periodo","date"),
            req("cupo_maximo","Capacidad total","int"),f("cupo_liberado","Cupos habilitados (vacío = capacidad total)","int"),ro("lugares_reservados","Reservados","int"),
            f("horas_por_dia","Horas por día","int"),ro("fecha_limite_calificaciones","Límite heredado del periodo","date"),
            choice("estado_grupo","Estado","Planeacion|Activo|Inactivo|Cancelado|Cerrado|Concluido"),
            f("sesion_conjunta","Autorizar sesión deportiva conjunta","bool"),
            f("horario_texto","Horario semanal","text")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("periodos","Periodos escolares","periodo","id_periodo","nombre_periodo","periodo_activo","0",
            req("nombre_periodo","Periodo","text"),req("fecha_inicio","Inicio","date"),req("fecha_fin","Fin","date"),
            f("fecha_limite_cambios","Límite de cambios","date"),
            f("fecha_cierre_inscripcion","Cierre general de inscripciones","date"),
            f("fecha_limite_calificaciones","Fecha límite de calificaciones","date"),
            f("periodo_actual","Periodo actual","bool"),
            f("periodo_activo","Habilitado","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("turnos","Turnos","turno","id_turno","nombre_turno","turno_activo","0",
            req("nombre_turno","Nombre","text"),f("hora_inicio","Hora de inicio","time"),
            f("hora_fin","Hora de fin","time"),f("turno_activo","Activo","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("categorias","Categorías de actividades","categoria_actividad","id_categoria","nombre_categoria","categoria_activa","0",
            req("nombre_categoria","Categoría","text"),f("descripcion","Descripción","textarea"),f("categoria_activa","Activa","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("disciplinas","Disciplinas del catálogo","actividad_extraescolar","id_actividad_extraescolar","nombre","activa","0",
            req("nombre","Disciplina","text"),f("descripcion","Descripción","textarea"),f("activa","Activa","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("planteles","Lugares externos","sgcc_plantel_destino","id_plantel","nombre_plantel","activo","0",
            req("nombre_plantel","Nombre del destino, institución o sitio","text"),
            choiceReq("entidad_federativa","Estado de la República","Aguascalientes|Baja California|Baja California Sur|Campeche|Chiapas|Chihuahua|Ciudad de México|Coahuila|Colima|Durango|Estado de México|Guanajuato|Guerrero|Hidalgo|Jalisco|Michoacán|Morelos|Nayarit|Nuevo León|Oaxaca|Puebla|Querétaro|Quintana Roo|San Luis Potosí|Sinaloa|Sonora|Tabasco|Tamaulipas|Tlaxcala|Veracruz|Yucatán|Zacatecas"),
            req("municipio","Municipio o demarcación","text"),
            f("localidad","Ciudad o localidad (opcional)","text"),
            choiceReq("tipo_plantel","Tipo de destino","TecNM|Otro tecnológico|Otra institución|Museo o centro cultural|Espacio natural|Empresa|Centro de investigación|Sitio turístico|Otro destino"),
            f("activo","Activo","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("lugares","Lugares internos","lugar","id_lugar","nombre_lugar","lugar_activo","0",
            req("nombre_lugar","Espacio del campus / sede","text"),f("descripcion","Descripción","textarea"),
            choiceReq("ambito_espacio","Ubicación","Interno|Externo"),
            r("id_plantel_destino","Destino registrado (opcional)","planteles"),
            choice("entidad_federativa","Estado de la República","Aguascalientes|Baja California|Baja California Sur|Campeche|Chiapas|Chihuahua|Ciudad de México|Coahuila|Colima|Durango|Estado de México|Guanajuato|Guerrero|Hidalgo|Jalisco|Michoacán|Morelos|Nayarit|Nuevo León|Oaxaca|Puebla|Querétaro|Quintana Roo|San Luis Potosí|Sinaloa|Sonora|Tabasco|Tamaulipas|Tlaxcala|Veracruz|Yucatán|Zacatecas"),
            f("municipio","Municipio o demarcación","text"),
            f("localidad","Ciudad o localidad (opcional)","text"),
            f("institucion","Destino / institución o sitio externo","text"),
            f("direccion_externa","Dirección / indicaciones de la sede","textarea"),
            f("enlace_mapa","Enlace verificado a mapas (opcional)","text"),
            f("capacidad","Capacidad","int"),f("lugar_activo","Activo","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("docentes","Personal y docentes","empleado","id_empleado","nombres","EstadoEmpleado","Inactivo",
            f("numero_empleado","Número de empleado","text"),
            f("titulo","Título","text"),req("nombres","Nombre(s)","text"),
            f("primerApellido","Primer apellido","text"),f("segundoApellido","Segundo apellido","text"),
            f("correoInstitucionalEmpleado","Correo","text"),f("telefonoEmpleado","Teléfono","text"),
            choice("EstadoEmpleado","Estado","Activo|Inactivo|Baja|Suspendido")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("inscripciones","Inscripciones","inscripcion","id_inscripcion","id_inscripcion","estado_inscripcion","Cancelada",
            rr("id_estudiante","Estudiante","alumnos"),rr("id_grupo","Grupo","grupos"),
            new Campo("id_periodo","Periodo","ref","periodos",false,true),
            choice("estado_inscripcion","Estado","Pendiente|Inscrito|Activo|Acreditado|No acreditado|Rechazada|Cancelada"),
            choice("estado_admision","Admisión","Pendiente|Validada|Rechazada"),f("via_inscripcion","Vía de inscripción","text"),f("motivo_baja","Motivo de baja (si cancela)","textarea"),
            f("semestre_estudiante","Semestre","int"),ro("fecha_inscripcion","Fecha de inscripción","datetime"),
            ro("fecha_validacion","Fecha validación","datetime")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("asistencias","Asistencia por clase","asistencia","id_asistencia","id_asistencia",null,null,
            rr("id_inscripcion","Inscripción","inscripciones"),req("fecha_clase","Fecha de clase","date"),
            choiceReq("estado_asistencia","Asistencia","Presente|Ausente|Justificada"),
            f("observaciones","Observaciones","textarea"),ro("fecha_registro","Registrada","datetime")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("rubricas","Rúbricas / criterios","rubrica_departamento","id_rubrica","nombre_criterio","rubrica_activa","0",
            rr("id_grupo","Grupo","grupos"),req("nombre_criterio","Criterio","text"),
            req("ponderacion","Ponderación (%)","int"),f("descripcion","Descripción","textarea"),
            f("rubrica_activa","Activo","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("evaluables","Actividades evaluables","actividad_evaluable_departamento","id_evaluable","nombre_evaluable","evaluable_activa","0",
            rr("id_grupo","Grupo","grupos"),r("id_rubrica","Criterio","rubricas"),
            req("nombre_evaluable","Actividad evaluable","text"),f("descripcion","Descripción","textarea"),
            f("fecha_entrega","Entrega","date"),req("ponderacion","Ponderación (%)","int"),
            f("evaluable_activa","Activa","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("evaluaciones","Resultados por actividad evaluable","evaluacion_departamento","id_evaluacion","id_evaluacion",null,null,
            rr("id_inscripcion","Inscripción","inscripciones"),rr("id_evaluable","Actividad evaluable","evaluables"),
            req("calificacion","Calificación 0–100","int"),f("observaciones","Observaciones","textarea"),
            ro("fecha_evaluacion","Fecha","datetime")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("calificaciones","Calificaciones finales","calificacion","id_calificacion","id_calificacion",null,null,
            rr("id_inscripcion","Inscripción","inscripciones"),f("calificacion","Calificación 0–100","int"),
            f("faltas_manual","Faltas registradas","int"),f("observaciones","Observaciones","textarea"),
            ro("fecha_registro","Registrada","datetime")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("validaciones","Historial de validaciones","validacion_departamento","id_validacion","id_validacion",null,null,
            rr("id_inscripcion","Inscripción","inscripciones"),choiceReq("resultado","Dictamen de admisión","Validada|Rechazada"),
            f("observaciones","Observaciones","textarea"),ro("id_usuario","Revisó (ID)","int"),
            ro("fecha_validacion","Fecha de validación","datetime")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("constancias","Constancias registradas","constancia","id_constancia","folio","estado_constancia","Cancelada",
            rr("id_estudiante","Estudiante","alumnos"),rr("id_actividad","Actividad","actividades"),
            req("folio","Folio de constancia","text"),req("creditos_otorgados","Créditos otorgados","int"),
            f("calificacion_final","Calificación final","int"),f("fecha_terminacion","Fecha terminación","date"),
            choice("estado_constancia","Estado","Generada|Enviada|Entregada|Cancelada"),f("observaciones","Observaciones","textarea"),
            ro("fecha_generacion","Fecha generación","datetime")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("eventos","Eventos","evento_departamento","id_evento","nombre_evento","estado_evento","Cancelado",
            req("nombre_evento","Evento","text"),f("descripcion","Descripción","textarea"),
            req("fecha_inicio","Inicio","datetime"),req("fecha_fin","Fin","datetime"),
            rr("id_lugar","Lugar o sede (incluye destinos externos)","lugares"),f("publico","Visible al público","bool"),
            choice("estado_evento","Estado","Programado|En curso|Finalizado|Cancelado")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("inventario","Inventario de artículos","inventario_articulo","id_articulo","nombre_articulo","articulo_activo","0",
            req("nombre_articulo","Artículo","text"),f("descripcion","Descripción","textarea"),
            choiceReq("unidad","Unidad de medida","pieza|par|juego|caja|paquete|unidad"),
            req("existencia_inicial","Existencias iniciales (cantidad)","int"),
            choiceReq("tipo_articulo","Tipo de artículo","Vestuario de danza|Tablero de ajedrez|Otro"),
            choice("tipo_baile","Tipo de baile","Carnaval|Regional|Son jarocho (Veracruz)|Folclórico|Otro"),
            choice("estilo_vestuario","Estilo del vestuario","Carnaval|Regional|Veracruz / Jarocho|Otro"),
            choice("tipo_conjunto","Conjunto","Masculino|Femenino|Genérico|Otro"),
            choice("numero_piezas","Piezas del conjunto","1|2"),
            f("piezas_otro_detalle","Descripción de piezas de conjunto Otro","textarea"),
            choice("tipo_tablero","Tipo de tablero","Estándar|Escolar|Torneo|Magnético|Plegable|Electrónico|Otro"),
            f("tipo_otro","¿Qué tipo de artículo es? (crea su sección)","text"),
            f("detalle_variante","Descripción específica del modelo o región","text"),
            ro("existencia","Existencias (entradas - salidas)","int"),
            f("punto_reorden","Mínimo para aviso de reposición","int"),f("articulo_activo","Activo","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("movimientos","Entradas y salidas de inventario","inventario_movimiento","id_movimiento","id_movimiento",null,null,
            rr("id_articulo","Artículo","inventario"),choiceReq("tipo_movimiento","Tipo de movimiento","Entrada|Salida"),
            req("cantidad","Cantidad (número entero)","int"),req("motivo","Motivo","text"),
            ro("id_usuario","Usuario responsable","int"),ro("fecha_movimiento","Fecha","datetime")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("reportes","Reportes archivados","reporte","id_reporte","folio","estado_reporte","Anulado",
            req("folio","Folio","text"),r("id_periodo","Periodo","periodos"),
            req("tipo_reporte","Tipo de reporte","text"), 
            choice("estado_reporte","Estado","Vigente|Anulado"),ro("fecha_generacion","Generado","datetime")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("usuarios","Cuentas del sistema","usuario","id_usuario","usuario_login","usuario_activo","0",
            rr("id_rol","Rol","roles"),req("usuario_login","Usuario","text"),
            req("contrasenaNueva","Contraseña inicial (mín. 10)","password"),
            f("requiere_cambio_contrasena","Solicitar cambio de clave","bool"),
            f("usuario_activo","Activo","bool"),ro("fecha_creacion","Creado","datetime"),
            ro("ultimo_acceso","Último acceso","datetime")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("roles","Roles del sistema","rol","id_rol","nombre_rol",null,null,
            ro("nombre_rol","Rol","text"),ro("descripcion","Descripción","text"),ro("rol_activo","Habilitado","bool")));

        // [BÁSICO] Instrucción expression statement: realiza el paso que aparece en esta línea dentro del bloque.
        agregar(m,spec("bitacora","Bitácora","auditoria","id_auditoria","accion_auditoria",null,null,
            ro("id_usuario","ID usuario","int"),ro("accion_auditoria","Acción","text"),
            ro("tabla_afectada","Tabla","text"),ro("id_registro_afectado","Registro","text"),
            ro("detalle","Detalle","textarea"),ro("fecha","Fecha","datetime")));
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return java.util.Collections.unmodifiableMap(new LinkedHashMap<>(m));
    }
    // [BÁSICO] Función/método agregar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado agregar; se reutiliza en las instrucciones siguientes.
    private static void agregar(Map<String,Recurso> m,Recurso r){m.put(r.key(),r);}
    // [BÁSICO] Función/método recursos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado recursos; se reutiliza en las instrucciones siguientes.
    public static Map<String, Recurso> recursos() { return RECURSOS; }
}
