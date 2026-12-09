/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: ui1335 plantillas html.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/ui1335-plantillas-html.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: leer, recorrer, rel, motor, revisar, hasAttribute, append, createElement, setAttribute.
 */
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const base=path.resolve(__dirname,'../src/main/resources/static');
const leer=f=>fs.readFileSync(path.join(base,f),'utf8');
const motorFuente=leer('compartido/js/vistas-html.js');
const recorrer=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?recorrer(path.join(d,x.name)):[path.join(d,x.name)]);
const archivos=recorrer(base),rel=f=>path.relative(base,f).split(path.sep).join('/');
const plantillas=archivos.filter(f=>rel(f).includes('/pestanas/plantillas/')&&f.endsWith('.html'));
const patron=/<!-- SGCC:plantilla ([\w/\-#]+) -->([\s\S]*?)<!-- SGCC:fin \1 -->/g;
const motor=()=>vm.runInNewContext(motorFuente+'\nSGCCVistaHTML');
test('UI13.35: cada bloque tiene un identificador único, espacios consecutivos y salida literal',()=>{
 const m=motor(),ids=new Set();for(const f of plantillas){const txt=fs.readFileSync(f,'utf8');m.registrar(txt);for(const [,id,html] of txt.matchAll(patron)){assert.ok(!ids.has(id));ids.add(id);const slots=[...html.matchAll(/\{\{sgcc_(\d+)\}\}/g)].map(x=>Number(x[1]));assert.deepEqual(slots,[...Array(slots.length).keys()]);const v=slots.map(i=>`&lt;${i}&gt;{{sgcc_0}}`);assert.equal(m.render(id,v),html.replace(/\{\{sgcc_(\d+)\}\}/g,(_,i)=>v[i]));}}
 const refs=archivos.filter(f=>f.endsWith('.js')).flatMap(f=>[...fs.readFileSync(f,'utf8').matchAll(/SGCCVistaHTML\.render\("([^"\n]+)"/g)].map(x=>x[1]));assert.equal(ids.size,499);assert.equal(plantillas.length,69);assert.equal(refs.length,ids.size);assert.deepEqual(new Set(refs),ids);
});
test('UI13.35: no se reinterpretan los datos y los errores de contrato se detectan',()=>{
 const m=motor();m.registrar('<!-- SGCC:plantilla prueba#fila-1 --><b>{{sgcc_0}}</b><!-- SGCC:fin prueba#fila-1 -->');assert.equal(m.render('prueba#fila-1',['&lt;script&gt;{{sgcc_0}}']),'<b>&lt;script&gt;{{sgcc_0}}</b>');assert.throws(()=>m.render('no-existe',[]),/no cargada/);assert.throws(()=>m.render('prueba#fila-1',[]),/Falta el espacio/);assert.throws(()=>m.render('prueba#fila-1',['x','y']),/incompatibles/);assert.throws(()=>m.registrar('<!-- SGCC:plantilla prueba#fila-1 -->x<!-- SGCC:fin prueba#fila-1 -->'),/duplicada/);
});
test('UI13.35: cada portal declara todos los archivos HTML de sus scripts y dependencias',()=>{
 for(const rol of ['acceso','administracion','alumno','docente','jefatura','secretaria']){
  const html=leer(`vistas/${rol}/index.html`),lista=JSON.parse(html.match(/<script type="application\/json" id="sgcc-html-archivos">([\s\S]*?)<\/script>/)[1]);assert.equal(lista.length,new Set(lista).size);const cargadas=new Set(lista.map(x=>x.slice(1)));for(const f of cargadas)assert.ok(fs.existsSync(path.join(base,f)),f);const vistos=new Set();function revisar(f){if(vistos.has(f))return;vistos.add(f);const txt=leer(f);for(const [,id] of txt.matchAll(/SGCCVistaHTML\.render\("([^"\n]+)"/g)){const fragmento=id.split('#')[0].replace(/^(vistas\/[^/]+|compartido)\//,'$1/pestanas/plantillas/')+'.html';assert.ok(cargadas.has(fragmento),`${rol}: ${fragmento}`);}for(const [,imp] of txt.matchAll(/\bfrom\s+['"](\.[^'"]+\.js)(?:\?[^'"]*)?['"]/g))revisar(path.posix.normalize(path.posix.join(path.posix.dirname(f),imp)));}
  for(const [,f] of html.matchAll(/data-src="\/([^"?]+\.js)(?:\?[^" ]*)?"/g))revisar(f);
  if(rol==='docente')assert.match(html,/data-module data-defer data-src="\/vistas\/docente\/js\/maestro.js/);
 }
});
test('UI13.35: las plantillas se cargan antes de los scripts, y los callbacks después',async()=>{
 const eventos=[],body={inert:false},nodos=[{dataset:{src:'diferido.js'},hasAttribute:n=>n==='data-defer'},{dataset:{src:'normal.js'},hasAttribute:()=>false},{dataset:{src:'modulo.js'},hasAttribute:n=>n==='data-defer'||n==='data-module'}];let ctx;const document={body,documentElement:{append(){}},head:{append(s){eventos.push(s.src);assert.equal(body.inert,true);assert.equal(vm.runInContext('SGCCVistaHTML.render("prueba#fila-1",["ok"])',ctx),'ok');if(s.src==='modulo.js')assert.equal(s.type,'module');vm.runInContext('SGCCVistaHTML.alListo(()=>eventos.push("listo"))',ctx);s.onload();}},createElement(){return {setAttribute(){},style:{},remove(){}}},getElementById(){return {textContent:'["/compartido/pestanas/plantillas/prueba.html"]'}},querySelectorAll(){return nodos;}};ctx=vm.createContext({document,eventos,fetch:async()=>{eventos.push('html');return {ok:true,text:async()=> '<!-- SGCC:plantilla prueba#fila-1 -->{{sgcc_0}}<!-- SGCC:fin prueba#fila-1 -->'};},console});await vm.runInContext(motorFuente.replace("if(typeof document!=='undefined')void SGCCVistaHTML.iniciar();",'')+'\nSGCCVistaHTML.iniciar()',ctx);assert.deepEqual(eventos,['html','normal.js','diferido.js','modulo.js','listo','listo','listo']);assert.equal(body.inert,false);
});
