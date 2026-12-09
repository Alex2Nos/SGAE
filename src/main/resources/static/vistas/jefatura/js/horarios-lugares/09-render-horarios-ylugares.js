/*
 * GUÍA SGCC UI13.39 | Presenta horarios y lugares de grupos, filtros y administración de programación; también contiene auxiliares de formularios para sedes y otros campos. Conservar la relación con el grupo y las peticiones de programación.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/horarios-lugares/09-render-horarios-ylugares.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: limitarConstanciasElegibles, configurarCamposVestuario, actualizar, configurarMunicipiosINEGI, pintarLocalidades, cargarLocalidades, cargar, configurarLugarInternoExterno, mostrar.
 * Segmentos API: /api/jefe/geografia/localidades, /api/jefe/geografia/municipios, /api/jefe/datos/grupos, /api/jefe/datos/actividades, /api/jefe/datos/lugares.
 */

/* SGCC V20.30.6 | Hallazgos: H02 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */



'use strict';

/** Constancia nueva: solo estudiantes y actividades que ya cumplen 2 semestres acreditados y no tienen una activa. */

// GUÍA: Auxiliar de limitar constancias elegibles: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Busca elementos: .field.
// Entradas: preset={}.
async function limitarConstanciasElegibles(preset={}){
 const est=el('edit-id_estudiante'),act=el('edit-id_actividad');if(!est||!act)return;
 est.disabled=true;act.disabled=true;const guardar=el('submit-editor');if(guardar)guardar.disabled=true;
 const nota=document.createElement('p');nota.className='hint';
 nota.textContent='La generación de créditos y constancias se gestiona en Seguimiento de créditos y Secretaría. Esta pantalla solo permite consultar registros existentes.';
 est.closest('.field')?.appendChild(nota);
}
/** Vestuario: baile, región, género del conjunto y piezas; ajedrez: tipo de tablero. */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > INVENTARIO > Inventario / Artículos [inventario] | configurarCamposVestuario
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de configurar campos vestuario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Conecta eventos del navegador con acciones. Busca elementos: .field.
function configurarCamposVestuario(){
 const tipo=el('edit-tipo_articulo');if(!tipo)return;
 const grupos={
  'Vestuario de danza':['tipo_baile','estilo_vestuario','tipo_conjunto','numero_piezas'],
  'Tablero de ajedrez':['tipo_tablero'],
  'Otro':['detalle_variante','tipo_otro']
 };
 const dependientes=['tipo_baile','estilo_vestuario','tipo_conjunto','numero_piezas','piezas_otro_detalle','tipo_tablero','tipo_otro'];
 const opcionales=['tipo_otro'];
 // GUÍA: Operación de actualizar. Revisar sus entradas y las comprobaciones que preceden a la operación.
 // Busca elementos: .field.
 const   
actualizar=()=>{
  const activos=grupos[tipo.value]||[];
  dependientes.forEach(nombre=>{
   const input=el('edit-'+nombre);if(!input)return;
   const mostrar=activos.includes(nombre) || (nombre==='piezas_otro_detalle'&&tipo.value==='Vestuario de danza'&&el('edit-tipo_conjunto')?.value==='Otro');
   const contenedor=input.closest('.field');
   if(contenedor)contenedor.classList.toggle('hidden',!mostrar);
   input.disabled=!mostrar;input.required=mostrar&&!opcionales.includes(nombre);
   // «Otro» en un catálogo: aparece el campo para escribirlo.
   const especifica=document.querySelector(`[data-especifica="${nombre}"]`);
   if(especifica){
    const ver=mostrar&&input.value==='Otro';const txt=el(`edit-${nombre}_texto`);
    especifica.classList.toggle('hidden',!ver);txt.disabled=!ver;txt.required=ver;
   }
  });
 };
 tipo.addEventListener('change',actualizar);
 ['tipo_baile','estilo_vestuario','tipo_tablero','tipo_conjunto'].forEach(n=>el('edit-'+n)?.addEventListener('change',actualizar));
 actualizar();
}
/** Consulta opcional al INEGI: si no hay Internet, permite seguir capturando. */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Lugares externos [planteles] | configurarMunicipiosINEGI
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de configurar municipios inegi: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Conecta eventos del navegador con acciones. Segmentos o rutas API: /api/jefe/geografia/localidades, /api/jefe/geografia/municipios.
function configurarMunicipiosINEGI(){
 const estado=el('edit-entidad_federativa'),municipio=el('edit-municipio');if(!estado||!municipio)return;
 const lista=document.createElement('datalist');lista.id='sgcc-inegi-municipios';
 municipio.setAttribute('list',lista.id);municipio.closest('.field')?.appendChild(lista);
 // SGCC V20.26: el directorio INEGI devuelve municipio (nombre + cve_mun);
 // al escoger uno se ofrece el catálogo de localidades de ese municipio.
 const localidad=el('edit-localidad');
 const listaLocalidades=document.createElement('datalist');listaLocalidades.id='sgcc-inegi-localidades';
 if(localidad){localidad.setAttribute('list',listaLocalidades.id);localidad.closest('.field')?.appendChild(listaLocalidades);}
 // SGCC V20.26: guardar TODAS las localidades devueltas por INEGI en memoria
 // y mostrar como máximo 150 sugerencias coincidentes para no congelar la página.
 // Esto NO restringe la captura: se permite escribir cualquier ciudad/localidad.
 let codigosMunicipio=new Map(),localidadesDisponibles=[],revisionLocalidades=0;
 // GUÍA: Prepara la presentación de localidades. Los cambios visuales deben respetar identificadores y datos recibidos.
 const pintarLocalidades=()=>{
  listaLocalidades.replaceChildren();
  if(!localidad)return;
  const texto=localidad.value.trim().toLocaleLowerCase('es');
  let mostradas=0;
  for(const nombre of localidadesDisponibles){
   if(texto && !nombre.toLocaleLowerCase('es').includes(texto))continue;
   const opt=document.createElement('option');opt.value=nombre;
   listaLocalidades.appendChild(opt);
   if(++mostradas>=150)break;
  }
 };
 if(localidad)localidad.addEventListener('input',pintarLocalidades);
 // GUÍA: Consulta o preparación de cargar localidades. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/geografia/localidades.
 const cargarLocalidades=async()=>{
  if(!localidad)return;
  const n=++revisionLocalidades;
  localidadesDisponibles=[];listaLocalidades.replaceChildren();
  const clave=codigosMunicipio.get(municipio.value.trim().toLocaleLowerCase('es'));
  if(!clave||!estado.value)return;
  try{
   const rsp=await api('/api/jefe/geografia/localidades?estado='+encodeURIComponent(estado.value)+'&municipioClave='+encodeURIComponent(clave));
   if(n!==revisionLocalidades)return;
   const datos=Array.isArray(rsp?.datos)?rsp.datos:[];
   localidadesDisponibles=[...new Set(datos.map(x=>String(x.nomgeo||'').trim().slice(0,100)).filter(Boolean))];
   pintarLocalidades();
  }catch(_){ /* La ciudad/localidad se puede capturar manualmente; no se inventan entradas. */ }
 };
 municipio.addEventListener('change',()=>{if(localidad)localidad.value='';cargarLocalidades();});
 const ayuda=document.createElement('p');ayuda.className='hint';
 ayuda.textContent='Puedes elegir un municipio oficial sugerido por INEGI. Si no hay conexión, escríbelo manualmente.';
 municipio.closest('.field')?.appendChild(ayuda);
 let revision=0;
 // GUÍA: Consulta o preparación de cargar. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/geografia/municipios.
 const   
cargar=async()=>{
  const n=++revision;lista.replaceChildren();codigosMunicipio.clear();localidadesDisponibles=[];listaLocalidades.replaceChildren();++revisionLocalidades;
  if(!estado.value||el('edit-ambito_espacio')?.value==='Interno')return;
  ayuda.textContent='Consultando municipios oficiales del INEGI…';
  try{
   const respuesta=await api('/api/jefe/geografia/municipios?estado='+encodeURIComponent(estado.value));
   if(n!==revision)return;
   const entradas=Array.isArray(respuesta?.datos)?respuesta.datos:[];
   for(const m of entradas){if(!m.nomgeo)continue;
    const opcion=document.createElement('option');opcion.value=String(m.nomgeo).slice(0,100);lista.appendChild(opcion);
    if(m.cve_mun)codigosMunicipio.set(String(m.nomgeo).trim().toLocaleLowerCase('es'),String(m.cve_mun).padStart(3,'0'));}
   ayuda.textContent=entradas.length?`INEGI: ${entradas.length} municipios disponibles. Selecciona o escribe el correspondiente.`:
     'INEGI no entregó municipios. Puedes escribirlo manualmente.';
  }catch(_){if(n===revision)ayuda.textContent='Sin conexión al INEGI. Escribe el municipio manualmente y verifica su nombre.';}
 };
 estado.addEventListener('change',()=>{municipio.value='';if(localidad)localidad.value='';cargar();});
 el('edit-ambito_espacio')?.addEventListener('change',cargar);
 if(estado.value)cargar().then(()=>{if(localidad?.value)cargarLocalidades();});
}
/** V20.9: separación de sedes, sin dibujar rutas internas para ubicaciones externas. */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Lugares internos [lugares] | configurarLugarInternoExterno
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de configurar lugar interno externo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function configurarLugarInternoExterno(){
 const ambito=el('edit-ambito_espacio');if(!ambito)return;
 const plantel=el('edit-id_plantel_destino');
 const externos=['id_plantel_destino','entidad_federativa','municipio','localidad','institucion','direccion_externa','enlace_mapa'];
 // GUÍA: Prepara la presentación de mostrar. Los cambios visuales deben respetar identificadores y datos recibidos.
 // Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
 const   
mostrar=()=>{
  const externo=ambito.value==='Externo';
  externos.forEach(c=>{
   const e=el('edit-'+c);if(!e)return;
   e.disabled=!externo;
   e.closest('.field')?.classList.toggle('hidden',!externo);
   if(['entidad_federativa','municipio','institucion'].includes(c))e.required=externo;
  });
  const mapa=el('edit-map-point');
  const tipoMapa=el('edit-map-type');
  if(tipoMapa)tipoMapa.disabled=externo;
  el('edit-map-buttons')?.sgccActualizarSede?.();
  if(mapa){mapa.disabled=externo||!!(tipoMapa&&!tipoMapa.value);mapa.closest('.field')?.classList.toggle('hidden',externo);}
  const preview=el('mapa-lugar-form');if(preview&&externo)preview.innerHTML=SGCCVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#mostrar-1", []);
  // UI13.9: conservar el selector interactivo al abrir o cambiar el ámbito del lugar.
  else if(preview?.sgccActualizarSelector)preview.sgccActualizarSelector();
  else if(preview&&window.SGCCMapa)preview.innerHTML=SGCCMapa.html(el('edit-nombre_lugar')?.value||'');
 };
 plantel?.addEventListener('change',()=>{
  const d=(state.refCache.planteles||[]).find(p=>String(p.id)===plantel.value);
  if(d){el('edit-entidad_federativa').value=d.entidad_federativa||'';
   el('edit-municipio').value=d.municipio||'';if(el('edit-localidad'))el('edit-localidad').value=d.localidad||'';el('edit-institucion').value=d.nombre_plantel||'';}
 });
 el('edit-enlace_mapa')?.addEventListener('change',e=>{
  const url=e.target.value.trim();
  const valido=!url||/^https:\/\/(?:maps\.google\.com|maps\.app\.goo\.gl|(?:www\.)?openstreetmap\.org|(?:www\.)?google\.com\/maps)(?:[/?#]|$)/i.test(url);
  e.target.setCustomValidity(valido?'':'Usa un enlace HTTPS de Google Maps u OpenStreetMap.');
 });
 ambito.addEventListener('change',mostrar);mostrar();
}
/** Apartado independiente: se editan exclusivamente horario y lugar de cada actividad. */

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderHorariosYLugares()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/horarios-lugares/09-render-horarios-ylugares.js
 * MENÚ: jefatura -> «Horarios y lugares» (clave horarios-lugares). ubicaciones/horarios; selector de lugares en misma sección y grupos-horarios.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// UI5: un solo panel de programación, organizado por tipo, categoría, actividad y grupo.
/* UI13.17 | Edita filtros y cabecera en pestanas/horarios-lugares/listado.html; ajuste en ajuste.html; estilos en css/horarios-lugares.css. La tabla de resultados aún se genera en pintar(). */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Horarios y lugares [horarios-lugares] | renderHorariosYLugares
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | JEFATURA > OFERTA > HORARIOS Y LUGARES. Filtros y cuerpo en pestanas/horarios-lugares/listado.html; las secciones y filas se generan en pintar(). Estilos en css/horarios-lugares.css. El horario habitual se administra en grupos; esta pantalla permite ajustes de programación. */
// GUÍA: Carga y presenta los grupos y su programación, con filtros de periodo, tipo y categoría; enlaza el lugar y la administración de horarios.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderHorariosYLugares(){
 setHeading('Horarios y lugares','Oferta de actividades','Horarios habituales y lugares por tipo y categoría. Administra ajustes de sesiones sin modificar el historial.');
 const [grupos,actividades,lugares,categorias,periodos]=await Promise.all([
  api('/api/jefe/datos/grupos'),api('/api/jefe/datos/actividades'),api('/api/jefe/datos/lugares'),api('/api/jefe/datos/categorias'),api('/api/jefe/datos/periodos')]);
 if(state.page!=='horarios-lugares')return;
 const porActividad=new Map(actividades.map(a=>[String(a.id),a]));
 const porLugar=new Map(lugares.map(l=>[String(l.id),l]));
 const cats=new Map(categorias.map(c=>[String(c.id),c.nombre_categoria]));
 const porPeriodo=new Map(periodos.map(p=>[String(p.id),p.nombre_periodo]));
 // GUÍA: Auxiliar de nombre: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: g.
 const nombre=g=>porActividad.get(String(g.id_actividad))?.nombre_actividad||'Sin actividad';
 // GUÍA: Auxiliar de categoria: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: g.
 const categoria=g=>cats.get(String(porActividad.get(String(g.id_actividad))?.id_categoria))||'Sin categoría';
 const tipoDe=g=>g.tipo_grupo||'Tipo por revisar';
 // GUÍA: Auxiliar de docente: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: g.
 const docente=g=>String(g.docente_texto||'').trim()||'Docente por asignar';
 // GUÍA: Auxiliar de periodo de: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: g.
 const periodoDe=g=>porPeriodo.get(String(g.id_periodo))||'Sin periodo';
 const lugarDe=g=>porLugar.get(String(g.id_lugar));
 // GUÍA: Auxiliar de nombre lugar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: g.
 const nombreLugar=g=>{const l=lugarDe(g);return l?(typeof stripLocationTag==='function'?stripLocationTag(l.nombre_lugar):l.nombre_lugar):'Sin lugar asignado';};
 const ordenCategoria=['Deportiva','Deportes','Cultural','Cívica','Académica'];
 // GUÍA: Auxiliar de prioridad: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: c.
 const prioridad=c=>ordenCategoria.includes(c)?ordenCategoria.indexOf(c):ordenCategoria.length;
 const tipos=['Extraescolar','Selectivo',...new Set(grupos.map(tipoDe).filter(t=>!['Extraescolar','Selectivo'].includes(t)))];
 const categoriasOrdenadas=[...new Set(grupos.map(categoria))].sort((a,b)=>prioridad(a)-prioridad(b)||a.localeCompare(b,'es'));
 // GUÍA: Auxiliar de normalizar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: v.
 const normalizar=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
 const host=el('page-body');
 const [categoriaHTML,filaHTML]=await Promise.all(['categoria','fila'].map(n=>SGCCPlantillas.cargar('grupos/'+n)));
 const html=await SGCCPlantillas.renderPortal('jefatura','horarios-lugares/listado',{opciones_periodo:'<option value="">Todos los periodos</option>'+periodos.map(p=>`<option value="${Number(p.id)}">${escapeH(p.nombre_periodo)}</option>`).join('')});
 if(state.page!=='horarios-lugares')return;
 host.innerHTML=html;
 el('prog-periodo').value=String(periodos.find(p=>p.periodo_actual===true||p.periodo_actual===1)?.id||periodos[0]?.id||'');
 el('prog-cats').insertAdjacentHTML('beforeend',categoriasOrdenadas.map(c=>`<option value="${escapeH(c)}">${escapeH(c)}</option>`).join(''));
 el('prog-tipos').insertAdjacentHTML('beforeend',tipos.slice(2).map(t=>`<option value="${escapeH(t)}">${escapeH(t)}</option>`).join(''));
 let visibles=[];
 // GUÍA: Prepara la presentación de pintar. Los cambios visuales deben respetar identificadores y datos recibidos.
 // Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
 function pintar(){
  const periodo=el('prog-periodo').value,tipo=el('prog-tipos').value,cat=el('prog-cats').value,q=normalizar(el('prog-buscar').value).trim();
  const base=grupos.filter(g=>!periodo||String(g.id_periodo)===periodo);
  visibles=base.filter(g=>(!tipo||tipoDe(g)===tipo)&&(!cat||categoria(g)===cat)&&normalizar([nombre(g),g.nombre_grupo,docente(g),nombreLugar(g),periodoDe(g),tipoDe(g),categoria(g),g.horario_texto,g.estado_grupo].join(' ')).includes(q)).sort((a,b)=>nombre(a).localeCompare(nombre(b),'es')||String(a.nombre_grupo).localeCompare(String(b.nombre_grupo),'es',{numeric:true}));
  el('prog-contador').textContent=`${visibles.length} de ${base.length} grupos`;
  // UI13.33: reutilizar la fila real de Grupos y cupos. Solo cambia el detalle:
  // lugar en vez de ocupación, y las acciones propias de programación.
  // GUÍA: Auxiliar de fila: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: rellenar, render, insignia, estatus.
  // Entradas: g.
  const fila=g=>SGCCPlantillas.rellenar(filaHTML,{
   buscar:escapeH(normalizar([nombre(g),g.nombre_grupo,docente(g),nombreLugar(g)].join(' '))),id:Number(g.id),
   nombre:escapeH(g.nombre_grupo),actividad:escapeH(nombre(g)),tipo:escapeH(tipoDe(g)),periodo:escapeH(periodoDe(g)),
   docente:escapeH(docente(g)),horario:String(g.horario_texto||'Sin horario habitual').split(';').map(h=>`<span class="ui6-dato">${escapeH(h.trim())}</span>`).join(''),
   detalle:lugarDe(g)&&window.SGCCMapa?SGCCVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#fila-1", [`${Number(g.id)}`, `${SGCCMapa.insignia(lugarDe(g))}`, `${escapeH(nombreLugar(g))}`]):escapeH(nombreLugar(g)),
   estado:SGCCIconos.estatus(g.estado_grupo||'Sin estatus'),
   acciones:'<button type="button" class="btn btn-line" data-programa-grupo="'+Number(g.id)+'" title="Administrar programación e historial">Administrar</button>'
  });
  const secciones=tipos.filter(t=>!tipo||t===tipo).map(t=>{
   const porTipo=visibles.filter(g=>tipoDe(g)===t);
   const titulo=t==='Extraescolar'?'Extraescolares':t==='Selectivo'?'Selectivos':t;
   const contenido=categoriasOrdenadas.map(c=>{
    const filas=porTipo.filter(g=>categoria(g)===c);if(!filas.length)return '';
    return SGCCPlantillas.rellenar(categoriaHTML,{categoria:escapeH(c),tipo:escapeH(t),cantidad:filas.length,filas:filas.map(fila).join(''),columna_detalle:'Lugar'});
   }).join('');
   if(!contenido&&(q||cat))return '';
   return SGCCVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#fragmento-1", [`${escapeH(t)}`, `${escapeH(titulo)}`, `${porTipo.length}`, `${contenido||SGCCVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#fragmento-2", [])}`]);
  }).join('');
  el('prog-lista').innerHTML=secciones||SGCCVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#pintar-1", []);
  host.querySelectorAll('[data-programa-grupo]').forEach(b=>b.onclick=()=>abrirProgramacion(grupos.find(g=>String(g.id)===b.dataset.programaGrupo),nombre,lugares).catch(e=>notify(e.message,true)));
  host.querySelectorAll('[data-programa-mapa]').forEach(b=>b.onclick=()=>{const g=grupos.find(g=>String(g.id)===b.dataset.programaMapa);if(g&&lugarDe(g))SGCCMapa.abrir(lugarDe(g));});
 }
 const f=window.SGCCPaginas?.filtro('jefatura','horarios-lugares')||{};window.SGCCPaginas?.seleccionar(el('prog-tipos'),f.tipo);window.SGCCPaginas?.seleccionar(el('prog-cats'),f.cat);
 const q=window.SGCCPaginas?.parametros();if(q?.has('periodo')&&[...el('prog-periodo').options].some(o=>o.value===q.get('periodo')))el('prog-periodo').value=q.get('periodo');
 // GUÍA: Auxiliar de cambiar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 const cambiar=()=>window.SGCCPaginas?.filtrar('jefatura','horarios-lugares',el('prog-cats').value,el('prog-tipos').value,{periodo:el('prog-periodo').value})||pintar();el('prog-periodo').onchange=pintar;el('prog-tipos').onchange=cambiar;el('prog-cats').onchange=cambiar;el('prog-buscar').oninput=pintar;pintar();
 button('Registrar lugar','line',async()=>{if(window.SGCCPaginas?.cambio('jefatura','lugares',{nuevo:'1'}))return;await navigate('lugares');await openForm('lugares');});
 button('Actualizar','line',()=>navigate('horarios-lugares'));
 button('Exportar Excel','line',()=>downloadXLSX(visibles.map(g=>({actividad:nombre(g),grupo:g.nombre_grupo,docente:docente(g),horario:g.horario_texto,lugar:nombreLugar(g),periodo:periodoDe(g),tipo:tipoDe(g),categoria:categoria(g),estado:g.estado_grupo})),[['actividad','Actividad'],['grupo','Grupo'],['docente','Docente'],['horario','Horario habitual'],['lugar','Lugar'],['periodo','Periodo'],['tipo','Tipo'],['categoria','Categoría'],['estado','Estatus']].map(([name,label])=>({name,label})),'sgcc_horarios'));
 button('Ver planteles','line',()=>navigate('planteles'));
}
// UI5: el formulario envía solo el ajuste. La validación definitiva y los avisos se generan en Java.
let secuenciaDialogoProgramacion=0;
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Horarios y lugares [horarios-lugares] | abrirProgramacion
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | SUBVISTA: diálogo de ajustes temporales. Editar etiquetas y orden en pestanas/horarios-lugares/ajuste.html; configurar() decide campos visibles y historial() llena #prog-historial. Conservar reglas, fechas, motivo y llamadas API. */
// GUÍA: Abre la administración de la programación de un grupo; conserva su identificador al consultar o aplicar ajustes.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: g, nombre, lugares.
async function abrirProgramacion(g,nombre,lugares){
 if(!g)return;
 if(window.SGCCPaginas?.abrir('jefatura','horarios-lugares','administrar',{id:String(g.id),periodo:String(g.id_periodo||'')}))return;
 const solicitud=++secuenciaDialogoProgramacion;
 let dlg=document.getElementById('programacion-ui5-dialog');
 if(!dlg){dlg=document.createElement('dialog');dlg.id='programacion-ui5-dialog';dlg.className='reporte-modal programa-dialog';document.body.appendChild(dlg);}
 const fecha=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Cancun',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const activos=lugares.filter(l=>(l.lugar_activo===true||l.lugar_activo===1)&&(!l.ambito_espacio||l.ambito_espacio==='Interno'));
 const max=g.tipo_grupo==='Selectivo'?'23:00':'22:00';
 let htmlAjuste;
 try{htmlAjuste=await SGCCPlantillas.renderPortal('jefatura','horarios-lugares/ajuste',{actividad:escapeH(nombre(g)), grupo:escapeH(g.nombre_grupo), horario:escapeH(g.horario_texto||'Sin horario'), tipo:escapeH(g.tipo_grupo), fecha:fecha, hora_maxima:max, opciones_lugar:activos.map(l=>`<option value="${Number(l.id)}">${escapeH(l.nombre_lugar)}</option>`).join('')});}catch(e){if(state.page==='horarios-lugares'&&solicitud===secuenciaDialogoProgramacion)notify(e.message,true);return;}
 if(state.page!=='horarios-lugares'||solicitud!==secuenciaDialogoProgramacion)return;
 dlg.innerHTML=htmlAjuste;
 const form=dlg.querySelector('form'),modo=dlg.querySelector('#prog-modo');
 // GUÍA: Auxiliar de configurar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: #, input,select, #prog-explica.
 function configurar(){const m=modo.value;for(const [id,visible] of [['prog-hasta-campo',m==='RANGO'],['prog-destino-campo',m==='SESION'],['prog-horas',!['SUSPENDER','RESTAURAR'].includes(m)]]){const cont=dlg.querySelector('#'+id);cont.hidden=!visible;cont.querySelectorAll('input,select').forEach(c=>c.disabled=!visible);}
 form.elements.hasta.required=m==='RANGO';dlg.querySelector('#prog-explica').textContent=m==='RANGO'||m==='PERMANENTE'?'Se modifican las sesiones del mismo día de la semana que la fecha seleccionada; los otros días se conservan.':m==='REPOSICION'?'Elige un día sin otra sesión de este grupo.':m==='RESTAURAR'?'Revierte solo el ajuste de esa fecha. Si trasladó una sesión, revisa también la otra fecha.':m==='SUSPENDER'?'No se registrarán faltas de esta sesión.':'Si dejas vacía la nueva fecha, solo se cambia la hora o el lugar.';}
 modo.onchange=configurar;configurar();
 dlg.querySelector('#prog-cerrar').onclick=()=>{dlg.close();window.SGCCPaginas?.volver('jefatura');};dlg.querySelector('#prog-habitual').onclick=()=>{dlg.close();openForm('grupos',Number(g.id));};
 // GUÍA: Auxiliar de historial: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
 async function historial(){try{const h=await api(`/api/jefe/programacion/${Number(g.id)}`);if(!dlg.open)return;dlg.querySelector('#prog-historial').innerHTML=h.map(a=>SGCCVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#fragmento-3", [`${escapeH(a.fecha)}`, `${escapeH(a.tipo==='HABITUAL'?'Restaurada':a.tipo==='SUSPENDIDA'?'Suspendida':a.inicio+'–'+a.fin)}`, `${a.vigente?'Vigente':'Sustituida'}`, `${escapeH(a.horario_anterior||'—')}`, `${escapeH(a.nombre_lugar||'')}`, `${escapeH(a.motivo)}`, `${escapeH(a.actor)}`, `${escapeH(a.fecha_registro)}`])).join('')||'<p class="hint">Sin ajustes registrados.</p>';}catch(e){dlg.querySelector('#prog-historial').textContent=e.message;}}
 form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector('[type=submit]');btn.disabled=true;const err=dlg.querySelector('#prog-error');err.textContent='';try{const data=Object.fromEntries(new FormData(form));data.lugar=data.lugar?Number(data.lugar):null;const r=await api(`/api/jefe/programacion/${Number(g.id)}`,{method:'POST',body:JSON.stringify(data)});err.textContent=`${r.mensaje} ${r.sesiones} fecha(s), ${r.avisos} aviso(s).`;notify(r.mensaje);await historial();}catch(x){err.textContent=x.message;}finally{btn.disabled=false;}};
 if(!window.SGCCPaginas?.dialogo('jefatura',dlg))dlg.showModal();await historial();
}

// GUÍA: Auxiliar de estudiante card HTML for: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: s.
function studentCardHTMLFor(s){
 return SGCCVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#studentCardHTMLFor-1", [`${escapeH(s.numero_control||'')}`, `${escapeH(s.nombreLegalEstudiante||'')}`, `${escapeH(s.primerApellidoLegalEstudiante||'')}`, `${escapeH(s.segundoApellidoLegalEstudiante||'')}`, `${s.situacion_registro?`<span>${escapeH(s.situacion_registro)}</span>`:''}`, `${s.correoEstudiante?`<span>${escapeH(s.correoEstudiante)}</span>`:''}`]);
}