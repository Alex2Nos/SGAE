/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui135 directorio.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui135-directorio.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: ctx, getElementById, toggle, escapeHTML, run.
 */
// UI13.5: mapa y directorio funcional, sin SQL ni navegador externo.
const {test}=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('./soporte/vm-vistas.cjs');
const root='src/main/resources/static/';
function ctx(){const nodes={};const c=vm.createContext({window:{innerWidth:1000},document:{getElementById:id=>nodes[id]??=( {innerHTML:'',textContent:'',classList:{toggle(){}}} )}, escapeHTML:v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])),activitiesState:[]});for(const f of ['compartido/js/config.js','compartido/js/mapa-lugar.js','vistas/acceso/js/secciones/14-open-gallery.js'])vm.runInContext(fs.readFileSync(root+f,'utf8'),c);return {c,nodes,run:s=>vm.runInContext(s,c)};}
test('UI13.5 nueve destinos, códigos estables y nueve puntos orientativos',()=>{const {run}=ctx();assert.equal(run('Object.keys(MAP_CONFIG.maps.unidad.buildings).length'),9);assert.equal(run('Object.values(MAP_CONFIG.maps.unidad.buildings).filter(b=>Number.isFinite(b.x) && Number.isFinite(b.y)).length'),9);for(const [k,i] of [['CB',1],['CF',2],['PA',3],['DO',4],['B1',5],['B2',6],['V1',7],['V2',8],['ES',9]]){assert.equal(run(`mapPointValueFor('UD-0${i}')`),'unidad:'+k);assert.equal(run(`mapPointValueFor(composeLocation('Lugar','unidad:${k}'))`),'unidad:'+k);}assert.equal(run(`mapPointValueFor('Domo ITCH, Cancha 2')`),'campus:AD');assert.equal(run(`mapPointValueFor('Unidad Deportiva, Cancha de Voleibol')`),'unidad:*');});
test('UI13.34 mapa público vacío sin destinos fijos, conserva plano de referencia',()=>{const {run,nodes}=ctx();run("switchMap('unidad')");assert.equal(run('getVisibleMapItems().length'),0);assert.equal((nodes['map-frame'].innerHTML.match(/class="map-pin /g)||[]).length,0);assert.match(nodes['map-frame'].innerHTML,/Plano de referencia/);assert.doesNotMatch(nodes['map-places'].innerHTML,/UD-09|Referencia:|Directorio/);assert.doesNotMatch(nodes['map-frame'].innerHTML,/<polyline/);});
test('UI13.5 misma disciplina con lugares diferentes no pierde grupos',()=>{const {run}=ctx();run(`activitiesState=[{name:'Vóleibol Femenino',location:'Domo ITCH, Cancha 2',group:'A',type:'Extraescolar',period:'2026-2'},{name:'Vóleibol Femenino',location:'Unidad Deportiva, Voleibol 1',group:'B',type:'Extraescolar',period:'2026-2'},{name:'Vóleibol Femenino',location:'Unidad Deportiva, Voleibol 1',group:'C',type:'Extraescolar',period:'2026-2'}]`);assert.equal(run('getMapActivities().length'),2);assert.equal(run("getMapActivities().find(a=>a.map==='unidad').groups.join(',')"),'B,C');run("switchMap('unidad')");assert.equal(run('getVisibleMapItems().length'),1);});
test('UI13.5 modal del alumno: tres destinos orientativos con aviso',()=>{const {run}=ctx();for(const k of ['V1','V2','ES']){const html=run(`window.SGCCMapa.html(composeLocation('Lugar','unidad:${k}'))`);assert.match(html,/Ruta orientativa/);assert.match(html,/<polyline/);assert.doesNotMatch(html,/undefined%/);}assert.match(run(`window.SGCCMapa.html('Unidad Deportiva, Campo de Fútbol')`),/<polyline/);});

test('UI13.31 ambos mapas cuentan oferta por sede, no instalaciones ni grupos sin abrir',()=>{
 const {run,nodes}=ctx();
 run(`activitiesState=[
 {name:'Ajedrez',location:'Área Cultural – Salón de Ajedrez (Edificio A)',group:'A1',type:'Extraescolar',period:'Ago - Dic',status:'Activo'},
 {name:'Activación física – Step Aeróbics',location:'Unidad Deportiva – Pista de Atletismo',group:'A1',type:'Extraescolar',period:'Ago - Dic',status:'Activo'},
 {name:'Activación física – Step Aeróbics',location:'Unidad Deportiva – Pista de Atletismo',group:'B1',type:'Extraescolar',period:'Ago - Dic',status:'Activo'},
 {name:'Béisbol',location:'Unidad Deportiva – Campo de Béisbol (Unidad Deportiva, UD-01)',group:'A1',type:'Extraescolar',period:'Ago - Dic',status:'Activo'},
 {name:'Béisbol',location:'Unidad Deportiva – Campo de Béisbol (Unidad Deportiva, UD-01)',group:'A1',type:'Selectivo',period:'Ago - Dic',status:'Activo'},
 {name:'Fútbol',location:'Por confirmar',group:'Sin grupo abierto',status:'Sin grupo'},
 {name:'Sóftbol',location:'Unidad Deportiva – Campo de Béisbol (Unidad Deportiva, UD-01)',group:'A1',status:'Planeacion'}];renderMapPage();`);
 assert.equal(run("getMapActivities().filter(a=>a.map==='campus').length"),1);
 assert.equal(run("getMapActivities().filter(a=>a.map==='unidad').length"),3);
 assert.match(nodes['map-tabs'].innerHTML,/onclick="switchMap\('unidad'\)"[\s\S]*?title="Actividades por sede, tipo y periodo">3</);
 run("switchMap('unidad')");
 assert.equal(run('getVisibleMapItems().length'),3);
 assert.equal(run('getVisibleMapItems()[0].facility'),undefined);
 assert.match(nodes['map-places'].innerHTML,/Grupo\(s\) A1, B1/);
 assert.doesNotMatch(nodes['map-places'].innerHTML,/Directorio|Referencia:|Estacionamiento/);
 assert.doesNotMatch(nodes['map-places'].innerHTML,/<strong>Sóftbol<\/strong>|Sin grupo abierto/);
 run('selectMapActivity(0)');assert.match(nodes['map-frame'].innerHTML,/<polyline class="map-route"/);
});
test('UI13.34 sin grupos activos muestra lista vacía y contador cero',()=>{
 const {run,nodes}=ctx();run("activitiesState=[{name:'Ajedrez',location:'Por confirmar',status:'Sin grupo'}];switchMap('unidad')");
 assert.match(nodes['map-tabs'].innerHTML,/onclick="switchMap\('unidad'\)"[\s\S]*?title="Actividades por sede, tipo y periodo">0</);
 assert.match(nodes['map-places'].innerHTML,/No hay grupos publicados/);
 assert.equal(run('getVisibleMapItems().length'),0);
});

test('UI13.34 al retirar un grupo desaparecen destino, ruta y selección',()=>{const {run,nodes}=ctx();run(`activitiesState=[{name:'Béisbol',location:'Unidad Deportiva – Campo de Béisbol (Unidad Deportiva, UD-01)',group:'A1',status:'Activo'}];switchMap('unidad');selectMapActivity(0)`);assert.match(nodes['map-places'].innerHTML,/<strong>Béisbol<\/strong>/);assert.match(nodes['map-frame'].innerHTML,/<polyline class="map-route"/);run("activitiesState[0].status='Planeacion';renderMapPage()");assert.equal(run('selectedMapActivity'),null);assert.equal(run('getVisibleMapItems().length'),0);assert.doesNotMatch(nodes['map-places'].innerHTML,/Béisbol|Directorio/);assert.doesNotMatch(nodes['map-frame'].innerHTML,/<polyline|class="map-pin /);});
