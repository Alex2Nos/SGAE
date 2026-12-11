// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/excel.js.md






// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const XLSX_STYLE = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    normal: 1,       
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    number: 2,       
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    header: 3,       
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    section: 4,      
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    subtotal: 5,     
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    total: 6,        
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    title: 7,        
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    subtitle: 8      
};


// [BÁSICO] Función/método xmlEscape: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function xmlEscape(value) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return String(value ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}


// [BÁSICO] Función/método xlsxColumn: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function xlsxColumn(index) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let name = '';
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        name = String.fromCharCode(65 + ((n - 1) % 26)) + name;
    }
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return name;
}


// [BÁSICO] Función/método buildXlsxStyles: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildXlsxStyles() {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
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


// [BÁSICO] Función/método buildXlsxSheet: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildXlsxSheet(sheet) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const columnCount = Math.max(1, ...sheet.rows.map(r => r.length));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const merges = [];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rowsXml = sheet.rows.map((row, r) => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const kind = (sheet.styles || [])[r];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const          
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
ref = c => `${xlsxColumn(c)}${r + 1}`;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (['title', 'subtitle', 'section'].includes(kind) && columnCount > 1) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            merges.push(`${ref(0)}:${ref(columnCount - 1)}`);
        }
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const cells = [];
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (let c = 0; c < (kind === 'section' ? columnCount : row.length); c++) {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const value = row[c];
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            let style = XLSX_STYLE[kind] ?? XLSX_STYLE.normal;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (!kind && typeof value === 'number') style = XLSX_STYLE.number;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (value === undefined || value === null || value === '') {
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                cells.push(`<c r="${ref(c)}" s="${style}"/>`);
            } else if (typeof value === 'number' && isFinite(value)) {
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                cells.push(`<c r="${ref(c)}" s="${style}"><v>${value}</v></c>`);
            } else {
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                cells.push(`<c r="${ref(c)}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${xmlEscape(value)}</t></is></c>`);
            }
        }
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const height = kind === 'title' ? ' ht="22" customHeight="1"' : '';
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return `<row r="${r + 1}"${height}>${cells.join('')}</row>`;
    }).join('');

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const widths = (sheet.widths || []).map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('');
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
${widths ? `<cols>${widths}</cols>` : ''}
<sheetData>${rowsXml}</sheetData>
${merges.length ? `<mergeCells count="${merges.length}">${merges.map(m => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>` : ''}
<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/>
</worksheet>`;
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const CRC32_TABLE = (() => {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const table = new Uint32Array(256);
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (let n = 0; n < 256; n++) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let c = n;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        table[n] = c >>> 0;
    }
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return table;
})();


// [BÁSICO] Función/método crc32: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function crc32(bytes) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let crc = 0xFFFFFFFF;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (let i = 0; i < bytes.length; i++) crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return (crc ^ 0xFFFFFFFF) >>> 0;
}


// [BÁSICO] Función/método buildZip: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildZip(files) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const encoder = new TextEncoder();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const chunks = [];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const central = [];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let offset = 0;

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    files.forEach(file => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const name = encoder.encode(file.name);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const data = encoder.encode(file.content);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const crc = crc32(data);

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const local = new DataView(new ArrayBuffer(30));
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        local.setUint32(0, 0x04034b50, true);    
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        local.setUint16(4, 20, true);             
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        local.setUint16(6, 0x0800, true);         
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        local.setUint16(8, 0, true);              
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        local.setUint32(14, crc, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        local.setUint32(18, data.length, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        local.setUint32(22, data.length, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        local.setUint16(26, name.length, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        chunks.push(new Uint8Array(local.buffer), name, data);

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const entry = new DataView(new ArrayBuffer(46));
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        entry.setUint32(0, 0x02014b50, true);     
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        entry.setUint16(4, 20, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        entry.setUint16(6, 20, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        entry.setUint16(8, 0x0800, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        entry.setUint16(10, 0, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        entry.setUint32(16, crc, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        entry.setUint32(20, data.length, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        entry.setUint32(24, data.length, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        entry.setUint16(28, name.length, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        entry.setUint32(42, offset, true);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        central.push(new Uint8Array(entry.buffer), name);

        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        offset += 30 + name.length + data.length;
    });

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const centralSize = central.reduce((n, c) => n + c.length, 0);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const end = new DataView(new ArrayBuffer(22));
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    end.setUint32(0, 0x06054b50, true);           
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    end.setUint16(8, files.length, true);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    end.setUint16(10, files.length, true);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    end.setUint32(12, centralSize, true);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    end.setUint32(16, offset, true);

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const parts = [...chunks, ...central, new Uint8Array(end.buffer)];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let pos = 0;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    parts.forEach(p => { out.set(p, pos); pos += p.length; });
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return out;
}


// [BÁSICO] Función/método createXLSX: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function createXLSX(sheets) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const names = sheets.map((s, i) => (s.name || `Hoja${i + 1}`).replace(/[\\/?*[\]:]/g, ' ').slice(0, 31));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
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
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return new Blob([buildZip(files)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
