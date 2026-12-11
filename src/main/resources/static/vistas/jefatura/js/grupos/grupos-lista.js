// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/grupos/grupos-lista.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método renderGrupos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderGrupos(){
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.grupoEstudiantesToken=(state.grupoEstudiantesToken||0)+1;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const m=findMeta('grupos');
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Grupos y cupos','Catálogo por tipo y categoría','Extraescolares y selectivos separados por categoría;  los cupos se calculan con las inscripciones vigentes.');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=await api('/api/jefe/grupos/clasificados');
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.rows=rows; state.displayRows=rows;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const ordenCategoria=['Deportiva','Cultural','Cívica','Académica'];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const prioridad=c=>ordenCategoria.includes(c)?ordenCategoria.indexOf(c):ordenCategoria.length;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const categorias=[...new Set(rows.map(x=>x.categoria||'Sin categoría'))].sort((a,b)=>prioridad(a)-prioridad(b)||a.localeCompare(b,'es'));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const tipos=['Extraescolar','Selectivo',...new Set(rows.map(g=>g.tipo_grupo||'Tipo por revisar').filter(t=>!['Extraescolar','Selectivo'].includes(t)))];
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const [listado,categoriaHTML,filaHTML]=await Promise.all(['listado','categoria','fila'].map(n=>SGAEPlantillas.cargar('grupos/'+n)));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const secciones=tipos.map(tipo=>{
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const porTipo=rows.filter(g=>(g.tipo_grupo||'Tipo por revisar')===tipo);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const titulo=tipo==='Extraescolar'?'Extraescolares':tipo==='Selectivo'?'Selectivos':tipo;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const contenido=categorias.map(cat=>{
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const seccion=porTipo.filter(g=>(g.categoria||'Sin categoría')===cat);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!seccion.length)return '';
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const filas=seccion.map(g=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const max=Number(g.cupo_liberado??g.cupo_maximo??0), inscritos=Number(g.inscritos??0);
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const pct=max>0?Math.min(100,Math.round(100*inscritos/max)):0;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const buscar=[cat,g.nombre_grupo,g.actividad,g.docente_texto,g.horario_texto,g.periodo,g.estado_grupo,g.tipo_grupo].join(' ').toLocaleLowerCase('es');
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const acciones=[
    m?.editable?SGAEIconos.boton('editar','Editar','data-grupo-accion="editar"')+SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-1", []):'',
    SGAEIconos.boton('estudiantes','Ver estudiantes','data-grupo-accion="alumnos"'),
    SGAEIconos.boton('inscribir','Inscripción excepcional (solo si no puede desde el portal)','data-grupo-accion="inscribir"'),
    m?.deletable?SGAEIconos.boton('desactivar','Desactivar grupo (conservar historial)','data-grupo-accion="desactivar"'+(['Activo','Planeacion'].includes(g.estado_grupo)?'':' disabled')):'',
    m?.editable&&inscritos>0?SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-2", []):'',
    m?.hardDeletable?SGAEIconos.boton('eliminar','Eliminar grupo definitivamente','data-grupo-accion="definitivo"','peligro'):''
   ].join('');
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return SGAEPlantillas.rellenar(filaHTML,{buscar:escapeH(buscar),id:Number(g.id),nombre:escapeH(g.nombre_grupo),
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    actividad:escapeH(g.actividad),tipo:escapeH(g.tipo_grupo||'Tipo por revisar'),periodo:escapeH(g.periodo),
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    docente:escapeH(g.docente_texto||'Sin asignar'),horario:escapeH(g.horario_texto||'Sin horario'),
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    detalle:SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-3", [`${inscritos}`, `${max}`, `${Number(g.cupo_maximo??0)}`, `${pct}`, `${pct}`]),estado:SGAEIconos.estatus(g.estado_grupo||'Sin estatus'),acciones});
  }).join('');
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return SGAEPlantillas.rellenar(categoriaHTML,{categoria:escapeH(cat),tipo:escapeH(tipo),cantidad:seccion.length,filas,columna_detalle:"Cupo ocupado"});
 }).join('');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-4", [`${escapeH(tipo)}`, `${escapeH(titulo)}`, `${porTipo.length}`, `${contenido||SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-5", [])}`]);
 }).join('');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=SGAEPlantillas.rellenar(listado,{
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  categorias:categorias.map(c=>`<option value="${escapeH(c)}">${escapeH(c)}</option>`).join(''),contador:rows.length,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  vacio:rows.length?'':'<div class="empty">No hay grupos registrados.</div>',secciones,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  leyenda:SGAEIconos.leyenda(['editar','estudiantes','inscribir',['desactivar','Desactivar (conservar historial)'],['eliminar','Eliminar definitivamente']])
 });
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const buscar=el('grupos-buscar'),seleccion=el('grupos-categoria'),seleccionTipo=el('grupos-tipo');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
filtrar=()=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const q=buscar.value.trim().toLocaleLowerCase('es');const cat=seleccion.value;const tipo=seleccionTipo.value;let n=0;
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
   document.querySelectorAll('#grupos-secciones .categoria-grupo').forEach(sec=>{
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const showCat=(!cat||sec.dataset.categoria===cat)&&(!tipo||sec.dataset.tipo===tipo);let visible=0;
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     sec.querySelectorAll('tbody tr').forEach(tr=>{const show=showCat&&(!q||tr.dataset.grupoSearch.includes(q));tr.hidden=!show;if(show){visible++;n++;}});
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     sec.hidden=visible===0;
   });
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
   document.querySelectorAll('#grupos-secciones .grupos-tipo-seccion').forEach(sec=>{sec.hidden=(!!tipo&&sec.dataset.tipo!==tipo)||((!!q||!!cat)&&!Array.from(sec.querySelectorAll('.categoria-grupo')).some(c=>!c.hidden));});
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   el('grupos-resultado').textContent=`${n} de ${rows.length} grupos`;
 };
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const f=globalThis.SGAEPaginas?.filtro('jefatura','grupos')||{};globalThis.SGAEPaginas?.seleccionar(seleccion,f.cat);globalThis.SGAEPaginas?.seleccionar(seleccionTipo,f.tipo);
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 buscar.addEventListener('input',filtrar);const cambiar=()=>globalThis.SGAEPaginas?.filtrar('jefatura','grupos',seleccion.value,seleccionTipo.value)||filtrar();seleccion.addEventListener('change',cambiar);seleccionTipo.addEventListener('change',cambiar);if(globalThis.SGAEPaginas)filtrar();
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('grupos-secciones').addEventListener('click',async ev=>{
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const btn=ev.target.closest('[data-grupo-accion]');if(!btn||btn.disabled)return;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const tr=btn.closest('tr');const id=Number(tr.dataset.id);const grupo=rows.find(r=>Number(r.id)===id);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!grupo)return;
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   try{switch(btn.dataset.grupoAccion){
     case 'editar':await openForm('grupos',id);break;
     case 'cupos':await openForm('grupos',id,{soloCupos:true});break;
     case 'alumnos':await renderGroupStudents(id,grupo?.nombre_grupo||'');break;
     case 'inscribir':await openForm('inscripciones',null,{id_grupo:id});break;
     case 'desactivar':await cambiarEstadoOBorrarGrupo(grupo,false);break;
     case 'definitivo':await cambiarEstadoOBorrarGrupo(grupo,true);break;
     case 'bajas':await renderGroupStudents(id,grupo.nombre_grupo||'');break;
   }}catch(error){notify(error.message||'No se pudo completar la acción.',true);}
 });
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(m?.editable)button('+ Nuevo grupo','primary',()=>openForm('grupos'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 button('Inscripciones del periodo','line',()=>renderInscripcionesDelPeriodo().catch(error=>notify(error.message,true)));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar','line',()=>navigate('grupos'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Exportar Excel','line',()=>downloadXLSX(rows,[
  {name:'categoria',label:'Categoría'},{name:'nombre_grupo',label:'Grupo'},{name:'actividad',label:'Actividad'},
  {name:'periodo',label:'Periodo'},{name:'docente_texto',label:'Docente'},
  {name:'tipo_grupo',label:'Tipo'},{name:'inscritos',label:'Inscritos'},{name:'cupo_maximo',label:'Capacidad total'},{name:'cupo_liberado',label:'Cupo liberado (vacío = capacidad total)'},
  {name:'estado_grupo',label:'Estado'}],'sgae_grupos_categorias'));
}

// [BÁSICO] Función/método cambiarEstadoOBorrarGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cambiarEstadoOBorrarGrupo(grupo, definitivo){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!grupo||state.busy)return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const meta=findMeta('grupos');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(definitivo?!meta?.hardDeletable:!meta?.deletable)return;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!definitivo&&!['Activo','Planeacion'].includes(grupo.estado_grupo))return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const id=Number(grupo.id);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!Number.isSafeInteger(id)||id<=0)return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const nombre=`${grupo.actividad} — ${grupo.nombre_grupo} (${grupo.periodo})`;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(definitivo){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(prompt(`Eliminar definitivamente «${nombre}» (#${id}).\nEsta operación no se puede deshacer. Si hay historial relacionado, se rechazará sin desactivar el grupo.\nEscribe ELIMINAR para confirmar:`)!=='ELIMINAR')return;
 }else if(!confirm(`¿Desactivar «${nombre}»?\nSe conservarán sus datos e historial. No se permitirán nuevas inscripciones.`))return;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.busy=true;
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const resultado=await api(`/api/jefe/datos/grupos/${id}${definitivo?'/definitivo':''}`,definitivo?
   {method:'DELETE',body:JSON.stringify({confirmacion:'ELIMINAR',id:String(id)})}:{method:'DELETE'});
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  state.refCache={};
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  try{await navigate('grupos');}catch(e){notify((resultado?.mensaje||'Operación realizada.')+' Pulsa Actualizar para recargar.',true);return;}
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  notify(resultado?.mensaje||(definitivo?'Grupo eliminado definitivamente.':'Grupo desactivado. Historial conservado.'));
 }catch(e){notify(e.message+(definitivo?' No se solicitó la desactivación.':''),true);}
 finally{state.busy=false;}
}


