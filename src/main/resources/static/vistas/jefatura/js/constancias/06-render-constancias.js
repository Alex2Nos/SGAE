// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/constancias/06-render-constancias.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';




// [BÁSICO] Función/método renderConstancias: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderConstancias(){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Constancias','Por grupo','Revisa qué estudiantes tienen constancia generada en cada grupo.');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const [grupos]=await Promise.all([
  api('/api/jefe/datos/grupos'),
  loadReference('actividades').catch(()=>[])
 ]);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!grupos.length){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#renderConstancias-1", []);
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  button('Actualizar','line',()=>navigate('constancias'));
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  button('Consultar todas las constancias','line',abrirConstanciasGlobal);return;
 }
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const grupoCards=grupos.map(g=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const nombre=g.nombre_grupo||'(Sin nombre)';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const actLabel=refLabel('actividades',g.id_actividad)||'—';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const estado=g.estado_grupo||'';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const estadoStyle={
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   'Activo':'background:#e8f5e9;color:#2e7d32','Activa':'background:#e8f5e9;color:#2e7d32',
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   'Concluido':'background:#f2f4f7;color:#667085','Cerrado':'background:#fde8e8;color:#a62f34',
  }[estado]||'background:#f2f4f7;color:#344054';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const inscritos=Number(g.lugares_reservados||0);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const searchText=(nombre+' '+actLabel+' '+estado).toLowerCase();
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-1", [`${escapeH(searchText)}`, `${escapeH(nombre)}`, `${escapeH(actLabel)}`, `${estado?`<span class="tag" style="${estadoStyle}">${escapeH(estado)}</span>`:''}`, `${inscritos}`, `${g.id}`, `${escapeH(nombre)}`, `${g.id_actividad||0}`]);
 }).join('');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#renderConstancias-2", [`${grupos.length}`, `${grupoCards}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 el('search-grp-const').addEventListener('input',e=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const q=e.target.value.trim().toLowerCase();let n=0;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  document.querySelectorAll('#result-table .gcard').forEach(c=>{
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const show=!q||(c.dataset.search||'').includes(q);c.style.display=show?'':'none';if(show)n++;
  });
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las ins…
  const ctr=el('grp-const-counter');if(ctr)ctr.textContent=q?`${n} de ${grupos.length} grupo(s)`:grupos.length+' grupo(s)';
 });
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar','line',()=>navigate('constancias'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Consultar todas las constancias','line',abrirConstanciasGlobal);
}
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
window.verConstanciasDeGrupo=async function(grupoId,grupoNombre,actividadId){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(window.SGAEPaginas?.abrir('jefatura','constancias','por-grupo',{id:String(grupoId)}))return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const modal=el('constancias-overlay'),contenido=el('constancias-content');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 el('constancias-title').textContent='Constancias · '+grupoNombre;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 contenido.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-2", []);
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 modal.classList.remove('hidden');
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const [inscritos,registradas]=await Promise.all([
   api('/api/jefe/grupos/'+grupoId+'/inscritos'),api('/api/jefe/datos/constancias')
  ]);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const porAlumno=new Map();
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  registradas.filter(c=>actividadId && Number(c.id_actividad)===Number(actividadId))
    .sort((a,b)=>Number(a.id)-Number(b.id))
    .forEach(c=>{if(String(c.estado_constancia)!=='Cancelada'){const k=String(c.id_estudiante),prev=porAlumno.get(k)||[];prev.push(c);porAlumno.set(k,prev);}});
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const disponibles=inscritos.filter(s=>porAlumno.has(String(s.id_estudiante))).length;
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const opciones=inscritos.map(s=>`<option value="${Number(s.id_estudiante)}">${escapeH(s.alumno||'Estudiante')} · ${escapeH(s.matricula||'')}</option>`).join('');
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  contenido.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-3", [`${disponibles}`, `${inscritos.length}`, `${opciones}`]);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const alumnoSel=el('constancias-alumno'),modo=el('constancias-mode'),resultado=el('constancias-resultado');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
est= s=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const coincidencias=porAlumno.get(String(s.id_estudiante))||[];
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const c=coincidencias.length===1?coincidencias[0]:null;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const estado=coincidencias.length>1?'Múltiples folios: revisar historial':c?.estado_constancia||'Sin constancia';
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return {alumno:s.alumno||'',matricula:s.matricula||'',estado_inscripcion:s.estado||'',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    calificacion:s.revision_calificacion==='En revisión'?'En revisión':s.calificacion??'',constancia:estado,folio:c?.folio||'',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    fecha_generacion:c?.fecha_generacion?fechaSoloDia(c.fecha_generacion):'',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    id_constancia:c?.id||'',id_estudiante:s.id_estudiante};
  };
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const filas=inscritos.map(est);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
dibujar=()=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const individual=modo.value==='individual';
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
   alumnoSel.classList.toggle('hidden',!individual);el('constancias-label-alumno').classList.toggle('hidden',!individual);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(!individual){
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    resultado.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-1", [`${filas.map(f=>SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-4", [`${escapeH(f.alumno)}`, `${escapeH(f.matricula)}`, `${escapeH(f.calificacion||'—')}`, `${escapeH(f.constancia)}`, `${escapeH(f.folio||'—')}`, `${escapeH(f.fecha_generacion||'—')}`])).join('')}`]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(!filas.length)resultado.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-2", []);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return;
   }
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const f=filas.find(x=>String(x.id_estudiante)===alumnoSel.value);
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
   if(!f){resultado.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-3", []);return;}
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
   resultado.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-4", [`${escapeH(f.alumno)}`, `${escapeH(f.matricula||'—')}`, `${escapeH(refLabel('actividades',actividadId)||'—')}`, `${escapeH(f.estado_inscripcion||'—')}`, `${escapeH(f.calificacion||'—')}`, `${escapeH(f.constancia)}`, `${escapeH(f.folio||'—')}`, `${escapeH(f.fecha_generacion||'—')}`, `${!f.id_constancia?SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-5", []):''}`, `${f.id_constancia?SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-6", []):''}`]);
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucci…
   const nuevo=el('constancia-generar');if(nuevo)nuevo.onclick=()=>{
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    modal.classList.add('hidden');openForm('constancias',null,{id_estudiante:f.id_estudiante,id_actividad:actividadId});};
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucci…
   const editar=el('constancia-editar');if(editar)editar.onclick=()=>{
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const constancia=registradas.find(c=>Number(c.id)===Number(f.id_constancia));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(constancia){state.rows=[constancia];modal.classList.add('hidden');openForm('constancias',Number(f.id_constancia));}
   };
  };
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  modo.onchange=dibujar;alumnoSel.onchange=dibujar;dibujar();
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  el('constancias-exportar').onclick=()=>{
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const exportar=modo.value==='individual'?filas.filter(x=>String(x.id_estudiante)===alumnoSel.value):filas;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!exportar.length){notify('Selecciona un estudiante para exportar.',true);return;}
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    downloadCSV(exportar,columns(exportar,[]),'constancias_grupo_'+grupoId);
  };
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  el('constancias-imprimir').onclick=()=>window.print();
 }catch(error){contenido.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-5", [`${escapeH(error.message)}`]);}
};

// [BÁSICO] Función/método abrirConstanciasGlobal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function abrirConstanciasGlobal(){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(window.SGAEPaginas?.abrir('jefatura','constancias','consulta-general'))return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const modal=el('constancias-overlay'),contenido=el('constancias-content');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 el('constancias-title').textContent='Constancias registradas · Consulta general';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 modal.classList.remove('hidden');contenido.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#abrirConstanciasGlobal-1", []);
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const [registros,alumnos,actividades]=await Promise.all([
    api('/api/jefe/datos/constancias'),loadReference('alumnos'),loadReference('actividades')
  ]);
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const alumnosIds=new Map(alumnos.map(a=>[String(a.id),a]));
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const actividadIds=new Map(actividades.map(a=>[String(a.id),a]));
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const filas=registros.map(c=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const a=alumnosIds.get(String(c.id_estudiante));const act=actividadIds.get(String(c.id_actividad));
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return {folio:c.folio||'',alumno:a?[a.nombreLegalEstudiante,a.primerApellidoLegalEstudiante,a.segundoApellidoLegalEstudiante].filter(Boolean).join(' '):'ID '+c.id_estudiante,
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    matricula:a?.numero_control||'',actividad:act?.nombre_actividad||'ID '+c.id_actividad,
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    estado:c.estado_constancia||'',fecha:fechaSoloDia(c.fecha_generacion),id:c.id};
  });
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  contenido.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#abrirConstanciasGlobal-2", [`${filas.map(f=>`<option value="${Number(f.id)}">${escapeH(f.folio)} · ${escapeH(f.alumno)}</option>`).join('')}`]);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const modo=el('constancias-global-modo'),sel=el('constancias-global-seleccion'),resultado=el('constancias-global-resultado');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
dibujar=()=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const individual=modo.value==='individual';sel.classList.toggle('hidden',!individual);
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
   el('constancias-global-label').classList.toggle('hidden',!individual);
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const data=individual?filas.filter(f=>String(f.id)===sel.value):filas;
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
   resultado.innerHTML=data.length?SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-7", [`${data.map(f=>SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-6", [`${escapeH(f.folio)}`, `${escapeH(f.alumno)}`, `${escapeH(f.matricula)}`, `${escapeH(f.actividad)}`, `${escapeH(f.estado)}`, `${escapeH(f.fecha)}`])).join('')}`]):SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-8", []);
  };
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  modo.onchange=dibujar;sel.onchange=dibujar;dibujar();
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  el('constancias-global-exportar').onclick=()=>{
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const data=modo.value==='individual'?filas.filter(f=>String(f.id)===sel.value):filas;
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(data.length)downloadCSV(data,columns(data,[]),'constancias_general');
   else notify('Selecciona una constancia.',true);
  };
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  el('constancias-global-imprimir').onclick=()=>window.print();
 }catch(error){contenido.innerHTML='<div class="empty">'+escapeH(error.message)+'</div>';}
}