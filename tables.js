// =====================================================================
// Contract Compass – TABLES (v3.0): definitions, texts and calculations of the working tables.
// Every text is [English, Persian]. The calculations are pure functions: rows in, results out.
// Column types: t text, n number, d date, s select (o = options), b yes/no
// =====================================================================
(function () {
  const num = v => Number(String(v ?? "").replace(/[۰-۹]/g, x => "۰۱۲۳۴۵۶۷۸۹".indexOf(x)).replace(/[٠-٩]/g, x => "٠١٢٣٤٥٦٧٨٩".indexOf(x)).replace(/٫/g, ".").replace(/[^\d.\-]/g, "")) || 0;
  const has = v => v !== undefined && v !== null && String(v).trim() !== "", key = v => String(v ?? "").trim().toUpperCase().replace(/\s+/g, " ");
  const r2 = x => Math.round((x + Number.EPSILON) * 100) / 100;
  const YN = [["1", ["Yes", "بله"]]], OKNO = [["ok", ["Accepted", "قبول"]], ["no", ["Rejected", "رد"]]];
  const c = (k, en, fa, t, x) => Object.assign({ k, l: [en, fa], t: t || "t" }, x || {});
  // Problem texts: code -> text. "x" at the start of a code = the row does not count.
  const W = {
    xNoRep: ["no report number", "بدون شماره گزارش"], xNoRes: ["result not entered", "نتیجه وارد نشده"], xRej: ["rejected", "رد شده"], xNdt: ["NDT missing", "NDT ندارد"], xNdtNo: ["NDT rejected", "NDT رد شده"],
    xDup: ["duplicate, counted once", "تکراری، یک بار حساب شد"], xRepair: ["repair, counted once", "تعمیری، یک بار حساب شد"], size: ["size missing", "سایز ندارد"], date: ["report date missing", "تاریخ گزارش ندارد"],
    est: ["weight is only an estimate", "وزن فقط تخمینی است"], noDrum: ["drum not in the drum table", "این درام در جدول درام‌ها نیست"], mark: ["length does not match the marks on the cable", "متراژ با عدد روی کابل نمی‌خواند"], over: ["used more than received", "مصرف بیشتر از دریافتی"],
    left: ["remaining length does not match", "باقی‌مانده نمی‌خواند"], small: ["small difference (3 m or less)", "اختلاف کم (۳ متر یا کمتر)"], list: ["more than in the cable list", "بیشتر از لیست کابل"], listNo: ["not in the cable list", "در لیست کابل نیست"],
    pos: ["still in the store, or a report is missing", "در انبار مانده یا گزارش کم است"], neg: ["used more than bought", "مصرف بیشتر از خرید"], negOk: ["negative here, but the same item is fine in total", "اینجا منفی است، ولی جمع همین کالا درست است"],
    wait: ["accepted quantity not entered", "مقدار قبول‌شده وارد نشده"], why: ["reason for the refused part missing", "دلیل مقدار ردشده را بنویس"], more: ["accepted more than printed", "قبول‌شده بیشتر از چاپ‌شده"], who: ["who pays for the refused part?", "هزینه مقدار ردشده با کیست؟"],
    tagRep: ["installed without a report number: not billable yet", "نصب شده ولی شماره گزارش ندارد: هنوز قابل ادعا نیست"], tagDup: ["tag entered twice", "تگ تکراری"], papers: ["papers missing: {0}", "مدارک ناقص: {0}"], risk: ["paid by us, not approved by the client", "ما پرداخت کرده‌ایم، کارفرما تأیید نکرده"],
    dbl: ["double deduction: quantity reduced AND cost charged", "کسر دوباره: هم مقدار کم شده هم هزینه گرفته شده"], tpl: ["step percentages not set, or not 100%", "درصد مرحله‌ها تنظیم نشده یا ۱۰۰٪ نیست"], bbDim: ["diameter, length or number missing", "قطر، طول یا تعداد ندارد"], order: ["a later step is reported before an earlier one", "مرحله بعدی زودتر از قبلی گزارش شده"]
  };
  const T = [];
  // ---- 1 joint history ----
  T.push({
    id: "joints", main: ["line", "jno", "size", "jt", "weldDate", "res", "ndt"], icon: "joint", name: ["Joint history", "تاریخچه‌ی جوش (Joint history)"], hint: ["One row = one joint. The accepted joints give the dia-inch.", "هر ردیف یک سرجوش. جمع سرجوش‌های قبول‌شده می‌شود اینچ‌قطر."], unit: ["dia-inch", "اینچ‌قطر"],
    cols: [c("line", "Line no.", "شماره خط", "t", { req: 1 }), c("jno", "Joint no.", "شماره سرجوش", "t", { req: 1 }), c("size", "Size (inch)", "سایز (اینچ)", "n", { req: 1 }), c("area", "Area / building", "محدوده / ساختمان"), c("mat", "Pipe material", "جنس لوله"),
      c("jt", "Joint type", "نوع اتصال", "s", { o: [["weld", ["Weld", "جوش"]], ["lam", ["Lamination (GRP)", "لمینیشن (GRP)"]], ["flange", ["Flange", "فلنج"]], ["valve", ["Valve or similar", "شیر و مشابه"]], ["other", ["Other", "دیگر"]]] }), c("f", "Equivalent joints (empty = 1)", "ضریب معادل سرجوش (خالی = ۱)", "n"),
      c("from", "From", "از"), c("to", "To", "به"), c("fitNo", "Fit-up report no.", "شماره گزارش فیت‌آپ"), c("fitDate", "Fit-up date", "تاریخ فیت‌آپ", "d"), c("weldNo", "Welding report no.", "شماره گزارش جوش"), c("weldDate", "Welding report date", "تاریخ گزارش جوش", "d"),
      c("res", "QC result", "نتیجه QC", "s", { o: OKNO }), c("ndt", "NDT", "NDT", "s", { o: [["req", ["Required, waiting", "لازم است، در انتظار"]], ["ok", ["Accepted", "قبول"]], ["no", ["Rejected", "رد"]]] }), c("ndtNo", "NDT report no.", "شماره گزارش NDT"), c("sub", "Subcontractor", "پیمانکار جزء"), c("spool", "Spool / test package", "اسپول / تست‌پکیج"), c("ipc", "Claimed in payment no.", "ادعا در درخواست پرداخت شماره"), c("rem", "Remark", "توضیح")],
    title: r => `${r.line || "–"} · ${r.jno || "–"}`, meta: r => [r.size ? r.size + '"' : "", r.from || r.to ? `${r.from || "?"} → ${r.to || "?"}` : "", r.area, r.sub], groups: ["line", "spool", "sub", "area", "mat", "month"], month: "weldDate",
    calc(rows) {
      const seen = new Map(), base = v => key(v).replace(/[\s\-_]*R\d+$/, "");
      const out = rows.map(r => { const w = [];
        if (!has(r.weldNo)) w.push("xNoRep"); else if (r.res === "no") w.push("xRej"); else if (r.res !== "ok") w.push("xNoRes");
        if (r.ndt === "no") w.push("xNdtNo"); else if (r.ndt === "req") w.push("xNdt");
        if (!num(r.size)) w.push("size"); if (has(r.weldNo) && !has(r.weldDate)) w.push("date");
        return { w, ok: !w.some(x => x[0] === "x"), v: 0 }; });
      rows.forEach((r, i) => { const o = out[i]; if (!has(r.line) || !has(r.jno)) { if (o.ok) o.v = num(r.size) * (has(r.f) ? num(r.f) : 1); return; }
        const id = key(r.line) + "|" + base(r.jno), first = seen.get(id), rep = base(r.jno) !== key(r.jno);
        if (first !== undefined) { if (o.ok && out[first].ok) { o.w.push(rep || base(rows[first].jno) !== key(rows[first].jno) ? "xRepair" : "xDup"); o.ok = false; } else if (o.ok) seen.set(id, i); else if (key(rows[first].jno) === key(r.jno)) o.w.push("xDup"); } else seen.set(id, i);
        if (o.ok) o.v = num(r.size) * (has(r.f) ? num(r.f) : 1); });
      return { rows: out, kpi: [[["Joints", "سرجوش"], rows.length], [["Accepted", "قبول‌شده"], out.filter(o => o.ok).length], [["Not counted", "حساب‌نشده"], out.filter(o => !o.ok).length, 1], [["Dia-inch", "اینچ‌قطر"], r2(out.reduce((a, o) => a + o.v, 0))]], total: r2(out.reduce((a, o) => a + o.v, 0)) };
    }
  });
  // ---- 2 valves and equipment ----
  T.push({
    id: "equip", icon: "gear", name: ["Valves and equipment", "شیرآلات و تجهیزات"], hint: ["Pieces, kg or equivalent joints. A row counts when it has an installation report.", "عددی، کیلویی یا معادل سرجوش. ردیف با گزارش نصب حساب می‌شود."],
    cols: [c("tag", "Tag / item code", "تگ / کد", "t", { req: 1 }), c("kind", "Type", "نوع", "s", { o: [["valve", ["Valve", "شیر"]], ["joint", ["Expansion / dismantling joint", "اکسپنشن / دیسمنتلینگ"]], ["equip", ["Equipment", "تجهیز"]], ["panel", ["Panel / transformer", "تابلو / ترانس"]], ["support", ["Support / steel", "ساپورت / فلزی"]]] }), c("desc", "Description", "شرح"), c("line", "Line no.", "شماره خط"), c("size", "Size", "سایز"),
      c("unit", "Paid by", "واحد پرداخت", "s", { o: [["pcs", ["Piece", "عدد"]], ["kg", ["kg", "کیلوگرم"]], ["joint", ["Equivalent joint", "معادل سرجوش"]]] }), c("qty", "Quantity", "مقدار", "n", { req: 1 }), c("wsrc", "Weight comes from", "منبع وزن", "s", { o: [["ds", ["Data sheet", "دیتاشیت"]], ["dwg", ["Drawing", "نقشه"]], ["est", ["Estimate", "تخمین"]]] }),
      c("repNo", "Installation report no.", "شماره گزارش نصب"), c("repDate", "Report date", "تاریخ گزارش", "d"), c("sub", "Subcontractor", "پیمانکار جزء"), c("area", "Area / building", "محدوده / ساختمان"), c("rem", "Remark", "توضیح")],
    title: r => `${r.tag || "–"} ${r.desc || ""}`, meta: r => [r.qty ? `${r.qty} ${r.unit || ""}` : "", r.size, r.area, r.sub], groups: ["unit", "kind", "sub", "area"],
    calc(rows) { const out = rows.map(r => { const w = []; if (!has(r.repNo)) w.push("xNoRep"); if (r.unit === "kg" && r.wsrc === "est") w.push("est"); const ok = has(r.repNo); return { w, ok, v: ok ? num(r.qty) : 0 }; }), s = u => r2(rows.reduce((a, r, i) => a + ((r.unit || "pcs") === u ? out[i].v : 0), 0));
      return { rows: out, kpi: [[["Rows", "ردیف"], rows.length], [["No report", "بدون گزارش"], out.filter(o => !o.ok).length, 1], [["Pieces", "عدد"], s("pcs")], [["kg", "کیلوگرم"], s("kg")], [["Equivalent joints", "معادل سرجوش"], s("joint")]] }; }
  });
  // ---- 3 progress by steps ----
  T.push({
    id: "steps", icon: "steps", name: ["Progress by steps", "پیشرفت مرحله‌ای"], hint: ["A step counts only with its report number. Set the percentages from your contract.", "هر مرحله فقط با شماره گزارش حساب می‌شود. درصدها را از قرارداد خودت بگذار."], tpl: true,
    cols: [c("tag", "Tag / line no.", "تگ / شماره خط", "t", { req: 1 }), c("desc", "Description", "شرح"), c("disc", "Discipline", "رشته"), c("kind", "Template", "الگو", "s", { tpl: 1 }), c("qty", "Quantity", "مقدار", "n", { req: 1 }), c("unit", "Unit", "واحد"), c("rate", "Unit rate", "فی", "n"),
      ...[1, 2, 3, 4, 5].map(i => c("s" + i, `Step ${i}: report no.`, `مرحله ${i}: شماره گزارش`, "t", { step: i })), c("area", "Area / building", "محدوده / ساختمان"), c("rem", "Remark", "توضیح")],
    title: r => `${r.tag || "–"} ${r.desc || ""}`, meta: r => [r.qty ? `${r.qty} ${r.unit || ""}` : "", r.area], groups: ["kind", "disc", "area"],
    calc(rows, cx) { const tp = (cx && cx.templates) || [];
      const out = rows.map(r => { const t = tp.find(x => x.n === r.kind), st = t ? t.s : [], sum = st.reduce((a, x) => a + num(x[1]), 0), w = []; if (!t || Math.abs(sum - 100) > .001) w.push("tpl"); let p = 0, gap = false, bad = false;
        st.forEach((x, i) => { if (has(r["s" + (i + 1)])) { p += num(x[1]); if (gap) bad = true; } else gap = true; }); if (bad) w.push("order"); if (w.includes("tpl")) p = 0; const amt = num(r.qty) * num(r.rate); return { w, ok: p >= 100, p, v: num(r.qty) * p / 100, amt: r2(amt * p / 100), held: r2(amt * (100 - p) / 100) }; });
      const s = k => r2(out.reduce((a, o) => a + o[k], 0)); return { rows: out, kpi: [[["Rows", "ردیف"], rows.length], [["Complete", "کامل"], out.filter(o => o.ok).length], [["Earned amount", "مبلغ انجام‌شده"], s("amt"), 0, 1], [["Held back", "مانده تا پایان مرحله‌ها"], s("held"), 0, 1]] }; }
  });
  // ---- 4 cable drums ----
  T.push({
    id: "drums", icon: "drum", name: ["Cable drums", "درام کابل"], hint: ["One row = one drum. Used length comes from the table “Cable runs”.", "هر ردیف یک درام. مصرف از جدول «کابل‌کشی» خوانده می‌شود."],
    cols: [c("no", "Drum no.", "شماره درام", "t", { req: 1 }), c("type", "Cable type and size", "نوع و سایز کابل"), c("rec", "Received (m)", "دریافتی (متر)", "n", { req: 1 }), c("m0", "Start mark on the cable", "عدد اول روی کابل", "n"), c("m1", "End mark on the cable", "عدد آخر روی کابل", "n"), c("opi", "Delivery inspection no.", "شماره بازرسی ورود"),
      c("used0", "Used, not in the runs table (m)", "مصرف خارج از جدول کابل‌کشی (متر)", "n"), c("left", "Remaining, measured (m)", "باقی‌مانده اندازه‌گیری‌شده (متر)", "n"), c("ho", "Handed over / returned (m)", "تحویل / برگشت (متر)", "n"), c("hoNo", "Handover record no.", "شماره صورت‌جلسه تحویل"), c("sub", "Subcontractor", "پیمانکار جزء"), c("rem", "Remark", "توضیح")],
    title: r => `${r.no || "–"} ${r.type || ""}`, meta: r => [r.sub, r.hoNo], groups: ["type", "sub"],
    calc(rows, cx) { const use = {}; ((cx && cx.runs) || []).forEach(x => { if (has(x.drum)) use[key(x.drum)] = (use[key(x.drum)] || 0) + num(x.qty); });
      const out = rows.map(r => { const used = (use[key(r.no)] || 0) + num(r.used0), left = num(r.rec) - used, w = [], cmp = d => { if (Math.abs(d) > .0001) w.push(Math.abs(d) <= 3 ? "small" : "left"); };
        if (left < -.0001) w.push(left >= -3 ? "small" : "over"); if (has(r.m0) && has(r.m1) && Math.abs(Math.abs(num(r.m1) - num(r.m0)) - num(r.rec)) > .0001) w.push("mark");
        if (has(r.left)) cmp(left - num(r.left)); if (has(r.ho)) cmp((has(r.left) ? num(r.left) : left) - num(r.ho)); return { w: [...new Set(w)], ok: !w.length, used: r2(used), left: r2(left), v: r2(left) }; });
      const s = f => r2(out.reduce((a, o, i) => a + f(o, rows[i]), 0)); return { rows: out, kpi: [[["Drums", "درام"], rows.length], [["Received (m)", "دریافتی (متر)"], s((o, r) => num(r.rec))], [["Used (m)", "مصرف (متر)"], s(o => o.used)], [["Remaining (m)", "مانده (متر)"], s(o => o.left)], [["To check", "برای چک"], out.filter(o => o.w.length).length, 1]] }; }
  });
  // ---- 5 cable runs ----
  T.push({
    id: "runs", main: ["tag", "type", "from", "to", "repNo", "repDate", "qty", "list"], icon: "run", name: ["Cable runs", "کابل‌کشی"], hint: ["Length in the signed site report against the cable list.", "متراژ صورت‌جلسه امضاشده در برابر لیست کابل."],
    cols: [c("tag", "Cable tag", "تگ کابل", "t", { req: 1 }), c("type", "Cable type and size", "نوع و سایز کابل"), c("from", "From", "از"), c("to", "To", "به"), c("drum", "Drum no.", "شماره درام"), c("area", "Area / building", "محدوده / ساختمان"), c("repNo", "Site report no.", "شماره صورت‌جلسه"), c("repDate", "Report date", "تاریخ", "d"), c("qty", "Length in the report (m)", "متراژ صورت‌جلسه (متر)", "n", { req: 1 }), c("list", "Length in the cable list (m)", "متراژ لیست کابل (متر)", "n"), c("ipc", "Claimed in payment no.", "ادعا در درخواست پرداخت شماره"), c("sub", "Subcontractor", "پیمانکار جزء"), c("rem", "Remark", "توضیح")],
    title: r => `${r.tag || "–"} ${r.type || ""}`, meta: r => [r.qty ? r.qty + " m" : "", r.area, r.drum, r.sub], groups: ["type", "area", "sub", "drum", "month"], month: "repDate",
    calc(rows, cx) { const dr = new Set(((cx && cx.drums) || []).map(x => key(x.no))), n = {}; rows.forEach(r => { const k = key(r.tag); if (k) n[k] = (n[k] || 0) + 1; });
      const out = rows.map(r => { const w = []; if (!has(r.repNo)) w.push("xNoRep"); if (n[key(r.tag)] > 1) w.push("tagDup"); if (!has(r.list)) w.push("listNo"); else if (num(r.qty) > num(r.list)) w.push("list"); if (has(r.drum) && !dr.has(key(r.drum))) w.push("noDrum"); const ok = has(r.repNo); return { w, ok, v: ok ? num(r.qty) : 0 }; });
      return { rows: out, kpi: [[["Cables", "کابل"], rows.length], [["With report (m)", "با گزارش (متر)"], r2(out.reduce((a, o) => a + o.v, 0))], [["Cable list (m)", "لیست کابل (متر)"], r2(rows.reduce((a, r) => a + num(r.list), 0))], [["To check", "برای چک"], out.filter(o => o.w.length).length, 1]], total: r2(out.reduce((a, o) => a + o.v, 0)) }; }
  });
  // ---- 6 take-off per tag ----
  T.push({
    id: "tags", icon: "tag", name: ["Take-off per tag", "متره به ازای هر تگ"], hint: ["One row = one device. The small materials are the columns; you can change them.", "هر ردیف یک دستگاه. متریال‌های ریز ستون‌ها هستند و قابل تغییرند."], dyn: true,
    cols: [c("tag", "Tag", "تگ", "t", { req: 1 }), c("type", "Device type", "نوع دستگاه"), c("area", "Area / building", "محدوده / ساختمان"), c("inst", "Installed", "نصب شده", "b"), c("repNo", "Installation report no.", "شماره گزارش نصب"), c("test", "Tested", "تست شده", "b"), c("rem", "Remark", "توضیح")],
    title: r => `${r.tag || "–"} ${r.type || ""}`, meta: r => [r.area, r.repNo], groups: ["type", "area"],
    calc(rows) { const n = {}; rows.forEach(r => { const k = key(r.tag); if (k) n[k] = (n[k] || 0) + 1; }); const out = rows.map(r => { const w = []; if (r.inst && !has(r.repNo)) w.push("tagRep"); if (n[key(r.tag)] > 1) w.push("tagDup"); const ok = has(r.repNo); return { w, ok, v: ok ? 1 : 0 }; });
      return { rows: out, kpi: [[["Devices", "دستگاه"], rows.length], [["With report", "با گزارش"], out.filter(o => o.ok).length], [["Tested", "تست شده"], rows.filter(r => r.test).length], [["To check", "برای چک"], out.filter(o => o.w.length).length, 1]] }; }
  });
  // ---- 7 purchase balance ----
  T.push({
    id: "buy", icon: "cart", name: ["Purchase balance", "بالانس خرید"], hint: ["Bought − used − handed over must be 0.", "خرید منهای مصرف منهای تحویلی باید صفر شود."],
    cols: [c("item", "Item", "کالا", "t", { req: 1 }), c("size", "Size / type", "سایز / نوع"), c("unit", "Unit", "واحد"), c("ord", "Order / invoice no.", "شماره سفارش / فاکتور"), c("sup", "Supplier", "تأمین‌کننده"), c("date", "Date", "تاریخ", "d"), c("buy", "Bought", "خرید", "n", { req: 1 }), c("opi", "Delivery inspection no.", "شماره بازرسی ورود"), c("used", "Used", "مصرف", "n"), c("usedNo", "Site report no.", "شماره صورت‌جلسه"), c("ho", "Handed over", "تحویل‌شده", "n"), c("hoNo", "Handover record no.", "شماره صورت‌جلسه تحویل"), c("rem", "Remark", "توضیح")],
    title: r => `${r.item || "–"} ${r.size || ""}`, meta: r => [r.ord, r.sup, r.unit], groups: ["item", "sup"],
    calc(rows) { const id = r => key(r.item) + "|" + key(r.size) + "|" + key(r.unit), g = {}, left = r => num(r.buy) - num(r.used) - num(r.ho); rows.forEach(r => { g[id(r)] = (g[id(r)] || 0) + left(r); });
      const Z = x => Math.abs(x) < .0001, out = rows.map(r => { const l = left(r), t = g[id(r)], w = []; if (!Z(t)) w.push(t < 0 ? "neg" : "pos"); else if (l < -.0001) w.push("negOk"); return { w, ok: Z(t), left: r2(l), group: r2(t), v: r2(l) }; }), G = Object.values(g);
      return { rows: out, kpi: [[["Rows", "ردیف"], rows.length], [["Different items", "کالای متفاوت"], G.length], [["Closed (0)", "بسته‌شده (صفر)"], G.filter(Z).length], [["Left over", "مانده مثبت"], G.filter(x => x > .0001).length, 1], [["Negative", "منفی"], G.filter(x => x < -.0001).length, 1]] }; }
  });
  // ---- 8 handover ----
  T.push({
    id: "hand", icon: "hand", name: ["Handover of goods", "تحویل کالا"], hint: ["Printed quantity and accepted quantity. The corrected, signed number is the valid one.", "مقدار چاپ‌شده و مقدار قبول‌شده. عدد اصلاح‌شده و امضاشده معتبر است."],
    cols: [c("rec", "Record no.", "شماره صورت‌جلسه", "t", { req: 1 }), c("date", "Date", "تاریخ", "d"), c("item", "Item", "کالا", "t", { req: 1 }), c("unit", "Unit", "واحد"), c("qty", "Printed quantity", "مقدار چاپ‌شده", "n", { req: 1 }), c("acc", "Accepted quantity", "مقدار قبول‌شده", "n"), c("why", "Reason for refusal", "دلیل رد", "s", { o: [["rust", ["Rust", "زنگ‌زدگی"]], ["dmg", ["Damaged or deformed", "آسیب یا تغییر شکل"]], ["exp", ["Expired", "تاریخ گذشته"]], ["miss", ["Missing or opened", "کسری یا باز شده"]], ["sep", ["Must be on another record", "باید در صورت‌جلسه جدا بیاید"]], ["oth", ["Other", "دیگر"]]] }),
      c("pay", "Cost of the refused part", "هزینه مقدار ردشده با", "s", { o: [["sup", ["Supplier", "تأمین‌کننده"]], ["sub", ["Subcontractor", "پیمانکار جزء"]], ["us", ["Us", "ما"]]] }), c("to", "Handed over to", "تحویل به"), c("rem", "Remark", "توضیح")],
    title: r => `${r.item || "–"}`, meta: r => [r.rec, r.date, has(r.acc) ? `${r.acc} / ${r.qty || 0} ${r.unit || ""}` : `${r.qty || 0} ${r.unit || ""}`], groups: ["rec", "why", "pay"],
    calc(rows) { const out = rows.map(r => { const w = [], d = num(r.qty) - num(r.acc); if (!has(r.acc)) w.push("wait"); else { if (d > .0001 && !r.why) w.push("why"); if (d > .0001 && !r.pay) w.push("who"); if (d < -.0001) w.push("more"); } return { w, ok: has(r.acc) && d <= .0001, ref: has(r.acc) ? Math.max(0, r2(d)) : 0, v: num(r.acc) }; });
      return { rows: out, kpi: [[["Rows", "ردیف"], rows.length], [["Fully accepted", "کامل قبول"], out.filter(o => o.ok).length], [["Partly or fully refused", "رد کامل یا بخشی"], out.filter(o => o.ref > 0).length, 1], [["Waiting", "در انتظار"], out.filter(o => o.w.includes("wait")).length]] }; }
  });
  // ---- 9 subcontractor's purchases ----
  T.push({
    id: "subbuy", icon: "bill", name: ["Subcontractor's purchases", "خرید پیمانکار جزء"], hint: ["Which papers are missing, and what we paid before the client approved it.", "چه مدرکی کم است و چه چیزی را قبل از تأیید کارفرما پرداخت کرده‌ایم."], pct: true,
    cols: [c("sub", "Subcontractor", "پیمانکار جزء"), c("item", "Goods", "کالا", "t", { req: 1 }), c("sup", "Supplier", "تأمین‌کننده"), c("inv", "Invoice no.", "شماره فاکتور"), c("date", "Invoice date", "تاریخ فاکتور", "d"), c("amt", "Invoice amount with tax", "مبلغ فاکتور با مالیات", "n", { req: 1 }), c("way", "Waybill amount", "مبلغ بارنامه", "n"), c("qty", "Quantity", "مقدار", "n"), c("unit", "Unit", "واحد"), c("arr", "Arrival date", "تاریخ ورود", "d"),
      c("okInv", "Invoice approved by us", "فاکتور را تأیید کردیم", "b"), c("okQc", "QC accepted", "QC قبول", "b"), c("opi", "Delivery inspection no.", "شماره بازرسی ورود"), c("client", "Client", "کارفرما", "s", { o: [["ok", ["Approved", "تأیید"]], ["wait", ["Waiting", "در انتظار"]], ["no", ["Rejected", "رد"]]] }), c("paid", "Paid to the subcontractor", "پرداخت‌شده به پیمانکار", "n"), c("place", "Place of use", "محل مصرف"), c("rem", "Remark", "توضیح")],
    title: r => `${r.item || "–"}`, meta: r => [r.sub, r.inv, r.sup], groups: ["sub", "client", "sup"],
    calc(rows, cx) { const oh = num(cx && cx.oh), acc = num(cx && cx.acc), P = [["inv", "Invoice no.", "شماره فاکتور"], ["okInv", "invoice approval", "تأیید فاکتور"], ["okQc", "QC", "QC"], ["opi", "delivery inspection", "بازرسی ورود"]];
      const out = rows.map(r => { const miss = P.filter(p => !has(r[p[0]])), val = r2((num(r.amt) + num(r.way)) * (1 + oh / 100)), w = [], can = miss.length ? val * acc / 100 : val, risk = r.client === "ok" ? 0 : num(r.paid); if (miss.length) w.push(["papers", miss.map(p => p[1]).join(", "), miss.map(p => p[2]).join("، ")]); if (risk > 0) w.push("risk"); return { w, ok: !w.length, val, now: r2(Math.max(0, can - num(r.paid))), risk, v: val }; }), s = f => r2(out.reduce((a, o, i) => a + f(o, rows[i]), 0));
      return { rows: out, kpi: [[["Value with overhead", "ارزش با بالاسری"], s(o => o.val), 0, 1], [["Paid", "پرداخت‌شده"], s((o, r) => num(r.paid)), 0, 1], [["Can be paid now", "الان قابل پرداخت"], s(o => o.now), 0, 1], [["Our risk", "ریسک ما"], s(o => o.risk), 1, 1], [["Papers missing", "مدارک ناقص"], out.filter(o => o.w.some(x => x[0] === "papers")).length, 1]] }; }
  });
  // ---- 10 punch list ----
  T.push({
    id: "punch", icon: "punch", name: ["Punch list", "پانچ‌لیست"], hint: ["Cost by discipline, labour and material.", "هزینه به تفکیک رشته، نیرو و مصالح."],
    cols: [c("no", "No.", "شماره", "t", { req: 1 }), c("disc", "Discipline", "رشته"), c("area", "Area / building", "محدوده / ساختمان"), c("desc", "Description", "شرح", "t", { req: 1 }), c("lab", "Labour cost", "هزینه نیرو", "n"), c("mat", "Material cost", "هزینه مصالح", "n"), c("by", "To be fixed by", "رفع با", "s", { o: [["us", ["Us", "ما"]], ["sub", ["Subcontractor", "پیمانکار جزء"]], ["sup", ["Supplier", "تأمین‌کننده"]], ["cl", ["Client", "کارفرما"]]] }), c("done", "Closed", "بسته شد", "b"), c("date", "Closed on", "تاریخ بستن", "d"), c("redq", "Quantity already reduced", "مقدار قبلاً کم شده", "b"), c("chg", "Cost charged to us", "هزینه از ما کم شده", "b"), c("rem", "Remark", "توضیح")],
    title: r => `${r.no || "–"} · ${r.desc || ""}`, meta: r => [r.disc, r.area, num(r.lab) + num(r.mat) ? (num(r.lab) + num(r.mat)).toLocaleString("en-US") : ""], groups: ["disc", "by", "area"],
    calc(rows) { const out = rows.map(r => { const w = []; if (r.redq && r.chg) w.push("dbl"); return { w, ok: !!r.done, v: r2(num(r.lab) + num(r.mat)) }; }), s = f => r2(rows.reduce((a, r) => a + f(r), 0)); return { rows: out, kpi: [[["Open", "باز"], rows.filter(r => !r.done).length, 1], [["Closed", "بسته"], rows.filter(r => r.done).length], [["Labour", "نیرو"], s(r => num(r.lab)), 0, 1], [["Material", "مصالح"], s(r => num(r.mat)), 0, 1], [["Total cost", "جمع هزینه"], s(r => num(r.lab) + num(r.mat)), 0, 1]] }; }
  });
  // ---- 11 rebar shop list (bar bending schedule) ----
  const barKg = r => r2(num(r.dia) * num(r.dia) / 162 * num(r.l) * (has(r.n) ? num(r.n) : 1));
  T.push({
    id: "bbs", icon: "bar", name: ["Rebar shop list (bar bending schedule)", "شاپ میلگرد"], hint: ["For the site and for less waste. Approved rows go to the bar list of the measurement record.", "برای اجرا و کم کردن پرت. ردیف‌های تأییدشده به لیستوفر صورت‌مجلس می‌روند."], unit: ["kg", "کیلوگرم"],
    cols: [c("loc", "Location", "محل", "t", { req: 1 }), c("mark", "Bar mark", "شماره‌ی میلگرد"), c("dia", "Diameter (mm)", "قطر (میلی‌متر)", "n", { req: 1 }), c("shape", "Shape / bend", "شکل / خم"), c("l", "Final length with overlap and bends (m)", "طول نهایی با همپوشانی و خم (متر)", "n", { req: 1 }), c("n", "Number", "تعداد", "n", { req: 1 }),
      c("dwg", "Drawing no.", "شماره نقشه"), c("st", "Status", "وضعیت", "s", { o: [["draft", ["Draft", "پیش‌نویس"]], ["ok", ["Approved", "تأییدشده"]]] }), c("rem", "Remark", "توضیح")],
    title: r => `${r.loc || "–"} · ${r.mark || (r.dia ? "Ø" + r.dia : "–")}`, meta: r => [r.dia ? "Ø" + r.dia : "", r.l ? r.l + " m" : "", r.n ? "× " + r.n : "", r.shape], groups: ["dia", "loc"],
    calc(rows) { const out = rows.map(r => { const w = []; if (!num(r.dia) || !num(r.l) || !num(r.n)) w.push("bbDim"); return { w, ok: r.st === "ok" && !w.length, v: w.length ? 0 : barKg(r) }; }), s = f => r2(rows.reduce((a, r, i) => a + (f(r) ? out[i].v : 0), 0));
      return { rows: out, kpi: [[["Total kg", "جمع کیلوگرم"], s(() => 1)], [["Approved kg", "کیلوگرم تأییدشده"], s(r => r.st === "ok")], [["In the bar list, kg", "در لیستوفر، کیلوگرم"], s(r => r.sent)], [["Not approved yet", "هنوز تأیید نشده"], rows.filter(r => r.st !== "ok").length, 1]] }; }
  });
  // cutting plan: pieces of one diameter from bars of a fixed length. Two ways are tried, the one with fewer bars is kept. Lengths in cm.
  function cutPlan(rows, stock, keep) { const S = Math.round(stock * 100), K = Math.round(keep * 100), by = new Map(), long = []; if (!(S > 0)) return null;
    rows.forEach(r => { const d = num(r.dia), l = Math.ceil(num(r.l) * 100 - 1e-6), n = Math.round(num(r.n)); if (!d || !l || !n) return; if (l > S) { long.push(r); return; } const m = by.get(d) || new Map(); m.set(l, (m.get(l) || 0) + n); by.set(d, m); });
    const run = (m, best) => { const left = new Map(m), out = []; for (let g = 0; g < 4000; g++) { const ls = [...left].filter(x => x[1] > 0).sort((a, b) => b[0] - a[0]); if (!ls.length) break; let rest = S - ls[0][0]; const use = new Map([[ls[0][0], 1]]), av = ls.map(([l, n], i) => [l, i ? n : n - 1]);
        if (best) { const from = new Array(rest + 1).fill(null); from[0] = []; let top = 0; for (const [l, n] of av) { if (l > rest) continue; const cnt = new Int32Array(rest + 1); for (let c = l; c <= rest; c++) if (!from[c] && from[c - l] && cnt[c - l] < n) { from[c] = [l, c - l]; cnt[c] = cnt[c - l] + 1; if (c > top) top = c; } } for (let c = top; c > 0;) { const [l, p] = from[c]; use.set(l, (use.get(l) || 0) + 1); c = p; } rest -= top; }
        else for (const [l, n] of av) { const k = Math.min(n, Math.floor(rest / l)); if (k > 0) { use.set(l, (use.get(l) || 0) + k); rest -= k * l; } }
        const t = Math.min(...[...use].map(([l, k]) => Math.floor(left.get(l) / k))); use.forEach((k, l) => left.set(l, left.get(l) - k * t)); out.push({ t, p: [...use].sort((a, b) => b[0] - a[0]).map(([l, k]) => [l / 100, k]), rest: rest / 100 }); } return out; };
    const D = [...by].sort((a, b) => a[0] - b[0]).map(([dia, m]) => { const A = run(m, false), B = run(m, true), bars = x => x.reduce((a, y) => a + y.t, 0), P = bars(B) < bars(A) ? B : A, n = bars(P), kg = dia * dia / 162, off = P.filter(x => K && x.rest * 100 >= K - 1e-6), w = P.filter(x => !off.includes(x)).reduce((a, x) => a + x.t * x.rest, 0), o = off.reduce((a, x) => a + x.t * x.rest, 0);
      return { dia, bars: n, kg: r2(n * stock * kg), net: r2([...m].reduce((a, [l, q]) => a + l * q / 100, 0) * kg), waste: r2(w * kg), pc: n ? r2(100 * w / (n * stock)) : 0, off: r2(o * kg), offs: off.map(x => [r2(x.rest), x.t]), P }; });
    const sum = k => r2(D.reduce((a, x) => a + x[k], 0)); return { D, long, bars: sum("bars"), kg: sum("kg"), net: sum("net"), waste: sum("waste"), off: sum("off"), pc: sum("kg") ? r2(100 * sum("waste") / sum("kg")) : 0 }; }
  T.forEach(t => { if (t.id === "tags" || t.id === "subbuy") return; });
  // ---------- calculations of the cards ----------
  // factor of a period: (1 − k) + k × (current ÷ base)
  const ratio = (i0, i1, k) => num(i0) && num(i1) ? 1 - k + k * num(i1) / num(i0) : 1;
  const TK = ["n", "s", "l", "w", "h", "k"], takeoff = r => TK.some(k => has(r[k])) ? TK.reduce((a, k) => a * (has(r[k]) ? num(r[k]) : 1), 1) : 0;
  // quantity per unit: days × number × hours ÷ units finished, or 1 per N units
  const buildUp = r => has(r.nper) && num(r.nper) ? 1 / num(r.nper) : ["bd", "bn", "bh", "bo"].some(k => has(r[k])) ? (has(r.bd) ? num(r.bd) : 1) * (has(r.bn) ? num(r.bn) : 1) * (has(r.bh) ? num(r.bh) : 1) / (num(r.bo) || 1) : null;
  // cost that runs over several periods; before the base date the coefficient is negative (k used there only if the contract says so)
  function periods(p, idx, k) { const i0 = num(p.i0) || num(idx("")), F = num(p.f) || 1, m = num(p.m); let base = 0, tot = 0, miss = 0;
    const rows = (p.rows || []).map(r => { const i = num(r.idx) || num(idx(r.p)), x = i0 && i ? i / i0 - 1 : 0, co = x < 0 && !p.kb ? x : x * k, a = num(r.mo) * m * (1 + co); if (num(r.mo) && !(i0 && i)) miss++; base += num(r.mo) * m; tot += a; return { i, co, a }; });
    return { rows, months: r2((p.rows || []).reduce((a, r) => a + num(r.mo), 0)), base: base, net: tot, total: tot * F, F, miss }; }
  const EV = [["Work not suspended", "کار متوقف نبوده"], ["Take-off checked", "ریزمتره چک شد"], ["Approved as-built", "ازبیلت تأییدشده"], ["Latest issued drawing", "آخرین نقشه ابلاغی"], ["Related letters", "نامه‌های مرتبط"], ["Work order", "دستور کار"], ["Technical query (TQ)", "TQ"], ["Survey", "برداشت نقشه‌برداری"], ["Signed site work reports", "صورت‌جلسه‌های اجرایی امضاشده"], ["Laboratory results", "نتیجه آزمایشگاه"], ["QC forms", "فرم‌های QC"], ["Purchase instruction", "دستور خرید"], ["Waybill", "بارنامه"], ["Contract minutes", "صورت‌جلسه قراردادی"], ["Invoice approval", "تأیید فاکتور"], ["Provisional handover", "تحویل موقت"], ["Other problems solved", "مشکل دیگری نمانده"]];
  const LT = [["sent", ["Sent to the consultant", "ارسال به مشاور"]], ["ret", ["Returned with comments", "برگشت با نظر"]], ["signed", ["Signed copies", "نسخه‌های امضاشده"]], ["wait", ["Sent for the client's notice", "ارسال برای ابلاغ کارفرما"]], ["note", ["Client's notice", "ابلاغ کارفرما"]]];
  window.CC_TABLES = { cutPlan, barKg, list: T, W, num, has, key, r2, ratio, takeoff, TK, buildUp, periods, EV, LT,
    mats: ["Base plate (pcs)", "Channel (m)", "Angle (m)", "Anchor bolt (pcs)", "Conduit (m)", "Elbow (pcs)", "Gland (pcs)", "Flexible pipe (m)", "Tube (m)", "Valve (pcs)", "Connector (pcs)", "Clamp (pcs)", "Sunshade (pcs)"],
    templates: [{ n: "Pipe line (example)", s: [["Fit-up", 40], ["Welding", 50], ["Test and reinstatement", 10]] }, { n: "Panel (fill in)", s: [["Delivered", ""], ["Installed", ""], ["Connected", ""], ["Tested", ""], ["QC closed", ""]] }] };
})();
