/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: ui1338 limpieza.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/ui1338-limpieza.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: read, walk, actual, startSession, notify, peticionSQL, renderAll.
 * Segmentos API: /api/oferta-publica, /api/eventos-publicos.
 */
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const base=path.resolve(__dirname,'../src/main/resources/static');
const read=f=>fs.readFileSync(path.join(base,f),'utf8');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
test('UI13.38: Acceso inicia sin datos de demostración',()=>{
 const data=read('vistas/acceso/js/datos.js');const c=vm.createContext({});vm.runInContext(data,c);
 for(const name of ['activitiesState','inventoryState','inventoryMovements','studentsState','enrollmentsState','eventsState','usersState','activityLog'])assert.equal(vm.runInContext(name+'.length',c),0,name);
 for(const name of ['rubricsState','tasksState','activityMediaState'])assert.equal(vm.runInContext('Object.keys('+name+').length',c),0,name);
 assert.doesNotMatch(data,/ACTIVITY_SCHEDULE_2026_2|DEMO_TAKEN|SELECTIVE_GROUPS_2026_2|buildActivitiesFromSchedule/);
});
test('UI13.38: la oferta pública no recupera datos ficticios si falla el servidor',async()=>{
 const src=read('vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js');const fn=src.slice(src.indexOf('async function loginAsGuest()'),src.indexOf('// Actualiza el catálogo público de eventos'));
 const avisos=[],consultas=[],render=[];const c=vm.createContext({window:{SGCCPaginas:{actual:()=>true}},eventsBoardSelection:{'public-events-board':'pasado'},startSession:u=>assert.equal(u,null),notify:x=>avisos.push(x),peticionSQL:async u=>{consultas.push(u);throw Error('sin conexión')},renderAll:()=>render.push(1)});
 vm.runInContext(read('vistas/acceso/js/datos.js')+'\n'+fn,c);await vm.runInContext('loginAsGuest()',c);
 assert.deepEqual(consultas,['/api/oferta-publica','/api/eventos-publicos']);assert.equal(avisos.length,2);assert.equal(render.length,1);assert.equal(vm.runInContext('activitiesState.length+eventsState.length',c),0);
});
test('UI13.38: la oferta y eventos reales siguen llegando a Invitados',async()=>{
 const src=read('vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js');const fn=src.slice(src.indexOf('async function loginAsGuest()'),src.indexOf('// Actualiza el catálogo público de eventos'));
 const c=vm.createContext({window:{SGCCPaginas:{actual:()=>true}},eventsBoardSelection:{},startSession(){},notify:()=>assert.fail('error inesperado'),peticionSQL:async u=>u==='/api/oferta-publica'?[{name:'Ajedrez',type:'Selectivo'}]:[{id:4,title:'Evento de prueba'}],renderAll(){}});
 vm.runInContext(read('vistas/acceso/js/datos.js')+'\n'+fn,c);await vm.runInContext('loginAsGuest()',c);assert.equal(vm.runInContext('activitiesState[0].name',c),'Ajedrez');assert.equal(vm.runInContext('eventsState[0].id',c),'EVT-DB-4');
});
test('UI13.38: todos los documentos conservan sus recursos de código y plantillas',()=>{
 const docs=walk(path.join(base,'vistas')).filter(f=>f.endsWith('.html')&&!f.includes(path.sep+'pestanas'+path.sep));let n=0;
 for(const f of docs){const s=fs.readFileSync(f,'utf8');for(const [,url] of s.matchAll(/(?:data-src|src|href)=["'](\/(?:vistas|compartido)\/[^?"'#]+\.(?:js|css|html))(?:[?][^"']*)?["']/g)){assert.ok(fs.existsSync(path.join(base,url.slice(1))),`${f}: ${url}`);n++;}const m=s.match(/<script type="application\/json" id="sgcc-html-archivos">([\s\S]*?)<\/script>/);if(m)for(const url of JSON.parse(m[1]))assert.ok(fs.existsSync(path.join(base,url.slice(1))),`${f}: ${url}`);}
 assert.equal(docs.length,218);assert.ok(n>1000);
});
test('UI13.38: no hay Python ni resultados de compilación dentro del código',()=>{
 const root=path.resolve(__dirname,'..');const files=walk(root);assert.ok(files.every(f=>!(/\.(?:py|pyc|class|log)$/i.test(f))));assert.ok(!fs.existsSync(path.join(root,'target')));
});
