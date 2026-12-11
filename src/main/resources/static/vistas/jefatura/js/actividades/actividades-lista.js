// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/actividades/actividades-lista.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método categoriaActividad: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function categoriaActividad(item) {
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const registro=(state.refCache.categorias||[]).find(c=>String(c.id)===String(item.id_categoria));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const catalogo=registro?.nombre_categoria || registro?.nombre || refLabel('categorias',item.id_categoria);
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 return String(catalogo || item.nombre_categoria || item.categoria || 'Sin categoría').trim() || 'Sin categoría';
}

// [BÁSICO] Función/método estadoActividad: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function estadoActividad(item) {
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 return String(item.estado_publicacion || item.estado_actividad || 'Sin definir');
}

// [BÁSICO] Función/método filaActividad: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function filaActividad(item, meta, columnas, plantilla) {
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const id=Number(item.id);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const nombre=String(item.nombre_actividad || '(Sin nombre)');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const tipo=String(item.tipo_actividad || '').trim();
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const estado=estadoActividad(item);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const creditos=item.creditos ?? item.creditos_complementarios;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const buscar=[nombre,tipo,estado,categoriaActividad(item),item.descripcion_actividad||''].join(' ').toLocaleLowerCase('es');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return SGAEPlantillas.rellenar(plantilla,{
  id, buscar:escapeH(buscar),estado:escapeH(estado),nombre:escapeH(nombre),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  subtipo:tipo?`<span class="actividad-subtipo">${escapeH(tipo)}</span>`:'',
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  creditos:creditos===null||creditos===undefined||creditos===''?'—':escapeH(creditos),
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  editar:meta?.editable?SGAEIconos.boton('editar','Editar',`data-act="edit" data-id="${id}"`):'',
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  eliminar:meta?.deletable||meta?.hardDeletable?SGAEIconos.boton('eliminar','Eliminar',`data-act="remove" data-id="${id}"`,'peligro'):''
 });
}



// [BÁSICO] Función/método renderActividades: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderActividades(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const m=findMeta('actividades');
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Actividades','Catálogo de actividades',
   'Lista por categorías. Eliminar borra la actividad; si tiene grupos o inscripciones, se desactiva y conserva su historial.');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=await api('/api/jefe/datos/actividades');
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.rows=rows;state.displayRows=rows;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cols=columns(rows,m?.fields||[],'actividades');
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.cols=cols;
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 await Promise.all([preloadReferences(cols),loadReference('categorias').catch(()=>[])]);
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const tipos=[...new Set(rows.map(categoriaActividad))].sort((a,b)=>a.localeCompare(b,'es'));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const agrupadas=new Map(tipos.map(cat=>[cat,rows.filter(r=>categoriaActividad(r)===cat)
     .sort((a,b)=>String(a.nombre_actividad||'').localeCompare(String(b.nombre_actividad||''),'es'))]));
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const [listado, categoriaHTML, filaHTML]=await Promise.all(['listado','categoria','fila'].map(n=>SGAEPlantillas.cargar('actividades/'+n)));
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const secciones=rows.length?tipos.map(cat=>SGAEPlantillas.rellenar(categoriaHTML,{
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  categoria:escapeH(cat),cantidad:agrupadas.get(cat).length,
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  filas:agrupadas.get(cat).map(r=>filaActividad(r,m,cols,filaHTML)).join('')
 })).join(''):'<div class="empty">No hay actividades registradas.</div>';
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=SGAEPlantillas.rellenar(listado,{
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  categorias:tipos.map(t=>`<option value="${escapeH(t)}">${escapeH(t)}</option>`).join(''),
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  estados:[...new Set(rows.map(estadoActividad))].sort((a,b)=>a.localeCompare(b,'es')).map(e=>`<option value="${escapeH(e)}">${escapeH(e)}</option>`).join(''),
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  contador:rows.length,secciones,leyenda:SGAEIconos.leyenda(['editar','eliminar'])
 });
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
aplicarFiltros=()=>{
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const consulta=el('actividad-buscar').value.trim().toLocaleLowerCase('es');
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const categoria=el('actividad-tipo').value;
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const estado=el('actividad-estado').value;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const visibles=[];
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
   document.querySelectorAll('#result-table .actividades-tipo').forEach(section=>{
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const tipo=section.dataset.tipo;
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     let cantidad=0;
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
     section.querySelectorAll('tr[data-actividad-id]').forEach(tr=>{
       // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
       const visible=(!consulta||(tr.dataset.buscar||'').includes(consulta))&&
             (!categoria||categoria===tipo)&&(!estado||estado===tr.dataset.estado);
       // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
       tr.hidden=!visible;
       // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
       if(visible){cantidad++; const item=rows.find(x=>Number(x.id)===Number(tr.dataset.actividadId));if(item)visibles.push(item);}
     });
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     section.hidden=cantidad===0;
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
     section.querySelector('[data-contador-tipo]').textContent=cantidad+' actividad(es)';
   });
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   state.displayRows=visibles;
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   el('actividades-counter').textContent=`${visibles.length} de ${rows.length} actividades`;
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const sinResultados=el('actividades-vacio');if(sinResultados)sinResultados.hidden=visibles.length>0;
 };
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 for(const id of ['actividad-buscar','actividad-tipo','actividad-estado']){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
   el(id).addEventListener(id==='actividad-buscar'?'input':'change',id==='actividad-tipo'?()=>window.SGAEPaginas?.filtrar('jefatura','actividades',el(id).value)||aplicarFiltros():aplicarFiltros);
 }
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const aviso=document.createElement('div');aviso.id='actividades-vacio';aviso.className='empty';aviso.textContent='Ninguna actividad coincide con los filtros.';
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 aviso.hidden=true;el('result-table').append(aviso);
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(m?.editable)button('+ Nueva actividad','primary',()=>openForm('actividades'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar','line',()=>navigate('actividades'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Exportar Excel','line',()=>downloadXLSX(state.displayRows,state.cols,'sgae_actividades'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Exportar CSV','line',()=>downloadCSV(state.displayRows,state.cols,'sgae_actividades'));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const f=window.SGAEPaginas?.filtro('jefatura','actividades')||{};window.SGAEPaginas?.seleccionar(el('actividad-tipo'),f.cat);aplicarFiltros();
}
