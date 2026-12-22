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
    // ---- v2 ----
    reports: ["📊 Reports", "📊 گزارش"], materials: ["⚖️ Material balance", "⚖️ بالانس متریال"],
    rmBtn: ["✕ Removed / merged", "✕ حذف / ادغام"], rmQ: ["Removed or merged?", "حذف شد یا ادغام؟"], rmRemoved: ["Removed", "حذف‌شده"], rmMerged: ["Merged", "ادغام‌شده"],
    rmReason: ["Reason (who / why)", "دلیل (چه کسی / چرا)"], rmInto: ["Merged into", "ادغام در"], rmNone: ["— none —", "— هیچ —"], rmUndo: ["Undo (reopen)", "برگرداندن (باز کردن)"], rmSave: ["Save", "ذخیره"],
    rmBy: ["{0}: {1}", "{0}: {1}"], mergedInto: ["→ merged into: {0}", "← ادغام در: {0}"],
    wo: ["Work order", "دستور کار"], woNone: ["— no work order —", "— بدون دستور کار —"], linkedItems: ["Linked items", "موارد لینک‌شده"], notIncluded: ["⚠️ Not yet in a site report or measurement record", "⚠️ هنوز در صورت‌جلسه یا صورت‌مجلس نیامده"],
    tempNoFinal: ["Temp. not in a final", "موقت بدون قطعی"], kind: ["Type", "نوع"], kTemp: ["Temporary", "موقت"], kFinal: ["Final", "قطعی"], inFinal: ["Goes into final record", "داخل صورت‌مجلس قطعی"], finalNone: ["— not yet —", "— هنوز نه —"],
    tempsIn: ["Temporary records in this final ({0})", "صورت‌مجلس‌های موقت داخل این قطعی ({0})"], copyList: ["📋 Copy final list", "📋 کپی لیست قطعی"], noFinal: ["⚠️ Not yet in a final record", "⚠️ هنوز در صورت‌مجلس قطعی نیست"],
    makeSmaj: ["📐 Create measurement record from this report", "📐 ساخت صورت‌مجلس از این صورت‌جلسه"], smajMade: ["Measurement record created", "صورت‌مجلس ساخته شد"], smajLinks: ["Measurement records: {0}", "صورت‌مجلس‌ها: {0}"],
    material: ["Material", "متریال"], matNone: ["— no material —", "— بدون متریال —"], qty: ["Quantity", "مقدار"], rate: ["Unit rate", "فی (قیمت واحد)"], floorK: ["Floor coefficient", "ضریب طبقات"], amount: ["Amount", "مبلغ"],
    floorHint: ["Quantity × rate × floor coefficient (1 = no coefficient)", "مقدار × فی × ضریب طبقات (۱ = بدون ضریب)"],
    adj: ["Price adjustment", "تعدیل"], i0: ["Base index", "شاخص پایه"], in: ["Current index", "شاخص دوره"], kCoef: ["Coefficient", "ضریب"], period: ["Period", "دوره"], baseAmt: ["Base amount", "مبلغ مبنا"],
    adjRes: ["Adjustment: {0} ({1}) → total {2}", "تعدیل: {0} ({1}) ← جمع {2}"], adjDir: ["direct +", "مستقیم +"], adjInv: ["inverse −", "معکوس −"], adjFormula: ["Formula: amount × (current − base) ÷ base × coefficient", "فرمول: مبلغ × (شاخص دوره − شاخص پایه) ÷ شاخص پایه × ضریب"],
    items: ["Items", "آیتم‌ها"], addRow: ["+ Row", "+ ردیف"], desc: ["Description", "شرح"], unit: ["Unit", "واحد"], estTotal: ["Estimate total: {0}", "جمع برآورد: {0}"],
    reqDocs: ["Documents requested by the consultant", "مدارک خواسته‌شده توسط مشاور"], reqQ: ["Which documents did the consultant ask for? (one per line, optional)", "مشاور چه مدارکی خواسته؟ (هر خط یکی، اختیاری)"],
    rTitle: ["Reports", "گزارش‌ها"], rOpen: ["Open", "باز"], rDone: ["Done", "تمام"], rRemoved: ["Removed/merged", "حذف/ادغام"], rRed: ["Red", "قرمز"], rWhy: ["Why red", "چرا قرمز"],
    whyStale: ["waiting > {0} days", "بیش از {0} روز انتظار"], whyRet: ["returned with comments", "برگشت با نظر"], byStage: ["By stage", "به تفکیک مرحله"],
    smajTable: ["Measurement records by discipline", "صورت‌مجلس‌ها به تفکیک رشته"], woOpen: ["Work orders not yet in a record: {0}", "دستور کارهای بدون صورت‌جلسه/صورت‌مجلس: {0}"],
    varAmt: ["New rates – claimed {0} · approved {1}", "قیمت جدید – ادعا {0} · تأیید {1}"],
    matTitle: ["Material balance", "بالانس متریال"], matSub: ["Received is the sum of “Materials on site” items; installed is the sum of final measurement records. Enter what was issued to / returned by subcontractors.", "دریافتی = جمع کارت‌های «ورود کالا»؛ نصب‌شده = جمع صورت‌مجلس‌های قطعی. تحویل به پیمانکار جزء و برگشتی را وارد کن."],
    matName: ["Material name", "نام متریال"], received: ["Received", "دریافتی"], issued: ["Issued to subcontractor", "تحویل به پیمانکار جزء"], returnedQ: ["Returned", "برگشتی"], installed: ["Installed", "نصب‌شده"],
    allowW: ["Allowed wastage %", "درصد پرت مجاز"], stock: ["Our stock", "موجودی ما"], waste: ["Wastage", "پرت"], ok: ["✓ Acceptable", "✓ قابل قبول"], notOk: ["✗ Over the limit", "✗ بیش از حد مجاز"],
    matAdd: ["Add material", "افزودن متریال"], matRecord: ["📋 Copy balance record", "📋 کپی صورت‌مجلس بالانس"], matDel: ["Delete material", "حذف متریال"], noMat: ["No materials yet. Press + to add one (e.g. Cable 4×16 mm², m).", "هنوز متریالی نیست. + را بزن (مثلاً کابل ۴×۱۶، متر)."],
    wqc: ["QC after execution", "QC بعد از اجرا"], wqcNone: ["Not inspected yet", "هنوز بازرسی نشده"], wqcOk: ["Approved", "تأیید شد"], wqcNo: ["Rejected – needs rework", "رد شد – نیاز به اصلاح"],
    wqcRef: ["QC report no.", "شماره گزارش QC"], wqcMiss: ["⚠️ No QC after execution", "⚠️ QC بعد از اجرا ندارد"], wqcBad: ["✗ QC rejected – rework before claiming", "✗ QC رد شده – قبل از ادعا اصلاح شود"], wqcGood: ["✓ QC after execution approved", "✓ QC بعد از اجرا تأیید شد"],
    wqcFrom: ["QC is taken from the linked site work report. Choose here only to change it.", "QC از صورت‌جلسه اجرایی مرتبط خوانده شده. فقط برای تغییر، اینجا انتخاب کن."], wqcHint: ["Attach the QC report with 📎 in the checklist.", "گزارش QC را با 📎 در چک‌لیست پیوست کن."],
    rBoth: ["Tables + charts", "جدول + نمودار"], rTab: ["Tables", "جدول"], rCh: ["Charts", "نمودار"], rAll: ["All items", "همه‌ی کارت‌ها"], rWait: ["Open", "باز"],
    rIpc: ["Payment applications: claimed / certified", "صورت‌وضعیت‌ها: ادعا / تأیید"], rClaim: ["Claimed", "ادعا"], rCert: ["Certified (latest)", "تأیید (آخرین)"], rDiff: ["Difference", "اختلاف"], rNoData: ["No items yet. Add items and the tables and charts fill in by themselves.", "هنوز کارتی نیست. کارت اضافه کن تا جدول‌ها و نمودارها خودکار پر شوند."],
    project: ["📁 Project", "📁 پروژه"], pTitle: ["Project & contract", "پروژه و قرارداد"], pName: ["Project name", "نام پروژه"],
    pTerms: ["Key contract terms", "شرایط کلیدی قرارداد"], timeBar: ["Notice time bar (days)", "مهلت اعلام (روز)"], retention: ["Retention %", "درصد حسن انجام کار"],
    mosPct: ["Materials on site %", "درصد مصالح پای کار"], ohp: ["Overheads & profit %", "بالاسری و سود %"], labour: ["Labour rate / man-hour", "نرخ نفر-ساعت"],
    adjKp: ["Price adjustment coefficient", "ضریب تعدیل"], wasteP: ["Allowed wastage %", "درصد پرت مجاز"], pNotes: ["Other key clauses (clause no. + short note)", "بندهای مهم دیگر (شماره بند + توضیح کوتاه)"],
    pFiles: ["Contract documents", "مدارک قرارداد"], prices: ["Price list", "فهرست‌بها"], item: ["Item", "ردیف"], matRate: ["Material rate", "فی مصالح"],
    invoices: ["Invoices", "فاکتورها"], invNo: ["Invoice no.", "شماره فاکتور"], supplier: ["Supplier", "تأمین‌کننده"], linked: ["Linked item", "کارت مرتبط"],
    noRows: ["No rows yet.", "هنوز ردیفی نیست."], files: ["Files", "فایل‌ها"],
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

  function newProject() { return { name: "", terms: {}, prices: [], invoices: [], files: [], checks: {}, hist: [] }; }
  function load() {
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.cards) { d.mat = d.mat || []; d.project = d.project || newProject(); return d; } } catch (e) {}
    return { cards: [], seq: 1, mat: [], project: newProject() };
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
    const last = i === t.stages.length - 1 || !!c.closed;
    const age = days(c.stageDate);
    const stale = !last && age > C.staleDays;
    const owner = c.closed ? "" : c.returned ? "us" : (st.owner || "");
    const label = c.closed ? u(c.closed.type === "merged" ? "rmMerged" : "rmRemoved") : c.returned ? u("retLabel") : (t.smaj ? (c.kind === "final" ? u("kFinal") : u("kTemp")) + " · " : "") + tr(st.name);
    const nextTxt = c.closed ? (c.closed.reason || "") : c.returned ? u("retNext") : tr(st.next);
    return { t, i, st, list, ticks, missing, last, age, stale, owner, label, nextTxt };
  }

  // ---------- rendering ----------
  function render() {
    $("#nav").innerHTML = [`<button data-v="home" class="${view === "home" ? "on" : ""}">${u("overview")}</button>`]
      .concat(C.tracks.map(t => `<button data-v="${t.id}" class="${view === t.id ? "on" : ""}">${t.icon} ${esc(tr(t.name))}</button>`))
      .concat([`<button data-v="proj" class="${view === "proj" ? "on" : ""}">${u("project")}</button>`, `<button data-v="mat" class="${view === "mat" ? "on" : ""}">${u("materials")}</button>`, `<button data-v="rep" class="${view === "rep" ? "on" : ""}">${u("reports")}</button>`]).join("");
    $("#fab").style.display = (view === "home" || view === "rep" || view === "proj") ? "none" : "block";
    $("#main").innerHTML = view === "home" ? homeHTML() : view === "rep" ? reportsHTML() : view === "mat" ? matHTML() : view === "proj" ? projHTML() : trackHTML(track(view));
    if (view === "mat") bindMat(); if (view === "proj") bindProj();
    if (view === "rep") document.querySelectorAll("[data-rep]").forEach(b => b.onclick = () => { repMode = b.dataset.rep; render(); });
  }

  // ---------- v2 helpers ----------
  const num = v => Number(String(v ?? "").replace(/[^\d.\-]/g, "")) || 0;
  const cardsOf = tid => db.cards.filter(c => c.track === tid);
  const byId = id => db.cards.find(x => x.id === id);
  const smajAmt = c => num(c.qty) * num(c.rate) * (c.floorK === undefined || c.floorK === "" ? 1 : num(c.floorK));
  const estTotal = c => (c.rows || []).reduce((a, r) => a + num(r.q) * num(r.r), 0);
  function adjCalc(c) {
    const a = c.adj || {}, base = c.track === "est" ? estTotal(c) : num(c.approved) || num(c.claimed);
    const i0 = num(a.i0), i1 = num(a.in), k = a.k === undefined || a.k === "" ? (num((db.project.terms || {}).adjK) || C.adjustK) : num(a.k);
    if (!base || !i0 || !i1) return null;
    const v = base * (i1 - i0) / i0 * k; return { base, v, total: base + v };
  }
  // material balance numbers for one material row
  function matCalc(m) {
    const rec = cardsOf("mos").filter(c => c.mat === m.id).reduce((a, c) => a + num(c.qty), 0) + num(m.recX);
    const inst = cardsOf("smaj").filter(c => c.mat === m.id && c.kind === "final" && !c.closed).reduce((a, c) => a + num(c.qty), 0) + num(m.instX);
    const iss = num(m.issued), ret = num(m.ret), net = iss - ret, waste = net - inst;
    const wp = inst ? 100 * waste / inst : 0, ok = wp <= num(m.allow);
    return { rec, inst, iss, ret, stock: rec - iss + ret, waste, wp, ok };
  }
  // QC of the executed work: own value, otherwise the value of the linked site work report
  const wqcOf = c => c.wqc || (c.linkedFrom && (byId(c.linkedFrom) || {}).wqc) || "";
  const wqcDue = c => track(c.track).workQC && !c.closed && stageIdx(c) > 0;
  const wqcLine = c => { const q = wqcOf(c); if (q === "ok") return `<div class="muted">${u("wqcGood")}</div>`; if (q === "no") return `<div class="muted" style="color:var(--r)">${u("wqcBad")}</div>`; return wqcDue(c) ? `<div class="muted" style="color:var(--r)">${u("wqcMiss")}</div>` : ""; };
  function redWhy(c) { const s = cardState(c), w = []; if (s.stale) w.push(u("whyStale", C.staleDays)); if (c.returned) w.push(u("whyRet")); return w; }

  let repMode = "both";
  const barRow = (label, n, mx, txt, col) => `<div class="bar"><span class="bl">${label}</span><span class="bt"><span style="width:${mx ? 100 * n / mx : 0}%${col ? ";background:" + col : ""}"></span></span><b>${txt ?? n}</b></div>`;
  function donut(parts) { const tot = parts.reduce((a, p) => a + p.n, 0) || 1, R = 42, P = 2 * Math.PI * R; let off = 0;
    return `<div class="row" style="gap:16px"><svg viewBox="0 0 110 110" width="120" height="120" role="img" style="flex:0 0 auto"><g transform="rotate(-90 55 55)">` + parts.filter(p => p.n).map(p => { const l = P * p.n / tot, x = `<circle cx="55" cy="55" r="${R}" fill="none" stroke="${p.c}" stroke-width="16" stroke-dasharray="${l} ${P - l}" stroke-dashoffset="${-off}"/>`; off += l; return x; }).join("") +
      `</g><text x="55" y="61" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor">${parts.reduce((a, p) => a + p.n, 0)}</text></svg><div>` + parts.map(p => `<div><span style="display:inline-block;width:11px;height:11px;border-radius:3px;background:${p.c};margin-inline-end:7px"></span>${p.t}: <b>${p.n}</b></div>`).join("") + `</div></div>`; }
  function reportsHTML() {
    const T = repMode !== "charts", G = repMode !== "tables", R = "var(--r)", GR = "var(--g2)", AM = "var(--a)";
    let h = `<div class="card"><h3>${u("rTitle")}</h3><div class="muted">${new Date().toLocaleDateString()}</div><div class="row" style="margin-top:8px;gap:6px">` +
      [["both", "rBoth"], ["tables", "rTab"], ["charts", "rCh"]].map(([k, n]) => `<button class="btn small ${repMode === k ? "" : "sec"}" data-rep="${k}">${u(n)}</button>`).join("") + `</div></div>`;
    if (!db.cards.length) return h + `<div class="empty">${u("rNoData")}</div>`;
    const live = db.cards.filter(c => !c.closed).map(c => ({ c, s: cardState(c) })), isRed = x => !x.s.last && (x.s.stale || x.c.returned);
    if (G) h += `<div class="card"><b>${u("rAll")}</b>` + donut([{ t: u("rDone"), n: live.filter(x => x.s.last).length, c: GR }, { t: u("rWait"), n: live.filter(x => !x.s.last && !isRed(x)).length, c: AM }, { t: u("rRed"), n: live.filter(isRed).length, c: R }]) + `</div>`;
    // KPI table per track
    if (T) h += `<div class="card" style="overflow-x:auto"><table class="sum"><tr><th></th><th>${u("total")}</th><th>${u("rOpen")}</th><th>${u("rDone")}</th><th>${u("rRemoved")}</th><th>${u("rRed")}</th></tr>` +
      C.tracks.map(t => { const cs = cardsOf(t.id), st = cs.map(c => ({ c, s: cardState(c) }));
        return `<tr><td>${t.icon} ${esc(tr(t.name))}</td><td><b>${cs.length}</b></td><td>${st.filter(x => !x.s.last).length}</td><td>${st.filter(x => x.s.last && !x.c.closed).length}</td><td>${cs.filter(c => c.closed).length}</td><td class="r">${st.filter(isRed).length}</td></tr>`; }).join("") + `</table></div>`;
    // red items + why
    const red = db.cards.filter(c => !cardState(c).last && redWhy(c).length);
    if (red.length) h += `<div class="card"><b>${u("rWhy")}</b>` + red.map(c => `<div class="chk" data-open="${c.id}"><div class="sp"><b>${esc(c.title)}</b><div class="muted">${track(c.track).icon} ${redWhy(c).join(" · ")}</div></div></div>`).join("") + `</div>`;
    // payment applications: claimed vs the latest certified amount
    const ip = cardsOf("ipc").filter(c => !c.closed && num(c.claimed)).map(c => ({ c, a: num(c.claimed), b: num(c.client) || num(c.pm) || num(c.consultant) }));
    if (ip.length) { const mx = Math.max(...ip.map(x => Math.max(x.a, x.b)));
      h += `<div class="card" style="overflow-x:auto"><b>${u("rIpc")}</b>`;
      if (G) h += ip.map(x => `<div style="margin-top:8px">${esc(x.c.title)}</div>` + barRow(u("rClaim"), x.a, mx, short(x.a), GR) + barRow(u("rCert"), x.b, mx, x.b ? short(x.b) : "–", AM)).join("");
      if (T) h += `<table class="sum"><tr><th></th><th>${u("rClaim")}</th><th>${u("rCert")}</th><th>${u("rDiff")}</th></tr>` + ip.map(x => `<tr><td style="white-space:normal;min-width:90px">${esc(x.c.title)}</td><td>${money(x.a)}</td><td>${x.b ? money(x.b) : "–"}</td><td class="r">${x.b ? money(x.b - x.a) : "–"}</td></tr>`).join("") + `</table>`;
      h += `</div>`; }
    // QC of the executed work
    const qt = C.tracks.filter(t => t.workQC).map(t => { const cs = cardsOf(t.id).filter(c => !c.closed); return { t, cs, ok: cs.filter(c => wqcOf(c) === "ok").length, no: cs.filter(c => wqcOf(c) === "no").length }; }).filter(x => x.cs.length);
    if (qt.length) { const miss = [...new Set(qt.flatMap(x => x.cs.filter(c => wqcDue(c) && wqcOf(c) !== "ok")))];
      h += `<div class="card" style="overflow-x:auto"><b>${u("wqc")}</b>`;
      if (G) h += qt.map(x => `<div style="margin-top:8px">${x.t.icon} ${esc(tr(x.t.name))}</div>` + barRow(u("wqcOk"), x.ok, x.cs.length, null, GR) + barRow(u("wqcNone"), x.cs.length - x.ok - x.no, x.cs.length, null, AM) + barRow(u("wqcNo"), x.no, x.cs.length, null, R)).join("");
      if (T) h += `<table class="sum"><tr><th></th><th>${u("wqcOk")}</th><th>${u("wqcNone")}</th><th>${u("wqcNo")}</th></tr>` + qt.map(x => `<tr><td>${x.t.icon} ${esc(tr(x.t.name))}</td><td>${x.ok}</td><td>${x.cs.length - x.ok - x.no}</td><td class="r">${x.no}</td></tr>`).join("") + `</table>`;
      h += miss.map(c => `<div class="chk" data-open="${c.id}"><div class="sp">${track(c.track).icon} ${esc(c.title)}${wqcLine(c)}</div></div>`).join("") + `</div>`; }
    // cards by stage per track: chart and table
    C.tracks.forEach(t => { const cs = cardsOf(t.id).filter(c => !c.closed); if (!cs.length) return; const ns = t.stages.map(s => cs.filter(c => c.stage === s.id).length), mx = Math.max(1, ...ns);
      h += `<div class="card" style="overflow-x:auto"><b>${t.icon} ${esc(tr(t.name))} – ${u("byStage")}</b>` + (G ? t.stages.map((s, k) => barRow(esc(tr(s.name)), ns[k], mx)).join("") : "") +
        (repMode === "tables" ? `<table class="sum"><tr>${t.stages.map(s => `<th>${esc(tr(s.name))}</th>`).join("")}</tr><tr>${ns.map(n => `<td>${n}</td>`).join("")}</tr></table>` : "") + `</div>`; });
    // measurement records temp vs final by discipline
    const sm = cardsOf("smaj").filter(c => !c.closed);
    if (sm.length) { const ds = [...new Set(sm.map(c => c.disc || "—"))].map(d => { const x = sm.filter(c => (c.disc || "—") === d), tm = x.filter(c => c.kind !== "final"); return { d, t: tm.length, n: tm.filter(c => !c.parent).length, f: x.length - tm.length }; }), mx = Math.max(...ds.map(x => Math.max(x.t, x.f)));
      h += `<div class="card" style="overflow-x:auto"><b>${u("smajTable")}</b>`;
      if (G) h += ds.map(x => `<div style="margin-top:8px">${esc(x.d)}</div>` + barRow(u("kTemp"), x.t, mx, null, AM) + barRow(u("kFinal"), x.f, mx, null, GR)).join("");
      if (T) h += `<table class="sum"><tr><th></th><th>${u("kTemp")}</th><th>${u("tempNoFinal")}</th><th>${u("kFinal")}</th></tr>` + ds.map(x => `<tr><td>${esc(x.d)}</td><td>${x.t}</td><td class="r">${x.n}</td><td>${x.f}</td></tr>`).join("") + `</table>`;
      h += `</div>`; }
    const wos = cardsOf("wo").filter(c => !c.closed && !woLinked(c).length);
    if (cardsOf("wo").length) h += `<div class="card"><b>${u("woOpen", wos.length)}</b>${wos.map(c => `<div class="chk" data-open="${c.id}"><div class="sp">${esc(c.title)}</div></div>`).join("")}</div>`;
    const vs = cardsOf("var").filter(c => !c.closed);
    if (vs.length) { const va = vs.reduce((a, c) => a + num(c.claimed), 0), vb = vs.reduce((a, c) => a + num(c.approved), 0);
      h += `<div class="card"><b>${u("varAmt", short(va), short(vb))}</b>${G && va ? barRow(u("rClaim"), va, Math.max(va, vb), short(va), GR) + barRow(u("approvedAmt"), vb, Math.max(va, vb), short(vb), AM) : ""}</div>`; }
    return h;
  }
  const woLinked = w => db.cards.filter(c => c.wo === w.id);

  function projHTML() {
    const P = db.project, T = P.terms || {};
    const tf = [["timeBar", "timeBar"], ["retention", "retention"], ["mosPct", "mosPct"], ["ohp", "ohp"], ["labour", "labour"], ["adjK", "adjKp"], ["waste", "wasteP"]];
    let h = `<div class="card"><h3>${u("pTitle")}</h3><label>${u("pName")}</label><input data-pn value="${esc(P.name || "")}"></div>`;
    h += `<div class="card"><b>${u("pTerms")}</b><div class="amts">` + tf.map(([k, l]) => `<label>${u(l)}</label><input inputmode="decimal" data-pt="${k}" value="${esc(T[k] || "")}">`).join("") + `</div>
      <label>${u("pNotes")}</label><textarea rows="4" data-pt="notes">${esc(T.notes || "")}</textarea>
      <div class="row" style="margin-top:6px"><b class="sp">${u("pFiles")} (${(P.files || []).length})</b><label class="btn small sec" style="margin:0">${u("attachFiles")}<input type="file" multiple data-pf style="display:none"></label></div>
      <div>${(P.files || []).map(fileChip).join("") || `<span class="muted">${u("filesHint")}</span>`}</div></div>`;
    const pr = P.prices || [];
    h += `<div class="card"><b>${u("prices")} (${pr.length})</b><div style="overflow-x:auto"><table class="sum est"><tr><th>${u("item")}</th><th>${u("desc")}</th><th>${u("unit")}</th><th>${u("rate")}</th><th>${u("matRate")}</th><th></th></tr>` +
      pr.map((r, k) => `<tr>${["i", "d", "u", "r", "m"].map(f => `<td><input data-pr="${k}" data-k="${f}" ${f === "r" || f === "m" ? 'inputmode="decimal"' : ""} value="${esc(r[f] || "")}"></td>`).join("")}<td><a data-prdel="${k}">✕</a></td></tr>`).join("") +
      `</table></div><button class="btn small sec" data-pradd>${u("addRow")}</button></div>`;
    const inv = P.invoices || [];
    const cardOpts = sel => `<option value="">—</option>` + db.cards.filter(c => ["var", "mos", "exec", "wo"].includes(c.track)).map(c => `<option value="${c.id}" ${sel === c.id ? "selected" : ""}>${esc(c.title)}</option>`).join("");
    h += `<div class="card"><b>${u("invoices")} (${inv.length})</b><div style="overflow-x:auto"><table class="sum est"><tr><th>${u("invNo")}</th><th>${u("date")}</th><th>${u("supplier")}</th><th>${u("desc")}</th><th>${u("amount")}</th><th>${u("linked")}</th><th></th></tr>` +
      inv.map((r, k) => `<tr><td><input data-iv="${k}" data-k="n" value="${esc(r.n || "")}"></td><td><input type="date" data-iv="${k}" data-k="date" value="${esc(r.date || "")}"></td><td><input data-iv="${k}" data-k="sup" value="${esc(r.sup || "")}"></td><td><input data-iv="${k}" data-k="d" value="${esc(r.d || "")}"></td><td><input inputmode="decimal" data-iv="${k}" data-k="amt" value="${esc(r.amt || "")}"></td><td><select data-iv="${k}" data-k="card">${cardOpts(r.card)}</select></td><td><a data-ivdel="${k}">✕</a></td></tr>`).join("") +
      `</table></div><div class="row"><button class="btn small sec" data-ivadd>${u("addRow")}</button><span class="sp"></span><b>${u("total")}: ${money(inv.reduce((a, r) => a + num(r.amt), 0))}</b></div></div>`;
    return h;
  }
  function bindProj() {
    const P = db.project, m = $("#main"), re = () => { save(); render(); };
    m.querySelector("[data-pn]").onchange = e => { P.name = e.target.value; save(); };
    m.querySelectorAll("[data-pt]").forEach(i => i.onchange = () => { (P.terms = P.terms || {})[i.dataset.pt] = i.dataset.pt === "notes" ? i.value : i.value.replace(/[^\d.]/g, ""); save(); });
    const pf = m.querySelector("[data-pf]"); pf.onchange = async () => { await addFiles(P, pf.files); render(); };
    m.querySelectorAll("[data-fopen]").forEach(a => a.onclick = () => openFile(a.dataset.fopen));
    m.querySelectorAll("[data-fdel]").forEach(a => a.onclick = async () => { const f = P.files.find(x => x.id === a.dataset.fdel); if (!f || !window.confirm(u("removeQ", f.name))) return; await FS.del(f.id).catch(() => {}); P.files = P.files.filter(x => x !== f); re(); });
    m.querySelectorAll("[data-pr]").forEach(i => i.onchange = () => { P.prices[i.dataset.pr][i.dataset.k] = (i.dataset.k === "r" || i.dataset.k === "m") ? i.value.replace(/[^\d.]/g, "") : i.value; save(); });
    m.querySelectorAll("[data-prdel]").forEach(a => a.onclick = () => { P.prices.splice(Number(a.dataset.prdel), 1); re(); });
    m.querySelector("[data-pradd]").onclick = () => { (P.prices = P.prices || []).push({}); re(); };
    m.querySelectorAll("[data-iv]").forEach(i => i.onchange = () => { P.invoices[i.dataset.iv][i.dataset.k] = i.dataset.k === "amt" ? i.value.replace(/[^\d.]/g, "") : i.value; save(); });
    m.querySelectorAll("[data-ivdel]").forEach(a => a.onclick = () => { P.invoices.splice(Number(a.dataset.ivdel), 1); re(); });
    m.querySelector("[data-ivadd]").onclick = () => { (P.invoices = P.invoices || []).push({ date: today() }); re(); };
  }

  function matHTML() {
    let h = `<div class="card"><h3>${u("matTitle")}</h3><div class="muted">${u("matSub")}</div></div>`;
    if (!db.mat.length) return h + `<div class="empty">${u("noMat")}</div>`;
    return h + db.mat.map(m => { const r = matCalc(m);
      return `<div class="card" data-mat="${m.id}"><div class="row"><b class="sp">${esc(m.name)} <span class="muted">(${esc(m.unit || "")})</span></b>${r.inst ? `<span class="badge ${r.ok ? "" : "red"}">${r.ok ? u("ok") : u("notOk")}</span>` : ""}</div>
        <div class="amts"><label>${u("received")}</label><input value="${money(r.rec)}" disabled>
        <label>${u("issued")}</label><input inputmode="decimal" data-mf="issued" value="${esc(m.issued || "")}">
        <label>${u("returnedQ")}</label><input inputmode="decimal" data-mf="ret" value="${esc(m.ret || "")}">
        <label>${u("installed")}</label><input value="${money(r.inst)}" disabled>
        <label>${u("allowW")}</label><input inputmode="decimal" data-mf="allow" value="${esc(m.allow || "")}"></div>
        <div class="grid3"><div><span class="muted">${u("stock")}</span><b>${money(r.stock)}</b></div><div><span class="muted">${u("waste")}</span><b>${money(r.waste)}</b></div><div><span class="muted">%</span><b>${r.inst ? r.wp.toFixed(1) + "%" : "–"}</b></div></div>
        <div class="row" style="margin-top:8px"><button class="btn small sec" data-mrec>${u("matRecord")}</button><span class="sp"></span><button class="btn small danger" data-mdel>${u("matDel")}</button></div></div>`; }).join("");
  }
  function matText(m) {
    const r = matCalc(m), FA = L === "fa";
    return (FA ? `صورت‌مجلس بالانس متریال – ${m.name} (${m.unit || ""})\n` : `Material balance record – ${m.name} (${m.unit || ""})\n`) +
      [[u("received"), r.rec], [u("issued"), r.iss], [u("returnedQ"), r.ret], [u("installed"), r.inst], [u("stock"), r.stock], [u("waste"), r.waste]].map(([k, v]) => `${k}: ${money(v)}`).join("\n") +
      `\n${u("waste")} %: ${r.inst ? r.wp.toFixed(1) : "–"}% · ${u("allowW")}: ${m.allow || 0}% → ${r.ok ? u("ok") : u("notOk")}\n${u("date")}: ${today()}`;
  }
  function bindMat() {
    document.querySelectorAll("[data-mat]").forEach(el => { const m = db.mat.find(x => x.id === el.dataset.mat);
      el.querySelectorAll("[data-mf]").forEach(i => i.onchange = () => { m[i.dataset.mf] = i.value.replace(/[^\d.]/g, ""); save(); render(); });
      el.querySelector("[data-mrec]").onclick = () => copy(matText(m));
      el.querySelector("[data-mdel]").onclick = () => { if (confirmDel()) { db.mat = db.mat.filter(x => x !== m); save(); render(); } }; });
  }
  function newMat() {
    sheet(`<div class="row"><h3 class="sp" style="margin:0">${u("matAdd")}</h3><button class="btn small sec" data-close>${u("close")}</button></div>
      <label>${u("matName")}</label><input data-f="n"><label>${u("unit")}</label><input data-f="u" placeholder="m / pcs / kg"><label>${u("allowW")}</label><input inputmode="decimal" data-f="a" value="${esc((db.project.terms || {}).waste || "")}">
      <div class="row"><span class="sp"></span><button class="btn" data-ok>${u("add")}</button></div>`, root => {
      root.querySelector("[data-ok]").onclick = () => { const n = root.querySelector("[data-f=n]").value.trim(); if (!n) return;
        db.mat.push({ id: "m" + Date.now(), name: n, unit: root.querySelector("[data-f=u]").value.trim(), allow: root.querySelector("[data-f=a]").value.replace(/[^\d.]/g, "") }); save(); closeSheet(); render(); }; });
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
        <span class="badge ${c.closed ? "grey" : c.returned ? "red" : s.last ? "" : s.stale ? "red" : s.missing ? "warn" : ""}">${esc(s.label)}</span></div>
        ${(c.disc || c.resp || s.owner) ? `<div class="muted">${c.disc ? esc(c.disc) : ""}${c.resp ? " · 👤 " + esc(c.resp) : ""}${s.owner && !s.last ? ` · ${u("ball")}: <b>${esc(ownerName(s.owner))}</b>` : ""}</div>` : ""}
        <div class="prog"><div style="width:${pct}%"></div></div>
        <div class="muted">${s.last ? u("completed") : `→ ${esc(s.nextTxt)}`}${s.missing && !s.last ? u("docsMissing", s.missing) : ""}${s.stale ? u("daysWaiting", s.age) : ""}</div>
        ${c.linkedFrom ? `<div class="muted">${u("fromReport", esc((db.cards.find(x => x.id === c.linkedFrom) || {}).title || ""))}</div>` : ""}
        ${c.closed && c.closed.to ? `<div class="muted">${u("mergedInto", esc((byId(c.closed.to) || {}).title || ""))}</div>` : ""}
        ${t.smaj && c.kind !== "final" && !c.closed ? `<div class="muted">${c.parent ? "🔗 " + u("inFinal") + ": " + esc((byId(c.parent) || {}).title || "") : `<span style="color:var(--r)">${u("noFinal")}</span>`}</div>` : ""}
        ${t.smaj && c.kind === "final" ? `<div class="muted">${u("tempsIn", cardsOf("smaj").filter(x => x.parent === c.id).length)}${c.qty ? " · " + u("amount") + ": " + money(smajAmt(c)) : ""}</div>` : ""}
        ${t.workQC && !c.closed ? wqcLine(c) : ""}
        ${t.id === "wo" && !c.closed ? `<div class="muted">${woLinked(c).length ? u("linkedItems") + ": " + woLinked(c).length : `<span style="color:var(--r)">${u("notIncluded")}</span>`}</div>` : ""}
        ${t.estimate ? `<div class="muted">${u("estTotal", money(estTotal(c)))}</div>` : ""}</div>`;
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
    h += extraHTML(c, s);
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
      <div style="margin-top:14px" class="row">${t.canRemove ? `<button class="btn small sec" data-rm>${c.closed ? u("rmUndo") : u("rmBtn")}</button>` : ""}<span class="sp"></span><button class="btn small danger" data-del>${u("del")}</button></div>`;
    sheet(h, root => {
      bindExtra(root, c, s, id);
      root.querySelectorAll("[data-chk]").forEach(b => b.onchange = () => { (c.checks[s.st.id] = c.checks[s.st.id] || [])[b.dataset.chk] = b.checked; save(); render(); });
      root.querySelectorAll("[data-amt]").forEach(b => b.onchange = () => { c[b.dataset.amt] = b.value.replace(/[^\d.]/g, ""); log(c, b.previousElementSibling.textContent + ": " + money(c[b.dataset.amt])); save(); render(); openCard(id); });
      const n = root.querySelector("[data-notes]"); n.onchange = () => { c.notes = n.value; save(); };
      const ai = root.querySelector("[data-ai]"); if (ai) ai.onclick = () => copy(buildPrompt(c, s));
      root.querySelector("[data-share]").onclick = () => shareAI(c, s);
      const asb = root.querySelector("[data-asb]"); if (asb) asb.onchange = () => { c.asbuiltPending = !asb.checked; log(c, "Added to as-built"); save(); render(); openCard(id); };
      const rt = root.querySelector("[data-ret]"); if (rt) rt.onclick = () => { const q = window.prompt(u("reqQ"), "");
        if (q === null) return; c.returned = true; c.rev = (c.rev || 0) + 1; c.stageDate = today();
        q.split("\n").map(x => x.trim()).filter(Boolean).forEach(x => (c.reqDocs = c.reqDocs || []).push({ t: x, ok: false, rev: c.rev }));
        log(c, "↩ Returned with comments (rev " + c.rev + ")"); save(); render(); openCard(id); };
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
  // ---------- v2 card sections ----------
  const opt = (v, txt, sel) => `<option value="${esc(v)}" ${sel ? "selected" : ""}>${esc(txt)}</option>`;
  function extraHTML(c, s) {
    const t = s.t; let h = "";
    if (c.reqDocs && c.reqDocs.length) h += `<div style="margin-top:8px"><b>${u("reqDocs")}</b></div>` + c.reqDocs.map((d, k) =>
      `<label class="chk"><input type="checkbox" data-req="${k}" ${d.ok ? "checked" : ""}><span>${esc(d.t)} <span class="muted">(rev ${d.rev})</span></span></label>`).join("");
    if (t.woLink) h += `<label style="display:block;margin-top:8px">${u("wo")}</label><select data-x="wo">${opt("", u("woNone"))}${cardsOf("wo").map(w => opt(w.id, w.title, c.wo === w.id)).join("")}</select>`;
    if (t.workQC) h += `<div class="row" style="margin-top:8px"><div class="sp"><label>${u("wqc")}</label><select data-x="wqc">${opt("", u("wqcNone"), !wqcOf(c))}${opt("ok", u("wqcOk"), wqcOf(c) === "ok")}${opt("no", u("wqcNo"), wqcOf(c) === "no")}</select></div><div class="sp"><label>${u("wqcRef")}</label><input data-txt="wqcRef" value="${esc(c.wqcRef || (byId(c.linkedFrom) || {}).wqcRef || "")}"></div></div><div class="muted">${!c.wqc && wqcOf(c) ? u("wqcFrom") : u("wqcHint")}</div>`;
    if (t.id === "wo") { const li = woLinked(c);
      h += `<div style="margin-top:8px"><b>${u("linkedItems")}</b></div>` + (li.length ? li.map(x => `<div class="chk" data-go="${x.id}"><div class="sp">${track(x.track).icon} ${esc(x.title)} <span class="muted">· ${esc(cardState(x).label)}</span></div></div>`).join("") : `<div class="muted" style="color:var(--r)">${u("notIncluded")}</div>`); }
    if (t.makeSmaj) { const sm = cardsOf("smaj").filter(x => x.linkedFrom === c.id);
      if (sm.length) h += `<div class="muted" style="margin-top:6px">${u("smajLinks", sm.map(x => esc(x.title)).join(", "))}</div>`;
      h += `<button class="btn small sec" data-mksmaj style="margin:8px 0">${u("makeSmaj")}</button>`; }
    if (t.smaj) {
      h += `<div class="row" style="margin-top:8px"><div class="sp"><label>${u("kind")}</label><select data-x="kind">${opt("temp", u("kTemp"), c.kind !== "final")}${opt("final", u("kFinal"), c.kind === "final")}</select></div>`;
      if (c.kind !== "final") h += `<div class="sp"><label>${u("inFinal")}</label><select data-x="parent">${opt("", u("finalNone"))}${cardsOf("smaj").filter(x => x.kind === "final" && x.id !== c.id).map(x => opt(x.id, x.title, c.parent === x.id)).join("")}</select></div>`;
      h += `</div>`;
      if (c.kind === "final") { const tm = cardsOf("smaj").filter(x => x.parent === c.id);
        h += `<div><b>${u("tempsIn", tm.length)}</b></div>` + tm.map(x => `<div class="chk" data-go="${x.id}"><div class="sp">${esc(x.title)}${x.ref ? " · " + esc(x.ref) : ""}<span class="muted"> · ${money(x.qty)} · ${esc(cardState(x).label)}</span></div></div>`).join("") +
          (tm.length ? `<button class="btn small sec" data-flist style="margin:8px 0">${u("copyList")}</button>` : ""); }
      h += `<div class="amts"><label>${u("qty")}</label><input inputmode="decimal" data-n="qty" value="${esc(c.qty || "")}"><label>${u("rate")}</label><input inputmode="decimal" data-n="rate" value="${esc(c.rate || "")}">
        <label>${u("floorK")}</label><input inputmode="decimal" data-n="floorK" value="${esc(c.floorK ?? "")}" placeholder="1"><label>${u("amount")}</label><input value="${money(smajAmt(c))}" disabled></div><div class="muted">${u("floorHint")}</div>`;
    }
    if (t.smaj || t.matQty) {
      h += `<div class="row"><div class="sp"><label>${u("material")}</label><select data-x="mat">${opt("", u("matNone"))}${db.mat.map(m => opt(m.id, m.name + (m.unit ? " (" + m.unit + ")" : ""), c.mat === m.id)).join("")}</select></div>` +
        (t.matQty ? `<div class="sp"><label>${u("qty")}</label><input inputmode="decimal" data-n="qty" value="${esc(c.qty || "")}"></div>` : "") + `</div>`;
    }
    if (t.estimate) { const rows = c.rows || [];
      h += `<div style="margin-top:8px"><b>${u("items")}</b></div><div style="overflow-x:auto"><table class="sum est"><tr><th>${u("desc")}</th><th>${u("unit")}</th><th>${u("qty")}</th><th>${u("rate")}</th><th>${u("amount")}</th><th></th></tr>` +
        rows.map((r, k) => `<tr><td><input data-row="${k}" data-k="d" value="${esc(r.d || "")}"></td><td><input data-row="${k}" data-k="u" value="${esc(r.u || "")}"></td><td><input inputmode="decimal" data-row="${k}" data-k="q" value="${esc(r.q || "")}"></td><td><input inputmode="decimal" data-row="${k}" data-k="r" value="${esc(r.r || "")}"></td><td>${money(num(r.q) * num(r.r))}</td><td><a data-rdel="${k}">✕</a></td></tr>`).join("") +
        `</table></div><div class="row"><button class="btn small sec" data-radd>${u("addRow")}</button><span class="sp"></span><b>${u("estTotal", money(estTotal(c)))}</b></div>`; }
    if (t.adjust) { const a = c.adj || {}, r = adjCalc(c);
      h += `<div style="margin-top:10px"><b>${u("adj")}</b></div><div class="amts"><label>${u("period")}</label><input data-a="p" value="${esc(a.p || "")}" placeholder="1405-Q1">
        <label>${u("i0")}</label><input inputmode="decimal" data-a="i0" value="${esc(a.i0 || "")}"><label>${u("in")}</label><input inputmode="decimal" data-a="in" value="${esc(a.in || "")}">
        <label>${u("kCoef")}</label><input inputmode="decimal" data-a="k" value="${esc(a.k ?? "")}" placeholder="${C.adjustK}"></div><div class="muted">${u("adjFormula")}</div>` +
        (r ? `<div class="badge ${r.v >= 0 ? "" : "warn"}">${u("adjRes", money(r.v), r.v >= 0 ? u("adjDir") : u("adjInv"), money(r.total))}</div>` : ""); }
    if (c.closed) h += `<div class="next" style="background:#eee;color:#333">${u(c.closed.type === "merged" ? "rmMerged" : "rmRemoved")}${c.closed.reason ? ": " + esc(c.closed.reason) : ""}${c.closed.to ? "<br>" + u("mergedInto", esc((byId(c.closed.to) || {}).title || "")) : ""}</div>`;
    return h;
  }
  function bindExtra(root, c, s, id) {
    const re = () => { save(); render(); openCard(id); };
    root.querySelectorAll("[data-req]").forEach(b => b.onchange = () => { c.reqDocs[b.dataset.req].ok = b.checked; save(); });
    root.querySelectorAll("[data-x]").forEach(b => b.onchange = () => { const k = b.dataset.x; c[k] = b.value; if (k === "kind" && b.value === "final") c.parent = "";
      log(c, k + ": " + (b.options[b.selectedIndex] || {}).text); if (k === "parent" && b.value && c.stage === "signed") { c.stage = "inipc"; c.stageDate = today(); } re(); });
    root.querySelectorAll("[data-txt]").forEach(b => b.onchange = () => { c[b.dataset.txt] = b.value.trim(); re(); });
    root.querySelectorAll("[data-n]").forEach(b => b.onchange = () => { c[b.dataset.n] = b.value.replace(/[^\d.]/g, ""); re(); });
    root.querySelectorAll("[data-a]").forEach(b => b.onchange = () => { (c.adj = c.adj || {})[b.dataset.a] = b.dataset.a === "p" ? b.value : b.value.replace(/[^\d.]/g, ""); re(); });
    root.querySelectorAll("[data-row]").forEach(b => b.onchange = () => { c.rows[b.dataset.row][b.dataset.k] = b.dataset.k === "q" || b.dataset.k === "r" ? b.value.replace(/[^\d.]/g, "") : b.value; re(); });
    root.querySelectorAll("[data-rdel]").forEach(b => b.onclick = () => { c.rows.splice(Number(b.dataset.rdel), 1); re(); });
    const ra = root.querySelector("[data-radd]"); if (ra) ra.onclick = () => { (c.rows = c.rows || []).push({}); re(); };
    root.querySelectorAll("[data-go]").forEach(b => b.onclick = () => openCard(b.dataset.go));
    const mk2 = root.querySelector("[data-mksmaj]"); if (mk2) mk2.onclick = () => { const x = mk("smaj", c.title, c.ref); x.linkedFrom = c.id; x.disc = c.disc; x.wo = c.wo; x.kind = "temp"; x.loc = c.loc; x.date = c.date;
      log(x, u("createdFromReport")); toast(u("smajMade")); save(); render(); openCard(x.id); };
    const fl = root.querySelector("[data-flist]"); if (fl) fl.onclick = () => { const tm = cardsOf("smaj").filter(x => x.parent === c.id);
      copy(`${u("kFinal")}: ${c.title}${c.ref ? " (" + c.ref + ")" : ""}\n` + tm.map((x, k) => `${k + 1}. ${x.title}${x.ref ? " · " + x.ref : ""} · ${u("qty")}: ${money(x.qty)} · ${u("amount")}: ${money(smajAmt(x))}`).join("\n") +
        `\n${u("total")}: ${u("qty")} ${money(tm.reduce((a, x) => a + num(x.qty), 0))} · ${u("amount")} ${money(tm.reduce((a, x) => a + smajAmt(x), 0))}`); };
    const rm = root.querySelector("[data-rm]"); if (rm) rm.onclick = () => c.closed ? (delete c.closed, log(c, u("rmUndo")), re()) : removeSheet(c);
  }
  function removeSheet(c) {
    const others = cardsOf(c.track).filter(x => x.id !== c.id && !x.closed);
    sheet(`<div class="row"><h3 class="sp" style="margin:0">${u("rmQ")}</h3><button class="btn small sec" data-close>${u("close")}</button></div>
      <label class="chk"><input type="radio" name="rt" value="removed" checked><span>${u("rmRemoved")}</span></label><label class="chk"><input type="radio" name="rt" value="merged"><span>${u("rmMerged")}</span></label>
      <label>${u("rmReason")}</label><textarea rows="2" data-r></textarea>
      <label>${u("rmInto")}</label><select data-to>${opt("", u("rmNone"))}${others.map(x => opt(x.id, x.title)).join("")}</select>
      <div class="row"><span class="sp"></span><button class="btn" data-ok>${u("rmSave")}</button></div>`, root => {
      root.querySelector("[data-ok]").onclick = () => { const type = root.querySelector("input[name=rt]:checked").value;
        c.closed = { type, reason: root.querySelector("[data-r]").value.trim(), to: root.querySelector("[data-to]").value, date: today() };
        log(c, u(type === "merged" ? "rmMerged" : "rmRemoved") + (c.closed.reason ? ": " + c.closed.reason : "")); save(); render(); openCard(c.id); }; });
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
    if (t.smaj) h += `<label>${u("kind")}</label><select data-f="kind">${opt("temp", u("kTemp"), true)}${opt("final", u("kFinal"))}</select>`;
    if (t.woLink && cardsOf("wo").length) h += `<label>${u("wo")}</label><select data-f="wo">${opt("", u("woNone"))}${cardsOf("wo").map(w => opt(w.id, w.title)).join("")}</select>`;
    if (t.askExtraWork) h += `<label class="chk"><input type="checkbox" data-f="extra"><span>${u("extraWork")}</span></label>`;
    h += `<div class="row" style="margin-top:10px"><span class="sp"></span><button class="btn" data-ok>${u("add")}</button></div><div class="muted" data-err style="color:var(--r)"></div>`;
    sheet(h, root => {
      root.querySelector("[data-ok]").onclick = async () => {
        const g = k => root.querySelector(`[data-f="${k}"]`);
        const title = g("title").value.trim(); if (!title) { root.querySelector("[data-err]").textContent = u("needTitle"); return; }
        const c = mk(tid, title, g("ref").value.trim());
        c.desc = g("desc").value.trim(); c.date = g("date").value; c.loc = g("loc").value.trim();
        if (g("disc")) { c.disc = g("disc").value; c.resp = g("resp").value.trim(); db.lastResp = c.resp; }
        if (g("kind")) c.kind = g("kind").value;
        if (g("wo")) c.wo = g("wo").value;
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
      <p class="muted">Contract Compass v2.1 · by Omid Eghbali</p>`;
    sheet(h, root => {
      root.querySelector("[data-lang]").onchange = e => { setLang(e.target.value); settings(); };
      root.querySelector("[data-savediscs]").onclick = () => { db.disciplines = root.querySelector("[data-discs]").value.split("\n").map(x => x.trim()).filter(Boolean); save(); toast(u("tDiscSaved")); render(); };
      root.querySelector("[data-exp]").onclick = async () => {
        const out = JSON.parse(JSON.stringify(db)); out.fileData = {};
        for (const c of db.cards.concat([db.project])) for (const f of c.files || []) { const b = await FS.get(f.id).catch(() => null); if (b) out.fileData[f.id] = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }); }
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: "application/json" }));
        a.download = "contract-compass-backup-" + today() + ".json"; a.click();
      };
      root.querySelector("[data-imp]").onchange = e => {
        const f = e.target.files[0]; if (!f) return; const r = new FileReader();
        r.onload = async () => { try { const d = JSON.parse(r.result); if (!d.cards) throw 0; d.mat = d.mat || []; d.project = d.project || newProject(); const fd = d.fileData || {}; delete d.fileData;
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
  $("#fab").onclick = () => view === "mat" ? newMat() : newCard(view);
  $("#setBtn").onclick = settings;
  function setLang(l) { L = l; db.lang = l; save(); applyLang(); render(); }
  const lb = $("#langBtn"); if (lb) lb.onclick = () => { closeSheet(); setLang(L === "fa" ? "en" : "fa"); };
  applyLang();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  render();
})();
