/*
 * GUÍA SGCC UI13.39 | Auxiliares de Jefatura para cierre de constancias, carga de referencias, presentación de valores y construcción de tablas y opciones.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/catalogos-comunes/07-cerrar-constancias.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: cerrarConstancias, preloadReferences, refLabel, fechaLocalHoy, fechaLimiteDosAnios, fechaSoloDia, esCampoFecha, displayValue, tablaPeriodosCompacta.
 * Segmentos API: /api/jefe/carreras, /api/jefe/datos/{key}, /api/jefe/datos/eventos, /api/jefe/estudiantes, /api/jefe/datos.
 */

/* SGCC V20.30.6 | Hallazgos: G09 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */



'use strict';



// GUÍA: Control de acceso a la interfaz o flujo: cerrar constancias. Conservar el contexto y los identificadores utilizados.
// Llama a: volver.
function cerrarConstancias(){if(!el('constancias-overlay').classList.contains('hidden')&&['constancias-grupo','consulta-constancias'].includes(window.SGCCPaginas?.sub('jefatura')?.action)){window.SGCCPaginas.volver('jefatura');return;}el('constancias-overlay').classList.add('hidden');}

/* Carga los catálogos que usan las columnas de referencia (turno, periodo, rol...). */

// GUÍA: Auxiliar de preload references: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/carreras.
// Entradas: cols.
async function preloadReferences(cols){
 const refs=[...new Set(cols.filter(c=>c.type==='ref'&&c.ref).map(c=>c.ref))];
 await Promise.all(refs.map(ref=>loadReference(ref).catch(()=>[])));
 if(cols.some(c=>c.type==='carrera')&&!state.careerLabels){
  try{const items=await api('/api/jefe/carreras');state.careerLabels=Object.fromEntries(items.map(x=>[String(x.codigo),x.nombre]));}catch(_){state.careerLabels={};}
 }
}

// GUÍA: Auxiliar de ref etiqueta: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: ref, value.
function refLabel(ref,value){
 const items=state.refCache[ref];if(!items)return null;
 const item=items.find(x=>String(x.id)===String(value));if(!item)return null;
 return optionLabel(item,findMeta(ref));
}
/** SGCC V9: fechas en pantalla AAAA-MM-DD; conserva la hora en SQL y en los formularios. */
/** Fecha de hoy local (evita que UTC cambie al día siguiente en México). */

// GUÍA: Auxiliar de fecha local hoy: revisar la transformación de entradas y el resultado utilizado por el módulo.
function fechaLocalHoy(){
 // Zona institucional independiente del huso horario del navegador.
 const partes=new Intl.DateTimeFormat('en-US',{timeZone:'America/Cancun',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const datos=Object.fromEntries(partes.map(x=>[x.type,x.value]));
 return `${datos.year}-${datos.month}-${datos.day}`;
}

// GUÍA: Auxiliar de fecha limite dos anios: revisar la transformación de entradas y el resultado utilizado por el módulo.
function fechaLimiteDosAnios(){
 const [anio,mes,dia]=fechaLocalHoy().split('-').map(Number);
 const fecha=new Date(Date.UTC(anio+2,mes-1,Math.min(dia,new Date(Date.UTC(anio+2,mes,0)).getUTCDate())));
 return fecha.toISOString().slice(0,10);
}
/* SGCC V20.22 | LOCALIZADOR DE FUNCIÓN fechaSoloDia()
 * EDITAR AQUÍ: vistas/jefatura/js/catalogos-comunes/07-cerrar-constancias.js :: fechaSoloDia.
 * DETALLES del cuerpo: función utilitaria/handler; para cambiar su contrato buscar sus llamadas en el mismo módulo.
 * SI LA CAMBIAS: mantener nombres de IDs, firmas y controles; comprobar vista consumidora.
 */
// GUÍA: Auxiliar de fecha solo dia: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: valor.
function fechaSoloDia(valor){
 if(valor===null||valor===undefined||valor==='')return '';
 // Jackson/JDBC puede enviar epoch (ms) o fecha ISO; ambos se convierten a AAAA-MM-DD.
 if(typeof valor==='number'&&Number.isFinite(valor))return new Date(valor).toISOString().slice(0,10);
 const v=String(valor).trim();
 const m=v.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s].*)?$/);
 return m?`${m[1]}-${m[2]}-${m[3]}`:v;
}

// GUÍA: Comprobación de es campo fecha. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: nombre, tipo.
function esCampoFecha(nombre,tipo){return tipo==='date'||tipo==='datetime'||/^(fecha|ultimo_acceso|created_at|updated_at)/i.test(String(nombre||''));}

// GUÍA: Auxiliar de display valor: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Llama a: insignia.
// Entradas: value, field.
function displayValue(value,field){
 const I=window.SGCCIconos;
 if(I&&field){
  if(CAMPOS_ESTATUS.has(field.name)&&value!==null&&value!==undefined&&value!==''&&typeof value!=='boolean')return I.estatus(value);
  if(field.type==='mapa')return window.SGCCMapa?SGCCMapa.insignia(value):'';
  if(field.name==='nombre_lugar'&&value&&typeof stripLocationTag==='function')return escapeH(stripLocationTag(value));
  if(field.type==='ref'&&field.ref==='turnos'&&value){const n=refLabel('turnos',value);if(n)return I.sigla(I.siglaTurno(n,nombresTurno()),n);}
  if(field.name==='turno'&&field.type!=='ref'&&value)return I.sigla(I.siglaTurno(value,nombresTurno()),value);
  if(field.type==='carrera'&&value)return I.sigla(String(value),state.careerLabels?.[String(value)]);
  if(field.type==='genero'&&value){const s=I.siglaGenero(value);return I.sigla(s,state.genreLabels?.[String(value)]||{M:'Masculino',F:'Femenino',NB:'No binario',OTRO:'Otra identidad de género'}[s]);}
  if(field.name==='titulo'&&value)return I.sigla(String(value),TITULO_COMPLETO[value]);
 }
 if(field?.type==='ref'&&value!==null&&value!==undefined&&value!==''){const label=refLabel(field.ref,value);if(label)return escapeH(label);}
 if(field?.type==='carrera'&&value&&state.careerLabels?.[String(value)])return escapeH(state.careerLabels[String(value)]);
 if(field?.type==='genero'&&value!==null&&value!==undefined&&state.genreLabels[String(value)])return escapeH(state.genreLabels[String(value)]);
 if(value===null||value===undefined||value==='')return '<span class="muted">—</span>';
 if(field && esCampoFecha(field.name,field.type))return escapeH(window.SGCCFormularios?.fecha(value,field.type==='datetime')??fechaSoloDia(value));
 if(typeof value==='boolean')return value?'<span class="tag">Sí</span>':'<span class="muted">No</span>';
 if(typeof value==='object')return escapeH(JSON.stringify(value));
 if((field?.type==='int'||field?.type==='decimal') && Number.isFinite(Number(value)) && Number.isInteger(Number(value)))
  return escapeH(String(Number(value)));
 if(String(value).length>160)return '<span title="'+escapeH(value)+'">'+escapeH(String(value).slice(0,160))+'…</span>';
 return escapeH(value);
}
/* SGCC V20.19 | ¿DÓNDE EDITAR UNA COLUMNA DE LA TABLA DE JEFATURA?
 * Este método CONSTRUYE los <th>/<td> como cadenas HTML; por eso no aparecen
 * físicamente en index.html. En DevTools cada <th> muestra data-sgcc-campo.
 * TEXTO DEL ENCABEZADO: /vistas/jefatura/js/catalogos-comunes/05-render-resource.js
 *     ETIQUETAS / etiqueta() y JefeDepartamentoCatalogo.java: spec(clave).fields[].label.
 * ORDEN/OCULTACIÓN: 05-render-resource.js: columns(), HIDDEN_COLUMNS, VIRTUALES.
 * VALORES: /api/jefe/datos/{key} -> JefeDepartamentoController.java / Service / Repository.
 * CSS: /compartido/css/panel.css (.data-table, th, td) y /vistas/jefatura/css/vistas.css.
 * BOTONES «Editar/Eliminar»: SGCCIconos.boton en /compartido/js/iconos.js;
 *     delegación de clics abajo en este mismo archivo [data-act].
 * No cambies c.name sin modificar también el campo mapeado por el backend y la BD.
 */

/* SGCC V20.22 | CAMBIO PRÁCTICO EN EVALUACIÓN: encabezado «Folio» / «Tipo de reporte».
 * 1) data-sgcc-campo en el <th> revela la clave SQL (folio, tipo_reporte...).
 * 2) Para RENOMBRAR columna: JefeDepartamentoCatalogo.java -> spec("reportes")
 *    o etiqueta() en 05-render-resource.js. NO cambies c.name solo por presentación.
 * 3) Para OCULTAR o REORDENAR: HIDDEN_COLUMNS/columns() en 05-render-resource.js.
 * 4) Para CAMBIAR celdas: displayValue() en este archivo; no en index.html.
 * 5) Para CAMBIAR estilo: panel.css (.data-table, th, td), afecta otros portales.
 * 6) Para BOTÓN Editar/Eliminar: onClick delegado [data-act] abajo; permiso real en Java.
 */
/* SGCC V20.24 | PUNTO EXACTO PARA EDITAR: ENCABEZADOS <th> y celdas <td> comunes de las tablas de recursos de Jefatura: aquí se genera el HTML; los nombres de columnas se reciben de columns()/JefeDepartamentoCatalogo.java. */
// UI6: tabla compacta de periodos. No modifica datos ni las columnas exportadas.
// GUÍA: Auxiliar de tabla periodos compacta: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render, boton.
// Entradas: rows, meta.
function tablaPeriodosCompacta(rows,meta){
 // GUÍA: Auxiliar de fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: r, k.
 const fecha=(r,k)=>displayValue(r[k],{name:k,type:'date'});
 const si=v=>v===true||v===1||v==='1'||v==='true';
 return SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#tablaPeriodosCompacta-1", [`${rows.map(r=>SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#fragmento-1", [`${escapeH(r.nombre_periodo)}`, `${fecha(r,'fecha_inicio')}`, `${fecha(r,'fecha_fin')}`, `${fecha(r,'fecha_limite_cambios')}`, `${fecha(r,'fecha_cierre_inscripcion')}`, `${fecha(r,'fecha_limite_calificaciones')}`, `${si(r.periodo_actual)?'<span class="tag">Actual</span>':'No actual'}`, `${si(r.periodo_activo)?'Habilitado':'Deshabilitado'}`, `${meta?.editable?SGCCIconos.boton('editar','Editar',`data-act="edit" data-id="${Number(r.id)}"`):''}`, `${meta?.hardDeletable?SGCCIconos.boton('eliminar','Eliminar',`data-act="remove" data-id="${Number(r.id)}"`,'peligro'):''}`])).join('')}`]);
}
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Periodos escolares [periodos] | tableHTML
 * Jefe de Departamento > OFERTA > Turnos [turnos] | tableHTML
 * Jefe de Departamento > OFERTA > Categorías [categorias] | tableHTML
 * Jefe de Departamento > OFERTA > Lugares internos [lugares] | tableHTML
 * Jefe de Departamento > OFERTA > Lugares externos [planteles] | tableHTML
 * Jefe de Departamento > OFERTA > Eventos [eventos] | tableHTML
 * Jefe de Departamento > ESTUDIANTES > Estudiantes [alumnos] | tableHTML
 * Jefe de Departamento > PERSONAL > Docentes y empleados [docentes] | tableHTML
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render, boton, leyenda.
// Entradas: rows, cols, key, meta=null.
function tableHTML(rows,cols,key,meta=null){
 if(key==='periodos'&&rows.length)return tablaPeriodosCompacta(rows,meta);
 const mayEdit=!!meta?.editable&&key!=='movimientos'&&key!=='validaciones';
 // UI9: una inscripción se cancela mediante Editar, nunca mediante la papelera genérica.
 const mayDelete=!!meta?.deletable&&key!=='inscripciones';
 const mayHardDelete=!!meta?.hardDeletable;
 const mayEnroll=key==='grupos'&&!!meta;
 const actions=mayEdit||mayDelete||mayHardDelete||mayEnroll;
 if(!rows.length)return SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#tableHTML-1", []);
 return SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#tableHTML-2", [`${escapeH(key)}`, `${cols.map(c=>`<th data-sgcc-campo="${escapeH(c.name)}" data-sgcc-archivo="/vistas/jefatura/js/catalogos-comunes/07-cerrar-constancias.js" data-sgcc-configuracion="src/main/java/sgcc/modulos/jefatura/JefeDepartamentoCatalogo.java: spec(${escapeH(key)}), campo ${escapeH(c.name)}" data-sgcc-columnas="/vistas/jefatura/js/catalogos-comunes/05-render-resource.js: columns, ETIQUETAS, HIDDEN_COLUMNS">${escapeH(c.label)}</th>`).join('')}`, `${actions?'<th data-sgcc-archivo="/compartido/js/iconos.js" data-sgcc-funcion="SGCCIconos.boton">Acciones</th>':''}`])+
 rows.map(r=>{
  const estado=String(r.estado_grupo??r.estado_inscripcion??r.estado??'Activo').toLowerCase();
  const grupoHabilitado=key!=='grupos'||estado==='activo';
  const bajaDisponible=new Set(['alumnos','actividades','grupos','inscripciones']).has(key);
  const bajaVisible=mayDelete&&bajaDisponible&&grupoHabilitado&&!['inactivo','cancelada','cancelado','concluido','concluida','baja'].includes(estado);
  const eliminarVisible=(bajaVisible || (mayHardDelete && grupoHabilitado));
  const inscribirVisible=mayEnroll&&grupoHabilitado;
  const cancelarEvento=key==='eventos'&&mayEdit&&r.estado_evento!=='Cancelado';
  return `<tr>${cols.map(c=>SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#fragmento-2", [`${escapeH(c.name)}`, `${escapeH(key)}`, `${escapeH(r[c.name]??'')}`, `${displayValue(r[c.name],c)}`])).join('')}`+
  (actions?`<td class="action-cell"><div class="icon-row">${key==='lugares'?SGCCIconos.boton('mapa','Ver en el mapa',`data-act="ver-mapa" data-id="${r.id}"`):''}${mayEdit?SGCCIconos.boton('editar','Editar',`data-act="edit" data-id="${r.id}"`):''}${key==='alumnos'&&Number(r.invitacion_pendiente)===1?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#fragmento-3", [`${r.id}`]):''}${inscribirVisible?SGCCIconos.boton('estudiantes','Ver estudiantes',`data-act="view-students" data-id="${r.id}" data-name="${escapeH(r.nombre_grupo||'')}"`)+SGCCIconos.boton('inscribir','Inscripción excepcional (solo si no puede desde el portal)',`data-act="enroll" data-id="${r.id}"`):''}${cancelarEvento?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#fragmento-4", [`${Number(r.id)}`]):''}${eliminarVisible?SGCCIconos.boton('eliminar','Eliminar',`data-act="remove" data-id="${r.id}"`,'peligro'):''}</div></td>`:'')+'</tr>';}).join('')+'</tbody></table>'+
  (actions?SGCCIconos.leyenda([...(key==='lugares'?['mapa']:[]),...(mayEdit?['editar']:[]),...(mayEnroll?['estudiantes','inscribir']:[]),...(mayDelete||mayHardDelete?['eliminar']:[])]):'')+
  leyendasTabla(rows,cols);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||!b.closest('#result-table,.inventario-results'))return;
 // UI9: las inscripciones del periodo se muestran dentro de Grupos; usar el recurso de la tabla, no el menú activo.
 const id=Number(b.dataset.id);const recurso=b.closest('table')?.dataset.sgccRecurso||state.page;
 if(b.dataset.act==='cancelar-evento'&&recurso==='eventos'){
  if(state.busy||!confirm('¿Cancelar este evento? Se conservará su historial.'))return;
  state.busy=true;b.disabled=true;
  api('/api/jefe/datos/eventos/'+id,{method:'PUT',body:JSON.stringify({estado_evento:'Cancelado'})})
   .then(async()=>{await navigate('eventos');notify('Evento cancelado.');})
   .catch(error=>notify(error.message,true)).finally(()=>{state.busy=false;b.disabled=false;});
  return;
 }
 if(b.dataset.act==='edit')openForm(recurso,id).catch(error=>notify(error.message,true));
 if(b.dataset.act==='remove'||b.dataset.act==='hard-delete')eliminarRegistro(recurso,id).catch(error=>notify(error.message,true));
 if(b.dataset.act==='ver-mapa'&&window.SGCCMapa){const r=state.rows.find(x=>Number(x.id)===id);SGCCMapa.abrir(r||'');}
 if(b.dataset.act==='enroll')openForm('inscripciones',null,{id_grupo:id});
 if(b.dataset.act==='view-students')renderGroupStudents(Number(b.dataset.id),b.dataset.name||'');
 if(b.dataset.act==='reenviar-invitacion'){
  if(!confirm('¿Reenviar códigos de correo y SMS al estudiante? Solo si su cuenta está pendiente.'))return;
  api('/api/jefe/estudiantes/'+id+'/reenviar-invitacion',{method:'POST',body:'{}'})
   .then(res=>notify(res.mensaje||'Nuevos códigos enviados.'))
   .catch(error=>notify(error.message,true));
 }

 if(b.dataset.act==='ver-constancias')verConstanciasDeGrupo(Number(b.dataset.id),b.dataset.name||'',Number(b.dataset.actid||0));
});

// GUÍA: Consulta o preparación de filtrar. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Actualiza el marcado del navegador.
// Entradas: query, cols, key, meta.
function filter(query,cols,key,meta){
 state.filter=query;const q=query.trim().toLowerCase();
 const rows=q?state.rows.filter(r=>Object.values(r).some(x=>String(x??'').toLowerCase().includes(q))):state.rows;
 state.displayRows=rows;const out=el('result-table');if(out)out.innerHTML=tableHTML(rows,cols,key,meta);
 const counter=el('row-counter');if(counter)counter.textContent=rows.length+' de '+state.rows.length+' filas';
}

// GUÍA: Consulta o preparación de cargar reference. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/datos.
// Entradas: ref.
async function loadReference(ref){
 if(!ref)return[];
 if(ref==='inscripciones')await Promise.all([loadReference('alumnos'),loadReference('grupos')]);
 if(!state.refCache[ref])state.refCache[ref]=await api('/api/jefe/datos/'+ref);
 return state.refCache[ref];
}

// GUÍA: Auxiliar de option etiqueta: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: item, meta.
function optionLabel(item,meta){
 if(!meta)return String(item.id);
 const val=item[meta.display];
 if(meta.key==='alumnos')return `${item.numero_control} · ${item.nombreLegalEstudiante||''} ${item.primerApellidoLegalEstudiante||''}`.trim();
 if(meta.key==='inscripciones'){
  const alumno=refLabel('alumnos',item.id_estudiante)||'Estudiante';
  const grupo=refLabel('grupos',item.id_grupo)||'Grupo';
  return `${alumno} · ${grupo}`;
 }
 if(meta.key==='docentes')return [item.titulo,item.nombres,item.primerApellido,item.segundoApellido].filter(Boolean).join(' ');
 if(meta.key==='grupos')return [item.nombre_grupo||'(grupo sin nombre)',item.tipo_grupo].filter(Boolean).join(' · '); // UI13.25: distingue nombres iguales de tipos distintos.
 if(meta.key==='lugares')return `${item.nombre_lugar||'Lugar'}${item.ambito_espacio==='Externo'?' · '+(item.municipio||'')+', '+(item.entidad_federativa||''):''}`;
 if(meta.key==='planteles')return `${item.nombre_plantel||''} · ${item.municipio||''}, ${item.entidad_federativa||''}`;
 if(meta.key==='rubricas')return item.nombre_criterio||'(sin nombre)';
 if(meta.key==='evaluables')return item.nombre_evaluable||'(sin nombre)';
 if(meta.key==='inventario')return `${item.nombre_articulo} (disponible: ${Number(item.existencia)})`;
 return String(val??'(sin nombre)');
}
/**
 * Reglas de presentación (servidor: sgcc.validation.ValidacionesEntrada).
 * Datos de catálogo: JefeDepartamentoService -> JefeDepartamentoRepository -> base configurada (SGCC_BD por defecto).
 * Los controles HTML son una ayuda, no reemplazan las verificaciones del backend.
 */
const CAMPO_MAX = {
 numero_control:8, nombreLegalEstudiante:100, primerApellidoLegalEstudiante:80,
 segundoApellidoLegalEstudiante:80, nombres:100, primerApellido:80, segundoApellido:80,
 nombre_grupo:80, nombre_periodo:80, nombre_turno:40, nombre_lugar:100,
 nombre_categoria:100, nombre_actividad:120, nombre_evento:150,
 nombre_plantel:160, municipio:100, institucion:160, direccion_externa:250, enlace_mapa:500, piezas_otro_detalle:250,
 nombre_articulo:150, nombre_criterio:150, nombre_evaluable:150,
 nombre:120, codigo:30, correoEstudiante:180, correoInstitucionalEmpleado:180,
 telefonoEstudiante:10, telefonoEmpleado:10, telefono_internacional:16,
 pais_nacionalidad:2, idioma_comunicacion:15, pronombres_trato:20, usuario_login:80, numero_empleado:30,
 folio:60, horario_texto:150, docente_texto:150, via_inscripcion:30,
 descripcion:500, descripcion_actividad:500, observaciones:500, motivo:250, detalle_variante:150
};
const NUMERO_RANGOS = {
 cupo_maximo:[1,5000], cupo_liberado_inicial:[0,5000], capacidad:[0,5000], semestre_estudiante:[1,12], semestre_actual:[1,12],
 calificacion:[0,100], calificacion_final:[0,100], ponderacion:[0,100],
 creditos:[0,100], creditos_otorgados:[0,100], horas_por_dia:[1,8],
 faltas_manual:[0,1000], cantidad:[1,1000000], existencia_inicial:[0,1000000], punto_reorden:[0,1000000]
};