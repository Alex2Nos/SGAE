// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/catalogos-comunes/07-cerrar-constancias.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método cerrarConstancias: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al códi…
function cerrarConstancias(){if(!el('constancias-overlay').classList.contains('hidden')&&['constancias-grupo','consulta-constancias'].includes(window.SGAEPaginas?.sub('jefatura')?.action)){window.SGAEPaginas.volver('jefatura');return;}el('constancias-overlay').classList.add('hidden');}


// [BÁSICO] Función/método preloadReferences: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function preloadReferences(cols){
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const refs=[...new Set(cols.filter(c=>c.type==='ref'&&c.ref).map(c=>c.ref))];
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 await Promise.all(refs.map(ref=>loadReference(ref).catch(()=>[])));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(cols.some(c=>c.type==='carrera')&&!state.careerLabels){
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucci…
  try{const items=await api('/api/jefe/carreras');state.careerLabels=Object.fromEntries(items.map(x=>[String(x.codigo),x.nombre]));}catch(_){state.careerLabels={};}
 }
}

// [BÁSICO] Función/método refLabel: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function refLabel(ref,value){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const items=state.refCache[ref];if(!items)return null;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const item=items.find(x=>String(x.id)===String(value));if(!item)return null;
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return optionLabel(item,findMeta(ref));
}

// [BÁSICO] Función/método fechaLocalHoy: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function fechaLocalHoy(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const partes=new Intl.DateTimeFormat('en-US',{timeZone:'America/Cancun',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const datos=Object.fromEntries(partes.map(x=>[x.type,x.value]));
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return `${datos.year}-${datos.month}-${datos.day}`;
}

// [BÁSICO] Función/método fechaLimiteDosAnios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function fechaLimiteDosAnios(){
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const [anio,mes,dia]=fechaLocalHoy().split('-').map(Number);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const fecha=new Date(Date.UTC(anio+2,mes-1,Math.min(dia,new Date(Date.UTC(anio+2,mes,0)).getUTCDate())));
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return fecha.toISOString().slice(0,10);
}
/* SGAE V20.22 | LOCALIZADOR DE FUNCIÓN fechaSoloDia() */
// [BÁSICO] Función/método fechaSoloDia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function fechaSoloDia(valor){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(valor===null||valor===undefined||valor==='')return '';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(typeof valor==='number'&&Number.isFinite(valor))return new Date(valor).toISOString().slice(0,10);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const v=String(valor).trim();
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const m=v.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s].*)?$/);
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return m?`${m[1]}-${m[2]}-${m[3]}`:v;
}

// [BÁSICO] Función/método esCampoFecha: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado esCampoFecha; se reutiliza en las instrucciones siguientes.
function esCampoFecha(nombre,tipo){return tipo==='date'||tipo==='datetime'||/^(fecha|ultimo_acceso|created_at|updated_at)/i.test(String(nombre||''));}

// [BÁSICO] Función/método displayValue: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function displayValue(value,field){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const I=window.SGAEIconos;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(I&&field){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  if(CAMPOS_ESTATUS.has(field.name)&&value!==null&&value!==undefined&&value!==''&&typeof value!=='boolean')return I.estatus(value);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(field.type==='mapa')return window.SGAEMapa?SGAEMapa.insignia(value):'';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(field.name==='nombre_lugar'&&value&&typeof stripLocationTag==='function')return escapeH(stripLocationTag(value));
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  if(field.type==='ref'&&field.ref==='turnos'&&value){const n=refLabel('turnos',value);if(n)return I.sigla(I.siglaTurno(n,nombresTurno()),n);}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(field.name==='turno'&&field.type!=='ref'&&value)return I.sigla(I.siglaTurno(value,nombresTurno()),value);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  if(field.type==='carrera'&&value)return I.sigla(String(value),state.careerLabels?.[String(value)]);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  if(field.type==='genero'&&value){const s=I.siglaGenero(value);return I.sigla(s,state.genreLabels?.[String(value)]||{M:'Masculino',F:'Femenino',NB:'No binario',OTRO:'Otra identidad de género'}[s]);}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  if(field.name==='titulo'&&value)return I.sigla(String(value),TITULO_COMPLETO[value]);
 }
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(field?.type==='ref'&&value!==null&&value!==undefined&&value!==''){const label=refLabel(field.ref,value);if(label)return escapeH(label);}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(field?.type==='carrera'&&value&&state.careerLabels?.[String(value)])return escapeH(state.careerLabels[String(value)]);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(field?.type==='genero'&&value!==null&&value!==undefined&&state.genreLabels[String(value)])return escapeH(state.genreLabels[String(value)]);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(value===null||value===undefined||value==='')return '<span class="muted">—</span>';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(field && esCampoFecha(field.name,field.type))return escapeH(window.SGAEFormularios?.fecha(value,field.type==='datetime')??fechaSoloDia(value));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(typeof value==='boolean')return value?'<span class="tag">Sí</span>':'<span class="muted">No</span>';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(typeof value==='object')return escapeH(JSON.stringify(value));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if((field?.type==='int'||field?.type==='decimal') && Number.isFinite(Number(value)) && Number.isInteger(Number(value)))
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  return escapeH(String(Number(value)));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(String(value).length>160)return '<span title="'+escapeH(value)+'">'+escapeH(String(value).slice(0,160))+'…</span>';
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return escapeH(value);
}

// [BÁSICO] Función/método tablaPeriodosCompacta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function tablaPeriodosCompacta(rows,meta){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const fecha=(r,k)=>displayValue(r[k],{name:k,type:'date'});
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const si=v=>v===true||v===1||v==='1'||v==='true';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
 return SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#tablaPeriodosCompacta-1", [`${rows.map(r=>SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#fragmento-1", [`${escapeH(r.nombre_periodo)}`, `${fecha(r,'fecha_inicio')}`, `${fecha(r,'fecha_fin')}`, `${fecha(r,'fecha_limite_cambios')}`, `${fecha(r,'fecha_cierre_inscripcion')}`, `${fecha(r,'fecha_limite_calificaciones')}`, `${si(r.periodo_actual)?'<span class="tag">Actual</span>':'No actual'}`, `${si(r.periodo_activo)?'Habilitado':'Deshabilitado'}`, `${meta?.editable?SGAEIconos.boton('editar','Editar',`data-act="edit" data-id="${Number(r.id)}"`):''}`, `${meta?.hardDeletable?SGAEIconos.boton('eliminar','Eliminar',`data-act="remove" data-id="${Number(r.id)}"`,'peligro'):''}`])).join('')}`]);
}
// [BÁSICO] Función/método tableHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function tableHTML(rows,cols,key,meta=null){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(key==='periodos'&&rows.length)return tablaPeriodosCompacta(rows,meta);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const mayEdit=!!meta?.editable&&key!=='movimientos'&&key!=='validaciones';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const mayDelete=!!meta?.deletable&&key!=='inscripciones';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const mayHardDelete=!!meta?.hardDeletable;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const mayEnroll=key==='grupos'&&!!meta;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const actions=mayEdit||mayDelete||mayHardDelete||mayEnroll;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
 if(!rows.length)return SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#tableHTML-1", []);
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
 return SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#tableHTML-2", [`${escapeH(key)}`, `${cols.map(c=>`<th data-sgae-campo="${escapeH(c.name)}" data-sgae-archivo="/vistas/jefatura/js/catalogos-comunes/07-cerrar-constancias.js" data-sgae-configuracion="src/main/java/sgae/modulos/jefatura/JefeDepartamentoCatalogo.java: spec(${escapeH(key)}), campo ${escapeH(c.name)}" data-sgae-columnas="/vistas/jefatura/js/catalogos-comunes/05-render-resource.js: columns, ETIQUETAS, HIDDEN_COLUMNS">${escapeH(c.label)}</th>`).join('')}`, `${actions?'<th data-sgae-archivo="/compartido/js/iconos.js" data-sgae-funcion="SGAEIconos.boton">Acciones</th>':''}`])+
 rows.map(r=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const estado=String(r.estado_grupo??r.estado_inscripcion??r.estado??'Activo').toLowerCase();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const grupoHabilitado=key!=='grupos'||estado==='activo';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const bajaDisponible=new Set(['alumnos','actividades','grupos','inscripciones']).has(key);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const bajaVisible=mayDelete&&bajaDisponible&&grupoHabilitado&&!['inactivo','cancelada','cancelado','concluido','concluida','baja'].includes(estado);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const eliminarVisible=(bajaVisible || (mayHardDelete && grupoHabilitado));
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const inscribirVisible=mayEnroll&&grupoHabilitado;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const cancelarEvento=key==='eventos'&&mayEdit&&r.estado_evento!=='Cancelado';
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
  return `<tr>${cols.map(c=>SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#fragmento-2", [`${escapeH(c.name)}`, `${escapeH(key)}`, `${escapeH(r[c.name]??'')}`, `${displayValue(r[c.name],c)}`])).join('')}`+
  (actions?`<td class="action-cell"><div class="icon-row">${key==='lugares'?SGAEIconos.boton('mapa','Ver en el mapa',`data-act="ver-mapa" data-id="${r.id}"`):''}${mayEdit?SGAEIconos.boton('editar','Editar',`data-act="edit" data-id="${r.id}"`):''}${key==='alumnos'&&Number(r.invitacion_pendiente)===1?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#fragmento-3", [`${r.id}`]):''}${inscribirVisible?SGAEIconos.boton('estudiantes','Ver estudiantes',`data-act="view-students" data-id="${r.id}" data-name="${escapeH(r.nombre_grupo||'')}"`)+SGAEIconos.boton('inscribir','Inscripción excepcional (solo si no puede desde el portal)',`data-act="enroll" data-id="${r.id}"`):''}${cancelarEvento?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/07-cerrar-constancias#fragmento-4", [`${Number(r.id)}`]):''}${eliminarVisible?SGAEIconos.boton('eliminar','Eliminar',`data-act="remove" data-id="${r.id}"`,'peligro'):''}</div></td>`:'')+'</tr>';}).join('')+'</tbody></table>'+
  (actions?SGAEIconos.leyenda([...(key==='lugares'?['mapa']:[]),...(mayEdit?['editar']:[]),...(mayEnroll?['estudiantes','inscribir']:[]),...(mayDelete||mayHardDelete?['eliminar']:[])]):'')+
  leyendasTabla(rows,cols);
}
// [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
document.addEventListener('click',e=>{
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const b=e.target.closest('[data-act]');if(!b||!b.closest('#result-table,.inventario-results'))return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const id=Number(b.dataset.id);const recurso=b.closest('table')?.dataset.sgaeRecurso||state.page;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(b.dataset.act==='cancelar-evento'&&recurso==='eventos'){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(state.busy||!confirm('¿Cancelar este evento? Se conservará su historial.'))return;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  state.busy=true;b.disabled=true;
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
  api('/api/jefe/datos/eventos/'+id,{method:'PUT',body:JSON.stringify({estado_evento:'Cancelado'})})
   .then(async()=>{await navigate('eventos');notify('Evento cancelado.');})
   .catch(error=>notify(error.message,true)).finally(()=>{state.busy=false;b.disabled=false;});
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return;
 }
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 if(b.dataset.act==='edit')openForm(recurso,id).catch(error=>notify(error.message,true));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 if(b.dataset.act==='remove'||b.dataset.act==='hard-delete')eliminarRegistro(recurso,id).catch(error=>notify(error.message,true));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(b.dataset.act==='ver-mapa'&&window.SGAEMapa){const r=state.rows.find(x=>Number(x.id)===id);SGAEMapa.abrir(r||'');}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(b.dataset.act==='enroll')openForm('inscripciones',null,{id_grupo:id});
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(b.dataset.act==='view-students')renderGroupStudents(Number(b.dataset.id),b.dataset.name||'');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(b.dataset.act==='reenviar-invitacion'){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!confirm('¿Reenviar códigos de correo y SMS al estudiante? Solo si su cuenta está pendiente.'))return;
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
  api('/api/jefe/estudiantes/'+id+'/reenviar-invitacion',{method:'POST',body:'{}'})
   .then(res=>notify(res.mensaje||'Nuevos códigos enviados.'))
   .catch(error=>notify(error.message,true));
 }

 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(b.dataset.act==='ver-constancias')verConstanciasDeGrupo(Number(b.dataset.id),b.dataset.name||'',Number(b.dataset.actid||0));
});

// [BÁSICO] Función/método filter: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function filter(query,cols,key,meta){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 state.filter=query;const q=query.trim().toLowerCase();
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=q?state.rows.filter(r=>Object.values(r).some(x=>String(x??'').toLowerCase().includes(q))):state.rows;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la …
 state.displayRows=rows;const out=el('result-table');if(out)out.innerHTML=tableHTML(rows,cols,key,meta);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las ins…
 const counter=el('row-counter');if(counter)counter.textContent=rows.length+' de '+state.rows.length+' filas';
}

// [BÁSICO] Función/método loadReference: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function loadReference(ref){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!ref)return[];
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(ref==='inscripciones')await Promise.all([loadReference('alumnos'),loadReference('grupos')]);
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!state.refCache[ref])state.refCache[ref]=await api('/api/jefe/datos/'+ref);
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return state.refCache[ref];
}

// [BÁSICO] Función/método optionLabel: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function optionLabel(item,meta){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(!meta)return String(item.id);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const val=item[meta.display];
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(meta.key==='alumnos')return `${item.numero_control} · ${item.nombreLegalEstudiante||''} ${item.primerApellidoLegalEstudiante||''}`.trim();
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(meta.key==='inscripciones'){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const alumno=refLabel('alumnos',item.id_estudiante)||'Estudiante';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const grupo=refLabel('grupos',item.id_grupo)||'Grupo';
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return `${alumno} · ${grupo}`;
 }
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(meta.key==='docentes')return [item.titulo,item.nombres,item.primerApellido,item.segundoApellido].filter(Boolean).join(' ');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(meta.key==='grupos')return [item.nombre_grupo||'(grupo sin nombre)',item.tipo_grupo].filter(Boolean).join(' · ');  
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(meta.key==='lugares')return `${item.nombre_lugar||'Lugar'}${item.ambito_espacio==='Externo'?' · '+(item.municipio||'')+', '+(item.entidad_federativa||''):''}`;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(meta.key==='planteles')return `${item.nombre_plantel||''} · ${item.municipio||''}, ${item.entidad_federativa||''}`;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(meta.key==='rubricas')return item.nombre_criterio||'(sin nombre)';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(meta.key==='evaluables')return item.nombre_evaluable||'(sin nombre)';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(meta.key==='inventario')return `${item.nombre_articulo} (disponible: ${Number(item.existencia)})`;
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 return String(val??'(sin nombre)');
}
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const CAMPO_MAX = {
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 numero_control:8, nombreLegalEstudiante:100, primerApellidoLegalEstudiante:80,
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 segundoApellidoLegalEstudiante:80, nombres:100, primerApellido:80, segundoApellido:80,
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 nombre_grupo:80, nombre_periodo:80, nombre_turno:40, nombre_lugar:100,
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 nombre_categoria:100, nombre_actividad:120, nombre_evento:150,
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 nombre_plantel:160, municipio:100, institucion:160, direccion_externa:250, enlace_mapa:500, piezas_otro_detalle:250,
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 nombre_articulo:150, nombre_criterio:150, nombre_evaluable:150,
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 nombre:120, codigo:30, correoEstudiante:180, correoInstitucionalEmpleado:180,
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 telefonoEstudiante:10, telefonoEmpleado:10, telefono_internacional:16,
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 pais_nacionalidad:2, idioma_comunicacion:15, pronombres_trato:20, usuario_login:80, numero_empleado:30,
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 folio:60, horario_texto:150, docente_texto:150, via_inscripcion:30,
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 descripcion:500, descripcion_actividad:500, observaciones:500, motivo:250, detalle_variante:150
};
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const NUMERO_RANGOS = {
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 cupo_maximo:[1,5000], cupo_liberado_inicial:[0,5000], capacidad:[0,5000], semestre_estudiante:[1,12], semestre_actual:[1,12],
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 calificacion:[0,100], calificacion_final:[0,100], ponderacion:[0,100],
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 creditos:[0,100], creditos_otorgados:[0,100], horas_por_dia:[1,8],
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 faltas_manual:[0,1000], cantidad:[1,1000000], existencia_inicial:[0,1000000], punto_reorden:[0,1000000]
};