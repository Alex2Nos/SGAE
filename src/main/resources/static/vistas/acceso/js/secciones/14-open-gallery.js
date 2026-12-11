// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/14-open-gallery.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';




// [BÁSICO] Función/método openGallery: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openGallery(name) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openGalleryView(`Galería · ${name}`, getActivityMedia(name),
        'Aún no hay fotos de eventos de esta actividad. El Departamento las publicará próximamente.');
}


// [BÁSICO] Función/método openEventGallery: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openEventGallery(eventId) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const ev = eventsState.find(e => e.id === eventId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!ev) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openGalleryView(`Galería · ${ev.title}`, { photos: ev.photos || [], albumUrl: ev.albumUrl || '' },
        'Aún no hay fotos de este evento.');
}


// [BÁSICO] Función/método openGalleryView: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openGalleryView(title, media, emptyText) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('gallery-title').textContent = title;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('gallery-grid').innerHTML = media.photos.length
        ? media.photos.map(p => SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#fragmento-1", [`${escapeHTML(p.src)}`, `${escapeHTML(p.caption || title)}`, `${p.caption ? `<figcaption>${escapeHTML(p.caption)}</figcaption>` : ''}`])).join('')
        : [1, 2, 3].map(() => '<div class="gallery-item is-empty">Foto de evento</div>').join('');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('gallery-note').textContent = media.photos.length ? '' : emptyText;

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const album = document.getElementById('gallery-album');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    album.classList.toggle('hidden', !media.albumUrl);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (media.albumUrl) album.href = media.albumUrl;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-gallery');
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let mediaEditingName = null;


// [BÁSICO] Función/método openMediaForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openMediaForm(activityId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('actividades.gestionar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = findActivity(activityId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!act) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    mediaEditingName = act.name;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const media = getActivityMedia(act.name);

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('media-form').reset();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    clearFormErrors('media-form');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('media-title').textContent = `Logo y galería · ${act.name}`;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('media-logo-preview').innerHTML = buildActivityLogo(act.name, 'lg');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('media-album').value = media.albumUrl;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('media-photo-count').textContent = media.photos.length
        ? `${media.photos.length} fotos publicadas.`
        : 'Sin fotos publicadas.';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('media-clear-photos').classList.toggle('hidden', !media.photos.length);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-media');
}


// [BÁSICO] Función/método previewMediaLogo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function previewMediaLogo(input) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const file = input.files[0];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!file) return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('media-logo-preview').innerHTML =
        SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#previewMediaLogo-1", [`${URL.createObjectURL(file)}`]);
}


// [BÁSICO] Función/método handleMediaSubmit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function handleMediaSubmit(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('actividades.gestionar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const media = getActivityMedia(mediaEditingName);

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const album = document.getElementById('media-album').value.trim();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!setFieldError('media-album', !album || /^https?:\/\/\S+$/i.test(album) ? '' : 'Escribe un enlace completo que empiece con https://')) return;

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const logoFile = document.getElementById('media-logo').files[0];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (logoFile) media.logo = URL.createObjectURL(logoFile);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const coverFile = document.getElementById('media-cover').files[0];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (coverFile) media.cover = URL.createObjectURL(coverFile);

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    [...document.getElementById('media-photos').files].forEach(file => {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        media.photos.push({ src: URL.createObjectURL(file), caption: file.name.replace(/\.[^.]+$/, '') });
    });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    media.albumUrl = album;

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    closeModal('modal-media');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Imágenes de actividad', mediaEditingName);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('✅ Logo y galería actualizados.');
}


// [BÁSICO] Función/método removeMediaLogo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function removeMediaLogo() {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    getActivityMedia(mediaEditingName).logo = null;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('media-logo').value = '';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('media-logo-preview').innerHTML = buildActivityLogo(mediaEditingName, 'lg');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
}


// [BÁSICO] Función/método clearMediaPhotos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function clearMediaPhotos() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!confirm('¿Quitar todas las fotos de esta actividad?')) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    getActivityMedia(mediaEditingName).photos = [];
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('media-photo-count').textContent = 'Sin fotos publicadas.';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('media-clear-photos').classList.add('hidden');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let currentMapKey = MAP_CONFIG.defaultMap || 'campus';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let selectedMapActivity = null;


// [BÁSICO] Función/método resolvePlace: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function resolvePlace(location) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return resolvePlaceForMap(location);
}


// [BÁSICO] Función/método getMapActivities: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getMapActivities() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const seen = new Map();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    activitiesState.forEach(act => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!act || !act.name || ['Inactivo','Cancelado','Sin grupo','Planeacion','Planeación'].includes(act.status)) return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if (!act.location || /^por confirmar$/i.test(String(act.location).trim())) return;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const place = resolvePlace(act.location);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!place.building && place.map !== 'unidad') return;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const key = JSON.stringify([act.name, act.location || '', act.type || '', act.period || '']);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!seen.has(key)) seen.set(key, { key, name:act.name, location:act.location, map:place.map, building:place.building, groups:[], type:act.type, period:act.period });
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const entry = seen.get(key);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (act.group && !entry.groups.includes(act.group)) entry.groups.push(act.group);
    });
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return [...seen.values()].sort((a,b)=>a.name.localeCompare(b.name,'es') || String(a.location||'').localeCompare(String(b.location||''),'es'));
}


// [BÁSICO] Función/método getCurrentMap: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getCurrentMap() {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return MAP_CONFIG.maps[currentMapKey] || MAP_CONFIG.maps[Object.keys(MAP_CONFIG.maps)[0]];
}


// [BÁSICO] Función/método switchMap: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function switchMap(mapKey) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!MAP_CONFIG.maps[mapKey])return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(window.SGAEPaginas?.abrir('acceso','page-map',mapKey==='campus'?'campus':'unidad-deportiva'))return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!MAP_CONFIG.maps[mapKey] || mapKey === currentMapKey) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    currentMapKey = mapKey;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    selectedMapActivity = null;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderMapPage();
}

// [BÁSICO] Función/método getVisibleMapItems: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getVisibleMapItems() {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return getMapActivities().filter(a => a.map === currentMapKey);
}

// [BÁSICO] Función/método renderMapPage: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderMapPage() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const p=window.SGAEPaginas?.sub('acceso');if(p?.action==='mapa')currentMapKey=p.id==='campus'?'campus':Object.keys(MAP_CONFIG.maps).find(k=>k!=='campus')||'campus';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('map-institution').textContent = MAP_CONFIG.institution;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('map-address').textContent = getCurrentMap().address || MAP_CONFIG.address;

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const directions = document.getElementById('map-directions');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    directions.classList.toggle('hidden', !MAP_CONFIG.directionsUrl);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (MAP_CONFIG.directionsUrl) directions.href = MAP_CONFIG.directionsUrl;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const all = getMapActivities();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const visible = getVisibleMapItems();

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tabs = document.getElementById('map-tabs');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (tabs) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        tabs.innerHTML = Object.entries(MAP_CONFIG.maps).map(([key, m]) => {
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const count = all.filter(a => a.map === key).length;
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#fragmento-2", [`${key === currentMapKey ? 'active' : ''}`, `${key}`, `${escapeHTML(m.label)}`, `${m.beta ? ' <span class="map-beta">beta</span>' : ''}`, `${count}`]);
        }).join('');
    }

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const listTitle = document.getElementById('map-places-title');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const activityCount = visible.length;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!visible.some(a => a.key === selectedMapActivity)) selectedMapActivity = null;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (listTitle) listTitle.textContent = `Actividades · ${getCurrentMap().label} (${activityCount})`;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const emptyActivities = SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#renderMapPage-1", []);

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('map-places').innerHTML = (activityCount ? '' : emptyActivities) + visible.map((a, i) => SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#fragmento-3", [`${a.key === selectedMapActivity ? 'active' : ''}`, `${i}`, `${escapeHTML(a.location || '')}`, `${a.building && !getCurrentMap().buildings[a.building]?.pending ? '' : 'is-pending'}`, `${a.building ? escapeHTML(getCurrentMap().buildings[a.building]?.name || a.building) : 'Pendiente de ubicar'}`, `${escapeHTML(getCurrentMap().buildings[a.building]?.directoryCode?.slice(-2) || a.building || '?')}`, `${escapeHTML(a.name)}`, `${escapeHTML([a.location || 'Sin lugar', a.groups?.length ? 'Grupo(s) '+a.groups.join(', ') : '', a.type, a.period].filter(Boolean).join(' · '))}`])).join('');

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderMapCanvas(visible);
}


// [BÁSICO] Función/método renderMapCanvas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderMapCanvas(activities) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const frame = document.getElementById('map-frame');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const map = getCurrentMap();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const selected = activities.find(a => a.key === selectedMapActivity) || null;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const selectedBuilding = selected ? selected.building : null;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const target = selectedBuilding ? map.buildings[selectedBuilding] : null;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const entrance = map.entrance;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let routeSVG = '';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (target && !target.pending) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const points = [[entrance.x, entrance.y], ...(target.route || []), (target.routeEnd || [target.x, target.y])]
            .map(([x, y]) => `${x},${y}`).join(' ');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        routeSVG = `
            <polyline class="map-route-casing" points="${points}" vector-effect="non-scaling-stroke"/>
            <polyline class="map-route" points="${points}" vector-effect="non-scaling-stroke"/>`;
    }

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const buildings = [...new Set(activities.map(a => a.building).filter(b => b && map.buildings[b] && !map.buildings[b].pending))];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const pins = buildings.map(code => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const b = map.buildings[code];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const firstIndex = activities.findIndex(a => a.building === code);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const state = !selectedBuilding ? '' : (code === selectedBuilding ? 'is-selected' : 'is-dimmed');
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#fragmento-4", [`${state}`, `${b.x}`, `${b.y}`, `${firstIndex}`, `${escapeHTML(b.name)}`, `${escapeHTML(b.directoryCode?.slice(-2) || code)}`]);
    }).join('');

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let caption = activities.length ? 'Elige una actividad de la lista o un punto del mapa para ver cómo llegar.' : 'Plano de referencia. No hay destinos de actividades publicados en esta sede.';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (selected && target?.pending) caption = `<strong>${escapeHTML(target.directoryCode+' · '+target.name)}:</strong> ubicación pendiente de confirmar. Consulta al Departamento antes de desplazarte; no se genera una ruta.`;
    else if (selected && target) caption = `<strong>Ruta a:</strong> ${escapeHTML(selected.name+' · '+target.name)}`;
    else if (selected) caption = SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#renderMapCanvas-1", [`${escapeHTML(selected.name)}`]);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (map.routeNote) caption += ` <br><small>${escapeHTML(map.routeNote)}</small>`;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (map.beta) caption += ' <span class="map-beta">Mapa beta ilustrativo</span>';

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    frame.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#renderMapCanvas-2", [`${currentMapKey==='unidad' ? SGAEVistaHTML.render("vistas/acceso/secciones/14-open-gallery#renderMapCanvas-3", [`${controlesZoomUnidad()}`]) : ''}`, `${currentMapKey==='unidad' ? 'ud-numbered-map' : ''}`, `${escapeHTML(map.image)}`, `${escapeHTML(map.label)}`, `${routeSVG}`, `${entrance.x}`, `${entrance.y}`, `${escapeHTML(entrance.label)}`, `${pins}`, `${currentMapKey==='unidad' ? '</div></div>' : ''}`, `${caption}`]);
}


// [BÁSICO] Función/método selectMapActivity: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function selectMapActivity(index, fromList) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const visible = getVisibleMapItems();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const activity = visible[index];
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    selectedMapActivity = activity && activity.key !== selectedMapActivity ? activity.key : null;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderMapPage();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (fromList && selectedMapActivity && window.innerWidth <= 860) {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('map-frame').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const selectMapPlace = selectMapActivity;


// [BÁSICO] Función/método handleMapCalibrationClick: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function handleMapCalibrationClick(event) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!MAP_CONFIG.calibration) return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rect = document.getElementById('map-canvas').getBoundingClientRect();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const x = ((event.clientX - rect.left) / rect.width * 100).toFixed(1);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const y = ((event.clientY - rect.top) / rect.height * 100).toFixed(1);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(`Coordenadas del punto: x: ${x}, y: ${y}`);
}