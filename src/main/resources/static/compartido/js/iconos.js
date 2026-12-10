/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: iconos. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/compartido/pestanas/plantillas/iconos.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   esc, svg, boton, leyenda, norm, colorEstatus
 *   estatus, leyendaEstatus, sigla, siglaTurno, siglaGenero, leyendaSiglas
 */


/* SGAE V20.24 | GUÍA DE EDICIÓN DE COMPONENTE COMPARTIDO
 * Archivo: /compartido/js/iconos.js
 * ICONOS, abreviaturas y leyendas reutilizadas; para cambiar una palabra de una columna, priorizar catálogo/JS de la vista. Modificar nombres de exportaciones aquí puede afectar varias vistas.
 * No renombres funciones, IDs de DOM ni rutas /api/ si sólo quieres cambiar un texto.
 */


/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE iconos.js
 * Archivo: src/main/resources/static/compartido/js/iconos.js
 * HTML: src/main/resources/static/vistas/administracion/index.html
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * HTML: src/main/resources/static/vistas/docente/index.html
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * Controller: src/main/java/sgae/modulos/administracion/AdministracionController.java
 * Controller: src/main/java/sgae/modulos/alumnos/EstudianteController.java
 * Controller: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgae/modulos/eventos/EventoAsistenciaController.java
 * Controller: src/main/java/sgae/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgae/modulos/inventario/SolicitudPrestamoDocenteController.java
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/maestros/MaestroController.java
 * Controller: src/main/java/sgae/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgae/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/secretaria/SecretariaController.java
 * Controller: src/main/java/sgae/modulos/usuarios/UsuarioController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/administracion/css/estilos-locales.css
 * CSS: /vistas/alumno/css/estilos-locales.css
 * CSS: /vistas/alumno/css/portal.css
 * CSS: /vistas/docente/css/estilos-locales.css
 * CSS: /vistas/docente/css/portal.css
 * CSS: /vistas/jefatura/css/vistas.css
 * CSS: /vistas/secretaria/css/estilos-locales.css
 * CSS: /vistas/secretaria/css/secretaria.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - iconos.js | Iconos compartidos para los botones de acción de las tablas (V20.6).
 * Vista(s): admin.html, jefe.html, secretaria.html, maestro.html.
 * Cada botón de icono lleva aria-label y title con su nombre: el lector de pantalla y el globo
 * al pasar el mouse dicen qué hace, y las pruebas lo encuentran por su nombre (get_by_role).
 *
 *   SGAEIconos.boton('editar', 'Editar', 'data-act="edit" data-id="5"')
 *   SGAEIconos.leyenda(['editar','eliminar'])   → renglón con el significado de cada icono
 */
(function () {
  'use strict';
  const P = {
    editar: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    eliminar: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    estudiantes: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/>',
    inscribir: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="M19 8v6"/><path d="M16 11h6"/>',
    horario: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M12 14v3l2 1"/>',
    constancia: '<circle cx="12" cy="8" r="6"/><path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5"/>',
    correo: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    llave: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3"/><path d="m16 7 3 3"/><path d="m18 5 2 2"/>',
    desactivar: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    activar: '<path d="M20 6 9 17l-5-5"/>',
    autorizar: '<path d="M20 6 9 17l-5-5"/>',
    rechazar: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    devolver: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    calificar: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    asignar: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="m16 11 2 2 4-4"/>',
    ver: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    pendientes: '<path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><path d="M4 6h.01"/><path d="M4 12h.01"/><path d="M4 18h.01"/>',
    validar: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    ir: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    cancelar: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    mapa: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
    baja: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M9 16l-4-4 4-4"/><path d="M5 12h11"/>'
  };
  const NOMBRES = {
    editar: 'Editar', eliminar: 'Eliminar', estudiantes: 'Ver estudiantes', inscribir: 'Inscripción excepcional',
    horario: 'Horarios y lugar', constancia: 'Constancias', correo: 'Restablecer contraseña', llave: 'Contraseña',
    desactivar: 'Desactivar', activar: 'Activar', autorizar: 'Autorizar', rechazar: 'Rechazar', devolver: 'Registrar devolución',
    calificar: 'Calificar', asignar: 'Asignar grupo', ver: 'Ver', pendientes: 'Ver pendientes', validar: 'Validar',
    ir: 'Ir', cancelar: 'Cancelar', mapa: 'Ver en el mapa', baja: 'Consultar procedimiento de baja'
  };
  const    
esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // GUÍA: Auxiliar de svg: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
  // Entradas: n.
  const    
svg = n => SGAEVistaHTML.render("compartido/iconos#svg-1", [`${P[n] || P.ver}`]);
  /** Botón de solo icono. clase: '', 'peligro', 'activar' o 'primario'. */
    
// GUÍA: Auxiliar de boton: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: icono, titulo, atributos = '', clase = ''.
function boton(icono, titulo, atributos = '', clase = '') {
    const t = esc(titulo || NOMBRES[icono] || icono);
    /* Icono SVG y botón aparecen en HTML generado por JS, NO en index.html.
     * La función que LLAMA a SGAEIconos.boton decide qué acción ejecuta al pulsarlo.
     * En Jefatura: 07-cerrar-constancias.js: tableHTML() / listener [data-act],
     * o grupos/grupos-lista.js: [data-grupo-accion]. Estilo .icon-btn en panel.css.
     */
    return SGAEVistaHTML.render("compartido/iconos#boton-1", [`${clase}`, `${esc(icono)}`, `${atributos}`, `${t}`, `${t}`, `${svg(icono)}`, `${t}`]);
  }
  /** Leyenda bajo la tabla: [['editar','Editar'], 'eliminar', ...]. */
    
// GUÍA: Auxiliar de leyenda: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: items.
function leyenda(items) {
    return SGAEVistaHTML.render("compartido/iconos#html-local-1", [`${items.map(i => {
      const [n, t] = Array.isArray(i) ? i : [i, NOMBRES[i]];
      return SGAEVistaHTML.render("compartido/iconos#html-local-2", [`${svg(n)}`, `${esc(t)}`]);
    }).join('')}`]);
  }
  /* ── Estatus con color (V20.7): Inscrito azul, Acreditado verde, Cancelada rojo… ── */
  // GUÍA: Auxiliar de norm: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Entradas: s.
  const    
norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const COLOR = {
    azul: ['inscrito', 'activo', 'activa', 'alta', 'registrado', 'publicado', 'programado', 'en curso', 'prestado', 'abierto'],
    verde: ['acreditado', 'validada', 'validado', 'autorizada', 'aprobado', 'devuelto', 'entregada', 'generada', 'enviada', 'finalizado', 'si'],
    rojo: ['cancelada', 'cancelado', 'rechazada', 'baja', 'suspendido', 'cerrado con faltante', 'no'],
    ambar: ['pendiente', 'en revision', 'aspirante', 'planeacion', 'borrador', 'devolucion parcial', 'requiere revision'],
    gris: ['no acreditado', 'inactivo', 'inactiva', 'concluido', 'cerrado', 'no registrado', 'anulado']
  };
    
// GUÍA: Auxiliar de color estatus: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: v.
function colorEstatus(v) {
    const n = norm(v);
    for (const [c, lista] of Object.entries(COLOR)) if (lista.includes(n)) return c;
    return 'gris';
  }
    
// GUÍA: Comprobación de estatus. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: v.
function estatus(v) {
    if (v === null || v === undefined || v === '') return '<span class="muted">—</span>';
    return SGAEVistaHTML.render("compartido/iconos#html-local-3", [`${colorEstatus(v)}`, `${esc(v)}`]);
  }
    
// GUÍA: Auxiliar de leyenda estatus: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
function leyendaEstatus() {
    return SGAEVistaHTML.render("compartido/iconos#leyendaEstatus-1", []);
  }
  /* ── Siglas con su nombre completo al pasar el mouse ── */
    
// GUÍA: Auxiliar de sigla: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: corta, completa.
function sigla(corta, completa) {
    if (!corta) return '<span class="muted">—</span>';
    return completa && completa !== corta ? SGAEVistaHTML.render("compartido/iconos#html-local-4", [`${esc(completa)}`, `${esc(corta)}`]) : esc(corta);
  }
  /** Turno: Matutino → M, Vespertino → V (si dos empiezan igual, se usan tres letras). */
    
// GUÍA: Auxiliar de sigla turno: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: nombre, todos = [].
function siglaTurno(nombre, todos = []) {
    const n = String(nombre || '').trim(); if (!n) return '';
    const ini = n[0].toUpperCase();
    const choca = todos.some(o => o && o !== n && String(o).trim()[0]?.toUpperCase() === ini);
    return choca ? n.slice(0, 3) : ini;
  }
  /** Género: códigos del catálogo; los valores antiguos «Hombre»/«Mujer» se muestran como M/F. */
  const GENERO_ANTIGUO = {hombre: 'M', masculino: 'M', mujer: 'F', femenino: 'F'};
    
// GUÍA: Auxiliar de sigla genero: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: codigo.
function siglaGenero(codigo) {
    const c = String(codigo ?? '').trim(); if (!c) return '';
    return GENERO_ANTIGUO[norm(c)] || c;
  }
  /** Leyenda de siglas: [['M','Matutino'],['ISC','Ingeniería en Sistemas…']]. */
    
// GUÍA: Auxiliar de leyenda siglas: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: titulo, pares.
function leyendaSiglas(titulo, pares) {
    const unicos = [...new Map(pares.filter(([a, b]) => a && b && a !== b).map(p => [p[0], p])).values()];
    if (!unicos.length) return '';
    return SGAEVistaHTML.render("compartido/iconos#leyendaSiglas-1", [`${esc(titulo)}`, `${unicos.map(([a, b]) => SGAEVistaHTML.render("compartido/iconos#html-local-5", [`${esc(a)}`, `${esc(b)}`])).join('')}`]);
  }
  /** Títulos profesionales válidos: en el desplegable se ve completo, en tablas la abreviatura. */
  const TITULOS = [['Lic.', 'Licenciado(a)'], ['Ing.', 'Ingeniero(a)'], ['Arq.', 'Arquitecto(a)'], ['C.P.', 'Contador(a) Público(a)'],
    ['Mtro.', 'Maestro'], ['Mtra.', 'Maestra'], ['Dr.', 'Doctor'], ['Dra.', 'Doctora'], ['Prof.', 'Profesor'], ['Profa.', 'Profesora'],
    ['Téc.', 'Técnico(a)']];

  window.SGAEIconos = {svg, boton, leyenda, NOMBRES, estatus, colorEstatus, leyendaEstatus, sigla, siglaTurno, siglaGenero, leyendaSiglas, TITULOS};
})();
