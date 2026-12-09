/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui134 mapa.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui134-mapa.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: contexto, run.
 */
// UI13.4: prueba de la configuración real y del renderizador compartido, sin servidor SQL.
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('./soporte/vm-vistas.cjs');const root='src/main/resources/static/';
const config=fs.readFileSync(root+'compartido/js/config.js','utf8');
function contexto(){const c=vm.createContext({window:{}});vm.runInContext(config,c);vm.runInContext(fs.readFileSync(root+'compartido/js/mapa-lugar.js','utf8'),c);return c;}
const run=(c,s)=>vm.runInContext(s,c);
test('UI13.4 conserva los códigos anteriores y los puntos nuevos tienen ida y vuelta por nombre',()=>{const c=contexto();for(const k of ['PA','CF','CB','DO','B1','B2']){assert.equal(run(c,`mapPointValueFor(composeLocation('Instalación','unidad:${k}'))`),'unidad:'+k);assert.equal(run(c,`getMapPointOptions().some(o=>o.value==='unidad:${k}')`),true);}assert.equal(run(c,`mapPointValueFor('Unidad Deportiva, Campo de Fútbol')`),'unidad:CF');assert.equal(run(c,`mapPointValueFor('Domo ITCH, Cancha 1')`),'campus:AD');});
test('UI13.4 conserva coordenadas provisionales para vóleibol y estacionamiento',()=>{const c=contexto();for(const [v,code] of [['Unidad Deportiva, Vóleibol 1','V1'],['Unidad Deportiva, Estacionamiento','ES']]){assert.equal(run(c,`mapPointValueFor(${JSON.stringify(v)})`),'unidad:'+code);assert.equal(run(c,`Number.isFinite(MAP_CONFIG.maps.unidad.buildings.${code}.x)`),true);}assert.equal(run(c,`mapPointValueFor('Pista (Unidad Deportiva)')`),'unidad:*');});
test('UI13.4: rutas dentro del plano y punto final distinto del interior del campo',()=>{const c=contexto();assert.equal(run(c,`Object.values(MAP_CONFIG.maps.unidad.buildings).filter(b=>!b.pending).every(b=>[...b.route,b.routeEnd,[b.x,b.y]].every(p=>p.every(v=>Number.isFinite(v)&&v>=0&&v<=100)))`),true);const html=run(c,`window.SGCCMapa.html('Unidad Deportiva, Campo de Fútbol')`);assert.match(html,/mapa-unidad-deportiva.svg/);assert.match(html,/Ruta orientativa/);assert.match(html,/31\.197,47\.577/);assert.match(html,/Ampliar plano/);assert.doesNotMatch(run(c,`window.SGCCMapa.html('Domo ITCH, Cancha 1')`),/ud-map-shell/);});
test('UI13.4: el SVG no contiene rutas fijas ni gimnasio inventado',()=>{const svg=fs.readFileSync(root+'compartido/img/mapa-unidad-deportiva.svg','utf8');assert.match(svg,/DOMO/);assert.match(svg,/AV\. DE LOS CIEN METROS/);assert.doesNotMatch(svg,/Gimnasio|sgcc-ruta|map-route/);});
