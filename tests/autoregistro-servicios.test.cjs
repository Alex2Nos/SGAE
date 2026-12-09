/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: autoregistro servicios.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/autoregistro-servicios.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: montar, get, add, remove, contains, toggle, setAttribute, appendChild, addEventListener.
 * Segmentos API: /api/altas/estado, /api/catalogos.
 */
const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('./soporte/vm-vistas.cjs');
const fs=require('node:fs');
const src=fs.readFileSync('src/main/resources/static/vistas/acceso/js/autoregistro.js','utf8');
function montar(){
 const els=new Map(), responses=[];let fetches=0;
 const get=id=>{if(!els.has(id)){const classes=new Set();els.set(id,{id,value:'',disabled:false,textContent:'',checked:false,hidden:false,children:[],classList:{add:(...x)=>x.forEach(v=>classes.add(v)),remove:(...x)=>x.forEach(v=>classes.delete(v)),contains:x=>classes.has(x),toggle:(x,v)=>v?classes.add(x):classes.delete(x)},setAttribute(){},appendChild(){},addEventListener(k,fn){this[k]=fn;},focus(){},reset(){},closest(){return null;}});}return els.get(id);};
 get('screen-autoregistro').classList.add('hidden');
 get('autore-enviar').textContent='Enviar códigos';
 const window={showScreen(){},scrollTo(){},SGCCPrefijos:{paises:[],normalizar:()=>'+529831234567'}};
 const fetch=async(url,opt)=>{if(url==='/api/altas/estado')return {ok:true,json:async()=>({abierta:true})};if(url.startsWith('/api/catalogos/'))return {ok:true,json:async()=>[]};fetches++;const r=responses.shift();return typeof r==='function'?r():r;};
 const ctx={window,document:{getElementById:get,createElement:()=>({})},fetch,setTimeout};vm.runInNewContext(src,ctx);
 return {get,window,responses,fetches:()=>fetches,ready:()=>new Promise(resolve=>setImmediate(resolve))};
}
test('error 503 con motivo, reintento y protección de doble envío',async()=>{
 const t=montar();await t.ready();t.window.SGCCAutorregistro.abrir();
 t.get('autore-correo').value='prueba@example.com';t.get('autore-matricula').value='26399001';
 t.responses.push({ok:false,status:503,json:async()=>({mensaje:'No fue posible enviar el código por correo.'})});
 await t.get('autoregistro-solicitar').submit({preventDefault(){}});
 assert.match(t.get('autoregistro-aviso').textContent,/correo/);assert.equal(t.get('autore-enviar').disabled,false);assert.equal(t.get('autore-correo').disabled,false);
 let resolver;t.responses.push(()=>new Promise(r=>resolver=r));
 const pendiente=t.get('autoregistro-solicitar').submit({preventDefault(){}});
 await t.get('autoregistro-solicitar').submit({preventDefault(){}});assert.equal(t.fetches(),2);
 resolver({ok:true,json:async()=>({mensaje:'Si el registro puede continuar, recibirás un código.'})});await pendiente;
 assert.equal(t.get('autore-enviar').disabled,true);assert.equal(t.get('autoregistro-confirmar').classList.contains('hidden'),false);
 t.window.showScreen('login');t.window.SGCCAutorregistro.abrir();assert.equal(t.get('autoregistro-confirmar').classList.contains('hidden'),false);
 t.window.SGCCAutorregistro.reenviar();assert.equal(t.get('autore-correo').disabled,false);assert.equal(t.get('autoregistro-confirmar').classList.contains('hidden'),true);
});
test('respuesta exitosa sin JSON no desbloquea confirmación',async()=>{
 const t=montar();await t.ready();t.window.SGCCAutorregistro.abrir();t.get('autore-correo').value='prueba@example.com';t.get('autore-matricula').value='26399001';
 t.responses.push({ok:true,status:200,json:async()=>{throw new Error('HTML');}});await t.get('autoregistro-solicitar').submit({preventDefault(){}});
 assert.match(t.get('autoregistro-aviso').textContent,/servicio no está disponible/);assert.equal(t.get('autoregistro-confirmar').classList.contains('hidden'),true);
});
