// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/horarios-lugares/09-render-horarios-ylugares.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método limitarConstanciasElegibles: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function limitarConstanciasElegibles(preset={}){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
 const est=el('edit-id_estudiante'),act=el('edit-id_actividad');if(!est||!act)return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 est.disabled=true;act.disabled=true;const guardar=el('submit-editor');if(guardar)guardar.disabled=true;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const nota=document.createElement('p');nota.className='hint';
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 nota.textContent='La generación de créditos y constancias se gestiona en Seguimiento de créditos y Secretaría. Esta pantalla solo permite consultar registros existentes.';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 est.closest('.field')?.appendChild(nota);
}

// [BÁSICO] Función/método configurarCamposVestuario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function configurarCamposVestuario(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
 const tipo=el('edit-tipo_articulo');if(!tipo)return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const grupos={
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'Vestuario de danza':['tipo_baile','estilo_vestuario','tipo_conjunto','numero_piezas'],
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'Tablero de ajedrez':['tipo_tablero'],
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'Otro':['detalle_variante','tipo_otro']
 };
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const dependientes=['tipo_baile','estilo_vestuario','tipo_conjunto','numero_piezas','piezas_otro_detalle','tipo_tablero','tipo_otro'];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const opcionales=['tipo_otro'];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
actualizar=()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const activos=grupos[tipo.value]||[];
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  dependientes.forEach(nombre=>{
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
   const input=el('edit-'+nombre);if(!input)return;
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const mostrar=activos.includes(nombre) || (nombre==='piezas_otro_detalle'&&tipo.value==='Vestuario de danza'&&el('edit-tipo_conjunto')?.value==='Otro');
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const contenedor=input.closest('.field');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(contenedor)contenedor.classList.toggle('hidden',!mostrar);
   // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
   input.disabled=!mostrar;input.required=mostrar&&!opcionales.includes(nombre);
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const especifica=document.querySelector(`[data-especifica="${nombre}"]`);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(especifica){
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const ver=mostrar&&input.value==='Otro';const txt=el(`edit-${nombre}_texto`);
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    especifica.classList.toggle('hidden',!ver);txt.disabled=!ver;txt.required=ver;
   }
  });
 };
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 tipo.addEventListener('change',actualizar);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 ['tipo_baile','estilo_vestuario','tipo_tablero','tipo_conjunto'].forEach(n=>el('edit-'+n)?.addEventListener('change',actualizar));
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 actualizar();
}

// [BÁSICO] Función/método configurarMunicipiosINEGI: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function configurarMunicipiosINEGI(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
 const estado=el('edit-entidad_federativa'),municipio=el('edit-municipio');if(!estado||!municipio)return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const lista=document.createElement('datalist');lista.id='sgae-inegi-municipios';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 municipio.setAttribute('list',lista.id);municipio.closest('.field')?.appendChild(lista);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const localidad=el('edit-localidad');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const listaLocalidades=document.createElement('datalist');listaLocalidades.id='sgae-inegi-localidades';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(localidad){localidad.setAttribute('list',listaLocalidades.id);localidad.closest('.field')?.appendChild(listaLocalidades);}
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let codigosMunicipio=new Map(),localidadesDisponibles=[],revisionLocalidades=0;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const pintarLocalidades=()=>{
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  listaLocalidades.replaceChildren();
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!localidad)return;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const texto=localidad.value.trim().toLocaleLowerCase('es');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let mostradas=0;
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const nombre of localidadesDisponibles){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(texto && !nombre.toLocaleLowerCase('es').includes(texto))continue;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const opt=document.createElement('option');opt.value=nombre;
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
   listaLocalidades.appendChild(opt);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(++mostradas>=150)break;
  }
 };
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(localidad)localidad.addEventListener('input',pintarLocalidades);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cargarLocalidades=async()=>{
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!localidad)return;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const n=++revisionLocalidades;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  localidadesDisponibles=[];listaLocalidades.replaceChildren();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const clave=codigosMunicipio.get(municipio.value.trim().toLocaleLowerCase('es'));
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!clave||!estado.value)return;
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{
   // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const rsp=await api('/api/jefe/geografia/localidades?estado='+encodeURIComponent(estado.value)+'&municipioClave='+encodeURIComponent(clave));
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(n!==revisionLocalidades)return;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const datos=Array.isArray(rsp?.datos)?rsp.datos:[];
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   localidadesDisponibles=[...new Set(datos.map(x=>String(x.nomgeo||'').trim().slice(0,100)).filter(Boolean))];
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   pintarLocalidades();
  }catch(_){   }
 };
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 municipio.addEventListener('change',()=>{if(localidad)localidad.value='';cargarLocalidades();});
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const ayuda=document.createElement('p');ayuda.className='hint';
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 ayuda.textContent='Puedes elegir un municipio oficial sugerido por INEGI. Si no hay conexión, escríbelo manualmente.';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 municipio.closest('.field')?.appendChild(ayuda);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let revision=0;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
cargar=async()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const n=++revision;lista.replaceChildren();codigosMunicipio.clear();localidadesDisponibles=[];listaLocalidades.replaceChildren();++revisionLocalidades;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!estado.value||el('edit-ambito_espacio')?.value==='Interno')return;
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  ayuda.textContent='Consultando municipios oficiales del INEGI…';
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{
   // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const respuesta=await api('/api/jefe/geografia/municipios?estado='+encodeURIComponent(estado.value));
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(n!==revision)return;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const entradas=Array.isArray(respuesta?.datos)?respuesta.datos:[];
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   for(const m of entradas){if(!m.nomgeo)continue;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const opcion=document.createElement('option');opcion.value=String(m.nomgeo).slice(0,100);lista.appendChild(opcion);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(m.cve_mun)codigosMunicipio.set(String(m.nomgeo).trim().toLocaleLowerCase('es'),String(m.cve_mun).padStart(3,'0'));}
   // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   ayuda.textContent=entradas.length?`INEGI: ${entradas.length} municipios disponibles. Selecciona o escribe el correspondiente.`:
     'INEGI no entregó municipios. Puedes escribirlo manualmente.';
  }catch(_){if(n===revision)ayuda.textContent='Sin conexión al INEGI. Escribe el municipio manualmente y verifica su nombre.';}
 };
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 estado.addEventListener('change',()=>{municipio.value='';if(localidad)localidad.value='';cargar();});
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('edit-ambito_espacio')?.addEventListener('change',cargar);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(estado.value)cargar().then(()=>{if(localidad?.value)cargarLocalidades();});
}

// [BÁSICO] Función/método configurarLugarInternoExterno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function configurarLugarInternoExterno(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
 const ambito=el('edit-ambito_espacio');if(!ambito)return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const plantel=el('edit-id_plantel_destino');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const externos=['id_plantel_destino','entidad_federativa','municipio','localidad','institucion','direccion_externa','enlace_mapa'];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
mostrar=()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const externo=ambito.value==='Externo';
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  externos.forEach(c=>{
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
   const e=el('edit-'+c);if(!e)return;
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   e.disabled=!externo;
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   e.closest('.field')?.classList.toggle('hidden',!externo);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
   if(['entidad_federativa','municipio','institucion'].includes(c))e.required=externo;
  });
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const mapa=el('edit-map-point');
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const tipoMapa=el('edit-map-type');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(tipoMapa)tipoMapa.disabled=externo;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  el('edit-map-buttons')?.sgaeActualizarSede?.();
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(mapa){mapa.disabled=externo||!!(tipoMapa&&!tipoMapa.value);mapa.closest('.field')?.classList.toggle('hidden',externo);}
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la …
  const preview=el('mapa-lugar-form');if(preview&&externo)preview.innerHTML=SGAEVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#mostrar-1", []);
  else if(preview?.sgaeActualizarSelector)preview.sgaeActualizarSelector();
  else if(preview&&window.SGAEMapa)preview.innerHTML=SGAEMapa.html(el('edit-nombre_lugar')?.value||'');
 };
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 plantel?.addEventListener('change',()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const d=(state.refCache.planteles||[]).find(p=>String(p.id)===plantel.value);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(d){el('edit-entidad_federativa').value=d.entidad_federativa||'';
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   el('edit-municipio').value=d.municipio||'';if(el('edit-localidad'))el('edit-localidad').value=d.localidad||'';el('edit-institucion').value=d.nombre_plantel||'';}
 });
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('edit-enlace_mapa')?.addEventListener('change',e=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const url=e.target.value.trim();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const valido=!url||/^https:\/\/(?:maps\.google\.com|maps\.app\.goo\.gl|(?:www\.)?openstreetmap\.org|(?:www\.)?google\.com\/maps)(?:[/?#]|$)/i.test(url);
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  e.target.setCustomValidity(valido?'':'Usa un enlace HTTPS de Google Maps u OpenStreetMap.');
 });
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 ambito.addEventListener('change',mostrar);mostrar();
}


// [BÁSICO] Función/método renderHorariosYLugares: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderHorariosYLugares(){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Horarios y lugares','Oferta de actividades','Horarios habituales y lugares por tipo y categoría. Administra ajustes de sesiones sin modificar el historial.');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const [grupos,actividades,lugares,categorias,periodos]=await Promise.all([
  api('/api/jefe/datos/grupos'),api('/api/jefe/datos/actividades'),api('/api/jefe/datos/lugares'),api('/api/jefe/datos/categorias'),api('/api/jefe/datos/periodos')]);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(state.page!=='horarios-lugares')return;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const porActividad=new Map(actividades.map(a=>[String(a.id),a]));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const porLugar=new Map(lugares.map(l=>[String(l.id),l]));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cats=new Map(categorias.map(c=>[String(c.id),c.nombre_categoria]));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const porPeriodo=new Map(periodos.map(p=>[String(p.id),p.nombre_periodo]));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const nombre=g=>porActividad.get(String(g.id_actividad))?.nombre_actividad||'Sin actividad';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const categoria=g=>cats.get(String(porActividad.get(String(g.id_actividad))?.id_categoria))||'Sin categoría';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const tipoDe=g=>g.tipo_grupo||'Tipo por revisar';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const docente=g=>String(g.docente_texto||'').trim()||'Docente por asignar';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const periodoDe=g=>porPeriodo.get(String(g.id_periodo))||'Sin periodo';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const lugarDe=g=>porLugar.get(String(g.id_lugar));
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const nombreLugar=g=>{const l=lugarDe(g);return l?(typeof stripLocationTag==='function'?stripLocationTag(l.nombre_lugar):l.nombre_lugar):'Sin lugar asignado';};
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const ordenCategoria=['Deportiva','Deportes','Cultural','Cívica','Académica'];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const prioridad=c=>ordenCategoria.includes(c)?ordenCategoria.indexOf(c):ordenCategoria.length;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const tipos=['Extraescolar','Selectivo',...new Set(grupos.map(tipoDe).filter(t=>!['Extraescolar','Selectivo'].includes(t)))];
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const categoriasOrdenadas=[...new Set(grupos.map(categoria))].sort((a,b)=>prioridad(a)-prioridad(b)||a.localeCompare(b,'es'));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const normalizar=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const host=el('page-body');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const [categoriaHTML,filaHTML]=await Promise.all(['categoria','fila'].map(n=>SGAEPlantillas.cargar('grupos/'+n)));
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const html=await SGAEPlantillas.renderPortal('jefatura','horarios-lugares/listado',{opciones_periodo:'<option value="">Todos los periodos</option>'+periodos.map(p=>`<option value="${Number(p.id)}">${escapeH(p.nombre_periodo)}</option>`).join('')});
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(state.page!=='horarios-lugares')return;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 host.innerHTML=html;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 el('prog-periodo').value=String(periodos.find(p=>p.periodo_actual===true||p.periodo_actual===1)?.id||periodos[0]?.id||'');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('prog-cats').insertAdjacentHTML('beforeend',categoriasOrdenadas.map(c=>`<option value="${escapeH(c)}">${escapeH(c)}</option>`).join(''));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('prog-tipos').insertAdjacentHTML('beforeend',tipos.slice(2).map(t=>`<option value="${escapeH(t)}">${escapeH(t)}</option>`).join(''));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let visibles=[];
 // [BÁSICO] Función/método pintar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function pintar(){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const periodo=el('prog-periodo').value,tipo=el('prog-tipos').value,cat=el('prog-cats').value,q=normalizar(el('prog-buscar').value).trim();
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const base=grupos.filter(g=>!periodo||String(g.id_periodo)===periodo);
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  visibles=base.filter(g=>(!tipo||tipoDe(g)===tipo)&&(!cat||categoria(g)===cat)&&normalizar([nombre(g),g.nombre_grupo,docente(g),nombreLugar(g),periodoDe(g),tipoDe(g),categoria(g),g.horario_texto,g.estado_grupo].join(' ')).includes(q)).sort((a,b)=>nombre(a).localeCompare(nombre(b),'es')||String(a.nombre_grupo).localeCompare(String(b.nombre_grupo),'es',{numeric:true}));
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  el('prog-contador').textContent=`${visibles.length} de ${base.length} grupos`;
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const fila=g=>SGAEPlantillas.rellenar(filaHTML,{
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   buscar:escapeH(normalizar([nombre(g),g.nombre_grupo,docente(g),nombreLugar(g)].join(' '))),id:Number(g.id),
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   nombre:escapeH(g.nombre_grupo),actividad:escapeH(nombre(g)),tipo:escapeH(tipoDe(g)),periodo:escapeH(periodoDe(g)),
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado docente; se reutiliza en las instrucciones siguientes.
   docente:escapeH(docente(g)),horario:String(g.horario_texto||'Sin horario habitual').split(';').map(h=>`<span class="ui6-dato">${escapeH(h.trim())}</span>`).join(''),
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
   detalle:lugarDe(g)&&window.SGAEMapa?SGAEVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#fila-1", [`${Number(g.id)}`, `${SGAEMapa.insignia(lugarDe(g))}`, `${escapeH(nombreLugar(g))}`]):escapeH(nombreLugar(g)),
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   estado:SGAEIconos.estatus(g.estado_grupo||'Sin estatus'),
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   acciones:'<button type="button" class="btn btn-line" data-programa-grupo="'+Number(g.id)+'" title="Administrar programación e historial">Administrar</button>'
  });
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const secciones=tipos.filter(t=>!tipo||t===tipo).map(t=>{
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const porTipo=visibles.filter(g=>tipoDe(g)===t);
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const titulo=t==='Extraescolar'?'Extraescolares':t==='Selectivo'?'Selectivos':t;
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const contenido=categoriasOrdenadas.map(c=>{
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const filas=porTipo.filter(g=>categoria(g)===c);if(!filas.length)return '';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
    return SGAEPlantillas.rellenar(categoriaHTML,{categoria:escapeH(c),tipo:escapeH(t),cantidad:filas.length,filas:filas.map(fila).join(''),columna_detalle:'Lugar'});
   }).join('');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!contenido&&(q||cat))return '';
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return SGAEVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#fragmento-1", [`${escapeH(t)}`, `${escapeH(titulo)}`, `${porTipo.length}`, `${contenido||SGAEVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#fragmento-2", [])}`]);
  }).join('');
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  el('prog-lista').innerHTML=secciones||SGAEVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#pintar-1", []);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra …
  host.querySelectorAll('[data-programa-grupo]').forEach(b=>b.onclick=()=>abrirProgramacion(grupos.find(g=>String(g.id)===b.dataset.programaGrupo),nombre,lugares).catch(e=>notify(e.message,true)));
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de r…
  host.querySelectorAll('[data-programa-mapa]').forEach(b=>b.onclick=()=>{const g=grupos.find(g=>String(g.id)===b.dataset.programaMapa);if(g&&lugarDe(g))SGAEMapa.abrir(lugarDe(g));});
 }
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const f=window.SGAEPaginas?.filtro('jefatura','horarios-lugares')||{};window.SGAEPaginas?.seleccionar(el('prog-tipos'),f.tipo);window.SGAEPaginas?.seleccionar(el('prog-cats'),f.cat);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const q=window.SGAEPaginas?.parametros();if(q?.has('periodo')&&[...el('prog-periodo').options].some(o=>o.value===q.get('periodo')))el('prog-periodo').value=q.get('periodo');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cambiar=()=>window.SGAEPaginas?.filtrar('jefatura','horarios-lugares',el('prog-cats').value,el('prog-tipos').value,{periodo:el('prog-periodo').value})||pintar();el('prog-periodo').onchange=pintar;el('prog-tipos').onchange=cambiar;el('prog-cats').onchange=cambiar;el('prog-buscar').oninput=pintar;pintar();
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 button('Registrar lugar','line',async()=>{if(window.SGAEPaginas?.cambio('jefatura','lugares',{nuevo:'1'}))return;await navigate('lugares');await openForm('lugares');});
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar','line',()=>navigate('horarios-lugares'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 button('Exportar Excel','line',()=>downloadXLSX(visibles.map(g=>({actividad:nombre(g),grupo:g.nombre_grupo,docente:docente(g),horario:g.horario_texto,lugar:nombreLugar(g),periodo:periodoDe(g),tipo:tipoDe(g),categoria:categoria(g),estado:g.estado_grupo})),[['actividad','Actividad'],['grupo','Grupo'],['docente','Docente'],['horario','Horario habitual'],['lugar','Lugar'],['periodo','Periodo'],['tipo','Tipo'],['categoria','Categoría'],['estado','Estatus']].map(([name,label])=>({name,label})),'sgae_horarios'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Ver planteles','line',()=>navigate('planteles'));
}
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secuenciaDialogoProgramacion=0;
// [BÁSICO] Función/método abrirProgramacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function abrirProgramacion(g,nombre,lugares){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!g)return;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(window.SGAEPaginas?.abrir('jefatura','horarios-lugares','administrar',{id:String(g.id),periodo:String(g.id_periodo||'')}))return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const solicitud=++secuenciaDialogoProgramacion;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let dlg=document.getElementById('programacion-ui5-dialog');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!dlg){dlg=document.createElement('dialog');dlg.id='programacion-ui5-dialog';dlg.className='reporte-modal programa-dialog';document.body.appendChild(dlg);}
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const fecha=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Cancun',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const activos=lugares.filter(l=>(l.lugar_activo===true||l.lugar_activo===1)&&(!l.ambito_espacio||l.ambito_espacio==='Interno'));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const max=g.tipo_grupo==='Selectivo'?'23:00':'22:00';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let htmlAjuste;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres e…
 try{htmlAjuste=await SGAEPlantillas.renderPortal('jefatura','horarios-lugares/ajuste',{actividad:escapeH(nombre(g)), grupo:escapeH(g.nombre_grupo), horario:escapeH(g.horario_texto||'Sin horario'), tipo:escapeH(g.tipo_grupo), fecha:fecha, hora_maxima:max, opciones_lugar:activos.map(l=>`<option value="${Number(l.id)}">${escapeH(l.nombre_lugar)}</option>`).join('')});}catch(e){if(state.page==='horarios-lugares'&&solicitud===secuenciaDialogoProgramacion)notify(e.message,true);return;}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(state.page!=='horarios-lugares'||solicitud!==secuenciaDialogoProgramacion)return;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 dlg.innerHTML=htmlAjuste;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const form=dlg.querySelector('form'),modo=dlg.querySelector('#prog-modo');
 // [BÁSICO] Función/método configurar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado configurar; se reu…
 function configurar(){const m=modo.value;for(const [id,visible] of [['prog-hasta-campo',m==='RANGO'],['prog-destino-campo',m==='SESION'],['prog-horas',!['SUSPENDER','RESTAURAR'].includes(m)]]){const cont=dlg.querySelector('#'+id);cont.hidden=!visible;cont.querySelectorAll('input,select').forEach(c=>c.disabled=!visible);}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 form.elements.hasta.required=m==='RANGO';dlg.querySelector('#prog-explica').textContent=m==='RANGO'||m==='PERMANENTE'?'Se modifican las sesiones del mismo día de la semana que la fecha seleccionada; los otros días se conservan.':m==='REPOSICION'?'Elige un día sin otra sesión de este grupo.':m==='RESTAURAR'?'Revierte solo el ajuste de esa fecha. Si trasladó una sesión, revisa también la otra fecha.':m==='SUSPENDER'?'No se registrarán faltas de esta sesión.':'Si dejas vacía la nueva fecha, solo se cambia la hora o el lugar.';}
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 modo.onchange=configurar;configurar();
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 dlg.querySelector('#prog-cerrar').onclick=()=>{dlg.close();window.SGAEPaginas?.volver('jefatura');};dlg.querySelector('#prog-habitual').onclick=()=>{dlg.close();openForm('grupos',Number(g.id));};
 // [BÁSICO] Función/método historial: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUC…
 async function historial(){try{const h=await api(`/api/jefe/programacion/${Number(g.id)}`);if(!dlg.open)return;dlg.querySelector('#prog-historial').innerHTML=h.map(a=>SGAEVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#fragmento-3", [`${escapeH(a.fecha)}`, `${escapeH(a.tipo==='HABITUAL'?'Restaurada':a.tipo==='SUSPENDIDA'?'Suspendida':a.inicio+'–'+a.fin)}`, `${a.vigente?'Vigente':'Sustituida'}`, `${escapeH(a.horario_anterior||'—')}`, `${escapeH(a.nombre_lugar||'')}`, `${escapeH(a.motivo)}`, `${escapeH(a.actor)}`, `${escapeH(a.fecha_registro)}`])).join('')||'<p class="hint">Sin ajustes registrados.</p>';}catch(e){dlg.querySelector('#prog-historial').textContent=e.message;}}
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un …
 form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector('[type=submit]');btn.disabled=true;const err=dlg.querySelector('#prog-error');err.textContent='';try{const data=Object.fromEntries(new FormData(form));data.lugar=data.lugar?Number(data.lugar):null;const r=await api(`/api/jefe/programacion/${Number(g.id)}`,{method:'POST',body:JSON.stringify(data)});err.textContent=`${r.mensaje} ${r.sesiones} fecha(s), ${r.avisos} aviso(s).`;notify(r.mensaje);await historial();}catch(x){err.textContent=x.message;}finally{btn.disabled=false;}};
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!window.SGAEPaginas?.dialogo('jefatura',dlg))dlg.showModal();await historial();
}

// [BÁSICO] Función/método studentCardHTMLFor: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function studentCardHTMLFor(s){
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return SGAEVistaHTML.render("vistas/jefatura/horarios-lugares/09-render-horarios-ylugares#studentCardHTMLFor-1", [`${escapeH(s.numero_control||'')}`, `${escapeH(s.nombreLegalEstudiante||'')}`, `${escapeH(s.primerApellidoLegalEstudiante||'')}`, `${escapeH(s.segundoApellidoLegalEstudiante||'')}`, `${s.situacion_registro?`<span>${escapeH(s.situacion_registro)}</span>`:''}`, `${s.correoEstudiante?`<span>${escapeH(s.correoEstudiante)}</span>`:''}`]);
}