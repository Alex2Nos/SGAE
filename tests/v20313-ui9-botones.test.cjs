/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui9 botones.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui9-botones.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: read, env, el, addEventListener, notify, api, setHeading, columns, tableHTML.
 * Segmentos API: /api/jefe/datos/inscripciones.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const dir='src/main/resources/static/vistas/jefatura/js/';
const read=f=>fs.readFileSync(dir+f,'utf8');
const resource=read('catalogos-comunes/05-render-resource.js');
const grupos=read('grupos/grupos-lista.js');
const tabla=read('catalogos-comunes/07-cerrar-constancias.js');
const form=read('formularios-comunes/10-render-inscripcion-form.js');
function env(){const nodes=new Map(),calls=[],buttons=[];const el=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',addEventListener:(event,fn)=>nodes.get(id)[event]=fn});return nodes.get(id)};const ctx=vm.createContext({window:{},state:{page:'grupos'},el,notify:()=>{},api:async u=>{calls.push(u);return [{id:21,matricula:'12345678',alumno:'Prueba',estado:'Inscrito'}]},setHeading:()=>{},columns:()=>[{name:'alumno'}],tableHTML:()=>'<table>TEST</table>',escapeH:String,button:(...a)=>buttons.push(a),findMeta:()=>({editable:true,fields:[]}),preloadReferences:async()=>{},filter:()=>{},navigate:async()=>{},openForm:async()=>{},downloadXLSX:()=>{},downloadCSV:()=>{}});vm.runInContext(resource.slice(resource.indexOf('async function renderGroupStudents')),ctx);return {ctx,nodes,calls,buttons};}
test('UI11: errores de carga no dejan la tabla de grupos con otro título',async()=>{const e=env();e.ctx.api=async()=>{throw new Error('SQL no disponible')};await e.ctx.renderGroupStudents(9,'A1');assert.match(e.nodes.get('page-body').innerHTML,/No se pudo cargar la lista de estudiantes: SQL no disponible/);assert.equal(e.buttons.length,3);});
test('UI9: render real de inscripciones del periodo sin variable key global',async()=>{const e=env();await e.ctx.renderInscripcionesDelPeriodo();assert.equal(e.calls[0],'/api/jefe/datos/inscripciones?soloActual=true');assert.match(e.nodes.get('page-body').innerHTML,/TEST/);assert.equal(e.buttons.length,4);});
test('UI9: tabla anidada despacha al recurso inscripciones, no al menú grupos',()=>{assert.match(tabla,/const recurso=b\.closest\('table'\)\?\.dataset\.sgccRecurso\|\|state\.page/);assert.match(tabla,/openForm\(recurso,id\)/);assert.match(tabla,/mayDelete=!!meta\?\.deletable&&key!==\x27inscripciones\x27/);});
test('UI9: acciones de grupo esperan y muestran errores',()=>{for(const action of ['editar','cupos','alumnos','inscribir','desactivar','definitivo'])assert.match(grupos,new RegExp("case '"+action+"':await "));assert.match(grupos,/catch\(error\)\{notify\(error.message/);});
test('UI9: formulario de inscripción incluye motivo y recupera grupo omitido del catálogo',()=>{assert.match(read('../pestanas/plantillas/formularios-comunes/10-render-inscripcion-form.html'),/id="edit-motivo_baja"/);assert.match(form,/grupos=\[\.\.\.grupos,await api/);});
