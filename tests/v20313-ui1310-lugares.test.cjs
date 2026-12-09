/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui1310 lugares.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui1310-lugares.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: guardar, control, focus, el, api, navigate, notify.
 */
// UI13.10: probar el guardado real del formulario con API simulada.
const {test}=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('./soporte/vm-vistas.cjs');
const root='src/main/resources/static/';
async function guardar({page='lugares',editing=null,ambito='Interno',disabled=true,point='unidad:PA',nombre='Unidad Deportiva – Pista de Atletismo'}={}){
 const control=(value,disabled=false)=>({value,disabled,focus(){}});
 const fields={'edit-ambito_espacio':control(ambito,disabled),'edit-nombre_lugar':control(nombre),'edit-map-point':control(point,ambito==='Externo'),'edit-capacidad':control('100'),'edit-lugar_activo':control('true'),'edit-entidad_federativa':control(ambito==='Externo'?'Quintana Roo':'',ambito!=='Externo'),'form-message':{},'submit-editor':{}};
 const state={page,editing,formResource:'lugares',formMeta:{fields:[{name:'nombre_lugar',required:true,label:'Espacio'},{name:'ambito_espacio',required:true,label:'Ubicación'},{name:'capacidad'},{name:'lugar_activo',type:'bool'},{name:'entidad_federativa'}]}};
 let request; const ctx=vm.createContext({window:{},state,el:id=>fields[id],api:async(url,options)=>{request={url,method:options.method,data:JSON.parse(options.body)};return {};},navigate:async()=>{},notify:()=>{}});
 for(const f of ['compartido/js/config.js','vistas/jefatura/js/formularios-comunes/10-render-inscripcion-form.js'])vm.runInContext(fs.readFileSync(root+f,'utf8'),ctx);
 // Evitar dependencias visuales de cierre; conservar el guardado original.
 vm.runInContext('closeForm=()=>{}',ctx);
 await vm.runInContext('saveForm({preventDefault(){},currentTarget:{reportValidity(){return true}}})',ctx);
 assert.ok(request,fields['form-message'].textContent);return request;
}
test('UI13.10 alta interna envía ámbito obligatorio aunque selector esté deshabilitado y conserva código UD-03',async()=>{const r=await guardar();assert.equal(r.method,'POST');assert.equal(r.data.ambito_espacio,'Interno');assert.match(r.data.nombre_lugar,/\(Unidad Deportiva, UD-03\)$/);assert.equal(r.data.capacidad,'100');});
test('UI13.10 edición interna envía ámbito y mantiene código del mapa',async()=>{const r=await guardar({editing:7,point:'unidad:V2',nombre:'Cancha 2 (Unidad Deportiva, UD-08)'});assert.equal(r.method,'PUT');assert.equal(r.data.ambito_espacio,'Interno');assert.equal(r.data.nombre_lugar,'Cancha 2 (Unidad Deportiva, UD-08)');});
test('UI13.10 sede externa conserva ámbito, entidad y nombre sin etiqueta interna',async()=>{const r=await guardar({page:'planteles',ambito:'Externo',disabled:false,nombre:'Sede externa'});assert.equal(r.data.ambito_espacio,'Externo');assert.equal(r.data.entidad_federativa,'Quintana Roo');assert.equal(r.data.nombre_lugar,'Sede externa');});
