/*
 * GUÍA SGCC UI13.39 | Metadatos de catálogos: recursos, tablas, campos y etiquetas. La interfaz genérica consume estos datos por API. Si un encabezado reaparece después de editar HTML, buscar aquí su definición.
 * Ubicación: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoCatalogo.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: JefeDepartamentoCatalogo, f, r, req, rr, choice, choiceReq, ro, spec.
 * Segmentos API: /api/jefe/meta, /api/jefe/datos/reportes.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoCatalogo.java
 * ÁMBITO: Backend Java.
 * PANTALLAS / PUNTOS DE ENTRADA SEGÚN LOCALIZADOR:
 *  - Jefatura > Atajos: textos y recuadros que se suelen cambiar en Jefatura
 *  - Jefatura > ESTUDIANTES → Estudiantes [alumnos]
 *  - Jefatura > OFERTA → Actividades [actividades]
 *  - Jefatura > OFERTA → Categorías [categorias]
 *  - Jefatura > OFERTA → Eventos [eventos]
 *  - Jefatura > OFERTA → Grupos y cupos [grupos]
 *  - Jefatura > OFERTA → Lugares externos [planteles]
 *  - Jefatura > OFERTA → Lugares internos [lugares]
 *  - Jefatura > OFERTA → Periodos escolares [periodos]
 *  - Jefatura > OFERTA → Turnos [turnos]
 *  - Jefatura > PERSONAL → Docentes y empleados [docentes]
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: JefeDepartamentoCatalogo, f, r, req, rr, choice, choiceReq, ro, spec, crearRecursos, agregar, recursos
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
/* SGCC V20.27.2 | GUIA DE CODIGO PARA EL EQUIPO
 * ARCHIVO: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoCatalogo.java
 * QUE HACE: Clase de apoyo del sistema. Revisar quién la utiliza antes de editar.
 * Para editar un TEXTO o COLOR visible, empezar en static/vistas y no aqui.
 * Para editar una REGLA: Controller -> Service -> Repository -> SQL y pruebas.
 * No cambiar rutas ni nombres de campos sin revisar las pantallas que los consumen.
 * La bitacora y mapa de edicion estan en docs/00_LEEME_PRIMERO.md.
 */
/* SGCC V20.24 | DÓNDE CAMBIAR LOS TÍTULOS Y COLUMNAS DE LAS TABLAS DE JEFATURA
 * 1. Vista HTML: src/main/resources/static/vistas/jefatura/index.html -> contenedor #page-body.
 * 2. Menú: vistas/jefatura/js/navegacion/menu.js -> item.etiqueta (texto lateral solamente).
 * 3. Tabla dinámica: vistas/jefatura/js/catalogos-comunes/05-render-resource.js -> renderResource(key), columns().
 * 4. Esta clase Java -> spec("clave", "TÍTULO VISIBLE", ...) define el título y los campos que recibe el navegador.
 *    - Segundo argumento de spec: título visible. Ej.: spec("reportes","Reportes archivados",...).
 *    - Cada Campo / req / r / ro: primer argumento = nombre técnico SQL/API (NO cambiar para renombrar),
 *      segundo argumento = etiqueta que la persona ve (SE PUEDE editar), tercero = tipo de control/validador.
 * 5. Orden de columnas / ocultación: revisar columns(), HIDDEN_COLUMNS y VIRTUALES en 05-render-resource.js.
 * 6. Contenido de filas: backend JefeDepartamentoController -> Service/Repository; NO inventar campos en HTML.
 * 7. Modal de altas/cambios: vistas/jefatura/js/catalogos-comunes/08-open-form.js -> openForm().
 * REGLA: un cambio cosmético usa las etiquetas, NO cambia las columnas de SQL Server.
 */
package sgcc.modulos.jefatura;
import sgcc.comun.dtos.Actividad;
import sgcc.comun.dtos.Alumno;
import sgcc.comun.dtos.Periodo;
import sgcc.comun.dtos.Turno;

import java.util.List;
import java.util.Map;
import java.util.LinkedHashMap;
import sgcc.comun.modelos.Campo;
import sgcc.comun.modelos.Recurso;

/** Catálogo de operaciones permitidas y tipos de campo, no dictado por el frontend. */
public final class JefeDepartamentoCatalogo {
    private JefeDepartamentoCatalogo() {}
    // GUÍA: Auxiliar de f: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String name, String label, String type.
    private static Campo f(String name, String label, String type) { return new Campo(name,label,type,null,false,false); }
    // GUÍA: Auxiliar de r: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String name, String label, String ref.
    private static Campo r(String name, String label, String ref) { return new Campo(name,label,"ref",ref,false,false); }
    // GUÍA: Auxiliar de req: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String name, String label, String type.
    private static Campo req(String name, String label, String type) { return new Campo(name,label,type,null,true,false); }
    // GUÍA: Auxiliar de rr: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String name, String label, String ref.
    private static Campo rr(String name, String label, String ref) { return new Campo(name,label,"ref",ref,true,false); }
    // GUÍA: Auxiliar de choice: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String name, String label, String choices.
    private static Campo choice(String name,String label,String choices){return new Campo(name,label,"enum",choices,false,false);}
    // GUÍA: Auxiliar de choice req: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String name, String label, String choices.
    private static Campo choiceReq(String name,String label,String choices){return new Campo(name,label,"enum",choices,true,false);}
    // GUÍA: Auxiliar de ro: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String name, String label, String type.
    private static Campo ro(String name, String label, String type) { return new Campo(name,label,type,null,false,true); }
    // GUÍA: Auxiliar de spec: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: String key, String title, String table, String pk, String display, String softField, String softValue, Campo[] fields.
    private static Recurso spec(String key,String title,String table,String pk,String display,String softField,String softValue,Campo...fields) {
        return new Recurso(key,title,table,pk,display,softField,softValue,List.of(fields));
    }
    private static final Map<String,Recurso> RECURSOS = crearRecursos();
    // GUÍA: Operación de crear recursos. Revisar sus entradas y las comprobaciones que preceden a la operación.
    private static Map<String,Recurso> crearRecursos() {
        Map<String,Recurso> m=new LinkedHashMap<>();

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: alumnos / «Registro de estudiantes».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("alumnos")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.estudiante; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
/* SGCC V20.24 | EDITAR JEFATURA > Estudiantes: 
         * Título/etiquetas: ESTA especificación spec("alumnos", ...).
         * Tabla visual: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("alumnos") y columns().
         * Menú lateral: /vistas/jefatura/js/navegacion/menu.js (item id="alumnos").
         * Modal de edición: /vistas/jefatura/js/catalogos-comunes/08-open-form.js :: openForm.
         * Cambiar solo etiquetas visibles, NO claves técnicas ni campos de SQL. */
        agregar(m,spec("alumnos","Registro de estudiantes","estudiante","id_estudiante","numero_control","situacion_registro","Baja",
            req("numero_control","Matrícula","text"),req("nombreLegalEstudiante","Nombre(s)","text"),
            f("primerApellidoLegalEstudiante","Primer apellido","text"), f("segundoApellidoLegalEstudiante","Segundo apellido","text"),
            new Campo("id_carrera","Carrera","carrera",null,false,false),
            // V20.28 INCLUSION: el género es opcional; vacío se guarda como NULL, nunca como categoría ficticia.
            new Campo("id_genero","Género (opcional)","genero",null,false,false),
            // V20.28 MOVILIDAD: estos dos campos son opcionales y requieren migración 13.
            // El país usa ISO 3166-1 alfa-2; el idioma, una etiqueta IETF/BCP47.
            new Campo("pais_nacionalidad","País de nacionalidad (opcional)","pais",null,false,false),
            f("idioma_comunicacion","Idioma preferido (opcional, ej. es-MX)","text"),
            // V20.28.3: pronombres_trato se conserva en SQL para no perder datos históricos,
            // pero se retira del formulario a petición del departamento.
            // V20.28.1: admite 10 dígitos mexicanos (se guarda +52) o +prefijo internacional.
            f("telefono_internacional","Teléfono de contacto","text"),
            r("id_turno","Turno","turnos"),r("id_periodo_ingreso","Periodo de ingreso","periodos"),
            f("semestre_actual","Semestre actual (1 a 12)","int"),
            // V20.28.5: el único teléfono editable del expediente es telefono_internacional
            // (Teléfono de contacto, con prefijo). Retiramos telefonoEstudiante de este
            // catálogo para que el modal no genere un segundo campo ni lo envíe al guardar.
            // La columna histórica sigue en SQL: la usan importación y compatibilidad de invitaciones.
            f("correoEstudiante","Correo","text"),
            choice("situacion_registro","Situación","Pendiente de validación|Activo|Registrado|Baja|Inactivo|Aspirante|No registrado"),ro("fecha_registro","Fecha de registro","datetime")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: generos / «Catálogo de géneros».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("generos")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.genero_catalogo; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("generos","Catálogo de géneros","genero_catalogo","id_genero_catalogo","nombre","activo","0",
            req("codigo","Código (máximo 30 caracteres)","text"), req("nombre","Nombre del género","text"),
            f("descripcion","Descripción","textarea"), f("activo","Activo","bool")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: actividades / «Actividades».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("actividades")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.actividad; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("actividades","Actividades","actividad","id_actividad","nombre_actividad","estado_publicacion","Inactivo",
            req("nombre_actividad","Actividad","text"),r("id_categoria","Categoría","categorias"),
            f("descripcion_actividad","Descripción","textarea"),
            /* UI13.14: la columna SQL es decimal(5,2); admitir medio crédito sin cambiar su nombre. */
            req("creditos","Créditos","decimal"),choice("estado_publicacion","Publicación","Borrador|Publicado|Inactivo")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: grupos / «Grupos y cupos».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("grupos")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.grupo; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("grupos","Grupos y cupos","grupo","id_grupo","nombre_grupo","estado_grupo","Inactivo",
            rr("id_actividad","Actividad","actividades"),rr("id_periodo","Periodo","periodos"),
            r("id_turno","Turno","turnos"),r("id_lugar","Lugar","lugares"),r("id_empleado","Docente","docentes"),
            // V20.28.9: AUTO en el formulario significa asignar el siguiente nombre en el servidor.
            f("nombre_grupo","Nombre del grupo","text"),choice("tipo_grupo","Tipo","Extraescolar|Selectivo"),
            ro("fecha_inicio","Inicio (heredado del periodo)","date"),ro("fecha_fin","Fin (heredado del periodo)","date"),
            ro("fecha_cierre_inscripcion","Cierre heredado del periodo","date"),
            req("cupo_maximo","Capacidad total","int"),f("cupo_liberado","Cupos habilitados (vacío = capacidad total)","int"),ro("lugares_reservados","Reservados","int"),
            f("horas_por_dia","Horas por día","int"),ro("fecha_limite_calificaciones","Límite heredado del periodo","date"),
            choice("estado_grupo","Estado","Planeacion|Activo|Inactivo|Cancelado|Cerrado|Concluido"),
            f("sesion_conjunta","Autorizar sesión deportiva conjunta","bool"),
            f("horario_texto","Horario semanal","text")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: periodos / «Periodos escolares».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("periodos")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.periodo; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
/* SGCC V20.24 | EDITAR JEFATURA > Periodos escolares: 
         * Título/etiquetas: ESTA especificación spec("periodos", ...).
         * Tabla visual: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("periodos") y columns().
         * Menú lateral: /vistas/jefatura/js/navegacion/menu.js (item id="periodos").
         * Modal de edición: /vistas/jefatura/js/catalogos-comunes/08-open-form.js :: openForm.
         * Cambiar solo etiquetas visibles, NO claves técnicas ni campos de SQL. */
        agregar(m,spec("periodos","Periodos escolares","periodo","id_periodo","nombre_periodo","periodo_activo","0",
            req("nombre_periodo","Periodo","text"),req("fecha_inicio","Inicio","date"),req("fecha_fin","Fin","date"),
            f("fecha_limite_cambios","Límite de cambios","date"),
            // UI6: el periodo administra plazos; los cupos pertenecen exclusivamente al grupo.
            f("fecha_cierre_inscripcion","Cierre general de inscripciones","date"),
            f("fecha_limite_calificaciones","Fecha límite de calificaciones","date"),
            f("periodo_actual","Periodo actual","bool"),
            f("periodo_activo","Habilitado","bool")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: turnos / «Turnos».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("turnos")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.turno; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
/* SGCC V20.24 | EDITAR JEFATURA > Turnos: 
         * Título/etiquetas: ESTA especificación spec("turnos", ...).
         * Tabla visual: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("turnos") y columns().
         * Menú lateral: /vistas/jefatura/js/navegacion/menu.js (item id="turnos").
         * Modal de edición: /vistas/jefatura/js/catalogos-comunes/08-open-form.js :: openForm.
         * Cambiar solo etiquetas visibles, NO claves técnicas ni campos de SQL. */
        agregar(m,spec("turnos","Turnos","turno","id_turno","nombre_turno","turno_activo","0",
            req("nombre_turno","Nombre","text"),f("hora_inicio","Hora de inicio","time"),
            f("hora_fin","Hora de fin","time"),f("turno_activo","Activo","bool")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: categorias / «Categorías de actividades».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("categorias")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.categoria_actividad; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
/* SGCC V20.24 | EDITAR JEFATURA > Categorías: 
         * Título/etiquetas: ESTA especificación spec("categorias", ...).
         * Tabla visual: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("categorias") y columns().
         * Menú lateral: /vistas/jefatura/js/navegacion/menu.js (item id="categorias").
         * Modal de edición: /vistas/jefatura/js/catalogos-comunes/08-open-form.js :: openForm.
         * Cambiar solo etiquetas visibles, NO claves técnicas ni campos de SQL. */
        agregar(m,spec("categorias","Categorías de actividades","categoria_actividad","id_categoria","nombre_categoria","categoria_activa","0",
            req("nombre_categoria","Categoría","text"),f("descripcion","Descripción","textarea"),f("categoria_activa","Activa","bool")));
        // Catálogo maestro para que el personal no invente disciplinas en cada formulario.

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: disciplinas / «Disciplinas del catálogo».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("disciplinas")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.actividad_extraescolar; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("disciplinas","Disciplinas del catálogo","actividad_extraescolar","id_actividad_extraescolar","nombre","activa","0",
            req("nombre","Disciplina","text"),f("descripcion","Descripción","textarea"),f("activa","Activa","bool")));
        // V20.9: sedes internas y externas explícitas; punto de mapa sólo para interiores.

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: planteles / «Planteles y sedes visitantes».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("planteles")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.sgcc_plantel_destino; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
/* SGCC V20.24 | EDITAR JEFATURA > Planteles visitantes: 
         * Título/etiquetas: ESTA especificación spec("planteles", ...).
         * Tabla visual: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("planteles") y columns().
         * Menú lateral: /vistas/jefatura/js/navegacion/menu.js (item id="planteles").
         * Modal de edición: /vistas/jefatura/js/catalogos-comunes/08-open-form.js :: openForm.
         * Cambiar solo etiquetas visibles, NO claves técnicas ni campos de SQL. */
        agregar(m,spec("planteles","Lugares externos","sgcc_plantel_destino","id_plantel","nombre_plantel","activo","0",
            req("nombre_plantel","Nombre del destino, institución o sitio","text"),
            choiceReq("entidad_federativa","Estado de la República","Aguascalientes|Baja California|Baja California Sur|Campeche|Chiapas|Chihuahua|Ciudad de México|Coahuila|Colima|Durango|Estado de México|Guanajuato|Guerrero|Hidalgo|Jalisco|Michoacán|Morelos|Nayarit|Nuevo León|Oaxaca|Puebla|Querétaro|Quintana Roo|San Luis Potosí|Sinaloa|Sonora|Tabasco|Tamaulipas|Tlaxcala|Veracruz|Yucatán|Zacatecas"),
            req("municipio","Municipio o demarcación","text"),
            f("localidad","Ciudad o localidad (opcional)","text"),
            choiceReq("tipo_plantel","Tipo de destino","TecNM|Otro tecnológico|Otra institución|Museo o centro cultural|Espacio natural|Empresa|Centro de investigación|Sitio turístico|Otro destino"),
            f("activo","Activo","bool")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: lugares / «Lugares internos».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("lugares")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.lugar; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
/* SGCC V20.24 | EDITAR JEFATURA > Lugares: 
         * Título/etiquetas: ESTA especificación spec("lugares", ...).
         * Tabla visual: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("lugares") y columns().
         * Menú lateral: /vistas/jefatura/js/navegacion/menu.js (item id="lugares").
         * Modal de edición: /vistas/jefatura/js/catalogos-comunes/08-open-form.js :: openForm.
         * Cambiar solo etiquetas visibles, NO claves técnicas ni campos de SQL. */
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

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: docentes / «Personal y docentes».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("docentes")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.empleado; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
/* SGCC V20.24 | EDITAR JEFATURA > Docentes y empleados: 
         * Título/etiquetas: ESTA especificación spec("docentes", ...).
         * Tabla visual: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("docentes") y columns().
         * Menú lateral: /vistas/jefatura/js/navegacion/menu.js (item id="docentes").
         * Modal de edición: /vistas/jefatura/js/catalogos-comunes/08-open-form.js :: openForm.
         * Cambiar solo etiquetas visibles, NO claves técnicas ni campos de SQL. */
        agregar(m,spec("docentes","Personal y docentes","empleado","id_empleado","nombres","EstadoEmpleado","Inactivo",
            f("numero_empleado","Número de empleado","text"),
            f("titulo","Título","text"),req("nombres","Nombre(s)","text"),
            f("primerApellido","Primer apellido","text"),f("segundoApellido","Segundo apellido","text"),
            f("correoInstitucionalEmpleado","Correo","text"),f("telefonoEmpleado","Teléfono","text"),
            choice("EstadoEmpleado","Estado","Activo|Inactivo|Baja|Suspendido")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: inscripciones / «Inscripciones».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("inscripciones")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.inscripcion; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("inscripciones","Inscripciones","inscripcion","id_inscripcion","id_inscripcion","estado_inscripcion","Cancelada",
            rr("id_estudiante","Estudiante","alumnos"),rr("id_grupo","Grupo","grupos"),
            /* El periodo se toma automáticamente del grupo elegido (solo lectura). */
            new Campo("id_periodo","Periodo","ref","periodos",false,true),
            /* Un solo término por estado (antes había sinónimos: Inscrita/Inscrito/Confirmada/Aceptada/Validada). */
            choice("estado_inscripcion","Estado","Pendiente|Inscrito|Activo|Acreditado|No acreditado|Rechazada|Cancelada"),
            choice("estado_admision","Admisión","Pendiente|Validada|Rechazada"),f("via_inscripcion","Vía de inscripción","text"),f("motivo_baja","Motivo de baja (si cancela)","textarea"),
            f("semestre_estudiante","Semestre","int"),ro("fecha_inscripcion","Fecha de inscripción","datetime"),
            ro("fecha_validacion","Fecha validación","datetime")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: asistencias / «Asistencia por clase».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("asistencias")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.asistencia; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("asistencias","Asistencia por clase","asistencia","id_asistencia","id_asistencia",null,null,
            rr("id_inscripcion","Inscripción","inscripciones"),req("fecha_clase","Fecha de clase","date"),
            choiceReq("estado_asistencia","Asistencia","Presente|Ausente|Justificada"),
            f("observaciones","Observaciones","textarea"),ro("fecha_registro","Registrada","datetime")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: rubricas / «Rúbricas / criterios».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("rubricas")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.rubrica_departamento; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("rubricas","Rúbricas / criterios","rubrica_departamento","id_rubrica","nombre_criterio","rubrica_activa","0",
            rr("id_grupo","Grupo","grupos"),req("nombre_criterio","Criterio","text"),
            req("ponderacion","Ponderación (%)","int"),f("descripcion","Descripción","textarea"),
            f("rubrica_activa","Activo","bool")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: evaluables / «Actividades evaluables».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("evaluables")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.actividad_evaluable_departamento; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("evaluables","Actividades evaluables","actividad_evaluable_departamento","id_evaluable","nombre_evaluable","evaluable_activa","0",
            rr("id_grupo","Grupo","grupos"),r("id_rubrica","Criterio","rubricas"),
            req("nombre_evaluable","Actividad evaluable","text"),f("descripcion","Descripción","textarea"),
            f("fecha_entrega","Entrega","date"),req("ponderacion","Ponderación (%)","int"),
            f("evaluable_activa","Activa","bool")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: evaluaciones / «Resultados por actividad evaluable».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("evaluaciones")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.evaluacion_departamento; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("evaluaciones","Resultados por actividad evaluable","evaluacion_departamento","id_evaluacion","id_evaluacion",null,null,
            rr("id_inscripcion","Inscripción","inscripciones"),rr("id_evaluable","Actividad evaluable","evaluables"),
            req("calificacion","Calificación 0–100","int"),f("observaciones","Observaciones","textarea"),
            ro("fecha_evaluacion","Fecha","datetime")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: calificaciones / «Calificaciones finales».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("calificaciones")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.calificacion; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("calificaciones","Calificaciones finales","calificacion","id_calificacion","id_calificacion",null,null,
            rr("id_inscripcion","Inscripción","inscripciones"),f("calificacion","Calificación 0–100","int"),
            f("faltas_manual","Faltas registradas","int"),f("observaciones","Observaciones","textarea"),
            ro("fecha_registro","Registrada","datetime")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: validaciones / «Historial de validaciones».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("validaciones")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.validacion_departamento; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("validaciones","Historial de validaciones","validacion_departamento","id_validacion","id_validacion",null,null,
            rr("id_inscripcion","Inscripción","inscripciones"),choiceReq("resultado","Dictamen de admisión","Validada|Rechazada"),
            f("observaciones","Observaciones","textarea"),ro("id_usuario","Revisó (ID)","int"),
            ro("fecha_validacion","Fecha de validación","datetime")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: constancias / «Constancias registradas».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("constancias")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.constancia; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("constancias","Constancias registradas","constancia","id_constancia","folio","estado_constancia","Cancelada",
            rr("id_estudiante","Estudiante","alumnos"),rr("id_actividad","Actividad","actividades"),
            req("folio","Folio de constancia","text"),req("creditos_otorgados","Créditos otorgados","int"),
            f("calificacion_final","Calificación final","int"),f("fecha_terminacion","Fecha terminación","date"),
            choice("estado_constancia","Estado","Generada|Enviada|Entregada|Cancelada"),f("observaciones","Observaciones","textarea"),
            ro("fecha_generacion","Fecha generación","datetime")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: eventos / «Eventos».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("eventos")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.evento_departamento; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
/* SGCC V20.24 | EDITAR JEFATURA > Eventos: 
         * Título/etiquetas: ESTA especificación spec("eventos", ...).
         * Tabla visual: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("eventos") y columns().
         * Menú lateral: /vistas/jefatura/js/navegacion/menu.js (item id="eventos").
         * Modal de edición: /vistas/jefatura/js/catalogos-comunes/08-open-form.js :: openForm.
         * Cambiar solo etiquetas visibles, NO claves técnicas ni campos de SQL. */
        agregar(m,spec("eventos","Eventos","evento_departamento","id_evento","nombre_evento","estado_evento","Cancelado",
            req("nombre_evento","Evento","text"),f("descripcion","Descripción","textarea"),
            req("fecha_inicio","Inicio","datetime"),req("fecha_fin","Fin","datetime"),
            rr("id_lugar","Lugar o sede (incluye destinos externos)","lugares"),f("publico","Visible al público","bool"),
            choice("estado_evento","Estado","Programado|En curso|Finalizado|Cancelado")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: inventario / «Inventario de artículos».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("inventario")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.inventario_articulo; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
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

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: movimientos / «Entradas y salidas de inventario».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("movimientos")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.inventario_movimiento; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("movimientos","Entradas y salidas de inventario","inventario_movimiento","id_movimiento","id_movimiento",null,null,
            rr("id_articulo","Artículo","inventario"),choiceReq("tipo_movimiento","Tipo de movimiento","Entrada|Salida"),
            req("cantidad","Cantidad (número entero)","int"),req("motivo","Motivo","text"),
            ro("id_usuario","Usuario responsable","int"),ro("fecha_movimiento","Fecha","datetime")));
        /* SGCC V20.19 | LOCALIZACIÓN EXACTA DE «REPORTES ARCHIVADOS»
         * En navegador > Jefatura > Archivo de reportes:
         *  - Título «Reportes archivados»: segundo argumento de spec("reportes", ...).
         *  - Encabezados «Folio», «Periodo», «Tipo de reporte», «Estado» y «Generado»:
         *    campos req/r/choice/ro de ESTA declaración (m.fields en GET /api/jefe/meta).
         *    «Estado» se presenta «Estatus» por CAMPOS_ESTATUS en 05-render-resource.js.
         *  - HTML dinámico: vistas/jefatura/js/catalogos-comunes/05-render-resource.js: renderResource;
         *    TH/TD: vistas/jefatura/js/catalogos-comunes/07-cerrar-constancias.js: tableHTML.
         *  - Menú «Archivo de reportes»: vistas/jefatura/js/navegacion/menu.js, id=reportes.
         *  - Endpoint de filas: JefeDepartamentoController GET /api/jefe/datos/reportes.
         *  - CSS: compartido/css/panel.css (.data-table) y jefatura/css/vistas.css.
         * Si renombras un Campo.label aquí, NO cambies Campo.name ni la columna SQL.
         */

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: reportes / «Reportes archivados».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("reportes")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.reporte; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
/* SGCC V20.24 | EDITAR JEFATURA > Archivo de reportes: 
         * Título/etiquetas: ESTA especificación spec("reportes", ...).
         * Tabla visual: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("reportes") y columns().
         * Menú lateral: /vistas/jefatura/js/navegacion/menu.js (item id="reportes").
         * Modal de edición: /vistas/jefatura/js/catalogos-comunes/08-open-form.js :: openForm.
         * Cambiar solo etiquetas visibles, NO claves técnicas ni campos de SQL. */
        agregar(m,spec("reportes","Reportes archivados","reporte","id_reporte","folio","estado_reporte","Anulado",
            req("folio","Folio","text"),r("id_periodo","Periodo","periodos"),
            req("tipo_reporte","Tipo de reporte","text"),/* El JSON histórico se conserva en SQL, pero no se expone como campo editable ni columna de la vista. */
            choice("estado_reporte","Estado","Vigente|Anulado"),ro("fecha_generacion","Generado","datetime")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: usuarios / «Cuentas del sistema».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("usuarios")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.usuario; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("usuarios","Cuentas del sistema","usuario","id_usuario","usuario_login","usuario_activo","0",
            rr("id_rol","Rol","roles"),req("usuario_login","Usuario","text"),
            req("contrasenaNueva","Contraseña inicial (mín. 10)","password"),
            f("requiere_cambio_contrasena","Solicitar cambio de clave","bool"),
            f("usuario_activo","Activo","bool"),ro("fecha_creacion","Creado","datetime"),
            ro("ultimo_acceso","Último acceso","datetime")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: roles / «Roles del sistema».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("roles")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.rol; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("roles","Roles del sistema","rol","id_rol","nombre_rol",null,null,
            ro("nombre_rol","Rol","text"),ro("descripcion","Descripción","text"),ro("rol_activo","Habilitado","bool")));

        /* SGCC V20.22 | PESTAÑA GENERADA DINÁMICAMENTE: bitacora / «Bitácora».
         * HTML: vistas/jefatura/index.html (#page-body, no es otro .html).
         * RENDER: vistas/jefatura/js/catalogos-comunes/05-render-resource.js :: renderResource("bitacora")
         * TABLA: 07-cerrar-constancias.js :: tableHTML; COLUMNAS: 05-render-resource.js :: columns.
         * ETIQUETAS: los 2.º argumentos de f/req/choice/r(...) que siguen son el texto de campo.
         * SQL: dbo.auditoria; CAMBIAR LABEL (texto) es seguro; CAMBIAR NAME afecta API/SQL/validaciones.
         * Backend: JefeDepartamentoController -> Service -> Repository.
         */
        agregar(m,spec("bitacora","Bitácora","auditoria","id_auditoria","accion_auditoria",null,null,
            ro("id_usuario","ID usuario","int"),ro("accion_auditoria","Acción","text"),
            ro("tabla_afectada","Tabla","text"),ro("id_registro_afectado","Registro","text"),
            ro("detalle","Detalle","textarea"),ro("fecha","Fecha","datetime")));
        return java.util.Collections.unmodifiableMap(new LinkedHashMap<>(m));
    }
    private static void agregar(Map<String,Recurso> m,Recurso r){m.put(r.key(),r);}
    public static Map<String, Recurso> recursos() { return RECURSOS; }
}
