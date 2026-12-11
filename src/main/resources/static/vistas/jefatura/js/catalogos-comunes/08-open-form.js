// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/catalogos-comunes/08-open-form.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';

// [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
document.addEventListener('input',e=>{
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const t=e.target;if(!t.matches?.('[data-solo-digitos]'))return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const limpio=t.value.replace(/\D/g,'').slice(0,Number(t.dataset.soloDigitos)||10);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(limpio!==t.value)t.value=limpio;
});

// [BÁSICO] Función/método normalizarTelefonos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function normalizarTelefonos(raiz){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 raiz?.querySelectorAll('[data-solo-digitos]').forEach(i=>{let d=i.value.replace(/\D/g,'');if(d.length===12&&d.startsWith('52'))d=d.slice(2);i.value=d.slice(0,10);});
}

// [BÁSICO] Función/método atributosCampo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function atributosCampo(f){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const out=[];
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if (CAMPO_MAX[f.name] && f.name!=='telefono_internacional') out.push(`maxlength="${CAMPO_MAX[f.name]}"`);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 if (f.name==='numero_control') out.push('pattern="[0-9]{8}" inputmode="numeric" title="La matrícula debe contener 8 dígitos"');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 if (f.name==='usuario_login') out.push('pattern="[A-Za-z0-9._-]{3,80}" title="Letras, números, puntos, guiones y guiones bajos" autocomplete="username"');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 if (f.name==='telefono_internacional') out.push('pattern="[0-9 ()-]{4,20}" inputmode="tel" placeholder="Número, con código de área" title="Elige el país a la izquierda y escribe solo el número nacional; también puedes pegar +prefijo y número" maxlength="20"');
 else if (f.name.toLowerCase().includes('telefono')) out.push('pattern="[0-9]{10}" inputmode="numeric" data-solo-digitos="10" title="10 dígitos, solo números"');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if (f.name.toLowerCase().includes('correo')) out.push('autocomplete="email"');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if (NUMERO_RANGOS[f.name]) out.push(`min="${NUMERO_RANGOS[f.name][0]}" max="${NUMERO_RANGOS[f.name][1]}"`);
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return out.join(' ');
}


// [BÁSICO] Función/método openForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function openForm(key,id=null,preset={}){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const m=findMeta(key);if(!m||!m.editable)return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const externo=key==='lugares'&&state.page==='planteles';const ruta=externo?(id===null?'lugar-registrar':'lugar-editar'):preset.soloCupos?'cupos':id===null?'registrar':'editar';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const params={};if(id!==null)params.id=String(id);for(const k of ['id_grupo','ambito_espacio','tipo_plantel','nombre_lugar','entidad_federativa','municipio','localidad','institucion','id_plantel_destino','nombre_plantel','id_estudiante','id_actividad'])if(preset[k]!=null)params[k]=String(preset[k]);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(window.SGAEPaginas?.abrir('jefatura',externo?'planteles':key,ruta,params))return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let existing=id!==null&&!externo?state.rows.find(x=>Number(x.id)===id):null;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(id!==null && (key==='grupos'||(!existing&&window.SGAEPaginas?.sub('jefatura')?.action==='form'))){
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{existing=await api(`/api/jefe/datos/${key}/${id}`);}
  catch(error){notify('No se pudo cargar el grupo completo: '+error.message,true);return;}
 }
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(id!==null&&!existing){notify('No se encontró el registro. Actualiza la tabla.',true);return;}
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.editing=id;state.formResource=key;state.formMeta=m;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 el('editor-title').textContent=id===null?`Registrar · ${m.title}`:`Modificar · ${m.title}`;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('edit-fields').innerHTML='<div class="loading">Cargando catálogos…</div>';
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('form-message').className='error hidden';el('edit-overlay').classList.remove('hidden');
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='inscripciones'){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   el('editor-title').textContent=id===null?'Inscribir estudiante a grupo':'Editar inscripción';
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   await renderInscripcionForm(m,id,preset,existing);
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return;
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='grupos'&&preset.soloCupos===true&&id!==null){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   el('editor-title').textContent='Administrar cupos · '+(existing.nombre_grupo||'Grupo');
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
   el('edit-fields').innerHTML=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-1", [`${Number(existing.cupo_maximo)}`, `${Number(existing.cupo_maximo)}`, `${escapeH(existing.cupo_liberado??'')}`]);
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return;
  }
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const fields=m.fields.filter(f=>!f.readonly && !(id!==null && f.name==='contrasenaNueva')
   && !(id!==null && key==='inventario' && f.name==='existencia_inicial')
   && !(key==='grupos' && f.name==='cupo_liberado'));  
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let lugaresGrupo=[];
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const plantillaLocal=['actividades','grupos'].includes(key), controles={};
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let html=key==='alumnos' && id===null?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-2", []):'';
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const invOpc=key==='inventario'?await api('/api/jefe/inventario/opciones').catch(()=>null):null;
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const f of fields){
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   let val=existing?.[f.name]??preset[f.name]??'';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(key==='actividades'&&id===null&&val===''){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(f.name==='creditos')val='0.50';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(f.name==='estado_publicacion')val='Borrador';
   }
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(key==='inventario'&&f.name==='tipo_conjunto'&&val==='Unisex')val='Genérico';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(id===null && key==='inventario' && f.name==='unidad')val='pieza';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(id===null && key==='lugares' && f.name==='ambito_espacio')val=preset.ambito_espacio||'Interno';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(id===null && key==='planteles' && f.name==='tipo_plantel')val=preset.tipo_plantel||'Otro destino';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(id!==null && key==='inventario' && f.name==='tipo_articulo' && !val)val='Otro';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(id===null && key==='inventario' && ['existencia_inicial','punto_reorden'].includes(f.name))val=0;
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(key==='lugares'&&f.name==='nombre_lugar'&&typeof stripLocationTag==='function')val=stripLocationTag(val);
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   let control='';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(f.type==='ref'){
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const items=key==='grupos'&&f.name==='id_lugar'?await api('/api/jefe/lugares/por-ambito?ambito=Interno'):await loadReference(f.ref);const refMeta=findMeta(f.ref);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(key==='grupos'&&f.name==='id_lugar')lugaresGrupo=items;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const opciones=key==='grupos'&&f.name==='id_empleado'
      ?items.filter(x=>String(x.EstadoEmpleado||'').toLowerCase()==='activo'||String(x.id)===String(val))
      :key==='grupos'&&f.name==='id_lugar'?items.filter(x=>x.lugar_activo===true||x.lugar_activo===1||String(x.id)===String(val)):items;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const encontrado=opciones.some(x=>String(x.id)===String(val));
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    control=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-3", [`${f.name}`, `${f.name}`, `${f.required?'required':''}`])+
      opciones.map(x=>`<option value="${x.id}" ${String(x.id)===String(val)?'selected':''}>${escapeH(optionLabel(x,refMeta))}</option>`).join('')+
      (val!==''&&val!==null&&!encontrado?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-4", [`${escapeH(val)}`, `${escapeH(val)}`]):'')+'</select>';
   }else if(key==='grupos'&&f.name==='nombre_grupo'){
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    control=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-5", [`${escapeH(val||'AUTO')}`]);
   }else if(key==='grupos'&&f.name==='horario_texto'){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const horario=HorarioGrupo.html('edit-horario_texto',val);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    controles[f.name]=horario;
    // [BÁSICO] Instrucción continuestatement: realiza el paso que aparece en esta línea dentro del bloque.
    continue;
   }else if(f.type==='carrera'){
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const items=await api('/api/jefe/carreras');
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const visible=items.filter(x=>x.activo===true||x.activo===1||String(x.codigo)===String(val));
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    control=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-6", [`${f.name}`, `${f.name}`, `${f.required?'required':''}`])+
      visible.map(x=>`<option value="${escapeH(x.codigo)}" ${String(x.codigo)===String(val)?'selected':''}>${escapeH(x.nombre)}</option>`).join('')+'</select>';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(val&&!visible.some(x=>String(x.codigo)===String(val)))control=control.replace('</select>',SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-7", [`${escapeH(val)}`, `${escapeH(val)}`]));
   }else if(f.type==='pais'){
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const respuesta=await fetch('/compartido/datos/paises-iso3166.json',{credentials:'same-origin'});
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if(!respuesta.ok)throw Error('No se pudo cargar el catálogo de países (ISO 3166).');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const paises=await respuesta.json();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const actual=String(val||'').toUpperCase();
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    control=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-8", [`${f.name}`, `${f.name}`])+
      paises.map(x=>`<option value="${escapeH(x.codigo)}" ${String(x.codigo)===actual?'selected':''}>${escapeH(x.nombre)} (${escapeH(x.codigo)})</option>`).join('')+
      (actual&&!paises.some(x=>x.codigo===actual)?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-9", [`${escapeH(actual)}`, `${escapeH(actual)}`]):'')+'</select>';
   }else if(f.type==='genero'){
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const items=await api('/api/jefe/generos');
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const visible=items.filter(x=>x.activo===true||x.activo===1||String(x.codigo)===String(val));
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    control=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-10", [`${f.name}`, `${f.name}`, `${f.required?'required':''}`])+
      visible.map(x=>`<option value="${escapeH(x.codigo)}" ${String(x.codigo)===String(val)?'selected':''}>${escapeH(x.nombre)}${x.activo===false||x.activo===0?' (inactivo)':''}</option>`).join('')+'</select>';
   }else if(f.name==='titulo'&&window.SGAEIconos){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const lista=SGAEIconos.TITULOS,valido=lista.some(([a])=>a===val);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    control=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-11", [`${val&&!valido?`— Valor anterior «${escapeH(val)}»: elige un título oficial —`:'— Sin título —'}`])+
      lista.map(([a,c])=>`<option value="${escapeH(a)}" ${a===val?'selected':''}>${escapeH(c)} (${escapeH(a)})</option>`).join('')+'</select>';
   }else if(key==='eventos'&&f.name==='estado_evento'){
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    control=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-12", [`${f.name}`, `${f.name}`, `${escapeH(val)}`]);

   }else if(f.type==='enum'){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let options=String(f.ref||'').split('|');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(invOpc?.[f.name]){options=[...invOpc[f.name]];if(f.name!=='tipo_conjunto'&&!options.includes('Otro'))options.push('Otro');}
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const unidadLegada=key==='inventario' && f.name==='unidad' && val && !options.includes(String(val));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tipoLegado=key==='grupos'&&f.name==='tipo_grupo'&&val&&!options.includes(String(val));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(val && !options.includes(String(val)) && !unidadLegada&&!tipoLegado)options=[String(val),...options];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const aviso=tipoLegado?`— Tipo anterior ${escapeH(val)}: selecciona tipo válido —`:unidadLegada?`— Valor anterior ${escapeH(val)}: selecciona una unidad válida —`:'— Seleccionar —';
    // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    control=`<select name="${f.name}" id="edit-${f.name}" ${f.required||tipoLegado?'required':''}><option value="" ${unidadLegada||tipoLegado?'selected':''}>${aviso}</option>`+
      options.map(x=>`<option value="${escapeH(x)}" ${String(x)===String(val)?'selected':''}>${escapeH(x)}</option>`).join('')+'</select>';
   }else if(key==='grupos'&&f.name==='sesion_conjunta'){
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    control=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-13", [`${val===true||val===1?'checked':''}`]);
   }else if(f.type==='bool'){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const valorBool=id===null?(!['periodo_actual','sesion_conjunta'].includes(f.name)):val;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    control=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-14", [`${f.name}`, `${f.name}`, `${valorBool===false||valorBool===0||valorBool==='false'||valorBool==='0'?'':'checked'}`]);
    }else if(key==='alumnos'&&f.name==='idioma_comunicacion'){
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    control=window.SGAEFormularios.idiomaHTML(val,atributosCampo(f),escapeH);
   }else if(key==='alumnos'&&f.name==='semestre_actual'&&id===null){
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    control=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-15", [`${f.name}`, `${f.name}`, `${Array.from({length:11},(_,i)=>i+2).map(n=>`<option value="${n}" ${String(n)===String(val)?'selected':''}>${n}</option>`).join('')}`]);
   }else if(f.type==='textarea'){
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    control=`<textarea name="${f.name}" id="edit-${f.name}" ${atributosCampo(f)} ${f.required?'required':''}>${escapeH(val)}</textarea>`;
   }else{
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    let type={int:'number',decimal:'number',date:'date',datetime:'datetime-local',time:'time',password:'password'}[f.type]||'text';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(f.name.toLowerCase().includes('correo')) type='email';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const step=type==='number'?(key==='actividades'&&f.name==='creditos'?'0.01':'1'):'';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const value=type==='datetime-local'&&val?String(val).replace(' ','T').slice(0,16)
      :type==='date'?fechaSoloDia(val):type==='time'&&val?String(val).slice(0,5):val;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const provisional=key==='alumnos'&&id!==null&&f.name==='numero_control'&&String(value).startsWith('REG-');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const fechaPeriodo=key==='periodos'&&type==='date'&&f.name==='fecha_inicio';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const plazoPeriodo=key==='periodos'&&type==='date'&&['fecha_fin','fecha_limite_cambios','fecha_cierre_inscripcion','fecha_limite_calificaciones'].includes(f.name);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const marcaPlazo=plazoPeriodo?`data-sgae-periodo-plazo="true" data-sgae-fecha-original="${id!==null?escapeH(fechaSoloDia(existing?.[f.name]??'')):''}"`:'';
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    control=`<input ${fechaPeriodo?'data-sgae-historico="true"':''} ${marcaPlazo} id="edit-${f.name}" name="${f.name}" type="${type}" value="${escapeH(value)}" ${provisional?'disabled title="Se vincula mediante NoControl"':atributosCampo(f)} ${step?'step="'+step+'"':''} ${f.required?'required':''} ${type==='password'?'autocomplete="new-password" minlength="8"':''}>`;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(key==='alumnos'&&f.name==='telefono_internacional'&&window.SGAEPrefijos)
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     control=SGAEPrefijos.renderControl(control);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(key==='inventario'&&f.name==='tipo_otro'){
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     control=control.replace('<input ','<input list="dl-tipo-otro" maxlength="60" placeholder="Ej. Balones, Instrumentos" ')+
      SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-16", [`${(invOpc?.tipo_otro||[]).map(x=>`<option value="${escapeH(x)}">`).join('')}`]);
    }
   }
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(key==='alumnos' && id===null && ['correoEstudiante','telefono_internacional'].includes(f.name))
     // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
     control=control.replace(/(<input\b[^>]*)(>)/, '$1 required$2');
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(key==='actividades'&&f.name==='creditos')control+=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-17", []);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(plantillaLocal){controles[f.name]=control;continue;}
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
   html+=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-18", [`${f.type==='textarea'?'full':''}`, `${escapeH(f.name)}`, `${escapeH(key)}`, `${escapeH(f.name)}`, `${f.name}`, `${escapeH(['Estado','Situación'].includes(f.label)?'Estatus':f.label)}`, `${f.required||(key==='alumnos'&&id===null&&['correoEstudiante','telefono_internacional'].includes(f.name))?' *':''}`, `${control}`]);
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(key==='eventos'&&f.name==='id_lugar')html+=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-19", []);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(key==='inventario'&&['tipo_baile','estilo_vestuario','tipo_tablero'].includes(f.name))
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    html+=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-20", [`${f.name}`, `${f.name}`, `${escapeH(f.label.toLowerCase())}`, `${f.name}`]);
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='lugares'&&typeof mapPointOptionsHTML==='function'){
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const current=existing?.nombre_lugar||'';
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const point=mapPointValueFor(current), mapType=point.split(':')[0];
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
   html+=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-21", [`${mapType==='campus'}`, `${mapType==='unidad'}`, `${mapType==='campus'?'selected':''}`, `${mapType==='unidad'?'selected':''}`, `${mapType?'':'disabled'}`, `${mapPointOptionsHTML(point,mapType)}`]);
  }
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='inventario')html+=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-22", []);
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='movimientos')html+=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-23", []);
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(plantillaLocal)html=await SGAEPlantillas.render(key+'/formulario',controles);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  el('edit-fields').innerHTML=html;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='alumnos'){window.SGAEFormularios.organizarEstudiante(el('edit-fields'));window.SGAEFormularios.montarIdioma(el('edit-fields'));}
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='eventos')window.SGAEFormularios.organizarEvento(el('edit-fields'),existing?.estado_evento==='Cancelado');
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  normalizarTelefonos(el('edit-fields'));
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='alumnos')window.SGAEPrefijos?.montar(el('edit-fields'));
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(window.SGAEMapa&&(key==='grupos'||key==='eventos')){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
   SGAEMapa.vincular(el('edit-id_lugar'),el('mapa-lugar-form'),x=>{
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const lugar=(key==='grupos'?lugaresGrupo:(state.refCache.lugares||[])).find(l=>String(l.id)===x.value);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return lugar||'';
   });
  }
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(window.SGAEMapa&&key==='lugares'&&el('edit-map-point')){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
   el('edit-map-point').closest('.field').insertAdjacentHTML('afterend',SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/08-open-form#openForm-24", []));
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
   SGAEMapa.vincularSelectorLugar(el('edit-map-point'),el('mapa-lugar-form'),el('edit-nombre_lugar'),el('edit-ambito_espacio'),el('edit-map-type'));
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
   SGAEMapa.vincularBotonesSede(el('edit-map-type'),el('edit-map-buttons'));
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='constancias'&&id===null)await limitarConstanciasElegibles(preset);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='grupos'){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
   HorarioGrupo.montar(el('edit-fields'));
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const tipoHorario=el('edit-tipo_grupo');const limiteHorario=()=>HorarioGrupo.tipoGrupo(el('edit-fields'),tipoHorario?.value);tipoHorario?.addEventListener('change',limiteHorario);limiteHorario();
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const nombre=el('edit-nombre_grupo'), actividad=el('edit-id_actividad'), periodo=el('edit-id_periodo'), ayuda=el('grupo-nombre-ayuda');
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   let revision=0;
   // [BÁSICO] Función/método actualizarNombres: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
   async function actualizarNombres(){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const turno=++revision;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!nombre||!ayuda)return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    nombre.value='AUTO';
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!actividad?.value||!periodo?.value||!tipoHorario?.value){ayuda.textContent='Selecciona actividad, periodo y tipo.';return;}
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    ayuda.textContent='Consultando nombre automático…';
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const params=new URLSearchParams({actividad:actividad.value,periodo:periodo.value,tipo:tipoHorario.value});
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     if(id!==null)params.set('excluir',String(id));
     // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const respuesta=await api('/api/jefe/grupos/nombres-disponibles?'+params.toString());
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
     if(turno!==revision||!nombre.isConnected)return;
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     nombre.value=respuesta.automatico||'AUTO';
     // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
     ayuda.textContent=respuesta.automatico?'Asignación automática para '+tipoHorario.value+'. El servidor confirma al guardar.':'No quedan nombres disponibles para este tipo.';
    }catch(error){if(turno===revision&&nombre.isConnected)ayuda.textContent='No se pudo consultar; el servidor asignará al guardar.';}
   }
   // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
   actividad?.addEventListener('change',actualizarNombres);periodo?.addEventListener('change',actualizarNombres);tipoHorario?.addEventListener('change',actualizarNombres);
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   actualizarNombres();
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(id!==null && !existing.id_empleado && existing.docente_texto){
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const campo=el('edit-id_empleado');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const nota=document.createElement('p');nota.className='hint';
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    nota.textContent='Docente histórico: '+existing.docente_texto+'. Selecciona un empleado activo para vincularlo, o déjalo sin cambios.';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    campo?.closest('.field')?.appendChild(nota);
   }
  }
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  el('crear-periodo-desde-grupo')?.addEventListener('click',async()=>{
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!confirm('Se cerrará el formulario de grupo para crear el periodo escolar. Los datos del grupo que no guardaste se perderán. ¿Continuar?'))return;
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(window.SGAEPaginas?.abrir('jefatura','periodos','registrar'))return;closeForm();if(window.SGAEPaginas?.cambio('jefatura','periodos',{nuevo:'1'}))return;await navigate('periodos');await openForm('periodos');
  });
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='inventario')configurarCamposVestuario();
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='lugares'){
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   configurarLugarInternoExterno();
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(state.page==='lugares'){
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const ambito=el('edit-ambito_espacio');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(ambito){ambito.value='Interno';ambito.dispatchEvent(new Event('change'));
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     ambito.disabled=true;ambito.closest('.field')?.classList.add('hidden');}
   }
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='lugares'||key==='planteles')configurarMunicipiosINEGI();
 }catch(e){el('edit-fields').innerHTML='';el('form-message').textContent=e.message;el('form-message').className='error';notify('No se pudo abrir el formulario: '+e.message,true);}
}