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
    // ---- v2.5: unit price analysis inside a new-rate card ----
    pa: ["🧮 Price analysis", "🧮 آنالیز قیمت"], paHint: ["For ONE unit of the item. Labour and equipment at base-date rates, material and transport from the invoices.", "برای یک واحد از آیتم. نیرو و ماشین با نرخ دوره‌ی مبنا، مصالح و حمل از روی فاکتور."],
    paL: ["Labour", "نیروی انسانی"], paE: ["Equipment", "ماشین‌آلات"], paM: ["Material", "مصالح"], paT: ["Transport", "حمل"], paType: ["Type", "نوع"], paPct: ["Presence / waste %", "حضور / پرت ٪"], paEff: ["Efficiency %", "راندمان ٪"],
    paF: ["Contract factors (total)", "ضرایب پیمان (کل)"], paIn: ["Invoice-date index", "شاخص دوره‌ی فاکتور"], paCons: ["Consultant unit price", "بهای واحد مشاور"], paSub: ["Subcontractor price (labour + equipment)", "قیمت پیمانکار جزء (نیرو + ماشین)"],
    paSent: ["Letter sent (no., date)", "نامه‌ی ارسال (شماره، تاریخ)"], paGot: ["Letter received (no., date)", "نامه‌ی دریافت (شماره، تاریخ)"],
    paSum: ["Labour {0} + equipment {1} + material {2} + transport {3}", "نیرو {0} + ماشین {1} + مصالح {2} + حمل {3}"], paUnit: ["Unit price: {0}", "بهای واحد: {0}"], paFac: ["with factors: {0}", "با ضرایب: {0}"], paTot: ["Total for the quantity: {0}", "جمع برای کل مقدار: {0}"],
    paRule: ["Invoice price ÷ index ratio ÷ contract factors, so nothing is counted twice. Index ratio now: {0}", "قیمت فاکتور ÷ نسبت شاخص ÷ ضرایب پیمان، تا چیزی دو بار حساب نشود. نسبت شاخص الان: {0}"], paUse: ["Use total as claimed amount", "جمع را در مبلغ ادعا بگذار"],
    pwIdx: ["Invoice prices are not brought back to the base date (index missing)", "قیمت فاکتورها به دوره‌ی مبنا برنگشته (شاخص خالی است)"], pwF: ["Contract factors are empty: invoice prices may be counted twice", "ضرایب پیمان خالی است: شاید قیمت فاکتور دو بار حساب شود"],
    pwEff: ["Check presence / efficiency: {0}", "حضور / راندمان را چک کن: {0}"], pwRow: ["Row without quantity or rate: {0}", "ردیف بدون مقدار یا قیمت: {0}"], pwClaim: ["Claimed amount {0} is not the same as the analysis {1}", "مبلغ ادعا {0} با آنالیز {1} یکی نیست"],
    pwLoss: ["Loss: the subcontractor costs {0}, we get {1}", "ضرر: پیمانکار {0} می‌گیرد، ما {1} می‌گیریم"], pwCons: ["Consultant reduced the price by {0} ({1}%)", "مشاور قیمت را {0} کم کرده ({1}٪)"],
    // ---- v2.4 ----
    syConn: ["🔗 Connect to the agent folder", "🔗 وصل کردن به پوشه‌ی ایجنت"], syOff: ["Disconnect", "قطع اتصال"], syAgain: ["🔗 Tap to continue the agent sync", "🔗 برای ادامه‌ی همگام‌سازی با ایجنت بزن"],
    syNote: ["On a computer (Chrome or Edge): choose the folder ContractAgents\\inputs\\compass once. After that every change is written there by itself. The agent sends what it reads to its AI service, so use only data you may share.", "روی کامپیوتر (Chrome یا Edge): یک بار پوشه‌ی ContractAgents\\inputs\\compass را انتخاب کن. بعد از آن هر تغییر خودش آنجا ذخیره می‌شود. ایجنت این داده را برای هوش مصنوعی می‌فرستد؛ فقط داده‌ی مجاز بگذار."],
    syOn: ["Connected to folder “{0}” · last sync: {1}", "وصل به پوشه‌ی «{0}» · آخرین همگام‌سازی: {1}"], syNo: ["Works only in Chrome or Edge on a computer. On a phone use the export button above.", "فقط در Chrome یا Edge روی کامپیوتر کار می‌کند. روی گوشی از دکمه‌ی خروجی بالا استفاده کن."],
    syFail: ["Agent sync failed – connect the folder again", "همگام‌سازی نشد – پوشه را دوباره وصل کن"], syDone: ["Connected. The agent file was written.", "وصل شد. فایل ایجنت نوشته شد."],
    matBad: ["Check data: installed more than issued", "داده را چک کن: نصب بیشتر از تحویل"],
    agBtn: ["🤖 Export for AI agent", "🤖 خروجی برای ایجنت"], agNote: ["Light file without attachments, with the stage names and control totals inside. It is for reading by an AI agent and cannot be restored. Keep a normal backup too.", "فایل سبک بدون پیوست‌ها، با نام مرحله‌ها و جمع‌های کنترلی داخلش. فقط برای خواندن ایجنت است و قابل بازگردانی نیست. پشتیبان معمولی را هم بگیر."],
    agMade: ["Agent file is ready", "فایل ایجنت آماده شد"], agNoRestore: ["This is an agent file, not a backup. Nothing was changed.", "این فایل ایجنت است، نه پشتیبان. چیزی عوض نشد."],
    // ---- v2.3 ----
    mgmt: ["Management report", "گزارش مدیریتی"], mgmtAll: ["Management report – whole project", "گزارش مدیریتی – کل پروژه"], xl: ["⬇ Excel", "⬇ اکسل"], xlSub: ["Excel: this section", "اکسل: همین بخش"], xlAll: ["⬇ Excel – whole project", "⬇ اکسل – کل پروژه"],
    remain: ["Remaining", "مانده"], approvedN: ["Approved", "تأییدشده"], doneN: ["Completed", "تمام‌شده"], overdue: ["Overdue", "معطل"], withWho: ["With", "دست"], withNow: ["With whom now?", "الان دست کیست؟"], byStageDef: ["By stage: {0}", "طبق مرحله: {0}"],
    more: ["More details ▾", "جزئیات بیشتر ▾"], less: ["Fewer details ▴", "بستن جزئیات ▴"], search: ["Search title, number, location…", "جستجو: عنوان، شماره، محل…"], fStage: ["All stages", "همه‌ی مراحل"], fWho: ["With anyone", "دست همه"], fStatus: ["Any status", "هر وضعیتی"], fKind: ["All types", "همه‌ی انواع"], fQc: ["QC: all", "QC: همه"],
    stOpen: ["Open", "باز"], stRemoved: ["Removed / merged", "حذف / ادغام"], sAttn: ["Sort: urgent first", "ترتیب: فوری‌ترین اول"], sNew: ["Sort: newest first", "ترتیب: جدیدترین اول"], sOld: ["Sort: oldest first", "ترتیب: قدیمی‌ترین اول"], sName: ["Sort: number / title", "ترتیب: شماره / عنوان"],
    shown: ["{0} of {1} items", "{0} از {1} مورد"], clear: ["Clear filters", "پاک کردن فیلترها"], showMore: ["Show {0} more", "{0} مورد بعدی"], noMatch: ["Nothing matches these filters.", "موردی با این فیلترها پیدا نشد."], dayN: ["{0} d", "{0} روز"], waitTop: ["Longest waiting", "بیشترین معطلی"], andMore: ["+ {0} more", "+ {0} مورد دیگر"],
    tempNoRep: ["no report yet", "بدون صورت‌جلسه"], noDisc: ["No discipline", "بدون رشته"], section: ["Section", "بخش"], stageC: ["Stage", "مرحله"], status: ["Status", "وضعیت"], inStage: ["In stage since", "در این مرحله از"], daysC: ["Days in stage", "روز در مرحله"], yes: ["Yes", "بله"], rev: ["Revision", "بازنگری"], docsC: ["Documents missing", "مدارک ناقص"], loc: ["Location", "محل"], files2: ["Attached files", "فایل‌های پیوست"], reason: ["Removed / merged: reason", "حذف / ادغام: دلیل"],
    fromRep: ["From site report", "از صورت‌جلسه"], xlProj: ["Project: {0}", "پروژه: {0}"], xlDate: ["Report date: {0}", "تاریخ گزارش: {0}"], xlFilter: ["Selection: {0}", "انتخاب: {0}"], xlEvery: ["all items", "همه‌ی موارد"], xlNote: ["Counts and sums are formulas: they follow the detail sheets if you change a stage, “With” or status there.", "تعدادها و جمع‌ها فرمول‌اند: اگر در برگه‌ی جزئیات مرحله، «دست» یا وضعیت را عوض کنی، این‌جا هم عوض می‌شود."],
    xlSnap: ["Overdue = more than {0} days in one stage. Days, overdue and the waiting list are as of the report date. Approved includes completed items.", "معطل = بیش از {0} روز در یک مرحله. روزها، معطلی و فهرست انتظار مربوط به تاریخ گزارش هستند. «تأییدشده» شامل موارد تمام‌شده هم هست."], xlDet: ["Details", "جزئیات"], xlMade: ["Excel file ready", "فایل اکسل آماده شد"], xlFail: ["Could not make the Excel file", "فایل اکسل ساخته نشد"], amounts: ["Amounts", "مبلغ‌ها"], amtFinal: ["Amount, final records", "مبلغ صورت‌مجلس‌های قطعی"], openCard: ["Open", "باز"],
    owners: [{ us: "Us", site: "Site engineer", sub: "Subcontractor", consultant: "Consultant", pm: "Project manager", client: "Client", done: "Done" }, { us: "ما", site: "مهندس اجرا", sub: "پیمانکار جزء", consultant: "مشاور", pm: "مدیر طرح", client: "کارفرما", done: "تمام" }]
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
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast(u("tNoSave")); } if (typeof SY !== "undefined") SY.later(); }
  function toast(t) { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
  const track = id => C.tracks.find(t => t.id === id);
  const discs = () => db.disciplines || (L === "fa" ? C.disciplinesFa : C.disciplines) || [];
  const stageIdx = c => Math.max(0, track(c.track).stages.findIndex(s => s.id === c.stage));

  function cardState(c) {
    const t = track(c.track), i = stageIdx(c), st = t.stages[i];
    const list = st.checklist || [], ticks = (c.checks[st.id] || []);
    const missing = list.filter((_, k) => !ticks[k]).length;
    const last = i === t.stages.length - 1 || !!c.closed;
    const age = days(c.stageDate);
    const stale = !last && age > C.staleDays;
    const owner = c.closed ? "" : last ? "done" : c.with || (c.returned ? "us" : (st.owner || ""));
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
  let IX = { a: null, n: -1, m: null };
  const byId = id => { if (IX.a !== db.cards || IX.n !== db.cards.length) IX = { a: db.cards, n: db.cards.length, m: new Map(db.cards.map(c => [c.id, c])) }; return IX.m.get(id); };
  const smajAmt = c => num(c.qty) * num(c.rate) * (c.floorK === undefined || c.floorK === "" ? 1 : num(c.floorK));
  const estTotal = c => (c.rows || []).reduce((a, r) => a + num(r.q) * num(r.r), 0);
  function adjCalc(c) {
    const a = c.adj || {}, base = c.track === "est" ? estTotal(c) : num(c.approved) || num(c.claimed);
    const i0 = num(a.i0), i1 = num(a.in), k = a.k === undefined || a.k === "" ? (num((db.project.terms || {}).adjK) || C.adjustK) : num(a.k);
    if (!base || !i0 || !i1) return null;
    const v = base * (i1 - i0) / i0 * k; return { base, v, total: base + v };
  }
  // unit price analysis of a new rate: labour/equipment at base-date rates; invoice prices back to the base date and without the contract factors
  const two = n => (n === "" || n == null || isNaN(n)) ? "–" : Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pct = (v, d) => v === undefined || v === "" ? d : num(v) / 100, PT = ["l", "e", "m", "t"], ptName = k => u({ l: "paL", e: "paE", m: "paM", t: "paT" }[k] || "paL");
  function paCalc(c) {
    const a = c.pa; if (!a || !(a.rows || []).length) return null;
    const k = num((db.project.terms || {}).adjK) || C.adjustK, i0 = num(a.i0), i1 = num(a.in), F = num(a.f) || 1, D = i0 && i1 ? 1 - k + k * i1 / i0 : 1, o = { l: 0, e: 0, m: 0, t: 0 }, w = [], up = [];
    const rows = a.rows.map((r, n) => { const s = r.s || "l", own = s === "l" || s === "e", ef = pct(r.e, 1), v = own ? (ef ? num(r.q) * pct(r.p, 1) / ef * num(r.r) : 0) : num(r.q) * (1 + pct(r.p, 0)) * num(r.r) / D / F;
      const nm = r.d || ptName(s) + " " + (n + 1); if (!num(r.q) || !num(r.r)) up.push(nm); else if (own && (ef < .2 || ef > 1 || pct(r.p, 1) > 1)) w.push(["warn", u("pwEff", esc(nm))]);
      o[s] += v; return v; });
    const price = o.l + o.e + o.m + o.t, total = price * num(a.qty), inv = a.rows.some(r => (r.s === "m" || r.s === "t") && num(r.r));
    if (up.length) w.push(["warn", u("pwRow", esc(up.join(", ")))]);
    if (inv && !(i0 && i1)) w.push(["warn", u("pwIdx")]); if (inv && !num(a.f)) w.push(["warn", u("pwF")]);
    if (num(c.claimed) && total && Math.abs(num(c.claimed) - total) > Math.max(1, total * .001)) w.push(["warn", u("pwClaim", two(num(c.claimed)), two(total))]);
    const own = (o.l + o.e) * F; if (num(a.sub) && num(a.sub) > own) w.push(["red", u("pwLoss", two(num(a.sub)), two(own))]);
    if (num(a.cons) && price > num(a.cons)) w.push(["", u("pwCons", two(price - num(a.cons)), (100 * (price - num(a.cons)) / price).toFixed(1))]);
    return { rows, o, D, F, price, withF: price * F, total, w };
  }
  const paPrice = c => { const r = paCalc(c); return r ? Math.round(r.price * 100) / 100 : ""; };
  // material balance numbers for one material row
  function matCalc(m) {
    const rec = cardsOf("mos").filter(c => c.mat === m.id).reduce((a, c) => a + num(c.qty), 0) + num(m.recX);
    const inst = cardsOf("smaj").filter(c => c.mat === m.id && c.kind === "final" && !c.closed).reduce((a, c) => a + num(c.qty), 0) + num(m.instX);
    const iss = num(m.issued), ret = num(m.ret), net = iss - ret, waste = net - inst;
    const wp = inst ? 100 * waste / inst : 0, bad = inst > net, ok = !bad && wp <= num(m.allow);
    return { rec, inst, iss, ret, stock: rec - iss + ret, waste, wp, ok, bad };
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
    h += overallHTML();
    if (G) h += `<div class="card"><b>${u("rAll")}</b>` + donut([{ t: u("rDone"), n: live.filter(x => x.s.last).length, c: GR }, { t: u("rWait"), n: live.filter(x => !x.s.last && !isRed(x)).length, c: AM }, { t: u("rRed"), n: live.filter(isRed).length, c: R }]) + `</div>`;
    // red items + why
    const red = db.cards.filter(c => !cardState(c).last && redWhy(c).length);
    if (red.length) h += `<div class="card"><b>${u("rWhy")}</b>` + capped(red, c => `<div class="chk" data-open="${c.id}"><div class="sp"><b>${esc(c.title)}</b><div class="muted">${track(c.track).icon} ${redWhy(c).join(" · ")}</div></div></div>`) + `</div>`;
    // payment applications: claimed vs the latest certified amount
    const ip = cardsOf("ipc").filter(c => !c.closed && num(c.claimed)).map(c => ({ c, a: num(c.claimed), b: num(c.client) || num(c.pm) || num(c.consultant) }));
    if (ip.length) { const mx = Math.max(...ip.map(x => Math.max(x.a, x.b)));
      h += `<div class="card" style="overflow-x:auto"><b>${u("rIpc")}</b>`;
      if (G) h += ip.slice(-12).map(x => `<div style="margin-top:8px">${esc(x.c.title)}</div>` + barRow(u("rClaim"), x.a, mx, short(x.a), GR) + barRow(u("rCert"), x.b, mx, x.b ? short(x.b) : "–", AM)).join("");
      if (T) h += `<table class="sum"><tr><th></th><th>${u("rClaim")}</th><th>${u("rCert")}</th><th>${u("rDiff")}</th></tr>` + ip.map(x => `<tr><td style="white-space:normal;min-width:90px">${esc(x.c.title)}</td><td>${money(x.a)}</td><td>${x.b ? money(x.b) : "–"}</td><td class="r">${x.b ? money(x.b - x.a) : "–"}</td></tr>`).join("") + `</table>`;
      h += `</div>`; }
    // QC of the executed work
    const qt = C.tracks.filter(t => t.workQC).map(t => { const cs = cardsOf(t.id).filter(c => !c.closed); return { t, cs, ok: cs.filter(c => wqcOf(c) === "ok").length, no: cs.filter(c => wqcOf(c) === "no").length }; }).filter(x => x.cs.length);
    if (qt.length) { const miss = [...new Set(qt.flatMap(x => x.cs.filter(c => wqcDue(c) && wqcOf(c) !== "ok")))];
      h += `<div class="card" style="overflow-x:auto"><b>${u("wqc")}</b>`;
      if (G) h += qt.map(x => `<div style="margin-top:8px">${x.t.icon} ${esc(tr(x.t.name))}</div>` + barRow(u("wqcOk"), x.ok, x.cs.length, null, GR) + barRow(u("wqcNone"), x.cs.length - x.ok - x.no, x.cs.length, null, AM) + barRow(u("wqcNo"), x.no, x.cs.length, null, R)).join("");
      if (T) h += `<table class="sum"><tr><th></th><th>${u("wqcOk")}</th><th>${u("wqcNone")}</th><th>${u("wqcNo")}</th></tr>` + qt.map(x => `<tr><td>${x.t.icon} ${esc(tr(x.t.name))}</td><td>${x.ok}</td><td>${x.cs.length - x.ok - x.no}</td><td class="r">${x.no}</td></tr>`).join("") + `</table>`;
      h += capped(miss, c => `<div class="chk" data-open="${c.id}"><div class="sp">${track(c.track).icon} ${esc(c.title)}${wqcLine(c)}</div></div>`) + `</div>`; }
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
    const woUsed = new Set(db.cards.map(c => c.wo)), wos = cardsOf("wo").filter(c => !c.closed && !woUsed.has(c.id));
    if (cardsOf("wo").length) h += `<div class="card"><b>${u("woOpen", wos.length)}</b>${capped(wos, c => `<div class="chk" data-open="${c.id}"><div class="sp">${esc(c.title)}</div></div>`)}</div>`;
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
      return `<div class="card" data-mat="${m.id}"><div class="row"><b class="sp">${esc(m.name)} <span class="muted">(${esc(m.unit || "")})</span></b>${r.inst ? `<span class="badge ${r.ok ? "" : "red"}">${r.bad ? u("matBad") : r.ok ? u("ok") : u("notOk")}</span>` : ""}</div>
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
      `\n${u("waste")} %: ${r.inst ? r.wp.toFixed(1) : "–"}% · ${u("allowW")}: ${m.allow || 0}% → ${r.bad ? u("matBad") : r.ok ? u("ok") : u("notOk")}\n${u("date")}: ${today()}`;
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
    if (alerts.length) h += `<div class="card"><h3>${u("attention")}</h3>` + capped(alerts, ({ c, s }) =>
      `<div class="chk" data-open="${c.id}"><div class="sp"><b>${esc(c.title)}</b><div class="muted">${s.stale ? u("daysIn", s.age, esc(tr(s.st.name))) : ""}${c.asbuiltPending ? u("addAsbuilt") : ""}</div></div></div>`) + `</div>`;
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

  // ---------- v2.3: section page = management report + filters + short list → details ----------
  const WHO = ["us", "site", "sub", "consultant", "pm", "client"], PAGE = 50, F = {};
  let qT = 0;
  const flt = tid => F[tid] || (F[tid] = { q: "", stage: "", who: "", disc: "", kind: "", qc: "", status: "", sort: "attn", n: PAGE, more: false });
  const fOn = f => !!(f.q.trim() || f.stage || f.who || f.disc || f.kind || f.qc || f.status);
  const capped = (a, fn, n = 10) => a.slice(0, n).map(fn).join("") + (a.length > n ? `<div class="muted" style="padding-top:6px">${u("andMore", a.length - n)}</div>` : "");
  // an item counts as approved from its "okFrom" stage on (config.js); a payment application also when the client's amount is entered
  const isOk = c => { if (c.closed) return false; const t = track(c.track), k = t.stages.findIndex(s => s.id === t.okFrom); return (t.ipc && num(c.client) > 0) || (k >= 0 && stageIdx(c) >= k); };
  function rowOf(c) {
    const s = cardState(c), closed = !!c.closed, done = s.last && !closed, open = !s.last;
    return { c, s, closed, done, open, ok: isOk(c), ret: open && !!c.returned, red: open && s.stale, who: open ? s.owner : "", qc: s.t.workQC ? (wqcOf(c) || "none") : "", amt: s.t.smaj ? smajAmt(c) : s.t.estimate ? estTotal(c) : num(c.claimed) };
  }
  const rowsOf = tid => cardsOf(tid).map(rowOf);
  function sums(R) {
    const n = f => R.filter(f).length, live = R.filter(r => !r.closed);
    return { total: R.length, open: n(r => r.open), ok: n(r => r.ok), done: n(r => r.done), ret: n(r => r.ret), red: n(r => r.red), closed: n(r => r.closed),
      who: WHO.map(k => n(r => r.who === k)), qc: { ok: live.filter(r => r.qc === "ok").length, none: live.filter(r => r.qc === "none").length, no: live.filter(r => r.qc === "no").length } };
  }
  const certOf = c => num(c.client) || num(c.pm) || num(c.consultant);
  function amtsOf(t, R) {
    const live = R.filter(r => !r.closed).map(r => r.c), sum = f => live.reduce((a, c) => a + f(c), 0);
    if (t.ipc) return [[u("rClaim"), sum(c => num(c.claimed))], [u("rCert"), sum(certOf)], [u("paid"), sum(c => num(c.paid))]];
    if (t.amounts) return [[u("rClaim"), sum(c => num(c.claimed))], [u("approvedAmt"), sum(c => num(c.approved))]];
    if (t.smaj) return [[u("amtFinal"), sum(c => c.kind === "final" ? smajAmt(c) : 0)]];
    if (t.estimate) return [[u("total"), sum(estTotal)]];
    return [];
  }
  const oldest = R => R.filter(r => r.open).sort((a, b) => b.s.age - a.s.age);

  function mgmtHTML(t, R) {
    const m = sums(R), f = flt(t.id), k = (key, v, label, bad) => `<button data-set="status" data-to="${key}" class="${bad && v ? "bad" : ""} ${(key ? f.status === key : !fOn(f)) ? "on" : ""}"><b>${v}</b>${label}</button>`;
    let h = `<div class="card"><div class="row"><h3 class="sp">${t.icon} ${esc(tr(t.name))}</h3><button class="btn small sec" data-xl="${t.id}">${u("xl")}</button></div>
      <div class="kp">${k("", m.total, u("total"))}${k("open", m.open, u("remain"))}${k("ok", m.ok, u("approvedN"))}${k("done", m.done, u("doneN"))}${k("ret", m.ret, u("returned"), 1)}${k("red", m.red, u("overdue"), 1)}</div>
      <div class="who"><span class="muted">${u("withWho")}:</span>${WHO.map((w, i) => m.who[i] ? `<button data-set="who" data-to="${w}" class="${f.who === w ? "on" : ""}">${esc(ownerName(w))} <b>${m.who[i]}</b></button>` : "").join("") || `<span class="muted">–</span>`}<span class="sp"></span><button data-tog style="color:var(--g)">${u(f.more ? "less" : "more")}</button></div>`;
    if (f.more) {
      const live = R.filter(r => !r.closed), ns = t.stages.map(s => live.filter(r => r.c.stage === s.id).length), mx = Math.max(1, ...ns);
      h += `<div style="margin-top:10px"><b>${u("byStage")}</b>${t.stages.map((s, i) => barRow(esc(tr(s.name)), ns[i], mx)).join("")}</div>`;
      if (t.workQC && live.length) h += `<div style="margin-top:10px"><b>${u("wqc")}</b>${barRow(u("wqcOk"), m.qc.ok, live.length)}${barRow(u("wqcNone"), m.qc.none, live.length, null, "var(--a)")}${barRow(u("wqcNo"), m.qc.no, live.length, null, "var(--r)")}</div>`;
      const am = amtsOf(t, R); if (am.length) { const ax = Math.max(1, ...am.map(x => x[1])); h += `<div style="margin-top:10px"><b>${u("amounts")}</b>${am.map(x => barRow(x[0], x[1], ax, short(x[1]))).join("")}</div>`; }
      const o = oldest(R).slice(0, 5); if (o.length) h += `<div style="margin-top:10px"><b>${u("waitTop")}</b>${o.map(r => `<div class="chk" data-open="${r.c.id}"><div class="sp">${esc(r.c.title)}<div class="muted">${esc(r.s.label)} · ${u("withWho")} ${esc(ownerName(r.who))}</div></div><span class="${r.red ? "badge red" : "muted"}">${u("dayN", r.s.age)}</span></div>`).join("")}</div>`;
      h += `<div class="muted" style="margin-top:10px">${u("stages")}: ${t.stages.map(s => esc(tr(s.name))).join(" → ")}</div>`;
    }
    return h + `</div>` + (f.more && t.disciplineField ? summaryHTML(t) : "");
  }
  function filtered(tid) {
    const f = flt(tid), q = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let R = rowsOf(tid).filter(r => { const c = r.c;
      if (f.stage && (c.stage !== f.stage || r.closed)) return false;
      if (f.who && r.who !== f.who) return false;
      if (f.disc && (c.disc || "—") !== f.disc) return false;
      if (f.kind && (c.kind === "final" ? "final" : "temp") !== f.kind) return false;
      if (f.qc && (r.qc !== f.qc || r.closed)) return false;
      if (f.status && !r[f.status]) return false;
      if (q.length) { const x = [c.title, c.ref, c.loc, c.desc, c.resp, c.disc, c.notes].join(" ").toLowerCase(); if (!q.every(w => x.includes(w))) return false; }
      return true; });
    const seq = c => Number(String(c.id).replace(/\D/g, "")) || 0, d = c => c.date || c.stageDate || "";
    const rank = r => r.closed ? 4 : r.done ? 3 : (r.ret || r.red) ? 0 : 1;
    if (f.sort === "attn") R.sort((a, b) => rank(a) - rank(b) || (rank(a) < 3 ? b.s.age - a.s.age : seq(b.c) - seq(a.c)));
    else if (f.sort === "name") R.sort((a, b) => (a.c.ref || a.c.title).localeCompare(b.c.ref || b.c.title, undefined, { numeric: true }));
    else { const k = f.sort === "old" ? 1 : -1; R.sort((a, b) => k * (d(a.c).localeCompare(d(b.c)) || seq(a.c) - seq(b.c))); }
    return R;
  }
  function filtersHTML(t, R) {
    const f = flt(t.id), sel = (key, all, list) => `<select data-ff="${key}" aria-label="${all}">${all ? opt("", all, !f[key]) : ""}${list.map(([v, n]) => opt(v, n, f[key] === v)).join("")}</select>`;
    const ds = [...new Set(discs().concat(R.map(r => r.c.disc).filter(Boolean)))]; if (R.some(r => !r.c.disc)) ds.push("—");
    return `<div class="card"><input class="ffq" type="search" data-q placeholder="${u("search")}" value="${esc(f.q)}"><div class="ff">` +
      sel("stage", u("fStage"), t.stages.map(s => [s.id, tr(s.name)])) + sel("who", u("fWho"), WHO.map(w => [w, u("withWho") + ": " + ownerName(w)])) +
      sel("status", u("fStatus"), [["open", u("remain")], ["ok", u("approvedN")], ["done", u("doneN")], ["ret", u("returned")], ["red", u("overdue")]].concat(t.canRemove ? [["closed", u("stRemoved")]] : [])) +
      (t.disciplineField ? sel("disc", u("allDisc"), ds.map(d => [d, d === "—" ? u("noDisc") : d])) : "") +
      (t.smaj ? sel("kind", u("fKind"), [["temp", u("kTemp")], ["final", u("kFinal")]]) : "") +
      (t.workQC ? sel("qc", u("fQc"), [["ok", "QC: " + u("wqcOk")], ["none", "QC: " + u("wqcNone")], ["no", "QC: " + u("wqcNo")]]) : "") +
      sel("sort", "", [["attn", u("sAttn")], ["new", u("sNew")], ["old", u("sOld")], ["name", u("sName")]]) + `</div></div>`;
  }
  function listHTML(t) {
    const f = flt(t.id), R = filtered(t.id), all = cardsOf(t.id).length, kids = {}, used = new Set();
    if (t.smaj) cardsOf("smaj").forEach(c => { if (c.parent) kids[c.parent] = (kids[c.parent] || 0) + 1; });
    if (t.id === "wo") db.cards.forEach(c => { if (c.wo) used.add(c.wo); });
    let h = `<div class="row" style="margin:0 2px 8px"><b class="sp">${u("shown", R.length, all)}</b>${fOn(f) ? `<button class="btn small sec" data-clr>${u("clear")}</button><button class="btn small sec" data-xlf="${t.id}">${u("xl")} (${R.length})</button>` : ""}</div>`;
    if (!R.length) return h + `<div class="empty">${u("noMatch")}</div>`;
    const flag = (r, c) => { const w = []; if (c.returned && r.open) w.push(u("returned")); if (t.workQC && !r.closed) { if (r.qc === "no") w.push("QC ✗"); else if (r.qc === "none" && wqcDue(c)) w.push("QC ?"); }
      if (t.smaj && c.kind !== "final" && !c.parent && !r.closed && stageIdx(c) > 1) w.push(u("tempNoFinal")); if (t.id === "wo" && !r.closed && !used.has(c.id)) w.push(u("tempNoRep")); return w.length ? ` · <span style="color:var(--r)">${w.join(" · ")}</span>` : ""; };
    h += `<div class="card" style="padding-top:4px;padding-bottom:4px">` + R.slice(0, f.n).map(r => { const c = r.c, s = r.s;
      const mid = [c.ref && !c.title.includes(c.ref) ? esc(c.ref) : "", c.disc ? esc(c.disc) : "", r.open ? `${u("withWho")} <b>${esc(ownerName(r.who))}</b>` : "", r.open ? u("dayN", Math.max(0, s.age)) : "", t.smaj && c.kind === "final" ? u("tempsIn", kids[c.id] || 0) : "", r.amt ? money(r.amt) : ""].filter(Boolean).join(" · ");
      return `<div class="li" data-open="${c.id}"><span class="dot ${r.closed ? "x" : r.ret || r.red ? "r" : r.done ? "" : "a"}"></span><div class="sp"><div class="t">${esc(c.title)}</div><div class="muted">${mid}${flag(r, c)}</div></div><span class="badge ${r.closed ? "grey" : r.ret || r.red ? "red" : r.done ? "" : "warn"}">${esc(s.label)}</span></div>`; }).join("") + `</div>`;
    return h + (R.length > f.n ? `<div style="text-align:center"><button class="btn sec" data-mor>${u("showMore", Math.min(PAGE, R.length - f.n))}</button></div>` : "");
  }
  function trackHTML(t) {
    const R = rowsOf(t.id);
    if (!R.length) return `<div class="card"><h3>${t.icon} ${esc(tr(t.name))}</h3><div class="muted">${esc(tr(t.hint))}</div><div class="muted" style="margin-top:6px">${u("stages")}: ${t.stages.map(s => esc(tr(s.name))).join(" → ")}</div></div><div class="empty">${u("noItems")}</div>`;
    return mgmtHTML(t, R) + filtersHTML(t, R) + `<div id="list">${listHTML(t)}</div>`;
  }
  // refresh the list and the highlighted buttons, keep the search box (and the keyboard) as it is
  function listOnly() {
    const t = track(view), l = $("#list"); if (!t || !l) return; const f = flt(view);
    l.innerHTML = listHTML(t);
    document.querySelectorAll("[data-set]").forEach(b => b.classList.toggle("on", f[b.dataset.set] === b.dataset.to && (b.dataset.to !== "" || !fOn(f))));
    document.querySelectorAll("[data-ff]").forEach(x => { x.value = f[x.dataset.ff]; });
  }
  function trackClick(e) {
    const g = a => e.target.closest(`[${a}]`); let b;
    if ((b = g("data-jf"))) { const [tid, key, val] = b.dataset.jf.split("|"); delete F[tid]; if (key) flt(tid)[key] = val; view = tid; render(); window.scrollTo(0, 0); return true; }
    if ((b = g("data-xl"))) { makeExcel(b.dataset.xl, false); return true; }
    if ((b = g("data-xlf"))) { makeExcel(b.dataset.xlf, true); return true; }
    if (!track(view)) return false;
    const f = flt(view);
    if ((b = g("data-set"))) { const k = b.dataset.set, v = b.dataset.to; f[k] = f[k] === v ? "" : v; f.n = PAGE; listOnly(); return true; }
    if (g("data-tog")) { f.more = !f.more; render(); return true; }
    if (g("data-clr")) { F[view] = Object.assign({}, { more: f.more, sort: f.sort }, { q: "", stage: "", who: "", disc: "", kind: "", qc: "", status: "", n: PAGE }); const q = $("[data-q]"); if (q) q.value = ""; listOnly(); return true; }
    if (g("data-mor")) { f.n += PAGE; listOnly(); return true; }
    return false;
  }
  function overallHTML() {
    const D = C.tracks.map(t => { const R = rowsOf(t.id); return { t, R, m: sums(R) }; }), all = sums(D.flatMap(d => d.R)), W = WHO.map((w, i) => i).filter(i => all.who[i]);
    const td = (t, key, val, n, r) => `<td ${t && n ? `data-jf="${t.id}|${key}|${val}"` : ""} class="${r && n ? "r" : ""}">${n || (key === "" ? 0 : "")}</td>`;
    const line = (t, m) => td(t, "", "", m.total) + td(t, "status", "open", m.open) + W.map(i => td(t, "who", WHO[i], m.who[i])).join("") + td(t, "status", "ok", m.ok) + td(t, "status", "done", m.done) + td(t, "status", "ret", m.ret, 1) + td(t, "status", "red", m.red, 1);
    return `<div class="card"><div class="row"><h3 class="sp">${u("mgmtAll")}</h3><button class="btn small" data-xl="all">${u("xlAll")}</button></div><div style="overflow-x:auto"><table class="sum mg"><tr><th></th><th>${u("total")}</th><th>${u("remain")}</th>${W.map(i => `<th>${u("withWho")}: ${esc(ownerName(WHO[i]))}</th>`).join("")}<th>${u("approvedN")}</th><th>${u("doneN")}</th><th>${u("returned")}</th><th>${u("overdue")}</th></tr>` +
      D.map(d => `<tr><td data-jf="${d.t.id}||">${d.t.icon} ${esc(tr(d.t.name))}</td>${line(d.t, d.m)}</tr>`).join("") + `<tr class="tt"><td>${u("total")}</td>${line(null, all)}</tr></table></div></div>`;
  }

  // ---------- Excel ----------
  const serial = d => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ""); return m ? Math.round(Date.UTC(+m[1], m[2] - 1, +m[3]) / 864e5) + 25569 : ""; };
  const fq = s => `"${String(s).replace(/"/g, '""')}"`;
  // columns of a detail sheet: [key, header, width, style, value(r), formula(row, letter)]
  function detCols(t) {
    const Y = u("yes"), nm = s => tr(t.stages.find(x => x.id === s).name), last = tr(t.stages[t.stages.length - 1].name), k = t.stages.findIndex(s => s.id === t.okFrom), ok = t.stages.slice(k).map(s => tr(s.name));
    const ti = id => id ? ((byId(id) || {}).title || "") : "", w = (c, ...a) => c ? [a] : [], n = f => r => { const v = f(r.c); return v === undefined || v === "" || v === null ? "" : num(v); };
    return [["ref", u("ref"), 13, "", r => r.c.ref], ["title", u("title"), 42, "", r => r.c.title],
      ...w(t.disciplineField, "disc", u("discipline"), 15, "", r => r.c.disc), ...w(t.smaj, "kind", u("kind"), 11, "mid", r => u(r.c.kind === "final" ? "kFinal" : "kTemp")),
      ["stage", u("stageC"), 24, "", r => nm(t.stages[r.s.i].id)], ["who", u("withNow"), 16, "mid", r => r.who ? ownerName(r.who) : ""],
      ["status", u("status"), 15, "mid", r => u(r.closed ? "stRemoved" : r.done ? "doneN" : "stOpen"), (i, L, r) => r.closed ? "" : `IF(${L("stage")}${i}=${fq(last)},${fq(u("doneN"))},${fq(u("stOpen"))})`],
      ["since", u("inStage"), 12, "date", r => serial(r.c.stageDate)], ["days", u("daysC"), 9, "int", r => r.open ? Math.max(0, r.s.age) : ""],
      ["red", u("overdue"), 10, "bad", r => r.red ? Y : ""], ["ret", u("returned"), 10, "bad", r => r.ret ? Y : ""], ["rev", u("rev"), 9, "int", r => r.c.rev || ""],
      ["ok", u("approvedN"), 10, "mid", r => r.ok ? Y : "", (i, L, r) => r.closed ? "" : `IF(OR(${ok.map(x => `${L("stage")}${i}=${fq(x)}`).join(",")}${t.ipc ? `,N(${L("client")}${i})>0` : ""}),${fq(Y)},"")`],
      ["docs", u("docsC"), 11, "int", r => r.open && r.s.missing ? r.s.missing : ""],
      ...w(t.workQC, "qc", u("wqc"), 20, "mid", r => u(r.qc === "ok" ? "wqcOk" : r.qc === "no" ? "wqcNo" : "wqcNone")), ...w(t.workQC, "qcref", u("wqcRef"), 13, "", r => r.c.wqcRef || (byId(r.c.linkedFrom) || {}).wqcRef),
      ...w(t.smaj || t.matQty, "qty", u("qty"), 11, "money", n(c => c.qty)), ...w(t.smaj, "rate", u("rate"), 12, "money", n(c => c.rate)), ...w(t.smaj, "fk", u("floorK"), 10, "money", n(c => c.floorK)),
      ...w(t.smaj, "amt", u("amount"), 15, "money", r => smajAmt(r.c), (i, L) => `N(${L("qty")}${i})*N(${L("rate")}${i})*IF(${L("fk")}${i}="",1,${L("fk")}${i})`),
      ...w(t.estimate, "amt", u("amount"), 15, "money", r => estTotal(r.c)),
      ...w(t.ipc || t.amounts, "claimed", u("rClaim"), 15, "money", n(c => c.claimed)), ...w(t.amounts, "approved", u("approvedAmt"), 15, "money", n(c => c.approved)), ...w(t.id === "var", "up", u("paUnit", "").replace(/[:\s]+$/, ""), 14, "money", r => paPrice(r.c)), ...w(t.id === "var", "upc", u("paCons"), 14, "money", r => num((r.c.pa || {}).cons) || ""),
      ...w(t.ipc, "consultant", u("consultant"), 15, "money", n(c => c.consultant)), ...w(t.ipc, "pm", u("pm"), 15, "money", n(c => c.pm)), ...w(t.ipc, "client", u("client"), 15, "money", n(c => c.client)),
      ...w(t.ipc, "cert", u("rCert"), 15, "money", r => certOf(r.c), (i, L) => `IF(N(${L("client")}${i})>0,${L("client")}${i},IF(N(${L("pm")}${i})>0,${L("pm")}${i},N(${L("consultant")}${i})))`), ...w(t.ipc, "paid", u("paid"), 15, "money", n(c => c.paid)),
      ["date", u("date"), 12, "date", r => serial(r.c.date)], ["loc", u("loc"), 18, "", r => r.c.loc], ...w(t.disciplineField, "resp", u("preparedBy"), 15, "", r => r.c.resp),
      ...w(t.woLink, "wo", u("wo"), 26, "", r => ti(r.c.wo)), ...w(t.smaj || t.id === "var", "from", u("fromRep"), 26, "", r => ti(r.c.linkedFrom)), ...w(t.smaj, "parent", u("inFinal"), 26, "", r => ti(r.c.parent)),
      ...w(t.smaj || t.matQty, "mat", u("material"), 18, "", r => (db.mat.find(m => m.id === r.c.mat) || {}).name), ...w(t.canRemove, "why", u("reason"), 26, "", r => r.c.closed ? [r.c.closed.reason, ti(r.c.closed.to)].filter(Boolean).join(" → ") : ""),
      ["desc", u("desc"), 40, "", r => r.c.desc], ["notes", u("notes"), 30, "", r => r.c.notes], ["files", u("files2"), 30, "", r => (r.c.files || []).map(f => f.name).join(", ")]];
  }
  const shName = (s, used) => { let b = s.replace(/[\[\]:*?\/\\']/g, "-").replace(/\s+/g, " ").trim().slice(0, 31), n = b, i = 2; while (used.has(n.toLowerCase())) n = b.slice(0, 28) + " " + i++; used.add(n.toLowerCase()); return n; };
  // the numbers of one section as formulas over its detail sheet
  function sec(t, R, name, top) {
    const X = window.CC_XLSX, cols = detCols(t), at = k => X.col(cols.findIndex(c => c[0] === k)), r0 = top + 2, r1 = Math.max(r0, top + 1 + R.length);
    const rg = k => `${X.q(name)}!$${at(k)}$${r0}:$${at(k)}$${r1}`, m = sums(R), Y = fq(u("yes")), op = `${rg("status")},${fq(u("stOpen"))}`, live = `${rg("status")},${fq("<>" + u("stRemoved"))}`;
    const has = R.length > 0, cf = (...a) => has ? `COUNTIFS(${a.join(",")})` : "", qcN = { ok: u("wqcOk"), none: u("wqcNone"), no: u("wqcNo") }, L = R.filter(r => !r.closed);
    return { t, R, name, cols, at, r0, r1, m,
      total: { v: m.total, f: has ? `COUNTA(${rg("title")})` : "" }, open: { v: m.open, f: cf(op) }, who: WHO.map((w, i) => ({ v: m.who[i], f: cf(op, rg("who"), fq(ownerName(w))) })), ok: { v: m.ok, f: cf(rg("ok"), Y) },
      done: { v: m.done, f: cf(rg("status"), fq(u("doneN"))) }, ret: { v: m.ret, f: cf(op, rg("ret"), Y) }, red: { v: m.red, f: cf(op, rg("red"), Y) }, closed: { v: m.closed, f: cf(rg("status"), fq(u("stRemoved"))) },
      stages: t.stages.map(s => ({ n: tr(s.name), v: L.filter(r => r.c.stage === s.id).length, f: cf(live, rg("stage"), fq(tr(s.name))) })),
      qc: t.workQC ? ["ok", "none", "no"].map(k => ({ n: qcN[k], v: m.qc[k], f: cf(live, rg("qc"), fq(qcN[k])) })) : null,
      amts: amtsOf(t, R).map(([n, v], i) => { const k = t.ipc ? ["claimed", "cert", "paid"][i] : t.amounts ? ["claimed", "approved"][i] : "amt"; return { n, v, f: !has ? "" : `SUMIFS(${rg(k)},${live}${t.smaj ? `,${rg("kind")},${fq(u("kFinal"))}` : ""})` }; }) };
  }
  const st = (o, s) => ({ v: o.v, f: o.f, s });
  const KPI = d => [[u("total"), d.total, "kpi"], [u("remain"), d.open, "kpi"], ...WHO.map((w, i) => [`${u("withWho")}: ${ownerName(w)}`, d.who[i], "int"]), [u("approvedN"), d.ok, "kpi"], [u("doneN"), d.done, "kpi"], [u("returned"), d.ret, d.m.ret ? "red" : "int"], [u("overdue"), d.red, d.m.red ? "red" : "int"], [u("stRemoved"), d.closed, "int"]];
  function detSheet(d, top) {
    const X = window.CC_XLSX, n = d.cols.length, L = d.at, rows = [];
    if (top) { // short management summary, always visible above the filterable table
      rows.push([{ v: tr(d.t.name), s: "h2" }]);
      const kp = KPI(d), put = (list, s) => { const a = [], b = []; list.slice(0, Math.max(n, 1)).forEach(([h, o, x], i) => { a[i] = { v: h, s: "lab2" }; b[i] = st(o, x || s); }); a.ht = 30; rows.push(a, b); };
      put(kp); put(d.stages.map(s => [s.n, s, "int"]).concat((d.qc || []).map(q => ["QC: " + q.n, q, "int"])).concat(d.amts.map(a => [a.n, a, "moneyT"]))); rows.push([]);
    }
    const h = d.cols.map(c => ({ v: c[1], s: "head" })); h.ht = 32; rows.push(h);
    d.R.forEach((r, i) => { const no = d.r0 + i; rows.push(d.cols.map(([, , , s, get, fm]) => { const v = get(r), f = fm && fm(no, L, r); return { v: v ?? "", f: f || undefined, s: s === "bad" && !v ? "mid" : s }; })); });
    return { name: d.name, rtl: L_fa(), cols: d.cols.map(c => c[2]), rows, freeze: { r: top + 1, c: 2 }, filter: `A${top + 1}:${X.col(n - 1)}${Math.max(top + 2, d.r1)}`, titles: [top + 1, top + 1] };
  }
  const L_fa = () => L === "fa";
  const waitRows = (R, withSec) => oldest(R).slice(0, 10).map(r => [...(withSec ? [{ v: tr(r.s.t.name) }] : []), { v: r.c.ref || "" }, { v: r.c.title }, { v: r.s.label }, { v: ownerName(r.who), s: "mid" }, { v: Math.max(0, r.s.age), s: r.red ? "red" : "int" }]);
  function headRows(title, sel) {
    return [[{ v: title, s: "title" }], [{ v: `${db.project.name ? u("xlProj", db.project.name) + "   ·   " : ""}${u("xlDate", today())}   ·   ${u("xlFilter", sel)}`, s: "sub" }], [{ v: u("xlNote"), s: "sub" }], [{ v: u("xlSnap", C.staleDays), s: "sub" }], []];
  }
  function secReport(d, name, sel) { // management report of one section
    const rows = headRows(`${u("mgmt")} – ${tr(d.t.name)}`, sel), two = (h, list) => { rows.push([{ v: h, s: "h2" }]); list.forEach(([n, o, s]) => rows.push([{ v: n, s: "label" }, st(o, s)])); rows.push([]); };
    two(u("status"), KPI(d)); two(u("byStage"), d.stages.map(s => [s.n, s, "int"]));
    if (d.qc) two(u("wqc"), d.qc.map((q, i) => [q.n, q, i === 2 && q.v ? "red" : "int"])); if (d.amts.length) two(u("amounts"), d.amts.map(a => [a.n, a, "money"]));
    const w = waitRows(d.R); if (w.length) { rows.push([{ v: u("waitTop"), s: "h2" }]); rows.push([u("ref"), u("title"), u("stageC"), u("withNow"), u("daysC")].map(v => ({ v, s: "head" }))); w.forEach(x => rows.push(x)); }
    return { name, rtl: L_fa(), cols: [30, 40, 30, 20, 14], rows, one: true };
  }
  function allReport(D, name) { // management report of the whole project
    const X = window.CC_XLSX, R = D.flatMap(d => d.R), rows = headRows(u("mgmtAll"), u("xlEvery")), all = sums(R), names = KPI(D[0]).map(k => k[0]), h = [u("section"), ...names].map(v => ({ v, s: "head" })); h.ht = 32;
    rows.push(h); const a = rows.length + 1; D.forEach(d => rows.push([{ v: tr(d.t.name), s: "label" }, ...KPI(d).map(([, o, s]) => st(o, s))])); const b = rows.length;
    const tv = [all.total, all.open, ...all.who, all.ok, all.done, all.ret, all.red, all.closed];
    rows.push([{ v: u("total"), s: "label" }, ...tv.map((v, i) => ({ v, f: `SUM(${X.col(i + 1)}${a}:${X.col(i + 1)}${b})`, s: "tot" }))], []);
    rows.push([{ v: u("byStage"), s: "h2" }]); D.forEach(d => { const l = [{ v: tr(d.t.name), s: "label" }, ...d.stages.map(s => ({ v: s.n, s: "lab2" }))]; l.ht = 40; rows.push(l, [null, ...d.stages.map(s => st(s, "int"))]); }); rows.push([]);
    const Q = D.filter(d => d.qc); if (Q.length) { rows.push([{ v: u("wqc"), s: "h2" }]); rows.push([{ v: u("section"), s: "head" }, ...Q[0].qc.map(q => ({ v: q.n, s: "head" }))]); rows[rows.length - 1].ht = 32; Q.forEach(d => rows.push([{ v: tr(d.t.name), s: "label" }, ...d.qc.map((q, i) => st(q, i === 2 && q.v ? "red" : "int"))])); rows.push([]); }
    const A = D.filter(d => d.amts.some(x => x.v)); const merges = [];
    if (A.length) { rows.push([{ v: u("amounts"), s: "h2" }]); A.forEach(d => d.amts.forEach(x => { rows.push([{ v: `${tr(d.t.name)}`, s: "label" }, { v: x.n, s: "label" }, { v: "", s: "label" }, st(x, "money"), { v: "", s: "money" }]); const k = rows.length; merges.push(`B${k}:C${k}`, `D${k}:E${k}`); })); rows.push([]); }
    const w = waitRows(R, true); if (w.length) { rows.push([{ v: u("waitTop"), s: "h2" }]); const span = x => { const [s, ref, ti, stg, who, dd] = x, k = rows.length + 1; rows.push([s, ref, ti, { ...ti, v: "" }, { ...ti, v: "" }, { ...ti, v: "" }, stg, { ...stg, v: "" }, who, dd]); merges.push(`C${k}:F${k}`, `G${k}:H${k}`); };
      span([u("section"), u("ref"), u("title"), u("stageC"), u("withNow"), u("daysC")].map(v => ({ v, s: "head" }))); w.forEach(span); }
    return { name, rtl: L_fa(), cols: [32, ...names.map(() => 14)], rows, merges, one: true };
  }
  function selText(tid) {
    const f = flt(tid), t = track(tid), p = []; if (f.q.trim()) p.push(`“${f.q.trim()}”`); if (f.stage) p.push(tr(t.stages.find(s => s.id === f.stage).name)); if (f.who) p.push(u("withWho") + ": " + ownerName(f.who)); if (f.disc) p.push(f.disc);
    if (f.kind) p.push(u(f.kind === "final" ? "kFinal" : "kTemp")); if (f.qc) p.push("QC: " + u(f.qc === "ok" ? "wqcOk" : f.qc === "no" ? "wqcNo" : "wqcNone")); if (f.status) p.push(u({ open: "remain", ok: "approvedN", done: "doneN", ret: "returned", red: "overdue", closed: "stRemoved" }[f.status])); return p.join(" + ");
  }
  function excelSheets(tid, onlyFiltered) {
    const used = new Set(), TOP = 6;
    if (tid === "all") { const m = shName(u("mgmt"), used), D = C.tracks.map(t => sec(t, rowsOf(t.id), shName(tr(t.name), used), TOP)); return [allReport(D, m), ...D.filter(d => d.R.length).map(d => detSheet(d, TOP))]; }
    const t = track(tid), R = onlyFiltered ? filtered(tid) : rowsOf(tid), m = shName(u("mgmt"), used), d = sec(t, R, shName(tr(t.name), used), 0);
    return [secReport(d, m, onlyFiltered ? selText(tid) : u("xlEvery")), detSheet(d, 0)];
  }
  // ---------- v2.4: read-only export for an AI agent (self-describing: stage names, fields, control totals) ----------
  function agentData() {
    const en = o => (o && o.en) || "", rows = db.cards.map(rowOf), clone = x => JSON.parse(JSON.stringify(x));
    const pick = f => ({ name: f.name, type: f.type, size: f.size, date: f.date, stage: f.stage, item: f.item });
    const cards = rows.map(r => { const o = clone(r.c); if (o.files) o.files = o.files.map(pick);
      o.calc = { stageName: en(r.s.st.name), owner: r.who, days: r.open ? r.s.age : 0, overdue: r.red, status: r.closed ? "removed" : r.done ? "done" : r.ret ? "returned" : "open", approved: r.ok, qc: r.qc, missingDocs: r.open ? r.s.list.filter((_, k) => !r.s.ticks[k]).map(en) : [], amount: r.amt }; const pa = paCalc(r.c); if (pa) { const q = x => Math.round(x * 1e4) / 1e4; o.calc.priceAnalysis = { labour: q(pa.o.l), equipment: q(pa.o.e), material: q(pa.o.m), transport: q(pa.o.t), indexRatio: q(pa.D), factor: pa.F, unitPrice: q(pa.price), unitPriceWithFactors: q(pa.withF), total: q(pa.total) }; } return o; });
    const totals = {}; C.tracks.forEach(t => { const R = rows.filter(r => r.c.track === t.id), m = sums(R), o = { total: m.total, open: m.open, approved: m.ok, done: m.done, returned: m.ret, overdue: m.red, removed: m.closed, withNow: {} };
      WHO.forEach((k, i) => { if (m.who[i]) o.withNow[k] = m.who[i]; }); if (t.workQC) o.qc = { approved: m.qc.ok, notInspected: m.qc.none, rejected: m.qc.no }; const live = R.filter(r => !r.closed).map(r => r.c), sum = f => Math.round(live.reduce((a, c) => a + f(c), 0) * 100) / 100;
      if (t.ipc) o.amounts = { claimed: sum(c => num(c.claimed)), certified: sum(certOf), paid: sum(c => num(c.paid)) }; else if (t.amounts) o.amounts = { claimed: sum(c => num(c.claimed)), approved: sum(c => num(c.approved)) };
      else if (t.smaj) o.amounts = { finalRecords: sum(c => c.kind === "final" ? smajAmt(c) : 0) }; else if (t.estimate) o.amounts = { estimates: sum(estTotal) };
      totals[t.id] = o; });
    const p = clone(db.project); p.files = (p.files || []).map(pick);
    return { format: "contract-compass-agent", formatVersion: 1, app: "2.5", exported: today(), overdueAfterDays: C.staleDays, defaultAdjustK: C.adjustK, disciplines: discs(),
      legend: { owners: C.owners, tracks: C.tracks.map(t => ({ id: t.id, name: en(t.name), nameFa: t.name.fa, approvedFromStage: t.okFrom, qcAfterExecution: !!t.workQC, stages: t.stages.map(x => ({ id: x.id, name: en(x.name), owner: x.owner, documents: (x.checklist || []).map(en) })) })),
        fields: { calc: "values worked out by the app on the export date; check them against the raw fields", with: "who has the item now, set by hand (overrides the stage owner)", wqc: "QC after execution: ok / no / empty = not inspected; a measurement record inherits it from linkedFrom", wqcRef: "QC report number", wo: "linked work order (card id)", linkedFrom: "site report or item this one was made from (card id)", parent: "final measurement record that contains this temporary one", kind: "temp / final", floorK: "floor coefficient, empty = 1", mat: "material id in materials", closed: "removed or merged (type, reason, into)", rows: "subcontract estimate lines: d description, u unit, q quantity, r rate", pa: "unit price analysis of a new rate, for ONE unit: unit, qty = total quantity, i0 base index, in = invoice-date index, f = total contract factors, cons = consultant unit price, sub = subcontractor price for labour + equipment, sent / got = letters. pa.rows: s l labour / e equipment / m material / t transport, d description, q quantity, p = crew presence % (l, e; empty 100) or waste % (m, t; empty 0), e = efficiency % (l, e; empty 100), r rate. Amount l,e = q x p / e x r. Amount m,t = q x (1 + p) x r / indexRatio / f. indexRatio = (1 - k) + k x in / i0, k = project.terms.adjK or defaultAdjustK; empty index or factor counts as 1", checks: "ticked documents per stage, same order as legend documents" } },
      totals, project: p, materials: db.mat.map(m => ({ ...m, calc: matCalc(m) })), cards };
  }
  async function agentExport() {
    try {
      const nm = "compass-agent_" + ((db.project.name || "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "project") + "_" + today() + ".json";
      const file = new File([JSON.stringify(agentData(), null, 1)], nm, { type: "application/json" });
      if (window.matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nm; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); toast(u("agMade"));
    } catch (e) { toast(u("xlFail")); }
  }
  // automatic sync on a computer: writes compass-agent_auto.json into a folder the user picked once
  const SY = {
    h: null, state: "off", last: "", tm: 0, ok: "showDirectoryPicker" in window,
    db() { return new Promise((ok, no) => { const r = indexedDB.open("cc_sync", 1); r.onupgradeneeded = () => r.result.createObjectStore("k"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); },
    async kv(v) { const d = await this.db(); return new Promise((ok, no) => { const t = d.transaction("k", v === undefined ? "readonly" : "readwrite"), st = t.objectStore("k"), q = v === undefined ? st.get("dir") : v === null ? st.delete("dir") : st.put(v, "dir"); t.oncomplete = () => { d.close(); ok(q.result); }; t.onerror = () => { d.close(); no(t.error); }; }); },
    bar() { let b = $("#syBar"); if (this.state !== "ask") { if (b) b.remove(); return; } if (b) return; b = document.createElement("button"); b.id = "syBar"; b.className = "btn small"; b.style.cssText = "display:block;margin:10px auto 0"; b.textContent = u("syAgain"); b.onclick = async () => { if (await this.h.requestPermission({ mode: "readwrite" }) === "granted") { this.state = "on"; this.bar(); this.write(); } }; $("#main").before(b); },
    async start() { if (!this.ok) return; try { this.h = await this.kv(); if (!this.h) return; this.state = await this.h.queryPermission({ mode: "readwrite" }) === "granted" ? "on" : "ask"; this.bar(); if (this.state === "on") this.write(); } catch (e) { this.state = "off"; } },
    later() { if (this.state !== "on") return; clearTimeout(this.tm); this.tm = setTimeout(() => this.write(), 3000); },
    async write() { if (this.state !== "on" || !db.cards.length) return true; try { const f = await this.h.getFileHandle("compass-agent_auto.json", { create: true }), w = await f.createWritable(); await w.write(JSON.stringify(agentData(), null, 1)); await w.close(); this.last = new Date().toTimeString().slice(0, 5); return true; } catch (e) { this.state = "ask"; this.bar(); toast(u("syFail")); return false; } },
    async pick() { try { const h = await window.showDirectoryPicker({ id: "compass-agent", mode: "readwrite" }); await this.kv(h); this.h = h; this.state = "on"; this.bar(); if (await this.write()) toast(u("syDone")); settings(); } catch (e) { if (!e || e.name !== "AbortError") toast(u("syFail")); } },
    async off() { await this.kv(null); this.h = null; this.state = "off"; this.bar(); settings(); },
    html() { return !this.ok ? `<p class="muted">${u("syNo")}</p>` : this.state === "off" ? `<div class="row"><button class="btn sec" data-syc>${u("syConn")}</button></div><p class="muted">${u("syNote")}</p>` : `<div class="row"><span class="sp muted">${u("syOn", esc(this.h.name), this.last || "–")}</span><button class="btn small sec" data-syx>${u("syOff")}</button></div>`; }
  };
  async function makeExcel(tid, onlyFiltered) {
    try {
      const blob = await window.CC_XLSX.build(excelSheets(tid, onlyFiltered)), t = track(tid);
      const nm = ["Contract-Compass", (db.project.name || "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 40), t ? t.name.en.replace(/[^A-Za-z]+/g, "-") : "All", onlyFiltered ? "filtered" : "", today()].filter(Boolean).join("_") + ".xlsx";
      const file = new File([blob], nm, { type: blob.type });
      if (window.matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nm; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); toast(u("xlMade"));
    } catch (e) { toast(u("xlFail")); }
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
      ${!s.last ? `<div class="row"><label for="cw">${u("withNow")}</label><select id="cw" data-with style="width:auto;margin:0">${opt("", u("byStageDef", ownerName(c.returned ? "us" : s.st.owner || "us")), !c.with)}${WHO.map(k => opt(k, ownerName(k), c.with === k)).join("")}</select></div>` : ""}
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
      const wh = root.querySelector("[data-with]"); if (wh) wh.onchange = () => { if (wh.value) c.with = wh.value; else delete c.with; log(c, u("withNow") + " " + ownerName(wh.value || s.st.owner)); save(); render(); openCard(id); };
      root.querySelectorAll("[data-chk]").forEach(b => b.onchange = () => { (c.checks[s.st.id] = c.checks[s.st.id] || [])[b.dataset.chk] = b.checked; save(); render(); });
      root.querySelectorAll("[data-amt]").forEach(b => b.onchange = () => { c[b.dataset.amt] = b.value.replace(/[^\d.]/g, ""); log(c, b.previousElementSibling.textContent + ": " + money(c[b.dataset.amt])); save(); render(); openCard(id); });
      const n = root.querySelector("[data-notes]"); n.onchange = () => { c.notes = n.value; save(); };
      const ai = root.querySelector("[data-ai]"); if (ai) ai.onclick = () => copy(buildPrompt(c, s));
      root.querySelector("[data-share]").onclick = () => shareAI(c, s);
      const asb = root.querySelector("[data-asb]"); if (asb) asb.onchange = () => { c.asbuiltPending = !asb.checked; log(c, "Added to as-built"); save(); render(); openCard(id); };
      const rt = root.querySelector("[data-ret]"); if (rt) rt.onclick = () => { const q = window.prompt(u("reqQ"), "");
        if (q === null) return; c.returned = true; c.rev = (c.rev || 0) + 1; c.stageDate = today(); delete c.with;
        q.split("\n").map(x => x.trim()).filter(Boolean).forEach(x => (c.reqDocs = c.reqDocs || []).push({ t: x, ok: false, rev: c.rev }));
        log(c, "↩ Returned with comments (rev " + c.rev + ")"); save(); render(); openCard(id); };
      const rs = root.querySelector("[data-resub]"); if (rs) rs.onclick = () => { c.returned = false; c.stageDate = today(); delete c.with; log(c, "Resubmitted (rev " + c.rev + ")"); save(); render(); openCard(id); };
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
    if (t.id === "var") { const a = c.pa || {}, r = paCalc(c), P = (k, l, x) => `<label>${u(l)}</label><input ${x ? "" : `inputmode="decimal" `}data-p="${k}" value="${esc(a[k] ?? "")}">`;
      h += `<details class="pa" style="margin-top:12px" ${paOpen === c.id ? "open" : ""}><summary><b>${u("pa")}</b>${r ? ` <span class="muted">· ${u("paUnit", two(r.price))}</span>` : ""}</summary><div class="muted">${u("paHint")}</div><div class="amts">${P("unit", "unit", 1)}${P("qty", "qty")}${P("i0", "i0")}${P("in", "paIn")}${P("f", "paF")}</div>
        <div style="overflow-x:auto"><table class="sum est"><tr><th>${u("paType")}</th><th>${u("desc")}</th><th>${u("qty")}</th><th>${u("paPct")}</th><th>${u("paEff")}</th><th>${u("rate")}</th><th>${u("amount")}</th><th></th></tr>` +
        (a.rows || []).map((x, k) => { const own = !x.s || x.s === "l" || x.s === "e", I = (f, w, txt) => `<td><input ${txt ? "" : `inputmode="decimal" `}style="min-width:${w}px" data-pr="${k}" data-k="${f}" value="${esc(x[f] ?? "")}"${f === "p" ? ` placeholder="${own ? 100 : 0}"` : f === "e" ? ` placeholder="100"` : ""}></td>`;
          return `<tr><td><select data-pr="${k}" data-k="s" style="margin:0;padding:4px;min-width:118px">${PT.map(y => opt(y, ptName(y), (x.s || "l") === y)).join("")}</select></td>${I("d", 130, 1)}${I("q", 58)}${I("p", 58)}${own ? I("e", 58) : "<td>–</td>"}${I("r", 70)}<td data-pamt="${k}">${two(r ? r.rows[k] : 0)}</td><td><a data-pdel="${k}">✕</a></td></tr>`; }).join("") +
        `</table></div><div class="row" style="flex-wrap:wrap">${PT.map(y => `<button class="btn small sec" data-padd="${y}">+ ${ptName(y)}</button>`).join("")}</div>` +
        `<div data-pares>${paRes(c)}</div>` +
        `<div class="amts">${P("cons", "paCons")}${P("sub", "paSub")}${P("sent", "paSent", 1)}${P("got", "paGot", 1)}</div></details>`; }
    if (t.adjust) { const a = c.adj || {}, r = adjCalc(c);
      h += `<div style="margin-top:10px"><b>${u("adj")}</b></div><div class="amts"><label>${u("period")}</label><input data-a="p" value="${esc(a.p || "")}" placeholder="1405-Q1">
        <label>${u("i0")}</label><input inputmode="decimal" data-a="i0" value="${esc(a.i0 || "")}"><label>${u("in")}</label><input inputmode="decimal" data-a="in" value="${esc(a.in || "")}">
        <label>${u("kCoef")}</label><input inputmode="decimal" data-a="k" value="${esc(a.k ?? "")}" placeholder="${C.adjustK}"></div><div class="muted">${u("adjFormula")}</div>` +
        (r ? `<div class="badge ${r.v >= 0 ? "" : "warn"}">${u("adjRes", money(r.v), r.v >= 0 ? u("adjDir") : u("adjInv"), money(r.total))}</div>` : ""); }
    if (c.closed) h += `<div class="next" style="background:#eee;color:#333">${u(c.closed.type === "merged" ? "rmMerged" : "rmRemoved")}${c.closed.reason ? ": " + esc(c.closed.reason) : ""}${c.closed.to ? "<br>" + u("mergedInto", esc((byId(c.closed.to) || {}).title || "")) : ""}</div>`;
    return h;
  }
  let paOpen = "";
  function paRes(c) { const a = c.pa || {}, r = paCalc(c); return (r ? `<div class="next" style="margin-top:8px"><b>${u("paUnit", two(r.price))}</b> · ${u("paFac", two(r.withF))}<div class="muted">${u("paSum", two(r.o.l), two(r.o.e), two(r.o.m), two(r.o.t))}</div>${num(a.qty) ? `<div>${u("paTot", two(r.total))}</div><button class="btn small sec" data-puse style="margin-top:6px">${u("paUse")}</button>` : ""}</div><div class="muted">${u("paRule", r.D.toFixed(4))}</div>` + r.w.map(([q, x]) => `<div class="badge ${q}" style="display:block;margin-top:4px;white-space:normal">${x}</div>`).join("") : ""); }
  function bindExtra(root, c, s, id) {
    const re = () => { const m = $("#modal"), q = m && (m.querySelector(".sheet") || m), y = q ? q.scrollTop : 0; save(); render(); openCard(id); const m2 = $("#modal"), q2 = m2 && (m2.querySelector(".sheet") || m2); if (q2) q2.scrollTop = y; };
    const dec = v => v.replace(/[۰-۹]/g, x => "۰۱۲۳۴۵۶۷۸۹".indexOf(x)).replace(/٫/g, ".").replace(/[^\d.]/g, ""), PA = () => (c.pa = c.pa || { rows: [] });
    // numbers are updated in place, so the next field keeps the focus
    const upd = () => { save(); render(); const r = paCalc(c); root.querySelectorAll("[data-pamt]").forEach(d => { d.textContent = two(r ? r.rows[d.dataset.pamt] : 0); }); root.querySelector("[data-pares]").innerHTML = paRes(c); const m = root.querySelector("details.pa summary .muted"); if (m && r) m.textContent = "· " + u("paUnit", two(r.price)); use(); };
    root.querySelectorAll("[data-p]").forEach(b => b.onchange = () => { const k = b.dataset.p; b.value = PA()[k] = ["unit", "sent", "got"].includes(k) ? b.value.trim() : dec(b.value); upd(); });
    root.querySelectorAll("[data-pr]").forEach(b => b.onchange = () => { const k = b.dataset.k; if (k !== "s" && k !== "d") b.value = dec(b.value); c.pa.rows[b.dataset.pr][k] = b.value; if (k === "s") re(); else upd(); });
    root.querySelectorAll("[data-pdel]").forEach(b => b.onclick = () => { c.pa.rows.splice(Number(b.dataset.pdel), 1); re(); });
    root.querySelectorAll("[data-padd]").forEach(b => b.onclick = () => { const a = PA(); (a.rows = a.rows || []).push({ s: b.dataset.padd }); a.rows.sort((x, y) => PT.indexOf(x.s || "l") - PT.indexOf(y.s || "l")); re(); });
    const use = () => { const pu = root.querySelector("[data-puse]"); if (pu) pu.onclick = () => { c.claimed = String(Math.round(paCalc(c).total * 100) / 100); log(c, u("claimedAmt") + ": " + two(num(c.claimed)) + " (" + u("pa").replace(/^\S+ /, "") + ")"); re(); }; }; use();
    root.querySelectorAll("details.pa").forEach(b => b.ontoggle = () => { paOpen = b.open ? c.id : ""; });
    root.querySelectorAll("[data-req]").forEach(b => b.onchange = () => { c.reqDocs[b.dataset.req].ok = b.checked; save(); });
    root.querySelectorAll("[data-x]").forEach(b => b.onchange = () => { const k = b.dataset.x; c[k] = b.value; if (k === "kind" && b.value === "final") c.parent = "";
      log(c, k + ": " + (b.options[b.selectedIndex] || {}).text); if (k === "parent" && b.value && c.stage === "signed") { c.stage = "inipc"; c.stageDate = today(); delete c.with; } re(); });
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
  function paText(c) { const r = paCalc(c); if (!r) return []; const a = c.pa, strip = x => x.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    return [`- ${u("pa").replace(/^\S+ /, "")}: ${u("paUnit", two(r.price))}${a.unit ? " / " + a.unit : ""} (${u("paSum", two(r.o.l), two(r.o.e), two(r.o.m), two(r.o.t))})`, ...a.rows.map((x, k) => `  · ${ptName(x.s || "l")}: ${x.d || "–"} · ${x.q || 0} × ${x.r || 0} → ${two(r.rows[k])}`), num(a.cons) ? `- ${u("paCons")}: ${two(num(a.cons))}` : "", ...r.w.map(x => "- ⚠ " + strip(x[1]))].filter(Boolean); }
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
      c.claimed ? `- مبلغ ادعا: ${c.claimed}` : "", c.approved ? `- مبلغ تأییدشده: ${c.approved}` : "", ...paText(c), c.consultant ? `- مبلغ مشاور: ${c.consultant}` : "", c.pm ? `- مبلغ مدیر طرح: ${c.pm}` : "", c.client ? `- مبلغ کارفرما: ${c.client}` : "", c.paid ? `- پرداخت‌شده: ${c.paid}` : "",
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
      c.claimed ? `- Claimed amount: ${c.claimed}` : "", c.approved ? `- Approved amount: ${c.approved}` : "", ...paText(c),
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
    c.stage = t.stages[i].id; c.stageDate = today(); c.returned = false; delete c.with; log(c, "→ " + tr(t.stages[i].name)); save(); render(); openCard(c.id);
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
      <div class="row" style="margin-top:10px"><button class="btn sec" data-agent>${u("agBtn")}</button></div><p class="muted">${u("agNote")}</p>
      ${SY.html()}
      <label style="display:block;margin-top:14px">${u("language")}</label><select data-lang><option value="en" ${L === "en" ? "selected" : ""}>English</option><option value="fa" ${L === "fa" ? "selected" : ""}>فارسی</option></select>
      <label style="display:block;margin-top:14px">${u("discLines")}</label><textarea rows="5" data-discs>${esc(discs().join("\n"))}</textarea>
      <button class="btn small" data-savediscs>${u("saveDisc")}</button>
      <p class="muted" style="margin-top:14px">${u("cfgNote")}</p>
      <p class="muted">Contract Compass v2.5 · by Omid Eghbali</p>`;
    sheet(h, root => {
      root.querySelector("[data-lang]").onchange = e => { setLang(e.target.value); settings(); };
      root.querySelector("[data-savediscs]").onclick = () => { db.disciplines = root.querySelector("[data-discs]").value.split("\n").map(x => x.trim()).filter(Boolean); save(); toast(u("tDiscSaved")); render(); };
      root.querySelector("[data-exp]").onclick = async () => {
        const out = JSON.parse(JSON.stringify(db)); out.fileData = {};
        for (const c of db.cards.concat([db.project])) for (const f of c.files || []) { const b = await FS.get(f.id).catch(() => null); if (b) out.fileData[f.id] = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }); }
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: "application/json" }));
        a.download = "contract-compass-backup-" + today() + ".json"; a.click();
      };
      root.querySelector("[data-agent]").onclick = agentExport;
      const yc = root.querySelector("[data-syc]"), yx = root.querySelector("[data-syx]"); if (yc) yc.onclick = () => SY.pick(); if (yx) yx.onclick = () => SY.off();
      root.querySelector("[data-imp]").onchange = e => {
        const f = e.target.files[0]; if (!f) return; const r = new FileReader();
        r.onload = async () => { try { const d = JSON.parse(r.result); if (d.format === "contract-compass-agent") { toast(u("agNoRestore")); return; } if (!d.cards) throw 0; d.mat = d.mat || []; d.project = d.project || newProject(); const fd = d.fileData || {}; delete d.fileData;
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
    if (trackClick(e)) return;
    const v = e.target.closest("[data-v]"); const o = e.target.closest("[data-open]");
    if (o) { openCard(o.dataset.open); return; }
    if (v) { view = v.dataset.v; render(); window.scrollTo(0, 0); }
  });
  document.addEventListener("change", e => { if (e.target.matches("[data-ff]")) { const f = flt(view); f[e.target.dataset.ff] = e.target.value; f.n = PAGE; listOnly(); } });
  document.addEventListener("input", e => { if (e.target.matches("[data-q]")) { const f = flt(view); f.q = e.target.value; f.n = PAGE; clearTimeout(qT); qT = setTimeout(listOnly, 150); } });
  $("#fab").onclick = () => view === "mat" ? newMat() : newCard(view);
  $("#setBtn").onclick = settings;
  function setLang(l) { L = l; db.lang = l; save(); applyLang(); render(); }
  const lb = $("#langBtn"); if (lb) lb.onclick = () => { closeSheet(); setLang(L === "fa" ? "en" : "fa"); };
  applyLang();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  render();
  SY.start();
})();
