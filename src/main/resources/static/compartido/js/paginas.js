/*
 * GUÍA SGCC UI13.39 | Resuelve la página y subpágina actuales mediante atributos del body y los manifiestos de rutas. Construye enlaces, conserva parámetros de consulta e identifica acciones y filtros de la subpágina. No concede permisos de servidor.
 * Ubicación: src/main/resources/static/compartido/js/paginas.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: actual, url, ir, inicio, permitido, cambio, sub, suburl, abrir.
 */
/* UI13.36 | Navegación entre documentos, nunca HTML remoto ni rutas arbitrarias.
 * Los permisos siguen siendo responsabilidad de las API Java; el arranque de cada
 * documento verifica la sesión, cambio obligatorio de clave y acceso provisional.
 */
(function(root){
 'use strict';
 const rutas=root.SGCCRutasPaginas;
 // GUÍA: Auxiliar de actual: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: rol.
 function actual(rol){return document.body.dataset.sgccPortal===rol?document.body.dataset.sgccPagina:null;}
 // GUÍA: Auxiliar de url: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: rol, id, parametros={}.
 function url(rol,id,parametros={}){
  if(!rutas[rol]?.ids.includes(id))return null;
  const q=new URLSearchParams(parametros).toString();return `/vistas/${rol}/${id}.html`+(q?'?'+q:'');
 }
 // GUÍA: Control de acceso a la interfaz o flujo: ir. Conservar el contexto y los identificadores utilizados.
 // Puede cambiar la dirección del navegador.
 // Entradas: rol, id, parametros={}, reemplazar=false.
 function ir(rol,id,parametros={},reemplazar=false){const destino=url(rol,id,parametros);if(!destino)return false; if(reemplazar)location.replace(destino);else location.assign(destino);return true;}
 // GUÍA: Auxiliar de inicio: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: rol, forzado=null, permitidos=null.
 function inicio(rol,forzado=null,permitidos=null){
  const cfg=rutas[rol],pagina=actual(rol);if(!cfg)return null;
  // GUÍA: Auxiliar de permitido: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Entradas: id.
  const permitido=id=>cfg.ids.includes(id)&&(!permitidos||permitidos.includes(id));
  const legacy=location.hash.slice(1);
  const destino=forzado||(permitido(pagina)?pagina:permitido(legacy)?legacy:cfg.inicio);
  if(!permitido(destino))return null;
  if(pagina!==destino||(forzado&&sub(rol))){ir(rol,destino,{},true);return null;}return destino;
 }
 // GUÍA: Auxiliar de cambio: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: rol, id, parametros={}.
 function cambio(rol,id,parametros={}){const p=actual(rol);return !!p&&p!==id&&ir(rol,id,parametros);}
 root.addEventListener?.("pageshow",e=>{if(e.persisted&&document.body.dataset.sgccPortal)location.reload();});
 // GUÍA: Auxiliar de sub: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: rol.
 function sub(rol){const k=document.body.dataset.sgccSubpagina;return document.body.dataset.sgccPortal===rol?root.SGCCSubrutas?.[rol]?.[k]||null:null;}
 // GUÍA: Auxiliar de suburl: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: rol, parent, id, params={}.
 function suburl(rol,parent,id,params={}){const k=parent+'/'+id;if(!root.SGCCSubrutas?.[rol]?.[k])return null;const q=new URLSearchParams(params).toString();return `/vistas/${rol}/${k}.html`+(q?'?'+q:'');}
 // GUÍA: Control de acceso a la interfaz o flujo: abrir. Conservar el contexto y los identificadores utilizados.
 // Puede cambiar la dirección del navegador.
 // Entradas: rol, parent, id, params={}.
 function abrir(rol,parent,id,params={}){const destino=suburl(rol,parent,id,params);if(!destino)return false;const p=sub(rol);if(p?.parent===parent&&p.id===id&&(p.kind!=='filtro'?String(params.id||'')===String(parametros().get('id')||''):new URLSearchParams(params).toString()===parametros().toString()))return false;location.assign(destino);return true;}
 // GUÍA: Control de acceso a la interfaz o flujo: volver. Conservar el contexto y los identificadores utilizados.
 // Entradas: rol.
 function volver(rol){const p=sub(rol);return !!p&&ir(rol,p.parent);}
 // GUÍA: Auxiliar de parametros: revisar la transformación de entradas y el resultado utilizado por el módulo.
 function parametros(){return new URLSearchParams(location.search||'');}
 // GUÍA: Auxiliar de identificador: revisar la transformación de entradas y el resultado utilizado por el módulo.
 function id(){const n=Number(parametros().get('id'));return Number.isSafeInteger(n)&&n>0?n:null;}
 // GUÍA: Auxiliar de filtro: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: rol, parent.
 function filtro(rol,parent){const p=sub(rol);if(p?.kind!=='filtro'||p.parent!==parent)return {};const q=parametros();return {cat:p.cat===undefined?'':p.cat||q.get('categoria')||'',tipo:p.tipo===undefined?'':p.tipo||q.get('tipo')||''};}
 // GUÍA: Aplica criterios de selección al conjunto de datos o elementos del módulo. Comprueba qué criterios utiliza antes de cambiarlo.
 // Entradas: rol, parent, cat='', tipo='', contexto={}.
 function filtrar(rol,parent,cat='',tipo='',contexto={}){cat=cat==='all'||cat==='Todas'?'':cat;tipo=tipo==='all'?'':tipo;const categorias={'Deportiva':'deportivas','Cultural':'culturales','Cívica':'civicas','Académica':'academicas'},tipos={'Extraescolar':'extraescolares','Selectivo':'selectivos'};const c=cat?(categorias[cat]||'otra-categoria'):'',t=tipo?(tipos[tipo]||'otro-tipo'):'';const target=[t,c].filter(Boolean).join('-');if(!target)return ir(rol,parent,contexto);const q={...contexto};if(c==='otra-categoria')q.categoria=cat;if(t==='otro-tipo')q.tipo=tipo;return abrir(rol,parent,target,q);}
 // GUÍA: Auxiliar de seleccionar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: select, valor.
 function seleccionar(select,valor){if(!select||!valor)return;if(!Array.from(select.options).some(o=>o.value===valor))select.add(new Option(valor,valor));select.value=valor;}
 // GUÍA: Auxiliar de dialogo: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: page-body.
 // Entradas: rol, dlg.
 function dialogo(rol,dlg){const p=sub(rol);if(p?.kind!=='dialogo')return false;const body=document.getElementById('page-body');if(!body)return false;body.after(dlg);dlg.classList.add('sgcc-dialogo-pagina');body.hidden=true;dlg.show();return true;}
 // GUÍA: Auxiliar de editor: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: edit-overlay, page-body.
 // Entradas: rol.
 function editor(rol){const p=sub(rol);if(p?.kind!=='editor')return;const overlay=document.getElementById('edit-overlay');const body=document.getElementById('page-body');if(overlay&&body){body.hidden=true;body.after(overlay);overlay.classList.add('sgcc-editor-pagina');}}
 root.SGCCPaginas=Object.freeze({actual,url,ir,inicio,cambio,sub,suburl,abrir,volver,parametros,id,filtro,filtrar,seleccionar,dialogo,editor});
})(window);
