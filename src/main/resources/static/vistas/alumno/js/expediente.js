// [BÁSICO] Código de alumno que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/alumno/js/expediente.js.md







// [BÁSICO] Función/método renderHistorial: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderHistorial(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=expediente?.historial||[];
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
 document.getElementById('page-body').innerHTML=SGAEVistaHTML.render("vistas/alumno/expediente#renderHistorial-1", [`${rows.map(r=>SGAEVistaHTML.render("vistas/alumno/expediente#fragmento-1", [`${escHtml(r.actividad)}`, `${escHtml(r.grupo)}`, `${escHtml(r.periodo)}`, `${escHtml(r.horario)}`, `${Number(r.asistenciaEnRevision)===1?'En revisión':r.asistencia==null?'Pendiente':`${Math.round(Number(r.asistencia))}%`}`, `${Number(r.calificacionEnRevision)===1?'En revisión':r.calificacion==null?'Pendiente':escHtml(r.calificacion)}`, `${escHtml(r.estado)}`])).join('')||SGAEVistaHTML.render("vistas/alumno/expediente#renderHistorial-2", [])}`]);
}


// [BÁSICO] Función/método renderConstancias: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderConstancias(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cs=expediente?.constancias||[];
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
 document.getElementById('page-body').innerHTML=SGAEVistaHTML.render("vistas/alumno/expediente#renderConstancias-1", [`${cs.map(c=>SGAEVistaHTML.render("vistas/alumno/expediente#fragmento-2", [`${escHtml(c.actividad)}`, `${escHtml(c.folio)}`, `${escHtml(c.estado)}`, `${escHtml(c.fecha)}`, `${c.imprimible===true||c.imprimible===1?SGAEVistaHTML.render("vistas/alumno/expediente#fragmento-3", [`${Number(c.id)}`]):SGAEVistaHTML.render("vistas/alumno/expediente#fragmento-4", [])}`])).join('')||SGAEVistaHTML.render("vistas/alumno/expediente#renderConstancias-2", [])}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 document.querySelectorAll('[data-constancia]').forEach(b=>b.onclick=()=>mostrarConstancia(Number(b.dataset.constancia)));
}

// [BÁSICO] Función/método mostrarConstancia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function mostrarConstancia(id){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(window.SGAEPaginas?.abrir('alumno','constancias','consultar',{id:String(id)}))return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const c=expediente?.constancias?.find(c=>Number(c.id)===id);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!c||!(c.imprimible===true||c.imprimible===1))return showNotice('error','La constancia requiere autorización institucional.');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const p=expediente?.perfil||{};
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const area=document.getElementById('certificado-contenido');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 area.innerHTML=SGAEVistaHTML.render("vistas/alumno/expediente#mostrarConstancia-1", [`${escHtml(p.nombre||'')}`, `${escHtml(p.matricula||'')}`, `${escHtml(c.actividad)}`, `${escHtml(c.creditos)}`, `${escHtml(c.folio)}`, `${escHtml(c.fecha)}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('imprimir-constancia').onclick=()=>window.print();
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 area.scrollIntoView({block:'nearest',behavior:'smooth'});
}


// [BÁSICO] Función/método renderEventos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderEventos(){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const p=window.SGAEPaginas?.sub('alumno');if(p?.action==='eventos')filtroEventos=p.id;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const ahora=new Date();
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const today=[ahora.getFullYear(),String(ahora.getMonth()+1).padStart(2,'0'),String(ahora.getDate()).padStart(2,'0')].join('-');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const eventos=eventosPublicos.filter(ev=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const inicio=ev.startAt?new Date(ev.startAt).getTime():NaN;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const fin=ev.endAt?new Date(ev.endAt).getTime():NaN;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const ahora=Date.now();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const estado=['futuro','presente','pasado'].includes(ev.estadoTemporal)
     ?({futuro:'futuros',presente:'presentes',pasado:'pasados'}[ev.estadoTemporal])
     :Number.isFinite(inicio)&&Number.isFinite(fin)
       ?(ahora<inicio?'futuros':ahora>=fin?'pasados':'presentes')
       :(String(ev.start||'').slice(0,10)>today?'futuros':String(ev.end||'').slice(0,10)<today?'pasados':'presentes');
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return filtroEventos===estado;
 });
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
 document.getElementById('page-body').innerHTML=SGAEVistaHTML.render("vistas/alumno/expediente#renderEventos-1", [`${[['futuros','Futuros'],['presentes','Presentes'],['pasados','Pasados']].map(([k,n])=>`<button class="${filtroEventos===k?'active':''}" data-event-filter="${k}">${n}</button>`).join('')}`, `${eventos.map(e=>SGAEVistaHTML.render("vistas/alumno/expediente#fragmento-5", [`${escHtml(e.title)}`, `${escHtml(e.description)}`, `${escHtml(e.location)}`, `${escHtml(e.start)}`, `${escHtml(e.end||e.start)}`, `${escHtml(e.time||'')}`])).join('')||SGAEVistaHTML.render("vistas/alumno/expediente#renderEventos-2", [])}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de r…
 document.querySelectorAll('[data-event-filter]').forEach(b=>b.onclick=()=>{if(window.SGAEPaginas?.abrir('alumno','eventos',b.dataset.eventFilter))return;filtroEventos=b.dataset.eventFilter;renderEventos();});
}
