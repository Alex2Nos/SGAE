// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/lugares/lugares-externos.js.md

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';

// [BÁSICO] Función/método renderLugaresExternos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderLugaresExternos(){
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 await renderResource('planteles');
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Lugares externos','Administración',
  'Destinos TecNM, museos, centros de investigación, empresas, parques y visitas fuera del Campus Chetumal.');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const contenedor=el('page-body');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const catalogo=document.createElement('section');
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 catalogo.className='panel sgae-externos-panel';
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 catalogo.setAttribute('data-sgae-archivo','/vistas/jefatura/js/lugares/lugares-externos.js');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 catalogo.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#renderLugaresExternos-1", [`${[1,2,3,4,5,6,7].map(n=>`<option value="${n}">Región ${n}</option>`).join('')}`]);
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 contenedor.prepend(catalogo);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const herramientas=document.createElement('section');
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 herramientas.className='panel sgae-externos-panel';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 herramientas.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#renderLugaresExternos-2", []);
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 catalogo.after(herramientas);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const destinoSel=el('sgae-ex-destino');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const registrados=[...state.rows].filter(x=>x.activo!==false&&x.activo!==0&&x.activo!=='0');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 for(const x of registrados){const o=document.createElement('option');o.value=String(x.id);
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  o.textContent=String(x.nombre_plantel||'Sin nombre')+' — '+String(x.municipio||'')+', '+String(x.entidad_federativa||'');destinoSel.appendChild(o);}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('sgae-ex-crear-sede').addEventListener('click',()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const d=registrados.find(x=>String(x.id)===destinoSel.value);
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!d){notify('Selecciona primero un destino registrado en la lista.',true);return;}
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  openForm('lugares',null,{ambito_espacio:'Externo',nombre_lugar:d.nombre_plantel,
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   entidad_federativa:d.entidad_federativa,municipio:d.municipio,localidad:d.localidad,
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   institucion:d.nombre_plantel,id_plantel_destino:d.id});
 });
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const todas=await api('/api/jefe/lugares/por-ambito?ambito=Externo');
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const sedes=todas.filter(x=>x.ambito_espacio==='Externo');
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const caja=el('sgae-ex-sedes');
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(!sedes.length)caja.textContent='Todavía no existen sedes externas asociadas a grupos o eventos.';
  else{
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
   caja.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#renderLugaresExternos-3", [`${sedes.length}`]);
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const lista=caja.querySelector('div');
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   for(const x of sedes){const r=document.createElement('div');r.className='sgae-ex-sede-fila';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    r.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#renderLugaresExternos-4", [`${escapeH(x.nombre_lugar)}`, `${escapeH(x.municipio||'')}`, `${escapeH(x.entidad_federativa||'')}`]);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    r.querySelector('button').addEventListener('click',async()=>{
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const anterior=state.rows;state.rows=todas;
     // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
     try{await openForm('lugares',Number(x.id));}finally{state.rows=anterior;}
    });lista.appendChild(r);
   }
  }
 }catch(_){el('sgae-ex-sedes').textContent='No fue posible consultar las sedes externas actuales.';}

 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const selectorEstado=el('sgae-ex-estado'), buscador=el('sgae-ex-buscar'),region=el('sgae-ex-region');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const meta=findMeta('planteles');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const fEstado=meta?.fields?.find(f=>f.name==='entidad_federativa');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const estados=String(fEstado?.ref||'').split('|').filter(Boolean).sort((a,b)=>a.localeCompare(b,'es'));
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
 estados.forEach(x=>{const o=document.createElement('option');o.value=x;o.textContent=x;selectorEstado.appendChild(o);});
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let ultimo=0;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const consultar=async()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const ticket=++ultimo;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  el('sgae-ex-aviso').textContent='Consultando planteles…';
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{
   // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const datos=await api('/api/jefe/geografia/tecnm?estado='+encodeURIComponent(selectorEstado.value)+
    '&buscar='+encodeURIComponent(buscador.value.trim()));
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(ticket!==ultimo)return;
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const items=datos.filter(x=>!region.value||String(x.region)===region.value);
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   el('sgae-ex-aviso').textContent=items.length+' registro(s) del anexo institucional 2026 (catálogo parcial) con estos filtros.';
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const tabla=el('sgae-ex-resultados');tabla.replaceChildren();
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
   if(!items.length){tabla.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#consultar-1", []);return;}
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   for(const p of items){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tr=document.createElement('tr');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    tr.innerHTML=`<td>${escapeH(p.nombre)}</td><td>${escapeH(p.estado)}</td><td>${escapeH(p.region)}</td><td></td>`;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const boton=document.createElement('button');boton.type='button';boton.className='btn btn-line';boton.textContent='Registrar destino';
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    boton.addEventListener('click',()=>openForm('planteles',null,{
     // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
     nombre_plantel:p.nombre,entidad_federativa:p.estado,tipo_plantel:'TecNM'
    }));tr.lastElementChild.appendChild(boton);tabla.appendChild(tr);
   }
  }catch(e){if(ticket!==ultimo)return;
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   el('sgae-ex-aviso').textContent='No se pudo consultar el catálogo: '+e.message;
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
   el('sgae-ex-resultados').replaceChildren();}
 };
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 selectorEstado.addEventListener('change',consultar);
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 region.addEventListener('change',consultar);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let cancelada=0;
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 buscador.addEventListener('input',()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const n=++cancelada;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  el('sgae-ex-aviso').textContent=n?'Pulsa Enter para buscar…':'';
 });
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 buscador.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();consultar();}});
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 buscador.addEventListener('change',consultar);
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 await consultar();
}
