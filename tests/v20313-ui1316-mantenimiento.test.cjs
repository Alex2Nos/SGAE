/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui1316 mantenimiento.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui1316-mantenimiento.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: env, text, slots.
 */
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const root='src/main/resources/static/';
const fuente=fs.readFileSync(root+'compartido/js/plantillas.js','utf8');
function env(fetch){const c=vm.createContext({fetch});vm.runInContext(fuente,c);return vm.runInContext('SGCCPlantillas',c);}
test('UI13.16: espacios estrictos, datos no reinterpretados, carga local',async()=>{
 const llamadas=[];const h=env(async(path,opts)=>{llamadas.push([path,opts]);return {ok:true,text:async()=>'<p>{{nombre}}</p>'};});
 assert.equal(await h.render('actividades/listado',{nombre:'&lt;b&gt;{{literal}}'}),'<p>&lt;b&gt;{{literal}}</p>');
 assert.equal(llamadas[0][0],'/vistas/jefatura/pestanas/actividades/listado.html?v=ui13.16');
 assert.equal(llamadas[0][1].credentials,'same-origin');
 assert.throws(()=>h.rellenar('{{nombre}}',{}),/Falta el espacio/);
 assert.throws(()=>h.rellenar('<p></p>',{nombre:'x'}),/no contiene el espacio/);
 await assert.rejects(h.cargar('../no-autorizado'),/no registrada/);
 const err=env(async()=>({ok:false,status:404}));await assert.rejects(err.cargar('grupos/fila'),/HTTP 404/);
});
test('UI13.16: plantillas de formularios preservan todos los campos editables del catálogo',()=>{
 const j=root+'vistas/jefatura/pestanas/';
 const a=fs.readFileSync(j+'actividades/formulario.html','utf8');const g=fs.readFileSync(j+'grupos/formulario.html','utf8');
 const slots=s=>Array.from(s.matchAll(/\{\{([a-zA-Z_][a-zA-Z_0-9]*)\}\}/g),x=>x[1]);
 assert.deepEqual(slots(a),['nombre_actividad','id_categoria','descripcion_actividad','creditos','estado_publicacion']);
 assert.deepEqual(slots(g),['id_actividad','id_periodo','id_turno','id_lugar','id_empleado','tipo_grupo','nombre_grupo','cupo_maximo','horas_por_dia','estado_grupo','sesion_conjunta','horario_texto']);
 assert.match(g,/id="mapa-lugar-form"/);assert.match(g,/id="crear-periodo-desde-grupo"/);
 for(const t of ['actividades','grupos'])for(const f of ['listado','categoria','fila','formulario'])assert.ok(fs.existsSync(j+t+'/'+f+'.html'));
});
test('UI13.16: activación excepcional mantiene su formulario y API en archivos separados',()=>{
 const base=root+'vistas/activacion-excepcional/';const html=fs.readFileSync(base+'index.html','utf8');const js=fs.readFileSync(base+'js/activacion.js','utf8');
 assert.match(html,/css\/activacion\.css/);assert.match(html,/js\/activacion\.js/);assert.doesNotMatch(html,/<style>|<script>/);
 assert.match(js,/\/api\/activacion-excepcional\/confirmar/);assert.match(js,/history\.replaceState/);
});
