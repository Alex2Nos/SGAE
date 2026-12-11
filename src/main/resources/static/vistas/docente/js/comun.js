// [BÁSICO] Código de docente que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/docente/js/comun.js.md




// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export const estado={usuario:null,grupos:[],grupo:null,seccion:'alumnos',alumnos:[],asistencias:[],rubrica:[],evaluables:[],notas:[],calificaciones:[],inventario:[],errores:[]};

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function esc(v){return String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function num(v){return Number(v);}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function entero(v,min=0,max=100){return v!==''&&v!==null&&Number.isInteger(Number(v))&&Number(v)>=min&&Number(v)<=max;}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function fechaHoy(d=new Date()){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Cancun',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d);const v=k=>p.find(x=>x.type===k).value;return `${v('year')}-${v('month')}-${v('day')}`;}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function titulo(t,sub=''){return SGAEVistaHTML.render("vistas/docente/comun#titulo-1", [`${esc(t)}`, `${esc(sub)}`]);}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function aviso(mensaje,error=false){let el=document.getElementById('notice');el.textContent=mensaje||'';el.className='notice'+(error?' error':'')+(mensaje?'':' hidden');}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export async function api(path,opts={}){
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const r=await fetch('/api'+path,{credentials:'same-origin',...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.mensaje||`HTTP ${r.status}`);return d;
}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function grupoId(){return Number(estado.grupo?.id_grupo||0);}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function dibujar(html){document.getElementById('page-body').innerHTML=html;}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function csv(nombre,headers,rows){const  
// [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado fmt; se reutiliza en las instrucciones sig…
fmt=v=>{let t=String(v??'');if(/^[\x00-\x20]*[=+@-]/.test(t))t="'"+t;return '"'+t.replaceAll('"','""')+'"';};const blob=new Blob(['\ufeff'+[headers,...rows].map(r=>r.map(fmt).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=nombre;a.click();setTimeout(()=>URL.revokeObjectURL(url),500);}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function asistenciaEnRevision(id){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const estados=new Map();
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 for(const a of estado.asistencias.filter(a=>Number(a.id_inscripcion)===Number(id))){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const fecha=String(a.fecha_clase||'').slice(0,10);if(!fecha)continue;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(estados.has(fecha)&&estados.get(fecha)!==a.estado_asistencia)return true;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  estados.set(fecha,a.estado_asistencia);
 }
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return false;
}
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function asistenciaPct(id){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(asistenciaEnRevision(id))return null;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const fechas=new Set(estado.asistencias.map(a=>String(a.fecha_clase||'').slice(0,10)).filter(Boolean));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!fechas.size)return null;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const presentes=new Set(estado.asistencias.filter(a=>Number(a.id_inscripcion)===Number(id)
     && a.estado_asistencia==='Presente').map(a=>String(a.fecha_clase||'').slice(0,10)).filter(Boolean)).size;
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return Math.round(100*presentes/fechas.size);
}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function calificacionEnRevision(id){return estado.calificaciones.filter(c=>Number(c.id_inscripcion)===Number(id)).length>1;}
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function calificacion(id){const filas=estado.calificaciones.filter(c=>Number(c.id_inscripcion)===Number(id));return filas.length===1?filas[0].calificacion??null:null;}
