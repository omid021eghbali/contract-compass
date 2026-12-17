// Contract Compass – app logic. Content lives in config.js.
(function () {
  const C = window.CC_CONFIG, KEY = "cc_data_v1";
  let L = "en";
  // UI texts: [English, Persian]. {0}, {1} = values
  const U = {
    overview: ["Overview", "نمای کلی"], nextSteps: ["Next steps", "قدم‌های بعدی"], nextStepsSub: ["Every open item and what to do next.", "همه‌ی کارهای باز و قدم بعدی هر کدام."],
    attention: ["⚠️ Needs attention", "⚠️ نیاز به توجه"], daysIn: ["{0} days in “{1}”", "{0} روز در «{1}»"], addAsbuilt: [" · add to as-built drawings", " · به نقشه‌ی ازبیلت اضافه شود"],
    open: ["{0} open", "{0} باز"], claimed: ["Claimed", "ادعاشده"], clientApproved: ["Client approved", "تأیید کارفرما"], paid: ["Paid", "پرداخت‌شده"],
    noItemsHome: ["No items yet. Open a track and press + to add the first one.", "هنوز موردی نیست. یک مسیر را باز کن و + را بزن."],
    stages: ["Stages", "مراحل"], noItems: ["No items. Press + to add one.", "موردی نیست. + را بزن."], completed: ["✓ Completed", "✓ تمام‌شده"],
    docsMissing: [" · {0} document(s) missing", " · {0} مدرک ناقص"], daysWaiting: [" · {0} days waiting", " · {0} روز انتظار"], fromReport: ["🔗 from site report: {0}", "🔗 از صورت‌جلسه: {0}"],
    summary: ["Summary by discipline", "خلاصه به تفکیک رشته"], returned: ["Returned", "برگشتی"], total: ["Total", "جمع"], allDisc: ["All disciplines", "همه‌ی رشته‌ها"],
    ball: ["Ball", "دست"], close: ["Close", "بستن"], ref: ["Ref", "شماره"], since: ["since", "از"], discipline: ["Discipline", "رشته"], preparedBy: ["Prepared by", "تهیه‌کننده"],
    stage: ["Stage {0}/{1}", "مرحله {0} از {1}"], ballCourt: ["Ball in court", "الان دست"],
    retBox: ["↩ Returned with comments (revision {0}). Fix the comments and resubmit.", "↩ با نظر برگشت خورده (بازنگری {0}). نظرات را اصلاح و دوباره ارسال کن."],
    retLabel: ["Returned with comments", "برگشت با نظر"], retNext: ["Fix the consultant's comments and resubmit.", "نظرات مشاور را اصلاح و دوباره ارسال کن."],
    aiReply: ["🤖 Copy AI prompt for the reply", "🤖 کپی دستور هوش مصنوعی برای پاسخ"], resubmitted: ["Resubmitted", "دوباره ارسال شد"],
    checklist: ["Checklist", "چک‌لیست"], attachDoc: ["Attach a file to this document", "پیوست فایل برای این مدرک"],
    sendAI: ["🤖 Send to AI (text + files)", "🤖 ارسال به هوش مصنوعی (متن + فایل)"], copyText: ["Copy text only", "فقط کپی متن"],
    sendAIsub: ["Opens the share menu: choose Claude or ChatGPT. The card details and all attached files go together.", "منوی Share باز می‌شود: Claude یا ChatGPT را انتخاب کن. اطلاعات کارت و همه‌ی فایل‌ها با هم می‌روند."],
    amtClaimedUs: ["Claimed (us)", "ادعای ما"], consultant: ["Consultant", "مشاور"], pm: ["Project manager", "مدیر طرح"], client: ["Client", "کارفرما"],
    claimedAmt: ["Claimed amount", "مبلغ ادعا"], approvedAmt: ["Approved amount", "مبلغ تأییدشده"],
    reduced: ["{0} reduced it by {1} ({2}%) → find the items and re-claim next period", "{0} مبلغ {1} ({2}٪) کم کرده ← آیتم‌ها را پیدا و دوره‌ی بعد دوباره ادعا کن"],
    unpaid: ["Unpaid: {0}", "پرداخت‌نشده: {0}"], asbuiltDone: ["Added to as-built drawings", "به نقشه‌ی ازبیلت اضافه شد"],
    attachments: ["Attachments ({0})", "پیوست‌ها ({0})"], attachFiles: ["📎 Attach files", "📎 پیوست فایل"], filesHint: ["PDF, photos, drawings, Excel… stored on this device.", "PDF، عکس، نقشه، Excel… روی همین دستگاه ذخیره می‌شود."],
    notes: ["Notes", "یادداشت"], back: ["← Back", "→ قبلی"], nextMissing: ["Next stage (documents missing)", "مرحله‌ی بعد (مدارک ناقص)"], next: ["Next stage →", "مرحله‌ی بعد ←"],
    history: ["History", "سابقه"], del: ["Delete item", "حذف مورد"], delConfirm: ["Delete this item? This cannot be undone.", "این مورد حذف شود؟ قابل برگشت نیست."],
    removeQ: ["Remove {0}?", "{0} حذف شود؟"], removed: ["Removed {0}", "{0} حذف شد"], created: ["Created", "ساخته شد"], createdFromReport: ["Created from site work report", "از صورت‌جلسه‌ی اجرایی ساخته شد"],
    newT: ["New: {0}", "جدید: {0}"], title: ["Title", "عنوان"], refOpt: ["Reference (optional)", "شماره / مرجع (اختیاری)"], refPh: ["No. / letter / drawing", "شماره / نامه / نقشه"],
    descOpt: ["Description (optional)", "شرح (اختیاری)"], descPh: ["What, where, why", "چه کاری، کجا، چرا"], date: ["Date", "تاریخ"], locOpt: ["Location (optional)", "محل (اختیاری)"], locPh: ["Area / building", "محدوده / ساختمان"],
    filesOpt: ["Attach files (optional)", "پیوست فایل (اختیاری)"], name: ["Name", "نام"],
    extraWork: ["Contains work outside the drawings or contract (creates a variation item automatically)", "شامل کار خارج از نقشه یا قرارداد است (کارت کار اضافه خودکار ساخته می‌شود)"],
    add: ["Add", "افزودن"], needTitle: ["Enter a title first.", "اول عنوان را بنویس."], varCreated: ["Variation item created", "کارت کار اضافه ساخته شد"], extraPrefix: ["Extra work – ", "کار اضافه – "],
    settings: ["Settings & backup", "تنظیمات و پشتیبان"], dataNote: ["Your data and attached files are stored only on this device. Download a backup regularly (it includes the files).", "اطلاعات و فایل‌ها فقط روی همین دستگاه ذخیره می‌شوند. مرتب پشتیبان بگیر (فایل‌ها هم داخلش هستند)."],
    dl: ["⬇ Download backup", "⬇ دانلود پشتیبان"], restore: ["⬆ Restore backup", "⬆ بازگردانی پشتیبان"], discLines: ["Disciplines (one per line)", "رشته‌ها (هر خط یکی)"], saveDisc: ["Save disciplines", "ذخیره‌ی رشته‌ها"],
    cfgNote: ["Tracks, stages, checklists and AI prompts are defined in config.js and can be edited without changing the app.", "مسیرها، مراحل، چک‌لیست‌ها و دستورهای هوش مصنوعی در فایل config.js هستند و بدون تغییر اپ ویرایش می‌شوند."],
    language: ["Language", "زبان"],
    tCopied: ["Prompt copied", "دستور کپی شد"], tNoSave: ["Could not save on this device", "روی این دستگاه ذخیره نشد"], tDiscSaved: ["Disciplines saved", "رشته‌ها ذخیره شد"], tRestored: ["Backup restored", "پشتیبان بازگردانی شد"],
    tBadBackup: ["Not a valid backup file", "فایل پشتیبان معتبر نیست"], tNoFile: ["File not found on this device", "فایل روی این دستگاه پیدا نشد"], tNoStore: ["Could not store {0}", "{0} ذخیره نشد"],
    tNoShareFiles: ["Text copied – this browser can't share files, attach them manually", "متن کپی شد – این مرورگر فایل نمی‌فرستد، فایل‌ها را دستی پیوست کن"], copyThis: ["Copy this prompt:", "این متن را کپی کن:"],
    phVar: ["e.g. New rate – cable tray tee 300 mm", "مثلاً قیمت جدید – سه‌راهی سینی کابل ۳۰۰"], phMos: ["e.g. LV panel MDB-01", "مثلاً تابلو برق MDB-01"], phIpc: ["e.g. Payment application No. 69", "مثلاً صورت‌وضعیت شماره ۶۹"], phExec: ["e.g. KCC-03-IN&EL-0500 – lighting, building B", "مثلاً KCC-03-IN&EL-0500 – روشنایی ساختمان B"],
    owners: [{ us: "Us", site: "Site engineer", consultant: "Consultant", pm: "Project manager", client: "Client", done: "Done" }, { us: "ما", site: "مهندس اجرا", consultant: "مشاور", pm: "مدیر طرح", client: "کارفرما", done: "تمام" }]
  };
  const u = (k, ...a) => { const v = U[k] ? U[k][L === "fa" ? 1 : 0] : k; return typeof v === "string" ? v.replace(/\{(\d)\}/g, (_, i) => a[i] ?? "") : v; };
  const ownerName = o => (u("owners")[o] || o);
  const $ = s => document.querySelector(s);
  const tr = o => (o && (o[L] || o.en)) || "";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const today = () => new Date().toISOString().slice(0, 10);
  const days = d => Math.floor((Date.now() - new Date(d).getTime()) / 864e5);
  const short = n => (n === "" || n == null || isNaN(n)) ? "–" : Number(n).toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 2 });
  const money = n => (n === "" || n == null || isNaN(n)) ? "–" : Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

  let db = load(), view = "home";
  L = db.lang || "en";
  function applyLang() { document.documentElement.lang = L; document.documentElement.dir = L === "fa" ? "rtl" : "ltr"; const b = $("#langBtn"); if (b) b.textContent = L === "fa" ? "EN" : "فا"; }

  // ---------- file store (IndexedDB: PDFs, photos, drawings) ----------
  const FS = {
    open() { return this.p || (this.p = new Promise((ok, no) => { const r = indexedDB.open("cc_files", 1); r.onupgradeneeded = () => r.result.createObjectStore("f"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); })); },
    async tx(mode, fn) { const d = await this.open(); return new Promise((ok, no) => { const t = d.transaction("f", mode), st = t.objectStore("f"), q = fn(st); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }); },
    put(id, blob) { return this.tx("readwrite", st => st.put(blob, id)); },
    get(id) { return this.tx("readonly", st => st.get(id)); },
    del(id) { return this.tx("readwrite", st => st.delete(id)); }
  };
  const kb = n => n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
  async function addFiles(c, list, stage, item) {
    c.files = c.files || [];
    for (const f of list) {
      const id = "f" + Date.now() + Math.random().toString(36).slice(2, 7);
      try { await FS.put(id, f); } catch (e) { toast(u("tNoStore", f.name)); continue; }
      c.files.push({ id, name: f.name, type: f.type, size: f.size, date: today(), stage: stage || null, item: item ?? null });
      log(c, "📎 " + f.name);
    }
    if (stage != null && item != null) (c.checks[stage] = c.checks[stage] || [])[item] = true;
    save();
  }
  async function openFile(fid) {
    const b = await FS.get(fid); if (!b) { toast(u("tNoFile")); return; }
    const u = URL.createObjectURL(b); const w = window.open(u, "_blank"); if (!w) location.href = u;
  }
  const fileChip = f => `<span class="chip"><a data-fopen="${f.id}">${/^image/.test(f.type) ? "🖼" : /pdf/.test(f.type) ? "📄" : "📎"} ${esc(f.name)}</a> <span class="muted">${kb(f.size)}</span> <a data-fdel="${f.id}" aria-label="Remove">✕</a></span>`;

  function load() {
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.cards) return d; } catch (e) {}
    return { cards: [], seq: 1 };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast(u("tNoSave")); } }
  function toast(t) { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
  const track = id => C.tracks.find(t => t.id === id);
  const discs = () => db.disciplines || (L === "fa" ? C.disciplinesFa : C.disciplines) || [];
  let discFilter = "";
  const stageIdx = c => Math.max(0, track(c.track).stages.findIndex(s => s.id === c.stage));

  function cardState(c) {
    const t = track(c.track), i = stageIdx(c), st = t.stages[i];
    const list = st.checklist || [], ticks = (c.checks[st.id] || []);
    const missing = list.filter((_, k) => !ticks[k]).length;
    const last = i === t.stages.length - 1;
    const age = days(c.stageDate);
    const stale = !last && age > C.staleDays;
    const owner = c.returned ? "us" : (st.owner || "");
    const label = c.returned ? u("retLabel") : tr(st.name);
    const nextTxt = c.returned ? u("retNext") : tr(st.next);
    return { t, i, st, list, ticks, missing, last, age, stale, owner, label, nextTxt };
  }

  // ---------- rendering ----------
  function render() {
    $("#nav").innerHTML = [`<button data-v="home" class="${view === "home" ? "on" : ""}">${u("overview")}</button>`]
      .concat(C.tracks.map(t => `<button data-v="${t.id}" class="${view === t.id ? "on" : ""}">${t.icon} ${esc(tr(t.name))}</button>`)).join("");
    $("#fab").style.display = view === "home" ? "none" : "block";
    $("#main").innerHTML = view === "home" ? homeHTML() : trackHTML(track(view));
  }

  function homeHTML() {
    const open = db.cards.filter(c => !cardState(c).last);
    const alerts = open.map(c => ({ c, s: cardState(c) })).filter(x => x.s.stale || x.c.asbuiltPending)
      .sort((a, b) => b.s.age - a.s.age);
    let h = `<div class="card"><h3>${u("nextSteps")}</h3><div class="muted">${u("nextStepsSub")}</div></div>`;
    if (alerts.length) h += `<div class="card"><h3>${u("attention")}</h3>` + alerts.map(({ c, s }) =>
      `<div class="chk" data-open="${c.id}"><div class="sp"><b>${esc(c.title)}</b><div class="muted">${s.stale ? u("daysIn", s.age, esc(tr(s.st.name))) : ""}${c.asbuiltPending ? u("addAsbuilt") : ""}</div></div></div>`).join("") + `</div>`;
    C.tracks.forEach(t => {
      const cs = db.cards.filter(c => c.track === t.id), op = cs.filter(c => !cardState(c).last);
      h += `<div class="card" data-v="${t.id}"><div class="row"><h3 class="sp">${t.icon} ${esc(tr(t.name))}</h3><span class="badge">${u("open", op.length)}</span></div><div class="muted">${esc(tr(t.hint))}</div>`;
      if (t.ipc && cs.length) {
        const sum = k => cs.reduce((a, c) => a + (Number(c[k]) || 0), 0);
        h += `<div class="grid3" style="margin-top:8px"><div><span class="muted">${u("claimed")}</span><b>${short(sum("claimed"))}</b></div><div><span class="muted">${u("clientApproved")}</span><b>${short(sum("client"))}</b></div><div><span class="muted">${u("paid")}</span><b>${short(sum("paid"))}</b></div></div>`;
      }
      h += op.slice(0, 3).map(c => { const s = cardState(c); return `<div class="chk" data-open="${c.id}"><div class="sp">${esc(c.title)}<div class="muted">→ ${esc(s.nextTxt)}</div></div></div>`; }).join("") + `</div>`;
    });
    if (!db.cards.length) h += `<div class="empty">${u("noItemsHome")}</div>`;
    return h;
  }

  function summaryHTML(t) {
    const cs = db.cards.filter(c => c.track === t.id); if (!cs.length) return "";
    const cols = t.stages.map(s => s.id), ds = [...new Set(cs.map(c => c.disc || "—"))];
    const cell = (d, sid) => cs.filter(c => (c.disc || "—") === d && (sid === "ret" ? c.returned : (!c.returned && c.stage === sid))).length || "";
    const head = t.stages.map((s, k) => `<th title="${esc(tr(s.name))}">${esc(tr(s.name))}</th>`).join("");
    return `<div class="card" style="overflow-x:auto"><b>${u("summary")}</b><table class="sum"><tr><th></th>${head}<th>${u("returned")}</th><th>${u("total")}</th></tr>` +
      ds.map(d => `<tr><td>${esc(d)}</td>${cols.map(x => `<td>${cell(d, x)}</td>`).join("")}<td class="r">${cell(d, "ret")}</td><td><b>${cs.filter(c => (c.disc || "—") === d).length}</b></td></tr>`).join("") + `</table></div>`;
  }

  function trackHTML(t) {
    let cs = db.cards.filter(c => c.track === t.id);
    const summary = t.disciplineField ? summaryHTML(t) : "";
    const filt = t.disciplineField && cs.length ? `<select data-dfilter style="margin:0 0 10px"><option value="">${u("allDisc")}</option>${discs().map(d => `<option ${discFilter === d ? "selected" : ""}>${esc(d)}</option>`).join("")}</select>` : "";
    if (t.disciplineField && discFilter) cs = cs.filter(c => c.disc === discFilter);
    let h = `<div class="card"><h3>${t.icon} ${esc(tr(t.name))}</h3><div class="muted">${esc(tr(t.hint))}</div>
      <div class="muted" style="margin-top:6px">${u("stages")}: ${t.stages.map(s => esc(tr(s.name))).join(" → ")}</div></div>${summary}${filt}`;
    if (!cs.length) return h + `<div class="empty">${u("noItems")}</div>`;
    return h + cs.map(c => {
      const s = cardState(c), pct = Math.round(100 * s.i / (t.stages.length - 1));
      return `<div class="card" data-open="${c.id}"><div class="row"><b class="sp">${esc(c.title)}</b>
        <span class="badge ${c.returned ? "red" : s.last ? "" : s.stale ? "red" : s.missing ? "warn" : ""}">${esc(s.label)}</span></div>
        ${(c.disc || c.resp || s.owner) ? `<div class="muted">${c.disc ? esc(c.disc) : ""}${c.resp ? " · 👤 " + esc(c.resp) : ""}${s.owner && !s.last ? ` · ${u("ball")}: <b>${esc(ownerName(s.owner))}</b>` : ""}</div>` : ""}
        <div class="prog"><div style="width:${pct}%"></div></div>
        <div class="muted">${s.last ? u("completed") : `→ ${esc(s.nextTxt)}`}${s.missing && !s.last ? u("docsMissing", s.missing) : ""}${s.stale ? u("daysWaiting", s.age) : ""}</div>
        ${c.linkedFrom ? `<div class="muted">${u("fromReport", esc((db.cards.find(x => x.id === c.linkedFrom) || {}).title || ""))}</div>` : ""}</div>`;
    }).join("");
  }

  // ---------- card sheet ----------
  function openCard(id) {
    const c = db.cards.find(x => x.id === id); if (!c) return;
    const s = cardState(c), t = s.t;
    const steps = t.stages.map((st, k) => `<span class="${k < s.i ? "done" : k === s.i ? "cur" : ""}" title="${esc(tr(st.name))}"></span>`).join("");
    let h = `<div class="row"><h3 class="sp" style="margin:0">${esc(c.title)}</h3><button class="btn small sec" data-close>${u("close")}</button></div>
      <div class="muted">${t.icon} ${esc(tr(t.name))}${c.ref ? ` · ${u("ref")}: ` + esc(c.ref) : ""} · ${u("since")} ${esc(c.stageDate)}</div>
      ${(c.disc || c.resp) ? `<div class="muted">${c.disc ? u("discipline") + ": " + esc(c.disc) : ""}${c.resp ? ` · ${u("preparedBy")}: ` + esc(c.resp) : ""}</div>` : ""}
      ${c.desc ? `<div style="margin-top:6px">${esc(c.desc)}</div>` : ""}
      ${(c.date || c.loc) ? `<div class="muted">${c.date ? "📅 " + esc(c.date) : ""}${c.loc ? "  📍 " + esc(c.loc) : ""}</div>` : ""}
      <div class="steps">${steps}</div><div><b>${u("stage", s.i + 1, t.stages.length)}: ${esc(tr(s.st.name))}</b></div>
      ${s.owner && !s.last ? `<div class="muted">${u("ballCourt")}: <b>${esc(ownerName(s.owner))}</b></div>` : ""}
      ${c.returned ? `<div class="next" style="background:var(--rl);color:var(--r)">${u("retBox", c.rev || 1)}
        <div class="row" style="margin-top:8px">${s.st.returnPrompt ? `<button class="btn small sec" data-aiR>${u("aiReply")}</button>` : ""}<span class="sp"></span><button class="btn small" data-resub>${u("resubmitted")}</button></div></div>`
        : `<div class="next">→ ${esc(tr(s.st.next))}</div>${s.st.canReturn ? `<button class="btn small danger" data-ret style="margin-bottom:8px">↩ ${u("retLabel")}</button>` : ""}`}`;
    if (s.list.length) h += `<div><b>${u("checklist")}</b></div>` + s.list.map((it, k) =>
      `<div class="chk"><input type="checkbox" data-chk="${k}" ${s.ticks[k] ? "checked" : ""}><div class="sp"><span>${esc(tr(it))}</span>
        <div>${(c.files || []).filter(f => f.stage === s.st.id && f.item == k).map(fileChip).join("")}</div></div>
        <label class="btn small sec" style="margin:0" title="${u("attachDoc")}">📎<input type="file" multiple data-fitem="${k}" style="display:none"></label></div>`).join("");
    h += `<div style="margin:12px 0"><button class="btn" data-share>${u("sendAI")}</button> <button class="btn small sec" data-ai>${u("copyText")}</button>
      <div class="muted">${u("sendAIsub")}</div></div>`;
    if (t.amounts || t.ipc) {
      const f = t.ipc ? [["claimed", u("amtClaimedUs")], ["consultant", u("consultant")], ["pm", u("pm")], ["client", u("client")], ["paid", u("paid")]] : [["claimed", u("claimedAmt")], ["approved", u("approvedAmt")]];
      h += `<div class="amts">` + f.map(([k, n]) => `<label>${n}</label><input inputmode="decimal" data-amt="${k}" value="${esc(c[k] ? money(c[k]) : "")}">`).join("") + `</div>`;
      if (t.ipc && c.claimed) {
        const lv = [["consultant", u("consultant")], ["pm", u("pm")], ["client", u("client")]].filter(([k]) => c[k] !== undefined && c[k] !== "");
        if (lv.length) { const [k, n] = lv[lv.length - 1], d = Number(c.claimed) - Number(c[k]);
          if (d > 0) h += `<div class="badge warn">${u("reduced", n, money(d), (100 * d / c.claimed).toFixed(1))}</div>`; }
        if (c.client && c.paid !== undefined && c.paid !== "" && Number(c.paid) < Number(c.client)) h += ` <div class="badge red">${u("unpaid", money(c.client - c.paid))}</div>`;
      }
    }
    if (c.asbuiltPending) h += `<label class="chk"><input type="checkbox" data-asb><span>${u("asbuiltDone")}</span></label>`;
    const fl = c.files || [];
    h += `<div style="margin-top:12px" class="row"><b class="sp">${u("attachments", fl.length)}</b><label class="btn small sec" style="margin:0">${u("attachFiles")}<input type="file" multiple data-fall style="display:none"></label></div>
      <div>${fl.length ? fl.map(fileChip).join("") : `<span class="muted">${u("filesHint")}</span>`}</div>`;
    h += `<label style="display:block;margin-top:10px">${u("notes")}</label><textarea rows="3" data-notes>${esc(c.notes || "")}</textarea>
      <div class="row" style="margin-top:6px">${s.i > 0 ? `<button class="btn sec" data-back>${u("back")}</button>` : ""}<span class="sp"></span>
      ${!s.last ? `<button class="btn" data-adv>${s.missing ? u("nextMissing") : u("next")}</button>` : ""}</div>
      <div style="margin-top:14px"><b>${u("history")}</b>${(c.hist || []).slice().reverse().map(x => `<div class="hist">${esc(x)}</div>`).join("")}</div>
      <div style="margin-top:14px"><button class="btn small danger" data-del>${u("del")}</button></div>`;
    sheet(h, root => {
      root.querySelectorAll("[data-chk]").forEach(b => b.onchange = () => { (c.checks[s.st.id] = c.checks[s.st.id] || [])[b.dataset.chk] = b.checked; save(); render(); });
      root.querySelectorAll("[data-amt]").forEach(b => b.onchange = () => { c[b.dataset.amt] = b.value.replace(/[^\d.]/g, ""); log(c, b.previousElementSibling.textContent + ": " + money(c[b.dataset.amt])); save(); render(); openCard(id); });
      const n = root.querySelector("[data-notes]"); n.onchange = () => { c.notes = n.value; save(); };
      const ai = root.querySelector("[data-ai]"); if (ai) ai.onclick = () => copy(buildPrompt(c, s));
      root.querySelector("[data-share]").onclick = () => shareAI(c, s);
      const asb = root.querySelector("[data-asb]"); if (asb) asb.onchange = () => { c.asbuiltPending = !asb.checked; log(c, "Added to as-built"); save(); render(); openCard(id); };
      const rt = root.querySelector("[data-ret]"); if (rt) rt.onclick = () => { c.returned = true; c.rev = (c.rev || 0) + 1; c.stageDate = today(); log(c, "↩ Returned with comments (rev " + c.rev + ")"); save(); render(); openCard(id); };
      const rs = root.querySelector("[data-resub]"); if (rs) rs.onclick = () => { c.returned = false; c.stageDate = today(); log(c, "Resubmitted (rev " + c.rev + ")"); save(); render(); openCard(id); };
      const aiR = root.querySelector("[data-aiR]"); if (aiR) aiR.onclick = () => copy(tr(s.st.returnPrompt).replace(/\{title\}/g, c.title));
      const adv = root.querySelector("[data-adv]"); if (adv) adv.onclick = () => move(c, 1);
      const bk = root.querySelector("[data-back]"); if (bk) bk.onclick = () => move(c, -1);
      root.querySelectorAll("[data-fitem]").forEach(b => b.onchange = async () => { await addFiles(c, b.files, s.st.id, Number(b.dataset.fitem)); render(); openCard(id); });
      const fa = root.querySelector("[data-fall]"); fa.onchange = async () => { await addFiles(c, fa.files); render(); openCard(id); };
      root.querySelectorAll("[data-fopen]").forEach(a => a.onclick = () => openFile(a.dataset.fopen));
      root.querySelectorAll("[data-fdel]").forEach(a => a.onclick = async () => { const f = c.files.find(x => x.id === a.dataset.fdel); if (!f || !window.confirm(u("removeQ", f.name))) return; await FS.del(f.id).catch(() => {}); c.files = c.files.filter(x => x !== f); log(c, u("removed", f.name)); save(); render(); openCard(id); });
      root.querySelector("[data-del]").onclick = async () => { if (confirmDel()) { for (const f of c.files || []) await FS.del(f.id).catch(() => {}); db.cards = db.cards.filter(x => x.id !== id); save(); closeSheet(); render(); } };
    });
  }
  function buildPrompt(c, s, task) {
    const t = s.t, nxt = t.stages[s.i + 1];
    const done = s.list.filter((_, k) => s.ticks[k]).map(x => "- " + tr(x));
    const miss = s.list.filter((_, k) => !s.ticks[k]).map(x => "- " + tr(x));
    const files = (c.files || []).map(f => "- " + f.name);
    const FA = L === "fa";
    const job = task || (s.st.prompt ? tr(s.st.prompt).replace(/\{title\}/g, c.title) : (FA ? "این مورد را بررسی کن و دقیق بگو برای رفتن به مرحله‌ی بعد چه چیزی کم است." : "Review this item and tell me exactly what is still needed to move it to the next stage."));
    if (FA) return [
      "به یک کارشناس قرارداد در پروژه‌ی ساختمانی کمک می‌کنی. واضح و کاربردی به فارسی جواب بده.",
      "", "مشخصات مورد", `- مسیر: ${tr(t.name)}`, `- عنوان: ${c.title}`,
      c.ref ? `- شماره: ${c.ref}` : "", c.disc ? `- رشته: ${c.disc}` : "", c.desc ? `- شرح: ${c.desc}` : "", c.loc ? `- محل: ${c.loc}` : "", c.date ? `- تاریخ: ${c.date}` : "",
      c.claimed ? `- مبلغ ادعا: ${c.claimed}` : "", c.approved ? `- مبلغ تأییدشده: ${c.approved}` : "", c.consultant ? `- مبلغ مشاور: ${c.consultant}` : "", c.pm ? `- مبلغ مدیر طرح: ${c.pm}` : "", c.client ? `- مبلغ کارفرما: ${c.client}` : "", c.paid ? `- پرداخت‌شده: ${c.paid}` : "",
      `- مرحله‌ی فعلی: ${s.label} (مرحله ${s.i + 1} از ${t.stages.length})`, nxt ? `- مرحله‌ی بعد: ${tr(nxt.name)}` : "",
      c.returned ? `- وضعیت: با نظر مشاور برگشت خورده (بازنگری ${c.rev || 1})` : "", c.notes ? `- یادداشت: ${c.notes}` : "",
      "", "مدارک آماده", done.length ? done.join("\n") : "- هنوز هیچ",
      "", "مدارک ناقص", miss.length ? miss.join("\n") : "- ندارد",
      "", "فایل‌های پیوست", files.length ? files.join("\n") : "- ندارد",
      "", "کار مورد نیاز", job,
      "", "خروجی", "نتیجه را آماده‌ی استفاده بده (جدول، نامه یا چک‌لیست). بعد حداکثر ۵ مورد اطلاعات ناقص یا ریسک را بنویس."
    ].filter(x => x !== "").join("\n").replace(/\n(?=(مشخصات مورد|مدارک آماده|مدارک ناقص|فایل‌های پیوست|کار مورد نیاز|خروجی)\n)/g, "\n\n");
    return [
      "You are helping a contract administrator on a construction project. Answer in clear, practical English.",
      "", "ITEM", `- Track: ${tr(t.name)}`, `- Title: ${c.title}`,
      c.ref ? `- Reference: ${c.ref}` : "", c.disc ? `- Discipline: ${c.disc}` : "", c.desc ? `- Description: ${c.desc}` : "",
      c.loc ? `- Location: ${c.loc}` : "", c.date ? `- Date: ${c.date}` : "",
      c.claimed ? `- Claimed amount: ${c.claimed}` : "", c.approved ? `- Approved amount: ${c.approved}` : "",
      c.consultant ? `- Consultant amount: ${c.consultant}` : "", c.pm ? `- Project manager amount: ${c.pm}` : "", c.client ? `- Client amount: ${c.client}` : "", c.paid ? `- Paid: ${c.paid}` : "",
      `- Current stage: ${s.label} (stage ${s.i + 1} of ${t.stages.length})`, nxt ? `- Next stage: ${tr(nxt.name)}` : "",
      c.returned ? `- Status: returned by the consultant with comments (revision ${c.rev || 1})` : "",
      c.notes ? `- Notes: ${c.notes}` : "",
      "", "DOCUMENTS READY", done.length ? done.join("\n") : "- none yet",
      "", "DOCUMENTS MISSING", miss.length ? miss.join("\n") : "- none",
      "", "ATTACHED FILES", files.length ? files.join("\n") : "- none",
      "", "TASK", job,
      "", "OUTPUT", "Give the result ready to use (table, letter or checklist). Then list any missing information or risks in max 5 bullets."
    ].filter(x => x !== "").join("\n").replace(/\n(?=[A-Z ]+\n)/g, "\n\n");
  }
  async function shareAI(c, s) {
    const text = buildPrompt(c, s, c.returned && s.st.returnPrompt ? tr(s.st.returnPrompt).replace(/\{title\}/g, c.title) : undefined);
    const files = [];
    for (const f of c.files || []) { const b = await FS.get(f.id).catch(() => null); if (b) files.push(new File([b], f.name, { type: f.type || b.type || "application/octet-stream" })); }
    try {
      if (navigator.share && (!files.length || (navigator.canShare && navigator.canShare({ files })))) { await navigator.share(files.length ? { text, files } : { text }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    copy(text); if (files.length) toast(u("tNoShareFiles"));
  }
  function confirmDel() { return window.confirm(u("delConfirm")); }
  function log(c, t) { (c.hist = c.hist || []).push(today() + " · " + t); }
  function move(c, d) {
    const t = track(c.track), i = stageIdx(c) + d; if (i < 0 || i >= t.stages.length) return;
    c.stage = t.stages[i].id; c.stageDate = today(); c.returned = false; log(c, "→ " + tr(t.stages[i].name)); save(); render(); openCard(c.id);
  }
  function copy(txt) {
    const done = () => toast(u("tCopied"));
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, () => fallback()); else fallback();
    function fallback() { const a = document.createElement("textarea"); a.value = txt; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); done(); } catch (e) { prompt(u("copyThis"), txt); } a.remove(); }
  }

  // ---------- new card ----------
  function newCard(tid) {
    const t = track(tid);
    let h = `<div class="row"><h3 class="sp" style="margin:0">${u("newT", esc(tr(t.name)))}</h3><button class="btn small sec" data-close>${u("close")}</button></div>
      <label>${u("title")}</label><input data-f="title" placeholder="${esc(u(t.id === "var" ? "phVar" : t.id === "mos" ? "phMos" : t.id === "ipc" ? "phIpc" : "phExec"))}">
      <label>${u("refOpt")}</label><input data-f="ref" placeholder="${u("refPh")}">
      <label>${u("descOpt")}</label><textarea rows="2" data-f="desc" placeholder="${u("descPh")}"></textarea>
      <div class="row"><div class="sp"><label>${u("date")}</label><input type="date" data-f="date" value="${today()}"></div><div class="sp"><label>${u("locOpt")}</label><input data-f="loc" placeholder="${u("locPh")}"></div></div>
      <label>${u("filesOpt")}</label><input type="file" multiple data-f="files">`;
    if (t.disciplineField) h += `<div class="row"><div class="sp"><label>${u("discipline")}</label><select data-f="disc">${discs().map(d => `<option>${esc(d)}</option>`).join("")}</select></div>
      <div class="sp"><label>${u("preparedBy")}</label><input data-f="resp" placeholder="${u("name")}" value="${esc(db.lastResp || "")}"></div></div>`;
    if (t.askExtraWork) h += `<label class="chk"><input type="checkbox" data-f="extra"><span>${u("extraWork")}</span></label>`;
    h += `<div class="row" style="margin-top:10px"><span class="sp"></span><button class="btn" data-ok>${u("add")}</button></div><div class="muted" data-err style="color:var(--r)"></div>`;
    sheet(h, root => {
      root.querySelector("[data-ok]").onclick = async () => {
        const g = k => root.querySelector(`[data-f="${k}"]`);
        const title = g("title").value.trim(); if (!title) { root.querySelector("[data-err]").textContent = u("needTitle"); return; }
        const c = mk(tid, title, g("ref").value.trim());
        c.desc = g("desc").value.trim(); c.date = g("date").value; c.loc = g("loc").value.trim();
        if (g("disc")) { c.disc = g("disc").value; c.resp = g("resp").value.trim(); db.lastResp = c.resp; }
        if (t.askExtraWork && g("extra").checked) {
          const v = mk("var", u("extraPrefix") + title, c.ref); v.linkedFrom = c.id; v.asbuiltPending = true; c.hasVariation = v.id; v.desc = c.desc; v.loc = c.loc; v.date = c.date;
          log(v, u("createdFromReport")); toast(u("varCreated"));
        }
        save(); const fl = g("files").files; if (fl.length) await addFiles(c, fl); closeSheet(); render();
      };
    });
  }
  function mk(tid, title, ref) {
    const t = track(tid), c = { id: "c" + (db.seq++), track: tid, title, ref, stage: t.stages[0].id, stageDate: today(), checks: {}, hist: [] };
    log(c, u("created")); db.cards.push(c); return c;
  }

  // ---------- settings ----------
  function settings() {
    const h = `<div class="row"><h3 class="sp" style="margin:0">${u("settings")}</h3><button class="btn small sec" data-close>${u("close")}</button></div>
      <p class="muted">${u("dataNote")}</p>
      <div class="row"><button class="btn" data-exp>${u("dl")}</button><label class="btn sec" style="margin:0">${u("restore")}<input type="file" accept=".json" data-imp style="display:none"></label></div>
      <label style="display:block;margin-top:14px">${u("language")}</label><select data-lang><option value="en" ${L === "en" ? "selected" : ""}>English</option><option value="fa" ${L === "fa" ? "selected" : ""}>فارسی</option></select>
      <label style="display:block;margin-top:14px">${u("discLines")}</label><textarea rows="5" data-discs>${esc(discs().join("\n"))}</textarea>
      <button class="btn small" data-savediscs>${u("saveDisc")}</button>
      <p class="muted" style="margin-top:14px">${u("cfgNote")}</p>
      <p class="muted">Contract Compass v1 · by Omid Eghbali</p>`;
    sheet(h, root => {
      root.querySelector("[data-lang]").onchange = e => { setLang(e.target.value); settings(); };
      root.querySelector("[data-savediscs]").onclick = () => { db.disciplines = root.querySelector("[data-discs]").value.split("\n").map(x => x.trim()).filter(Boolean); save(); toast(u("tDiscSaved")); render(); };
      root.querySelector("[data-exp]").onclick = async () => {
        const out = JSON.parse(JSON.stringify(db)); out.fileData = {};
        for (const c of db.cards) for (const f of c.files || []) { const b = await FS.get(f.id).catch(() => null); if (b) out.fileData[f.id] = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }); }
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: "application/json" }));
        a.download = "contract-compass-backup-" + today() + ".json"; a.click();
      };
      root.querySelector("[data-imp]").onchange = e => {
        const f = e.target.files[0]; if (!f) return; const r = new FileReader();
        r.onload = async () => { try { const d = JSON.parse(r.result); if (!d.cards) throw 0; const fd = d.fileData || {}; delete d.fileData;
          for (const k in fd) { const blob = await (await fetch(fd[k])).blob(); await FS.put(k, blob); } db = d; save(); closeSheet(); render(); toast(u("tRestored")); } catch (x) { toast(u("tBadBackup")); } };
        r.readAsText(f);
      };
    });
  }

  // ---------- sheet helpers ----------
  function sheet(html, bind) {
    closeSheet(); const m = document.createElement("div"); m.className = "modal"; m.id = "modal";
    m.innerHTML = `<div class="sheet">${html}</div>`; document.body.appendChild(m);
    m.onclick = e => { if (e.target === m || e.target.hasAttribute("data-close")) closeSheet(); };
    bind(m);
  }
  function closeSheet() { const m = $("#modal"); if (m) m.remove(); }

  // ---------- events ----------
  document.addEventListener("click", e => {
    if (e.target.closest(".modal")) return;
    const v = e.target.closest("[data-v]"); const o = e.target.closest("[data-open]");
    if (o) { openCard(o.dataset.open); return; }
    if (v) { view = v.dataset.v; render(); window.scrollTo(0, 0); }
  });
  document.addEventListener("change", e => { if (e.target.matches("[data-dfilter]")) { discFilter = e.target.value; render(); } });
  $("#fab").onclick = () => newCard(view);
  $("#setBtn").onclick = settings;
  function setLang(l) { L = l; db.lang = l; save(); applyLang(); render(); }
  const lb = $("#langBtn"); if (lb) lb.onclick = () => { closeSheet(); setLang(L === "fa" ? "en" : "fa"); };
  applyLang();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  render();
})();
