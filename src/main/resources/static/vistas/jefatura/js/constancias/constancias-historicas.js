// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/constancias/constancias-historicas.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método renderHistoricasPendientes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderHistoricasPendientes(){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Regularización histórica','Constancias','Autoriza el cotejo de identidad y evidencia de folios antiguos antes de que Secretaría los emita.');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=await api('/api/constancias-historicas/pendientes');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la f…
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/constancias-historicas#renderHistoricasPendientes-1", [`${rows.map(x=>SGAEVistaHTML.render("vistas/jefatura/constancias/constancias-historicas#fragmento-1", [`${escapeH(x.matricula)}`, `${escapeH(x.alumno)}`, `${escapeH(x.actividad)}`, `${escapeH(x.calificacion)}`, `${escapeH(x.folio)}`, `${Number(x.autorizada)===1?'<span class="tag">Autorizada, pendiente de emisión</span>':SGAEIconos.boton('validar','Revisar expediente',`data-autorizar-hist="${Number(x.id)}"`,'primario')}`])).join('')||'<tr><td colspan="6">No hay folios pendientes.</td></tr>'}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('page-body').querySelectorAll('[data-autorizar-hist]').forEach(btn=>btn.addEventListener('click',async()=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const id=Number(btn.dataset.autorizarHist),x=rows.find(r=>Number(r.id)===id);
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const inscripcion=prompt(`Selecciona el ID de la inscripción del documento original (${x?.fecha_original||'sin fecha registrada'}): ${x?.inscripciones||'sin opciones'}`);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!inscripcion||!/^\d+$/.test(inscripcion))return;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const referencia=prompt(`Referencia del documento cotejado para ${x?.alumno||'el estudiante'} (folio o acta):`);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(referencia===null)return;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const justificacion=prompt('Justificación documental (mínimo 30 caracteres). Incluye la evidencia de identidad y de acreditación histórica:');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(justificacion===null)return;
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!confirm('Confirma que comprobaste la identidad y el documento original. Esta autorización permite que Secretaría emita el folio histórico.'))return;
   // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   try{
     // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
     await api(`/api/constancias-historicas/${id}/autorizar`,{method:'POST',body:JSON.stringify({
       // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
       id_inscripcion:Number(inscripcion),referencia:referencia.trim(),justificacion:justificacion.trim(),identidadCotejada:true,confirmacion:'AUTORIZAR'})});
     // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
     await renderHistoricasPendientes();notify('Autorización documental guardada. Secretaría ya puede emitir el folio.');
   }catch(e){notify(e.message,true);}
 }));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar','line',()=>navigate('historicas'));
}
