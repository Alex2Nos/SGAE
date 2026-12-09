/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: exportacion padron regresion.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/exportacion-padron-regresion.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: fixture, api, run, requests.
 */
const fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs'),assert=require('node:assert/strict'),test=require('node:test');
const source=fs.readFileSync('src/main/resources/static/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js','utf8');
function fixture(total,change){let requests=0;const ctx=vm.createContext({api:async url=>{const p=Number(new URL('http://test'+url).searchParams.get('pagina'));requests++;let d={pagina:p,total,paginas:Math.max(1,Math.ceil(total/100)),filas:Array.from({length:Math.max(0,Math.min(100,total-(p-1)*100))},(_,i)=>({id:(p-1)*100+i+1}))};return change?change(d):d;}});vm.runInContext(source,ctx);return {run:()=>vm.runInContext('exportarEstudiantesCompletos()',ctx),requests:()=>requests};}
test('exportar 1200 expedientes en doce páginas',async()=>{const f=fixture(1200);const r=await f.run();assert.equal(r.length,1200);assert.equal(f.requests(),12);assert.equal(r[1199].id,1200);});
test('exportación vacía válida',async()=>{assert.equal((await fixture(0).run()).length,0);});
test('impide exportación con duplicados',async()=>{await assert.rejects(fixture(200,d=>{if(d.pagina===2)d.filas[0].id=1;return d;}).run(),/cambió/);});
test('impide exportación con total cambiante',async()=>{await assert.rejects(fixture(200,d=>{if(d.pagina===2)d.total=201;return d;}).run(),/cambió/);});
test('impide exportación incompleta',async()=>{await assert.rejects(fixture(200,d=>{if(d.pagina===2)d.filas.pop();return d;}).run(),/no contiene todos/);});
