/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/paginas.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: paginas. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L40 | Función actual | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol | llamadas: | controles/rutas:
 * L43–46 | Función url | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol, id, parametros | llamadas: rutas[rol]?.ids.includes, new URLSearchParams(parametros).toString | controles/rutas:
 * L50 | Función ir | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol, id, parametros, reemplazar | llamadas: url, location.replace, location.assign | controles/rutas:
 * L53–62 | Función inicio | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol, forzado, permitidos | llamadas: actual, cfg.ids.includes, permitidos.includes, location.hash.slice, permitido, sub, ir | controles/rutas:
 * L57 | Función permitido | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: cfg.ids.includes, permitidos.includes | controles/rutas:
 * L65 | Función cambio | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol, id, parametros | llamadas: actual, ir | controles/rutas:
 * L69 | Función sub | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol | llamadas: | controles/rutas:
 * L72 | Función suburl | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol, parent, id, params | llamadas: new URLSearchParams(params).toString | controles/rutas:
 * L76 | Función abrir | Abre el apartado, formulario o ventana indicado por su nombre. | Entradas: rol, parent, id, params | llamadas: suburl, sub, String, parametros().get, parametros, new URLSearchParams(params).toString, parametros().toString, location.assign | controles/rutas:
 * L79 | Función volver | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol | llamadas: sub, ir | controles/rutas:
 * L81 | Función parametros | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: | controles/rutas:
 * L83 | Función id | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: Number, parametros().get, parametros, Number.isSafeInteger | controles/rutas:
 * L86 | Función filtro | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol, parent | llamadas: sub, parametros, q.get | controles/rutas:
 * L89 | Función filtrar | Prepara la selección u orden de datos. | Entradas: rol, parent, cat, tipo, contexto | llamadas: [t,c].filter(Boolean).join, [t,c].filter, ir, abrir | controles/rutas:
 * L92 | Función seleccionar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: select, valor | llamadas: Array.from(select.options).some, Array.from, select.add | controles/rutas:
 * L96 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/js/anexos.js:52 (Control); src/main/resources/static/compartido/js/anexos.js:52 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS)
 * L96 | Función dialogo | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol, dlg | llamadas: sub, document.getElementById, body.after, dlg.classList.add, dlg.show | controles/rutas: page-body | Buscar también: src/main/resources/static/compartido/js/anexos.js:52 (Control); src/main/resources/static/compartido/js/anexos.js:52 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS)
 * L100 | Control edit-overlay | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/administracion/activacion.html:142 (HTML); src/main/resources/static/vistas/administracion/js/admin.js:152 (Uso en JS); src/main/resources/static/vistas/administracion/js/secciones/04-open-relevo-form.js:75 (Uso en JS)
 * L100 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/js/anexos.js:52 (Control); src/main/resources/static/compartido/js/anexos.js:52 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS)
 * L100 | Función editor | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: rol | llamadas: sub, document.getElementById, body.after, overlay.classList.add | controles/rutas: edit-overlay, page-body | Buscar también: src/main/resources/static/compartido/js/anexos.js:52 (Control); src/main/resources/static/compartido/js/anexos.js:52 (Uso en JS); src/main/resources/static/compartido/js/correo-seguridad.js:142 (Uso en JS)
 */
/* UI13.36 | Navegación entre documentos, nunca HTML remoto ni rutas arbitrarias.
 * Los permisos siguen siendo responsabilidad de las API Java; el arranque de cada
 * documento verifica la sesión, cambio obligatorio de clave y acceso provisional.
 */
(function(root){
 'use strict';
 const rutas=root.SGAERutasPaginas;
 // GUÍA: Auxiliar de actual: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: rol.
 function actual(rol){return document.body.dataset.sgaePortal===rol?document.body.dataset.sgaePagina:null;}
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
 root.addEventListener?.("pageshow",e=>{if(e.persisted&&document.body.dataset.sgaePortal)location.reload();});
 // GUÍA: Auxiliar de sub: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: rol.
 function sub(rol){const k=document.body.dataset.sgaeSubpagina;return document.body.dataset.sgaePortal===rol?root.SGAESubrutas?.[rol]?.[k]||null:null;}
 // GUÍA: Auxiliar de suburl: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: rol, parent, id, params={}.
 function suburl(rol,parent,id,params={}){const k=parent+'/'+id;if(!root.SGAESubrutas?.[rol]?.[k])return null;const q=new URLSearchParams(params).toString();return `/vistas/${rol}/${k}.html`+(q?'?'+q:'');}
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
 function dialogo(rol,dlg){const p=sub(rol);if(p?.kind!=='dialogo')return false;const body=document.getElementById('page-body');if(!body)return false;body.after(dlg);dlg.classList.add('sgae-dialogo-pagina');body.hidden=true;dlg.show();return true;}
 // GUÍA: Auxiliar de editor: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: edit-overlay, page-body.
 // Entradas: rol.
 function editor(rol){const p=sub(rol);if(p?.kind!=='editor')return;const overlay=document.getElementById('edit-overlay');const body=document.getElementById('page-body');if(overlay&&body){body.hidden=true;body.after(overlay);overlay.classList.add('sgae-editor-pagina');}}
 root.SGAEPaginas=Object.freeze({actual,url,ir,inicio,cambio,sub,suburl,abrir,volver,parametros,id,filtro,filtrar,seleccionar,dialogo,editor});
})(window);
