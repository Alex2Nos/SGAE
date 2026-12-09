/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: prefijos telefonicos.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/prefijos-telefonicos.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: pais.
 */
// SGCC V20.28.3 | Pruebas sin navegador de validación de teléfonos.
// Ejecutar: node tests/prefijos-telefonicos.test.cjs
const assert=require('node:assert/strict');
global.SGCCVistaHTML=require('./soporte/vm-vistas.cjs').motor;
const prefijos=require('../src/main/resources/static/compartido/js/prefijos-telefonicos.js');
const pais=iso=>prefijos.paises.find(p=>p.iso===iso);
assert.equal(prefijos.paises.length,249,'249 códigos ISO territoriales');
assert.equal(new Set(prefijos.paises.map(x=>x.iso)).size,249,'no duplicar país');
assert.equal(pais('MX').prefijo,'+52');
assert.equal(pais('BZ').prefijo,'+501');
assert.equal(pais('US').prefijo,'+1');
assert.equal(pais('GB').prefijo,'+44');
assert.equal(pais('PS').prefijo,'+970');
assert.equal(pais('AQ').prefijo,'');
assert.equal(prefijos.normalizar('MX','9831901086'),'+529831901086');
assert.equal(prefijos.normalizar('BZ','2345678'),'+5012345678');
assert.equal(prefijos.normalizar('US','202 555-0101'),'+12025550101');
assert.equal(prefijos.normalizar('MX','+50123456789'),'+50123456789','pegar e164 completo');
assert.equal(prefijos.normalizar('MX',''),'','teléfono opcional');
assert.deepEqual(prefijos.separar('+529831901086'),{iso:'MX',nacional:'9831901086'});
assert.deepEqual(prefijos.separar('+5012345678'),{iso:'BZ',nacional:'2345678'});
assert.deepEqual(prefijos.separar('+12025550101'),{iso:'US',nacional:'2025550101'});
assert.deepEqual(prefijos.separar('+447911123456'),{iso:'GB',nacional:'7911123456'});
assert.throws(()=>prefijos.normalizar('MX','983abc1086'));
assert.throws(()=>prefijos.normalizar('MX','12'));
assert.throws(()=>prefijos.normalizar('MX','1234567890123456'));
assert.throws(()=>prefijos.normalizar('AQ','1234567890'));
assert.ok(prefijos.renderControl('<input id="edit-telefono_internacional">').includes('edit-telefono-prefijo'));
assert.ok(prefijos.renderControl('<input id="edit-telefono_internacional">').includes('edit-telefono-sugerencias'));
assert.equal(prefijos.normalizar('+52','9831901086'),'+529831901086');
assert.equal(prefijos.normalizar('501','2345678'),'+5012345678');
assert.throws(()=>prefijos.normalizar('+999','12345678'));
assert.ok(!prefijos.renderControl('<input>').includes('Buscar país o prefijo')); 
console.log('OK: 24 comprobaciones de prefijos, formato, conversión, edición y HTML.');
