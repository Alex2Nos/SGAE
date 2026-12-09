/*
 * GUÍA SGCC UI13.39 | Genera documentos HTML de apartados a partir del index del portal y su menú; también escribe paginas-rutas.js.
 * Ubicación: tools/generar-paginas.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: esc, write.
 */
/* UI13.36. Genera documentos HTML completos a partir del marco de cada portal.
 * Ejecutar desde la raíz: node tools/generar-paginas.cjs
 * No requiere paquetes externos. Los HTML generados se entregan listos para Spring.
 */
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'../src/main/resources/static/vistas');
const roles={jefatura:'inicio',administracion:'usuarios',alumno:'oferta',docente:'alumnos',secretaria:'creditos'};
const extras={jefatura:{diagnostico:'Diagnóstico',porgrupo:'Estudiantes por grupo',inscripciones:'Inscripciones',movimientos:'Movimientos de inventario',reportes:'Reportes'},administracion:{servicios:'Servicios'}};
const guest={'page-guest-events':'Eventos','page-guest-catalog':'Catálogo de actividades','page-map':'Cómo llegar'};
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const mapa={};
function write(rol,html,id,label){
 let h=html.replace(/<body\b([^>]*)>/,`<body$1 data-sgcc-portal="${rol}" data-sgcc-pagina="${id}">`).replace(/<title>[\s\S]*?<\/title>/,`<title>SGCC · ${esc(label)}</title>`);
 if(rol==='jefatura')h=h.replace(/(<h1 id="section-title">)[\s\S]*?(<\/h1>)/,`$1${esc(label)}$2`);
 h=h.replace(/(<div id="page-body"[^>]*>)(<div class="loading">[\s\S]*?<\/div>)(<\/div>)/,`$1<div class="loading" role="status">Cargando ${esc(label)}…</div>$3`);
 if(rol==='acceso')h=h.replace(/<section class="page hidden" id="([^"]+)">[\s\S]*?<\/section>/g,(m,k)=>k===id?m:'');
 fs.writeFileSync(path.join(root,rol,id+'.html'),`<!-- UI13.36 | Página independiente ${rol}/${id}. Marco común: index.html. Plantillas: pestanas/; lógica: js/. -->\n`+h);
}
for(const [rol,def] of Object.entries(roles)){
 const dir=path.join(root,rol),menu=fs.readFileSync(path.join(dir,'js/navegacion/menu.js'),'utf8'),html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
 const clean=menu.replace(/\/\*[\s\S]*?\*\//g,'').replace(/^\s*\/\/.*$/gm,'');
 const items=Object.fromEntries([...clean.matchAll(/"id"\s*:\s*"([\w-]+)"\s*,\s*"etiqueta"\s*:\s*"([^"]+)"/g)].map(m=>[m[1],m[2]]));
 Object.assign(items,extras[rol]||{});if(!items[def])throw Error('Menú incompleto '+rol);
 mapa[rol]={inicio:def,ids:Object.keys(items)};
 for(const [id,label] of Object.entries(items))write(rol,html,id,label);
}
const h=fs.readFileSync(path.join(root,'acceso/index.html'),'utf8');
mapa.acceso={inicio:'page-guest-events',ids:Object.keys(guest)};for(const [id,label] of Object.entries(guest))write('acceso',h,id,label);
fs.writeFileSync(path.join(root,'../compartido/js/paginas-rutas.js'),'/* Generado por tools/generar-paginas.cjs. */\nwindow.SGCCRutasPaginas=Object.freeze('+JSON.stringify(mapa,null,2)+');\n');
console.log(Object.fromEntries(Object.entries(mapa).map(([r,v])=>[r,v.ids.length])));
