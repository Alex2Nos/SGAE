/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui1315 actividades.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui1315-actividades.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: read, refLabel, boton.
 */
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const base='src/main/resources/static/vistas/jefatura/';
const read=p=>fs.readFileSync(base+p,'utf8');
test('UI13.15 la fila de actividad conserva editar y eliminar, no calendario',()=>{
 const code=read('js/actividades/actividades-lista.js');
 const ctx=vm.createContext({state:{refCache:{categorias:[]}},refLabel:()=>'',escapeH:String,SGCCIconos:{boton:(icon,label,attrs)=>`<button ${attrs}>${label}</button>`}});
 vm.runInContext(fs.readFileSync("src/main/resources/static/compartido/js/plantillas.js","utf8"),ctx);
 vm.runInContext(code,ctx);
 const plantilla=read("pestanas/actividades/fila.html");
 const html=ctx.filaActividad({id:9,nombre_actividad:'Ajedrez',creditos:0.5,estado_publicacion:'Borrador'},{editable:true,deletable:true},[],plantilla);
 assert.match(html,/data-act="edit" data-id="9"/);
 assert.match(html,/data-act="remove" data-id="9"/);
 assert.match(html,/>0.5</);
 assert.doesNotMatch(html,/Horarios y lugar|data-activity-schedule/);
 assert.doesNotMatch(ctx.filaActividad({id:9}, {}, [],plantilla), /<button/);
 assert.match(code,/SGCCIconos\.leyenda\(\['editar','eliminar'\]\)/);
 assert.doesNotMatch(code,/data-activity-schedule|editarHorarioDeActividad/);
});
test('UI13.15 conserva editor de grupos y vista de horarios, retira diálogo duplicado',()=>{
 assert.match(read('js/catalogos-comunes/08-open-form.js'),/key==='grupos'&&f.name==='horario_texto'/);
 assert.match(read('js/horarios-lugares/09-render-horarios-ylugares.js'),/function renderHorariosYLugares/);
 assert.doesNotMatch(read('js/docentes/12-render-maestros-modales.js'),/editarHorarioDeActividad|horario-actividad-dialog/);
 assert.match(read('index.html'),/actividades-lista\.js\?v=ui13\.38/);
});
