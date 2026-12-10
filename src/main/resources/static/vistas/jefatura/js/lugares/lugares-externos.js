/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de jefatura: lugares externos. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/jefatura/pestanas/plantillas/lugares/lugares-externos.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderLugaresExternos, consultar
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   div, button
 */

/*
 * SGAE V20.26 | GUÍA DE LUGARES EXTERNOS PARA QUIEN NO SABE PROGRAMAR
 * Archivo: vistas/jefatura/js/lugares/lugares-externos.js
 * Menú: "Lugares externos" (id técnico "planteles"; NO cambiar el id).
 * Aquí se crean: filtro de estado, buscador de planteles TecNM, tabla con
 * resultados oficiales, enlace a registro de destino y espacios de visita.
 * NO guarda directamente: openForm('planteles') y openForm('lugares') pasan
 * por JefeDepartamentoController -> Service -> SQL Server (SGCC_BD por defecto).
 * Para cambiar textos: editar las frases visibles entre comillas en ESTE archivo.
 * Para cambiar tipos/campos del formulario: JefeDepartamentoCatalogo.java.
 * Para agregar planteles reales: database/11_LUGARES_EXTERNOS_V20_26.sql,
 * y la fuente de catálogo; no inventar planteles ni localidades.
 * Para editar el menú: vistas/jefatura/js/navegacion/menu.js.
 * Si INEGI no responde, los municipios y localidades aceptan captura manual.
 */
'use strict';

// GUÍA: Prepara la presentación de lugares externos. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderLugaresExternos(){
 // Conservar el CRUD actual y sus rutas de edición/eliminación de datos históricos.
 await renderResource('planteles');
 setHeading('Lugares externos','Administración',
  'Destinos TecNM, museos, centros de investigación, empresas, parques y visitas fuera del Campus Chetumal.');
 const contenedor=el('page-body');
 const catalogo=document.createElement('section');
 catalogo.className='panel sgae-externos-panel';
 catalogo.setAttribute('data-sgae-archivo','/vistas/jefatura/js/lugares/lugares-externos.js');
 catalogo.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#renderLugaresExternos-1", [`${[1,2,3,4,5,6,7].map(n=>SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#html-local-1", [`${n}`, `${n}`])).join('')}`]);
 contenedor.prepend(catalogo);
 const herramientas=document.createElement('section');
 herramientas.className='panel sgae-externos-panel';
 herramientas.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#renderLugaresExternos-2", []);
 // Queda antes de los destinos existentes (panel generado por renderResource()).
 catalogo.after(herramientas);
 const destinoSel=el('sgae-ex-destino');
 const registrados=[...state.rows].filter(x=>x.activo!==false&&x.activo!==0&&x.activo!=='0');
 for(const x of registrados){const o=document.createElement('option');o.value=String(x.id);
  o.textContent=String(x.nombre_plantel||'Sin nombre')+' — '+String(x.municipio||'')+', '+String(x.entidad_federativa||'');destinoSel.appendChild(o);}
 el('sgae-ex-crear-sede').addEventListener('click',()=>{
  const d=registrados.find(x=>String(x.id)===destinoSel.value);
  if(!d){notify('Selecciona primero un destino registrado en la lista.',true);return;}
  openForm('lugares',null,{ambito_espacio:'Externo',nombre_lugar:d.nombre_plantel,
   entidad_federativa:d.entidad_federativa,municipio:d.municipio,localidad:d.localidad,
   institucion:d.nombre_plantel,id_plantel_destino:d.id});
 });
 // El sistema ya usa la tabla lugar para horarios y eventos, por tanto no se borran sedes previas.
 try{
  // SGAE V20.27.2: consultar sedes externas desde SQL; la ruta histórica
  // devuelve solo las 500 más recientes entre ambos ámbitos y ocultaba sedes.
  const todas=await api('/api/jefe/lugares/por-ambito?ambito=Externo');
  const sedes=todas.filter(x=>x.ambito_espacio==='Externo');
  const caja=el('sgae-ex-sedes');
  if(!sedes.length)caja.textContent='Todavía no existen sedes externas asociadas a grupos o eventos.';
  else{
   caja.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#renderLugaresExternos-3", [`${sedes.length}`]);
   const lista=caja.querySelector('div');
   for(const x of sedes){const r=document.createElement('div');r.className='sgae-ex-sede-fila';
    r.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#renderLugaresExternos-4", [`${escapeH(x.nombre_lugar)}`, `${escapeH(x.municipio||'')}`, `${escapeH(x.entidad_federativa||'')}`]);
    r.querySelector('button').addEventListener('click',async()=>{
     const anterior=state.rows;state.rows=todas;
     try{await openForm('lugares',Number(x.id));}finally{state.rows=anterior;}
    });lista.appendChild(r);
   }
  }
 }catch(_){el('sgae-ex-sedes').textContent='No fue posible consultar las sedes externas actuales.';}

 const selectorEstado=el('sgae-ex-estado'), buscador=el('sgae-ex-buscar'),region=el('sgae-ex-region');
 const meta=findMeta('planteles');
 const fEstado=meta?.fields?.find(f=>f.name==='entidad_federativa');
 // Reutiliza los estados reales del metadato Java, de 32 entidades federativas.
 const estados=String(fEstado?.ref||'').split('|').filter(Boolean).sort((a,b)=>a.localeCompare(b,'es'));
 estados.forEach(x=>{const o=document.createElement('option');o.value=x;o.textContent=x;selectorEstado.appendChild(o);});
 let ultimo=0;
 // GUÍA: Consulta o preparación de consultar. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
 const consultar=async()=>{
  const ticket=++ultimo;
  el('sgae-ex-aviso').textContent='Consultando planteles…';
  try{
   const datos=await api('/api/jefe/geografia/tecnm?estado='+encodeURIComponent(selectorEstado.value)+
    '&buscar='+encodeURIComponent(buscador.value.trim()));
   if(ticket!==ultimo)return;
   const items=datos.filter(x=>!region.value||String(x.region)===region.value);
   el('sgae-ex-aviso').textContent=items.length+' registro(s) del anexo institucional 2026 (catálogo parcial) con estos filtros.';
   const tabla=el('sgae-ex-resultados');tabla.replaceChildren();
   if(!items.length){tabla.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#consultar-1", []);return;}
   for(const p of items){
    const tr=document.createElement('tr');
    tr.innerHTML=SGAEVistaHTML.render("vistas/jefatura/lugares/lugares-externos#html-local-2", [`${escapeH(p.nombre)}`, `${escapeH(p.estado)}`, `${escapeH(p.region)}`]);
    const boton=document.createElement('button');boton.type='button';boton.className='btn btn-line';boton.textContent='Registrar destino';
    boton.addEventListener('click',()=>openForm('planteles',null,{
     nombre_plantel:p.nombre,entidad_federativa:p.estado,tipo_plantel:'TecNM'
    }));tr.lastElementChild.appendChild(boton);tabla.appendChild(tr);
   }
  }catch(e){if(ticket!==ultimo)return;
   el('sgae-ex-aviso').textContent='No se pudo consultar el catálogo: '+e.message;
   el('sgae-ex-resultados').replaceChildren();}
 };
 selectorEstado.addEventListener('change',consultar);
 region.addEventListener('change',consultar);
 let cancelada=0;
 buscador.addEventListener('input',()=>{
  const n=++cancelada;
  // Sin timers: la consulta con filtro se dispara al pulsar Enter o perder el foco;
  // evita saturar el servidor mientras escribe.
  el('sgae-ex-aviso').textContent=n?'Pulsa Enter para buscar…':'';
 });
 buscador.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();consultar();}});
 buscador.addEventListener('change',consultar);
 await consultar();
}
