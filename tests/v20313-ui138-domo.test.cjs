/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui138 domo.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui138-domo.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 */
// UI13.8: el recinto conserva una sola huella y ambas subzonas llevan al mismo entorno.
const {test}=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('./soporte/vm-vistas.cjs');
test('UI13.8 domo unificado, zonas interiores y destino común',()=>{const root='src/main/resources/static/';const c=vm.createContext({window:{}});vm.runInContext(fs.readFileSync(root+'compartido/js/config.js','utf8'),c);const b=vm.runInContext('MAP_CONFIG.maps.unidad.buildings',c);assert.equal(JSON.stringify(b.DO.routeEnd),JSON.stringify(b.V1.routeEnd));assert.equal(JSON.stringify(b.DO.routeEnd),JSON.stringify(b.V2.routeEnd));for(const k of ['V1','V2']){assert.ok(b[k].x*11.7>606&&b[k].x*11.7<674);assert.ok(b[k].y*11.35>225&&b[k].y*11.35<319);}const svg=fs.readFileSync(root+'compartido/img/mapa-unidad-deportiva.svg','utf8');assert.equal((svg.match(/id="domo-recinto"/g)||[]).length,1);assert.match(svg,/id="domo-directorio"/);});
