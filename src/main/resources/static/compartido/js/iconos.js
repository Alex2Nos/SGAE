// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/iconos.js.md





// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(function () {
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  'use strict';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const P = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    editar: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    eliminar: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    estudiantes: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    inscribir: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="M19 8v6"/><path d="M16 11h6"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    horario: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M12 14v3l2 1"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    constancia: '<circle cx="12" cy="8" r="6"/><path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    correo: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    llave: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3"/><path d="m16 7 3 3"/><path d="m18 5 2 2"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    desactivar: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    activar: '<path d="M20 6 9 17l-5-5"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    autorizar: '<path d="M20 6 9 17l-5-5"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    rechazar: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    devolver: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    calificar: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    asignar: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="m16 11 2 2 4-4"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    ver: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    pendientes: '<path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><path d="M4 6h.01"/><path d="M4 12h.01"/><path d="M4 18h.01"/>',
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    validar: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    ir: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    cancelar: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    mapa: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    baja: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M9 16l-4-4 4-4"/><path d="M5 12h11"/>'
  };
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const NOMBRES = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    editar: 'Editar', eliminar: 'Eliminar', estudiantes: 'Ver estudiantes', inscribir: 'Inscripción excepcional',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    horario: 'Horarios y lugar', constancia: 'Constancias', correo: 'Restablecer contraseña', llave: 'Contraseña',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    desactivar: 'Desactivar', activar: 'Activar', autorizar: 'Autorizar', rechazar: 'Rechazar', devolver: 'Registrar devolución',
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    calificar: 'Calificar', asignar: 'Asignar grupo', ver: 'Ver', pendientes: 'Ver pendientes', validar: 'Validar',
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    ir: 'Ir', cancelar: 'Cancelar', mapa: 'Ver en el mapa', baja: 'Consultar procedimiento de baja'
  };
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Prepara un valor llamado esc; se reutiliza en las instrucciones siguientes.
esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
svg = n => SGAEVistaHTML.render("compartido/iconos#svg-1", [`${P[n] || P.ver}`]);
    
// [BÁSICO] Función/método boton: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function boton(icono, titulo, atributos = '', clase = '') {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const t = esc(titulo || NOMBRES[icono] || icono);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("compartido/iconos#boton-1", [`${clase}`, `${esc(icono)}`, `${atributos}`, `${t}`, `${t}`, `${svg(icono)}`, `${t}`]);
  }
    
// [BÁSICO] Función/método leyenda: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function leyenda(items) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return `<p class="hint icon-leyenda">${items.map(i => {
      const [n, t] = Array.isArray(i) ? i : [i, NOMBRES[i]];
      return `<span>${svg(n)} ${esc(t)}</span>`;
    }).join('')}</p>`;
  }
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Prepara un valor llamado norm; se reutiliza en las instrucciones siguientes.
norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const COLOR = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    azul: ['inscrito', 'activo', 'activa', 'alta', 'registrado', 'publicado', 'programado', 'en curso', 'prestado', 'abierto'],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    verde: ['acreditado', 'validada', 'validado', 'autorizada', 'aprobado', 'devuelto', 'entregada', 'generada', 'enviada', 'finalizado', 'si'],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    rojo: ['cancelada', 'cancelado', 'rechazada', 'baja', 'suspendido', 'cerrado con faltante', 'no'],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    ambar: ['pendiente', 'en revision', 'aspirante', 'planeacion', 'borrador', 'devolucion parcial', 'requiere revision'],
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    gris: ['no acreditado', 'inactivo', 'inactiva', 'concluido', 'cerrado', 'no registrado', 'anulado']
  };
    
// [BÁSICO] Función/método colorEstatus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function colorEstatus(v) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const n = norm(v);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (const [c, lista] of Object.entries(COLOR)) if (lista.includes(n)) return c;
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return 'gris';
  }
    
// [BÁSICO] Función/método estatus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function estatus(v) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (v === null || v === undefined || v === '') return '<span class="muted">—</span>';
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return `<span class="estatus estatus-${colorEstatus(v)}">${esc(v)}</span>`;
  }
    
// [BÁSICO] Función/método leyendaEstatus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function leyendaEstatus() {
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("compartido/iconos#leyendaEstatus-1", []);
  }
    
// [BÁSICO] Función/método sigla: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function sigla(corta, completa) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!corta) return '<span class="muted">—</span>';
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return completa && completa !== corta ? `<abbr class="sigla" title="${esc(completa)}">${esc(corta)}</abbr>` : esc(corta);
  }
    
// [BÁSICO] Función/método siglaTurno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function siglaTurno(nombre, todos = []) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const n = String(nombre || '').trim(); if (!n) return '';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const ini = n[0].toUpperCase();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const choca = todos.some(o => o && o !== n && String(o).trim()[0]?.toUpperCase() === ini);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return choca ? n.slice(0, 3) : ini;
  }
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const GENERO_ANTIGUO = {hombre: 'M', masculino: 'M', mujer: 'F', femenino: 'F'};
    
// [BÁSICO] Función/método siglaGenero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function siglaGenero(codigo) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const c = String(codigo ?? '').trim(); if (!c) return '';
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return GENERO_ANTIGUO[norm(c)] || c;
  }
    
// [BÁSICO] Función/método leyendaSiglas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function leyendaSiglas(titulo, pares) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const unicos = [...new Map(pares.filter(([a, b]) => a && b && a !== b).map(p => [p[0], p])).values()];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!unicos.length) return '';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
    return SGAEVistaHTML.render("compartido/iconos#leyendaSiglas-1", [`${esc(titulo)}`, `${unicos.map(([a, b]) => `<span><b>${esc(a)}</b> = ${esc(b)}</span>`).join('')}`]);
  }
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const TITULOS = [['Lic.', 'Licenciado(a)'], ['Ing.', 'Ingeniero(a)'], ['Arq.', 'Arquitecto(a)'], ['C.P.', 'Contador(a) Público(a)'],
    ['Mtro.', 'Maestro'], ['Mtra.', 'Maestra'], ['Dr.', 'Doctor'], ['Dra.', 'Doctora'], ['Prof.', 'Profesor'], ['Profa.', 'Profesora'],
    ['Téc.', 'Técnico(a)']];

  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  window.SGAEIconos = {svg, boton, leyenda, NOMBRES, estatus, colorEstatus, leyendaEstatus, sigla, siglaTurno, siglaGenero, leyendaSiglas, TITULOS};
})();
