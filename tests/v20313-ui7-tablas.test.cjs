/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui7 tablas.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui7-tablas.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: r.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const p='src/main/resources/static/',r=f=>fs.readFileSync(p+f,'utf8');
test('UI7: cinco portales cargan el mismo diseño adaptable',()=>{for(const rol of ['jefatura','administracion','secretaria','docente','alumno']){const h=r(`vistas/${rol}/index.html`);assert.match(h,/tablas-adaptables\.css\?v=20\.30\.13-ui7/);assert.match(h,/tablas-adaptables\.js\?v=20\.30\.13-ui7/);}});
test('UI7: estilos no ocultan información, controles o filas filtradas',()=>{const css=r('compartido/css/tablas-adaptables.css'),js=r('compartido/js/tablas-adaptables.js');assert.match(css,/overflow-wrap:anywhere/);assert.match(css,/flex-wrap:wrap/);assert.match(css,/\[hidden\] \{display:none!important\}/);assert.match(js,/ResizeObserver/);assert.match(js,/MutationObserver/);assert.match(js,/data-sgcc-columna/);assert.doesNotMatch(js,/\.innerHTML\s*=|\.outerHTML\s*=|\.remove\(\)/);});
test('UI7: preserva diseños compactos UI6 e impresión',()=>{const js=r('compartido/js/tablas-adaptables.js');assert.match(js,/:not\(\.ui6-tabla\):not\(\.print-table\)/);assert.match(js,/\.sec-print,#sgcc-impresion/);assert.match(r('compartido/css/tablas-adaptables.css'),/@media screen/);});
