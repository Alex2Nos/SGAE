/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/excel.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: excel. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L92–96 | Función xmlEscape | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: value | llamadas: String(value ?? '') .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') .replace(/"/g, '&quot;').replace, String(value ?? '') .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') .replace, String(value ?? '') .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace, String(value ?? '') .replace(/&/g, '&amp;').replace, String(value ?? '') .replace, String | controles/rutas:
 * L102–108 | Función xlsxColumn | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: index | llamadas: Math.floor, String.fromCharCode | controles/rutas:
 * L113–148 | Función buildXlsxStyles | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: | controles/rutas:
 * L157–193 | Función buildXlsxSheet | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: sheet | llamadas: Math.max, sheet.rows.map, sheet.rows.map((row, r) => { const kind = (sheet.styles || [])[r]; const ref = c => `${xlsxColumn(c)}${r + 1}`; // Título, subtítulo y sección ocupan todo el ancho de la tabla if (['title', 'subtitle', 'section'].includes(kind) && columnCount > 1) { merges.push(`${ref(0)}:${ref(columnCount - 1)}`); } const cells = []; for (let c = 0; c < (kind === 'section' ? columnCount : row.length); c++) { const value = row[c]; let style = XLSX_STYLE[kind] ?? XLSX_STYLE.normal; if (!kind && typeof value === 'number') style = XLSX_STYLE.number; if (value === undefined || value === null || value === '') { cells.push(`<c r="${ref(c)}" s="${style}"/>`); } else if (typeof value === 'number' && isFinite(value)) { cells.push(`<c r="${ref(c)}" s="${style}"><v>${value}</v></c>`); } else { cells.push(`<c r="${ref(c)}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${xmlEscape(value)}</t></is></c>`); } } const height = kind === 'title' ? ' ht="22" customHeight="1"' : ''; return `<row r="${r + 1}"${height}>${cells.join('')}</row>`; }).join, xlsxColumn, ['title', 'subtitle', 'section'].includes, merges.push, ref, cells.push, isFinite, xmlEscape, cells.join, (sheet.widths || []).map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join | controles/rutas:
 * L163 | Función ref | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: c | llamadas: xlsxColumn | controles/rutas:
 * L211–215 | Función crc32 | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: bytes | llamadas: | controles/rutas:
 * L225–276 | Función buildZip | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: files | llamadas: files.forEach, encoder.encode, crc32, local.setUint32, local.setUint16, chunks.push, entry.setUint32, entry.setUint16, central.push, central.reduce, end.setUint32, end.setUint16 | controles/rutas:
 * L286–315 | Función createXLSX | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: sheets | llamadas: sheets.map, (s.name || `Hoja${i + 1}`).replace(/[\\/?*[\]:]/g, ' ').slice, (s.name || `Hoja${i + 1}`).replace, sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join, names.map((n, i) => `<sheet name="${xmlEscape(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join, names.map, xmlEscape, sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join, buildXlsxStyles, buildXlsxSheet, buildZip | controles/rutas:
 */




/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE excel.js
 * Archivo: src/main/resources/static/compartido/js/excel.js
 * HTML: src/main/resources/static/vistas/acceso/index.html
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * Controller: src/main/java/sgae/modulos/actividades/ActividadController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AuthController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AutorregistroController.java
 * Controller: src/main/java/sgae/modulos/catalogos/CatalogoController.java
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/acceso/css/style.css
 * CSS: /vistas/jefatura/css/vistas.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - excel.js | Vista compartido.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE V8 | excel.js
 * Vista(s): jefe.html, index.html
 * Relacionado con: Funciones de exportación en frontend
 * Recorrido y líneas de inicio-fin: comentarios junto al código relacionado
 */
/**
 * @file js/excel.js
 * @description Genera archivos de Excel (.xlsx) reales en el navegador, sin
 * librerías externas, para los reportes y exportaciones del sistema.
 *
 * Un .xlsx es un archivo ZIP con varios XML adentro. Aquí se arma ese ZIP
 * (sin compresión, modo "store") con:
 *   [Content_Types].xml, _rels/.rels, xl/workbook.xml, xl/_rels/workbook.xml.rels,
 *   xl/styles.xml y un xl/worksheets/sheetN.xml por cada hoja.
 *
 * Uso:
 *   const blob = createXLSX([{ name: 'Reporte', rows: [...], styles: [...], widths: [...] }]);
 *
 * - rows: arreglo de filas; cada fila es un arreglo de celdas (texto o número).
 * - styles: estilo de cada fila (mismo índice que rows):
 *     'title' | 'subtitle' | 'header' | 'section' | 'subtotal' | 'total' | undefined (normal)
 * - widths: ancho de cada columna (en caracteres).
 * - Las filas 'title', 'subtitle' y 'section' se combinan a lo ancho de la tabla.
 *
 * Se carga después de config.js y antes de app.js.
 */

/* ---------- Estilos (índices de cellXfs en styles.xml) ---------- */
const XLSX_STYLE = {
    normal: 1,      // texto con borde
    number: 2,      // número centrado con borde
    header: 3,      // encabezado: blanco sobre azul institucional
    section: 4,     // título de categoría: azul sobre gris claro
    subtotal: 5,    // subtotal: negritas sobre azul claro
    total: 6,       // total general: blanco sobre azul
    title: 7,       // título del reporte
    subtitle: 8     // periodo / fecha
};

/** Escapa texto para XML. */

// GUÍA: Escapa caracteres especiales para que el texto se represente sin confundirse con marcado.
// Entradas: value.
function xmlEscape(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}

/** Letra de columna de Excel: 0 → A, 25 → Z, 26 → AA. */

// GUÍA: Auxiliar de xlsx column: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: index.
function xlsxColumn(index) {
    let name = '';
    for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) {
        name = String.fromCharCode(65 + ((n - 1) % 26)) + name;
    }
    return name;
}

/** styles.xml con los colores del Design System (#1B396A, #807E82). */

// GUÍA: Auxiliar de construir xlsx styles: revisar la transformación de entradas y el resultado utilizado por el módulo.
function buildXlsxStyles() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<fonts count="5">
<font><sz val="11"/><name val="Calibri"/></font>
<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
<font><b/><sz val="11"/><color rgb="FF1B396A"/><name val="Calibri"/></font>
<font><b/><sz val="14"/><color rgb="FF1B396A"/><name val="Calibri"/></font>
<font><sz val="10"/><color rgb="FF807E82"/><name val="Calibri"/></font>
</fonts>
<fills count="5">
<fill><patternFill patternType="none"/></fill>
<fill><patternFill patternType="gray125"/></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FF1B396A"/><bgColor indexed="64"/></patternFill></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFF1F1F2"/><bgColor indexed="64"/></patternFill></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFE8EDF5"/><bgColor indexed="64"/></patternFill></fill>
</fills>
<borders count="2">
<border><left/><right/><top/><bottom/><diagonal/></border>
<border><left style="thin"><color rgb="FFC9C8CB"/></left><right style="thin"><color rgb="FFC9C8CB"/></right><top style="thin"><color rgb="FFC9C8CB"/></top><bottom style="thin"><color rgb="FFC9C8CB"/></bottom><diagonal/></border>
</borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="9">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>
<xf numFmtId="0" fontId="2" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1"/>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;
}

/**
 * XML de una hoja.
 * @param {{rows: Array<Array>, styles?: string[], widths?: number[]}} sheet
 */

// GUÍA: Auxiliar de construir xlsx sheet: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: sheet.
function buildXlsxSheet(sheet) {
    const columnCount = Math.max(1, ...sheet.rows.map(r => r.length));
    const merges = [];
    const rowsXml = sheet.rows.map((row, r) => {
        const kind = (sheet.styles || [])[r];
        const          
ref = c => `${xlsxColumn(c)}${r + 1}`;
        // Título, subtítulo y sección ocupan todo el ancho de la tabla
        if (['title', 'subtitle', 'section'].includes(kind) && columnCount > 1) {
            merges.push(`${ref(0)}:${ref(columnCount - 1)}`);
        }
        const cells = [];
        for (let c = 0; c < (kind === 'section' ? columnCount : row.length); c++) {
            const value = row[c];
            let style = XLSX_STYLE[kind] ?? XLSX_STYLE.normal;
            if (!kind && typeof value === 'number') style = XLSX_STYLE.number;
            if (value === undefined || value === null || value === '') {
                cells.push(`<c r="${ref(c)}" s="${style}"/>`);
            } else if (typeof value === 'number' && isFinite(value)) {
                cells.push(`<c r="${ref(c)}" s="${style}"><v>${value}</v></c>`);
            } else {
                cells.push(`<c r="${ref(c)}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${xmlEscape(value)}</t></is></c>`);
            }
        }
        const height = kind === 'title' ? ' ht="22" customHeight="1"' : '';
        return `<row r="${r + 1}"${height}>${cells.join('')}</row>`;
    }).join('');

    const widths = (sheet.widths || []).map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
${widths ? `<cols>${widths}</cols>` : ''}
<sheetData>${rowsXml}</sheetData>
${merges.length ? `<mergeCells count="${merges.length}">${merges.map(m => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>` : ''}
<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/>
</worksheet>`;
}

/* ---------- ZIP sin compresión ---------- */

/** Tabla para CRC-32 (lo exige el formato ZIP). */
const CRC32_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
        table[n] = c >>> 0;
    }
    return table;
})();


// GUÍA: Auxiliar de crc32: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: bytes.
function crc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
}

/**
 * Empaqueta archivos en un ZIP (método 0 = sin compresión).
 * @param {Array<{name: string, content: string}>} files
 * @returns {Uint8Array}
 */

// GUÍA: Auxiliar de construir zip: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: files.
function buildZip(files) {
    const encoder = new TextEncoder();
    const chunks = [];
    const central = [];
    let offset = 0;

    files.forEach(file => {
        const name = encoder.encode(file.name);
        const data = encoder.encode(file.content);
        const crc = crc32(data);

        const local = new DataView(new ArrayBuffer(30));
        local.setUint32(0, 0x04034b50, true);   // firma de encabezado local
        local.setUint16(4, 20, true);            // versión requerida
        local.setUint16(6, 0x0800, true);        // nombres en UTF-8
        local.setUint16(8, 0, true);             // sin compresión
        local.setUint32(14, crc, true);
        local.setUint32(18, data.length, true);
        local.setUint32(22, data.length, true);
        local.setUint16(26, name.length, true);
        chunks.push(new Uint8Array(local.buffer), name, data);

        const entry = new DataView(new ArrayBuffer(46));
        entry.setUint32(0, 0x02014b50, true);    // firma del directorio central
        entry.setUint16(4, 20, true);
        entry.setUint16(6, 20, true);
        entry.setUint16(8, 0x0800, true);
        entry.setUint16(10, 0, true);
        entry.setUint32(16, crc, true);
        entry.setUint32(20, data.length, true);
        entry.setUint32(24, data.length, true);
        entry.setUint16(28, name.length, true);
        entry.setUint32(42, offset, true);
        central.push(new Uint8Array(entry.buffer), name);

        offset += 30 + name.length + data.length;
    });

    const centralSize = central.reduce((n, c) => n + c.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);          // fin del directorio central
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, centralSize, true);
    end.setUint32(16, offset, true);

    const parts = [...chunks, ...central, new Uint8Array(end.buffer)];
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let pos = 0;
    parts.forEach(p => { out.set(p, pos); pos += p.length; });
    return out;
}

/**
 * Crea el libro de Excel.
 * @param {Array<{name: string, rows: Array<Array>, styles?: string[], widths?: number[]}>} sheets
 * @returns {Blob}
 */

// GUÍA: Operación de crear xlsx. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Entradas: sheets.
function createXLSX(sheets) {
    // Excel no acepta estos caracteres en el nombre de la hoja (máx. 31)
    const names = sheets.map((s, i) => (s.name || `Hoja${i + 1}`).replace(/[\\/?*[\]:]/g, ' ').slice(0, 31));
    const files = [
        { name: '[Content_Types].xml', content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('\n')}
</Types>` },
        { name: '_rels/.rels', content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>` },
        { name: 'xl/workbook.xml', content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets>${names.map((n, i) => `<sheet name="${xmlEscape(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets>
</workbook>` },
        { name: 'xl/_rels/workbook.xml.rels', content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('\n')}
<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>` },
        { name: 'xl/styles.xml', content: buildXlsxStyles() },
        ...sheets.map((sheet, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, content: buildXlsxSheet(sheet) }))
    ];
    return new Blob([buildZip(files)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
