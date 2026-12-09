/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20302 regresiones.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20302-regresiones.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: tick, leer, carga, secretaria, getElementById, querySelectorAll, secApi, secTable, secEscape.
 */
// V20.30.2: casos reproducidos en auditoría. No necesita navegador ni SQL Server.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),vm=require('./soporte/vm-vistas.cjs');
const W='src/main/resources/static/';const tick=()=>new Promise(setImmediate);
const leer=p=>fs.readFileSync(W+p,'utf8');
const carga=(p,c)=>{vm.createContext(c);vm.runInContext(leer(p),c);return c;};
test('A06: CSV con BOM y líneas iniciales vacías, ambos separadores',()=>{
 const c=carga('compartido/js/altas-cuentas.js',{window:{}});
 for(const sep of [',',';']){
  const a=c.window.SGCCAltas.csv('\uFEFF\r\n \r\nMatricula'+sep+'Nombres'+sep+'Correo\r\n26399001'+sep+'"Ana; Luz, Elena"'+sep+'ana@example.org',['nombres','correo'],1500);
  assert.equal(a[0].nombres,'Ana; Luz, Elena');assert.equal(a[0].matriculaAnterior,'26399001');
 }
});
function secretaria(){
 const src=leer('vistas/secretaria/js/secciones/03-sec-generate.js');
 const part=src.slice(src.indexOf('let secGroupStudents=[];'),src.indexOf('/* SGCC V20.22 | LOCALIZADOR DE FUNCIÓN secListTitle()'));
 const sel={value:'1'},box={innerHTML:''},buttons=[{disabled:false},{disabled:false}],requests=[];
 const c={secVersion:1,secGroups:[],document:{getElementById:id=>id==='sec-group-select'?sel:box,querySelectorAll:()=>buttons},secApi:url=>new Promise((resolve,reject)=>requests.push({url,resolve,reject})),secTable:(h,rows)=>rows,secEscape:x=>String(x??''),secTurno:x=>x,secStatus:x=>x,secLeyendas:()=>'',secRowError:e=>e.message,encodeURIComponent};
 vm.createContext(c);vm.runInContext(part,c);return {c,sel,box,buttons,requests};
}
test('A01/A02: error tardío de grupo anterior no borra resultados ni habilita exportación prematura',async()=>{
 const {c,sel,box,buttons,requests}=secretaria();const a=c.secLoadGroup();assert.equal(c.secListaDisponible(),false);assert.ok(buttons.every(b=>b.disabled));sel.value='2';const b=c.secLoadGroup();requests[1].resolve([{matricula:'26399002',nombre:'Alumno B'}]);await b;assert.equal(c.secListaDisponible(),true);requests[0].reject(Error('Error grupo A'));await a;assert.match(box.innerHTML,/26399002/);assert.ok(buttons.every(b=>!b.disabled));
 c.secVersion++;assert.equal(c.secListaDisponible(),false);
});
test('A01: repetir misma selección y cambiar de pestaña no acepta respuesta obsoleta',async()=>{
 const {c,box,requests}=secretaria();const a=c.secLoadGroup(),b=c.secLoadGroup();requests[1].resolve([{matricula:'26399002'}]);await b;requests[0].resolve([{matricula:'26399001'}]);await a;assert.match(box.innerHTML,/26399002/);assert.doesNotMatch(box.innerHTML,/26399001/);
 const f=c.secLoadGroup();c.secVersion++;box.innerHTML='Otra pestaña';requests[2].reject(Error('Obsoleto'));await f;assert.equal(box.innerHTML,'Otra pestaña');
});
test('A05: validación tardía no navega a otra pestaña y bloquea doble envío',async()=>{
 const src=leer('vistas/secretaria/js/secciones/03-sec-generate.js'),p=src.slice(src.indexOf('let secValidacionOcupada=false;'),src.indexOf('/* SGCC V20.22 | LOCALIZADOR DE FUNCIÓN secValidationInfo()'));
 const req=[],nav=[];const c={secVersion:1,confirm:()=>true,secApi:url=>new Promise(resolve=>req.push({url,resolve})),secChange:v=>nav.push(v),secNotice:()=>{}};vm.createContext(c);vm.runInContext(p,c);const a=c.secValidate(1);await c.secValidateData(1);assert.equal(req.length,1);c.secVersion++;req[0].resolve({});await a;assert.deepEqual(nav,[]);
});
function creditos(){
 const c=carga('compartido/js/creditos-gestion.js',{window:{},confirm:()=>true});const nodes=new Map();const host={innerHTML:'',querySelector(k){if(!nodes.has(k))nodes.set(k,{innerHTML:'',textContent:'',value:'',onclick:null,onsubmit:null});return nodes.get(k)},querySelectorAll(){return []}};
 const requests=[];const api=url=>new Promise((resolve,reject)=>requests.push({url,resolve,reject}));return {c,host,requests,api};
}
test('A03: dos clics rápidos no generan página 3 con 26 estudiantes',async()=>{
 const {c,host,requests,api}=creditos();const init=c.window.SGCCCreditosGestion.render(host,false,api);requests[0].resolve({filas:[],total:26,mismaDisciplina:true});await init;const next=host.querySelector('#creditos-next').onclick;next();next();assert.equal(requests.length,2);assert.match(requests[1].url,/pagina=2/);requests[1].resolve({filas:[],total:26});await tick();assert.match(host.querySelector('#creditos-tabla').innerHTML,/Página 2/);host.querySelector('#creditos-next').onclick();assert.equal(requests.length,2);
});
test('A04: búsqueda invalida acciones y no muestra tabla anterior al fallar',async()=>{
 const {c,host,requests,api}=creditos();const init=c.window.SGCCCreditosGestion.render(host,false,api);requests[0].resolve({filas:[{id:1,matricula:'26399001',nombre:'Ana',avance:{}}],total:1});await init;assert.match(host.querySelector('#creditos-tabla').innerHTML,/26399001/);host.querySelector('#creditos-q').value='B';host.querySelector('#creditos-buscar').onsubmit({preventDefault(){}});assert.equal(host.querySelector('#creditos-tabla').innerHTML,'');requests[1].reject(Error('Sin conexión'));await tick();assert.equal(host.querySelector('#creditos-tabla').innerHTML,'');assert.equal(host.querySelector('#creditos-mensaje').textContent,'Sin conexión');
});
