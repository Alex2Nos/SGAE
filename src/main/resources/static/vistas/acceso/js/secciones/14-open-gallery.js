/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 14 open gallery. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/14-open-gallery.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   openGallery, openEventGallery, openGalleryView, openMediaForm, previewMediaLogo, handleMediaSubmit
 *   removeMediaLogo, clearMediaPhotos, resolvePlace, getMapActivities, getCurrentMap, switchMap
 *   getVisibleMapItems, renderMapPage, renderMapCanvas, selectMapActivity, handleMapCalibrationClick
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   gallery-title, gallery-grid, gallery-note, gallery-album
 *   media-form, media-title, media-logo-preview, media-album
 *   media-photo-count, media-clear-photos, media-logo, media-cover
 *   media-photos, map-institution, map-address, map-directions
 *   map-tabs, map-places-title, map-places, map-frame
 *   map-canvas
 */




'use strict';


/* ---------- Galería de eventos ---------- */

/**
 * Abre la galería de una actividad: fotos de eventos y/o enlace a un álbum.
 * Si aún no hay fotos se muestran espacios reservados.
 * @param {string} name - Nombre de la actividad
 */

// GUÍA: Control de acceso a la interfaz o flujo: abrir gallery. Conservar el contexto y los identificadores utilizados.
// Entradas: name.
function openGallery(name) {
    openGalleryView(`Galería · ${name}`, getActivityMedia(name),
        'Aún no hay fotos de eventos de esta actividad. El Departamento las publicará próximamente.');
}

/** Galería de un evento que ya ocurrió (requisito 43). */

// GUÍA: Control de acceso a la interfaz o flujo: abrir evento gallery. Conservar el contexto y los identificadores utilizados.
// Entradas: eventId.
function openEventGallery(eventId) {
    const ev = eventsState.find(e => e.id === eventId);
    if (!ev) return;
    openGalleryView(`Galería · ${ev.title}`, { photos: ev.photos || [], albumUrl: ev.albumUrl || '' },
        'Aún no hay fotos de este evento.');
}

/**
 * Muestra fotos (o espacios reservados) y el enlace al álbum si existe.
 * @param {string} title
 * @param {{photos: object[], albumUrl: string}} media
 * @param {string} emptyText
 */

// GUÍA: Control de acceso a la interfaz o flujo: abrir gallery view. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: title, media, emptyText.
function openGalleryView(title, media, emptyText) {
    document.getElementById('gallery-title').textContent = title;
    document.getElementById('gallery-grid').innerHTML = media.photos.length
        ? media.photos.map(p => SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#fragmento-1", [`${escapeHTML(p.src)}`, `${escapeHTML(p.caption || title)}`, `${p.caption ? SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#html-local-1", [`${escapeHTML(p.caption)}`]) : ''}`])).join('')
        : [1, 2, 3].map(() => '<div class="gallery-item is-empty">Foto de evento</div>').join('');
    document.getElementById('gallery-note').textContent = media.photos.length ? '' : emptyText;

    const album = document.getElementById('gallery-album');
    album.classList.toggle('hidden', !media.albumUrl);
    if (media.albumUrl) album.href = media.albumUrl;
    openModal('modal-gallery');
}

/* ---------- Departamento: administrar logo y galería ---------- */

/** Actividad cuyo logo y galería se están editando. */
let mediaEditingName = null;

/**
 * Abre el formulario de logo y galería de una actividad.
 * NOTA: las imágenes elegidas aquí solo duran mientras la página está abierta.
 * Con la base de datos real se suben al servidor y se guarda su ruta.
 */

// GUÍA: Control de acceso a la interfaz o flujo: abrir media formulario. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Busca elementos: media-form, media-title, media-logo-preview, media-album, media-photo-count, media-clear-photos.
// Entradas: activityId.
function openMediaForm(activityId) {
    if (!requirePermission('actividades.gestionar')) return;
    const act = findActivity(activityId);
    if (!act) return;
    mediaEditingName = act.name;
    const media = getActivityMedia(act.name);

    document.getElementById('media-form').reset();
    clearFormErrors('media-form');
    document.getElementById('media-title').textContent = `Logo y galería · ${act.name}`;
    document.getElementById('media-logo-preview').innerHTML = buildActivityLogo(act.name, 'lg');
    document.getElementById('media-album').value = media.albumUrl;
    document.getElementById('media-photo-count').textContent = media.photos.length
        ? `${media.photos.length} fotos publicadas.`
        : 'Sin fotos publicadas.';
    document.getElementById('media-clear-photos').classList.toggle('hidden', !media.photos.length);
    openModal('modal-media');
}

/** Vista previa del logo elegido antes de guardar. */

// GUÍA: Auxiliar de preview media logo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: input.
function previewMediaLogo(input) {
    const file = input.files[0];
    if (!file) return;
    document.getElementById('media-logo-preview').innerHTML =
        SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#previewMediaLogo-1", [`${URL.createObjectURL(file)}`]);
}

/** Guarda logo, fotos nuevas y enlace del álbum. */

// GUÍA: Auxiliar de procesar media enviar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: media-album, media-logo, media-cover, media-photos.
// Entradas: event.
function handleMediaSubmit(event) {
    event.preventDefault();
    if (!requirePermission('actividades.gestionar')) return;
    const media = getActivityMedia(mediaEditingName);

    const album = document.getElementById('media-album').value.trim();
    if (!setFieldError('media-album', !album || /^https?:\/\/\S+$/i.test(album) ? '' : 'Escribe un enlace completo que empiece con https://')) return;

    const logoFile = document.getElementById('media-logo').files[0];
    if (logoFile) media.logo = URL.createObjectURL(logoFile);
    const coverFile = document.getElementById('media-cover').files[0];
    if (coverFile) media.cover = URL.createObjectURL(coverFile);

    [...document.getElementById('media-photos').files].forEach(file => {
        media.photos.push({ src: URL.createObjectURL(file), caption: file.name.replace(/\.[^.]+$/, '') });
    });
    media.albumUrl = album;

    closeModal('modal-media');
    renderAll();
    logEvent('Imágenes de actividad', mediaEditingName);
    notify('✅ Logo y galería actualizados.');
}

/** Quita el logo (vuelve al espacio reservado). */

// GUÍA: Auxiliar de retirar media logo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: media-logo, media-logo-preview.
function removeMediaLogo() {
    getActivityMedia(mediaEditingName).logo = null;
    document.getElementById('media-logo').value = '';
    document.getElementById('media-logo-preview').innerHTML = buildActivityLogo(mediaEditingName, 'lg');
    renderAll();
}

/** Quita todas las fotos de la galería. */

// GUÍA: Auxiliar de limpiar media photos: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: media-photo-count, media-clear-photos.
function clearMediaPhotos() {
    if (!confirm('¿Quitar todas las fotos de esta actividad?')) return;
    getActivityMedia(mediaEditingName).photos = [];
    document.getElementById('media-photo-count').textContent = 'Sin fotos publicadas.';
    document.getElementById('media-clear-photos').classList.add('hidden');
    renderAll();
}

/* ==========================================================================
   20. CÓMO LLEGAR (MAPA) — Estudiante e Invitado
   El mapa es la imagen del campus; encima se dibujan:
   - un pin por EDIFICIO (con su letra), solo de los edificios donde hay
     actividades,
   - la línea de la ruta desde la entrada principal hasta el edificio.
   Al elegir un lugar de la lista se resalta su edificio y se traza la ruta.
   ========================================================================== */

/** Mapa visible (pestaña): 'campus' o 'unidad'. */
let currentMapKey = MAP_CONFIG.defaultMap || 'campus';
/** Actividad seleccionada en la lista (nombre). */
let selectedMapActivity = null;

/**
 * Ubica un lugar del horario: { map, building }.
 * Primero busca el nombre exacto en MAP_CONFIG.places; si no está, usa las
 * palabras clave de PLACE_RULES. Sin coincidencia → plantel, sin edificio.
 */

// GUÍA: Auxiliar de resolve place: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: location.
function resolvePlace(location) {
    return resolvePlaceForMap(location);
}

/**
 * Una entrada POR ACTIVIDAD (sin juntar actividades que comparten salón).
 * @returns {Array<{name: string, location: string, map: string, building: string|null}>}
 */

// GUÍA: Consulta o preparación de obtener mapa actividades. Revisar los criterios de selección y el resultado que usa la función llamadora.
function getMapActivities() {
    const seen = new Map();
    // UI13.5: cada disciplina puede tener varios grupos y destinos; no ocultar otra sede.
    activitiesState.forEach(act => {
        if (!act || !act.name || ['Inactivo','Cancelado','Sin grupo','Planeacion','Planeación'].includes(act.status)) return;
        // UI13.31: el catálogo puede contener actividades sin grupo abierto. No son destinos.
        if (!act.location || /^por confirmar$/i.test(String(act.location).trim())) return;
        const place = resolvePlace(act.location);
        if (!place.building && place.map !== 'unidad') return;
        const key = JSON.stringify([act.name, act.location || '', act.type || '', act.period || '']);
        if (!seen.has(key)) seen.set(key, { key, name:act.name, location:act.location, map:place.map, building:place.building, groups:[], type:act.type, period:act.period });
        const entry = seen.get(key);
        if (act.group && !entry.groups.includes(act.group)) entry.groups.push(act.group);
    });
    return [...seen.values()].sort((a,b)=>a.name.localeCompare(b.name,'es') || String(a.location||'').localeCompare(String(b.location||''),'es'));
}

/** @returns {object} configuración del mapa visible */

// GUÍA: Consulta o preparación de obtener actual mapa. Revisar los criterios de selección y el resultado que usa la función llamadora.
function getCurrentMap() {
    return MAP_CONFIG.maps[currentMapKey] || MAP_CONFIG.maps[Object.keys(MAP_CONFIG.maps)[0]];
}

/** Cambia de pestaña (Plantel / Unidad Deportiva). */

// GUÍA: Auxiliar de cambiar mapa: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: mapKey.
function switchMap(mapKey) {
    if(!MAP_CONFIG.maps[mapKey])return;
    if(window.SGAEPaginas?.abrir('acceso','page-map',mapKey==='campus'?'campus':'unidad-deportiva'))return;
    if (!MAP_CONFIG.maps[mapKey] || mapKey === currentMapKey) return;
    currentMapKey = mapKey;
    selectedMapActivity = null;
    renderMapPage();
}

// UI13.34: el mapa público muestra exclusivamente destinos de la oferta consultada.
// Las nueve referencias del plano siguen disponibles en el selector administrativo.
// GUÍA: Selecciona los elementos visibles de la sede actual a partir de las actividades del mapa. No agrega un directorio de instalaciones por defecto.
function getVisibleMapItems() {
    return getMapActivities().filter(a => a.map === currentMapKey);
}
/** Dibuja la sección completa: datos del Instituto, pestañas, lista y mapa. */

// GUÍA: Prepara la presentación de mapa página. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderMapPage() {
    const p=window.SGAEPaginas?.sub('acceso');if(p?.action==='mapa')currentMapKey=p.id==='campus'?'campus':Object.keys(MAP_CONFIG.maps).find(k=>k!=='campus')||'campus';
    document.getElementById('map-institution').textContent = MAP_CONFIG.institution;
    document.getElementById('map-address').textContent = getCurrentMap().address || MAP_CONFIG.address;

    // El botón de Google Maps solo aparece si se configuró el enlace
    const directions = document.getElementById('map-directions');
    directions.classList.toggle('hidden', !MAP_CONFIG.directionsUrl);
    if (MAP_CONFIG.directionsUrl) directions.href = MAP_CONFIG.directionsUrl;

    const all = getMapActivities();
    const visible = getVisibleMapItems();

    // Pestañas: solo los mapas que existen, con el número de actividades de cada uno
    const tabs = document.getElementById('map-tabs');
    if (tabs) {
        tabs.innerHTML = Object.entries(MAP_CONFIG.maps).map(([key, m]) => {
            const count = all.filter(a => a.map === key).length;
            return SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#fragmento-2", [`${key === currentMapKey ? 'active' : ''}`, `${key}`, `${escapeHTML(m.label)}`, `${m.beta ? ' <span class="map-beta">beta</span>' : ''}`, `${count}`]);
        }).join('');
    }

    const listTitle = document.getElementById('map-places-title');
    const activityCount = visible.length;
    if (!visible.some(a => a.key === selectedMapActivity)) selectedMapActivity = null;
    if (listTitle) listTitle.textContent = `Actividades · ${getCurrentMap().label} (${activityCount})`;
    const emptyActivities = SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#renderMapPage-1", []);

    document.getElementById('map-places').innerHTML = (activityCount ? '' : emptyActivities) + visible.map((a, i) => SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#fragmento-3", [`${a.key === selectedMapActivity ? 'active' : ''}`, `${i}`, `${escapeHTML(a.location || '')}`, `${a.building && !getCurrentMap().buildings[a.building]?.pending ? '' : 'is-pending'}`, `${a.building ? escapeHTML(getCurrentMap().buildings[a.building]?.name || a.building) : 'Pendiente de ubicar'}`, `${escapeHTML(getCurrentMap().buildings[a.building]?.directoryCode?.slice(-2) || a.building || '?')}`, `${escapeHTML(a.name)}`, `${escapeHTML([a.location || 'Sin lugar', a.groups?.length ? 'Grupo(s) '+a.groups.join(', ') : '', a.type, a.period].filter(Boolean).join(' · '))}`])).join('');

    renderMapCanvas(visible);
}

/**
 * Dibuja la imagen del mapa visible con sus pines y la ruta.
 * @param {Array} activities - actividades del mapa visible
 */

// GUÍA: Prepara la presentación de mapa canvas. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: activities.
function renderMapCanvas(activities) {
    const frame = document.getElementById('map-frame');
    const map = getCurrentMap();
    const selected = activities.find(a => a.key === selectedMapActivity) || null;
    const selectedBuilding = selected ? selected.building : null;
    const target = selectedBuilding ? map.buildings[selectedBuilding] : null;
    const entrance = map.entrance;

    // Ruta: entrada → puntos intermedios → edificio
    let routeSVG = '';
    if (target && !target.pending) {
        const points = [[entrance.x, entrance.y], ...(target.route || []), (target.routeEnd || [target.x, target.y])]
            .map(([x, y]) => `${x},${y}`).join(' ');
        routeSVG = SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#html-local-2", [`${points}`, `${points}`]);
    }

    // Un pin por edificio que tenga actividades en este mapa
    const buildings = [...new Set(activities.map(a => a.building).filter(b => b && map.buildings[b] && !map.buildings[b].pending))];
    const pins = buildings.map(code => {
        const b = map.buildings[code];
        const firstIndex = activities.findIndex(a => a.building === code);
        const state = !selectedBuilding ? '' : (code === selectedBuilding ? 'is-selected' : 'is-dimmed');
        return SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#fragmento-4", [`${state}`, `${b.x}`, `${b.y}`, `${firstIndex}`, `${escapeHTML(b.name)}`, `${escapeHTML(b.directoryCode?.slice(-2) || code)}`]);
    }).join('');

    let caption = activities.length ? 'Elige una actividad de la lista o un punto del mapa para ver cómo llegar.' : 'Plano de referencia. No hay destinos de actividades publicados en esta sede.';
    if (selected && target?.pending) caption = SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#html-local-3", [`${escapeHTML(target.directoryCode+' · '+target.name)}`]);
    else if (selected && target) caption = SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#html-local-4", [`${escapeHTML(selected.name+' · '+target.name)}`]);
    else if (selected) caption = SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#renderMapCanvas-1", [`${escapeHTML(selected.name)}`]);
    if (map.routeNote) caption += SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#html-local-5", [`${escapeHTML(map.routeNote)}`]);
    if (map.beta) caption += ' <span class="map-beta">Mapa beta ilustrativo</span>';

    frame.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#renderMapCanvas-2", [`${currentMapKey==='unidad' ? SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#renderMapCanvas-3", [`${controlesZoomUnidad()}`]) : ''}`, `${currentMapKey==='unidad' ? 'ud-numbered-map' : ''}`, `${escapeHTML(map.image)}`, `${escapeHTML(map.label)}`, `${routeSVG}`, `${entrance.x}`, `${entrance.y}`, `${escapeHTML(entrance.label)}`, `${pins}`, `${currentMapKey==='unidad' ? '</div></div>' : ''}`, `${caption}`]);
}

/**
 * Selecciona una actividad del mapa visible (o la deselecciona).
 * @param {number} index - Posición en la lista del mapa visible
 * @param {boolean} [fromList] - true si se eligió desde la lista: en celular
 *   se desplaza la pantalla hasta el mapa para ver la ruta.
 */

// GUÍA: Consulta o preparación de seleccionar mapa actividad. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Busca elementos: map-frame.
// Entradas: index, fromList.
function selectMapActivity(index, fromList) {
    const visible = getVisibleMapItems();
    const activity = visible[index];
    selectedMapActivity = activity && activity.key !== selectedMapActivity ? activity.key : null;
    renderMapPage();
    if (fromList && selectedMapActivity && window.innerWidth <= 860) {
        document.getElementById('map-frame').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
/* Compatibilidad con llamadas anteriores */
const selectMapPlace = selectMapActivity;

/**
 * Modo calibración: al hacer clic en el mapa muestra las coordenadas en %
 * para copiarlas a MAP_CONFIG.maps[...].buildings. Solo funciona con calibration: true.
 */

// GUÍA: Auxiliar de procesar mapa calibration click: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: map-canvas.
// Entradas: event.
function handleMapCalibrationClick(event) {
    if (!MAP_CONFIG.calibration) return;
    const rect = document.getElementById('map-canvas').getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width * 100).toFixed(1);
    const y = ((event.clientY - rect.top) / rect.height * 100).toFixed(1);
    notify(`Coordenadas del punto: x: ${x}, y: ${y}`);
}