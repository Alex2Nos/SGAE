// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/config.js.md






// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const SYSTEM_CONFIG = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    currentPeriod: '2026-2',           
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    requiredCredits: 2,                
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    passingGrade: 70,                  
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    minAttendancePct: 80,              
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    loginMaxAttempts: 5,               
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    loginLockSeconds: 30,              
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    requireApproval: false,            
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    maxActivitiesPerPeriod: 1,         
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    printListColumns: 15               
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let periodCalendar = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    enrollmentStart: '2026-08-10',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    enrollmentEnd: '2026-10-16',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    gradesStart: '2026-09-01',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    gradesEnd: '2026-12-04'
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ACTIVITY_GALLERIES = {};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ACTIVITY_CATEGORIES = [
    { id: 'Cultural y cívica', label: 'Actividades culturales y cívicas', badge: 'badge-warning' },
    { id: 'Deportiva', label: 'Actividades deportivas', badge: 'badge-info' }
];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const GROUP_TYPES = { EXTRAESCOLAR: 'Extraescolar', SELECTIVO: 'Selectivo' };

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const GENDERS = { M: 'Masculino', F: 'Femenino', NB: 'No binario', OTRO: 'Otra identidad de género' };

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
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

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const SECTION_BANNERS = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'page-guest-catalog': '',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'page-guest-events': '',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'page-student-events': '',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    'page-map': ''
};


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const PERIOD_NAMES = { '1': 'Enero-Junio', '2': 'Agosto-Diciembre' };


// [BÁSICO] Función/método formatPeriod: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function formatPeriod(code) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const [year, half] = String(code).split('-');
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return PERIOD_NAMES[half] ? `${PERIOD_NAMES[half]} ${year}` : code;
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const CONTACT_LINKS = [
    { key: 'facebook', label: 'Facebook', text: 'Actividades Extraescolares del Instituto Tecnológico de Chetumal', url: 'https://www.facebook.com/share/19RtErwho2/' },
    { key: 'instagram', label: 'Instagram', text: 'Extraescolares Tec Chetumal', url: 'https://www.instagram.com/actextraescolarestecchetumal' },
    { key: 'tiktok', label: 'TikTok', text: 'XpresionMapache Tec Chetumal', url: 'https://www.tiktok.com/@xpresionmapache' },
    { key: 'youtube', label: 'YouTube', text: 'Mapache TV Tec Chetumal', url: 'https://youtube.com/@mapachetvtecchetumal' },
    { key: 'whatsapp', label: 'Canal de difusión', text: 'Canal de WhatsApp Actividades Extraescolares', url: 'https://whatsapp.com/channel/0029VbDwNB8CBtx8JVflwV1o' },
    { key: 'email', label: 'Correo', text: 'dae@chetumal.tecnm.mx', url: 'mailto:dae@chetumal.tecnm.mx' }
];

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const MAP_CONFIG = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    institution: 'Instituto Tecnológico de Chetumal',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    address: 'Av. Insurgentes 330, Chetumal, Quintana Roo (verificar dirección)',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    directionsUrl: '',               
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    calibration: false,
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    defaultMap: 'campus',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    maps: {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        campus: {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            label: 'Plantel',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            image: '/compartido/img/mapa-campus.jpg',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            entrance: { x: 53.4, y: 83.5, label: 'Entrada principal' },
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            buildings: {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                A: { name: 'Edificio A · Área Cultural (talleres de escolta, banda, danza, música, pintura y ajedrez)', x: 77.5, y: 57.4, route: [[54.0, 52.0], [70.0, 51.3], [70.0, 57.4]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                B: { name: 'Edificio B · Comunicación y Difusión · Sala Audiovisual', x: 64.1, y: 54.0, route: [[54.0, 58.5], [64.1, 58.5]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                C: { name: 'Edificio C · Ciencias Económico-Administrativas · Aulas C-1 a C-6', x: 85.4, y: 45.0, route: [[54.0, 49.5], [85.4, 49.5]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                D: { name: 'Edificio D · Actividades Extraescolares · Gestión Tecnológica · Salas D-1 y D-2', x: 85.4, y: 35.7, route: [[54.0, 40.2], [85.4, 40.2]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                E: { name: 'Edificio E · Cafetería', x: 72.5, y: 37.0, route: [[54.0, 41.5], [72.5, 41.5]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                F: { name: 'Edificio F · Aulas F-1 a F-4', x: 68.9, y: 28.4, route: [[54.0, 32.9], [68.9, 32.9]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                G: { name: 'Edificio G · Centro de Incubación e Innovación Empresarial', x: 75.2, y: 22.6, route: [[54.0, 27.1], [75.2, 27.1]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                H: { name: 'Edificio H · Laboratorio de Obras Civiles', x: 85.6, y: 13.8, route: [[54.0, 18.3], [85.6, 18.3]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                I: { name: 'Edificio I · Aulas I-1 a I-4', x: 83.6, y: 28.3, route: [[54.0, 32.8], [83.6, 32.8]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                J: { name: 'Edificio J · Laboratorio de Vertebrados · Delegación Sindical', x: 66.1, y: 43.9, route: [[54.0, 48.4], [66.1, 48.4]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                K: { name: 'Edificio K · Laboratorio de Ecología · Sociedad de Estudiantes', x: 57.8, y: 26.3, route: [[54.0, 30.8], [57.8, 30.8]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                L: { name: 'Edificio L · Dirección · Servicios Escolares', x: 44.8, y: 60.2, route: [[54.0, 64.7], [44.8, 64.7]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                M: { name: 'Edificio M · Centro de Información', x: 56.2, y: 41.4, route: [[54.0, 52.0], [54.0, 47.0], [56.2, 47.0]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                "M'": { name: "Edificio M' · Anexo del Centro de Información · Dispensario Médico", x: 56.9, y: 34.3, route: [[54.0, 38.8], [56.9, 38.8]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                N: { name: 'Edificio N · Laboratorio de Cómputo · Sistemas y Computación', x: 37.6, y: 35.7, route: [[54.0, 40.2], [37.6, 40.2]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                O: { name: 'Edificio O · Desarrollo Académico · Aulas O', x: 48.9, y: 24.5, route: [[54.0, 29.0], [48.9, 29.0]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                P: { name: 'Edificio P · Aulas P · Taller de Dibujo', x: 57.8, y: 18.7, route: [[54.0, 23.2], [57.8, 23.2]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                Q: { name: 'Edificio Q · Ciencias de la Tierra · Aula Q-1', x: 57.8, y: 12.9, route: [[54.0, 17.4], [57.8, 17.4]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                R: { name: 'Edificio R · Recursos Materiales y Servicios · Almacén', x: 47.9, y: 14.5, route: [[54.0, 19.0], [47.9, 19.0]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                S: { name: 'Edificio S · Mantenimiento de Equipo', x: 78.3, y: 14.0, route: [[54.0, 18.5], [78.3, 18.5]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                T: { name: 'Edificio T · Ingeniería Eléctrica y Electrónica · Salas T', x: 41.7, y: 19.0, route: [[54.0, 23.5], [41.7, 23.5]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                U: { name: 'Edificio U · Laboratorios de Zoología y Botánica', x: 46.1, y: 33.2, route: [[54.0, 37.7], [46.1, 37.7]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                "U'": { name: "Edificio U' · Laboratorios de Química y Microbiología", x: 46.1, y: 39.3, route: [[54.0, 43.8], [46.1, 43.8]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                V: { name: 'Edificio V · Sala de Titulación · Aulas V', x: 31.0, y: 24.3, route: [[54.0, 28.8], [31.0, 28.8]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                W: { name: 'Edificio W · Aulas W · Posgrado e Investigación', x: 66.3, y: 64.6, route: [[54.0, 69.1], [66.3, 69.1]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                X: { name: 'Edificio X · Aulas X-1 a X-8', x: 40.5, y: 12.9, route: [[54.0, 17.4], [40.5, 17.4]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                Y: { name: 'Edificio Y · Laboratorio de Ingeniería Eléctrica', x: 23.8, y: 16.2, route: [[54.0, 20.7], [23.8, 20.7]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                Z: { name: 'Edificio Z · Cubículos de Docentes', x: 35.0, y: 49.8, route: [[54.0, 54.3], [35.0, 54.3]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                "Z'": { name: "Edificio Z' · Cubículos de Docentes", x: 34.4, y: 58.0, route: [[54.0, 62.5], [34.4, 62.5]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                AA: { name: 'Edificio AA · Laboratorio de Arquitectura · Talleres de Diseño', x: 31.9, y: 13.3, route: [[54.0, 17.8], [31.9, 17.8]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                AB: { name: 'Edificio AB · Lenguas Extranjeras · Aulas AB · LAB-01 y LAB-02', x: 22.3, y: 24.9, route: [[54.0, 29.4], [22.3, 29.4]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                AC: { name: 'Edificio AC · Almacén', x: 23.0, y: 58.9, route: [[54.0, 63.4], [23.0, 63.4]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                AD: { name: 'Edificio AD · Domo Deportivo', x: 21.6, y: 42.7, route: [[53.3, 55.5], [38.0, 55.5], [30.0, 53.8], [25.5, 51.2]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                AE: { name: 'Edificio AE · Laboratorio de Desarrollo Sustentable', x: 66.5, y: 25.0, route: [[54.0, 29.5], [66.5, 29.5]] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                AF: { name: 'Edificio AF · Depósito de Materiales Peligrosos', x: 14.6, y: 52.3, route: [[54.0, 56.8], [14.6, 56.8]] }
            }
        },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        unidad: {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            label: 'Unidad Deportiva',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            image: '/compartido/img/mapa-unidad-deportiva.svg?v=ui13.38',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            address: 'Unidad Deportiva ITCH · Av. de los Cien Metros / Av. Insurgentes',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            routeNote: 'Ruta orientativa. Vóleibol 1 y 2: llegar al domo y confirmar la cancha dentro. Estacionamiento: referencia aproximada sobre Av. de los Cien Metros. Acceso, numeración y recorridos por verificar. El Domo ITCH del plantel es independiente.',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            entrance: { x: 36.752, y: 7.665, label: 'Referencia de acceso por Av. de los Cien Metros' },
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            buildings: {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                PA: { directoryCode: "UD-03", referenceActivities: "Step Aeróbics (cartel 2026-2)", name: "Pista de Atletismo", x: 22.991, y: 52.511, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264], [48.034, 25.551], [46.923, 29.075], [44.701, 32.335], [40.598, 37.269], [35.214, 43.172]], routeEnd: [31.197, 47.577] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                CF: { directoryCode: "UD-02", referenceActivities: "Fútbol Soccer Femenino y Varonil (cartel 2026-2)", name: "Campo de Fútbol", x: 25.641, y: 65.286, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264], [48.034, 25.551], [46.923, 29.075], [44.701, 32.335], [40.598, 37.269], [35.214, 43.172]], routeEnd: [31.197, 47.577] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                CB: { directoryCode: "UD-01", referenceActivities: "Sóftbol Femenino (cartel 2026-2)", name: "Campo de Béisbol", x: 14.53, y: 25.198, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264], [44.359, 20.441], [38.034, 22.291]], routeEnd: [37.436, 22.555] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                DO: { directoryCode: "UD-04", referenceActivities: "Recinto techado · zonas 07 y 08 provisionales", name: "Domo", x: 49.573, y: 23.877, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264]], routeEnd: [51.1, 21.762] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                B1: { directoryCode: "UD-05", referenceActivities: "Uso según grupo asignado", name: "Cancha de Básquetbol 1", x: 55.983, y: 30.749, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264], [48.291, 25.551], [48.291, 27.665]], routeEnd: [51.795, 28.194] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                B2: { directoryCode: "UD-06", referenceActivities: "Uso según grupo asignado", name: "Cancha de Básquetbol 2", x: 55.983, y: 36.388, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264], [48.034, 25.551], [46.923, 29.075], [44.701, 32.335], [42.308, 37.885], [51.538, 38.326]], routeEnd: [51.795, 38.326] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                V1: { directoryCode: "UD-07", referenceActivities: "Dentro del domo · ubicación provisional", name: "Cancha de Vóleibol 1", x: 54.701, y: 21.850, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264]], routeEnd: [51.1, 21.762] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                V2: { directoryCode: "UD-08", referenceActivities: "Dentro del domo · ubicación provisional", name: "Cancha de Vóleibol 2", x: 54.701, y: 26.256, route: [[38.889, 9.515], [41.795, 12.952], [44.103, 15.947], [48.291, 16.3], [48.291, 20.264]], routeEnd: [51.1, 21.762] },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                ES: { directoryCode: "UD-09", referenceActivities: "Av. de los Cien Metros · ubicación aproximada", name: "Estacionamiento", x: 46.496, y: 10.925, route: [[38.889, 9.515], [41.795, 12.952]], routeEnd: [44.103, 15.947] }
            }
        }
    },
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    places: {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Área Cultural, Salón de Ajedrez (Edificio A)': { map: 'campus', building: 'A' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Área Cultural, Salón de Banda (Edificio A)':   { map: 'campus', building: 'A' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Área Cultural, Salón de Danza (Edificio A)':   { map: 'campus', building: 'A' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Área Cultural, Salón de Escolta (Edificio A)': { map: 'campus', building: 'A' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Área Cultural, Salón de Música (Edificio A)':  { map: 'campus', building: 'A' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Área Cultural, Salón de Pintura (Edificio A)': { map: 'campus', building: 'A' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Planta Alta del Centro de Información':        { map: 'campus', building: 'M' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Domo ITCH, Cancha 1':                          { map: 'campus', building: 'AD' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Domo ITCH, Cancha 2':                          { map: 'campus', building: 'AD' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Unidad Deportiva, Pista de Atletismo':         { map: 'unidad', building: 'PA' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Unidad Deportiva, Campo de Fútbol':            { map: 'unidad', building: 'CF' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Unidad Deportiva, Campo de Béisbol':           { map: 'unidad', building: 'CB' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Unidad Deportiva, Domo':                       { map: 'unidad', building: 'DO' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Unidad Deportiva, Cancha de Básquetbol 1':    { map: 'unidad', building: 'B1' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Unidad Deportiva, Cancha de Básquetbol 2':    { map: 'unidad', building: 'B2' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Unidad Deportiva, Cancha de Vóleibol 1':      { map: 'unidad', building: 'V1' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Unidad Deportiva, Cancha de Vóleibol 2':      { map: 'unidad', building: 'V2' },
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        'Unidad Deportiva, Estacionamiento':           { map: 'unidad', building: 'ES' }
    }
};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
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


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const MAP_POINT_OTHER_UNIDAD = 'unidad:*';


// [BÁSICO] Función/método getMapPointOptions: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getMapPointOptions() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const options = [];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    Object.entries(MAP_CONFIG.maps).forEach(([mapKey, map]) => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const entries = Object.entries(map.buildings);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (mapKey === 'unidad') entries.sort(([,a],[,b]) => a.directoryCode.localeCompare(b.directoryCode));
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        entries.forEach(([code, b]) => {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            options.push({ value: `${mapKey}:${code}`, label: `${b.directoryCode || code} · ${b.name.replace(/^Edificio [A-Z]+'? · /, '')}${b.pending ? ' (ubicación pendiente)' : ''}`, group: map.label });
        });
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (mapKey === 'unidad') options.push({ value: MAP_POINT_OTHER_UNIDAD, label: 'Otro punto de la Unidad Deportiva (sin ubicar)', group: map.label });
    });
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return options;
}


// [BÁSICO] Función/método mapPointOptionsHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function mapPointOptionsHTML(selected, mapKey) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const groups = {};
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    getMapPointOptions().filter(o => mapKey === undefined || o.value.startsWith(mapKey + ':')).forEach(o => (groups[o.group] = groups[o.group] || []).push(o));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Prepara un valor llamado esc; se reutiliza en las instrucciones siguientes.
esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return '<option value="">— Sin ubicar en el mapa —</option>' + Object.entries(groups).map(([g, list]) =>
        `<optgroup label="${esc(g)}">` + list.map(o => `<option value="${esc(o.value)}" ${o.value === selected ? 'selected' : ''}>${esc(o.label)}</option>`).join('') + '</optgroup>'
    ).join('');
}


// [BÁSICO] Función/método stripLocationTag: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function stripLocationTag(location) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let s = String(location || '').trim();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    s = s.replace(/\s*\((Edificio\s+[A-Z]{1,2}['´’]?|Unidad Deportiva[^)]*)\)\s*$/i, '');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    s = s.replace(/^Unidad Deportiva,\s*/i, '');
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return s.trim();
}


// [BÁSICO] Función/método mapPointValueFor: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function mapPointValueFor(location) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!location || typeof resolvePlaceForMap !== 'function') return '';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const place = resolvePlaceForMap(location);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (place.map === 'unidad') return place.building ? `unidad:${place.building}` : (/unidad deportiva/i.test(location) ? MAP_POINT_OTHER_UNIDAD : '');
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return place.building ? `campus:${place.building}` : '';
}


// [BÁSICO] Función/método composeLocation: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function composeLocation(name, pointValue) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const base = stripLocationTag(name);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!pointValue) return base;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (pointValue === MAP_POINT_OTHER_UNIDAD) return `${base || 'Unidad Deportiva'} (Unidad Deportiva)`.replace('Unidad Deportiva (Unidad Deportiva)', 'Unidad Deportiva');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const [mapKey, code] = pointValue.split(':');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (mapKey === 'unidad') {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const point = MAP_CONFIG.maps.unidad.buildings[code];
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!point) return base;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return `${base || point.name} (Unidad Deportiva, ${point.directoryCode})`;
    }
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return `${base || 'Edificio ' + code} (Edificio ${code})`.replace(`Edificio ${code} (Edificio ${code})`, `Edificio ${code}`);
}


// [BÁSICO] Función/método resolvePlaceForMap: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function resolvePlaceForMap(location) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const exact = MAP_CONFIG.places[location];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (exact) return exact;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const text = String(location || '');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const lower = text.toLowerCase();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const normal = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const unidadTag = text.match(/\((Unidad Deportiva[^)]*)\)\s*$/i);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const explicitUD = /unidad deportiva/i.test(text) || /\bUD[- ]?0[1-9]\b/i.test(text);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (unidadTag || (explicitUD && !/\(Edificio\s+[A-Z]{1,2}['´’]?\)\s*$/i.test(text))) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const raw = unidadTag ? unidadTag[1] : text;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const label = normal(raw.replace(/unidad deportiva\s*,?\s*/i,''));
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const entries = Object.entries(MAP_CONFIG.maps.unidad.buildings);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const byCode = raw.match(/\bUD[- ]?0([1-9])\b/i);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const match = entries.find(([,b]) => (byCode && b.directoryCode === 'UD-0'+byCode[1]) || normal(b.name) === label);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (match) return {map:'unidad', building:match[0]};
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const number = label.match(/\b([12])\b/);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (label.includes('volei') || label.includes('voley') || label.includes('volley')) return {map:'unidad',building:number ? 'V'+number[1] : null};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (/basquet|basket|baloncesto/.test(label)) return {map:'unidad',building:number ? 'B'+number[1] : null};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (label.includes('estacionamiento')) return {map:'unidad',building:'ES'};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (label.includes('pista') || label.includes('atletismo')) return {map:'unidad',building:'PA'};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (label.includes('futbol')) return {map:'unidad',building:'CF'};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (label.includes('beisbol') || label.includes('softbol')) return {map:'unidad',building:'CB'};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (label.includes('domo')) return {map:'unidad',building:'DO'};
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return {map:'unidad',building:null};
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!lower.includes('unidad deportiva') || /\(Edificio\s+[A-Z]{1,2}['´’]?\)\s*$/i.test(text)) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const m = text.match(/Edificio\s+([A-Z]{1,2})\s*(['´’])?/i);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (m) {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const code = m[1].toUpperCase() + (m[2] ? "'" : '');
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if (MAP_CONFIG.maps.campus.buildings[code]) return { map: 'campus', building: code };
        }
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rule = PLACE_RULES.find(r => r.match.every(word => lower.includes(word)));
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return rule ? { map: rule.map, building: rule.building } : { map: 'campus', building: null };
}

// [BÁSICO] Función/método zoomUnidadDeportiva: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function zoomUnidadDeportiva(select) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const viewport = select.closest('.ud-map-shell')?.querySelector('.ud-map-viewport');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const canvas = viewport?.firstElementChild;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!canvas) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const zoom = Number(select.value);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (![100,150,200].includes(zoom)) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    canvas.style.width = zoom + '%';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    viewport.classList.toggle('ud-ampliado', zoom > 100);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (zoom === 100) viewport.scrollTo(0,0);
}
// [BÁSICO] Función/método controlesZoomUnidad: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function controlesZoomUnidad() {
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("compartido/config#controlesZoomUnidad-1", []);
}
