/*
 * GUÍA SGCC UI13.39 | Genera documentos de categorías, tipos y acciones a partir de las páginas principales; también escribe subpaginas-rutas.js.
 * Ubicación: tools/generar-subpaginas.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: add.
 */
/* UI13.37: documentos de subapartados, generados sin dependencias externas. */
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../src/main/resources/static');
const manifest={};
function add(rol,parent,id,title,kind,extra={}){
 const key=parent+'/'+id; (manifest[rol]??={})[key]={parent,id,title,kind,...extra};
 const file=path.join(root,'vistas',rol,parent,id+'.html');fs.mkdirSync(path.dirname(file),{recursive:true});
 let html=fs.readFileSync(path.join(root,'vistas',rol,parent+'.html'),'utf8');
 html=html.replace(`data-sgcc-pagina="${parent}"`,`data-sgcc-pagina="${parent}" data-sgcc-subpagina="${key}" data-sgcc-clase="${kind}"`)
 .replace(/<title>[^<]*<\/title>/,`<title>SGCC · ${title}</title>`)
 .replace('</head>','<link rel="stylesheet" href="/compartido/css/subpaginas.css?v=ui13.38"></head>');
 if(rol!=='acceso')html=html.replace(/(<div id="page-body"[^>]*>)/,`<nav class="sgcc-subruta-nav" aria-label="Apartado actual"><a class="btn btn-line" href="/vistas/${rol}/${parent}.html">← Volver al apartado</a><span>${title}</span></nav>$1`);
 if(rol==='jefatura')html=html.replace(/(<h1 id="section-title">)[\s\S]*?(<\/h1>)/,`$1${title}$2`);
 fs.writeFileSync(file,html.replace(/^<!-- UI13\.36[^\n]*\n/,'') );
}
const cats=[['deportivas','Deportiva'],['culturales','Cultural'],['civicas','Cívica'],['academicas','Académica'],['otra-categoria','']];
const tipos=[['extraescolares','Extraescolar'],['selectivos','Selectivo'],['otro-tipo','']];
for(const [rol,parent,hasTipo] of [['jefatura','actividades',false],['jefatura','grupos',true],['jefatura','horarios-lugares',true],['acceso','page-guest-catalog',true],['alumno','oferta',false]]){
 for(const [id,cat] of cats)add(rol,parent,id,cat||'Otra categoría','filtro',{cat});
 if(hasTipo)for(const [id,tipo] of tipos){add(rol,parent,id,tipo||'Otro tipo','filtro',{tipo});for(const [c,cat] of cats)add(rol,parent,id+'-'+c,`${tipo||'Otro tipo'} · ${cat||'Otra categoría'}`,'filtro',{cat,tipo});}
}
for(const p of ['actividades','grupos','periodos','turnos','categorias','lugares','planteles','eventos','inventario','alumnos','docentes','inscripciones','movimientos','constancias'])for(const [id,t] of [['registrar','Registrar'],['editar','Editar']])add('jefatura',p,id,`${t} · ${p}`,'editor',{action:'form'});
for(const [p,id,t,kind,action] of [
 ['grupos','cupos','Administrar cupos','editor','form'],['grupos','estudiantes','Estudiantes inscritos','consulta','estudiantes'],['grupos','historial','Historial de inscripciones','consulta','estudiantes'],['grupos','inscripciones-periodo','Inscripciones del periodo','consulta','inscripciones'],['horarios-lugares','administrar','Administrar horario','dialogo','programacion'],['inventario','prestar','Registrar préstamo','editor','prestar'],['inventario','devolver','Registrar devolución','editor','devolver'],['inventario','autorizar-solicitud','Autorizar solicitud','editor','solicitud'],['inventario','rechazar-solicitud','Rechazar solicitud','editor','solicitud'],['inventario','confirmar-devolucion','Confirmar devolución','editor','solicitud-devolucion'],['inventario','rechazar-devolucion','Rechazar devolución','editor','solicitud-devolucion'],['maestros','asignar-grupo','Asignar grupo','consulta','asignar-grupo'],['planteles','lugar-registrar','Registrar sede externa','editor','form'],['planteles','lugar-editar','Editar sede externa','editor','form'],['constancias','consulta-general','Consulta general de constancias','dialogo','consulta-constancias'],['constancias','por-grupo','Constancias por grupo','dialogo','constancias-grupo'],['reportes-vivo','configurar','Configurar reporte','dialogo','reporte']])add('jefatura',p,id,t,kind,{action});
for(const [id,t] of [['registrar','Registrar cuenta'],['editar-rol','Cambiar rol'],['correo','Cambiar correo'],['restablecer','Restablecer contraseña'],['relevo','Relevo de cuenta']])add('administracion','usuarios',id,t,'editor',{action:id});
for(const [id,t] of [['ventana','Periodo de inscripciones'],['padron','Padrón institucional'],['sin-control','Acceso sin número de control']])add('administracion','activacion',id,t,'pestana',{action:'activacion'});
add('alumno','constancias','consultar','Consultar constancia','consulta',{action:'constancia'});
for(const [rol,parent,id,title,kind,action] of [
 ['secretaria','padron','registrar','Registrar estudiante','dialogo','estudiante'],['secretaria','padron','editar','Modificar estudiante','dialogo','estudiante'],
 ['docente','inventario','solicitar','Solicitar material','dialogo','solicitar'],['docente','inventario','devolver','Solicitar devolución','dialogo','devolver'],
 ...['futuro','presente','pasado'].map(k=>['acceso','page-guest-events',k,k,'pestana','eventos']),
 ...['futuros','presentes','pasados'].map(k=>['alumno','eventos',k,k,'pestana','eventos']),
 ['acceso','page-map','campus','Plantel','pestana','mapa'],['acceso','page-map','unidad-deportiva','Unidad Deportiva','pestana','mapa']
])add(rol,parent,id,title,kind,{action});
fs.writeFileSync(path.join(root,'compartido/js/subpaginas-rutas.js'),'/* UI13.37 | Rutas de subapartados. */\nwindow.SGCCSubrutas=Object.freeze('+JSON.stringify(manifest,null,2)+');\n');
console.log('Subpáginas:',Object.fromEntries(Object.entries(manifest).map(([r,v])=>[r,Object.keys(v).length])));
