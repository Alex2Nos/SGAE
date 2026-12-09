/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui1311 mapas.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui1311-mapas.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: setup, run.
 */
// UI13.11: exclusión de planos, filtro de instalaciones y recuperación de vínculo.
const {test}=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('./soporte/vm-vistas.cjs');
const root='src/main/resources/static/';
function setup(point='',type=''){
 const c=vm.createContext({window:{},Event:class{constructor(type){this.type=type}}});
 for(const f of ['compartido/js/config.js','compartido/js/mapa-lugar.js'])vm.runInContext(fs.readFileSync(root+f,'utf8'),c);
 const run=s=>vm.runInContext(s,c);
 run(`var tipo={value:${JSON.stringify(type)},addEventListener(t,f){this.change=f}}, ambito={value:'Interno'}, nombre={value:'Lugar'}, select={value:${JSON.stringify(point)},disabled:false,innerHTML:'',options:[{value:'unidad:V1'}],addEventListener(t,f){this.change=f},dispatchEvent(){this.change()}}, cont={innerHTML:'',addEventListener(t,f){this.click=f},querySelector(){return {focus(){}}}};window.SGCCMapa.vincularSelectorLugar(select,cont,nombre,ambito,tipo);`);
 return run;
}
test('UI13.11 sin elegir mapa no aparece ningún plano',()=>{const run=setup();assert.doesNotMatch(run('cont.innerHTML'),/<img/);assert.equal(run('select.disabled'),true);});
test('UI13.11 editar lugar del campus muestra exclusivamente campus y su ruta',()=>{const run=setup('campus:AD','campus');const html=run('cont.innerHTML');assert.match(html,/mapa-campus\.jpg/);assert.doesNotMatch(html,/mapa-unidad-deportiva/);assert.match(html,/sgcc-ruta/);});
test('UI13.11 editar lugar deportivo muestra exclusivamente unidad y su ruta',()=>{const run=setup('unidad:PA','unidad');assert.match(run('cont.innerHTML'),/Destino elegido: UD-03/);assert.doesNotMatch(run('cont.innerHTML'),/mapa-campus/);});
test('UI13.11 alternar mapas limpia selección y filtra puntos; campus sin punto muestra plano',()=>{const run=setup('unidad:PA','unidad');run(`tipo.value='campus';tipo.change()`);assert.equal(run('select.value'),'');assert.match(run('select.innerHTML'),/campus:AD/);assert.doesNotMatch(run('select.innerHTML'),/unidad:/);assert.match(run('cont.innerHTML'),/mapa-campus/);assert.doesNotMatch(run('cont.innerHTML'),/mapa-unidad-deportiva/);run(`tipo.value='unidad';tipo.change()`);assert.match(run('select.innerHTML'),/unidad:V1/);assert.doesNotMatch(run('select.innerHTML'),/campus:/);assert.match(run('cont.innerHTML'),/mapa-unidad-deportiva/);assert.doesNotMatch(run('cont.innerHTML'),/mapa-campus/);run(`tipo.value='';tipo.change()`);assert.equal(run('select.disabled'),true);assert.doesNotMatch(run('cont.innerHTML'),/<img/);});
test('UI13.11 opciones iniciales filtradas preservan el punto guardado',()=>{const run=setup();assert.match(run(`mapPointOptionsHTML('unidad:V2','unidad')`),/value="unidad:V2" selected/);assert.doesNotMatch(run(`mapPointOptionsHTML('unidad:V2','unidad')`),/campus:/);assert.match(run(`mapPointOptionsHTML('campus:A','campus')`),/value="campus:A" selected/);assert.doesNotMatch(run(`mapPointOptionsHTML('campus:A','campus')`),/unidad:/);});
