/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: config. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/compartido/pestanas/plantillas/config.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   formatPeriod, getMapPointOptions, mapPointOptionsHTML, esc, stripLocationTag, mapPointValueFor
 *   composeLocation, resolvePlaceForMap, normal, zoomUnidadDeportiva, controlesZoomUnidad
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   .ud-map-viewport
 */




/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE config.js
 * Archivo: src/main/resources/static/compartido/js/config.js
 * HTML: src/main/resources/static/vistas/acceso/index.html
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * Controller: src/main/java/sgae/modulos/actividades/ActividadController.java
 * Controller: src/main/java/sgae/modulos/alumnos/EstudianteController.java
 * Controller: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AuthController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AutorregistroController.java
 * Controller: src/main/java/sgae/modulos/catalogos/CatalogoController.java
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgae/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgae/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/secretaria/SecretariaController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/acceso/css/style.css
 * CSS: /vistas/alumno/css/estilos-locales.css
 * CSS: /vistas/alumno/css/portal.css
 * CSS: /vistas/jefatura/css/vistas.css
 * CSS: /vistas/secretaria/css/estilos-locales.css
 * CSS: /vistas/secretaria/css/secretaria.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - config.js | Vista compartido.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE V8 | config.js
 * Vista(s): index.html, jefe.html, secretaria.html, maestro.html, alumno.html, admin.html
 * Relacionado con: Datos de configuración de UI
 * Recorrido y líneas de inicio-fin: comentarios junto al código relacionado
 */
/**
 * @file js/config.js
 * @description CONFIGURACIÓN del sistema. Es el único archivo que normalmente
 * hay que editar sin tocar la lógica:
 *   - Periodo vigente, reglas (1 actividad por semestre, 2 créditos, calificación
 *     y asistencia mínimas) y calendario de inscripción y captura.
 *   - Causas de abandono, banners de sección y galerías de fotos.
 *   - Carreras, redes sociales y contacto.
 *   - Mapa del campus: entrada, edificios y rutas.
 * Se carga primero; datos.js y app.js usan estos valores.
 */

/* ==========================================================================
   1. CONFIGURACIÓN GENERAL Y REGLAS DE NEGOCIO
   Los valores que el documento no define (calificación mínima, % de asistencia)
   deben ser establecidos por el Departamento; aquí quedan centralizados para
   poder cambiarlos en un solo lugar.
   ========================================================================== */
const SYSTEM_CONFIG = {
    currentPeriod: '2026-2',          // Periodo vigente: Agosto-Diciembre 2026 (ver formatPeriod)
    requiredCredits: 2,               // Créditos complementarios que se pueden liberar en total (máximo 2)
    passingGrade: 70,                 // Calificación mínima aprobatoria (0-100)
    minAttendancePct: 80,             // Asistencia mínima para acreditar (%)
    loginMaxAttempts: 5,              // Intentos fallidos antes de bloquear
    loginLockSeconds: 30,             // Segundos de bloqueo tras los intentos fallidos
    requireApproval: false,           // false: el estudiante queda inscrito al confirmar (pedido del cliente); true: el Departamento aprueba cada solicitud
    maxActivitiesPerPeriod: 1,        // Solo UNA actividad válida por semestre: extraescolar O selectivo (indicado por el cliente)
    printListColumns: 15              // Columnas de fechas en la lista de asistencia impresa
};

/**
 * Calendario del periodo (requisito 50). Lo modifica el Jefe de Departamento
 * desde Inicio. Fuera de estas fechas no se puede inscribir ni capturar.
 */
let periodCalendar = {
    enrollmentStart: '2026-08-10',
    enrollmentEnd: '2026-10-16',
    gradesStart: '2026-09-01',
    gradesEnd: '2026-12-04'
};

/**
 * Fotos de eventos por actividad. Las imágenes van en
 *   img/actividades/<carpeta>/galeria/
 * donde <carpeta> es el nombre de la actividad en minúsculas, sin acentos y
 * con guiones (ej. 'Vóleibol Femenino' → 'voleibol-femenino').
 * Un sitio sin servidor no puede leer el contenido de una carpeta, por eso
 * aquí se listan los archivos. El logo y la portada NO se listan: basta con
 * guardarlos como logo.png y portada.jpg en la carpeta de la actividad.
 * Ejemplo:
 *   'voleibol-femenino': {
 *       album: 'https://www.facebook.com/...',
 *       fotos: [{ archivo: 'torneo-regional-1.jpg', pie: 'Torneo regional 2026' }]
 *   }
 */
const ACTIVITY_GALLERIES = {};

/**
 * Categorías del catálogo y de los reportes (tabla tipo_actividad de la BD).
 * El orden de este arreglo es el orden en que se muestran.
 * - id: valor que se guarda en cada actividad (campo category).
 * - label: título de la sección en el catálogo y en los reportes.
 */
const ACTIVITY_CATEGORIES = [
    { id: 'Cultural y cívica', label: 'Actividades culturales y cívicas', badge: 'badge-warning' },
    { id: 'Deportiva', label: 'Actividades deportivas', badge: 'badge-info' }
];

/**
 * Tipos de grupo (columna grupo.es_selectivo de la BD).
 * - Extraescolar: el estudiante queda inscrito al confirmar.
 * - Selectivo: equipo representativo; la solicitud queda "Pendiente" hasta
 *   que el Departamento la acepta o la rechaza (inscripcion.estado_admicion_selectivos).
 * REGLA: un estudiante no puede tener un selectivo y una extraescolar en el mismo
 * semestre; solo una es válida.
 */
const GROUP_TYPES = { EXTRAESCOLAR: 'Extraescolar', SELECTIVO: 'Selectivo' };

/** SGAE V20.28: mapa de etiquetas para DATOS DEMO heredados.
 * Los formularios reales consultan dbo.genero_catalogo; nunca condicionar su funcionamiento
 * a que sólo existan M/F. La ausencia de respuesta se almacena como NULL.
 */
const GENDERS = { M: 'Masculino', F: 'Femenino', NB: 'No binario', OTRO: 'Otra identidad de género' };

/** Causas de abandono que se piden al registrar una baja (reportes). */
const ABANDON_REASONS = [
    'Horario incompatible con sus clases',
    'Carga académica',
    'Trabajo',
    'Cambio a otra actividad',
    'Lesión o motivos de salud',
    'Motivos personales o familiares',
    'Falta de interés',
    'Otro'
];

/**
 * Imagen de fondo opcional para el encabezado de algunas secciones
 * (requisito 13, por definir). Vacío = encabezado de color institucional.
 * Ejemplo: 'page-guest-catalog': '/assets/img/banners/catalogo.jpg'
 */
const SECTION_BANNERS = {
    'page-guest-catalog': '',
    'page-guest-events': '',
    'page-student-events': '',
    'page-map': ''
};

/** Carreras y géneros: provienen de la base configurada por /api/catalogos/carreras y /api/catalogos/generos.
 * Se eliminó la lista fija anterior porque podía guardar nombres en vez de claves reales. */

/** Nombre de cada periodo: '2026-1' = Enero-Junio 2026, '2026-2' = Agosto-Diciembre 2026. */
const PERIOD_NAMES = { '1': 'Enero-Junio', '2': 'Agosto-Diciembre' };

/**
 * Convierte el código de periodo en texto legible.
 * @param {string} code - ej. '2026-2'
 * @returns {string} ej. 'Agosto-Diciembre 2026'
 */

// GUÍA: Auxiliar de formatear periodo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: code.
function formatPeriod(code) {
    const [year, half] = String(code).split('-');
    return PERIOD_NAMES[half] ? `${PERIOD_NAMES[half]} ${year}` : code;
}

/**
 * Redes sociales y contacto del Departamento. Se muestran en el pie de
 * página de TODAS las secciones (y en el inicio de sesión).
 * Si algún "url" queda vacío, el enlace aparece desactivado.
 */
const CONTACT_LINKS = [
    { key: 'facebook', label: 'Facebook', text: 'Actividades Extraescolares del Instituto Tecnológico de Chetumal', url: 'https://www.facebook.com/share/19RtErwho2/' },
    { key: 'instagram', label: 'Instagram', text: 'Extraescolares Tec Chetumal', url: 'https://www.instagram.com/actextraescolarestecchetumal' },
    { key: 'tiktok', label: 'TikTok', text: 'XpresionMapache Tec Chetumal', url: 'https://www.tiktok.com/@xpresionmapache' },
    { key: 'youtube', label: 'YouTube', text: 'Mapache TV Tec Chetumal', url: 'https://youtube.com/@mapachetvtecchetumal' },
    { key: 'whatsapp', label: 'Canal de difusión', text: 'Canal de WhatsApp Actividades Extraescolares', url: 'https://whatsapp.com/channel/0029VbDwNB8CBtx8JVflwV1o' },
    { key: 'email', label: 'Correo', text: 'dae@chetumal.tecnm.mx', url: 'mailto:dae@chetumal.tecnm.mx' }
];

/**
 * Configuración de la sección "Cómo llegar".
 * Hay DOS mapas, que el usuario cambia con pestañas:
 *   - campus: el plantel (img/mapa-campus.jpg).
 *   - unidad: la Unidad Deportiva, fuera del plantel (plano redibujado UI13.4; rutas orientativas).
 *
 * Coordenadas: SIEMPRE en porcentaje de la imagen (x: 0 = izquierda,
 * 100 = derecha; y: 0 = arriba, 100 = abajo). Para obtenerlas pon
 * calibration: true y haz clic en el mapa.
 *
 * - entrance: punto de partida de las rutas de ese mapa.
 * - buildings: puntos con su clave (la que se ve en el pin: A, AD, M...):
 *     x, y  → posición del pin; route → puntos intermedios [[x, y], ...].
 * - places: cada LUGAR del horario → { map, building }. Si un lugar nuevo no
 *   está aquí, se intenta ubicar por palabras clave (ver PLACE_RULES).
 */
const MAP_CONFIG = {
    institution: 'Instituto Tecnológico de Chetumal',
    address: 'Av. Insurgentes 330, Chetumal, Quintana Roo (verificar dirección)',
    directionsUrl: '',              // opcional: enlace de Google Maps para llegar al Instituto
    calibration: false,
    defaultMap: 'campus',
    maps: {
        campus: {
            label: 'Plantel',
            image: '/compartido/img/mapa-campus.jpg',
            entrance: { x: 53.4, y: 83.5, label: 'Entrada principal' },
            // Todos los edificios del mapa del ITCH (simbología oficial 2021).
            // Las rutas de A, M y AD están trazadas a mano; las demás son una guía
            // aproximada por los andadores principales (se pueden afinar con calibration).
            buildings: {
                A: { name: 'Edificio A · Área Cultural (talleres de escolta, banda, danza, música, pintura y ajedrez)', x: 77.5, y: 57.4, route: [[54.0, 52.0], [70.0, 51.3], [70.0, 57.4]] },
                B: { name: 'Edificio B · Comunicación y Difusión · Sala Audiovisual', x: 64.1, y: 54.0, route: [[54.0, 58.5], [64.1, 58.5]] },
                C: { name: 'Edificio C · Ciencias Económico-Administrativas · Aulas C-1 a C-6', x: 85.4, y: 45.0, route: [[54.0, 49.5], [85.4, 49.5]] },
                D: { name: 'Edificio D · Actividades Extraescolares · Gestión Tecnológica · Salas D-1 y D-2', x: 85.4, y: 35.7, route: [[54.0, 40.2], [85.4, 40.2]] },
                E: { name: 'Edificio E · Cafetería', x: 72.5, y: 37.0, route: [[54.0, 41.5], [72.5, 41.5]] },
                F: { name: 'Edificio F · Aulas F-1 a F-4', x: 68.9, y: 28.4, route: [[54.0, 32.9], [68.9, 32.9]] },
                G: { name: 'Edificio G · Centro de Incubación e Innovación Empresarial', x: 75.2, y: 22.6, route: [[54.0, 27.1], [75.2, 27.1]] },
                H: { name: 'Edificio H · Laboratorio de Obras Civiles', x: 85.6, y: 13.8, route: [[54.0, 18.3], [85.6, 18.3]] },
                I: { name: 'Edificio I · Aulas I-1 a I-4', x: 83.6, y: 28.3, route: [[54.0, 32.8], [83.6, 32.8]] },
                J: { name: 'Edificio J · Laboratorio de Vertebrados · Delegación Sindical', x: 66.1, y: 43.9, route: [[54.0, 48.4], [66.1, 48.4]] },
                K: { name: 'Edificio K · Laboratorio de Ecología · Sociedad de Estudiantes', x: 57.8, y: 26.3, route: [[54.0, 30.8], [57.8, 30.8]] },
                L: { name: 'Edificio L · Dirección · Servicios Escolares', x: 44.8, y: 60.2, route: [[54.0, 64.7], [44.8, 64.7]] },
                M: { name: 'Edificio M · Centro de Información', x: 56.2, y: 41.4, route: [[54.0, 52.0], [54.0, 47.0], [56.2, 47.0]] },
                "M'": { name: "Edificio M' · Anexo del Centro de Información · Dispensario Médico", x: 56.9, y: 34.3, route: [[54.0, 38.8], [56.9, 38.8]] },
                N: { name: 'Edificio N · Laboratorio de Cómputo · Sistemas y Computación', x: 37.6, y: 35.7, route: [[54.0, 40.2], [37.6, 40.2]] },
                O: { name: 'Edificio O · Desarrollo Académico · Aulas O', x: 48.9, y: 24.5, route: [[54.0, 29.0], [48.9, 29.0]] },
                P: { name: 'Edificio P · Aulas P · Taller de Dibujo', x: 57.8, y: 18.7, route: [[54.0, 23.2], [57.8, 23.2]] },
                Q: { name: 'Edificio Q · Ciencias de la Tierra · Aula Q-1', x: 57.8, y: 12.9, route: [[54.0, 17.4], [57.8, 17.4]] },
                R: { name: 'Edificio R · Recursos Materiales y Servicios · Almacén', x: 47.9, y: 14.5, route: [[54.0, 19.0], [47.9, 19.0]] },
                S: { name: 'Edificio S · Mantenimiento de Equipo', x: 78.3, y: 14.0, route: [[54.0, 18.5], [78.3, 18.5]] },
                T: { name: 'Edificio T · Ingeniería Eléctrica y Electrónica · Salas T', x: 41.7, y: 19.0, route: [[54.0, 23.5], [41.7, 23.5]] },
                U: { name: 'Edificio U · Laboratorios de Zoología y Botánica', x: 46.1, y: 33.2, route: [[54.0, 37.7], [46.1, 37.7]] },
                "U'": { name: "Edificio U' · Laboratorios de Química y Microbiología", x: 46.1, y: 39.3, route: [[54.0, 43.8], [46.1, 43.8]] },
                V: { name: 'Edificio V · Sala de Titulación · Aulas V', x: 31.0, y: 24.3, route: [[54.0, 28.8], [31.0, 28.8]] },
                W: { name: 'Edificio W · Aulas W · Posgrado e Investigación', x: 66.3, y: 64.6, route: [[54.0, 69.1], [66.3, 69.1]] },
                X: { name: 'Edificio X · Aulas X-1 a X-8', x: 40.5, y: 12.9, route: [[54.0, 17.4], [40.5, 17.4]] },
                Y: { name: 'Edificio Y · Laboratorio de Ingeniería Eléctrica', x: 23.8, y: 16.2, route: [[54.0, 20.7], [23.8, 20.7]] },
                Z: { name: 'Edificio Z · Cubículos de Docentes', x: 35.0, y: 49.8, route: [[54.0, 54.3], [35.0, 54.3]] },
                "Z'": { name: "Edificio Z' · Cubículos de Docentes", x: 34.4, y: 58.0, route: [[54.0, 62.5], [34.4, 62.5]] },
                AA: { name: 'Edificio AA · Laboratorio de Arquitectura · Talleres de Diseño', x: 31.9, y: 13.3, route: [[54.0, 17.8], [31.9, 17.8]] },
                AB: { name: 'Edificio AB · Lenguas Extranjeras · Aulas AB · LAB-01 y LAB-02', x: 22.3, y: 24.9, route: [[54.0, 29.4], [22.3, 29.4]] },
                AC: { name: 'Edificio AC · Almacén', x: 23.0, y: 58.9, route: [[54.0, 63.4], [23.0, 63.4]] },
                AD: { name: 'Edificio AD · Domo Deportivo', x: 21.6, y: 42.7, route: [[53.3, 55.5], [38.0, 55.5], [30.0, 53.8], [25.5, 51.2]] },
                AE: { name: 'Edificio AE · Laboratorio de Desarrollo Sustentable', x: 66.5, y: 25.0, route: [[54.0, 29.5], [66.5, 29.5]] },
                AF: { name: 'Edificio AF · Depósito de Materiales Peligrosos', x: 14.6, y: 52.3, route: [[54.0, 56.8], [14.6, 56.8]] }
            }
        },
        unidad: {
            label: 'Unidad Deportiva',
            image: '/compartido/img/mapa-unidad-deportiva.svg?v=ui13.38',
            address: 'Unidad Deportiva ITCH · Av. de los Cien Metros / Av. Insurgentes',
            // UI13.4: plano redibujado del DWG/PDF. El hueco al norte es una referencia, NO un acceso confirmado.
            routeNote: 'Ruta orientativa. Vóleibol 1 y 2: llegar al domo y confirmar la cancha dentro. Estacionamiento: referencia aproximada sobre Av. de los Cien Metros. Acceso, numeración y recorridos por verificar. El Domo ITCH del plantel es independiente.',
            entrance: { x: 36.752, y: 7.665, label: 'Referencia de acceso por Av. de los Cien Metros' },
            buildings: {
                PA: { directoryCode: "UD-03", referenceActivities: "Step Aeróbics (cartel 2026-2)", name: "Pista de Atletismo", x: 22.991, y: 52.511, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264], [48.034, 25.551], [46.923, 29.075], [44.701, 32.335], [40.598, 37.269], [35.214, 43.172]], routeEnd: [31.197, 47.577] },
                CF: { directoryCode: "UD-02", referenceActivities: "Fútbol Soccer Femenino y Varonil (cartel 2026-2)", name: "Campo de Fútbol", x: 25.641, y: 65.286, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264], [48.034, 25.551], [46.923, 29.075], [44.701, 32.335], [40.598, 37.269], [35.214, 43.172]], routeEnd: [31.197, 47.577] },
                CB: { directoryCode: "UD-01", referenceActivities: "Sóftbol Femenino (cartel 2026-2)", name: "Campo de Béisbol", x: 14.53, y: 25.198, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264], [44.359, 20.441], [38.034, 22.291]], routeEnd: [37.436, 22.555] },
                DO: { directoryCode: "UD-04", referenceActivities: "Recinto techado · zonas 07 y 08 provisionales", name: "Domo", x: 49.573, y: 23.877, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264]], routeEnd: [51.1, 21.762] },
                B1: { directoryCode: "UD-05", referenceActivities: "Uso según grupo asignado", name: "Cancha de Básquetbol 1", x: 55.983, y: 30.749, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264], [48.291, 25.551], [48.291, 27.665]], routeEnd: [51.795, 28.194] },
                B2: { directoryCode: "UD-06", referenceActivities: "Uso según grupo asignado", name: "Cancha de Básquetbol 2", x: 55.983, y: 36.388, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264], [48.034, 25.551], [46.923, 29.075], [44.701, 32.335], [42.308, 37.885], [51.538, 38.326]], routeEnd: [51.795, 38.326] },
                // UI13.7: se asume por indicación del usuario que ambas canchas de vóleibol
                // están dentro del domo, y que el estacionamiento principal está del lado de
                // Av. de los Cien Metros. Conviene validar en sitio antes de publicar.
                V1: { directoryCode: "UD-07", referenceActivities: "Dentro del domo · ubicación provisional", name: "Cancha de Vóleibol 1", x: 54.701, y: 21.850, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264]], routeEnd: [51.1, 21.762] },
                V2: { directoryCode: "UD-08", referenceActivities: "Dentro del domo · ubicación provisional", name: "Cancha de Vóleibol 2", x: 54.701, y: 26.256, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264]], routeEnd: [51.1, 21.762] },
                ES: { directoryCode: "UD-09", referenceActivities: "Av. de los Cien Metros · ubicación aproximada", name: "Estacionamiento", x: 46.496, y: 10.925, route: [[38.889, 9.515], [41.795, 12.952]], routeEnd: [44.103, 15.947] }
            }
        }
    },
    places: {
        'Área Cultural, Salón de Ajedrez (Edificio A)': { map: 'campus', building: 'A' },
        'Área Cultural, Salón de Banda (Edificio A)':   { map: 'campus', building: 'A' },
        'Área Cultural, Salón de Danza (Edificio A)':   { map: 'campus', building: 'A' },
        'Área Cultural, Salón de Escolta (Edificio A)': { map: 'campus', building: 'A' },
        'Área Cultural, Salón de Música (Edificio A)':  { map: 'campus', building: 'A' },
        'Área Cultural, Salón de Pintura (Edificio A)': { map: 'campus', building: 'A' },
        'Planta Alta del Centro de Información':        { map: 'campus', building: 'M' },
        'Domo ITCH, Cancha 1':                          { map: 'campus', building: 'AD' },
        'Domo ITCH, Cancha 2':                          { map: 'campus', building: 'AD' },
        'Unidad Deportiva, Pista de Atletismo':         { map: 'unidad', building: 'PA' },
        'Unidad Deportiva, Campo de Fútbol':            { map: 'unidad', building: 'CF' },
        'Unidad Deportiva, Campo de Béisbol':           { map: 'unidad', building: 'CB' },
        'Unidad Deportiva, Domo':                       { map: 'unidad', building: 'DO' },
        'Unidad Deportiva, Cancha de Básquetbol 1':    { map: 'unidad', building: 'B1' },
        'Unidad Deportiva, Cancha de Básquetbol 2':    { map: 'unidad', building: 'B2' },
        'Unidad Deportiva, Cancha de Vóleibol 1':      { map: 'unidad', building: 'V1' },
        'Unidad Deportiva, Cancha de Vóleibol 2':      { map: 'unidad', building: 'V2' },
        'Unidad Deportiva, Estacionamiento':           { map: 'unidad', building: 'ES' }
    }
};

/**
 * Reglas por palabras clave para lugares escritos de otra forma en SQL Server
 * (por ejemplo "Salón de Danza" sin "(Edificio A)"). Se revisan en orden.
 */
const PLACE_RULES = [
    { match: ['unidad deportiva', 'pista'],      map: 'unidad', building: 'PA' },
    { match: ['unidad deportiva', 'fútbol'],     map: 'unidad', building: 'CF' },
    { match: ['unidad deportiva', 'futbol'],     map: 'unidad', building: 'CF' },
    { match: ['unidad deportiva', 'béisbol'],    map: 'unidad', building: 'CB' },
    { match: ['unidad deportiva', 'beisbol'],    map: 'unidad', building: 'CB' },
    { match: ['unidad deportiva', 'básquetbol', '1'], map: 'unidad', building: 'B1' },
    { match: ['unidad deportiva', 'basquetbol', '1'], map: 'unidad', building: 'B1' },
    { match: ['unidad deportiva', 'básquetbol', '2'], map: 'unidad', building: 'B2' },
    { match: ['unidad deportiva', 'basquetbol', '2'], map: 'unidad', building: 'B2' },
    { match: ['unidad deportiva', 'domo'], map: 'unidad', building: 'DO' },
    { match: ['unidad deportiva', 'vóleibol', '1'], map: 'unidad', building: 'V1' },
    { match: ['unidad deportiva', 'voleibol', '1'], map: 'unidad', building: 'V1' },
    { match: ['unidad deportiva', 'vóleibol', '2'], map: 'unidad', building: 'V2' },
    { match: ['unidad deportiva', 'voleibol', '2'], map: 'unidad', building: 'V2' },
    { match: ['unidad deportiva', 'estacionamiento'], map: 'unidad', building: 'ES' },
    { match: ['unidad deportiva'],               map: 'unidad', building: null },
    { match: ['domo'],                           map: 'campus', building: 'AD' },
    { match: ['centro de información'],          map: 'campus', building: 'M' },
    { match: ['centro de informacion'],          map: 'campus', building: 'M' },
    { match: ['edificio a'],                     map: 'campus', building: 'A' },
    { match: ['área cultural'],                  map: 'campus', building: 'A' },
    { match: ['area cultural'],                  map: 'campus', building: 'A' }
];


/* ==========================================================================
   UBICACIÓN DE UN LUGAR EN LOS MAPAS (para formularios)
   Al registrar una actividad o un lugar se elige un punto del mapa; se guarda
   dentro del nombre del lugar con una etiqueta legible:
     - Plantel:          "Salón de Danza (Edificio A)"
     - Unidad Deportiva: "Unidad Deportiva, Campo de Fútbol" o
                         "Cancha nueva (Unidad Deportiva)"  → otro punto
   Así no se modifica la base de datos y la ruta se traza automáticamente.
   ========================================================================== */
const MAP_POINT_OTHER_UNIDAD = 'unidad:*';

/** Opciones para un <select>: [{ value, label, group }] */

// GUÍA: Consulta o preparación de obtener mapa point opciones. Revisar los criterios de selección y el resultado que usa la función llamadora.
function getMapPointOptions() {
    const options = [];
    Object.entries(MAP_CONFIG.maps).forEach(([mapKey, map]) => {
        // UI13.9: ordenar el directorio deportivo según sus números oficiales del sistema.
        const entries = Object.entries(map.buildings);
        if (mapKey === 'unidad') entries.sort(([,a],[,b]) => a.directoryCode.localeCompare(b.directoryCode));
        entries.forEach(([code, b]) => {
            options.push({ value: `${mapKey}:${code}`, label: `${b.directoryCode || code} · ${b.name.replace(/^Edificio [A-Z]+'? · /, '')}${b.pending ? ' (ubicación pendiente)' : ''}`, group: map.label });
        });
        if (mapKey === 'unidad') options.push({ value: MAP_POINT_OTHER_UNIDAD, label: 'Otro punto de la Unidad Deportiva (sin ubicar)', group: map.label });
    });
    return options;
}

/** HTML de las opciones agrupadas por mapa. */

// UI13.11: filtrar las opciones por plano; sin filtro se conserva el selector anterior.
// GUÍA: Auxiliar de mapa point opciones HTML: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: selected, mapKey.
function mapPointOptionsHTML(selected, mapKey) {
    const groups = {};
    getMapPointOptions().filter(o => mapKey === undefined || o.value.startsWith(mapKey + ':')).forEach(o => (groups[o.group] = groups[o.group] || []).push(o));
    const      
esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    return '<option value="">— Sin ubicar en el mapa —</option>' + Object.entries(groups).map(([g, list]) =>
        SGAEVistaHTML.render("compartido/config#html-local-1", [`${esc(g)}`]) + list.map(o => SGAEVistaHTML.render("compartido/config#html-local-2", [`${esc(o.value)}`, `${o.value === selected ? 'selected' : ''}`, `${esc(o.label)}`])).join('') + '</optgroup>'
    ).join('');
}

/** Quita la etiqueta de ubicación de un nombre de lugar. */

// GUÍA: Auxiliar de strip location tag: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: location.
function stripLocationTag(location) {
    let s = String(location || '').trim();
    s = s.replace(/\s*\((Edificio\s+[A-Z]{1,2}['´’]?|Unidad Deportiva[^)]*)\)\s*$/i, '');
    s = s.replace(/^Unidad Deportiva,\s*/i, '');
    return s.trim();
}

/** Valor del <select> que corresponde a un nombre de lugar ya guardado. */

// GUÍA: Auxiliar de mapa point valor for: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: location.
function mapPointValueFor(location) {
    if (!location || typeof resolvePlaceForMap !== 'function') return '';
    const place = resolvePlaceForMap(location);
    if (place.map === 'unidad') return place.building ? `unidad:${place.building}` : (/unidad deportiva/i.test(location) ? MAP_POINT_OTHER_UNIDAD : '');
    return place.building ? `campus:${place.building}` : '';
}

/** Arma el nombre del lugar con su etiqueta de ubicación. */

// GUÍA: Auxiliar de compose location: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: name, pointValue.
function composeLocation(name, pointValue) {
    const base = stripLocationTag(name);
    if (!pointValue) return base;
    if (pointValue === MAP_POINT_OTHER_UNIDAD) return `${base || 'Unidad Deportiva'} (Unidad Deportiva)`.replace('Unidad Deportiva (Unidad Deportiva)', 'Unidad Deportiva');
    const [mapKey, code] = pointValue.split(':');
    if (mapKey === 'unidad') {
        const point = MAP_CONFIG.maps.unidad.buildings[code];
        if (!point) return base;
        // UI13.9: el código UD es estable aunque cambie el rótulo del plano. Se guarda con el nombre, sin añadir columnas SQL.
        return `${base || point.name} (Unidad Deportiva, ${point.directoryCode})`;
    }
    return `${base || 'Edificio ' + code} (Edificio ${code})`.replace(`Edificio ${code} (Edificio ${code})`, `Edificio ${code}`);
}

/**
 * Ubica un nombre de lugar: { map, building }.
 * 1) nombre exacto en MAP_CONFIG.places; 2) etiqueta "Edificio X";
 * 3) palabras clave (PLACE_RULES). Sin coincidencia → plantel sin punto.
 */

// GUÍA: Auxiliar de resolve place for mapa: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: location.
function resolvePlaceForMap(location) {
    const exact = MAP_CONFIG.places[location];
    if (exact) return exact;
    const text = String(location || '');
    const lower = text.toLowerCase();
    // UI13.5: código UD y etiqueta del lugar prevalecen; no inferir sede por nombre de actividad.
    const normal = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const unidadTag = text.match(/\((Unidad Deportiva[^)]*)\)\s*$/i);
    const explicitUD = /unidad deportiva/i.test(text) || /\bUD[- ]?0[1-9]\b/i.test(text);
    if (unidadTag || (explicitUD && !/\(Edificio\s+[A-Z]{1,2}['´’]?\)\s*$/i.test(text))) {
        const raw = unidadTag ? unidadTag[1] : text;
        const label = normal(raw.replace(/unidad deportiva\s*,?\s*/i,''));
        const entries = Object.entries(MAP_CONFIG.maps.unidad.buildings);
        const byCode = raw.match(/\bUD[- ]?0([1-9])\b/i);
        const match = entries.find(([,b]) => (byCode && b.directoryCode === 'UD-0'+byCode[1]) || normal(b.name) === label);
        if (match) return {map:'unidad', building:match[0]};
        // Reconocer variantes ortográficas, sin asignar una cancha sin número a la 1 o 2.
        const number = label.match(/\b([12])\b/);
        if (label.includes('volei') || label.includes('voley') || label.includes('volley')) return {map:'unidad',building:number ? 'V'+number[1] : null};
        if (/basquet|basket|baloncesto/.test(label)) return {map:'unidad',building:number ? 'B'+number[1] : null};
        if (label.includes('estacionamiento')) return {map:'unidad',building:'ES'};
        if (label.includes('pista') || label.includes('atletismo')) return {map:'unidad',building:'PA'};
        if (label.includes('futbol')) return {map:'unidad',building:'CF'};
        if (label.includes('beisbol') || label.includes('softbol')) return {map:'unidad',building:'CB'};
        if (label.includes('domo')) return {map:'unidad',building:'DO'};
        return {map:'unidad',building:null};
    }
    if (!lower.includes('unidad deportiva') || /\(Edificio\s+[A-Z]{1,2}['´’]?\)\s*$/i.test(text)) {
        const m = text.match(/Edificio\s+([A-Z]{1,2})\s*(['´’])?/i);
        if (m) {
            const code = m[1].toUpperCase() + (m[2] ? "'" : '');
            if (MAP_CONFIG.maps.campus.buildings[code]) return { map: 'campus', building: code };
        }
    }
    const rule = PLACE_RULES.find(r => r.match.every(word => lower.includes(word)));
    return rule ? { map: rule.map, building: rule.building } : { map: 'campus', building: null };
}

// UI13.4: zoom local al plano deportivo, sin ampliar toda la página.
// GUÍA: Auxiliar de zoom unidad deportiva: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: .ud-map-shell, .ud-map-viewport.
// Entradas: select.
function zoomUnidadDeportiva(select) {
    const viewport = select.closest('.ud-map-shell')?.querySelector('.ud-map-viewport');
    const canvas = viewport?.firstElementChild;
    if (!canvas) return;
    const zoom = Number(select.value);
    if (![100,150,200].includes(zoom)) return;
    canvas.style.width = zoom + '%';
    viewport.classList.toggle('ud-ampliado', zoom > 100);
    if (zoom === 100) viewport.scrollTo(0,0);
}
// GUÍA: Auxiliar de controles zoom unidad: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
function controlesZoomUnidad() {
    return SGAEVistaHTML.render("compartido/config#controlesZoomUnidad-1", []);
}
