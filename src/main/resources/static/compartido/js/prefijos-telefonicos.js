// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/prefijos-telefonicos.js.md

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(function(global){
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const PAISES=Object.freeze([["MX","México","+52"],["BZ","Belice","+501"],["AF","Afganistán","+93"],["AL","Albania","+355"],["DE","Alemania","+49"],["AD","Andorra","+376"],["AO","Angola","+244"],["AI","Anguila","+1"],["AG","Antigua y Barbuda","+1"],["AQ","Antártida",""],["SA","Arabia Saudí","+966"],["DZ","Argelia","+213"],["AR","Argentina","+54"],["AM","Armenia","+374"],["AW","Aruba","+297"],["AU","Australia","+61"],["AT","Austria","+43"],["AZ","Azerbaiyán","+994"],["BS","Bahamas","+1"],["BD","Bangladés","+880"],["BB","Barbados","+1"],["BH","Baréin","+973"],["BJ","Benín","+229"],["BM","Bermudas","+1"],["BY","Bielorrusia","+375"],["BO","Bolivia","+591"],["BA","Bosnia y Herzegovina","+387"],["BW","Botsuana","+267"],["BR","Brasil","+55"],["BN","Brunéi","+673"],["BG","Bulgaria","+359"],["BF","Burkina Faso","+226"],["BI","Burundi","+257"],["BT","Bután","+975"],["BE","Bélgica","+32"],["CV","Cabo Verde","+238"],["KH","Camboya","+855"],["CM","Camerún","+237"],["CA","Canadá","+1"],["BQ","Caribe neerlandés","+599"],["QA","Catar","+974"],["TD","Chad","+235"],["CZ","Chequia","+420"],["CL","Chile","+56"],["CN","China","+86"],["CY","Chipre","+357"],["VA","Ciudad del Vaticano","+39"],["CO","Colombia","+57"],["KM","Comoras","+269"],["CG","Congo","+242"],["KP","Corea del Norte","+850"],["KR","Corea del Sur","+82"],["CR","Costa Rica","+506"],["HR","Croacia","+385"],["CU","Cuba","+53"],["CW","Curazao","+599"],["CI","Côte d’Ivoire","+225"],["DK","Dinamarca","+45"],["DM","Dominica","+1"],["EC","Ecuador","+593"],["EG","Egipto","+20"],["SV","El Salvador","+503"],["AE","Emiratos Árabes Unidos","+971"],["ER","Eritrea","+291"],["SK","Eslovaquia","+421"],["SI","Eslovenia","+386"],["ES","España","+34"],["US","Estados Unidos","+1"],["EE","Estonia","+372"],["SZ","Esuatini","+268"],["ET","Etiopía","+251"],["PH","Filipinas","+63"],["FI","Finlandia","+358"],["FJ","Fiyi","+679"],["FR","Francia","+33"],["GA","Gabón","+241"],["GM","Gambia","+220"],["GE","Georgia","+995"],["GH","Ghana","+233"],["GI","Gibraltar","+350"],["GD","Granada","+1"],["GR","Grecia","+30"],["GL","Groenlandia","+299"],["GP","Guadalupe","+590"],["GU","Guam","+1"],["GT","Guatemala","+502"],["GF","Guayana Francesa","+594"],["GG","Guernesey","+44"],["GN","Guinea","+224"],["GQ","Guinea Ecuatorial","+240"],["GW","Guinea-Bisáu","+245"],["GY","Guyana","+592"],["HT","Haití","+509"],["HN","Honduras","+504"],["HU","Hungría","+36"],["IN","India","+91"],["ID","Indonesia","+62"],["IQ","Irak","+964"],["IE","Irlanda","+353"],["IR","Irán","+98"],["BV","Isla Bouvet",""],["IM","Isla de Man","+44"],["CX","Isla de Navidad","+61"],["NF","Isla Norfolk","+672"],["IS","Islandia","+354"],["AX","Islas Aland","+358"],["KY","Islas Caimán","+1"],["CC","Islas Cocos","+61"],["CK","Islas Cook","+682"],["FO","Islas Feroe","+298"],["GS","Islas Georgia del Sur y Sandwich del Sur",""],["HM","Islas Heard y McDonald",""],["FK","Islas Malvinas","+500"],["MP","Islas Marianas del Norte","+1"],["MH","Islas Marshall","+692"],["UM","Islas menores alejadas de EE. UU.",""],["PN","Islas Pitcairn","+64"],["SB","Islas Salomón","+677"],["TC","Islas Turcas y Caicos","+1"],["VG","Islas Vírgenes Británicas","+1"],["VI","Islas Vírgenes de EE. UU.","+1"],["IL","Israel","+972"],["IT","Italia","+39"],["JM","Jamaica","+1"],["JP","Japón","+81"],["JE","Jersey","+44"],["JO","Jordania","+962"],["KZ","Kazajistán","+7"],["KE","Kenia","+254"],["KG","Kirguistán","+996"],["KI","Kiribati","+686"],["KW","Kuwait","+965"],["LA","Laos","+856"],["LS","Lesoto","+266"],["LV","Letonia","+371"],["LR","Liberia","+231"],["LY","Libia","+218"],["LI","Liechtenstein","+423"],["LT","Lituania","+370"],["LU","Luxemburgo","+352"],["LB","Líbano","+961"],["MK","Macedonia del Norte","+389"],["MG","Madagascar","+261"],["MY","Malasia","+60"],["MW","Malaui","+265"],["MV","Maldivas","+960"],["ML","Mali","+223"],["MT","Malta","+356"],["MA","Marruecos","+212"],["MQ","Martinica","+596"],["MU","Mauricio","+230"],["MR","Mauritania","+222"],["YT","Mayotte","+262"],["FM","Micronesia","+691"],["MD","Moldavia","+373"],["MN","Mongolia","+976"],["ME","Montenegro","+382"],["MS","Montserrat","+1"],["MZ","Mozambique","+258"],["MM","Myanmar (Birmania)","+95"],["MC","Mónaco","+377"],["NA","Namibia","+264"],["NR","Nauru","+674"],["NP","Nepal","+977"],["NI","Nicaragua","+505"],["NG","Nigeria","+234"],["NU","Niue","+683"],["NO","Noruega","+47"],["NC","Nueva Caledonia","+687"],["NZ","Nueva Zelanda","+64"],["NE","Níger","+227"],["OM","Omán","+968"],["PK","Pakistán","+92"],["PW","Palaos","+680"],["PS","Palestina","+970"],["PA","Panamá","+507"],["PG","Papúa Nueva Guinea","+675"],["PY","Paraguay","+595"],["NL","Países Bajos","+31"],["PE","Perú","+51"],["PF","Polinesia Francesa","+689"],["PL","Polonia","+48"],["PT","Portugal","+351"],["PR","Puerto Rico","+1"],["HK","RAE de Hong Kong (China)","+852"],["MO","RAE de Macao (China)","+853"],["GB","Reino Unido","+44"],["CF","República Centroafricana","+236"],["CD","República Democrática del Congo","+243"],["DO","República Dominicana","+1"],["RE","Reunión","+262"],["RW","Ruanda","+250"],["RO","Rumanía","+40"],["RU","Rusia","+7"],["WS","Samoa","+685"],["AS","Samoa Americana","+1"],["BL","San Bartolomé","+590"],["KN","San Cristóbal y Nieves","+1"],["SM","San Marino","+378"],["MF","San Martín","+590"],["PM","San Pedro y Miquelón","+508"],["VC","San Vicente y las Granadinas","+1"],["SH","Santa Elena","+290"],["LC","Santa Lucía","+1"],["ST","Santo Tomé y Príncipe","+239"],["SN","Senegal","+221"],["RS","Serbia","+381"],["SC","Seychelles","+248"],["SL","Sierra Leona","+232"],["SG","Singapur","+65"],["SX","Sint Maarten","+1"],["SY","Siria","+963"],["SO","Somalia","+252"],["LK","Sri Lanka","+94"],["ZA","Sudáfrica","+27"],["SD","Sudán","+249"],["SS","Sudán del Sur","+211"],["SE","Suecia","+46"],["CH","Suiza","+41"],["SR","Surinam","+597"],["SJ","Svalbard y Jan Mayen","+47"],["EH","Sáhara Occidental","+212"],["TH","Tailandia","+66"],["TW","Taiwán","+886"],["TZ","Tanzania","+255"],["TJ","Tayikistán","+992"],["IO","Territorio Británico del Océano Índico","+246"],["TF","Territorios Australes Franceses",""],["TL","Timor-Leste","+670"],["TG","Togo","+228"],["TK","Tokelau","+690"],["TO","Tonga","+676"],["TT","Trinidad y Tobago","+1"],["TM","Turkmenistán","+993"],["TR","Turquía","+90"],["TV","Tuvalu","+688"],["TN","Túnez","+216"],["UA","Ucrania","+380"],["UG","Uganda","+256"],["UY","Uruguay","+598"],["UZ","Uzbekistán","+998"],["VU","Vanuatu","+678"],["VE","Venezuela","+58"],["VN","Vietnam","+84"],["WF","Wallis y Futuna","+681"],["YE","Yemen","+967"],["DJ","Yibuti","+253"],["ZM","Zambia","+260"],["ZW","Zimbabue","+263"]].map(([iso,nombre,prefijo])=>Object.freeze({iso,nombre,prefijo})));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const POR_ISO=new Map(PAISES.map(p=>[p.iso,p]));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const PAISES_CON_PREFIJO=PAISES.filter(p=>p.prefijo);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const EJEMPLOS_PREFIJO={'+1':'US','+7':'RU','+44':'GB','+47':'NO','+358':'FI','+590':'GP','+599':'CW'};
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const POR_PREFIJO=[...PAISES_CON_PREFIJO].sort((a,b)=>
   b.prefijo.length-a.prefijo.length ||
   ((a.iso===EJEMPLOS_PREFIJO[a.prefijo])?-1:(b.iso===EJEMPLOS_PREFIJO[b.prefijo])?1:0));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const limpiarTexto=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 // [BÁSICO] Función/método normalizar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function normalizar(pais,numero){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const v=String(numero??'').trim();
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!v)return '';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!/^\+?[\d\s().-]+$/.test(v))throw new Error('El teléfono solo admite números, espacios, paréntesis y guiones.');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const esInternacional=v.startsWith('+');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const digitos=v.replace(/\D/g,'');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const obj=POR_ISO.get(String(pais||'MX'));
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const codigo=/^\+?[1-9]\d{0,3}$/.test(String(pais||''))?'+'+String(pais).replace(/\D/g,''):obj?.prefijo;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!esInternacional && !codigo)throw new Error('Escribe un prefijo telefónico válido.');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!esInternacional && !PAISES_CON_PREFIJO.some(p=>p.prefijo===codigo))throw new Error('El prefijo no existe en el catálogo; selecciona una sugerencia.');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const completo=esInternacional?'+'+digitos:codigo+digitos;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!/^\+[1-9]\d{6,14}$/.test(completo))throw new Error('Teléfono inválido: el número internacional debe tener entre 7 y 15 dígitos, incluido el prefijo.');
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return completo;
 }
 // [BÁSICO] Función/método separar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function separar(numero){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const v=String(numero??'').trim();
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!v)return {iso:'MX',nacional:''};
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(/^\d{10}$/.test(v))return {iso:'MX',nacional:v};
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!/^\+[1-9]\d{6,14}$/.test(v))return {iso:'MX',nacional:v};
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const pais=POR_PREFIJO.find(p=>v.startsWith(p.prefijo));
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return pais?{iso:pais.iso,nacional:v.slice(pais.prefijo.length)}:{iso:'MX',nacional:v};
 }
 // [BÁSICO] Función/método listaHtml: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function listaHtml(filtro,actual){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const q=limpiarTexto(filtro).trim();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let hallados=0;
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const html=PAISES.filter(p=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const coincide=!q||limpiarTexto(p.nombre).includes(q)||limpiarTexto(p.iso).includes(q)||p.prefijo.includes(q);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(coincide)hallados++;
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return coincide||p.iso===actual;
  }).map(p=>`<option value="${p.iso}" ${p.prefijo?'':'disabled'}>${p.nombre} · ${p.prefijo||'sin prefijo propio'}</option>`).join('');
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return {html,hallados};
 }
 // [BÁSICO] Función/método renderControl: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function renderControl(inputHtml){
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return SGAEVistaHTML.render("compartido/prefijos-telefonicos#renderControl-1", [`${inputHtml}`]);
 }
 // [BÁSICO] Función/método montar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function montar(raiz){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const picker=raiz?.querySelector('[data-sgae-phone-picker]');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!picker||picker.dataset.montado==='1')return;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  picker.dataset.montado='1';
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const prefijo=picker.querySelector('#edit-telefono-prefijo');
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const numero=picker.querySelector('#edit-telefono_internacional');
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const opciones=picker.querySelector('#edit-telefono-sugerencias');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const anterior=separar(numero.value);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const paisAnterior=POR_ISO.get(anterior.iso);
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  prefijo.value=paisAnterior?.prefijo||'+52';
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  numero.value=anterior.nacional;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const ocultar=()=>{opciones.hidden=true;opciones.replaceChildren();prefijo.setAttribute('aria-expanded','false');};
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const sugerir=()=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const valor=prefijo.value.trim().replace(/[^+0-9]/g,'');
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const codigo=valor.startsWith('+')?valor:'+'+valor;
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!/^[+]\d{1,4}$/.test(codigo)){ocultar();return;}
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const encontrados=PAISES_CON_PREFIJO.filter(p=>p.prefijo.startsWith(codigo));
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   opciones.replaceChildren();
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!encontrados.length){ocultar();return;}
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   for(const p of encontrados){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const boton=document.createElement('button');boton.type='button';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    boton.className='sgae-phone-option';boton.setAttribute('role','option');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    boton.textContent=p.nombre+' · '+p.prefijo;
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    boton.addEventListener('click',()=>{prefijo.value=p.prefijo;ocultar();numero.focus();});
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    opciones.appendChild(boton);
   }
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const espacio=picker.getBoundingClientRect();
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   picker.dataset.openTop=window.innerHeight-espacio.bottom<220?'1':'0';
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   opciones.hidden=false;prefijo.setAttribute('aria-expanded','true');
  };
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  prefijo.addEventListener('input',()=>{numero.setCustomValidity('');sugerir();});
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  prefijo.addEventListener('focus',()=>{prefijo.select();sugerir();});
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  prefijo.addEventListener('keydown',e=>{
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(e.key==='Escape')ocultar();
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(e.key==='ArrowDown'&&!opciones.hidden){e.preventDefault();opciones.querySelector('button')?.focus();}
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(e.key==='Enter'&& !opciones.hidden)e.preventDefault();
  });
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  picker.addEventListener('focusout',()=>setTimeout(()=>{
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(!picker.contains(document.activeElement))ocultar();
  },100));
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  numero.addEventListener('input',()=>{
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   numero.setCustomValidity('');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(numero.value.trim().startsWith('+')){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const extraido=separar(numero.value.replace(/[\s().-]/g,''));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(extraido.nacional!==numero.value && POR_ISO.has(extraido.iso)){
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     prefijo.value=POR_ISO.get(extraido.iso).prefijo;
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     numero.value=extraido.nacional;ocultar();
    }
   }
  });
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  picker.obtenerE164=()=>normalizar(prefijo.value,numero.value);
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  picker.inputNumero=numero;
 }
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const api=Object.freeze({paises:PAISES,normalizar,separar,renderControl,montar});
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 global.SGAEPrefijos=api;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
