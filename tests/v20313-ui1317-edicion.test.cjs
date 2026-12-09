/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui1317 edicion.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui1317-edicion.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: read, fetch, text.
 */
// UI13.17: pruebas de contratos de edición; las pruebas de Chromium verifican DOM y eventos.
const {test}=require('node:test');
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const root='src/main/resources/static/';
const read=x=>fs.readFileSync(root+x,'utf8');
const roles=['jefatura','administracion','secretaria','docente','alumno'];
test('UI13.17: cada opción real de los cinco menús tiene un anexo vacío y su CSS',()=>{
 let total=0;
 for(const rol of roles){
  const base='vistas/'+rol+'/';
  const menu=read(base+'js/navegacion/menu.js').replace(/\/\*[\s\S]*?\*\//g,'');
  const ids=[...menu.matchAll(/"id"\s*:\s*"([^"]+)"\s*,\s*"etiqueta"/g)].map(m=>m[1]);
  const html=read(base+'pestanas/anexos.html');
  const plantillas=[...html.matchAll(/<template data-pestana="([^"]+)">([\s\S]*?)<\/template>/g)];
  assert.deepEqual(plantillas.map(m=>m[1]),ids);
  assert.ok(plantillas.every(m=>!m[2].replace(/<!--[\s\S]*?-->/g,'').trim()));
  assert.match(read(base+'index.html'),/\/compartido\/js\/anexos\.js/);
  assert.match(read(base+'index.html'),/css\/personalizacion\.css/);
  assert.match(read(base+'css/personalizacion.css'),/#sgcc-anexo/);total+=ids.length;
 }
 assert.equal(total,56);
});
test('UI13.17: nuevas plantillas cargan HTML real, validan espacios y limitan rutas',async()=>{
 const rutas=[];const c=vm.createContext({fetch:async(url,options)=>{rutas.push([url,options]);return {ok:true,text:async()=>read(String(url).split('?')[0].slice(1))};}});
 vm.runInContext(read('compartido/js/plantillas.js'),c);const h=vm.runInContext('SGCCPlantillas',c);
 const listado=await h.renderPortal('jefatura','horarios-lugares/listado',{opciones_periodo:'<option>Prueba</option>'});
 assert.match(listado,/id="prog-periodo"[^>]*><option>Prueba<\/option>/);assert.match(listado,/id="prog-lista"/);
 const ajuste=await h.renderPortal('jefatura','horarios-lugares/ajuste',{actividad:'Ajedrez',grupo:'A1',horario:'Vie',tipo:'Extraescolar',fecha:'2026-11-27',hora_maxima:'22:00',opciones_lugar:'<option>Salón</option>'});
 assert.match(ajuste,/name="inicio" min="07:00" max="22:00"/);assert.match(ajuste,/id="prog-historial"/);
 const log=await h.renderPortal('administracion','bitacora/listado',{acciones:'<option>Alta</option>',tablas:'<option>grupo</option>'});assert.match(log,/id="log-filters"/);assert.match(log,/id="log-table"/);
 const cert=await h.renderPortal('secretaria','constancias/listado',{emitidas:1,pendientes:0,actividades:'<option>A</option>',anterior_disabled:'disabled',pagina:1,siguiente_id:2,siguiente_disabled:''});assert.match(cert,/id="cert-act"/);assert.match(cert,/data-action="cert-next" data-id="2"/);
 assert.ok(rutas.every(([url,opts])=>url.endsWith('?v=ui13.38')&&opts.credentials==='same-origin'));
 await assert.rejects(h.renderPortal('..','horarios-lugares/listado',{}),/no registrada/);
 await assert.rejects(h.renderPortal('jefatura','../otro',{}),/no registrada/);
 await assert.rejects(h.renderPortal('administracion','bitacora/listado',{}),/Falta el espacio/);
});
test('UI13.17: los anexos no sustituyen page-body, no escriben API y se invalidan al navegar',()=>{
 const js=read('compartido/js/anexos.js');assert.match(js,/host\.after\(anexo\)/);assert.match(js,/actual!==revision/);assert.match(js,/getElementById\('sgcc-anexo'\)\?\.remove/);assert.doesNotMatch(js,/\/api\/|method\s*:/);
 assert.match(read('compartido/js/navegacion.js'),/SGCCAnexos\?\.mostrar\(origen,ids\.has\(id\)\?id:''\)/);
});
