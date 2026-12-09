/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: ui1329 formularios.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/ui1329-formularios.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 */
const {test}=require('node:test');const assert=require('node:assert/strict');
require('../src/main/resources/static/compartido/js/formularios-simples.js');const U=global.SGCCFormularios;
test('fecha SQL de calendario no cambia de día',()=>assert.equal(U.fecha('2026-11-29'),'29/11/2026'));
test('datetime SQL sin zona se conserva',()=>assert.equal(U.fecha('2026-11-29T17:14:33',true),'29/11/2026 17:14'));
test('UTC se muestra en Chetumal UTC-5',()=>assert.equal(U.fecha('2026-11-29T17:14:33Z',true),'29/11/2026 12:14'));
test('UTC puede caer en el día anterior local',()=>assert.equal(U.fecha('2026-11-29T02:00:00Z',true),'28/11/2026 21:00'));
const a='2026-11-29T10:00',b='2026-11-29T12:00';
test('evento futuro',()=>assert.equal(U.estatusEvento(a,b,false,'2026-11-29T09:00'),'Programado'));
test('evento en curso desde la hora inicial',()=>assert.equal(U.estatusEvento(a,b,false,a),'En curso'));
test('evento finalizado en límite exacto',()=>assert.equal(U.estatusEvento(a,b,false,b),'Finalizado'));
test('cancelado prevalece sobre las fechas',()=>assert.equal(U.estatusEvento(a,b,true,b),'Cancelado'));
test('fechas incompletas o invertidas no inventan un estado',()=>{assert.equal(U.estatusEvento('',b),'');assert.equal(U.estatusEvento(b,a),'');});
