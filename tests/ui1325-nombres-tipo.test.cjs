/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: ui1325 nombres tipo.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/ui1325-nombres-tipo.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: read, el, addEventListener, findMeta, setHeading, api, escapeH, button, boton.
 */
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const web='src/main/resources/static/vistas/jefatura/';const java='src/main/java/sgcc/modulos/';const read=p=>fs.readFileSync(p,'utf8');
test('UI13.25: servidor separa tipos y elige AUTO, conserva nombre en edición',()=>{
 const s=read(java+'actividades/AsignacionNombreGrupo.java');assert.match(s,/id_periodo=\? AND tipo_grupo=\? AND id_grupo<>\?/);assert.match(s,/tipo\.equals\(anterior\.get\("tipo_grupo"\)\)/);assert.match(s,/NombresGrupo\.elegir\("AUTO",usados\(jdbc,actividad,periodo,tipo,excluir\)\)/);assert.match(s,/UPDLOCK,HOLDLOCK/);
 const svc=read(java+'jefatura/JefeDepartamentoService.java');assert.match(svc,/asignar\(jdbc,a\.intValue\(\),p\.intValue\(\),tipo,id\)/);assert.match(svc,/"automatico",nombre/);
});
test('UI13.25: formulario sin selector de nombres, actualización por tipo',()=>{const s=read(web+'js/catalogos-comunes/08-open-form.js');const html=read(web+'pestanas/plantillas/catalogos-comunes/08-open-form.html');assert.match(html,/<input id="edit-nombre_grupo" name="nombre_grupo" readonly/);assert.doesNotMatch(html,/<select id="edit-nombre_grupo"/);assert.match(s,/tipo:tipoHorario.value/);assert.match(s,/tipoHorario\?\.addEventListener\('change',actualizarNombres\)/);});
test('UI13.25: render de grupos A1 homónimos en secciones independientes',async()=>{
 const elements=new Map();const el=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',value:'',addEventListener(){}});return elements.get(id);};
 const rows=[{id:1,nombre_grupo:'A1',actividad:'Ajedrez',categoria:'Deportiva',tipo_grupo:'Extraescolar'},{id:2,nombre_grupo:'A1',actividad:'Ajedrez',categoria:'Deportiva',tipo_grupo:'Selectivo'}];
 const ctx=vm.createContext({state:{},el,findMeta:()=>({}),setHeading(){},api:async()=>rows,escapeH:x=>String(x??''),button(){},SGCCIconos:{boton:()=>'',estatus:()=>'',leyenda:()=>''},fetch:async url=>({ok:true,text:async()=>read(web+'pestanas/'+url.split('/pestanas/')[1].split('?')[0])})});
 vm.runInContext(read('src/main/resources/static/compartido/js/plantillas.js'),ctx);vm.runInContext(read(web+'js/grupos/grupos-lista.js'),ctx);await vm.runInContext('renderGrupos()',ctx);const html=el('page-body').innerHTML;assert.match(html,/data-tipo="Extraescolar"><h2>Extraescolares/);assert.match(html,/data-tipo="Selectivo"><h2>Selectivos/);assert.match(html,/id="grupos-tipo"/);assert.equal((html.match(/<strong>A1<\/strong>/g)||[]).length,2);
});
test('UI13.25: SQL de actualización y alta separan tipo',()=>{const sql=read('database/43_SGCC_BD_UI13_25_NOMBRES_POR_TIPO.sql');assert.match(sql,/CREATE UNIQUE INDEX .* ON dbo\.grupo\(id_actividad,id_periodo,tipo_grupo,nombre_grupo\)/);const alta=read('database/44_REGISTRAR_SELECTIVOS_UI13_25.sql');assert.equal((alta.match(/\(\d+, N'[^']+', N'A1',/g)||[]).length,16);assert.match(alta,/g.tipo_grupo=N'Selectivo' AND g.nombre_grupo=p.grupo/);});
