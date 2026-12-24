// Contract Compass – small .xlsx writer. No library, no internet: the file is built on the device.
// Sheet: { name, rtl, cols:[width], rows:[[cell]], freeze:{r,c}, filter:"A1:F9", titles:[first,last], merges:["A1:F1"] }
// Cell: null | { v: value, s: style name, f: formula without "=" }
(function () {
  const X = s => String(s ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const col = n => { let s = ""; for (n++; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
  // ---- styles: [font, fill, border, number format, alignment] ----
  const fonts = [`<sz val="10"/><color rgb="FF1A1A1A"/>`, `<b/><sz val="16"/><color rgb="FF173F5F"/>`, `<sz val="10"/><color rgb="FF5E5E5E"/>`, `<b/><sz val="10"/><color rgb="FFFFFFFF"/>`, `<b/><sz val="10"/><color rgb="FF1A1A1A"/>`, `<b/><sz val="12"/><color rgb="FF173F5F"/>`, `<b/><sz val="10"/><color rgb="FFA61B1B"/>`];
  const fills = [null, null, "FF173F5F", "FFE6EFF6", "FFFCEBEB", "FFFAEEDA"];
  const fmts = { 164: "yyyy-mm-dd", 165: "#,##0.00" };
  const S = {
    base: [0, 0, 1, 0, ""], title: [1, 0, 0, 0, ""], sub: [2, 0, 0, 0, ""], h2: [5, 0, 0, 0, ""],
    head: [3, 2, 1, 0, `horizontal="center" vertical="center" wrapText="1"`], label: [4, 3, 1, 0, `vertical="center" wrapText="1"`], lab2: [4, 3, 1, 0, `horizontal="center" vertical="center" wrapText="1"`],
    int: [0, 0, 1, 3, `horizontal="center"`], tot: [4, 3, 1, 3, `horizontal="center"`], kpi: [4, 0, 1, 3, `horizontal="center"`], red: [6, 4, 1, 3, `horizontal="center"`], money: [0, 0, 1, 165, ""], moneyT: [4, 3, 1, 165, ""],
    date: [0, 0, 1, 164, `horizontal="center"`], mid: [0, 0, 1, 0, `horizontal="center"`], bad: [6, 4, 1, 0, `horizontal="center"`], plain: [0, 0, 0, 0, ""]
  };
  const names = Object.keys(S), sid = n => Math.max(0, names.indexOf(n || "base"));
  const styles = rtl => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2">${Object.keys(fmts).map(k => `<numFmt numFmtId="${k}" formatCode="${fmts[k]}"/>`).join("")}</numFmts>` +
    `<fonts count="${fonts.length}">${fonts.map(f => `<font>${f}<name val="Arial"/><family val="2"/></font>`).join("")}</fonts>` +
    `<fills count="${fills.length}">${fills.map((f, i) => `<fill>${i === 0 ? `<patternFill patternType="none"/>` : i === 1 ? `<patternFill patternType="gray125"/>` : `<patternFill patternType="solid"><fgColor rgb="${f}"/><bgColor indexed="64"/></patternFill>`}</fill>`).join("")}</fills>` +
    `<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border>${["left", "right", "top", "bottom"].map(b => `<${b} style="thin"><color rgb="FFD3DBE2"/></${b}>`).join("")}<diagonal/></border></borders>` +
    `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${names.length}">` +
    names.map(n => { const [f, l, b, m] = S[n], a = [S[n][4], rtl ? `readingOrder="2"` : ""].filter(Boolean).join(" "); return `<xf numFmtId="${m}" fontId="${f}" fillId="${l}" borderId="${b}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"${a ? ` applyAlignment="1"><alignment ${a}/></xf>` : "/>"}`; }).join("") +
    `</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;

  function sheetXml(sh, first) {
    const f = sh.freeze || {}, tl = col(f.c || 0) + ((f.r || 0) + 1);
    let x = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0"${sh.rtl ? ` rightToLeft="1"` : ""}${first ? ` tabSelected="1"` : ""} workbookViewId="0">` +
      (f.r || f.c ? `<pane${f.c ? ` xSplit="${f.c}"` : ""}${f.r ? ` ySplit="${f.r}"` : ""} topLeftCell="${tl}" activePane="${f.r && f.c ? "bottomRight" : f.r ? "bottomLeft" : "topRight"}" state="frozen"/>` : "") + `</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/>`;
    x += `<cols>${sh.cols.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>`;
    const out = [];
    sh.rows.forEach((r, i) => { if (!r || !r.length) return; let s = `<row r="${i + 1}"${r.ht ? ` ht="${r.ht}" customHeight="1"` : ""}>`;
      r.forEach((c, j) => { if (!c) return; const a = `r="${col(j)}${i + 1}" s="${sid(c.s)}"`, v = c.v;
        if (c.f) s += typeof v === "string" ? `<c ${a} t="str"><f>${X(c.f)}</f><v>${X(v)}</v></c>` : `<c ${a}><f>${X(c.f)}</f><v>${Number(v) || 0}</v></c>`;
        else if (v === "" || v == null) s += `<c ${a}/>`;
        else if (typeof v === "number") s += `<c ${a}><v>${v}</v></c>`;
        else s += `<c ${a} t="inlineStr"><is><t xml:space="preserve">${X(String(v).slice(0, 32000))}</t></is></c>`; });
      out.push(s + `</row>`); });
    x += out.join("") + `</sheetData>`;
    if (sh.filter) x += `<autoFilter ref="${sh.filter}"/>`;
    if (sh.merges && sh.merges.length) x += `<mergeCells count="${sh.merges.length}">${sh.merges.map(m => `<mergeCell ref="${m}"/>`).join("")}</mergeCells>`;
    return x + `<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="${sh.one ? 1 : 0}"/></worksheet>`;
  }

  // ---- zip ----
  const T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  async function deflate(b) { try { const s = new Blob([b]).stream().pipeThrough(new CompressionStream("deflate-raw")); return new Uint8Array(await new Response(s).arrayBuffer()); } catch (e) { return null; } }
  async function zip(files) {
    const parts = [], cen = []; let off = 0; const enc = new TextEncoder(), d = new Date(), dt = ((d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate()) & 0xFFFF, tm = d.getHours() << 11 | d.getMinutes() << 5;
    for (const [name, text] of files) {
      const n = enc.encode(name), raw = enc.encode(text), z = await deflate(raw), b = z || raw, m = z ? 8 : 0, c = crc(raw);
      const h = (sig, len) => { const v = new DataView(new ArrayBuffer(len)); v.setUint32(0, sig, true); return v; };
      const fill = (v, o) => { v.setUint16(o, 20, true); v.setUint16(o + 2, 0x0800, true); v.setUint16(o + 4, m, true); v.setUint16(o + 6, tm, true); v.setUint16(o + 8, dt, true); v.setUint32(o + 10, c, true); v.setUint32(o + 14, b.length, true); v.setUint32(o + 18, raw.length, true); v.setUint16(o + 22, n.length, true); };
      const l = h(0x04034b50, 30); fill(l, 4); const e = h(0x02014b50, 46); e.setUint16(4, 20, true); fill(e, 6); e.setUint32(42, off, true);
      parts.push(l.buffer, n, b); cen.push(e.buffer, n); off += 30 + n.length + b.length;
    }
    const cl = cen.reduce((a, x) => a + (x.byteLength ?? x.length), 0), end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cl, true); end.setUint32(16, off, true);
    return new Blob([...parts, ...cen, end.buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }
  const q = n => "'" + n.replace(/'/g, "''") + "'";
  function build(sheets) {
    const ns = "http://schemas.openxmlformats.org/", pk = ns + "package/2006/", od = ns + "officeDocument/2006/relationships", H = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`, dn = [];
    sheets.forEach((s, i) => { if (s.filter) dn.push(`<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">${X(q(s.name))}!${s.filter.replace(/([A-Z]+)(\d+)/g, "$$$1$$$2")}</definedName>`); });
    sheets.forEach((s, i) => { if (s.titles) dn.push(`<definedName name="_xlnm.Print_Titles" localSheetId="${i}">${X(q(s.name))}!$${s.titles[0]}:$${s.titles[1]}</definedName>`); });
    return zip([
      ["[Content_Types].xml", H + `<Types xmlns="${pk}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`],
      ["_rels/.rels", H + `<Relationships xmlns="${pk}relationships"><Relationship Id="rId1" Type="${od}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
      ["xl/workbook.xml", H + `<workbook xmlns="${ns}spreadsheetml/2006/main" xmlns:r="${od}"><bookViews><workbookView activeTab="0"/></bookViews><sheets>${sheets.map((s, i) => `<sheet name="${X(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets>${dn.length ? `<definedNames>${dn.join("")}</definedNames>` : ""}<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`],
      ["xl/_rels/workbook.xml.rels", H + `<Relationships xmlns="${pk}relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${od}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length + 1}" Type="${od}/styles" Target="styles.xml"/></Relationships>`],
      ["xl/styles.xml", styles(sheets.some(s => s.rtl))], ...sheets.map((s, i) => [`xl/worksheets/sheet${i + 1}.xml`, sheetXml(s, i === 0)])
    ]);
  }
  window.CC_XLSX = { build, col, q };
})();
