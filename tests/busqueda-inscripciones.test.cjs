/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: busqueda inscripciones.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/busqueda-inscripciones.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: element, add, remove, addEventListener, loadReference, findMeta, optionLabel, escapeH, studentCardHTMLFor.
 */
// V20.28.8: simula el formulario real para impedir que vuelva a cargar solo 500 alumnos.
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('./soporte/vm-vistas.cjs');const path=require('node:path');
test('Búsqueda remota y respuestas fuera de orden',async()=>{
 const elements={};const timers=[];const calls=[];const pending=[];
 function element(id){return elements[id]??=( {value:'',innerHTML:'',isConnected:true,handlers:{},classList:{add(){},remove(){}},addEventListener(k,f){this.handlers[k]=f;}} );}
 const c={el:element,document:{getElementById:element},loadReference:async k=>{assert.equal(k,'grupos');return [];},findMeta:()=>({}),optionLabel:()=>'',escapeH:x=>String(x??''),studentCardHTMLFor:s=>s.nombreLegalEstudiante,api:url=>{calls.push(url);return new Promise(resolve=>pending.push(resolve));},setTimeout:f=>{timers.push(f);return timers.length;},clearTimeout:()=>{}};
 vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/main/resources/static/vistas/jefatura/js/formularios-comunes/10-render-inscripcion-form.js'),'utf8'),c);
 await c.renderInscripcionForm({},null,{},null);
 const input=element('ctrl-search'),drop=element('ctrl-dropdown');
 input.value='antiguo';input.handlers.input();const a=timers.shift()();
 input.value='REG-123';input.handlers.input();const b=timers.shift()();
 assert.match(calls[0],/alumnos\/pagina\?pagina=1&limite=10&buscar=antiguo/);
 assert.match(calls[1],/buscar=REG-123/);
 pending[1]({filas:[{id:1400,numero_control:'REG-123',nombreLegalEstudiante:'Prueba'}]});await b;
 pending[0]({filas:[{id:2,numero_control:'99999999'}]});await a;
 assert.match(drop.innerHTML,/REG-123/);assert.doesNotMatch(drop.innerHTML,/99999999/);
 drop.handlers.pointerdown({target:{closest:()=>({dataset:{id:'1400'}})},preventDefault(){}});
 assert.equal(element('edit-id_estudiante').value,'1400');assert.equal(input.value,'REG-123');
});
