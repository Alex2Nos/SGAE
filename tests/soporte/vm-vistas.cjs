/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: vm vistas. No forma parte del arranque normal del sistema.
 * Ubicación: tests/soporte/vm-vistas.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: cargar, preparar, alListo, createContext, runInContext, runInNewContext.
 */
// Soporte de pruebas DOM aisladas: usa el motor real y las plantillas del proyecto.
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const base=path.resolve(__dirname,'../../src/main/resources/static');
const motor=vm.runInNewContext(fs.readFileSync(path.join(base,'compartido/js/vistas-html.js'),'utf8')+'\nSGCCVistaHTML');
function cargar(d){for(const x of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,x.name);if(x.isDirectory())cargar(p);else if(p.split(path.sep).join('/').includes('/pestanas/plantillas/')&&p.endsWith('.html'))motor.registrar(fs.readFileSync(p,'utf8'));}}cargar(base);
function preparar(c={}){if(!c.SGCCVistaHTML)c.SGCCVistaHTML={render:motor.render,alListo(fn){const t=c.document?.addEventListener?c.document:c.window;if(t?.addEventListener)t.addEventListener('DOMContentLoaded',fn);}};return c;}
module.exports={...vm,motor,createContext(c={},o){return vm.createContext(preparar(c),o);},runInContext(s,c,o){return vm.runInContext(s,preparar(c),o);},runInNewContext(s,c={},o){return vm.runInNewContext(s,preparar(c),o);}};
