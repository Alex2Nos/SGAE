/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Jefatura: mostrar home. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/inicio-y-navegacion/02-render-home.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderHome, archiveReport, renderView, abrirImpresionPorSecciones, cargar, renderListasView, invSeccion, invDetalle, invActivo.
 * Segmentos API: /api/jefe/resumen, /api/jefe/datos/reportes, /api/jefe/vistas.
 */




'use strict';


/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderHome()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/inicio-y-navegacion/02-render-home.js
 * MENÚ: jefatura -> «Inicio» (clave inicio). inicio / indicadores.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > SUPERVISIÓN > Inicio [inicio] | renderHome
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de home. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderHome(){
 setHeading('Supervisión del departamento','Resumen general','Indicadores del departamento para el periodo actual.');
 let d=await api('/api/jefe/resumen');
 el('page-body').innerHTML=metrics([['Estudiantes activos',d.alumnos??'No disponible'],['Grupos habilitados',d.grupos??'No disponible'],['Inscripciones del periodo',d.inscripciones??'No disponible'],['Pendientes de revisión',d.pendientes??'No disponible'],['Constancias históricas no canceladas',d.constancias??'No disponible'],['Eventos vigentes',d.eventos??'No disponible'],...(state.inventarioHabilitado?[['Artículos activos',d.articulos??'No disponible']]:[]),['Periodos activos',d.periodos??'No disponible'],['Padrón acumulado',d.padron??'No disponible'],['Padrón con activación',d.padronActivado??'No disponible'],['Primer crédito validado',d.primerCredito??'No disponible'],['Segundo crédito validado',d.segundoCredito??'No disponible']])+
  SGCCVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#renderHome-1", [`${(d.periodoActual||[]).length?d.periodoActual.map(x=>escapeH(x.nombre_periodo)).join(', '):'Sin periodo actual disponible.'}`])+
  ((d.errores||[]).length?SGCCVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#renderHome-2", [`${d.errores.map(x=>`<li><strong>${escapeH(x.modulo)}</strong>: ${escapeH(x.detalle)}</li>`).join('')}`]):'');
 if(el('resumen-diagnostico'))el('resumen-diagnostico').onclick=()=>navigate('diagnostico');
 button('Actualizar indicadores','line',()=>navigate('inicio'));
}

// GUÍA: Auxiliar de archive reporte: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/datos/reportes.
// Entradas: d, rows.
async function archiveReport(d,rows){
 if(!confirm('¿Guardar un corte de este reporte?'))return;
 try{
  const now=new Date();const folio='SGCC-'+now.toISOString().replace(/[-:.TZ]/g,'').slice(0,14)+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
  await api('/api/jefe/datos/reportes',{method:'POST',body:JSON.stringify({folio,tipo_reporte:'Seguimiento del Departamento',contenido_json:JSON.stringify({fecha:now.toISOString(),indicadores:d,filas:rows}),estado_reporte:'Vigente'})});
  notify('Reporte archivado con folio '+folio);
 }catch(e){notify(e.message,true);}
}

/* SGCC V20.24 | PUNTO EXACTO PARA EDITAR: Vista lista por estudiante/grupo: títulos desde VIEWS de jefe.js; si el usuario pide cambiar «Listas de estudiantes», revisar VIEWS + renderListasView. */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > ESTUDIANTES > Listas de estudiantes [listas] | renderView
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de view. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: key.
async function renderView(key){
 if(key==='listas'||key==='porgrupo'){await renderListasView(key);return;}
 const v=VIEWS[key];setHeading(v.title,v.subtitle,v.description);
 const rows=await api('/api/jefe/vistas/'+key);state.rows=rows;
 const cols=columns(rows,[],key);state.cols=cols;state.displayRows=rows;
 el('page-body').innerHTML=SGCCVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#renderView-1", [`${escapeH(v.title)}`, `${rows.length}`, `${tableHTML(rows,cols,key)}`]);
 el('search-rows').addEventListener('input',e=>filter(e.target.value,cols,key));
 button('Descargar Excel (.xlsx)','primary',()=>downloadXLSX(state.displayRows,cols,'sgcc_'+key));
 button('Descargar CSV','line',()=>downloadCSV(state.displayRows,cols,'sgcc_'+key));
 button('Imprimir','line',()=>window.print());
 button('Actualizar','line',()=>navigate(key));
 if(key==='revisiones')button('Registrar dictamen','primary',()=>navigate('validaciones'));
}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > ESTUDIANTES > Listas de estudiantes [listas] | abrirImpresionPorSecciones
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir impresion por secciones. Conservar el contexto y los identificadores utilizados.
// Llama a: abrir.
// Entradas: rows.
function abrirImpresionPorSecciones(rows){
 if(!window.SGCCImprimirListas){notify('No se cargó el módulo de impresión. Recarga la página con Ctrl + F5.',true);return;}
 const grupos=new Map();
 rows.forEach(r=>{const id=String(r.grupo_id??(r.actividad+'|'+r.grupo+'|'+r.periodo));
  if(!grupos.has(id))grupos.set(id,{id,seccion:r.seccion||'Sin categoría',actividad:r.actividad,grupo:r.grupo,periodo:r.periodo,turno:r.turno,filas:[]});
  grupos.get(id).filas.push({matricula:r.matricula,nombre:String(r.alumno||'').replace(/\s+/g,' ').trim(),estado:r.estado});});
 if(!grupos.size){notify('No hay inscripciones para imprimir.',true);return;}
 window.SGCCImprimirListas.abrir({origen:'Jefatura',grupos:[...grupos.values()],  
cargar:async id=>grupos.get(String(id))?.filas||[]});
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderListasView()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/inicio-y-navegacion/02-render-home.js
 * MENÚ: jefatura -> «Listas de estudiantes» (clave listas). subpestañas «Por estudiante»/«Por grupo (cupos)» en renderListasView().
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */
/* SGCC V20.24 | PUNTO EXACTO PARA EDITAR: SUBVISTAS de «Listas de estudiantes» -> Por estudiante / Por grupo (cupos): textos de botones data-tab y <h2> están AQUÍ; tabla HTML común en tableHTML(). */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > ESTUDIANTES > Listas de estudiantes [listas] | renderListasView
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | JEFATURA > ESTUDIANTES > LISTAS DE ESTUDIANTES. Vista dinámica compartida: editar los textos del HTML construido aquí y comprobar sus otras opciones. El documento de impresión tiene su propia lógica en compartido/js/impresion-listas.js. */
// GUÍA: Prepara la presentación de listas view. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: activeTab='listas'.
async function renderListasView(activeTab='listas'){
 state.page='listas';
 setHeading('Listas de estudiantes','Por estudiante y por grupo','Inscripciones y cupos del periodo actual. Cambia de pestaña para ver ambas vistas.');
 const rows=await api('/api/jefe/vistas/'+activeTab);
 state.rows=rows;state.displayRows=rows;
 const cols=columns(rows,[],activeTab);state.cols=cols;
 const info=VIEWS[activeTab];
 const tabBar=SGCCVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#renderListasView-1", [`${activeTab==='listas'?'btn-primary':'btn-line'}`, `${activeTab==='porgrupo'?'btn-primary':'btn-line'}`]);
 el('page-body').innerHTML=SGCCVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#renderListasView-2", [`${escapeH(info.title)}`, `${tabBar}`, `${rows.length}`, `${tableHTML(rows,cols,activeTab)}`]);
 el('search-rows').addEventListener('input',e=>filter(e.target.value,cols,activeTab));
 el('page-body').querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>window.SGCCPaginas?.ir('jefatura',btn.dataset.tab)||renderListasView(btn.dataset.tab)));
 button('Descargar Excel (.xlsx)','primary',()=>downloadXLSX(state.displayRows,cols,'sgcc_'+activeTab));
 button('Descargar CSV','line',()=>downloadCSV(state.displayRows,cols,'sgcc_'+activeTab));
 button('Imprimir','line',()=>window.print());
 if(activeTab==='listas')button('Imprimir por secciones','primary',()=>abrirImpresionPorSecciones(rows));
 button('Actualizar','line',()=>renderListasView(activeTab));
 if(activeTab==='porgrupo')button('Ir a Grupos','line',()=>navigate('grupos'));
}
/* ── Inventario: secciones por tipo, prestadas, faltantes, solicitudes y préstamos ── */
const INV_SECCIONES_FIJAS=[['Vestuario de danza','Vestuario y conjuntos'],['Tablero de ajedrez','Tableros de ajedrez']];

// GUÍA: Auxiliar de inv seccion: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: r.
function invSeccion(r){
 const t=String(r.tipo_articulo||'Otro');
 if(t!=='Otro')return t;
 return r.tipo_otro?('otro:'+r.tipo_otro):'Otro';
}

// GUÍA: Auxiliar de inv detalle: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: r.
function invDetalle(r){
 const t=String(r.tipo_articulo||'Otro');
 if(t==='Vestuario de danza')return [r.tipo_baile,r.estilo_vestuario,r.tipo_conjunto==='Unisex'?'Genérico':r.tipo_conjunto,r.numero_piezas?r.numero_piezas+' pieza(s)':''].filter(Boolean).join(' · ');
 if(t==='Tablero de ajedrez')return r.tipo_tablero||'';
 return r.detalle_variante||r.descripcion||'';
}
// GUÍA: Auxiliar de inv activo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: a.
const  
invActivo=a=>a.articulo_activo===true||a.articulo_activo===1||a.articulo_activo==='true';

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > INVENTARIO > Inventario / Artículos [inventario] | invTablaHTML
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de inv tabla HTML: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render, boton.
// Entradas: rows, meta.
function invTablaHTML(rows,meta){
 if(!rows.length)return '<div class="empty">Sin artículos en esta sección.</div>';
 const mayEdit=!!meta?.editable,mayDelete=!!meta?.deletable;
 return SGCCVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#invTablaHTML-1", [`${mayEdit||mayDelete?'<th><span class="sr-only">Acciones</span></th>':''}`])+
 rows.map(r=>{
  const disp=Number(r.existencia)||0,min=Number(r.punto_reorden)||0,prest=Number(r.prestadas)||0,falt=Number(r.faltantes)||0;
  const estado=!invActivo(r)?'<span class="chip chip-gris">Inactivo</span>':disp<=min&&min>0?'<span class="chip chip-aviso">Reponer</span>':'<span class="chip chip-ok">Activo</span>';
  const det=invDetalle(r);
  return SGCCVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#fragmento-1", [`${escapeH(r.nombre_articulo)}`, `${det?`<div class="sub">${escapeH(det)}</div>`:''}`, `${disp}`, `${escapeH(r.unidad||'')}`, `${prest?`<span class="chip chip-info">${prest}</span>`:'0'}`, `${falt?`<span class="chip chip-alerta">${falt}</span>`:'0'}`, `${estado}`, `${mayEdit||mayDelete?`<td class="action-cell"><div class="icon-row">${mayEdit?SGCCIconos.boton('editar','Editar',`data-act="edit" data-id="${r.id}"`):''}${mayDelete&&invActivo(r)?SGCCIconos.boton('eliminar','Eliminar',`data-act="remove" data-id="${r.id}"`,'peligro'):''}</div></td>`:''}`]);
 }).join('')+'</tbody></table>';
}