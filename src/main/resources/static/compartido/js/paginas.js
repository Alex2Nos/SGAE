// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/paginas.js.md
(function(root){
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 'use strict';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rutas=root.SGAERutasPaginas;
 // [BÁSICO] Función/método actual: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 function actual(rol){return document.body.dataset.sgaePortal===rol?document.body.dataset.sgaePagina:null;}
 // [BÁSICO] Función/método url: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function url(rol,id,parametros={}){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!rutas[rol]?.ids.includes(id))return null;
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const q=new URLSearchParams(parametros).toString();return `/vistas/${rol}/${id}.html`+(q?'?'+q:'');
 }
 // [BÁSICO] Función/método ir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado ir; se reutiliza en …
 function ir(rol,id,parametros={},reemplazar=false){const destino=url(rol,id,parametros);if(!destino)return false; if(reemplazar)location.replace(destino);else location.assign(destino);return true;}
 // [BÁSICO] Función/método inicio: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function inicio(rol,forzado=null,permitidos=null){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const cfg=rutas[rol],pagina=actual(rol);if(!cfg)return null;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const permitido=id=>cfg.ids.includes(id)&&(!permitidos||permitidos.includes(id));
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const legacy=location.hash.slice(1);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const destino=forzado||(permitido(pagina)?pagina:permitido(legacy)?legacy:cfg.inicio);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!permitido(destino))return null;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(pagina!==destino||(forzado&&sub(rol))){ir(rol,destino,{},true);return null;}return destino;
 }
 // [BÁSICO] Función/método cambio: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado cambio; se reutiliza en las instrucciones siguientes.
 function cambio(rol,id,parametros={}){const p=actual(rol);return !!p&&p!==id&&ir(rol,id,parametros);}
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 root.addEventListener?.("pageshow",e=>{if(e.persisted&&document.body.dataset.sgaePortal)location.reload();});
 // [BÁSICO] Función/método sub: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado sub; se reutiliza en las instrucciones siguientes.
 function sub(rol){const k=document.body.dataset.sgaeSubpagina;return document.body.dataset.sgaePortal===rol?root.SGAESubrutas?.[rol]?.[k]||null:null;}
 // [BÁSICO] Función/método suburl: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado suburl; se reuti…
 function suburl(rol,parent,id,params={}){const k=parent+'/'+id;if(!root.SGAESubrutas?.[rol]?.[k])return null;const q=new URLSearchParams(params).toString();return `/vistas/${rol}/${k}.html`+(q?'?'+q:'');}
 // [BÁSICO] Función/método abrir: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado abrir; se reutili…
 function abrir(rol,parent,id,params={}){const destino=suburl(rol,parent,id,params);if(!destino)return false;const p=sub(rol);if(p?.parent===parent&&p.id===id&&(p.kind!=='filtro'?String(params.id||'')===String(parametros().get('id')||''):new URLSearchParams(params).toString()===parametros().toString()))return false;location.assign(destino);return true;}
 // [BÁSICO] Función/método volver: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado volver; se reutiliza en las instrucciones siguientes.
 function volver(rol){const p=sub(rol);return !!p&&ir(rol,p.parent);}
 // [BÁSICO] Función/método parametros: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 function parametros(){return new URLSearchParams(location.search||'');}
 // [BÁSICO] Función/método id: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado id; se reutiliza en las instrucciones siguientes.
 function id(){const n=Number(parametros().get('id'));return Number.isSafeInteger(n)&&n>0?n:null;}
 // [BÁSICO] Función/método filtro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado filtro; se reuti…
 function filtro(rol,parent){const p=sub(rol);if(p?.kind!=='filtro'||p.parent!==parent)return {};const q=parametros();return {cat:p.cat===undefined?'':p.cat||q.get('categoria')||'',tipo:p.tipo===undefined?'':p.tipo||q.get('tipo')||''};}
 // [BÁSICO] Función/método filtrar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloqu…
 function filtrar(rol,parent,cat='',tipo='',contexto={}){cat=cat==='all'||cat==='Todas'?'':cat;tipo=tipo==='all'?'':tipo;const categorias={'Deportiva':'deportivas','Cultural':'culturales','Cívica':'civicas','Académica':'academicas'},tipos={'Extraescolar':'extraescolares','Selectivo':'selectivos'};const c=cat?(categorias[cat]||'otra-categoria'):'',t=tipo?(tipos[tipo]||'otro-tipo'):'';const target=[t,c].filter(Boolean).join('-');if(!target)return ir(rol,parent,contexto);const q={...contexto};if(c==='otra-categoria')q.categoria=cat;if(t==='otro-tipo')q.tipo=tipo;return abrir(rol,parent,target,q);}
 // [BÁSICO] Función/método seleccionar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 function seleccionar(select,valor){if(!select||!valor)return;if(!Array.from(select.options).some(o=>o.value===valor))select.add(new Option(valor,valor));select.value=valor;}
 // [BÁSICO] Función/método dialogo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que lla…
 function dialogo(rol,dlg){const p=sub(rol);if(p?.kind!=='dialogo')return false;const body=document.getElementById('page-body');if(!body)return false;body.after(dlg);dlg.classList.add('sgae-dialogo-pagina');body.hidden=true;dlg.show();return true;}
 // [BÁSICO] Función/método editor: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llam…
 function editor(rol){const p=sub(rol);if(p?.kind!=='editor')return;const overlay=document.getElementById('edit-overlay');const body=document.getElementById('page-body');if(overlay&&body){body.hidden=true;body.after(overlay);overlay.classList.add('sgae-editor-pagina');}}
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 root.SGAEPaginas=Object.freeze({actual,url,ir,inicio,cambio,sub,suburl,abrir,volver,parametros,id,filtro,filtrar,seleccionar,dialogo,editor});
})(window);
