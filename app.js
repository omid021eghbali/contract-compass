// Contract Compass – app logic. Content lives in config.js.
(function () {
  const C = window.CC_CONFIG, KEY = "cc_data_v1";
  let L = "en";
  // UI texts: [English, Persian]. {0}, {1} = values
  const U = {
    overview: ["Overview", "نمای کلی"], nextSteps: ["Next steps", "قدم‌های بعدی"], nextStepsSub: ["Every open item and what to do next.", "همه‌ی کارهای باز و قدم بعدی هر کدام."],
    attention: ["Needs attention", "نیاز به توجه"], daysIn: ["{0} days in “{1}”", "{0} روز در «{1}»"], addAsbuilt: [" · add to as-built drawings", " · به نقشه‌ی ازبیلت اضافه شود"],
    open: ["{0} open", "{0} باز"], claimed: ["Claimed", "ادعاشده"], clientApproved: ["Client approved", "تأیید کارفرما"], paid: ["Paid", "پرداخت‌شده"],
    noItemsHome: ["No items yet. Open a section in the menu and add the first one.", "هنوز موردی نیست. یک بخش را از منو باز کن و اولین مورد را اضافه کن."],
    stages: ["Stages", "مراحل"], noItems: ["No items yet.", "هنوز موردی نیست."], completed: ["✓ Completed", "✓ تمام‌شده"],
    docsMissing: [" · {0} document(s) missing", " · {0} مدرک ناقص"], daysWaiting: [" · {0} days waiting", " · {0} روز انتظار"], fromReport: ["from site report: {0}", "از صورت‌جلسه: {0}"],
    summary: ["Summary by discipline", "خلاصه به تفکیک رشته"], returned: ["Returned", "برگشتی"], total: ["Total", "جمع"], allDisc: ["All disciplines", "همه‌ی رشته‌ها"],
    ball: ["Ball", "دست"], close: ["Close", "بستن"], ref: ["Ref", "شماره"], since: ["since", "از"], discipline: ["Discipline", "رشته"], preparedBy: ["Prepared by", "تهیه‌کننده"],
    stage: ["Stage {0}/{1}", "مرحله {0} از {1}"], ballCourt: ["Ball in court", "الان دست"],
    retBox: ["↩ Returned with comments (revision {0}). Fix the comments and resubmit.", "↩ با نظر برگشت خورده (بازنگری {0}). نظرات را اصلاح و دوباره ارسال کن."],
    retLabel: ["Returned with comments", "برگشت با نظر"], retNext: ["Fix the consultant's comments and resubmit.", "نظرات مشاور را اصلاح و دوباره ارسال کن."],
    aiReply: ["Copy AI prompt for the reply", "کپی دستور هوش مصنوعی برای پاسخ"], resubmitted: ["Resubmitted", "دوباره ارسال شد"],
    checklist: ["Checklist", "چک‌لیست"], attachDoc: ["Attach a file to this document", "پیوست فایل برای این مدرک"],
    sendAI: ["Send to AI (text + files)", "ارسال به هوش مصنوعی (متن + فایل)"], copyText: ["Copy text only", "فقط کپی متن"],
    sendAIsub: ["Opens the share menu: choose Claude or ChatGPT. The card details and all attached files go together.", "منوی Share باز می‌شود: Claude یا ChatGPT را انتخاب کن. اطلاعات کارت و همه‌ی فایل‌ها با هم می‌روند."],
    amtClaimedUs: ["Claimed (us)", "ادعای ما"], consultant: ["Consultant", "مشاور"], pm: ["Project manager", "مدیر طرح"], client: ["Client", "کارفرما"],
    claimedAmt: ["Claimed amount", "مبلغ ادعا"], approvedAmt: ["Approved amount", "مبلغ تأییدشده"],
    reduced: ["{0} reduced it by {1} ({2}%) → find the items and re-claim next period", "{0} مبلغ {1} ({2}٪) کم کرده ← آیتم‌ها را پیدا و دوره‌ی بعد دوباره ادعا کن"],
    unpaid: ["Unpaid: {0}", "پرداخت‌نشده: {0}"], asbuiltDone: ["Added to as-built drawings", "به نقشه‌ی ازبیلت اضافه شد"],
    attachments: ["Attachments ({0})", "پیوست‌ها ({0})"], attachFiles: ["Attach files", "پیوست فایل"], filesHint: ["PDF, photos, drawings, Excel… stored on this device.", "PDF، عکس، نقشه، Excel… روی همین دستگاه ذخیره می‌شود."],
    notes: ["Notes", "یادداشت"], back: ["← Back", "→ قبلی"], nextMissing: ["Next stage (documents missing)", "مرحله‌ی بعد (مدارک ناقص)"], next: ["Next stage →", "مرحله‌ی بعد ←"],
    history: ["History", "سابقه"], del: ["Delete item", "حذف مورد"], delConfirm: ["Delete this item? This cannot be undone.", "این مورد حذف شود؟ قابل برگشت نیست."],
    removeQ: ["Remove {0}?", "{0} حذف شود؟"], removed: ["Removed {0}", "{0} حذف شد"], created: ["Created", "ساخته شد"], createdFromReport: ["Created from site work report", "از صورت‌جلسه‌ی اجرایی ساخته شد"],
    newT: ["New: {0}", "جدید: {0}"], title: ["Title", "عنوان"], refOpt: ["Reference (optional)", "شماره / مرجع (اختیاری)"], 
    descOpt: ["Description (optional)", "شرح (اختیاری)"], date: ["Date", "تاریخ"], locOpt: ["Location (optional)", "محل (اختیاری)"], 
    filesOpt: ["Attach files (optional)", "پیوست فایل (اختیاری)"], name: ["Name", "نام"],
    extraWork: ["Contains work outside the drawings or contract (creates a variation item automatically)", "شامل کار خارج از نقشه یا قرارداد است (کارت کار اضافه خودکار ساخته می‌شود)"],
    add: ["Save", "ذخیره"], needTitle: ["Enter a title first.", "اول عنوان را بنویس."], varCreated: ["Variation item created", "کارت کار اضافه ساخته شد"], extraPrefix: ["Extra work – ", "کار اضافه – "],
    settings: ["Settings & backup", "تنظیمات و پشتیبان"], dataNote: ["Your data and attached files are stored only on this device. Download a backup regularly (it includes the files).", "اطلاعات و فایل‌ها فقط روی همین دستگاه ذخیره می‌شوند. مرتب پشتیبان بگیر (فایل‌ها هم داخلش هستند)."],
    dl: ["Download backup", "دانلود پشتیبان"], restore: ["Restore backup", "بازگردانی پشتیبان"], dcT: ["Disciplines", "رشته‌ها"], dcQ: ["Which disciplines does this project have?", "این پروژه چه رشته‌هایی دارد؟"], dcH: ["First choose the contract type, then tap the disciplines you need. You can change them later under Project.", "اول نوع قرارداد را انتخاب کن، بعد رشته‌هایی را که لازم داری بزن. بعداً در صفحه‌ی پروژه می‌توانی عوضشان کنی."], dcUs: ["Usual for this contract", "معمول این قرارداد"], dcMore: ["More disciplines", "رشته‌های دیگر"], dcTap: ["Usual for this contract. Tap to add:", "معمول این قرارداد. بزن تا اضافه شود:"], dcNo: ["No disciplines yet.", "هنوز رشته‌ای نیست."], dcRen: ["Rename", "تغییر اسم"], dcUse: ["In use: {0}. It can be deleted only when nothing uses it.", "استفاده‌شده: {0}. فقط وقتی خالی باشد پاک می‌شود."], dcCant: ["In use. Change the discipline of its items first.", "در حال استفاده است. اول رشته‌ی موردهایش را عوض کن."], dcHave: ["This discipline is already there.", "این رشته از قبل هست."],
    
    language: ["Language", "زبان"],
    tCopied: ["Prompt copied", "دستور کپی شد"], tNoSave: ["Could not save on this device", "روی این دستگاه ذخیره نشد"], tRestored: ["Backup restored", "پشتیبان بازگردانی شد"],
    tBadBackup: ["Not a valid backup file", "فایل پشتیبان معتبر نیست"], tNoFile: ["File not found on this device", "فایل روی این دستگاه پیدا نشد"], tNoStore: ["Could not store {0}", "{0} ذخیره نشد"],
    tNoShareFiles: ["Text copied – this browser can't share files, attach them manually", "متن کپی شد – این مرورگر فایل نمی‌فرستد، فایل‌ها را دستی پیوست کن"], copyThis: ["Copy this prompt:", "این متن را کپی کن:"],
    
    // ---- v3 look ----
    tagline: ["From site work to payment", "از کار سایت تا پرداخت"],
    menu: ["Sections", "بخش‌ها"], byDisc: ["By discipline", "به تفکیک رشته"], bySec: ["By section", "به تفکیک بخش"], lDone: ["done", "تمام"], lOpen: ["open", "باز"], lLate: ["overdue", "معطل"], goSec: ["Open this section", "باز کردن این بخش"], seeRep: ["More in reports", "بیشتر در گزارش"],
    nextUp: ["Next: {0}", "بعدی: {0}"], whole: ["Whole project", "کل پروژه"], aiHead: ["AI help", "کمک هوش مصنوعی"],
    // ---- v2 ----
    reports: ["Reports", "گزارش"], materials: ["Material reconciliation", "بالانس متریال"], materialsS: ["Materials", "متریال"],
    rmBtn: ["✕ Removed / merged", "✕ حذف / ادغام"], rmQ: ["Removed or merged?", "حذف شد یا ادغام؟"], rmRemoved: ["Removed", "حذف‌شده"], rmMerged: ["Merged", "ادغام‌شده"],
    rmReason: ["Reason (who / why)", "دلیل (چه کسی / چرا)"], rmInto: ["Merged into", "ادغام در"], rmNone: ["— none —", "— هیچ —"], rmUndo: ["Undo (reopen)", "برگرداندن (باز کردن)"], rmSave: ["Save", "ذخیره"],
    rmBy: ["{0}: {1}", "{0}: {1}"], mergedInto: ["→ merged into: {0}", "← ادغام در: {0}"],
    wo: ["Work order", "دستور کار"], woUnk: ["There is a work order, not known yet", "دستور کار هست، هنوز نمی‌دانم کدام"], woFill: ["Complete the work order number", "شماره‌ی دستور کار را کامل کن"], woNone: ["— no work order —", "— بدون دستور کار —"], linkedItems: ["Linked items", "موارد لینک‌شده"], notIncluded: ["Not yet in a site report or measurement record", "هنوز در صورت‌جلسه یا صورت‌مجلس نیامده"],
    tempNoFinal: ["Temp. not in a final", "موقت بدون قطعی"], kind: ["Type", "نوع"], kTemp: ["Temporary", "موقت"], kFinal: ["Final", "قطعی"], inFinal: ["Goes into final record", "داخل صورت‌مجلس قطعی"], finalNone: ["— not yet —", "— هنوز نه —"],
    tempsIn: ["Temporary records in this final ({0})", "صورت‌مجلس‌های موقت داخل این قطعی ({0})"], copyList: ["Copy final list", "کپی لیست قطعی"], noFinal: ["Not yet in a final record", "هنوز در صورت‌مجلس قطعی نیست"],
    makeSmaj: ["Create measurement record from this report", "ساخت صورت‌مجلس از این صورت‌جلسه"], smajMade: ["Measurement record created", "صورت‌مجلس ساخته شد"], smajLinks: ["Measurement records: {0}", "صورت‌مجلس‌ها: {0}"],
    material: ["Material", "متریال"], matNone: ["— no material —", "— بدون متریال —"], qty: ["Quantity", "مقدار"], rate: ["Unit rate", "فی (قیمت واحد)"], floorK: ["Floor coefficient", "ضریب طبقات"], amount: ["Amount", "مبلغ"],
    floorHint: ["Quantity × rate × floor coefficient (1 = no coefficient)", "مقدار × فی × ضریب طبقات (۱ = بدون ضریب)"],
    adj: ["Price adjustment", "تعدیل"], i0: ["Base index", "شاخص پایه"], in: ["Current index", "شاخص دوره"], kCoef: ["Coefficient", "ضریب"], period: ["Period", "دوره"], baseAmt: ["Base amount", "مبلغ مبنا"],
    adjRes: ["Adjustment: {0} ({1}) → total {2}", "تعدیل: {0} ({1}) ← جمع {2}"], adjDir: ["direct +", "مستقیم +"], adjInv: ["inverse −", "معکوس −"], adjFormula: ["Adjustment = amount × [ ( current index − base index ) ÷ base index ] × coefficient", "تعدیل = مبلغ × [ ( شاخص دوره − شاخص پایه ) ÷ شاخص پایه ] × ضریب"],
    items: ["Items", "آیتم‌ها"], addRow: ["+ Row", "+ ردیف"], desc: ["Description", "شرح"], unit: ["Unit", "واحد"], estTotal: ["Total price: {0}", "جمع قیمت: {0}"],
    reqDocs: ["Documents requested by the consultant", "مدارک خواسته‌شده توسط مشاور"], reqQ: ["Which documents did the consultant ask for? (one per line, optional)", "مشاور چه مدارکی خواسته؟ (هر خط یکی، اختیاری)"],
    rTitle: ["Reports", "گزارش‌ها"], rOpen: ["Open", "باز"], rDone: ["Done", "تمام"], rRemoved: ["Removed/merged", "حذف/ادغام"], rRed: ["Overdue or returned", "معطل یا برگشتی"], rWhy: ["Overdue or returned: why", "معطل یا برگشتی: چرا"],
    whyStale: ["waiting > {0} days", "بیش از {0} روز انتظار"], whyRet: ["returned with comments", "برگشت با نظر"], byStage: ["By stage", "به تفکیک مرحله"],
    smajTable: ["Measurement records by discipline", "صورت‌مجلس‌ها به تفکیک رشته"], woOpen: ["Work orders not yet in a record: {0}", "دستور کارهای بدون صورت‌جلسه/صورت‌مجلس: {0}"],
    varAmt: ["New rates – claimed {0} · approved {1}", "قیمت جدید – ادعا {0} · تأیید {1}"],
    matTitle: ["Material reconciliation", "بالانس متریال"], matSub: ["Received is the sum of “Materials on site” items; installed is the sum of final measurement records. Enter what was issued to / returned by subcontractors.", "دریافتی = جمع کارت‌های «ورود کالا»؛ نصب‌شده = جمع صورت‌مجلس‌های قطعی. تحویل به پیمانکار جزء و برگشتی را وارد کن."],
    matName: ["Material name", "نام متریال"], received: ["Received", "دریافتی"], issued: ["Issued to subcontractor", "تحویل به پیمانکار جزء"], returnedQ: ["Returned", "برگشتی"], installed: ["Installed", "نصب‌شده"],
    allowW: ["Allowed wastage %", "درصد پرت مجاز"], stock: ["Our stock", "موجودی ما"], waste: ["Wastage", "پرت"], ok: ["✓ Acceptable", "✓ قابل قبول"], notOk: ["✗ Over the limit", "✗ بیش از حد مجاز"],
    matAdd: ["Add material", "افزودن متریال"], matRecord: ["Copy balance record", "کپی صورت‌مجلس بالانس"], matDel: ["Delete material", "حذف متریال"], noMat: ["No materials yet. Press + to add one.", "هنوز متریالی نیست. + را بزن."],
    wqc: ["QC after execution", "QC بعد از اجرا"], wqcNone: ["Not inspected yet", "هنوز بازرسی نشده"], wqcOk: ["Approved", "تأیید شد"], wqcNo: ["Rejected – needs rework", "رد شد – نیاز به اصلاح"],
    wqcRef: ["QC report no.", "شماره گزارش QC"], wqcMiss: ["No QC after execution", "QC بعد از اجرا ندارد"], wqcBad: ["✗ QC rejected – rework before claiming", "✗ QC رد شده – قبل از ادعا اصلاح شود"], wqcGood: ["✓ QC after execution approved", "✓ QC بعد از اجرا تأیید شد"],
    wqcFrom: ["QC is taken from the linked site work report. Choose here only to change it.", "QC از صورت‌جلسه اجرایی مرتبط خوانده شده. فقط برای تغییر، اینجا انتخاب کن."], wqcHint: ["Attach the QC report with 📎 in the checklist.", "گزارش QC را با 📎 در چک‌لیست پیوست کن."],
    rBoth: ["Tables + charts", "جدول + نمودار"], rTab: ["Tables", "جدول"], rCh: ["Charts", "نمودار"], rAll: ["All items", "همه‌ی کارت‌ها"], rWait: ["Open", "باز"],
    rIpc: ["Payment applications: claimed / certified", "صورت‌وضعیت‌ها: ادعا / تأیید"], rClaim: ["Claimed", "ادعا"], rCert: ["Certified (latest)", "تأیید (آخرین)"], rDiff: ["Difference", "اختلاف"], rNoData: ["No items yet. Add items and the tables and charts fill in by themselves.", "هنوز کارتی نیست. کارت اضافه کن تا جدول‌ها و نمودارها خودکار پر شوند."],
    project: ["Project", "پروژه"], pTitle: ["Project & contract", "پروژه و قرارداد"], pName: ["Project name", "نام پروژه"],
    pTerms: ["Key contract terms", "شرایط کلیدی قرارداد"], timeBar: ["Notice time bar (days)", "مهلت اعلام (روز)"], retention: ["Retention %", "درصد حسن انجام کار"],
    mosPct: ["Materials on site %", "درصد مصالح پای کار"], ohp: ["Overheads & profit %", "بالاسری و سود %"], labour: ["Labour rate / man-hour", "نرخ نفر-ساعت"],
    adjKp: ["Price adjustment coefficient", "ضریب تعدیل"], wasteP: ["Allowed wastage %", "درصد پرت مجاز"], pNotes: ["Other key clauses (clause no. + short note)", "بندهای مهم دیگر (شماره بند + توضیح کوتاه)"],
    pFiles: ["Contract documents", "مدارک قرارداد"], prices: ["Price list", "فهرست‌بها"], item: ["Item", "ردیف"], matRate: ["Material rate", "فی مصالح"],
    invoices: ["Invoices", "فاکتورها"], invNo: ["Invoice no.", "شماره فاکتور"], supplier: ["Supplier", "تأمین‌کننده"], linked: ["Linked item", "کارت مرتبط"],
    noRows: ["No rows yet.", "هنوز ردیفی نیست."], files: ["Files", "فایل‌ها"],
    // ---- v2.5: unit price analysis inside a new-rate card ----
    pa: ["Price analysis", "آنالیز قیمت"], paHint: ["For ONE unit of the item. Labour and equipment at base-date rates, material and transport from the invoices. Empty presence and efficiency = 100, empty waste = 0.", "برای یک واحد از آیتم. نیرو و ماشین با نرخ دوره‌ی مبنا، مصالح و حمل از روی فاکتور. حضور و راندمان خالی = ۱۰۰، پرت خالی = ۰."],
    paL: ["Labour", "نیروی انسانی"], paE: ["Equipment", "ماشین‌آلات"], paM: ["Material", "مصالح"], paT: ["Transport", "حمل"], paType: ["Type", "نوع"], paPct: ["Presence / waste %", "حضور / پرت ٪"], paEff: ["Efficiency %", "راندمان ٪"],
    paF: ["Contract factors (total)", "ضرایب پیمان (کل)"], paIn: ["Invoice-date index", "شاخص دوره‌ی فاکتور"], paCons: ["Consultant unit price", "بهای واحد مشاور"], paSub: ["Subcontractor price (labour + equipment)", "قیمت پیمانکار جزء (نیرو + ماشین)"],
    paSent: ["Letter sent (no., date)", "نامه‌ی ارسال (شماره، تاریخ)"], paGot: ["Letter received (no., date)", "نامه‌ی دریافت (شماره، تاریخ)"],
    paSum: ["Labour {0} + equipment {1} + material {2} + transport {3}", "نیرو {0} + ماشین {1} + مصالح {2} + حمل {3}"], paUnit: ["Unit price: {0}", "بهای واحد: {0}"], paFac: ["with factors: {0}", "با ضرایب: {0}"], paTot: ["Total for the quantity: {0}", "جمع برای کل مقدار: {0}"],
    paRule: ["Base price = ( invoice price ÷ index ratio ) ÷ contract factors, so nothing is counted twice. Index ratio = ( 1 − k ) + [ k × ( invoice-date index ÷ base index ) ] = {0}", "قیمت مبنا = ( قیمت فاکتور ÷ نسبت شاخص ) ÷ ضرایب پیمان، تا چیزی دو بار حساب نشود. نسبت شاخص = ( ۱ − k ) + [ k × ( شاخص دوره‌ی فاکتور ÷ شاخص پایه ) ] = {0}"], paUse: ["Use total as claimed amount", "جمع را در مبلغ ادعا بگذار"],
    pwIdx: ["Invoice prices are not brought back to the base date (index missing)", "قیمت فاکتورها به دوره‌ی مبنا برنگشته (شاخص خالی است)"], pwF: ["Contract factors are empty: invoice prices may be counted twice", "ضرایب پیمان خالی است: شاید قیمت فاکتور دو بار حساب شود"],
    pwEff: ["Check presence / efficiency: {0}", "حضور / راندمان را چک کن: {0}"], pwRow: ["Row without quantity or rate: {0}", "ردیف بدون مقدار یا قیمت: {0}"], pwClaim: ["Claimed amount {0} is not the same as the analysis {1}", "مبلغ ادعا {0} با آنالیز {1} یکی نیست"],
    pwLoss: ["Loss: the subcontractor costs {0}, we get {1}", "ضرر: پیمانکار {0} می‌گیرد، ما {1} می‌گیریم"], pwCons: ["Consultant reduced the price by {0} ({1}%)", "مشاور قیمت را {0} کم کرده ({1}٪)"],
    // ---- v2.4 ----
    syConn: ["Connect to the agent folder", "وصل کردن به پوشه‌ی ایجنت"], syOff: ["Disconnect", "قطع اتصال"], syAgain: ["Tap to continue the agent sync", "برای ادامه‌ی همگام‌سازی با ایجنت بزن"],
    syNote: ["On a computer (Chrome or Edge): you can choose a folder once. After that every change is written there by itself, for an AI agent of your own. The agent sends what it reads to its AI service, so use only data you may share.", "روی کامپیوتر (Chrome یا Edge): می‌توانی یک بار یک پوشه انتخاب کنی. بعد از آن هر تغییر برای ایجنت هوش مصنوعی خودت آنجا ذخیره می‌شود. ایجنت این داده را برای هوش مصنوعی می‌فرستد؛ فقط داده‌ی مجاز بگذار."],
    syOn: ["Connected to folder “{0}” · last sync: {1}", "وصل به پوشه‌ی «{0}» · آخرین همگام‌سازی: {1}"], syNo: ["Works only in Chrome or Edge on a computer. On a phone use the export button above.", "فقط در Chrome یا Edge روی کامپیوتر کار می‌کند. روی گوشی از دکمه‌ی خروجی بالا استفاده کن."],
    syFail: ["Agent sync failed – connect the folder again", "همگام‌سازی نشد – پوشه را دوباره وصل کن"], syDone: ["Connected. The agent file was written.", "وصل شد. فایل ایجنت نوشته شد."],
    matBad: ["Check data: installed more than issued", "داده را چک کن: نصب بیشتر از تحویل"],
    agBtn: ["Export for AI agent", "خروجی برای ایجنت"], agNote: ["Light file without attachments, with the stage names and control totals inside. It is for reading by an AI agent and cannot be restored. Keep a normal backup too.", "فایل سبک بدون پیوست‌ها، با نام مرحله‌ها و جمع‌های کنترلی داخلش. فقط برای خواندن ایجنت است و قابل بازگردانی نیست. پشتیبان معمولی را هم بگیر."],
    agMade: ["Agent file is ready", "فایل ایجنت آماده شد"], agNoRestore: ["This is an agent file, not a backup. Nothing was changed.", "این فایل ایجنت است، نه پشتیبان. چیزی عوض نشد."],
    // ---- v2.3 ----
    mgmt: ["Management report", "گزارش مدیریتی"], mgmtAll: ["Management report – whole project", "گزارش مدیریتی – کل پروژه"], xl: ["Excel", "اکسل"], xlSub: ["Excel: this section", "اکسل: همین بخش"], xlAll: ["Excel – whole project", "اکسل – کل پروژه"],
    remain: ["Remaining", "مانده"], approvedN: ["Approved", "تأییدشده"], doneN: ["Completed", "تمام‌شده"], overdue: ["Overdue", "معطل"], withWho: ["Waiting for", "در انتظار اقدام"], withShort: ["Waiting:", "منتظر:"], withNow: ["Waiting for whom?", "در انتظار اقدام چه کسی؟"], byStageDef: ["By stage: {0}", "طبق مرحله: {0}"],
    more: ["More details ▾", "جزئیات بیشتر ▾"], less: ["Fewer details ▴", "بستن جزئیات ▴"], search: ["Search title, number, location…", "جستجو: عنوان، شماره، محل…"], fAll: ["All", "همه"], fBtn: ["Filter", "فیلتر"], fSort: ["Sort", "ترتیب"],
    stOpen: ["Open", "باز"], stRemoved: ["Removed / merged", "حذف / ادغام"], sAttn: ["Urgent first", "فوری‌ترین اول"], sNew: ["Newest first", "جدیدترین اول"], sOld: ["Oldest first", "قدیمی‌ترین اول"], sName: ["Number / title", "شماره / عنوان"],
    shown: ["{0} of {1} items", "{0} از {1} مورد"], clear: ["Clear filters", "پاک کردن فیلترها"], showMore: ["Show {0} more", "{0} مورد بعدی"], noMatch: ["Nothing matches these filters.", "موردی با این فیلترها پیدا نشد."], dayN: ["{0} d", "{0} روز"], waitTop: ["Longest waiting", "بیشترین معطلی"], andMore: ["+ {0} more", "+ {0} مورد دیگر"],
    tempNoRep: ["no report yet", "بدون صورت‌جلسه"], noDisc: ["No discipline", "بدون رشته"], section: ["Section", "بخش"], stageC: ["Stage", "مرحله"], status: ["Status", "وضعیت"], inStage: ["In stage since", "در این مرحله از"], daysC: ["Days in stage", "روز در مرحله"], yes: ["Yes", "بله"], rev: ["Revision", "بازنگری"], docsC: ["Documents missing", "مدارک ناقص"], loc: ["Location", "محل"], files2: ["Attached files", "فایل‌های پیوست"], reason: ["Removed / merged: reason", "حذف / ادغام: دلیل"],
    fromRep: ["From site report", "از صورت‌جلسه"], xlProj: ["Project: {0}", "پروژه: {0}"], xlDate: ["Report date: {0}", "تاریخ گزارش: {0}"], xlFilter: ["Selection: {0}", "انتخاب: {0}"], xlEvery: ["all items", "همه‌ی موارد"], xlNote: ["Counts and sums are formulas: they follow the detail sheets if you change a stage, “Waiting for” or status there.", "تعدادها و جمع‌ها فرمول‌اند: اگر در برگه‌ی جزئیات مرحله، «در انتظار اقدام» یا وضعیت را عوض کنی، این‌جا هم عوض می‌شود."],
    xlSnap: ["Overdue = more than {0} days in one stage. Days, overdue and the waiting list are as of the report date. Approved includes completed items.", "معطل = بیش از {0} روز در یک مرحله. روزها، معطلی و فهرست انتظار مربوط به تاریخ گزارش هستند. «تأییدشده» شامل موارد تمام‌شده هم هست."], xlDet: ["Details", "جزئیات"], xlMade: ["Excel file ready", "فایل اکسل آماده شد"], xlFail: ["Could not make the Excel file", "فایل اکسل ساخته نشد"], amounts: ["Amounts", "مبلغ‌ها"], amtFinal: ["Amount, final records", "مبلغ صورت‌مجلس‌های قطعی"], openCard: ["Open", "باز"],
    dRep: ["Report by discipline", "گزارش هر رشته"], bName: ["Prepared by", "تهیه‌کننده"], bNow: ["Today", "وضعیت امروز"], bDid: ["In this period", "در این دوره"], bNew: ["New items", "مورد جدید"], bMov: ["Changed stage", "تغییر مرحله"], bFin: ["Completed", "تمام‌شده"], bStuck: ["Longest waiting", "گیرهای اصلی"], bWho: ["Open items, waiting for", "کارهای باز، در انتظار"], bWait: ["{0} – {1} days – waiting for: {2}", "{0} – {1} روز – منتظر: {2}"], bNone: ["Nothing overdue.", "کار معطلی نداریم."], bSnap: ["Overdue = more than {0} days in one stage. “Changed stage” counts items whose last stage change is in this period. Removed items are not counted.", "معطل = بیش از {0} روز در یک مرحله. «تغییر مرحله» = مواردی که آخرین تغییر مرحله‌شان در این دوره بوده. موارد حذف‌شده حساب نشده‌اند."], bTitle: ["Contract status report", "گزارش وضعیت قرارداد"],
    tDue: ["Submission deadline", "مهلت ارسال"], tValid: ["Our tender is valid until", "اعتبار پیشنهاد ما تا"], tSec: ["Bid security: amount", "ضمانت‌نامه: مبلغ"], tSecTo: ["Bid security: valid until", "ضمانت‌نامه: اعتبار تا"], tMk: ["Overhead, risk and profit %", "بالاسری، ریسک و سود ٪"], tRes: ["Result", "نتیجه"], tWon: ["Won", "برنده"], tLost: ["Lost", "بازنده"], tNo: ["We did not take part", "شرکت نکردیم"], tCan: ["Cancelled", "لغو شد"], tPrice: ["Tender price: {0}", "قیمت پیشنهاد: {0}"], tLeft: ["{0} days to the deadline", "{0} روز تا مهلت"], tToday: ["The deadline is today", "مهلت همین امروز است"], tPast: ["The deadline has passed", "مهلت گذشته است"], tMove: ["Move the quantities to the project", "مقدارها را به پروژه ببر"], tMoved: ["{0} quantities moved to the project", "{0} مقدار به پروژه رفت"], tMovedOn: ["Moved to the project on {0}", "در {0} به پروژه رفت"], tNeedD: ["Choose a discipline for every row first.", "اول برای هر ردیف رشته را انتخاب کن."],
    ixT: ["Adjustment indices", "شاخص‌های تعدیل"], ixH: ["Write the index of each period once, exactly as in the official document, and attach that document.", "شاخص هر دوره را یک بار، درست مثل سند رسمی بنویس و همان سند را پیوست کن."], ixV: ["Index", "شاخص"], ixP: ["Provisional", "موقت"], ixUse: ["Cards that use a provisional index: recalculate when the final one is published", "کارت‌هایی که شاخص موقت دارند: با آمدن شاخص قطعی دوباره حساب کن"], ixPv: ["Provisional index: recalculate later", "شاخص موقت است: بعداً دوباره حساب کن"],
    pxMore: ["Details of the row", "جزئیات ردیف"], pxSrc: ["Where the price comes from", "قیمت از کجاست"], pxList: ["Price list (base date)", "فهرست‌بها (دوره‌ی مبنا)"], pxInv: ["Invoice or quotation", "فاکتور یا استعلام"], pxPer: ["Period of the invoice", "دوره‌ی فاکتور"], pxIdx: ["Index of this row (empty = general)", "شاخص این ردیف (خالی = شاخص کلی)"], pxB: ["Quantity build-up", "محاسبه‌ی مقدار"], pxD: ["Days", "روز"], pxN: ["Number", "تعداد"], pxH: ["Hours per day", "ساعت در روز"], pxO: ["Units finished in that time", "چند واحد در این مدت انجام شد"], pxP: ["Or: 1 for how many units", "یا: ۱ عدد برای چند واحد"], pxStg: ["Work stage", "مرحله‌ی کار"], pxCalc: ["Calculated quantity: {0}", "مقدار محاسبه‌شده: {0}"], pxDiff: ["Quantity typed by hand is not the same as the build-up: {0}", "مقدار دستی با محاسبه یکی نیست: {0}"], pxStgs: ["By work stage", "به تفکیک مرحله‌ی کار"],
    sbN: ["Subcontractor price {0}", "قیمت پیمانکار جزء {0}"], sbIdx: ["Index at the date of those prices (empty = base date)", "شاخص تاریخ آن قیمت‌ها (خالی = دوره‌ی مبنا)"], sbOk: ["Price {0}: profit {1} per unit", "قیمت {0}: سود {1} در هر واحد"], sbBad: ["Price {0}: loss {1} per unit", "قیمت {0}: ضرر {1} در هر واحد"],
    pcT: ["Fixed monthly cost over several periods", "هزینه‌ی ثابت ماهانه در چند دوره"], pcH: ["For costs that run for several months.", "برای هزینه‌هایی که چند ماه طول می‌کشند."], pcM: ["Cost per month at the base date", "هزینه‌ی هر ماه در دوره‌ی مبنا"], pcMo: ["Months", "ماه"], pcCo: ["Coefficient", "ضریب"], pcKb: ["Use k also for periods before the base date (only if the contract says so)", "برای دوره‌های قبل از مبنا هم k حساب شود (فقط اگر قرارداد گفته)"], pcTot: ["Total for {0} months: {1}", "جمع برای {0} ماه: {1}"], pcMiss: ["Index missing in {0} period(s)", "شاخص {0} دوره خالی است"],
    baF: ["Wastage formula", "فرمول پرت"], baA: ["Waste ÷ installed", "پرت ÷ نصب‌شده"], baB: ["Waste ÷ received = 1 − (installed + stock) ÷ received", "پرت ÷ دریافتی = ۱ − (نصب‌شده + موجودی) ÷ دریافتی"],
    rfNext: ["Next number: {0}", "شماره‌ی بعدی: {0}"], cuPrev: ["Previous quantity", "مقدار قبلی"], cuTot: ["Cumulative", "تجمعی"], siT: ["Covers", "شامل"], siB: ["Supply and installation", "تأمین و نصب"], siS: ["Supply only", "فقط تأمین"], siI: ["Installation only", "فقط نصب"],
    evT: ["Evidence before sending ({0} of {1})", "مدارک قبل از ارسال ({0} از {1})"], evOk: ["Have it", "دارم"], evNa: ["Not needed", "لازم نیست"], evAsk: ["{0} evidence points are still open. Send anyway?", "{0} مورد از مدارک هنوز باز است. با این حال ارسال شود؟"],
    leT: ["Letters", "نامه‌ها"], leAdd: ["+ Letter", "+ نامه"], leSt: ["By the letters: {0}", "طبق نامه‌ها: {0}"], lePc: ["Approved {0}% of the claimed amount", "{0}٪ از مبلغ ادعا تأیید شده"], leNo: ["Letter no.", "شماره نامه"],
    dwT: ["Day work", "کار روزمزد (Daywork)"], dwH: ["People and machines in hours, material in its own unit.", "نفر و ماشین به ساعت، مصالح با واحد خودش."], dwTot: ["Day work total: {0}", "جمع روزمزد: {0}"],
    plT: ["Income and cost", "درآمد و هزینه"], plS: ["For the contractor only: profit or loss of each item. It is not included in the reports for the client.", "ویژه‌ی پیمانکار: سود و زیان هر کار. در گزارش‌های کارفرما نمی‌آید."], plInc: ["Income", "درآمد"], plCost: ["Subcontractor cost", "هزینه‌ی پیمانکار جزء"], plRes: ["Result", "نتیجه"],
    plAdjQ: ["Does this contract have price adjustment?", "این قرارداد تعدیل دارد؟"], plY: ["Yes", "بله، دارد"], plN: ["No", "نه، ندارد"], plEd: ["Price list / rates (edition or year)", "فهرست‌بها / نرخ‌ها (سال یا نسخه)"], plBp: ["Base period of the contract", "دوره‌ی مبنای پیمان"], plBpH: ["The base period can be different from the year of the price list. Take it from the contract.", "دوره‌ی مبنا می‌تواند با سال فهرست فرق داشته باشد. آن را از قرارداد بردار."], plCf: ["Contract factors (total, multiplied)", "ضرایب پیمان (ضرب‌شده در هم)"], plK: ["Adjustment coefficient: the part of the price that moves with the index (0 to 1)", "ضریب تعدیل: سهمی از قیمت که با شاخص تغییر می‌کند (۰ تا ۱)"], plSetT: ["Price base of the contract", "مبنای قیمت قرارداد"], plSetE: ["Change the price base", "تغییر مبنای قیمت"],
    plOnB: ["All amounts are on the contract base{0}.", "همه‌ی مبلغ‌ها به مبنای پیمان است{0}."], plNoA: ["No price adjustment: the two prices are compared directly.", "قرارداد تعدیل ندارد: دو قیمت مستقیم با هم مقایسه می‌شوند."], plHow: ["How is it calculated?", "چطور حساب می‌شود؟"],
    plH1: ["Income of one unit = contract rate × contract factors.", "درآمد هر واحد = نرخ قرارداد × ضرایب پیمان."], plH2: ["The subcontractor price belongs to a later date. It is divided by the adjustment factor, so it comes back to the contract base.", "قیمت پیمانکار جزء مال تاریخ دیرتری است. بر ضریب تعدیل آن دوره تقسیم می‌شود تا به مبنای پیمان برگردد."], plH3: ["Adjustment factor = (1 − coefficient) + coefficient × (index of that period ÷ base index).", "ضریب تعدیل دوره = (۱ − ضریب) + ضریب × (شاخص آن دوره ÷ شاخص مبنا)."], plH4: ["Result = income − cost. Now both are on the same base and can be compared.", "نتیجه = درآمد − هزینه. حالا هر دو روی یک مبنا هستند و می‌شود مقایسه‌شان کرد."],
    plAdd: ["+ Add an item", "+ کار جدید"], plE: ["Execution", "اجرا"], plP: ["Supply", "تأمین"], plB: ["Supply + execution", "تأمین + اجرا"], plPart: ["Part of the work", "بخش کار"], plLink: ["Item from Quantities", "کار از صفحه‌ی مقدارها"], plOwn: ["Not in the list: write the name", "در لیست نیست: اسم را بنویس"], plSub: ["Subcontractor", "پیمانکار جزء"], plQ: ["Quantity", "مقدار"], plQe: ["Empty = the done quantity: {0}", "خالی = مقدار اجراشده: {0}"], plR: ["Contract rate of one unit (on the base)", "نرخ قرارداد برای هر واحد (به مبنا)"], plF: ["Contract factors", "ضرایب پیمان"], plC: ["Subcontractor price of one unit", "قیمت پیمانکار جزء برای هر واحد"], plPer: ["Period of the subcontractor price", "دوره‌ی قیمت پیمانکار جزء"], plIsB: ["Already on the contract base", "خودش به مبنای پیمان است"], plG: ["Which index?", "کدام شاخص؟"], plGa: ["Index of the discipline, or the general one", "شاخص همین رشته، یا شاخص عمومی"], plNewI: ["+ New index", "+ شاخص جدید"],
    plS1: ["Income of one unit", "درآمد هر واحد"], plS2: ["Adjustment factor", "ضریب تعدیل دوره"], plS3: ["Subcontractor price on the base", "قیمت پیمانکار جزء به مبنا"], plS4: ["Result of one unit", "نتیجه‌ی هر واحد"], plS5: ["Result of the whole quantity", "نتیجه‌ی کل مقدار"], plLoss: ["Loss", "ضرر"], plProfit: ["Profit", "سود"], plZero: ["No profit, no loss", "نه سود، نه ضرر"], plPc: ["{0}% of income", "{0}٪ درآمد"],
    plMq: ["No quantity", "مقدار ندارد"], plMr: ["No contract rate", "نرخ قرارداد ندارد"], plMc: ["No subcontractor price", "قیمت پیمانکار جزء ندارد"], plMp: ["The period of the subcontractor price is not chosen", "دوره‌ی قیمت پیمانکار جزء انتخاب نشده"], plMi: ["No index for period {0}", "برای دوره‌ی {0} شاخص نیست"], plMb: ["No base index", "شاخص مبنا نیست"], plMa: ["Answer first: does the contract have price adjustment?", "اول جواب بده: قرارداد تعدیل دارد یا نه؟"], plMk: ["The adjustment coefficient is not written", "ضریب تعدیل نوشته نشده"], plDup: ["The done quantity is counted twice: write the quantity of each subcontractor", "مقدار اجراشده دو بار حساب شده: مقدار هر پیمانکار جزء را بنویس"], plPv: ["Provisional index: check again when the final one is published", "شاخص موقت است: با آمدن شاخص قطعی دوباره چک کن"], plOut: ["{0} items are not complete and are not in the totals.", "{0} کار کامل نیست و در جمع‌ها نیامده."], plLs: ["{0} items with a loss", "{0} کار با ضرر"], plByP: ["By part of the work", "به تفکیک بخش کار"], plByD: ["By discipline", "به تفکیک رشته"], plItems: ["Items (losses first)", "کارها (اول ضررها)"], plEmpty: ["No items yet. Add a work item with its contract rate and the subcontractor price.", "هنوز کاری نیست. یک کار با نرخ قرارداد و قیمت پیمانکار جزء اضافه کن."],
    savedT: ["Saved ✓", "ذخیره شد ✓"], needN: ["Write a name first.", "اول اسم را بنویس."], needR: ["Fill in at least one field.", "دست‌کم یک خانه را پر کن."], pkSave: ["Save and continue", "ذخیره و ادامه"], pkOwn: ["Add another discipline (optional)", "رشته‌ی دیگر (اختیاری)"], ctChg: ["The names in the menu follow this contract:", "اسم‌های منو با این قرارداد عوض شده:"], homeDev: ["Everything stays only on this device: no account, no cloud. Make a backup regularly in Settings.", "همه چیز فقط روی همین دستگاه می‌ماند: بدون حساب، بدون فضای ابری. مرتب از تنظیمات پشتیبان بگیر."], newIt: ["+ New item", "+ مورد جدید"], plSet1: ["Set the price base", "تعیین مبنای قیمت"], plOther: ["Other disciplines", "رشته‌های دیگر"],
    ixTake: ["Take the number from this file", "عدد را از این فایل بردار"], ixTakeH: ["Easiest way: attach the official document, find your row and tap the number. The file stays on this device.", "راحت‌ترین راه: سند رسمی را پیوست کن، ردیفت را پیدا کن و روی عدد بزن. فایل روی همین دستگاه می‌ماند."], ixTypeH: ["You can also type it. The app then looks for the number in the document.", "می‌توانی خودت هم بنویسی. بعد اپ آن عدد را در سند پیدا می‌کند."], ixOk: ["in the document, page {0}", "در سند هست، صفحه‌ی {0}"], ixEye: ["number not found in the text of the document: compare by eye", "عدد در متن سند پیدا نشد: با چشم مقایسه کن"], ixEyeP: ["compare the number with the document by eye", "عدد را با چشم با سند مقایسه کن"],
    pkT: ["Take the number from the document", "برداشتن عدد از سند"], pkHow: ["Write a word of your row (for example the name of the discipline or chapter), press Find, then tap the right number.", "یک کلمه از ردیفت را بنویس (اسم رشته یا فصل)، «پیدا کن» را بزن، بعد روی عدد درست بزن."], pkWord: ["Word to find", "کلمه برای جستجو"], pkFind: ["Find", "پیدا کن"], pkPrev: ["Previous page", "صفحه‌ی قبل"], pkNext: ["Next page", "صفحه‌ی بعد"], pkUse: ["Use this number", "همین عدد"], pkCh: ["Chosen", "انتخاب‌شده"], pkSame: ["Must be the same as in the picture:", "باید با عکس یکی باشد:"], pkNone: ["Not found. Look through the pages, or try another word.", "پیدا نشد. صفحه‌ها را ببین یا کلمه‌ی دیگری بزن."], pkScan: ["This page has no readable numbers. Read it and type the number yourself.", "این صفحه عدد خواندنی ندارد. نگاه کن و عدد را خودت بنویس."], pkBad: ["This file could not be opened. Type the number yourself.", "این فایل باز نشد. عدد را خودت بنویس."],
    ixG: ["For which group?", "مال کدام گروه؟"], ixGh: ["Discipline or chapter. Empty = for everything.", "رشته یا فصل. خالی = برای همه."], ixDoc: ["Document of the index (PDF)", "مدرک شاخص (PDF)"], ixNoDoc: ["No document", "مدرک ندارد"], ixAll: ["For everything", "برای همه"], ixFin: ["Final", "قطعی"], ixAdd: ["+ Add an index", "+ شاخص جدید"], ixDupe: ["This period and group already has an index.", "برای این دوره و گروه شاخص هست."], ixBase: ["Base", "مبنا"], ixNeed: ["Write the period and the index.", "دوره و عدد شاخص را بنویس."],
    nbT: ["Not claimed yet", "ادعانشده"], nbS: ["Work that is done or paid by us, but not in a payment application yet. The same work can appear in more than one list, so the lists are not added together.", "کاری که انجام شده یا هزینه‌اش را داده‌ایم، ولی هنوز در صورت‌وضعیت نیست. یک کار ممکن است در دو فهرست بیاید، برای همین فهرست‌ها با هم جمع نمی‌شوند."], nbNone: ["Nothing is waiting here.", "چیزی این‌جا نمانده."], nbWo: ["Work orders without a report or record", "دستور کار بدون صورت‌جلسه و صورت‌مجلس"], nbEx: ["Signed site reports without a measurement record", "صورت‌جلسه‌ی امضاشده بدون صورت‌مجلس"], nbSm: ["Signed records not in a payment application", "صورت‌مجلس امضاشده که در صورت‌وضعیت نیست"], nbMo: ["Materials on site not claimed", "مصالح پای کار که ادعا نشده"], nbQt: ["Quantities executed, not claimed", "مقدار اجراشده که ادعا نشده"], nbIv: ["Invoices without a linked item", "فاکتور بدون کارت مرتبط"], nbOpen: ["Open the list", "باز کردن فهرست"], nbList: ["List", "فهرست"], nbCnt: ["Number", "تعداد"],
    gpT: ["Totals by", "جمع بر اساس"], gpNo: ["No grouping", "بدون دسته‌بندی"], gpMon: ["Month", "ماه"], tpT: ["Step percentages", "درصد مرحله‌ها"], tpH: ["One template per line: name, colon, then each step with its percentage, separated by commas.", "هر الگو در یک خط: نام، دونقطه، بعد هر مرحله با درصدش، با ویرگول از هم جدا."], tcT: ["Material columns", "ستون‌های متریال"], tcH: ["Comma between the names.", "بین اسم‌ها ویرگول بگذار."], acP: ["Paid on account when papers are missing (%)", "پرداخت علی‌الحساب وقتی مدارک ناقص است (٪)"], acO: ["Overhead of the subcontract (%)", "بالاسری قرارداد پیمانکار جزء (٪)"],
    srch: ["Search", "جستجو"], qMoney: ["Smaller figure = amount of money{0}", "عدد کوچک = مبلغ{0}"], qTitle: ["Quantities", "مقدارها"], qSub: ["What the contract has, what is done, what is claimed, and what is not claimed yet.", "چقدر در قرارداد است، چقدر اجرا شده، چقدر ادعا شده و چه چیزی هنوز ادعا نشده."], qItem: ["Quantity", "مقدار"], qBoq: ["Contract", "قرارداد"], qEx: ["Executed", "اجراشده"], qCl: ["Claimed", "ادعاشده"], qOpen: ["Not claimed", "ادعانشده"], qAdd: ["+ New quantity", "+ مقدار جدید"], qAddD: ["+ New discipline", "+ رشته‌ی جدید"], qReady: ["Ready to claim", "آماده‌ی ادعا"], qPick: ["Ready-made (tap to add)", "آماده (بزن تا اضافه شود)"], qOwn: ["Or write your own", "یا خودت بنویس"], qName: ["Name", "نام"], qUnit: ["Unit", "واحد"], qBoqL: ["Contract quantity (BOQ)", "مقدار قرارداد (BOQ)"], qRate: ["Unit rate (optional)", "فی (اختیاری)"], qDone: ["Executed, one total number", "اجراشده، یک عدد کلی"], qClaimed: ["Claimed, one total number", "ادعاشده، یک عدد کلی"], qTot: ["Total numbers are added to the detail rows. Use one of the two for the same work, not both.", "عدد کلی با ردیف‌های ریز جمع می‌شود. برای یک کار فقط یکی را بزن، نه هر دو."], qCols: ["Extra columns (comma between them)", "ستون‌های اضافه (با ویرگول جدا کن)"], qEv: ["Evidence needed (comma between them)", "مدارک لازم (با ویرگول جدا کن)"], qSet: ["Item settings", "تنظیم این مقدار"], qRow: ["+ New row", "+ ردیف جدید"], qRep: ["Site report no.", "شماره گزارش کار"], qPay: ["Claimed in payment no.", "ادعا در درخواست پرداخت شماره"], qQ: ["Quantity (empty = calculated)", "مقدار (خالی = محاسبه‌ی خودکار)"], qQs: ["Quantity", "مقدار"], qDesc: ["Description", "شرح"], qLoc: ["Location", "محل"], qRem: ["Remark", "توضیح"], qMiss: ["{0} incomplete", "{0} ناقص"], qOver: ["More than the contract quantity: is it a variation?", "بیشتر از مقدار قرارداد: کار اضافه است؟"], qBad: ["Claimed more than executed", "ادعا بیشتر از اجراشده"], qRough: ["Without a site report, not counted: {0}", "بدون گزارش کار، حساب نشده: {0}"], qEmpty: ["No quantities yet.", "هنوز مقداری نیست."], qOther: ["Other tables", "جدول‌های دیگر"], qXl: ["Quantities", "مقدارها"], qBack: ["Back", "برگشت"], qCalc: ["Calculated: {0}", "محاسبه: {0}"], qDname: ["Name of the discipline", "نام رشته"], qDpick: ["Ready-made disciplines", "رشته‌های آماده"], qAct: ["{0} rows", "{0} ردیف"],
    wNoQty: ["no quantity", "مقدار ندارد"], wNoRep: ["no site report", "گزارش کار ندارد"], wNoEv: ["missing: {0}", "ندارد: {0}"], wCalc: ["the size gives {0}", "از روی ابعاد {0} می‌شود"], wPay: ["claimed without a site report", "بدون گزارش کار ادعا شده"], wCount: ["complete", "کامل"],
    ptIn: ["Paste from Excel", "چسباندن از اکسل"], ptHow: ["Copy the rows in Excel together with the heading row, then paste them here.", "ردیف‌ها را همراه سطر عنوان در اکسل کپی کن و این‌جا بچسبان."], ptGo: ["Add the rows", "اضافه کن"], ptDone: ["{0} rows added", "{0} ردیف اضافه شد"], ptNo: ["No heading was recognised. Headings: {0}", "عنوان ستون‌ها شناخته نشد. عنوان‌ها: {0}"], ptSkip: ["Columns not recognised: {0}", "ستون‌های شناخته‌نشده: {0}"],
    ctType: ["Contract form", "نوع قرارداد"], ctNote: ["Changes the words of the app and suggests the usual disciplines. Not legal advice.", "کلمه‌های اپ را عوض می‌کند و رشته‌های معمول را پیشنهاد می‌دهد. مشاوره‌ی حقوقی نیست."], ctCur: ["Currency", "واحد پول"], ctWords: ["Change the words myself", "کلمه‌ها را خودم عوض کنم"], ctEmpty: ["Empty = the word of the contract form.", "خالی = کلمه‌ی همان قرارداد."], emptyIs: ["empty = {0}", "خالی = {0}"],
    dAll: ["Disciplines side by side", "همه‌ی رشته‌ها کنار هم"], dWhole: ["Whole project", "کل پروژه"], dFull: ["Full report of this discipline", "گزارش کامل این رشته"], dMg: ["Report – {0}", "گزارش {0}"], dNoIpc: ["Payment applications cover all disciplines together, so they are only in the report of the whole project.", "صورت‌وضعیت مال همه‌ی رشته‌ها با هم است، پس فقط در گزارش کل پروژه می‌آید."], dNone: ["Nothing recorded for this discipline yet.", "هنوز چیزی برای این رشته ثبت نشده."],
    docMiss: ["Documents missing", "مدارک ناقص"], docN: ["{0} missing", "{0} مدرک کم"], dSet: ["set the discipline in the card", "رشته را در کارت انتخاب کن"],
    tbTitle: ["Working tables", "جدول‌های کار"], tbRow: ["New row", "ردیف جدید"], tbN: ["{0} rows", "{0} ردیف"], tbChk: ["{0} to check", "{0} برای چک"], tbOnly: ["Only rows to check", "فقط ردیف‌های مشکل‌دار"], tbEmpty: ["No rows yet. Press + to add one.", "هنوز ردیفی نیست. + را بزن."], tbBack: ["Back to the report", "برگشت به گزارش"], tbOk: ["counted", "حساب شد"], tbNo: ["not counted", "حساب نشد"], saveB: ["Save", "ذخیره"],
    owners: [{ us: "Us", site: "Site engineer", sub: "Subcontractor", consultant: "Consultant", pm: "Project manager", client: "Client", done: "Done" }, { us: "ما", site: "مهندس اجرا", sub: "پیمانکار جزء", consultant: "مشاور", pm: "مدیر طرح", client: "کارفرما", done: "تمام" }]
  };
  const u = (k, ...a) => { const v = U[k] ? U[k][L === "fa" ? 1 : 0] : k; return typeof v === "string" ? v.replace(/\{(\d)\}/g, (_, i) => a[i] ?? "") : v; };
  const ownerName = o => (u("owners")[o] || o);
  const $ = s => document.querySelector(s);
  const tr = o => (o && (o[L] || o.en)) || "";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // one icon set (drawn here, 24 px grid) instead of emoji
  const IC = { pl: "M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4", tnd: "M4 20h10M7 16l8-8M12 5l6 6M10 7l6 6M14 3l6 6", qty: "M4 20h16M6 20v-6h4v6M10 20V8h4v12M14 20V4h4v16", home: "M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10", wo: "M9 4h6v3H9zM15 5h3v16H6V5h3M9 12h6M9 16h4", exec: "M13 21H5V3h9l4 4v3M9 8h4M9 12h3M20 12l-6 6-1 3 3-1 6-6z", smaj: "M3 16L16 3l5 5L8 21zM8 11l2 2M11 8l2 2M14 5l2 2", mos: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8", var: "M4 4h8l8 8-8 8-8-8zM8 8h.01", ipc: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6", est: "M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01", proj: "M3 6h7l2 3h9v10H3z", mat: "M12 4v16M8 20h8M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z", rep: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6", menu: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z", gear: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4", clip: "M20 11l-8 8a5 5 0 01-7-7l8-8a3.500 3.500 0 015 5l-8 8a2 2 0 01-3-3l7-7", filter: "M4 6h16M7 12h10M10 18h4", x: "M6 6l12 12M18 6L6 18", dl: "M12 4v11M7 11l5 5 5-5M5 20h14", chev: "M9 6l6 6-6 6", file: "M7 3h7l4 4v14H7zM14 3v4h4" };
  const ic = (k, c) => `<svg class="ic ${c || ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k] || IC.file}"/></svg>`;
  const today = () => new Date().toISOString().slice(0, 10);
  const days = d => Math.floor((Date.now() - new Date(d).getTime()) / 864e5);
  const short = n => (n === "" || n == null || isNaN(n)) ? "–" : Number(n).toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 2 });
  const money = n => (n === "" || n == null || isNaN(n)) ? "–" : Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

  let db = load(), view = "home", SC = null, repDisc = db.repDisc || "", TB = null;
  L = db.lang || (/^fa/i.test(navigator.language || "") ? "fa" : "en");
  function applyLang() { document.documentElement.lang = L; document.documentElement.dir = L === "fa" ? "rtl" : "ltr"; const b = $("#langBtn"); if (b) b.textContent = L === "fa" ? "EN" : "فا"; $("#tag").textContent = u("tagline"); }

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
      log(c, u("files") + ": " + f.name);
    }
    if (stage != null && item != null) (c.checks[stage] = c.checks[stage] || [])[item] = true;
    save();
  }
  async function openFile(fid) {
    const b = await FS.get(fid); if (!b) { toast(u("tNoFile")); return; }
    const u = URL.createObjectURL(b); const w = window.open(u, "_blank"); if (!w) location.href = u;
  }
  const fileChip = f => `<span class="chip"><a data-fopen="${f.id}">${ic("file")} ${esc(f.name)}</a> <span class="muted">${kb(f.size)}</span> <a data-fdel="${f.id}" aria-label="Remove">✕</a></span>`;

  function newProject() { return { name: "", terms: {}, prices: [], invoices: [], files: [], checks: {}, hist: [] }; }
  function load() {
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.cards) { d.mat = d.mat || []; d.project = d.project || newProject(); return d; } } catch (e) {}
    return { cards: [], seq: 1, mat: [], project: newProject() };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast(u("tNoSave")); } if (typeof SY !== "undefined") SY.later(); }
  function toast(t) { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
  const track = id => C.tracks.find(t => t.id === id);
  const discs = () => db.disciplines || (L === "fa" ? C.disciplinesFa : C.disciplines) || [];
  // until v3.1 every project started with a fixed list: a project that already has data keeps it, a new project starts empty
  function keepDiscs(d) { if (!d.disciplines && (d.cards.length || (d.qty || []).length || (d.mat || []).length)) d.disciplines = (d.lang || L) === "fa" ? ["برق", "مکانیک", "ابنیه", "خطوط انتقال آب", "راه و باند", "توزیع آب"] : ["Electrical", "Mechanical", "Civil / building", "Water pipelines", "Roads", "Water distribution"]; return d; }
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
    const cnt = {}; C.tracks.forEach(t => { cnt[t.id] = db.cards.filter(c => c.track === t.id && !cardState(c).last).length; });
    const nb = (v, i, n, c) => `<button data-v="${v}" class="${view === v ? "on" : ""}" ${view === v ? 'aria-current="page"' : ""}>${ic(i)}<span>${n}</span>${c ? `<b>${c}</b>` : ""}</button>`;
    $("#nav").innerHTML = nb("home", "home", u("overview")) + C.tracks.map(t => nb(t.id, t.id, esc(tr(t.name)), cnt[t.id])).join("") + "<hr>" + nb("qty", "qty", u("qTitle")) + nb("nb", "ipc", u("nbT")) + nb("pl", "pl", u("plT")) + nb("proj", "proj", u("project")) + nb("mat", "mat", u("materials")) + nb("rep", "rep", u("reports")) + allDiscs().map(d => `<button data-rd="${esc(d)}" aria-label="${u("reports")}: ${esc(d)}" class="sub ${view === "rep" && repDisc === d ? "on" : ""}"><span>${esc(d)}</span></button>`).join("");
    $("#bar").innerHTML = nb("home", "home", u("overview")) + `<button data-menu class="${track(view) || ["qty", "qi", "tbl", "nb", "pl"].includes(view) ? "on" : ""}">${ic("menu")}<span>${u("menu")}</span></button>` + nb("rep", "rep", u("reports")) + nb("mat", "mat", u("materialsS")) + nb("proj", "proj", u("project"));
    $("#main").className = "v-" + (track(view) ? "track" : view); document.body.classList.toggle("hasfab", !!track(view) || view === "mat");
    $("#fab").style.display = (!track(view) && view !== "mat") ? "none" : "block";
    $("#main").innerHTML = view === "home" ? homeHTML() : view === "rep" ? reportsHTML() : view === "mat" ? matHTML() : view === "proj" ? projHTML() : view === "tbl" ? tblHTML() : view === "qty" ? qtyHTML() : view === "qi" ? itemHTML() : view === "nb" ? nbHTML() : view === "pl" ? plHTML() : trackHTML(track(view));
    document.querySelectorAll("#main div[data-open],#main div[data-v],#main td[data-jf]").forEach(x => { x.tabIndex = 0; x.setAttribute("role", "button"); });
    if (view === "mat") bindMat(); if (view === "proj") bindProj(); if (view === "home" && $("[data-pick]")) bindPick($("[data-pick]"), () => { save(); render(); });
    { const k = JSON.stringify([view, view === "qi" ? QI : "", view === "tbl" && TB ? [TB.id, TB.d] : ""]), st = history.state; if (!st || !st.cc) history.replaceState({ cc: k, view, QI, TB }, ""); else if (st.cc !== k) history.pushState({ cc: k, view, QI, TB }, ""); }
    if (view === "rep") document.querySelectorAll("[data-rep]").forEach(b => b.onclick = () => { repMode = b.dataset.rep; render(); });
  }

  // ---------- contract form: words, roles and payment stages ----------
  const CT = window.CC_CONTRACTS, U0 = {}, O0 = JSON.parse(JSON.stringify(U.owners)), T0 = C.tracks.map(t => ({ name: t.name, hint: t.hint, stages: t.stages }));
  Object.keys(U).forEach(k => { if (Array.isArray(U[k]) && typeof U[k][0] === "string") U0[k] = U[k]; });
  const contract = () => CT.list.find(x => x.id === (db.project.contract || "")) || CT.list[0];
  function applyWords() {
    const k = contract(), my = db.project.words || {}, role = r => my[r] ? [my[r], my[r]] : (k.roles || {})[r], RN = ["consultant", "pm", "client"], any = RN.some(role), map = [{}, {}];
    [["consultant", "مشاور"], ["project manager", "مدیر طرح"], ["client", "کارفرما"]].forEach(([e, f], i) => { const w = role(RN[i]); if (w) { map[0][e] = w[0]; map[1][f] = w[1]; } });
    const en = x => any ? x.replace(/\b(consultant|project manager|client)\b/gi, m => map[0][m.toLowerCase()] || m) : x, fa = x => any ? x.replace(/مشاور(?!ه)|مدیر طرح|کارفرما/g, m => map[1][m] || m) : x, two = o => o && ({ ...o, en: en(o.en || ""), fa: fa(o.fa || "") });
    Object.keys(U0).forEach(q => { U[q] = [en(U0[q][0]), fa(U0[q][1] || "")]; }); RN.forEach((r, i) => { const w = role(r); if (w) U[r] = w; });
    U.owners = O0.map((o, i) => { const x = { ...o }; RN.forEach(r => { const w = role(r); if (w) x[r] = w[i]; }); return x; });
    C.tracks.forEach((t, i) => { const w = my[t.id] ? [my[t.id], my[t.id]] : (k.tracks || {})[t.id], skip = t.ipc ? k.skip || [] : []; t.name = w ? { en: w[0], fa: w[1] } : T0[i].name; t.hint = any && t.ipc ? { en: "", fa: "" } : two(T0[i].hint) || T0[i].hint;
      t.stages = !any && !k.stages ? T0[i].stages : T0[i].stages.filter(s => !skip.includes(s.id) || db.cards.some(c => c.track === t.id && c.stage === s.id)).map(s => { const n = (k.stages || {})[t.id + "." + s.id]; return { ...s, owner: t.id === "var" && k.own && k.own[s.id] || s.owner, name: n ? { en: n[0], fa: n[1] } : two(s.name), next: two(s.next), checklist: (s.checklist || []).map(two), prompt: s.prompt && two(s.prompt), returnPrompt: s.returnPrompt && two(s.returnPrompt) }; });
      if (any && t.ipc) t.hint = { en: t.stages.map(s => s.name.en).join(" → "), fa: t.stages.map(s => s.name.fa).join(" ← ") }; });
  }
  const cur = () => (db.project.cur || "").trim(), curT = () => cur() ? ` (${esc(cur())})` : "";
  // ---------- v2 helpers ----------
  const num = v => Number(String(v ?? "").replace(/[^\d.\-]/g, "")) || 0;
  const cardsOf = tid => db.cards.filter(c => c.track === tid && (SC === null || (track(tid).disciplineField && (c.disc || "—") === SC)));
  const allDiscs = () => { const a = [...discs()]; [...db.cards, ...(db.qty || [])].forEach(c => { if (c.disc && !a.includes(c.disc)) a.push(c.disc); }); Object.values(RG).flat().forEach(x => { if (x && x._d && !a.includes(x._d)) a.push(x._d); }); return a; }, dName = d => d === "—" ? u("noDisc") : d;
  let IX = { a: null, n: -1, m: null };
  const byId = id => { if (IX.a !== db.cards || IX.n !== db.cards.length) IX = { a: db.cards, n: db.cards.length, m: new Map(db.cards.map(c => [c.id, c])) }; return IX.m.get(id); };
  const smajAmt = c => num(c.qty) * num(c.rate) * (c.floorK === undefined || c.floorK === "" ? 1 : num(c.floorK));
  const estTotal = c => (c.rows || []).reduce((a, r) => a + num(r.q) * num(r.r), 0);
  const lk = v => String(v ?? "").trim().toLowerCase(), ixOf = (p, g, strict) => { const k = lk(p), a = k ? (db.project.idx || []).filter(x => lk(x.p) === k && num(x.v)) : []; return a.find(x => lk(x.g) && lk(x.g) === lk(g)) || a.find(x => !lk(x.g)) || (!strict && a.length === 1 ? a[0] : null); }, ixVal = (p, g) => num((ixOf(p, g) || {}).v);
  function adjCalc(c) {
    const a = c.adj || {}, base = c.track === "est" ? estTotal(c) : num(c.approved) || num(c.claimed);
    const i0 = num(a.i0), i1 = num(a.in) || ixVal(a.p, c.disc), k = a.k === undefined || a.k === "" ? (num((db.project.terms || {}).adjK) || C.adjustK) : num(a.k);
    if (!base || !i0 || !i1) return null;
    const v = base * (i1 - i0) / i0 * k; return { base, v, k, i0, i1, prov: !num(a.in) && !!(ixOf(a.p, c.disc) || {}).prov, total: base + v };
  }
  // unit price analysis of a new rate: labour/equipment at base-date rates; invoice prices back to the base date and without the contract factors
  const two = n => (n === "" || n == null || isNaN(n)) ? "–" : Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pct = (v, d) => v === undefined || v === "" ? d : num(v) / 100, PT = ["l", "e", "m", "t"], ptName = k => u({ l: "paL", e: "paE", m: "paM", t: "paT" }[k] || "paL");
  function paCalc(c) {
    const a = c.pa; if (!a || !(a.rows || []).length) return null;
    const k = num((db.project.terms || {}).adjK) || C.adjustK, i0 = num(a.i0), i1 = num(a.in), F = num(a.f) || 1, D = i0 && i1 ? 1 - k + k * i1 / i0 : 1, o = { l: 0, e: 0, m: 0, t: 0 }, w = [], up = [];
    const qs = [], diff = [], prov = [], stg = {}; let noIx = false, inv = false;
    const rows = a.rows.map((r, n) => { const s = r.s || "l", own = s === "l" || s === "e", ef = pct(r.e, 1), src = r.src || (own ? "list" : "inv"), b = TT.buildUp(r), q = TT.has(r.q) ? num(r.q) : b || 0, t = ixOf(r.per, c.disc), ix = num(r.idx) || (t ? num(t.v) : 0) || i1, nm = r.d || ptName(s) + " " + (n + 1);
      const dv = src === "inv" ? (i0 && ix ? 1 - k + k * ix / i0 : 1) * F : 1, v = own ? (ef ? q * pct(r.p, 1) / ef * num(r.r) / dv : 0) : q * (1 + pct(r.p, 0)) * num(r.r) / (src === "inv" ? (i0 && ix ? 1 - k + k * ix / i0 : 1) : 1) / (src === "inv" ? F : 1);
      if (src === "inv" && num(r.r)) { inv = true; if (!(i0 && ix)) noIx = true; if (!num(r.idx) && t && t.prov) prov.push(nm); } if (b !== null && TT.has(r.q) && Math.abs(num(r.q) - b) > Math.max(1e-6, b * .005)) diff.push(`${nm} (${two(num(r.q))} / ${two(b)})`);
      if (!q || !num(r.r)) up.push(nm); else if (own && (ef < .2 || ef > 1 || pct(r.p, 1) > 1)) w.push(["warn", u("pwEff", esc(nm))]);
      qs.push({ q, b }); if (r.stg) stg[r.stg] = (stg[r.stg] || 0) + v; o[s] += v; return v; });
    const price = o.l + o.e + o.m + o.t, total = price * num(a.qty);
    if (up.length) w.push(["warn", u("pwRow", esc(up.join(", ")))]);
    if (noIx) w.push(["warn", u("pwIdx")]); if (inv && !num(a.f)) w.push(["warn", u("pwF")]); if (diff.length) w.push(["warn", u("pxDiff", esc(diff.join(", ")))]); if (prov.length) w.push(["warn", u("ixPv") + ": " + esc(prov.join(", "))]);
    if (num(c.claimed) && total && Math.abs(num(c.claimed) - total) > Math.max(1, total * .001)) w.push(["warn", u("pwClaim", two(num(c.claimed)), two(total))]);
    const own = (o.l + o.e) * F * (i0 && num(a.subIdx) ? 1 - k + k * num(a.subIdx) / i0 : 1), many = num(a.sub2) || num(a.sub3); if (!many && num(a.sub) && num(a.sub) > own) w.push(["red", u("pwLoss", two(num(a.sub)), two(own))]);
    if (many) [a.sub, a.sub2, a.sub3].forEach((x, i) => { if (num(x)) w.push(num(x) > own ? ["red", u("sbBad", i + 1, two(num(x) - own))] : ["", u("sbOk", i + 1, two(own - num(x)))]); });
    if (num(a.cons) && price > num(a.cons)) w.push(["", u("pwCons", two(price - num(a.cons)), (100 * (price - num(a.cons)) / price).toFixed(1))]);
    return { rows, o, qs, stg, prov: prov.length, D, F, price, withF: price * F, total, w };
  }
  const paPrice = c => { const r = paCalc(c); return r ? Math.round(r.price * 100) / 100 : ""; };
  // material balance numbers for one material row
  function matCalc(m) {
    const rec = cardsOf("mos").filter(c => c.mat === m.id).reduce((a, c) => a + num(c.qty), 0) + num(m.recX);
    const inst = cardsOf("smaj").filter(c => c.mat === m.id && c.kind === "final" && !c.closed).reduce((a, c) => a + num(c.qty), 0) + num(m.instX);
    const iss = num(m.issued), ret = num(m.ret), net = iss - ret, waste = net - inst;
    const byRec = (db.project.terms || {}).balF === "rec", wp = byRec ? (rec ? 100 * waste / rec : 0) : inst ? 100 * waste / inst : 0, bad = inst > net, ok = !bad && wp <= num(m.allow);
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
  // one discipline = the same full report, only with the cards of that discipline
  function reportsHTML() {
    const have = allDiscs(); if (repDisc && repDisc !== "—" && !have.includes(repDisc)) repDisc = "";
    const no = db.cards.some(c => track(c.track).disciplineField && !c.disc), chip = (v, n) => `<button class="${repDisc === v ? "on" : ""}" ${repDisc === v ? 'aria-current="true"' : ""} data-rd="${esc(v)}">${esc(n)}</button>`;
    const pick = `<div class="card who dp"><span class="muted">${u("dRep")}:</span>${chip("", u("dWhole"))}${have.map(d => chip(d, d)).join("")}${no ? chip("—", u("noDisc")) : ""}</div>`;
    SC = repDisc || null; try { return repBody(pick); } finally { SC = null; }
  }
  // whole project: one line per discipline, for the site manager and the project manager
  const discSums = () => { const R = C.tracks.filter(t => t.disciplineField).flatMap(t => rowsOf(t.id)); return [...allDiscs(), "—"].map(d => ({ d, R: R.filter(r => (r.c.disc || "—") === d) })).filter(x => x.R.length).map(x => ({ d: x.d, m: sums(x.R) })); };
  function discTable() { const X = discSums(); if (!X.length) return ""; const K = ["total", "open", "ok", "done", "ret", "red"];
    return `<div class="card wide" style="overflow-x:auto"><h3>${u("dAll")}</h3><table class="sum mg"><tr><th></th>${["total", "remain", "approvedN", "doneN", "returned", "overdue"].map(k => `<th>${u(k)}</th>`).join("")}</tr>${X.map(x => `<tr><td><button class="lnk" data-rd="${esc(x.d)}">${esc(dName(x.d))}</button></td>${K.map((k, i) => `<td class="${i > 3 && x.m[k] ? "r" : ""}">${x.m[k] || (i ? "" : 0)}</td>`).join("")}</tr>`).join("")}</table><p class="muted">${u("dNoIpc")}</p></div>`; }
  function qCard(d) { const ds = d === null ? qDiscs().filter(x => qItems(x).length) : [d]; return ds.some(x => qItems(x).length) ? `<div class="card wide"><h3>${u("qTitle")}</h3>${ds.map(x => (d === null ? `<h4>${esc(x)}</h4>` : "") + qTable(x)).join("")}</div>` : ""; }
  function discExtra() { // amounts, longest waiting and missing papers of one discipline
    const D = C.tracks.filter(t => t.disciplineField).map(t => ({ t, R: rowsOf(t.id) })), R = D.flatMap(d => d.R), A = D.flatMap(d => amtsOf(d.t, d.R).filter(x => x[1]).map(x => [d.t, ...x])), w = oldest(R), ms = w.filter(r => r.s.missing); let h = "";
    if (A.length) h += `<div class="card"><b>${u("amounts")}${curT()}</b><table class="sum">${A.map(([t, n, v]) => `<tr><td style="white-space:normal">${ic(t.id)} ${esc(tr(t.name))}<div class="muted">${esc(n)}</div></td><td style="text-align:end"><b>${money(v)}</b></td></tr>`).join("")}</table></div>`;
    if (w.length) h += `<div class="card"><b>${u("waitTop")}</b>${capped(w, r => `<div class="chk" data-open="${r.c.id}"><div class="sp">${esc(r.c.title)}<div class="muted">${ic(r.c.track)} ${esc(r.s.label)} · ${u("withShort")} ${esc(ownerName(r.who))}</div></div><span class="${r.red ? "badge red" : "muted"}">${u("dayN", Math.max(0, r.s.age))}</span></div>`, 7)}</div>`;
    if (ms.length) h += `<div class="card"><b>${u("docMiss")}</b>${capped(ms.sort((a, b) => b.s.missing - a.s.missing), r => `<div class="chk" data-open="${r.c.id}"><div class="sp">${esc(r.c.title)}<div class="muted">${ic(r.c.track)} ${r.s.list.filter((_, k) => !r.s.ticks[k]).slice(0, 3).map(x => esc(tr(x))).join(L === "fa" ? "، " : ", ")}${r.s.missing > 3 ? " …" : ""}</div></div><span class="badge warn">${u("docN", r.s.missing)}</span></div>`, 7)}</div>`;
    return h; }
  function repBody(pick) {
    const CS = SC === null ? db.cards : C.tracks.flatMap(t => cardsOf(t.id));
    const T = repMode !== "charts", G = repMode !== "tables", R = "var(--r)", GR = "var(--ok)", AM = "var(--a)", M1 = "var(--g)", M2 = "var(--c2)";
    let h = `<div class="pt"><h2>${ic("rep")} ${u("rTitle")}</h2><div class="seg">` +
      [["both", "rBoth"], ["tables", "rTab"], ["charts", "rCh"]].map(([k, n]) => `<button class="btn small ${repMode === k ? "" : "sec"}" data-rep="${k}">${u(n)}</button>`).join("") + `</div></div>` + pick;
    if (!db.cards.length) return h + `<div class="empty">${u("rNoData")}</div>`;
    if (!CS.length) return h + `<div class="empty">${u("dNone")}</div>` + qCard(SC);
    const live = CS.filter(c => !c.closed).map(c => ({ c, s: cardState(c) })), isRed = x => !x.s.last && (x.s.stale || x.c.returned);
    h += overallHTML() + (SC === null ? "" : `<p class="muted intro wide">${u("dNoIpc")}</p>`) + (SC === null ? discTable() : "") + qCard(SC) + nbCard(SC) + (SC === null ? "" : discExtra());
    if (G) h += `<div class="card"><b>${u("rAll")}</b>` + donut([{ t: u("rDone"), n: live.filter(x => x.s.last).length, c: GR }, { t: u("rWait"), n: live.filter(x => !x.s.last && !isRed(x)).length, c: AM }, { t: u("rRed"), n: live.filter(isRed).length, c: R }]) + `</div>`;
    // red items + why
    const red = CS.filter(c => !cardState(c).last && redWhy(c).length);
    if (red.length) h += `<div class="card"><b>${u("rWhy")}</b>` + capped(red, c => `<div class="chk" data-open="${c.id}"><div class="sp"><b>${esc(c.title)}</b><div class="muted">${ic(c.track)} ${redWhy(c).join(" · ")}</div></div></div>`) + `</div>`;
    // payment applications: claimed vs the latest certified amount
    const ip = cardsOf("ipc").filter(c => !c.closed && num(c.claimed)).map(c => ({ c, a: num(c.claimed), b: num(c.client) || num(c.pm) || num(c.consultant) }));
    if (ip.length) { const mx = Math.max(...ip.map(x => Math.max(x.a, x.b)));
      h += `<div class="card" style="overflow-x:auto"><b>${u("rIpc")}</b>`;
      if (G) h += ip.slice(-12).map(x => `<div style="margin-top:8px">${esc(x.c.title)}</div>` + barRow(u("rClaim"), x.a, mx, short(x.a), M1) + barRow(u("rCert"), x.b, mx, x.b ? short(x.b) : "–", M2)).join("");
      if (T) h += `<table class="sum"><tr><th></th><th>${u("rClaim")}</th><th>${u("rCert")}</th><th>${u("rDiff")}</th></tr>` + ip.map(x => `<tr><td style="white-space:normal;min-width:90px">${esc(x.c.title)}</td><td>${money(x.a)}</td><td>${x.b ? money(x.b) : "–"}</td><td class="r">${x.b ? money(x.b - x.a) : "–"}</td></tr>`).join("") + `</table>`;
      h += `</div>`; }
    // QC of the executed work
    const qt = C.tracks.filter(t => t.workQC).map(t => { const cs = cardsOf(t.id).filter(c => !c.closed); return { t, cs, ok: cs.filter(c => wqcOf(c) === "ok").length, no: cs.filter(c => wqcOf(c) === "no").length }; }).filter(x => x.cs.length);
    if (qt.length) { const miss = [...new Set(qt.flatMap(x => x.cs.filter(c => wqcDue(c) && wqcOf(c) !== "ok")))];
      h += `<div class="card" style="overflow-x:auto"><b>${u("wqc")}</b>`;
      if (G) h += qt.map(x => `<div style="margin-top:8px">${ic(x.t.id)} ${esc(tr(x.t.name))}</div>` + barRow(u("wqcOk"), x.ok, x.cs.length, null, GR) + barRow(u("wqcNone"), x.cs.length - x.ok - x.no, x.cs.length, null, AM) + barRow(u("wqcNo"), x.no, x.cs.length, null, R)).join("");
      if (T) h += `<table class="sum"><tr><th></th><th>${u("wqcOk")}</th><th>${u("wqcNone")}</th><th>${u("wqcNo")}</th></tr>` + qt.map(x => `<tr><td>${ic(x.t.id)} ${esc(tr(x.t.name))}</td><td>${x.ok}</td><td>${x.cs.length - x.ok - x.no}</td><td class="r">${x.no}</td></tr>`).join("") + `</table>`;
      h += capped(miss, c => `<div class="chk" data-open="${c.id}"><div class="sp">${ic(c.track)} ${esc(c.title)}${wqcLine(c)}</div></div>`) + `</div>`; }
    // cards by stage per track: chart and table
    C.tracks.forEach(t => { const cs = cardsOf(t.id).filter(c => !c.closed); if (!cs.length) return; const ns = t.stages.map(s => cs.filter(c => c.stage === s.id).length), mx = Math.max(1, ...ns);
      h += `<div class="card" style="overflow-x:auto"><b>${ic(t.id)} ${esc(tr(t.name))} – ${u("byStage")}</b>` + (G ? t.stages.map((s, k) => barRow(esc(tr(s.name)), ns[k], mx)).join("") : "") +
        (repMode === "tables" ? `<table class="sum"><tr>${t.stages.map(s => `<th>${esc(tr(s.name))}</th>`).join("")}</tr><tr>${ns.map(n => `<td>${n}</td>`).join("")}</tr></table>` : "") + `</div>`; });
    // measurement records temp vs final by discipline
    const sm = cardsOf("smaj").filter(c => !c.closed);
    if (sm.length) { const ds = [...new Set(sm.map(c => c.disc || "—"))].map(d => { const x = sm.filter(c => (c.disc || "—") === d), tm = x.filter(c => c.kind !== "final"); return { d, t: tm.length, n: tm.filter(c => !c.parent).length, f: x.length - tm.length }; }), mx = Math.max(...ds.map(x => Math.max(x.t, x.f)));
      h += `<div class="card" style="overflow-x:auto"><b>${u("smajTable")}</b>`;
      if (G) h += ds.map(x => `<div style="margin-top:8px">${esc(x.d)}</div>` + barRow(u("kTemp"), x.t, mx, null, M2) + barRow(u("kFinal"), x.f, mx, null, M1)).join("");
      if (T) h += `<table class="sum"><tr><th></th><th>${u("kTemp")}</th><th>${u("tempNoFinal")}</th><th>${u("kFinal")}</th></tr>` + ds.map(x => `<tr><td>${esc(x.d)}</td><td>${x.t}</td><td class="r">${x.n}</td><td>${x.f}</td></tr>`).join("") + `</table>`;
      h += `</div>`; }
    const woUsed = new Set(db.cards.map(c => c.wo)), wos = cardsOf("wo").filter(c => !c.closed && !woUsed.has(c.id));
    if (cardsOf("wo").length) h += `<div class="card"><b>${u("woOpen", wos.length)}</b>${capped(wos, c => `<div class="chk" data-open="${c.id}"><div class="sp">${esc(c.title)}</div></div>`)}</div>`;
    const vs = cardsOf("var").filter(c => !c.closed);
    if (vs.length) { const va = vs.reduce((a, c) => a + num(c.claimed), 0), vb = vs.reduce((a, c) => a + num(c.approved), 0);
      h += `<div class="card"><b>${u("varAmt", short(va), short(vb))}</b>${G && va ? barRow(u("rClaim"), va, Math.max(va, vb), short(va), M1) + barRow(u("approvedAmt"), vb, Math.max(va, vb), short(vb), M2) : ""}</div>`; }
    return h;
  }
  const woLinked = w => db.cards.filter(c => c.wo === w.id);

  function projHTML() {
    const P = db.project, T = P.terms || {};
    const tf = [["timeBar", "timeBar"], ["retention", "retention"], ["mosPct", "mosPct"], ["ohp", "ohp"], ["labour", "labour"], ["waste", "wasteP"]];
    let h = `<div class="pt"><h2>${ic("proj")} ${u("pTitle")}</h2></div><div class="card"><label>${u("pName")}</label><input data-pn value="${esc(P.name || "")}">
      <label>${u("ctType")}</label><select data-ct>${CT.list.map(x => opt(x.id, tl(x.name), (P.contract || "") === x.id)).join("")}</select><p class="muted" style="margin-top:-6px">${u("ctNote")}</p>${ctNames()}
      <b>${u("dcT")}</b>${allDiscs().map(d => { const n = discUse(d); return `<div class="chk"><div class="sp"><bdi>${esc(d)}</bdi>${n ? `<div class="muted">${u("dcUse", n)}</div>` : ""}</div><button class="btn small sec" data-dcr="${esc(d)}">${u("dcRen")}</button><button class="btn small sec" data-dcx="${esc(d)}" aria-label="${u("del")}: ${esc(d)}" ${n ? "disabled" : ""}>${ic("x")}</button></div>`; }).join("") || `<p class="muted">${u("dcNo")}</p>`}${usualD().length ? `<p class="muted" style="margin:12px 0 8px">${u("dcTap")}</p><div class="who dp">${usualD().map(n => `<button data-dcu="${esc(n)}">+ ${esc(n)}</button>`).join("")}</div>` : ""}<div style="margin-bottom:16px"><button class="btn small sec" data-dca>${u("qAddD")}</button></div>
      <label>${u("ctCur")}</label><input data-cur list="curs" value="${esc(P.cur || "")}"><datalist id="curs">${["EUR", "SEK", "NOK", "DKK", "GBP", "USD", "CAD", "IRR"].map(x => `<option value="${x}">`).join("")}</datalist>
      <details class="fold2" ${P.words && Object.keys(P.words).length ? "open" : ""}><summary>${u("ctWords")}</summary><p class="muted">${u("ctEmpty")}</p><div class="amts">${["consultant", "pm", "client", ...C.tracks.map(t => t.id)].map(k => `<label>${esc(track(k) ? tr(track(k).name) : ownerName(k))}</label><input data-cw="${k}" style="text-align:start" value="${esc((P.words || {})[k] || "")}">`).join("")}</div></details></div>`;
    h += `<div class="card"><b>${u("pTerms")}</b><div class="amts">` + tf.map(([k, l]) => `<label>${u(l)}</label><input inputmode="decimal" data-pt="${k}" value="${esc(T[k] || "")}">`).join("") + `</div>
      <label>${u("baF")}</label><select data-balf>${opt("", u("baA"), T.balF !== "rec")}${opt("rec", u("baB"), T.balF === "rec")}</select>
      <label>${u("pNotes")}</label><textarea rows="4" data-pt="notes">${esc(T.notes || "")}</textarea>
      <div class="row" style="margin-top:6px"><b class="sp">${u("pFiles")} (${(P.files || []).length})</b><label class="btn small sec" style="margin:0">${u("attachFiles")}<input type="file" multiple data-pf style="display:none"></label></div>
      <div>${(P.files || []).map(fileChip).join("") || `<span class="muted">${u("filesHint")}</span>`}</div></div>`;
    const pv = db.cards.filter(c => !c.closed && ((paCalc(c) || {}).prov || (c.adj && (adjCalc(c) || {}).prov)));
    h += `<div class="card" data-pbase><b>${u("plSetT")}</b>${baseForm()}</div>`;
    h += `<div class="card"><b>${u("ixT")} (${(P.idx || []).length})</b><p class="muted">${u("ixH")}</p>${ixList()}<button class="btn small sec" data-ixadd>${u("ixAdd")}</button>${pv.length ? `<h4>${u("ixUse")}</h4>${capped(pv, c => `<div class="chk" data-open="${c.id}"><div class="sp">${esc(c.title)}</div></div>`)}` : ""}</div>`;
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
    const rw = () => { applyWords(); re(); };
    m.querySelectorAll("[data-dcu]").forEach(b => b.onclick = () => { db.disciplines = [...discs(), b.dataset.dcu]; re(); });
    m.querySelector("[data-dca]").onclick = () => { PK = new Set(); sheet(`<div class="sh"><h3>${u("dcQ")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div>${pickHTML()}`, root => bindPick(root, () => { closeSheet(); re(); })); };
    m.querySelectorAll("[data-dcx]").forEach(b => b.onclick = () => { const d = b.dataset.dcx; if (discUse(d)) { toast(u("dcCant")); return; } if (!window.confirm(u("removeQ", d))) return; db.disciplines = discs().filter(x => x !== d); if (repDisc === d) repDisc = db.repDisc = ""; re(); });
    m.querySelectorAll("[data-dcr]").forEach(b => b.onclick = () => { const d = b.dataset.dcr; sheet(`<div class="sh"><h3>${u("dcRen")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div><label>${u("qDname")}</label><input data-dn value="${esc(d)}"><div class="ft"><span class="sp"></span><button class="btn" data-ok>${u("saveB")}</button></div>`, root => { root.querySelector("[data-ok]").onclick = async () => { const n = root.querySelector("[data-dn]").value.trim(); if (!n || n === d) { closeSheet(); return; } if (allDiscs().includes(n)) { toast(u("dcHave")); return; } await renDisc(d, n); closeSheet(); render(); }; }); });
    m.querySelector("[data-balf]").onchange = e => { (P.terms = P.terms || {}).balF = e.target.value; save(); };
    bindBase(m, re); m.querySelectorAll("[data-ixe]").forEach(b => b.onclick = () => ixSheet(P.idx[b.dataset.ixe], re)); m.querySelector("[data-ixadd]").onclick = () => ixSheet(null, re);
    m.querySelector("[data-ct]").onchange = e => { P.contract = e.target.value; rw(); }; m.querySelector("[data-cur]").onchange = e => { P.cur = e.target.value.trim(); re(); };
    m.querySelectorAll("[data-cw]").forEach(i => i.onchange = () => { const w = P.words = P.words || {}; if (i.value.trim()) w[i.dataset.cw] = i.value.trim(); else delete w[i.dataset.cw]; rw(); });
    m.querySelectorAll("[data-pt]").forEach(i => i.onchange = () => { (P.terms = P.terms || {})[i.dataset.pt] = i.dataset.pt === "notes" ? i.value : i.value.trim() ? numIn(i.value) : ""; save(); });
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
    let h = `<div class="pt"><h2>${ic("mat")} ${u("matTitle")}</h2></div><p class="muted intro">${u("matSub")}</p>`;
    if (!db.mat.length) return h + `<div class="empty">${u("noMat")}</div>`;
    return h + db.mat.map(m => { const r = matCalc(m);
      return `<div class="card" data-mat="${m.id}"><div class="row"><b class="sp">${esc(m.name)} <span class="muted">(${esc(m.unit || "")})</span></b>${r.inst ? `<span class="badge ${r.ok ? "" : "red"}">${r.bad ? u("matBad") : r.ok ? u("ok") : u("notOk")}</span>` : ""}</div>
        <div class="amts"><label>${u("received")}</label><input value="${money(r.rec)}" disabled>
        <label>${u("issued")}</label><input inputmode="decimal" data-mf="issued" value="${esc(m.issued || "")}">
        <label>${u("returnedQ")}</label><input inputmode="decimal" data-mf="ret" value="${esc(m.ret || "")}">
        <label>${u("installed")}</label><input value="${money(r.inst)}" disabled>
        <label>${u("allowW")}</label><input inputmode="decimal" data-mf="allow" value="${esc(m.allow || "")}"></div><div class="muted" style="margin-bottom:8px">${u("baF")}: ${u((db.project.terms || {}).balF === "rec" ? "baB" : "baA")}</div>
        <div class="grid3"><div><span class="muted">${u("stock")}</span><b>${money(r.stock)}</b></div><div><span class="muted">${u("waste")}</span><b>${money(r.waste)}</b></div><div><span class="muted">%</span><b>${r.inst ? r.wp.toFixed(1) + "%" : "–"}</b></div></div>
        <div class="row" style="margin-top:8px"><button class="btn small sec" data-mrec>${u("matRecord")}</button><span class="sp"></span><button class="btn small danger" data-mdel>${u("matDel")}</button></div></div>`; }).join("");
  }
  function matText(m) {
    const r = matCalc(m), FA = L === "fa";
    return (FA ? `صورت‌مجلس بالانس متریال – ${m.name} (${m.unit || ""})\n` : `Material reconciliation record – ${m.name} (${m.unit || ""})\n`) +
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
    sheet(`<div class="sh"><h3>${u("matAdd")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div>
      <label>${u("matName")}</label><input data-f="n"><label>${u("unit")}</label><input data-f="u"><label>${u("allowW")}</label><input inputmode="decimal" data-f="a" value="${esc((db.project.terms || {}).waste || "")}">
      <div class="row"><span class="sp"></span><button class="btn" data-ok>${u("add")}</button></div>`, root => {
      root.querySelector("[data-ok]").onclick = () => { const n = root.querySelector("[data-f=n]").value.trim(); if (!n) { need(root, "[data-f=n]", "needN"); return; }
        db.mat.push({ id: "m" + Date.now(), name: n, unit: root.querySelector("[data-f=u]").value.trim(), allow: root.querySelector("[data-f=a]").value.replace(/[^\d.]/g, "") }); save(); closeSheet(); render(); }; });
  }

  // done / open / overdue of a set of rows, as text and as one thin bar
  function split(R) { const m = sums(R.filter(r => !r.closed)); return { all: m.done + m.open, done: m.done, open: m.open, late: m.red }; }
  const miniBar = m => `<span class="mb" aria-hidden="true"><i style="flex:${m.done};background:var(--ok)"></i><i style="flex:${m.open - m.late};background:var(--a)"></i><i style="flex:${m.late};background:var(--r)"></i></span>`;
  const nums = (m, jf) => { const x = (k, v, n) => v || k !== "red" ? `<${jf ? "button" : "span"} ${jf ? `data-jf="${jf(k)}"` : ""} class="n-${k}"><b>${v}</b> ${u(n)}</${jf ? "button" : "span"}>` : ""; return `<span class="nums">${x("done", m.done, "lDone")}${x("open", m.open, "lOpen")}${x("red", m.late, "lLate")}</span>`; };
  let homeOpen = {};
  const fold = (id, icon, name, m, body) => `<details class="fold" data-fold="${esc(id)}" ${homeOpen[id] ? "open" : ""}><summary>${icon}<span class="fn">${name}</span>${ic("chev", "chev")}${nums(m)}${miniBar(m)}</summary><div class="fb">${body}</div></details>`;
  function homeHTML() {
    const rows = db.cards.map(rowOf), live = rows.filter(r => !r.closed), all = split(rows);
    const alerts = rows.filter(r => r.open && (r.red || r.c.wo === "?" || r.c.asbuiltPending || dueText(r.c) && dueIn(r.c) <= 7)).sort((a, b) => b.s.age - a.s.age);
    let h = `<div class="pt"><h2>${esc(db.project.name || u("overview"))}</h2></div>`;
    if (db.cards.length) h += `<div class="card top"><div class="big"><div><b>${all.done}</b>${u("doneN")}</div><div><b>${all.open}</b>${u("rOpen")}</div><div class="${all.late ? "bad" : ""}"><b>${all.late}</b>${u("overdue")}</div></div>${miniBar(all)}</div>`;
    { const A = plRows(""), S = plSum(A), k = A.filter(({ r }) => r.R !== null), l = k.filter(({ r }) => r.R < -.005).length; if (k.length) h += `<div class="card"><h3>${u("plT")}</h3><div class="chk" data-v="pl"><div class="sp">${plWord(S.R)}${l ? `<div class="tw">${u("plLs", l)}</div>` : ""}</div><b class="${lossC(S.R)}"><bdi dir="ltr">${S.R < 0 ? "−" : ""}${money(Math.abs(S.R))}</bdi>${cur() ? " " + esc(cur()) : ""}</b></div></div>`; }
    if (!allDiscs().length) h += `<div class="card" data-pick><h3>${u("dcQ")}</h3>${pickHTML(true)}</div>`;
    if (!db.cards.length) h += `<div class="empty">${u("noItemsHome")}<p class="muted" style="margin-top:8px">${u("homeDev")}</p></div>`;
    if (alerts.length) h += `<div class="card"><h3>${u("attention")}</h3>` + capped(alerts, ({ c, s }) =>
      `<div class="chk" data-open="${c.id}"><div class="sp"><b>${esc(c.title)}</b><div class="muted">${esc(tr(s.t.name))}${s.stale ? " · " + esc(s.label) : ""}${c.asbuiltPending ? u("addAsbuilt") : ""}</div>${dueText(c) ? `<div class="tw">${dueText(c)}</div>` : ""}${c.wo === "?" ? `<div class="tw">${u("woFill")}</div>` : ""}<div class="nx">${esc(s.nextTxt)}</div></div>${s.stale ? `<span class="badge red">${u("dayN", s.age)}</span>` : ""}</div>`, 5) + `<button class="btn small sec" data-v="rep" style="margin-top:10px">${u("seeRep")}</button></div>`;
    // tree: discipline -> section -> filtered list
    const dt = C.tracks.filter(t => t.disciplineField).map(t => t.id), dr = live.filter(r => dt.includes(r.c.track)), ds = [...new Set(dr.map(r => r.c.disc || "—"))];
    const line = (t, R, d) => { const m = split(R), jf = k => esc(`${t.id}|${k ? "status" : ""}|${k}${d ? "|" + encodeURIComponent(d) : ""}`); return `<div class="tl"><button class="tn" data-jf="${jf("")}">${ic(t.id)}${esc(tr(t.name))}</button>${nums(m, jf)}</div>`; };
    if (ds.length) h += `<div class="card"><h3>${u("byDisc")}</h3>` + ds.map(d => { const R = dr.filter(r => (r.c.disc || "—") === d);
      return fold("d:" + d, "", d === "—" ? u("noDisc") : esc(d), split(R), C.tracks.filter(t => R.some(r => r.c.track === t.id)).map(t => line(t, R.filter(r => r.c.track === t.id), d)).join("") + `<button class="btn small sec" data-rd="${esc(d)}" style="margin-top:10px">${ic("rep")}${u("dFull")}</button>`); }).join("") + `</div>`;
    h += `<div class="card"><h3>${u("bySec")}</h3>` + C.tracks.map(t => {
      const R = rows.filter(r => r.c.track === t.id), op = R.filter(r => r.open), cs = R.map(r => r.c); let b = `<div class="muted">${esc(tr(t.hint))}</div>`;
      if (t.ipc && cs.length) { const sum = k => cs.reduce((a, c) => a + (Number(c[k]) || 0), 0);
        b += `<div class="grid3" style="margin-top:8px"><div><span class="muted">${u("claimed")}</span><b>${short(sum("claimed"))}</b></div><div><span class="muted">${u("clientApproved")}</span><b>${short(sum("client"))}</b></div><div><span class="muted">${u("paid")}</span><b>${short(sum("paid"))}</b></div></div>`; }
      b += op.slice(0, 3).map(({ c, s }) => `<div class="chk" data-open="${c.id}"><div class="sp">${esc(c.title)}<div class="nx">${esc(s.nextTxt)}</div></div></div>`).join("");
      return fold("t:" + t.id, ic(t.id), esc(tr(t.name)), split(R), b + `<button class="btn small sec" data-v="${t.id}" style="margin-top:10px">${u("goSec")}</button>`); }).join("") + `</div>`;
    return h;
  }
  function menuSheet() {
    sheet(`<div class="sh"><h3>${u("menu")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div><div class="mgrid">` + `<button data-mv="qty" class="${view === "qty" ? "on" : ""}">${ic("qty")}<span>${u("qTitle")}</span></button><button data-mv="nb" class="${view === "nb" ? "on" : ""}">${ic("ipc")}<span>${u("nbT")}</span></button><button data-mv="pl" class="${view === "pl" ? "on" : ""}">${ic("pl")}<span>${u("plT")}</span></button>` + C.tracks.map(t => { const m = split(rowsOf(t.id));
      return `<button data-mv="${t.id}" class="${view === t.id ? "on" : ""}">${ic(t.id)}<span>${esc(tr(t.name))}</span>${nums({ ...m, done: m.done })}</button>`; }).join("") + `</div>`, root => {
      root.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => { view = b.dataset.mv; closeSheet(); render(); window.scrollTo(0, 0); }); });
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
    let h = `<div class="pt"><h2>${ic(t.id)} ${esc(tr(t.name))}</h2><button class="btn small sec" data-xl="${t.id}">${ic("dl")}${u("xl")}</button></div><div class="card">
      <div class="kp">${k("", m.total, u("total"))}${k("open", m.open, u("remain"))}${k("ok", m.ok, u("approvedN"))}${k("done", m.done, u("doneN"))}${k("ret", m.ret, u("returned"), 1)}${k("red", m.red, u("overdue"), 1)}</div>
      <div class="who"><span class="muted">${u("withWho")}:</span>${WHO.map((w, i) => m.who[i] ? `<button data-set="who" data-to="${w}" class="${f.who === w ? "on" : ""}">${esc(ownerName(w))} <b>${m.who[i]}</b></button>` : "").join("") || `<span class="muted">–</span>`}<span class="sp"></span><button data-tog class="lk">${u(f.more ? "less" : "more")}</button></div>`;
    if (f.more) {
      const live = R.filter(r => !r.closed), ns = t.stages.map(s => live.filter(r => r.c.stage === s.id).length), mx = Math.max(1, ...ns);
      h += `<div style="margin-top:10px"><b>${u("byStage")}</b>${t.stages.map((s, i) => barRow(esc(tr(s.name)), ns[i], mx)).join("")}</div>`;
      if (t.workQC && live.length) h += `<div style="margin-top:10px"><b>${u("wqc")}</b>${barRow(u("wqcOk"), m.qc.ok, live.length, null, "var(--ok)")}${barRow(u("wqcNone"), m.qc.none, live.length, null, "var(--a)")}${barRow(u("wqcNo"), m.qc.no, live.length, null, "var(--r)")}</div>`;
      const am = amtsOf(t, R); if (am.length) { const ax = Math.max(1, ...am.map(x => x[1])); h += `<div style="margin-top:10px"><b>${u("amounts")}</b>${am.map(x => barRow(x[0], x[1], ax, short(x[1]))).join("")}</div>`; }
      const o = oldest(R).slice(0, 5); if (o.length) h += `<div style="margin-top:10px"><b>${u("waitTop")}</b>${o.map(r => `<div class="chk" data-open="${r.c.id}"><div class="sp">${esc(r.c.title)}<div class="muted">${esc(r.s.label)} · ${u("withShort")} ${esc(ownerName(r.who))}</div></div><span class="${r.red ? "badge red" : "muted"}">${u("dayN", r.s.age)}</span></div>`).join("")}</div>`;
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
    const f = flt(t.id), sel = (key, name, list, all = true) => `<label>${name}<select data-ff="${key}">${all ? opt("", u("fAll"), !f[key]) : ""}${list.map(([v, n]) => opt(v, n, f[key] === v)).join("")}</select></label>`;
    const ds = [...new Set(discs().concat(R.map(r => r.c.disc).filter(Boolean)))]; if (R.some(r => !r.c.disc)) ds.push("—");
    return `<div class="flt ${f.open ? "open" : ""}"><div class="fq"><input class="ffq" type="search" data-q aria-label="${u("search")}" placeholder="${u("search")}" value="${esc(f.q)}"><button class="btn sec" data-fo aria-expanded="${!!f.open}">${ic("filter")}${u("fBtn")}<b data-fn>${fNum(f)}</b></button></div><div class="ff">` +
      sel("stage", u("stageC"), t.stages.map(s => [s.id, tr(s.name)])) + sel("who", u("withWho"), WHO.map(w => [w, ownerName(w)])) +
      sel("status", u("status"), [["open", u("remain")], ["ok", u("approvedN")], ["done", u("doneN")], ["ret", u("returned")], ["red", u("overdue")]].concat(t.canRemove ? [["closed", u("stRemoved")]] : [])) +
      (t.disciplineField ? sel("disc", u("discipline"), ds.map(d => [d, d === "—" ? u("noDisc") : d])) : "") +
      (t.smaj ? sel("kind", u("kind"), [["temp", u("kTemp")], ["final", u("kFinal")]]) : "") +
      (t.workQC ? sel("qc", u("wqc"), [["ok", u("wqcOk")], ["none", u("wqcNone")], ["no", u("wqcNo")]]) : "") +
      sel("sort", u("fSort"), [["attn", u("sAttn")], ["new", u("sNew")], ["old", u("sOld")], ["name", u("sName")]], false) + `</div></div>`;
  }
  const fNum = f => [f.stage, f.who, f.disc, f.kind, f.qc, f.status].filter(Boolean).length || "";
  function listHTML(t) {
    const f = flt(t.id), R = filtered(t.id), all = cardsOf(t.id).length, kids = {}, used = new Set();
    if (t.smaj) cardsOf("smaj").forEach(c => { if (c.parent) kids[c.parent] = (kids[c.parent] || 0) + 1; });
    if (t.id === "wo") db.cards.forEach(c => { if (c.wo) used.add(c.wo); });
    let h = `<div class="row" style="margin:0 2px 8px"><b class="sp">${u("shown", R.length, all)}</b>${fOn(f) ? `<button class="btn small sec" data-clr>${u("clear")}</button><button class="btn small sec" data-xlf="${t.id}">${u("xl")} (${R.length})</button>` : ""}</div>`;
    if (!R.length) return h + `<div class="empty">${u("noMatch")}</div>`;
    const flag = (r, c) => { const w = []; if (c.returned && r.open) w.push(u("returned")); if (t.workQC && !r.closed) { if (r.qc === "no") w.push("QC ✗"); else if (r.qc === "none" && wqcDue(c)) w.push("QC ?"); }
      if (t.smaj && c.kind !== "final" && !c.parent && !r.closed && stageIdx(c) > 1) w.push(u("tempNoFinal")); if (t.id === "wo" && !r.closed && !used.has(c.id)) w.push(u("tempNoRep")); return w.length ? ` · <span style="color:var(--r)">${w.join(" · ")}</span>` : ""; };
    h += `<div class="card" style="padding-top:4px;padding-bottom:4px">` + R.slice(0, f.n).map(r => { const c = r.c, s = r.s;
      const mid = [c.ref && !c.title.includes(c.ref) ? esc(c.ref) : "", c.disc ? esc(c.disc) : "", r.open ? `${u("withShort")} <b>${esc(ownerName(r.who))}</b>` : "", t.smaj && c.kind === "final" ? u("tempsIn", kids[c.id] || 0) : "", r.amt ? money(r.amt) : ""].filter(Boolean).join(" · ");
      return `<div class="li" data-open="${c.id}"><span class="dot ${r.closed ? "x" : r.ret || r.red ? "r" : r.done ? "" : "a"}"></span><div class="sp"><div class="t">${esc(c.title)}</div><div class="muted">${mid}${flag(r, c)}</div></div><div class="le"><span class="badge ${r.ret ? "red" : r.done ? "" : "grey"}">${esc(s.label)}</span>${r.open ? `<span class="dy ${r.red ? "late" : ""}">${u("dayN", Math.max(0, s.age))}</span>` : ""}</div></div>`; }).join("") + `</div>`;
    return h + (R.length > f.n ? `<div style="text-align:center"><button class="btn sec" data-mor>${u("showMore", Math.min(PAGE, R.length - f.n))}</button></div>` : "");
  }
  const genName = t => { const g = T0[C.tracks.indexOf(t)].name; return tr(g) !== tr(t.name) ? tr(g) : ""; };
  const ctNames = () => { const a = C.tracks.filter(t => genName(t)); return a.length ? `<details class="fold2" open><summary>${u("ctChg")}</summary><p class="muted">${a.map(t => `<bdi>${esc(genName(t))}</bdi> ${L === "fa" ? "←" : "→"} <b><bdi>${esc(tr(t.name))}</bdi></b>`).join("<br>")}</p></details>` : ""; };
  const trackHTML = t => { const g = genName(t), h = trackBody(t); return g ? h.replace("</h2>", ` <span class="muted" style="font-size:14px;font-weight:400">(${esc(g)})</span></h2>`) : h; };
  function trackBody(t) {
    const R = rowsOf(t.id);
    if (!R.length) return `<div class="pt"><h2>${ic(t.id)} ${esc(tr(t.name))}</h2></div><div class="card"><div class="muted">${esc(tr(t.hint))}</div><div class="muted" style="margin-top:6px">${u("stages")}: ${t.stages.map(s => esc(tr(s.name))).join(" → ")}</div></div><div class="empty">${u("noItems")}<br><button class="btn" data-new style="margin-top:12px">${u("newIt")}</button></div>`;
    return mgmtHTML(t, R) + filtersHTML(t, R) + `<div id="list">${listHTML(t)}</div>`;
  }
  // refresh the list and the highlighted buttons, keep the search box (and the keyboard) as it is
  function listOnly() {
    const t = track(view), l = $("#list"); if (!t || !l) return; const f = flt(view);
    l.innerHTML = listHTML(t);
    document.querySelectorAll("[data-set]").forEach(b => b.classList.toggle("on", f[b.dataset.set] === b.dataset.to && (b.dataset.to !== "" || !fOn(f))));
    document.querySelectorAll("[data-ff]").forEach(x => { x.value = f[x.dataset.ff]; }); const fn = $("[data-fn]"); if (fn) fn.textContent = fNum(f);
    l.querySelectorAll("div[data-open]").forEach(x => { x.tabIndex = 0; x.setAttribute("role", "button"); });
  }
  function trackClick(e) {
    const g = a => e.target.closest(`[${a}]`); let b;
    if ((b = g("data-jf"))) { const [tid, key, val, dc] = b.dataset.jf.split("|"); delete F[tid]; if (key) flt(tid)[key] = val; if (dc) flt(tid).disc = decodeURIComponent(dc); view = tid; render(); window.scrollTo(0, 0); return true; }
    if ((b = g("data-rd"))) { repDisc = b.dataset.rd; db.repDisc = repDisc; view = "rep"; save(); render(); window.scrollTo(0, 0); return true; }
    if (g("data-pdf")) { printReport(); return true; }
    if (tblClick(g) || qtyClick(g)) return true;
    if ((b = g("data-xl"))) { makeExcel(b.dataset.xl, false); return true; }
    if ((b = g("data-xlf"))) { makeExcel(b.dataset.xlf, true); return true; }
    if (!track(view)) return false;
    const f = flt(view);
    if ((b = g("data-set"))) { const k = b.dataset.set, v = b.dataset.to; f[k] = f[k] === v ? "" : v; f.n = PAGE; listOnly(); return true; }
    if (g("data-fo")) { f.open = !f.open; $(".flt").classList.toggle("open", f.open); g("data-fo").setAttribute("aria-expanded", f.open); return true; }
    if (g("data-tog")) { f.more = !f.more; render(); return true; }
    if (g("data-clr")) { F[view] = Object.assign({}, { more: f.more, sort: f.sort, open: f.open }, { q: "", stage: "", who: "", disc: "", kind: "", qc: "", status: "", n: PAGE }); const q = $("[data-q]"); if (q) q.value = ""; listOnly(); return true; }
    if (g("data-mor")) { f.n += PAGE; listOnly(); return true; }
    return false;
  }
  function overallHTML() {
    const D = C.tracks.filter(t => (SC === null || t.disciplineField) && (!t.tender || cardsOf(t.id).length)).map(t => { const R = rowsOf(t.id); return { t, R, m: sums(R) }; }), dj = SC === null ? "" : esc("|" + encodeURIComponent(SC)), all = sums(D.flatMap(d => d.R)), W = WHO.map((w, i) => i).filter(i => all.who[i]);
    const td = (t, key, val, n, r) => `<td ${t && n ? `data-jf="${t.id}|${key}|${val}${dj}"` : ""} class="${r && n ? "r" : ""}">${n || (key === "" ? 0 : "")}</td>`;
    const line = (t, m) => td(t, "", "", m.total) + td(t, "status", "open", m.open) + W.map(i => td(t, "who", WHO[i], m.who[i])).join("") + td(t, "status", "ok", m.ok) + td(t, "status", "done", m.done) + td(t, "status", "ret", m.ret, 1) + td(t, "status", "red", m.red, 1);
    return `<div class="card"><div class="row"><h3 class="sp">${SC === null ? u("mgmtAll") : u("dMg", esc(dName(SC)))}</h3><button class="btn small sec" data-pdf>PDF</button><button class="btn small" data-xl="${SC === null ? "all" : esc("disc:" + SC)}">${u("xl")}</button></div><div style="overflow-x:auto"><table class="sum mg"><tr><th></th><th>${u("total")}</th><th>${u("remain")}</th>${W.map(i => `<th>${u("withShort")} ${esc(ownerName(WHO[i]))}</th>`).join("")}<th>${u("approvedN")}</th><th>${u("doneN")}</th><th>${u("returned")}</th><th>${u("overdue")}</th></tr>` +
      D.map(d => `<tr><td data-jf="${d.t.id}||${dj}">${ic(d.t.id)} ${esc(tr(d.t.name))}</td>${line(d.t, d.m)}</tr>`).join("") + `<tr class="tt"><td>${u("total")}</td>${line(null, all)}</tr></table></div></div>`;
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
      ...w(t.woLink, "wo", u("wo"), 26, "", r => r.c.wo === "?" ? u("woUnk") : ti(r.c.wo)), ...w(t.smaj || t.id === "var", "from", u("fromRep"), 26, "", r => ti(r.c.linkedFrom)), ...w(t.smaj, "parent", u("inFinal"), 26, "", r => ti(r.c.parent)),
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
  const KPI = d => [[u("total"), d.total, "kpi"], [u("remain"), d.open, "kpi"], ...WHO.map((w, i) => [`${u("withShort")} ${ownerName(w)}`, d.who[i], "int"]), [u("approvedN"), d.ok, "kpi"], [u("doneN"), d.done, "kpi"], [u("returned"), d.ret, d.m.ret ? "red" : "int"], [u("overdue"), d.red, d.m.red ? "red" : "int"], [u("stRemoved"), d.closed, "int"]];
  function detSheet(d, top) {
    const X = window.CC_XLSX, n = d.cols.length, L = d.at, rows = [];
    if (top) { // short management summary, always visible above the filterable table
      rows.push([{ v: tr(d.t.name), s: "h2" }]);
      const kp = KPI(d), put = (list, s) => { const a = [], b = []; list.slice(0, Math.max(n, 1)).forEach(([h, o, x], i) => { a[i] = { v: h, s: "lab2" }; b[i] = st(o, x || s); }); a.ht = 44; rows.push(a, b); };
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
  function allReport(D, name, disc) { // management report of the whole project
    const X = window.CC_XLSX, R = D.flatMap(d => d.R), rows = headRows(disc ? u("dMg", dName(disc)) : u("mgmtAll"), disc ? dName(disc) : u("xlEvery")), all = sums(R), names = KPI(D[0]).map(k => k[0]), h = [u("section"), ...names].map(v => ({ v, s: "head" })); h.ht = 46;
    rows.push(h); const a = rows.length + 1; D.forEach(d => rows.push([{ v: tr(d.t.name), s: "label" }, ...KPI(d).map(([, o, s]) => st(o, s))])); const b = rows.length;
    const tv = [all.total, all.open, ...all.who, all.ok, all.done, all.ret, all.red, all.closed];
    rows.push([{ v: u("total"), s: "label" }, ...tv.map((v, i) => ({ v, f: `SUM(${X.col(i + 1)}${a}:${X.col(i + 1)}${b})`, s: "tot" }))], []);
    rows.push([{ v: u("byStage"), s: "h2" }]); D.forEach(d => { const l = [{ v: tr(d.t.name), s: "label" }, ...d.stages.map(s => ({ v: s.n, s: "lab2" }))]; l.ht = 40; rows.push(l, [null, ...d.stages.map(s => st(s, "int"))]); }); rows.push([]);
    if (!disc) { const X = discSums(), E = D.filter(d => d.t.disciplineField && d.R.length); if (X.length) { rows.push([{ v: u("dAll"), s: "h2" }], [u("discipline"), u("total"), u("remain"), u("doneN"), u("overdue")].map(v => ({ v, s: "head" })));
      const cnt = (d, ex) => E.map(e => { const g = k => `${window.CC_XLSX.q(e.name)}!$${e.at(k)}$${e.r0}:$${e.at(k)}$${e.r1}`; return `COUNTIFS(${g("title")},"<>",${g("disc")},${d === "—" ? '""' : fq(d)}${ex ? "," + ex(g) : ""})`; }).join("+");
      X.forEach(x => rows.push([{ v: dName(x.d), s: "label" }, { v: x.m.total, f: cnt(x.d), s: "int" }, { v: x.m.open, f: cnt(x.d, g => `${g("status")},${fq(u("stOpen"))}`), s: "int" }, { v: x.m.done, f: cnt(x.d, g => `${g("status")},${fq(u("doneN"))}`), s: "int" }, { v: x.m.red, f: cnt(x.d, g => `${g("status")},${fq(u("stOpen"))},${g("red")},${fq(u("yes"))}`), s: x.m.red ? "red" : "int" }])); rows.push([]); } }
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
    if (tid === "all") { const m = shName(u("mgmt"), used), D = C.tracks.filter(t => !t.tender || cardsOf(t.id).length).map(t => sec(t, rowsOf(t.id), shName(tr(t.name), used), TOP)); return [allReport(D, m), ...D.filter(d => d.R.length).map(d => detSheet(d, TOP)), ...qSheets("", used), ...nbSheet("", used)]; }
    if (tid.startsWith("nb:")) return nbSheet(tid.slice(3), used); if (tid.startsWith("pl:")) return plXl(tid.slice(3), used);
    if (tid.startsWith("tbl:")) return tblSheet(tid.split(":")[1], tid.split(":").slice(2).join(":"), used);
    if (tid.startsWith("qty")) return qSheets(tid.slice(4), used);
    if (tid.startsWith("disc:")) { SC = tid.slice(5); try { const m = shName(u("mgmt"), used), D = C.tracks.filter(t => t.disciplineField).map(t => sec(t, rowsOf(t.id), shName(tr(t.name), used), TOP)); return [allReport(D, m, SC), ...D.filter(d => d.R.length).map(d => detSheet(d, TOP)), ...qSheets(SC, used), ...(SC === "—" ? [] : nbSheet(SC, used))]; } finally { SC = null; } }
    const t = track(tid), R = onlyFiltered ? filtered(tid) : rowsOf(tid), m = shName(u("mgmt"), used), d = sec(t, R, shName(tr(t.name), used), 0);
    return [secReport(d, m, onlyFiltered ? selText(tid) : u("xlEvery")), detSheet(d, 0)];
  }
  // ---------- the report on one A4 page (PDF / print) ----------
  const BO = { n: 30 };
  function bossData() {
    SC = repDisc || null; try {
      const D = C.tracks.filter(t => SC === null || t.disciplineField).map(t => { const R = rowsOf(t.id); return { t, R, m: sums(R) }; }).filter(d => d.R.length), R = D.flatMap(d => d.R), live = R.filter(r => !r.closed), inP = d => d && days(d) < BO.n && days(d) >= 0, born = r => ((r.c.hist || [])[0] || "").slice(0, 10);
      const mv = live.filter(r => inP(r.c.stageDate) && r.s.i > 0), from = new Date(Date.now() - (BO.n - 1) * 864e5).toISOString().slice(0, 10);
      return { D, all: sums(R), live: live.length, neu: live.filter(r => inP(born(r))).length, mov: mv.length, fin: mv.filter(r => r.done), stuck: oldest(R).filter(r => r.red).slice(0, 6), am: D.flatMap(d => amtsOf(d.t, d.R).filter(x => x[1]).map(x => [tr(d.t.name), ...x])), discs: SC === null ? discSums() : [], from, scope: SC === null ? u("dWhole") : dName(SC) };
    } finally { SC = null; } }
  const bossQty = d => { const I = qItems(d || undefined); return I.length ? `<h2>${u("qTitle")}</h2><table><tr><th></th>${["qBoq", "qEx", "qCl", "qOpen"].map(k => `<th>${u(k)}</th>`).join("")}</tr>${I.map(it => { const r = qCalc(it); return `<tr><td>${d ? "" : esc(it.disc) + " – "}${esc(it.name)} (<bdi>${esc(it.u || "")}</bdi>)</td><td>${r.boq ? qty(r.boq) : "–"}</td><td>${qty(r.ex)}</td><td>${qty(r.cl)}</td><td><b>${qty(r.open)}</b></td></tr>`; }).join("")}</table>` : ""; };
  function bossHTML() { const b = bossData(), dt = x => `<bdi dir="ltr">${esc(x)}</bdi>`, big = (n, l, c) => `<div class="${c || ""}"><b>${n}</b>${l}</div>`, W = WHO.map((w, i) => [ownerName(w), b.all.who[i]]).filter(x => x[1]);
    return `<h1>${u("bTitle")} – ${esc(b.scope)}</h1><p class="bs">${[esc(db.project.name || ""), dt(today()), db.lastResp ? u("bName") + ": " + esc(db.lastResp) : ""].filter(Boolean).join(" · ")}</p>
      <h2>${u("bNow")}</h2><div class="b4">${big(b.live, u("total"))}${big(b.all.done, u("doneN"), "g")}${big(b.all.open, u("rOpen"), "a")}${big(b.all.red, u("overdue"), b.all.red ? "r" : "")}</div>
      <h2>${u("bDid")} (${dt(b.from)} – ${dt(today())})</h2><div class="b4 b3">${big(b.neu, u("bNew"))}${big(b.mov, u("bMov"))}${big(b.fin.length, u("bFin"), "g")}</div>
      <h2>${u("bWho")}</h2><p>${W.map(([n, v]) => `${esc(n)}: <b>${v}</b>`).join(" · ") || "–"}</p>
      <h2>${u("bStuck")}</h2>${b.stuck.length ? `<ol>${b.stuck.map(r => `<li>${u("bWait", `<b>${esc(r.c.title)}</b>`, r.s.age, esc(ownerName(r.who)))}</li>`).join("")}</ol>` : `<p>${u("bNone")}</p>`}
      <table><tr><th></th>${["total", "remain", "approvedN", "doneN", "overdue"].map(k => `<th>${u(k)}</th>`).join("")}</tr>${b.D.map(d => `<tr><td>${esc(tr(d.t.name))}</td><td>${d.m.total - d.m.closed}</td><td>${d.m.open}</td><td>${d.m.ok}</td><td>${d.m.done}</td><td class="${d.m.red ? "r" : ""}">${d.m.red}</td></tr>`).join("")}</table>
      <div class="two"><div>${b.discs.length > 1 ? `<h2>${u("byDisc")}</h2><table><tr><th></th>${["total", "remain", "doneN", "overdue"].map(k => `<th>${u(k)}</th>`).join("")}</tr>${b.discs.map(x => `<tr><td>${esc(dName(x.d))}</td><td>${x.m.total - x.m.closed}</td><td>${x.m.open}</td><td>${x.m.done}</td><td class="${x.m.red ? "r" : ""}">${x.m.red}</td></tr>`).join("")}</table>` : ""}</div><div>${b.am.length ? `<h2>${u("amounts")}${curT()}</h2><table>${b.am.map(([t, n, v]) => `<tr><td>${esc(t)} – ${esc(n)}</td><td class="n">${money(v)}</td></tr>`).join("")}</table>` : ""}</div></div>
      ${bossQty(repDisc)}<p class="bs">${u("bSnap", C.staleDays)}</p>`; }
  function printReport() { let d = $("#print"); if (d) d.remove(); d = document.createElement("div"); d.id = "print"; d.className = "paper"; d.innerHTML = bossHTML(); document.body.appendChild(d); const t = document.title; document.title = `${u("bTitle")} - ${bossData().scope} - ${today()}`; window.print(); document.title = t; }
  // ---------- working tables: every table belongs to a discipline ----------
  const TT = window.CC_TABLES, tl = x => (x || ["", ""])[L === "fa" ? 1 : 0], RG = {}, TF = { q: "", bad: false };
  const TS = { db() { return this.p || (this.p = new Promise((ok, no) => { const r = indexedDB.open("cc_tables", 1); r.onupgradeneeded = () => r.result.createObjectStore("t"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); })); },
    async load() { try { const d = await this.db(); await new Promise((ok, no) => { const t = d.transaction("t"), s = t.objectStore("t"); [...TT.list.map(x => x.id), "qrows"].forEach(id => { const q = s.get(id); q.onsuccess = () => { RG[id] = q.result || []; }; }); t.oncomplete = ok; t.onerror = () => no(t.error); }); if (["rep", "tbl", "qty", "qi", "nb", "pl"].includes(view)) render(); } catch (e) {} },
    async save(id) { try { const d = await this.db(); await new Promise((ok, no) => { const t = d.transaction("t", "readwrite"); t.objectStore("t").put(RG[id], id); t.oncomplete = ok; t.onerror = () => no(t.error); }); } catch (e) { toast(u("tNoSave")); } } };
  const FOR = { joints: "m", equip: "m", drums: "e", runs: "e", tags: "e" }, dGroup = d => /برق|ابزار|elec|instr/i.test(d) ? "e" : /مکانیک|لوله|پایپ|خط|آب|mech|pip|water/i.test(d) ? "m" : "";
  const tblsOf = d => TT.list.filter(t => !d || !FOR[t.id] || FOR[t.id] === dGroup(d) || tRows(t.id, d).length), tRows = (id, d) => (RG[id] || []).filter(r => !d || r._d === d);
  const tCx = d => ({ runs: tRows("runs", d), drums: tRows("drums", d), templates: db.tpl || TT.templates, oh: num((db.project.terms || {}).ohp), acc: num(db.subAcc) });
  // ---------- quantities: every discipline has its own list, the user can add anything ----------
  let QI = null, QF = { q: "", bad: false };
  const qItems = d => (db.qty || []).filter(x => d === undefined || x.disc === d), qRows = it => (RG.qrows || []).filter(r => r._q === it.id), qty = n => Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 2 });
  function qCalc(it) { if (!it.tb) return CT.itemCalc(it, qRows(it)); const t = TT.list.find(x => x.id === it.tb), R = tRows(it.tb, it.disc), r = t.calc(R, tCx(it.disc)), ex = num(it.done) + r.rows.reduce((a, o) => a + o.v, 0), cl = num(it.claimed) + r.rows.reduce((a, o, i) => a + (TT.has(R[i].ipc) ? o.v : 0), 0); return { rows: r.rows, boq: num(it.boq), ex: TT.r2(ex), cl: TT.r2(cl), open: TT.r2(ex - cl), ready: TT.r2(r.rows.reduce((a, o, i) => a + (!TT.has(R[i].ipc) && o.ok ? o.v : 0), 0)), rough: 0, over: num(it.boq) > 0 && ex - num(it.boq) > 1e-6, bad: cl - ex > 1e-6, miss: r.rows.filter(o => o.w.length).length, n: R.length }; }
  const colsOf = it => [...((CT.G[it.g] || "").split(",").filter(Boolean).map(k => [k, tl(CT.col[k])])), ...(it.cols || []).map(c => ["x_" + c, c])], evName = e => CT.E[e] ? tl(CT.E[e]) : e;
  function qTable(d, edit) { const I = qItems(d); if (!I.length) return ""; const rate = I.some(x => num(x.rate));
    return `<div style="overflow-x:auto"><table class="sum mg qt"><tr><th></th>${["qBoq", "qEx", "qCl", "qOpen"].map(k => `<th>${u(k)}</th>`).join("")}</tr>${I.map(it => { const r = qCalc(it), m = v => rate && num(it.rate) ? `<div class="muted">${money(v * num(it.rate))}</div>` : "";
      return `<tr><td style="white-space:normal"><button class="lnk" data-qi="${it.id}">${esc(it.name)}</button><div class="muted"><bdi>${esc(it.u || "")}</bdi></div>${r.over ? `<div class="tw">${u("qOver")}</div>` : ""}${r.bad ? `<div class="tw">${u("qBad")}</div>` : ""}${r.miss ? `<div class="tw">${u("qMiss", r.miss)}</div>` : ""}</td><td>${r.boq ? qty(r.boq) + m(r.boq) : "–"}</td><td>${qty(r.ex)}${m(r.ex)}</td><td>${qty(r.cl)}${m(r.cl)}</td><td class="${r.open > 0 ? "op" : ""}">${qty(r.open)}${m(r.open)}</td></tr>`; }).join("")}</table></div>${rate ? `<p class="muted">${u("qMoney", curT())}</p>` : ""}`; }
  const qDiscs = () => allDiscs();
  function qtyHTML() { const only = repDisc && repDisc !== "—" ? repDisc : "", chip = (v, n) => `<button class="${only === v ? "on" : ""}" data-qd="${esc(v)}">${esc(n)}</button>`;
    return `<div class="pt"><h2>${ic("qty")} ${u("qTitle")}</h2>${(db.qty || []).length ? `<button class="btn small sec" data-qxl>${ic("dl")}${u("xl")}</button>` : ""}</div><p class="muted intro">${u("qSub")}</p><div class="card who dp">${chip("", u("dWhole"))}${qDiscs().map(d => chip(d, d)).join("")}<button class="lk" data-qnd>${u("qAddD")}</button></div>` +
      qDiscs().filter(d => !only || d === only).map(d => `<div class="card"><h3>${esc(d)}</h3>${qTable(d) || `<p class="muted">${u("qEmpty")}</p>`}<button class="btn small sec" data-qn="${esc(d)}" style="margin-top:10px">${u("qAdd")}</button></div>`).join("") + tblTiles(only); }
  function itemHTML() { const it = (db.qty || []).find(x => x.id === QI); if (!it) { view = "qty"; return qtyHTML(); } if (it.tb) TB = { id: it.tb, d: it.disc, it: it.id };
    const r = qCalc(it), k = (n, v, c) => `<button disabled class="${c && v ? c : ""}"><b>${qty(v)}</b>${u(n)}</button>`, head = `<div class="pt"><h2>${esc(it.name)} <span class="muted">· ${esc(it.disc)} · <bdi>${esc(it.u || "")}</bdi></span></h2><button class="btn small sec" data-qset="${it.id}">${u("qSet")}</button><button class="btn small sec" data-v="qty">${u("qBack")}</button></div><div class="card"><div class="kp">${k("qBoq", r.boq)}${k("qEx", r.ex)}${k("qCl", r.cl)}${k("qOpen", r.open)}${k("qReady", r.ready)}</div>${r.over ? `<div class="tw">${u("qOver")}</div>` : ""}${r.bad ? `<div class="tw">${u("qBad")}</div>` : ""}${r.rough ? `<div class="muted">${u("qRough", qty(r.rough))}</div>` : ""}`;
    if (it.tb) return head + `</div>` + tblBody();
    const R = qRows(it), q = QF.q.trim().toLowerCase(), L = R.map((x, i) => ({ x, o: r.rows[i] })).filter(({ x, o }) => (!QF.bad || o.w.length) && (!q || Object.values(x).join(" ").toLowerCase().includes(q))), cs = colsOf(it);
    return head + `<label>${u("srch")}</label><div class="fq"><input data-qq aria-label="${u("srch")}" value="${esc(QF.q)}"></div><label class="chk"><input type="checkbox" data-qbad ${QF.bad ? "checked" : ""}><span>${u("tbOnly")}</span></label></div><div class="row" style="margin-bottom:12px"><button class="btn small" data-qr>${u("qRow")}</button><button class="btn small sec" data-qpaste>${u("ptIn")}</button></div>
      <div class="card">${L.length ? L.slice(0, 300).map(({ x, o }) => `<div class="li" data-qr="${esc(x._id)}" tabindex="0" role="button"><span class="dot ${o.ok ? "" : o.cnt ? "a" : "r"}"></span><div class="sp"><div class="t"><bdi>${esc(x.d || cs.map(c => x[c[0]]).filter(Boolean).slice(0, 2).join(" · ") || "–")}</bdi></div><div class="muted">${[x.loc, x.rep && u("qRep") + ": " + x.rep, x.pay && u("qPay") + ": " + x.pay, ...cs.filter(c => x[c[0]]).map(c => c[1] + ": " + x[c[0]])].filter(Boolean).map(m => `<bdi>${esc(m)}</bdi>`).join(" · ")}</div>${o.w.map(w => `<div class="tw">${esc(qWarn(w))}</div>`).join("")}</div><div class="le"><b>${qty(o.q)}</b></div></div>`).join("") : `<div class="empty">${u("tbEmpty")}</div>`}</div>`; }
  const qWarn = w => Array.isArray(w) ? w[0] === "noEv" ? u("wNoEv", w[1].map(evName).join(L === "fa" ? "، " : ", ")) : u("wCalc", qty(w[1])) : u({ noQty: "wNoQty", noRep: "wNoRep", payNoRep: "wPay" }[w]);
  const newQ = (disc, x) => { const it = { id: "q" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), disc, ...x }; (db.qty = db.qty || []).push(it); return it; };
  const fromTpl = x => ({ name: tl(x.n), u: x.u, g: x.g, ev: x.ev.slice(), ...(x.u === "dia-inch" ? { tb: "joints" } : x.n[0] === "Cable" ? { tb: "runs" } : {}) });
  const parts = v => v.split(/[,،\n]/).map(x => x.trim()).filter(Boolean);
  function itemSheet(disc, id) { const it = id && db.qty.find(x => x.id === id), t = it ? null : CT.find(disc), have = new Set(qItems(disc).map(x => x.name)), I = (k, l, n) => `<label>${u(l)}</label><input data-i="${k}" ${n ? 'inputmode="decimal"' : ""} value="${esc(it ? it[k] ?? "" : "")}">`;
    sheet(`<div class="sh"><h3>${it ? esc(it.name) : u("qAdd").replace("+ ", "") + " – " + esc(disc)}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div>${t ? `<p class="muted">${u("qPick")}</p><div class="who dp">${t.items.map((x, i) => have.has(x.n[0]) || have.has(x.n[1]) ? "" : `<button data-tp="${i}">+ ${esc(tl(x.n))}</button>`).join("")}</div><h4>${u("qOwn")}</h4>` : ""}
      ${I("name", "qName")}${I("u", "qUnit")}<div class="row"><div class="sp">${I("boq", "qBoqL", 1)}</div><div class="sp">${I("rate", "qRate", 1)}</div></div><div class="row"><div class="sp">${I("done", "qDone", 1)}</div><div class="sp">${I("claimed", "qClaimed", 1)}</div></div><p class="muted">${u("qTot")}</p>
      ${it && it.tb ? "" : `<label>${u("qCols")}</label><input data-i="cols" value="${esc(it ? (it.cols || []).join(", ") : "")}"><label>${u("qEv")}</label><input data-i="ev" value="${esc(it ? (it.ev || []).map(evName).join(", ") : "")}">`}<div class="ft">${it ? `<button class="btn danger" data-qdel>${u("del")}</button>` : ""}<span class="sp"></span><button class="btn" data-ok>${u("saveB")}</button></div>`, root => {
      root.querySelectorAll("[data-tp]").forEach(b => b.onclick = () => { newQ(disc, fromTpl(t.items[b.dataset.tp])); save(); render(); b.remove(); });
      root.querySelector("[data-ok]").onclick = () => { const v = {}; root.querySelectorAll("[data-i]").forEach(i => { v[i.dataset.i] = i.inputMode === "decimal" ? (i.value.trim() ? String(TT.num(i.value)) : "") : i.value.trim(); }); if (!v.name) { need(root, "[data-i=name]", "needN"); return; }
        if ("cols" in v) { v.cols = [...new Set(parts(v.cols))]; const back = Object.keys(CT.E); v.ev = [...new Set(parts(v.ev).map(e => back.find(k => CT.E[k].includes(e)) || e))]; } if (it) Object.assign(it, v); else { const n = newQ(disc, v); QI = n.id; } save(); closeSheet(); render(); };
      const dl = root.querySelector("[data-qdel]"); if (dl) dl.onclick = async () => { if (!confirmDel()) return; (db.pl || []).forEach(x => { if (x.qi === it.id) { x.n = it.name; x.u = x.u || it.u; if (!TT.has(x.q)) x.q = String(qCalc(it).ex || ""); delete x.qi; } }); db.qty = db.qty.filter(x => x !== it); if (!it.tb) { RG.qrows = (RG.qrows || []).filter(r => r._q !== it.id); await TS.save("qrows"); } view = "qty"; save(); closeSheet(); render(); }; }); }
  function rowSheet(id) { const it = db.qty.find(x => x.id === QI), R = RG.qrows = RG.qrows || [], old = R.find(x => x._id === id), x = old ? JSON.parse(JSON.stringify(old)) : { _q: it.id }, dim = new Set(["n", "l", "w", "h", "dia", "wt"]), F = (k, l, n) => `<label>${esc(l)}</label><input data-k="${esc(k)}" ${n ? 'inputmode="decimal"' : ""} value="${esc(x[k] ?? "")}">`;
    sheet(`<div class="sh"><h3>${old ? `<bdi>${esc(x.d || it.name)}</bdi>` : esc(it.name)}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div>${F("d", u("qDesc"))}${F("loc", u("qLoc"))}<div class="row"><div class="sp">${F("rep", u("qRep"))}</div><div class="sp"><label>${u("date")}</label><input type="date" data-k="date" value="${esc(x.date || "")}"></div></div>${colsOf(it).map(c => F(c[0], c[1], dim.has(c[0]))).join("")}${F("q", (colsOf(it).some(c => dim.has(c[0])) ? u("qQ") : u("qQs")) + ` (${it.u || "–"})`, 1)}<div class="muted" data-qcalc></div>
      ${(it.ev || []).map(e => `<label class="chk"><input type="checkbox" data-e="${esc(e)}" ${(x.ev || {})[e] ? "checked" : ""}><span>${esc(evName(e))}</span></label>`).join("")}${F("pay", u("qPay"))}${F("rem", u("qRem"))}<div class="ft">${old ? `<button class="btn danger" data-rd2>${u("del")}</button>` : ""}<span class="sp"></span><button class="btn" data-ok>${u("saveB")}</button></div>`, root => {
      const read = () => { root.querySelectorAll("[data-k]").forEach(i => { const v = i.inputMode === "decimal" ? (i.value.trim() ? String(TT.num(i.value)) : "") : i.value.trim(); if (v) x[i.dataset.k] = v; else delete x[i.dataset.k]; }); x.ev = {}; root.querySelectorAll("[data-e]").forEach(i => { if (i.checked) x.ev[i.dataset.e] = 1; }); }, show = () => { read(); const c = CT.rowQty(it, x); root.querySelector("[data-qcalc]").textContent = c ? u("qCalc", qty(c) + " " + (it.u || "")) : ""; };
      show(); root.querySelectorAll("[data-k]").forEach(i => i.oninput = show);
      root.querySelector("[data-ok]").onclick = async () => { read(); if (!Object.keys(x).some(k => !["_q", "_id", "ev", "date"].includes(k))) { need(root, "[data-k=d]", "needR"); return; } if (old) R[R.indexOf(old)] = x; else R.push({ _id: "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), ...x }); await TS.save("qrows"); SY.later(); closeSheet(); render(); };
      const dl = root.querySelector("[data-rd2]"); if (dl) dl.onclick = async () => { if (!confirmDel()) return; RG.qrows = R.filter(r => r !== old); await TS.save("qrows"); SY.later(); closeSheet(); render(); }; }); }
  // paste from Excel: columns are found by their heading, in English or Persian
  function pasteSheet(cols, add) { const nk = v => String(v).toLowerCase().replace(/\(.*?\)/g, "").replace(/[\s\u200c._\-/:]+/g, "").replace(/ي/g, "ی").replace(/ك/g, "ک");
    sheet(`<div class="sh"><h3>${u("ptIn")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div><p class="muted">${u("ptHow")}</p><p class="muted">${cols.map(c => esc(c.names[L === "fa" ? 1 : 0])).join(" · ")}</p><textarea rows="10" data-tx dir="auto"></textarea><div class="tw" data-er></div><div class="ft"><span class="sp"></span><button class="btn" data-ok>${u("ptGo")}</button></div>`, root => {
      root.querySelector("[data-ok]").onclick = async () => { const tx = root.querySelector("[data-tx]").value.replace(/\r/g, ""), rows = []; let cell = "", line = [], q = false; for (let i = 0; i <= tx.length; i++) { const ch = tx[i]; if (q) { if (ch === undefined) q = false; else if (ch === '"') { if (tx[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; if (ch !== undefined) continue; } if (ch === '"' && !cell) q = true; else if (ch === "\t" || ch === "\n" || ch === undefined) { line.push(cell.trim()); cell = ""; if (ch !== "\t") { if (line.some(Boolean)) rows.push(line); line = []; } } else cell += ch; }
        const h = rows.shift() || [], m = h.map(x => cols.find(c => c.names.some(n => nk(n) === nk(x)))), er = root.querySelector("[data-er]"); if (!m.some(Boolean)) { er.textContent = u("ptNo", cols.map(c => c.names[L === "fa" ? 1 : 0]).join(" · ")); return; }
        const out = rows.map(r => { const o = {}; m.forEach((c, i) => { if (!c || !r[i]) return; const v = c.get ? c.get(r[i]) : r[i]; if (v !== "") c.set ? c.set(o, v) : o[c.k] = v; }); return o; }).filter(o => Object.keys(o).length), no = h.filter((x, i) => x && !m[i]); await add(out); closeSheet(); render(); toast(u("ptDone", out.length) + (no.length ? " · " + u("ptSkip", no.join(", ")) : "")); }; }); }
  const numIn = v => { const n = String(v).replace(/[۰-۹٠-٩]/g, x => "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩".indexOf(x) % 10).replace(/[\s٬']/g, "").replace(/٫/g, "."); return /^-?\d+,\d+$/.test(n) && !/^-?\d{1,3},\d{3}$/.test(n) ? n.replace(",", ".") : String(TT.num(n)); }, yes = v => /^(1|y|yes|ok|x|✓|✔|true|بله|دارد|قبول)$/i.test(v.trim()), dateIn = v => { const m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/.exec(v) || (/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/.exec(v) || []).slice(0, 4).filter(Boolean); return m.length === 4 ? (m[1].length === 4 ? [m[1], m[2], m[3]] : [m[3], m[2], m[1]]).map((x, i) => i ? x.padStart(2, "0") : x).join("-") : ""; };
  const uid = () => "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  function pasteQty() { const it = db.qty.find(x => x.id === QI), dim = new Set(["n", "l", "w", "h", "dia", "wt"]), both = k => [U[k][0], U[k][1]];
    pasteSheet([{ k: "d", names: both("qDesc") }, { k: "loc", names: both("qLoc") }, { k: "rep", names: both("qRep") }, { k: "date", names: [U.date[0], U.date[1]], get: dateIn }, ...colsOf(it).map(c => ({ k: c[0], names: CT.col[c[0]] || [c[1], c[1]], get: dim.has(c[0]) ? numIn : null })), { k: "q", names: [...both("qQs"), "Qty"], get: numIn }, ...(it.ev || []).map(e => ({ names: CT.E[e] || [e, e], get: v => yes(v) ? 1 : "", set: (o, v) => { (o.ev = o.ev || {})[e] = v; } })), { k: "pay", names: both("qPay") }, { k: "rem", names: both("qRem") }],
      async R => { RG.qrows = (RG.qrows || []).concat(R.map(r => ({ _id: uid(), _q: it.id, ...r }))); await TS.save("qrows"); SY.later(); }); }
  function pasteTbl() { const t = TT.list.find(x => x.id === TB.id); pasteSheet(tCols(t).map(c => ({ k: c.k, names: c.l, get: c.t === "n" ? numIn : c.t === "d" ? dateIn : c.t === "b" ? v => yes(v) ? "1" : "" : c.o ? v => { const f = c.o.find(([k, n]) => k === v.toLowerCase() || n.some(x => x.toLowerCase() === v.toLowerCase())); return f ? f[0] : ""; } : null })), async R => { RG[t.id] = (RG[t.id] || []).concat(R.map(r => ({ _id: uid(), _d: TB.d, ...r }))); await TS.save(t.id); SY.later(); }); }
  function discSheet() { const have = new Set(qDiscs()), used = new Set(qDiscs().map(d => CT.find(d)).filter(Boolean));
    sheet(`<div class="sh"><h3>${u("qAddD").replace("+ ", "")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div><p class="muted">${u("qDpick")}</p><div class="who dp">${CT.discs.map((x, i) => used.has(x) ? "" : `<button data-dp="${i}">+ ${esc(tl(x.n))}</button>`).join("")}</div><h4>${u("qOwn")}</h4><label>${u("qDname")}</label><input data-dn><div class="ft"><span class="sp"></span><button class="btn" data-ok>${u("saveB")}</button></div>`, root => {
      const add = (n, t) => { if (!n) { closeSheet(); return; } if (!have.has(n)) db.disciplines = [...discs(), n]; if (t) t.items.forEach(x => newQ(n, fromTpl(x))); repDisc = n; db.repDisc = n; save(); closeSheet(); render(); if (!t) itemSheet(n); };
      root.querySelectorAll("[data-dp]").forEach(b => b.onclick = () => { const t = CT.discs[b.dataset.dp]; add(tl(t.n), t); }); root.querySelector("[data-ok]").onclick = () => add(root.querySelector("[data-dn]").value.trim()); }); }
  // the disciplines of a project: pick several at once, rename, count the use
  let PK = new Set();
  const usualD = () => { const have = new Set(allDiscs()); return (CT.usual[db.project.contract || ""] || CT.usual[""]).map(tl).filter(n => !have.has(n)); };
  function pickHTML(ask) { const have = new Set(allDiscs()), A = usualD(), all = (CT.usual[db.project.contract || ""] || CT.usual[""]).map(tl), B = [...CT.usual[""].map(tl), ...CT.discs.map(x => tl(x.n))].filter((n, i, a) => a.indexOf(n) === i && !have.has(n) && !all.includes(n)), chip = n => `<button class="${PK.has(n) ? "on" : ""}" data-pk="${esc(n)}" aria-pressed="${PK.has(n)}">${esc(n)}</button>`;
    return `${ask ? `<p class="muted">${u("dcH")}</p><label>${u("ctType")}</label><select data-pct>${CT.list.map(x => opt(x.id, tl(x.name), (db.project.contract || "") === x.id)).join("")}</select>${ctNames()}` : ""}${A.length ? `<h4>${u("dcUs")}</h4><div class="who dp">${A.map(chip).join("")}</div>` : ""}<details class="fold2" ${B.some(n => PK.has(n)) ? "open" : ""}><summary>${u("dcMore")}</summary><div class="who dp" style="margin-top:10px">${B.map(chip).join("")}</div></details><label>${u("pkOwn")}</label><input data-dn aria-label="${u("qDname")}"><div class="row" style="margin-top:6px"><button class="btn" data-pok>${u(ask ? "pkSave" : "saveB")}</button></div>`; }
  function bindPick(root, done) { root.querySelectorAll("[data-pk]").forEach(b => b.onclick = () => { const n = b.dataset.pk, on = !PK.has(n); on ? PK.add(n) : PK.delete(n); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    const ct = root.querySelector("[data-pct]"); if (ct) ct.onchange = () => { db.project.contract = ct.value; PK = new Set(); applyWords(); save(); render(); };
    root.querySelector("[data-pok]").onclick = () => { const own = root.querySelector("[data-dn]").value.trim(); if (own) PK.add(own); if (!PK.size) return; db.disciplines = [...new Set([...discs(), ...PK])]; PK = new Set(); done(); }; }
  const discUse = d => db.cards.filter(c => c.disc === d || (c.rows || []).some(r => r.disc === d)).length + (db.qty || []).filter(x => x.disc === d).length + (db.pl || []).filter(x => x.d === d).length + Object.values(RG).flat().filter(r => r && r._d === d).length;
  async function renDisc(a, b) { db.disciplines = discs().map(x => x === a ? b : x); if (!db.disciplines.includes(b)) db.disciplines.push(b);
    db.cards.forEach(c => { if (c.disc === a) c.disc = b; (c.rows || []).forEach(r => { if (r.disc === a) r.disc = b; }); }); (db.qty || []).forEach(x => { if (x.disc === a) x.disc = b; }); (db.pl || []).forEach(x => { if (x.d === a) x.d = b; if (x.g === a) x.g = b; }); (db.project.idx || []).forEach(x => { if (x.g === a) x.g = b; });
    for (const id in RG) { const R = (RG[id] || []).filter(r => r && r._d === a); if (R.length) { R.forEach(r => { r._d = b; }); await TS.save(id); } }
    if (repDisc === a) repDisc = db.repDisc = b; Object.values(F).forEach(f => { if (f.disc === a) f.disc = b; }); if (TB && TB.d === a) TB.d = b; save(); }
  // ---------- not claimed yet ----------
  function nbLists(d) { const ok = c => !c.closed && (!d || (c.disc || "—") === d), age = c => Math.max(0, days(c.stageDate)), row = (c, amt) => ({ id: c.id, ref: c.ref || "", t: c.title, disc: c.disc || "", since: c.stageDate, days: age(c), amt: amt || 0 }), all = id => db.cards.filter(c => c.track === id && ok(c)), used = new Set(db.cards.filter(c => !c.closed).map(c => c.wo)), from = new Set(db.cards.filter(c => c.track === "smaj" && !c.closed).map(c => c.linkedFrom));
    const L = [["nbSm", all("smaj").filter(c => c.stage === "signed" && !c.parent).map(c => row(c, smajAmt(c)))], ["nbEx", all("exec").filter(c => c.stage === "signed" && !from.has(c.id)).map(c => row(c, dwTotal(c)))], ["nbWo", all("wo").filter(c => c.stage !== "measured" && !used.has(c.id)).map(c => row(c))], ["nbMo", all("mos").filter(c => c.stage !== "inipc").map(c => row(c))],
      ["nbQt", qItems(d || undefined).map(it => ({ it, r: qCalc(it) })).filter(x => x.r.open > 0).map(({ it, r }) => ({ qi: it.id, ref: "", t: `${it.name}: ${qty(r.open)} ${it.u || ""}`, disc: it.disc, since: "", days: null, amt: r.open * num(it.rate) }))]];
    if (!d) L.push(["nbIv", (db.project.invoices || []).filter(r => !r.card && num(r.amt)).map(r => ({ ref: r.n || "", t: [r.sup, r.d].filter(Boolean).join(" – ") || r.n || "–", disc: "", since: r.date || "", days: r.date ? Math.max(0, days(r.date)) : null, amt: num(r.amt) }))]);
    return L.map(([k, R]) => ({ k, R: R.sort((a, b) => b.amt - a.amt || (b.days || 0) - (a.days || 0)), sum: R.reduce((a, r) => a + r.amt, 0) })); }
  function nbHTML() { const d = repDisc && repDisc !== "—" ? repDisc : "", chip = (v, n) => `<button class="${d === v ? "on" : ""}" data-qd="${esc(v)}">${esc(n)}</button>`, L = nbLists(d);
    return `<div class="pt"><h2>${ic("ipc")} ${u("nbT")}</h2><button class="btn small sec" data-nbx>${ic("dl")}${u("xl")}</button></div><p class="muted intro">${u("nbS")}</p><div class="card who dp">${chip("", u("dWhole"))}${qDiscs().map(x => chip(x, x)).join("")}</div>` + L.map(l => `<div class="card"><div class="row"><h3 class="sp">${u(l.k)} <span class="muted">(${l.R.length})</span></h3>${l.sum ? `<b>${money(l.sum)}${cur() ? " " + esc(cur()) : ""}</b>` : ""}</div>${l.R.length ? capped(l.R, r => `<div class="chk" ${r.id ? `data-open="${r.id}"` : r.qi ? `data-qi="${r.qi}"` : ""}><div class="sp"><bdi>${esc(r.t)}</bdi><div class="muted">${[r.disc, r.days === null ? "" : u("dayN", r.days)].filter(Boolean).map(esc).join(" · ")}</div></div>${r.amt ? `<b>${money(r.amt)}</b>` : ""}</div>`, 10) : `<p class="muted">${u("nbNone")}</p>`}</div>`).join(""); }
  const nbCard = d => { const L = nbLists(d && d !== "—" ? d : "").filter(l => l.R.length); return L.length && d !== "—" ? `<div class="card"><h3>${u("nbT")}</h3><table class="sum">${L.map(l => `<tr><td style="white-space:normal">${u(l.k)}</td><td><b>${l.R.length}</b></td><td style="text-align:end">${l.sum ? money(l.sum) : ""}</td></tr>`).join("")}</table><button class="btn small sec" data-v="nb" style="margin-top:10px">${u("nbOpen")}</button></div>` : ""; };
  function nbSheet(d, used) { const L = nbLists(d).flatMap(l => l.R.map(r => ({ l, r }))), hd = [u("nbList"), u("discipline"), u("ref"), u("title"), u("inStage"), u("daysC"), u("amount") + (cur() ? ` (${cur()})` : "")].map(v => ({ v, s: "head" })); if (!L.length) return []; hd.ht = 32; const T = window.CC_XLSX, n0 = 7;
    const names = [...new Set(L.map(x => u(x.l.k)))], top = names.length + 6, r0 = top + 1, r1 = top + L.length, rg = c => `$${c}$${r0}:$${c}$${r1}`;
    const rows = [[{ v: u("nbT") + (d ? " – " + d : ""), s: "title" }], [{ v: u("nbS"), s: "sub" }], [], [u("nbList"), u("nbCnt"), u("amount")].map(v => ({ v, s: "head" })), ...names.map(n => [{ v: n, s: "label" }, { v: L.filter(x => u(x.l.k) === n).length, f: `COUNTIFS(${rg("A")},${fq(n)})`, s: "int" }, { v: TT.r2(L.filter(x => u(x.l.k) === n).reduce((a, x) => a + x.r.amt, 0)), f: `SUMIFS(${rg("G")},${rg("A")},${fq(n)})`, s: "money" }]), [], hd, ...L.map(({ l, r }) => [{ v: u(l.k) }, { v: r.disc }, { v: r.ref }, { v: r.t }, { v: serial(r.since), s: "date" }, { v: r.days === null ? "" : r.days, s: "int" }, { v: r.amt ? TT.r2(r.amt) : "", s: "money" }])];
    return [{ name: shName(u("nbT"), used), rtl: L_fa(), cols: [44, 16, 16, 42, 13, 10, 16], rows, filter: `A${top}:G${r1}`, one: true }]; }
  // ---------- income and cost: internal, everything on the contract base ----------
  const kAdj = () => { const k = num((db.project.terms || {}).adjK); return k > 0 && k <= 1 ? k : !k && db.project.contract === "ir" ? C.adjustK : 0; }, plNm = { e: "plE", s: "plP", b: "plB" }, r6 = x => Math.round(x * 1e6) / 1e6, u2 = n => Number(n).toLocaleString("en-US", { maximumFractionDigits: Math.abs(n) < 1000 ? 2 : 0 }), sg = n => `<bdi dir="ltr">${n < 0 ? "−" : ""}${u2(Math.abs(n))}</bdi>`;
  function plCalc(x) { const P = db.project, it = x.qi && (db.qty || []).find(q => q.id === x.qi), w = [], o = { n: it ? it.name : x.n || "–", u: x.u || (it && it.u) || "", q: TT.has(x.q) ? num(x.q) : it ? qCalc(it).ex : 0, F: 1, i0: 0, i1: 0, prov: false, inc: null, cb: null, m: null, I: null, C: null, R: null, f: num(x.f) || num((P.terms || {}).cf) || 1 };
    if (!num(x.r)) w.push(u("plMr")); else o.inc = num(x.r) * o.f;
    if (!num(x.c)) w.push(u("plMc")); else if (!P.adj) w.push(u("plMa")); else if (P.adj === "n" || x.p === "=") o.cb = num(x.c);
    else if (!x.p) w.push(u("plMp")); else { const g = x.g || x.d, a = ixOf(P.baseP, g, 1), b = ixOf(x.p, g, 1), k = kAdj(); o.i0 = a ? num(a.v) : 0; o.i1 = b ? num(b.v) : 0; o.prov = !!((a && a.prov) || (b && b.prov)); if (!a) w.push(u("plMb")); if (!b) w.push(u("plMi", x.p)); if (!k) w.push(u("plMk")); if (a && b && k) { o.F = 1 - k + k * o.i1 / o.i0; o.cb = num(x.c) / o.F; } }
    if (o.inc !== null && o.cb !== null) { o.m = o.inc - o.cb; if (o.q > 0) { o.I = o.inc * o.q; o.C = o.cb * o.q; o.R = o.I - o.C; } }
    if (!(o.q > 0)) w.push(u("plMq")); o.w = w; return o; }
  const plTwice = x => x.qi && !TT.has(x.q) && (db.pl || []).some(y => y !== x && y.qi === x.qi && !TT.has(y.q) && (y.s === x.s || y.s === "b" || x.s === "b"));
  const plRows = d => (db.pl || []).filter(x => !d || x.d === d).map(x => ({ x, r: plCalc(x) })).sort((a, b) => (a.r.R === null) - (b.r.R === null) || a.r.R - b.r.R);
  const plSum = L => L.filter(({ r }) => r.R !== null).reduce((a, { r }) => ({ I: a.I + r.I, C: a.C + r.C, R: a.R + r.R }), { I: 0, C: 0, R: 0 }), pcOf = (m, i) => i ? (Math.abs(m / i * 100)).toFixed(1) : "0", plWord = m => Math.abs(m) < .005 ? u("plZero") : m < 0 ? u("plLoss") : u("plProfit"), lossC = m => m < -.005 ? "n-red" : "";
  function baseForm() { const P = db.project, T = P.terms || {}, on = P.adj === "y", per = [...new Set((P.idx || []).map(x => x.p).filter(Boolean))];
    return `<label>${u("plAdjQ")}</label><select data-pb="adj">${opt("", "—", !P.adj)}${opt("y", u("plY"), on)}${opt("n", u("plN"), P.adj === "n")}</select><label>${u("plEd")}</label><input data-pb="rateEd" value="${esc(P.rateEd || "")}">
      <div data-adjon ${P.adj === "n" ? "hidden" : ""}><label>${u("plBp")}</label><input data-pb="baseP" list="ixper" value="${esc(P.baseP || "")}"><datalist id="ixper">${per.map(x => `<option value="${esc(x)}">`).join("")}</datalist><p class="muted" style="margin-top:-6px">${u("plBpH")}</p><label>${u("plK")}${P.contract === "ir" ? ` (${u("emptyIs", C.adjustK)})` : ""}</label><input inputmode="decimal" data-pbt="adjK" value="${esc(T.adjK || "")}"></div>
      <label>${u("plCf")} (${u("emptyIs", 1)})</label><input inputmode="decimal" data-pbt="cf" value="${esc(T.cf || "")}">${view === "pl" ? `<label>${u("ctCur")}</label><input data-pb="cur" value="${esc(P.cur || "")}">` : ""}`; }
  function bindBase(m, re) { const P = db.project; m.querySelectorAll("[data-pb]").forEach(i => i.onchange = () => { P[i.dataset.pb] = i.value.trim(); if (i.dataset.pb === "adj") { const a = m.querySelector("[data-adjon]"); if (a) a.hidden = i.value === "n"; } re(); }); m.querySelectorAll("[data-pbt]").forEach(i => i.onchange = () => { (P.terms = P.terms || {})[i.dataset.pbt] = i.value.trim() ? numIn(i.value) : ""; re(); }); }
  const ixDocOf = r => r.doc && (db.project.files || []).find(f => f.id === r.doc), ixGroups = () => [...new Set([...(db.project.idx || []).map(x => x.g).filter(Boolean), ...allDiscs()])];
  const ixList = () => (db.project.idx || []).map((r, k) => { const f = ixDocOf(r), base = lk(r.p) && lk(r.p) === lk(db.project.baseP); return `<div class="li" data-ixe="${k}" tabindex="0" role="button"><div class="sp"><div class="t"><bdi>${esc(r.p || "–")}</bdi></div><div class="muted"><bdi>${esc(r.g || u("ixAll"))}</bdi> · ${f ? `<bdi>${esc(f.name)}</bdi> · ${r.pg > 0 ? u("ixOk", r.pg) : `<span style="color:var(--at)">${u(r.pg === 0 ? "ixEye" : "ixEyeP")}</span>`}` : `<span style="color:var(--at)">${u("ixNoDoc")}</span>`}</div></div><div class="le"><b><bdi>${esc(r.v || "–")}</bdi></b>${base ? `<span class="badge grey">${u("ixBase")}</span>` : ""}${r.prov ? `<span class="badge warn">${u("ixP")}</span>` : ""}</div></div>`; }).join("");
  function ixSheet(r, done, pre) { const P = db.project, x = r || pre || {}, f = ixDocOf(x);
    sheet(`<div class="sh"><h3>${r ? `<bdi>${esc(r.p || "–")}</bdi>` : u("ixAdd").replace("+ ", "")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div><label>${u("period")}</label><input data-k="p" value="${esc(x.p || "")}"><label>${u("ixG")}</label><input data-k="g" list="ixgr" value="${esc(x.g || "")}"><datalist id="ixgr">${ixGroups().map(g => `<option value="${esc(g)}">`).join("")}</datalist><p class="muted" style="margin-top:-6px">${u("ixGh")}</p><label>${u("ixDoc")}</label><p class="muted" style="margin-top:-2px">${u("ixTakeH")}</p>${f ? `<div><button class="lnk" data-op>${ic("file")} <bdi>${esc(f.name)}</bdi></button></div>` : ""}<input type="file" accept=".pdf,image/*" data-file aria-label="${u("ixDoc")}">${!f && (P.files || []).length ? `<select data-old aria-label="${u("pFiles")}">${opt("", u("pFiles") + "…", 1)}${P.files.map(z => opt(z.id, z.name)).join("")}</select>` : ""}<div><button class="btn small sec" data-take hidden style="margin-bottom:12px">${u("ixTake")}</button></div><label>${u("ixV")}</label><input data-k="v" inputmode="decimal" value="${esc(x.v || "")}"><p class="muted" style="margin-top:-6px">${u("ixTypeH")}</p><label class="chk"><input type="checkbox" data-k="prov" ${x.prov ? "checked" : ""}><span>${u("ixP")}</span></label><div class="tw" data-er></div><div class="ft">${r ? `<button class="btn danger" data-del>${u("del")}</button>` : ""}<span class="sp"></span><button class="btn" data-ok>${u("saveB")}</button></div>`, root => {
      const q = z => root.querySelector(z), op = q("[data-op]"); if (op) op.onclick = () => openFile(f.id);
      const src = async () => { const F2 = q("[data-file]").files[0], o2 = q("[data-old]"), z = F2 ? null : o2 && o2.value ? P.files.find(y => y.id === o2.value) : f; return F2 ? { b: F2, n: F2.name } : z ? { b: await FS.get(z.id).catch(() => null), n: z.name } : null; }, isP = z => !!(z && z.b && (/pdf/i.test(z.b.type || "") || /\.pdf$/i.test(z.n || ""))), tk = q("[data-take]"), sh = async () => { const z = await src(); tk.hidden = !(z && z.b); }; q("[data-file]").onchange = sh; if (q("[data-old]")) q("[data-old]").onchange = sh; sh();
      tk.onclick = async () => { const z = await src(); if (!z || !z.b) return; window.CC_PDF.pick(z.b, { name: z.n, words: { title: u("pkT"), close: u("close"), how: u("pkHow"), word: u("pkWord"), find: u("pkFind"), prev: u("pkPrev"), next: u("pkNext"), use: u("pkUse"), chosen: u("pkCh"), same: u("pkSame"), none: u("pkNone"), scan: u("pkScan"), bad: u("pkBad") }, done: v => { q("[data-k=v]").value = v; } }); };
      q("[data-ok]").onclick = async () => { const p = q("[data-k=p]").value.trim(), g = q("[data-k=g]").value.trim(), v = q("[data-k=v]").value.trim() ? numIn(q("[data-k=v]").value) : "", er = q("[data-er]"); if (!p || !(num(v) > 0)) { er.textContent = u("ixNeed"); return; } if ((P.idx || []).some(z => z !== r && lk(z.p) === lk(p) && lk(z.g) === lk(g))) { er.textContent = u("ixDupe"); return; }
        const okb = q("[data-ok]"); if (okb.disabled) return; okb.disabled = true; let pg; const z0 = await src(); if (isP(z0)) try { pg = await window.CC_PDF.find(z0.b, v); } catch (e) { pg = -1; }
        const n = r || {}, F1 = q("[data-file]").files[0], old = q("[data-old]"), k = (P.files || []).length; const ren = r && lk(r.p) !== lk(p) ? r.p : null; Object.assign(n, { p, v }); delete n.pg; if (pg !== undefined) n.pg = pg; g ? n.g = g : delete n.g; q("[data-k=prov]").checked ? n.prov = 1 : delete n.prov; if (F1) { await addFiles(P, [F1]); if (P.files.length > k) n.doc = P.files[P.files.length - 1].id; } else if (old && old.value) n.doc = old.value;
        if (!r) (P.idx = P.idx || []).push(n); if (ren && !P.idx.some(z => lk(z.p) === lk(ren))) { (db.pl || []).forEach(z => { if (lk(z.p) === lk(ren)) z.p = p; }); if (lk(P.baseP) === lk(ren)) P.baseP = p; } closeSheet(); done(n); };
      const dl = q("[data-del]"); if (dl) dl.onclick = () => { if (!confirmDel()) return; P.idx = P.idx.filter(z => z !== r); closeSheet(); done(); }; }); }
  const plWarn = (x, r) => [...r.w, ...(plTwice(x) ? [u("plDup")] : [])];
  function plHTML() { const P = db.project, d = repDisc && repDisc !== "—" ? repDisc : "", chip = (v, n) => `<button class="${d === v ? "on" : ""}" data-qd="${esc(v)}">${esc(n)}</button>`, A = plRows(d), S = plSum(A), out = A.filter(({ r }) => r.R === null).length, ls = A.filter(({ r }) => r.R !== null && r.R < -.005).length, base = [P.rateEd, P.baseP].filter(Boolean).map(esc).join(" · ");
    const tot = s => `<td>${money(s.I)}</td><td>${money(s.C)}</td><td class="${lossC(s.R)}"><b>${`<bdi dir="ltr">${s.R < 0 ? "−" : ""}${money(Math.abs(s.R))}</bdi>`}</b></td>`, grp = (t, G) => G.length ? `<div class="card"><h3>${u(t)}</h3><div style="overflow-x:auto"><table class="sum mg"><tr><th></th><th>${u("plInc")}</th><th>${u("plCost")}</th><th>${u("plRes")}</th></tr>${G.map(([n, L]) => `<tr><td style="white-space:normal">${esc(n)}</td>${tot(plSum(L))}</tr>`).join("")}</table></div></div>` : "", ok = A.filter(({ r }) => r.R !== null);
    return `<div class="pt"><h2>${ic("pl")} ${u("plT")}</h2>${A.length ? `<button class="btn small sec" data-plx>${ic("dl")}${u("xl")}</button>` : ""}</div><p class="muted intro">${u("plS")}</p>
      <div class="card">${!P.adj ? `<div class="next">${u("plMa")}<div class="row" style="margin-top:8px"><button class="btn small sec" data-ya="y">${u("plY")}</button><button class="btn small sec" data-ya="n">${u("plN")}</button></div></div>` : `<b>${P.adj === "n" ? u("plNoA") : u("plOnB", base ? ": " + base : "")}</b>`}<details class="fold2"><summary>${u("plHow")}</summary><ol class="muted">${(P.adj === "n" ? ["plH1", "plNoA", "plH4"] : ["plH1", "plH2", "plH3", "plH4"]).map(k => `<li>${u(k)}</li>`).join("")}</ol></details><button class="btn small sec" data-plset>${u(P.adj ? "plSetE" : "plSet1")}</button></div>
      <div class="card who dp">${chip("", u("dWhole"))}${qDiscs().map(x => chip(x, x)).join("")}</div>
      ${ok.length ? `<div class="card"><table class="sum"><tr><td>${u("plInc")}</td><td style="text-align:end"><b>${money(S.I)}</b></td></tr><tr><td>${u("plCost")}</td><td style="text-align:end"><b>${money(S.C)}</b></td></tr><tr><td><b>${plWord(S.R)}</b></td><td style="text-align:end" class="${lossC(S.R)}"><b style="font-size:20px"><bdi dir="ltr">${S.R < 0 ? "−" : ""}${money(Math.abs(S.R))}</bdi></b>${cur() ? ` <span class="muted">${esc(cur())}</span>` : ""}<div class="muted">${u("plPc", pcOf(S.R, S.I))}</div></td></tr></table>${ls ? `<div class="tw">${u("plLs", ls)}</div>` : ""}</div>` : ""}${out ? `<div class="card"><div class="nx">${u("plOut", out)}</div></div>` : ""}
      ${grp("plByP", ["e", "s", "b"].map(k => [u(plNm[k]), ok.filter(({ x }) => x.s === k)]).filter(z => z[1].length))}${d ? "" : grp("plByD", [...new Set(ok.map(({ x }) => x.d))].map(k => [k || u("noDisc"), ok.filter(({ x }) => x.d === k)]).sort((a, b) => plSum(a[1]).R - plSum(b[1]).R))}
      <div class="card"><h3>${u("plItems")}</h3>${A.length ? A.map(({ x, r }) => `<div class="li" data-pl="${x.id}" tabindex="0" role="button"><div class="sp"><div class="t"><bdi>${esc(r.n)}</bdi></div><div class="muted">${[u(plNm[x.s] || "plB"), x.sub, d ? "" : x.d, r.q > 0 ? qty(r.q) + " " + r.u : ""].filter(Boolean).map(z => `<bdi>${esc(z)}</bdi>`).join(" · ")}</div>${r.R !== null ? `<div class="muted">${u("plInc")} ${money(r.I)} · ${u("plCost")} ${money(r.C)}</div>` : ""}${plWarn(x, r).map(z => `<div class="nx">${esc(z)}</div>`).join("")}${r.prov ? `<div class="nx">${u("plPv")}</div>` : ""}</div><div class="le ${lossC(r.m)}">${r.m === null ? "–" : `<b>${r.R === null ? sg(r.m) : `<bdi dir="ltr">${r.R < 0 ? "−" : ""}${money(Math.abs(r.R))}</bdi>`}</b><span>${plWord(r.m)}${Math.abs(r.m) < .005 ? "" : ` <bdi>${pcOf(r.m, r.inc)}%</bdi>`}</span>`}</div></div>`).join("") : `<div class="empty">${u("plEmpty")}</div>`}<button class="btn small" data-pl="" style="margin-top:10px">${u("plAdd")}</button></div>`; }
  function plSheet(id, keep) { const old = (db.pl || []).find(z => z.id === id), x = keep || (old ? { ...old } : { s: "e", d: repDisc && repDisc !== "—" ? repDisc : discs()[0] || "" }), P = db.project, D = allDiscs(), I = (k, l, n, h) => `<div data-w="${k}"><label>${u(l)}${h ? ` <span class="muted" data-h="${k}">${h}</span>` : ""}</label><input data-k="${k}" ${n ? 'inputmode="decimal"' : ""} value="${esc(x[k] ?? "")}"></div>`, per = [...new Set((P.idx || []).map(z => z.p).filter(Boolean))].filter(z => lk(z) !== lk(P.baseP)), gs = [...new Set((P.idx || []).map(z => z.g).filter(Boolean))], adj = P.adj !== "n";
    sheet(`<div class="sh"><h3>${old ? `<bdi>${esc(plCalc(old).n)}</bdi>` : u("plAdd").replace("+ ", "")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div>${D.length ? `<label>${u("discipline")}</label><select data-k="d">${D.map(z => opt(z, z, x.d === z)).join("")}</select>` : ""}<label>${u("plLink")}</label><select data-k="qi"></select>${I("n", "plOwn")}<div class="row"><div class="sp"><label>${u("plPart")}</label><select data-k="s">${["e", "s", "b"].map(k => opt(k, u(plNm[k]), x.s === k)).join("")}</select></div><div class="sp">${I("u", "qUnit")}</div></div>${I("sub", "plSub")}${I("q", "plQ", 1, " ")}
      <div class="row"><div class="sp">${I("r", "plR", 1)}</div><div class="sp">${I("f", "plF", 1, `(${u("emptyIs", num((P.terms || {}).cf) || 1)})`)}</div></div>${I("c", "plC", 1)}
      ${adj ? `<label>${u("plPer")}</label><div class="row"><select class="sp" data-k="p">${opt("", "—", !x.p)}${opt("=", u("plIsB") + (P.baseP ? ` (${P.baseP})` : ""), x.p === "=")}${per.map(z => opt(z, z, lk(x.p) === lk(z))).join("")}</select><button class="btn small sec" data-nix>${u("plNewI")}</button></div>${gs.length ? `<label>${u("plG")}</label><select data-k="g">${opt("", u("plGa"), !x.g)}${gs.map(z => opt(z, z, x.g === z)).join("")}</select>` : ""}` : ""}${I("rem", "qRem")}<div class="next" style="background:var(--bg);color:var(--t)" data-out aria-live="polite"></div><div class="ft">${old ? `<button class="btn danger" data-del>${u("del")}</button>` : ""}<span class="sp"></span><button class="btn" data-ok>${u("saveB")}</button></div>`, root => {
      const q = z => root.querySelector(z), items = () => { const L = qItems(x.d), O = [...new Set(qItems().map(z => z.disc))].filter(z => z !== x.d), one = z => opt(z.id, z.name + (z.u ? ` (${z.u})` : ""), x.qi === z.id); if (x.qi && !L.some(z => z.id === x.qi)) delete x.qi; q("[data-k=qi]").innerHTML = opt("", "—", !x.qi) + L.map(one).join("") + O.map(z => `<optgroup label="${esc(z)}">${qItems(z).map(one).join("")}</optgroup>`).join(""); };
      const read = () => { root.querySelectorAll("[data-k]").forEach(i => { const v = i.inputMode === "decimal" ? (i.value.trim() ? numIn(i.value) : "") : i.value.trim(); if (v) x[i.dataset.k] = v; else delete x[i.dataset.k]; }); };
      const show = () => { read(); const it = x.qi && db.qty.find(z => z.id === x.qi), r = plCalc(x), ln = (l, t, v) => `<div><b>${u(l)}</b><div><bdi dir="ltr">${t ? t + " = " : ""}<b>${v}</b></bdi></div></div>`, k = kAdj(); q("[data-w=n]").hidden = !!it; q("[data-w=u]").parentNode.hidden = !!it; const h = q("[data-h=q]"); h.textContent = it ? `(${u("plQe", qty(qCalc(it).ex) + " " + (it.u || ""))})` : r.u ? `(${r.u})` : "";
        q("[data-out]").innerHTML = (r.inc !== null ? ln("plS1", r.f !== 1 ? `${u2(num(x.r))} × ${r.f}` : "", u2(r.inc)) : "") + (r.i0 && r.i1 && r.cb !== null ? ln("plS2", `${r6(1 - k)} + ${k} × (${r.i1} ÷ ${r.i0})`, r.F.toFixed(4)) + ln("plS3", `${u2(num(x.c))} ÷ ${r.F.toFixed(4)}`, u2(r.cb)) : "") + (r.m !== null ? `<div class="${lossC(r.m)}">${ln("plS4", `${u2(r.inc)} − ${u2(r.cb)}`, sg(r.m))}${plWord(r.m)}${Math.abs(r.m) < .005 ? "" : " · " + u("plPc", pcOf(r.m, r.inc))}</div>` : "") + (r.R !== null ? `<div class="${lossC(r.R)}">${ln("plS5", `${qty(r.q)} × ${sg(r.m)}`, sg(r.R))}</div>` : "") + r.w.map(z => `<div class="nx">${esc(z)}</div>`).join("") + (r.prov ? `<div class="nx">${u("plPv")}</div>` : ""); };
      items(); root.querySelectorAll("input[data-k]").forEach(i => i.oninput = show); root.querySelectorAll("select[data-k]").forEach(i => i.onchange = () => { read(); if (i.dataset.k === "d") items(); if (i.dataset.k === "qi" && x.qi) { const it = db.qty.find(z => z.id === x.qi); if (it.disc !== x.d) { x.d = it.disc; const ds = q("[data-k=d]"); if (ds) ds.value = x.d; items(); } const  had = (db.pl || []).some(z => z.id !== x.id && z.qi === x.qi); if (!x.r && num(it.rate) && !had) q("[data-k=r]").value = it.rate; } show(); }); show();
      const nx = q("[data-nix]"); if (nx) nx.onclick = () => { read(); ixSheet(null, n => { if (n) x.p = lk(n.p) === lk(P.baseP) ? "=" : n.p; save(); render(); plSheet(id, x); }); };
      q("[data-ok]").onclick = () => { read(); if (!x.qi && !x.n) { need(root, "[data-k=n]", "needN"); return; } if (x.qi) { delete x.n; delete x.u; } if (old) db.pl[db.pl.indexOf(old)] = x; else (db.pl = db.pl || []).push({ id: "p" + uid(), ...x }); save(); closeSheet(); render(); };
      const dl = q("[data-del]"); if (dl) dl.onclick = () => { if (!confirmDel()) return; db.pl = db.pl.filter(z => z !== old); save(); closeSheet(); render(); }; }); }
  // Excel: all results are formulas over the typed numbers
  function plXl(d, used) { const A = plRows(d), P = db.project, m = cur() ? ` (${cur()})` : "", k = P.adj === "y" ? kAdj() : 0; if (!A.length) return [];
    const top = 12, r0 = top + 1, r1 = top + A.length, rg = c => `$${c}$${r0}:$${c}$${r1}`, S = plSum(A), hd = [u("discipline"), u("qItem"), u("plPart"), u("plSub"), u("qUnit"), u("plQ"), u("plR"), u("plF"), u("plS1"), u("plC"), u("plPer"), u("ixV"), u("ixV") + " – " + u("ixBase"), u("plS2"), u("plS3"), u("plInc") + m, u("plCost") + m, u("plRes") + m, u("status")].map(v => ({ v, s: "head" })); hd.ht = 62;
    const kv = (l, v, s) => [{ v: l, s: "label" }, { v: v ?? "", s: s || undefined }], sum = (c, v) => ({ v: TT.r2(v), f: `SUM(${rg(c)})`, s: "moneyT" });
    const rows = [[{ v: u("plT") + (d ? " – " + d : ""), s: "title" }], [{ v: [P.name, today(), u("plS")].filter(Boolean).join("   ·   "), s: "sub" }], [], kv(u("plAdjQ"), P.adj === "y" ? u("plY") : P.adj === "n" ? u("plN") : "–"), kv(u("plEd"), P.rateEd || ""), kv(u("plBp"), P.adj === "n" ? "" : P.baseP || ""), kv(u("adjKp"), k || ""), [{ v: u("plInc") + m, s: "label" }, sum("P", S.I)], [{ v: u("plCost") + m, s: "label" }, sum("Q", S.C)], [{ v: u("plRes") + m, s: "label" }, { v: TT.r2(S.R), f: "B8-B9", s: "moneyT" }], [], hd,
      ...A.map(({ x, r }, i) => { const n = r0 + i, ok = r.R !== null, F = r.i0 && r.i1 && r.cb !== null; return [{ v: x.d || "", s: "label" }, { v: r.n }, { v: u(plNm[x.s] || "plB") }, { v: x.sub || "" }, { v: r.u, s: "mid" }, { v: r.q || "", s: "money" }, { v: num(x.r) || "", s: "money" }, { v: r.f }, r.inc === null ? { v: "" } : { v: TT.r2(r.inc), f: `G${n}*H${n}`, s: "money" }, { v: num(x.c) || "", s: "money" }, { v: x.p === "=" ? u("plIsB") : x.p || "" }, { v: r.i1 || "" }, { v: r.i0 || "" }, F ? { v: r6(r.F), f: `1-$B$7+$B$7*L${n}/M${n}` } : { v: r.cb === null ? "" : 1 }, r.cb === null ? { v: "" } : { v: TT.r2(r.cb), f: `J${n}/N${n}`, s: "money" }, ok ? { v: TT.r2(r.I), f: `F${n}*I${n}`, s: "money" } : { v: "" }, ok ? { v: TT.r2(r.C), f: `F${n}*O${n}`, s: "money" } : { v: "" }, ok ? { v: TT.r2(r.R), f: `P${n}-Q${n}`, s: "moneyT" } : { v: "" }, { v: [ok ? plWord(r.R) : "", ...plWarn(x, r), r.prov ? u("plPv") : ""].filter(Boolean).join(" · ") }]; })];
    return [{ name: shName(u("plT"), used), rtl: L_fa(), cols: [30, 28, 16, 20, 9, 12, 16, 10, 16, 16, 16, 11, 11, 12, 16, 18, 18, 18, 44], rows, filter: `A${top}:S${r1}` }]; }
  // one working table as an Excel sheet
  function tblSheet(id, d, used) { const t = TT.list.find(x => x.id === id), R = tRows(id, d), r = t.calc(R, tCx(d)), cs = tCols(t), X = window.CC_XLSX, extra = ["used", "left", "p", "amt", "held", "val", "now", "risk", "group", "ref"].filter(k => r.rows.some(o => k in o)), nm = { used: ["Used", "مصرف"], left: ["Remaining", "مانده"], p: ["Progress %", "پیشرفت ٪"], amt: ["Earned amount", "مبلغ انجام‌شده"], held: ["Held back", "مانده تا پایان مرحله‌ها"], val: ["Value with overhead", "ارزش با بالاسری"], now: ["Can be paid now", "الان قابل پرداخت"], risk: ["Our risk", "ریسک ما"], group: ["Left over for this item", "مانده‌ی کل این کالا"], ref: ["Refused", "ردشده"] };
    const hd = [...cs.map(c => tl(c.l)), ...(extra.length ? extra.map(k => tl(nm[k])) : [t.unit ? tl(t.unit) : u("amount")]), u("status")].map(v => ({ v, s: "head" })); hd.ht = 44;
    return [{ name: shName(tl(t.name), used), rtl: L_fa(), cols: [...cs.map((c, i) => i ? 15 : 22), ...(extra.length ? extra : [1]).map(() => 15), 36], rows: [hd, ...R.map((x, i) => [...cs.map(c => { const v = x[c.k]; return !v ? { v: "" } : c.t === "n" ? { v: num(v), s: "money" } : c.t === "d" ? { v: serial(v), s: "date" } : c.t === "b" ? { v: u("yes"), s: "mid" } : { v: c.o ? tl((c.o.find(z => z[0] === v) || [0, [v, v]])[1]) : v }; }), ...(extra.length ? extra.map(k => ({ v: r.rows[i][k] ?? "", s: "money" })) : [{ v: r.rows[i].v, s: "money" }]), { v: r.rows[i].w.map(wText).join(" · ") || u("wCount") }])], freeze: { r: 1, c: 1 }, filter: `A1:${X.col(hd.length - 1)}${R.length + 1}`, titles: [1, 1] }]; }
  const tagCols = () => db.tagCols || (L === "fa" ? ["بیس‌پلیت (عدد)", "ناودانی (متر)", "نبشی (متر)", "انکربولت (عدد)", "لوله‌ی برق (متر)", "زانو (عدد)", "گلند (عدد)", "لوله‌ی فلکسی (متر)", "تیوب (متر)", "شیر (عدد)", "کانکتور (عدد)", "بست (عدد)", "سایه‌بان (عدد)"] : TT.mats), tCols = t => t.dyn ? [...t.cols, ...tagCols().map(n => ({ k: "m_" + n, l: [n, n], t: "n" }))] : t.cols;
  function tplSheet() { const tp = db.tpl || TT.templates, sep = L === "fa" ? "، " : ", "; sheet(`<div class="sh"><h3>${u("tpT")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div><p class="muted">${u("tpH")}</p><textarea rows="8" data-tx>${esc(tp.map(x => `${x.n}: ${x.s.map(z => `${z[0]} ${z[1]}`.trim()).join(sep)}`).join("\n"))}</textarea><div class="ft"><span class="sp"></span><button class="btn" data-ok>${u("saveB")}</button></div>`, root => { root.querySelector("[data-ok]").onclick = () => { db.tpl = root.querySelector("[data-tx]").value.split("\n").map(l => { const i = l.lastIndexOf(":"); return i < 1 ? null : { n: l.slice(0, i).trim(), s: parts(l.slice(i + 1)).slice(0, 5).map(p => { const m = /^(.*?)\s*([\d.۰-۹]+)\s*[%٪]?$/.exec(p); return m ? [m[1], TT.num(m[2])] : [p, ""]; }) }; }).filter(x => x && x.n); save(); closeSheet(); render(); }; }); }
  function colSheet() { sheet(`<div class="sh"><h3>${u("tcT")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div><p class="muted">${u("tcH")}</p><textarea rows="6" data-tx>${esc(tagCols().join(", "))}</textarea><div class="ft"><span class="sp"></span><button class="btn" data-ok>${u("saveB")}</button></div>`, root => { root.querySelector("[data-ok]").onclick = () => { db.tagCols = [...new Set(parts(root.querySelector("[data-tx]").value))]; save(); closeSheet(); render(); }; }); }
  function grpHTML(t, R, r) { const g = TF.g, lab = k => k === "month" ? u("gpMon") : tl((t.cols.find(c => c.k === k) || { l: [k, k] }).l); let h = `<label>${u("gpT")}</label><select data-tg>${opt("", u("gpNo"), !g)}${(t.groups || []).map(k => opt(k, lab(k), g === k)).join("")}</select>`; if (!g || !(t.groups || []).includes(g)) return h;
    const M = new Map(); R.forEach((x, i) => { const c = t.cols.find(z => z.k === g), raw = g === "month" ? (x[t.month] || "").slice(0, 7) : x[g] || "", n = c && c.o ? tl((c.o.find(z => z[0] === raw) || [0, [raw, raw]])[1]) : raw, a = M.get(n) || [0, 0]; a[0]++; a[1] += r.rows[i].v || 0; M.set(n, a); });
    return h + `<table class="sum"><tr><th></th><th>${u("nbCnt")}</th><th>${t.unit ? tl(t.unit) : u("total")}</th></tr>${[...M].sort((a, b) => b[1][1] - a[1][1]).map(([n, [c, v]]) => `<tr><td>${esc(n || "–")}</td><td>${c}</td><td><b>${qty(v)}</b></td></tr>`).join("")}</table>`; }
  function qtyClick(g) { let b; if (g("data-plx")) { makeExcel("pl:" + (repDisc && repDisc !== "—" ? repDisc : ""), false); return true; } if (g("data-plset")) { sheet(`<div class="sh"><h3>${u("plSetT")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div><div data-pbase>${baseForm()}</div>${ixList()}<button class="btn small sec" data-ixadd>${u("ixAdd")}</button><div class="ft"><span class="sp"></span><button class="btn" data-close>${u("saveB")}</button></div>`, root => { bindBase(root, () => { save(); render(); }); const again = () => { save(); render(); }; root.querySelectorAll("[data-ixe]").forEach(x => x.onclick = () => ixSheet(db.project.idx[x.dataset.ixe], again)); root.querySelector("[data-ixadd]").onclick = () => ixSheet(null, again); }); return true; } if ((b = g("data-pl"))) { plSheet(b.dataset.pl || ""); return true; } if (g("data-nbx")) { makeExcel("nb:" + (repDisc && repDisc !== "—" ? repDisc : ""), false); return true; } if ((b = g("data-tx1"))) { makeExcel("tbl:" + TB.id + ":" + TB.d, false); return true; } if (g("data-tpl")) { tplSheet(); return true; } if (g("data-tcol")) { colSheet(); return true; } if ((b = g("data-qd"))) { repDisc = b.dataset.qd; db.repDisc = repDisc; save(); render(); return true; } if (g("data-qnd")) { discSheet(); return true; } if ((b = g("data-qn"))) { itemSheet(b.dataset.qn); return true; } if ((b = g("data-qset"))) { const it = db.qty.find(x => x.id === b.dataset.qset); itemSheet(it.disc, it.id); return true; }
    if ((b = g("data-qi"))) { QI = b.dataset.qi; QF = { q: "", bad: false }; TF.q = ""; TF.bad = false; view = "qi"; render(); window.scrollTo(0, 0); return true; } if (g("data-qpaste")) { pasteQty(); return true; } if (g("data-tpaste")) { pasteTbl(); return true; } if ((b = g("data-qr"))) { rowSheet(b.dataset.qr || ""); return true; } if (g("data-qxl")) { makeExcel("qty" + (repDisc && repDisc !== "—" ? ":" + repDisc : ""), false); return true; } return false; }
  // Excel: one summary sheet and one sheet per item; totals are formulas over the detail sheets
  function qSheets(d, used) { const X = window.CC_XLSX, I = qItems(d || undefined), rows = [[{ v: u("qTitle") + (d ? " – " + d : ""), s: "title" }], [{ v: [db.project.name, today()].filter(Boolean).join("   ·   "), s: "sub" }], []], det = []; if (!I.length) return [];
    const nm = shName(u("qXl"), used), h = [u("discipline"), u("qItem"), u("qUnit"), u("qBoqL"), u("qEx"), u("qCl"), u("qOpen"), u("rate") + (cur() ? ` (${cur()})` : ""), u("qOpen") + " – " + u("amount") + (cur() ? ` (${cur()})` : "")].map(v => ({ v, s: "head" })); h.ht = 44; rows.push(h);
    I.forEach(it => { const r = qCalc(it), n = rows.length + 1; let fe = "", fc = ""; const src = it.tb ? tRows(it.tb, it.disc) : qRows(it);
      if (src.length) { const S = shName(it.name + (d ? "" : " " + it.disc), used), cs = it.tb ? TT.list.find(t => t.id === it.tb).cols.map(c => [c.k, tl(c.l), c]) : [["d", u("qDesc")], ["loc", u("qLoc")], ["rep", u("qRep")], ["date", u("date"), { t: "d" }], ...colsOf(it).map(c => [c[0], c[1], ["n", "l", "w", "h", "dia", "wt"].includes(c[0]) ? { t: "n" } : null])], ck = it.tb ? "ipc" : "pay", hd = [...cs.map(c => c[1]), u("qEx") + ` (${it.u || ""})`, ...(it.tb ? [] : [u("qPay")]), u("status")].map(v => ({ v, s: "head" })); hd.ht = 44;
        const body = src.map((x, i) => { const o = r.rows[i], val = it.tb ? o.v : o.cnt ? o.q : 0; return [...cs.map(([k, , c]) => { const v = x[k]; return !v ? { v: "" } : c && c.t === "n" ? { v: num(v), s: "money" } : c && c.t === "d" ? { v: serial(v), s: "date" } : c && c.o ? { v: tl((c.o.find(z => z[0] === v) || [0, [v, v]])[1]) } : { v: c && c.t === "b" ? u("yes") : v }; }), { v: val, s: "money" }, ...(it.tb ? [] : [{ v: x.pay || "" }]), { v: o.w.map(w => it.tb ? wText(w) : qWarn(w)).join(" · ") || u("wCount") }]; });
        const vc = X.col(cs.length), pc = X.col(it.tb ? cs.findIndex(c => c[0] === ck) : cs.length + 1), rg = c => `${X.q(S)}!$${c}$2:$${c}$${src.length + 1}`; fe = `SUM(${rg(vc)})${num(it.done) ? "+" + num(it.done) : ""}`; fc = `SUMIFS(${rg(vc)},${rg(pc)},"?*")${num(it.claimed) ? "+" + num(it.claimed) : ""}`;
        det.push({ name: S, rtl: L_fa(), cols: [...cs.map((c, i) => i ? 15 : 26), 14, ...(it.tb ? [] : [14]), 34], rows: [hd, ...body], freeze: { r: 1, c: 1 }, filter: `A1:${X.col(hd.length - 1)}${src.length + 1}`, titles: [1, 1] }); }
      rows.push([{ v: it.disc, s: "label" }, { v: it.name }, { v: it.u || "", s: "mid" }, { v: r.boq || "", s: "money" }, { v: r.ex, f: fe || undefined, s: "money" }, { v: r.cl, f: fc || undefined, s: "money" }, { v: r.open, f: `E${n}-F${n}`, s: "moneyT" }, { v: num(it.rate) || "", s: "money" }, { v: TT.r2(r.open * num(it.rate)), f: `G${n}*N(H${n})`, s: "money" }]); });
    return [{ name: nm, rtl: L_fa(), cols: [20, 32, 10, 16, 16, 16, 16, 14, 18], rows, freeze: { r: 4, c: 2 }, one: true }, ...det]; }

  function tblTiles(d) { const linked = qItems().filter(x => x.tb && (!d || x.disc === d)).map(x => x.tb), list = tblsOf(d).filter(t => !linked.includes(t.id)); return `<details class="card fold oth" data-fold="oth" ${homeOpen.oth ? "open" : ""}><summary><span class="fn">${u("qOther")}</span>${ic("chev", "chev")}</summary><div class="tg fb">` + list.map(t => { const R = tRows(t.id, d), r = t.calc(R, tCx(d)), n = r.rows.filter(x => x.w.length).length; return `<button data-tb="${t.id}"><b>${tl(t.name)}</b><span class="muted">${u("tbN", R.length)}${n ? ` · <span class="n-red">${u("tbChk", n)}</span>` : ""}</span></button>`; }).join("") + `</div></details>`; }
  const wText = w => Array.isArray(w) ? tl(TT.W[w[0]]).replace("{0}", w[L === "fa" ? 2 : 1]) : tl(TT.W[w]);
  function tblHTML(bodyOnly) { const t = TT.list.find(x => x.id === TB.id), d = TB.d, R = tRows(t.id, d), r = t.calc(R, tCx(d)), q = TF.q.trim().toLowerCase();
    const it = R.map((x, i) => ({ x, o: r.rows[i] })).filter(({ x, o }) => (!TF.bad || o.w.length) && (!q || Object.values(x).join(" ").toLowerCase().includes(q)));
    const top = `<div class="pt"><h2>${tl(t.name)}${d ? ` <span class="muted">· ${esc(d)}</span>` : ""}</h2><button class="btn small sec" data-tback>${u("qBack")}</button></div>`, body = `<p class="muted intro">${tl(t.hint)}</p><div class="row" style="margin-bottom:12px"><button class="btn small" data-tr="">${u("qRow")}</button><button class="btn small sec" data-tpaste>${u("ptIn")}</button>${R.length ? `<button class="btn small sec" data-tx1>${ic("dl")}${u("xl")}</button>` : ""}${t.tpl ? `<button class="btn small sec" data-tpl>${u("tpT")}</button>` : ""}${t.dyn ? `<button class="btn small sec" data-tcol>${u("tcT")}</button>` : ""}</div>${t.pct ? `<div class="card"><div class="amts"><label>${u("acO")}</label><input inputmode="decimal" data-acc="ohp" value="${esc((db.project.terms || {}).ohp || "")}"><label>${u("acP")}</label><input inputmode="decimal" data-acc="acc" value="${esc(db.subAcc || "")}"></div></div>` : ""}<div class="card"><div class="kp">${r.kpi.map(([n, v, bad, m]) => `<button disabled class="${bad && v ? "bad" : ""}"><b>${m ? money(v) : Number(v).toLocaleString("en-US")}</b>${tl(n)}</button>`).join("")}</div>
      <label>${u("srch")}</label><div class="fq"><input data-tq aria-label="${u("srch")}" value="${esc(TF.q)}"></div><label class="chk"><input type="checkbox" data-tbad ${TF.bad ? "checked" : ""}><span>${u("tbOnly")}</span></label>${(t.groups || []).length && R.length ? grpHTML(t, R, r) : ""}</div>
      <div class="card">${it.length ? it.slice(0, 200).map(({ x, o }) => `<div class="li" data-tr="${esc(x._id)}" tabindex="0" role="button"><span class="dot ${o.ok ? "" : o.w.length ? "r" : "a"}"></span><div class="sp"><div class="t"><bdi>${esc(t.title(x))}</bdi></div><div class="muted">${t.meta(x).filter(Boolean).map(m => `<bdi>${esc(m)}</bdi>`).join(" · ")}</div>${o.w.map(w => `<div class="tw">${esc(wText(w))}</div>`).join("")}</div>${"v" in o && t.unit ? `<div class="le"><b>${o.v.toLocaleString("en-US")}</b></div>` : ""}</div>`).join("") : `<div class="empty">${u("tbEmpty")}</div>`}</div>`; return bodyOnly ? body : top + body; }
  const tblBody = () => tblHTML(true);
  function tblClick(g) { let b;
    if ((b = g("data-tb"))) { TB = { id: b.dataset.tb, d: repDisc && repDisc !== "—" ? repDisc : "" }; TF.q = ""; TF.g = ""; TF.bad = false; view = "tbl"; render(); window.scrollTo(0, 0); return true; }
    if (g("data-tback")) { view = "qty"; render(); return true; } if ((b = g("data-tr"))) { tblEdit(b.dataset.tr); return true; } return false; }
  function tblEdit(id) { const t = TT.list.find(x => x.id === TB.id), R = RG[t.id] = RG[t.id] || [], old = R.find(x => x._id === id), x = { ...(old || { _d: TB.d }) };
    const f = c => c.t === "b" ? `<label class="chk"><input type="checkbox" data-tk="${c.k}" ${x[c.k] ? "checked" : ""}><span>${tl(c.l)}</span></label>` : `<label>${tl(c.l)}${c.step ? ((z => z ? ` – ${esc(z[0])} ${z[1]}%` : "")(((db.tpl || TT.templates).find(p => p.n === x.kind) || { s: [] }).s[c.step - 1])) : ""}${c.req ? " *" : ""}</label>` + (c.t === "s" ? `<select data-tk="${c.k}">${opt("", "—", !x[c.k])}${(c.tpl ? (db.tpl || TT.templates).map(p => [p.n, [p.n, p.n]]) : c.o).map(([v, n]) => opt(v, tl(n), x[c.k] === v)).join("")}</select>` : `<input data-tk="${c.k}" ${c.t === "d" ? 'type="date"' : c.t === "n" ? 'inputmode="decimal"' : ""} value="${esc(x[c.k] ?? "")}">`);
    sheet(`<div class="sh"><h3>${old ? `<bdi>${esc(t.title(x))}</bdi>` : u("tbRow")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div>${TB.d ? "" : `<label>${u("discipline")}</label><select data-tk="_d">${opt("", "—", !x._d)}${allDiscs().map(d => opt(d, d, x._d === d)).join("")}</select>`}${tCols(t).map(f).join("")}<div class="ft">${old ? `<button class="btn danger" data-tdel>${u("del")}</button>` : ""}<span class="sp"></span><button class="btn" data-ok>${u("saveB")}</button></div>`, root => {
      root.querySelector("[data-ok]").onclick = async () => { root.querySelectorAll("[data-tk]").forEach(i => { const v = i.type === "checkbox" ? (i.checked ? "1" : "") : i.inputMode === "decimal" ? (i.value.trim() ? String(TT.num(i.value)) : "") : i.value.trim(); if (v) x[i.dataset.tk] = v; else delete x[i.dataset.tk]; }); if (!tCols(t).some(c => TT.has(x[c.k]))) return; if (old) R[R.indexOf(old)] = x; else R.push({ _id: "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), ...x }); await TS.save(t.id); closeSheet(); render(); };
      const dl = root.querySelector("[data-tdel]"); if (dl) dl.onclick = async () => { if (!confirmDel()) return; RG[t.id] = R.filter(r => r !== old); await TS.save(t.id); closeSheet(); render(); }; }); }
  // ---------- v2.4: read-only export for an AI agent (self-describing: stage names, fields, control totals) ----------
  function agentData() {
    const en = o => (o && o.en) || "", rows = db.cards.map(rowOf), clone = x => JSON.parse(JSON.stringify(x));
    const pick = f => ({ name: f.name, type: f.type, size: f.size, date: f.date, stage: f.stage, item: f.item });
    const cards = rows.map(r => { const o = clone(r.c); if (o.files) o.files = o.files.map(pick);
      o.calc = { stageName: en(r.s.st.name), owner: r.who, days: r.open ? r.s.age : 0, overdue: r.red, status: r.closed ? "removed" : r.done ? "done" : r.ret ? "returned" : "open", approved: r.ok, qc: r.qc, missingDocs: r.open ? r.s.list.filter((_, k) => !r.s.ticks[k]).map(en) : [], amount: r.amt }; const pa = paCalc(r.c); if (pa) { const q = x => Math.round(x * 1e4) / 1e4; o.calc.priceAnalysis = { labour: q(pa.o.l), equipment: q(pa.o.e), material: q(pa.o.m), transport: q(pa.o.t), indexRatio: q(pa.D), factor: pa.F, unitPrice: q(pa.price), unitPriceWithFactors: q(pa.withF), total: q(pa.total) }; } return o; });
    const totals = {}; C.tracks.forEach(t => { const R = rows.filter(r => r.c.track === t.id), m = sums(R), o = { total: m.total, open: m.open, approved: m.ok, done: m.done, returned: m.ret, overdue: m.red, removed: m.closed, withNow: {} };
      WHO.forEach((k, i) => { if (m.who[i]) o.withNow[k] = m.who[i]; }); if (t.workQC) o.qc = { approved: m.qc.ok, notInspected: m.qc.none, rejected: m.qc.no }; const live = R.filter(r => !r.closed).map(r => r.c), sum = f => Math.round(live.reduce((a, c) => a + f(c), 0) * 100) / 100;
      if (t.ipc) o.amounts = { claimed: sum(c => num(c.claimed)), certified: sum(certOf), paid: sum(c => num(c.paid)) }; else if (t.amounts) o.amounts = { claimed: sum(c => num(c.claimed)), approved: sum(c => num(c.approved)) };
      else if (t.smaj) o.amounts = { finalRecords: sum(c => c.kind === "final" ? smajAmt(c) : 0) }; else if (t.id === "est") o.amounts = { estimates: sum(estTotal) };
      totals[t.id] = o; });
    const p = clone(db.project); (p.idx || []).forEach(x => { if (x.doc) x.docName = ((p.files || []).find(f => f.id === x.doc) || {}).name || ""; }); p.files = (p.files || []).map(pick);
    return { format: "contract-compass-agent", formatVersion: 1, app: "3.3", exported: today(), overdueAfterDays: C.staleDays, defaultAdjustK: C.adjustK, disciplines: discs(),
      legend: { owners: C.owners, tracks: C.tracks.map(t => ({ id: t.id, name: en(t.name), nameFa: t.name.fa, approvedFromStage: t.okFrom, qcAfterExecution: !!t.workQC, stages: t.stages.map(x => ({ id: x.id, name: en(x.name), owner: x.owner, documents: (x.checklist || []).map(en) })) })),
        fields: { incomeCost: "INTERNAL, never for the client: contract income against subcontractor cost, everything on the contract base. qi = item in quantities, d discipline, s part of the work (e execution, s supply, b both), sub subcontractor, q quantity (empty = executed quantity of qi), r contract rate, f contract factors (empty = project.terms.cf, else 1), c subcontractor price, p period of c (= means already on the base), g index group (empty = discipline, else the general index). project.adj y / n = the contract has price adjustment or not, project.baseP = base period, project.rateEd = price list edition. adjustmentFactor = (1 - k) + k x periodIndex / baseIndex, k = project.terms.adjK; costPerUnitOnBase = c / adjustmentFactor; result = income - cost", "project.idx": "index numbers typed by the user: p period, g group, v index, prov = provisional, docName = file name of the attached official document in project.files, pg = page where the app found the same number (0 = not found, -1 = not readable) (compare the number with that document)", calc: "values worked out by the app on the export date; check them against the raw fields", with: "who has the item now, set by hand (overrides the stage owner)", wqc: "QC after execution: ok / no / empty = not inspected; a measurement record inherits it from linkedFrom", wqcRef: "QC report number", wo: "linked work order (card id); ? = there is a work order but it is not known yet, must be completed", linkedFrom: "site report or item this one was made from (card id)", parent: "final measurement record that contains this temporary one", kind: "temp / final", floorK: "floor coefficient, empty = 1", mat: "material id in materials", closed: "removed or merged (type, reason, into)", rows: "subcontractor price lines: d description, u unit, q quantity, r rate", pa: "unit price analysis of a new rate, for ONE unit: unit, qty = total quantity, i0 base index, in = invoice-date index, f = total contract factors, cons = consultant unit price, sub = subcontractor price for labour + equipment, sent / got = letters. pa.rows: s l labour / e equipment / m material / t transport, d description, q quantity, p = crew presence % (l, e; empty 100) or waste % (m, t; empty 0), e = efficiency % (l, e; empty 100), r rate. New in 3.1 per row: src = list (price list, not divided) / inv (invoice: / indexRatio / f); empty src = list for l,e and inv for m,t; idx = index of this row, or per = period to look up in project.idx (p, v, prov = provisional), else in. Empty q = build-up: 1 / nper, or bd x bn x bh / bo (days x number x hours / units finished; empty = 1). stg = work stage, rem = remark. sub, sub2, sub3 = subcontractor prices, compared with (labour + equipment) x f x index ratio of subIdx. Amount l,e = q x p / e x r. Amount m,t = q x (1 + p) x r. indexRatio = (1 - k) + k x in / i0, k = project.terms.adjK or defaultAdjustK; empty index or factor counts as 1", lt: "letters of a new rate: t sent / ret / signed / wait / note, no, date", pc: "fixed monthly cost: m per month, i0, f, kb = k also before the base date, rows p period, mo months, idx; amount = mo x m x (1 + coefficient)", dw: "day work rows: s l / e / m, d, q, r", ev: "evidence of a final record, 17 points: ok / na", prev: "previous quantity; cumulative = prev + qty", si: "s supply only, i installation only, empty both", "project.terms.balF": "rec = wastage % of the received quantity, empty = % of the installed quantity", quantities: "work quantities per discipline: name, u unit, boq contract quantity, rate, done / claimed = single totals typed by hand, ev = evidence needed. rows: d description, loc, rep site report no., q quantity, pay = payment no. in which it was claimed, ev = evidence present; g = calculation group (vol, area: n x l x w x h; bar: dia^2 / 162 x l x n kg; steel: n x wt). executed = done + rows with rep; claimed = claimed + rows with pay; (tenders, track tnd: due deadline, valid, sec bid security, secTo, mk overhead + risk + profit %, res won / lost / no / can, rows with disc; price = sum of rows x (1 + mk / 100)). tb = the rows are in tables[tb] of the same discipline (_d) and count only when accepted", "project.contract": "contract form (words only)", "project.cur": "currency of all amounts", checks: "ticked documents per stage, same order as legend documents" } },
      totals, ...((db.qty || []).length ? { quantities: db.qty.map(it => { const r = qCalc(it); return { ...it, calc: { contract: r.boq, executed: r.ex, claimed: r.cl, notClaimed: r.open, readyToClaim: r.ready, incompleteRows: r.miss }, rows: it.tb ? undefined : qRows(it) }; }) } : {}), ...(TT.list.some(t => (RG[t.id] || []).length) ? { tables: Object.fromEntries(TT.list.filter(t => (RG[t.id] || []).length).map(t => [t.id, RG[t.id]])) } : {}), ...((db.pl || []).length ? { incomeCost: plRows("").map(({ x, r }) => ({ ...x, name: r.n, unit: r.u, calc: { quantity: r.q, incomePerUnit: r.inc, adjustmentFactor: r.F, periodIndex: r.i1, baseIndex: r.i0, provisionalIndex: r.prov, costPerUnitOnBase: r.cb, resultPerUnit: r.m, income: r.I, cost: r.C, result: r.R, missing: r.w } })) } : {}), project: p, materials: db.mat.map(m => ({ ...m, calc: matCalc(m) })), cards };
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
      const nm = ["Contract-Compass", (db.project.name || "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 40), t ? t.name.en.replace(/[^A-Za-z]+/g, "-") : tid.startsWith("nb:") ? "Not-claimed" + (tid.length > 3 ? "-" + tid.slice(3) : "") : tid.startsWith("pl:") ? "Income-cost_INTERNAL" + (tid.length > 3 ? "-" + tid.slice(3) : "") : tid.startsWith("tbl:") ? tid.split(":")[1] : tid.startsWith("qty") ? "Quantities" + (tid[3] ? "-" + tid.slice(4) : "") : tid.startsWith("disc:") ? dName(tid.slice(5)).replace(/[^\p{L}\p{N}]+/gu, "-") : "All", onlyFiltered ? "filtered" : "", today()].filter(Boolean).join("_") + ".xlsx";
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
    let h = `<div class="sh"><h3>${esc(c.title)}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div>
      <div class="muted">${ic(t.id)} ${esc(tr(t.name))}${c.ref ? ` · ${u("ref")}: ` + esc(c.ref) : ""} · ${u("since")} <bdi dir="ltr">${esc(c.stageDate)}</bdi></div>
      ${(c.disc || c.resp) ? `<div class="muted">${c.disc ? u("discipline") + ": " + esc(c.disc) : ""}${c.resp ? ` · ${u("preparedBy")}: ` + esc(c.resp) : ""}</div>` : ""}
      ${c.desc ? `<div style="margin-top:6px">${esc(c.desc)}</div>` : ""}
      ${(c.date || c.loc) ? `<div class="muted">${[c.date ? `<bdi dir="ltr">${esc(c.date)}</bdi>` : "", esc(c.loc || "")].filter(Boolean).join(" · ")}</div>` : ""}
      <div class="steps">${steps}</div><div class="stg"><b>${u("stage", s.i + 1, t.stages.length)}: ${esc(tr(s.st.name))}</b>${t.stages[s.i + 1] ? `<span class="muted">${u("nextUp", esc(tr(t.stages[s.i + 1].name)))}</span>` : ""}</div>
      ${!s.last ? `<div class="row"><label for="cw">${u("withNow")}</label><select id="cw" data-with style="width:auto;margin:0">${opt("", u("byStageDef", ownerName(c.returned ? "us" : s.st.owner || "us")), !c.with)}${WHO.map(k => opt(k, ownerName(k), c.with === k)).join("")}</select></div>` : ""}
      ${c.returned ? `<div class="next" style="background:var(--rl);color:var(--r)">${u("retBox", c.rev || 1)}
        <div class="row" style="margin-top:8px">${s.st.returnPrompt ? `<button class="btn small sec" data-aiR>${u("aiReply")}</button>` : ""}<span class="sp"></span><button class="btn small" data-resub>${u("resubmitted")}</button></div></div>`
        : `<div class="next">${esc(tr(s.st.next))}</div>${s.st.canReturn ? `<button class="btn small danger" data-ret style="margin-bottom:8px">↩ ${u("retLabel")}</button>` : ""}`}`;
    if (t.id === "var") h += paHTML(c);
    if (s.list.length) h += `<h4>${u("checklist")}</h4>` + s.list.map((it, k) =>
      `<div class="chk"><input type="checkbox" data-chk="${k}" ${s.ticks[k] ? "checked" : ""}><div class="sp"><span>${esc(tr(it))}</span>
        <div>${(c.files || []).filter(f => f.stage === s.st.id && f.item == k).map(fileChip).join("")}</div></div>
        <label class="btn small sec icb" style="margin:0" title="${u("attachDoc")}" aria-label="${u("attachDoc")}">${ic("clip")}<input type="file" multiple data-fitem="${k}" style="display:none"></label></div>`).join("");
    h += extraHTML(c, s);
    const ai = `<details class="fold2"><summary>${u("aiHead")}</summary><div style="margin:8px 0"><button class="btn sec" data-share>${u("sendAI")}</button> <button class="btn small sec" data-ai>${u("copyText")}</button>
      <div class="muted">${u("sendAIsub")}</div></div></details>`;
    if (t.amounts || t.ipc) {
      const f = t.ipc ? [["claimed", u("amtClaimedUs")], ["consultant", u("consultant")], ["pm", u("pm")], ["client", u("client")], ["paid", u("paid")]].filter(([k]) => !(contract().skip || []).includes(k) || c[k]) : [["claimed", u("claimedAmt")], ["approved", u("approvedAmt")]];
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
    h += `<div class="row hd"><h4 class="sp">${u("attachments", fl.length)}</h4><label class="btn small sec" style="margin:0">${u("attachFiles")}<input type="file" multiple data-fall style="display:none"></label></div>
      <div>${fl.length ? fl.map(fileChip).join("") : `<span class="muted">${u("filesHint")}</span>`}</div>`;
    h += `<label style="display:block;margin-top:10px">${u("notes")}</label><textarea rows="3" data-notes>${esc(c.notes || "")}</textarea>
      ${ai}<details class="fold2"><summary>${u("history")} (${(c.hist || []).length})</summary>${(c.hist || []).slice().reverse().map(x => `<div class="hist">${esc(x)}</div>`).join("")}</details>
      <div style="margin-top:16px" class="row">${t.canRemove ? `<button class="btn small sec" data-rm>${c.closed ? u("rmUndo") : u("rmBtn")}</button>` : ""}<span class="sp"></span><button class="btn small danger" data-del>${u("del")}</button></div>
      <div class="ft">${s.i > 0 ? `<button class="btn sec" data-back>${u("back")}</button>` : ""}<span class="sp"></span>${!s.last ? `<button class="btn" data-adv>${s.missing ? u("nextMissing") : u("next")}</button>` : ""}</div>`;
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
  // ---------- tenders ----------
  const tndPrice = c => estTotal(c) * (1 + num(c.mk) / 100), dueIn = c => c.due ? Math.round((Date.parse(c.due) - Date.parse(today())) / 864e5) : null, tndSent = c => ["sent", "nego", "result"].includes(c.stage);
  const dueText = c => { const d = dueIn(c); return d === null || tndSent(c) || c.closed ? "" : d < 0 ? u("tPast") : d === 0 ? u("tToday") : u("tLeft", d); };
  function tndTop(c) { const D = (k, l) => `<div class="sp"><label>${u(l)}</label><input type="date" data-t="${k}" value="${esc(c[k] || "")}"></div>`, w = dueText(c); return (w ? `<div class="next" ${dueIn(c) <= 7 ? 'style="background:var(--rl);color:var(--r)"' : ""}><b>${w}</b></div>` : "") + `<div class="row">${D("due", "tDue")}${D("valid", "tValid")}</div><div class="row"><div class="sp"><label>${u("tSec")}${curT()}</label><input inputmode="decimal" data-t="sec" value="${esc(c.sec || "")}"></div>${D("secTo", "tSecTo")}</div>`; }
  function tndEnd(c) { const ok = (c.rows || []).some(r => num(r.q)); return `<div class="row" style="margin-top:10px"><div class="sp"><label>${u("tMk")}</label><input inputmode="decimal" data-t="mk" value="${esc(c.mk || "")}"></div><div class="sp"><label>${u("tRes")}</label><select data-t="res">${opt("", "–", !c.res)}${[["won", "tWon"], ["lost", "tLost"], ["no", "tNo"], ["can", "tCan"]].map(([v, k]) => opt(v, u(k), c.res === v)).join("")}</select></div></div><div class="next"><b>${u("tPrice", two(tndPrice(c)) + (cur() ? " " + cur() : ""))}</b></div>` + (c.moved ? `<div class="muted">${u("tMovedOn", `<bdi>${c.moved}</bdi>`)}</div>` : c.res === "won" && ok ? `<button class="btn small" data-tmove>${u("tMove")}</button>` : ""); }
  function tndMove(c) { const R = (c.rows || []).filter(r => num(r.q)); if (R.some(r => !r.disc)) { toast(u("tNeedD")); return false; } R.forEach(r => { const f = CT.find(r.disc), x = f && f.items.find(i => i.n.includes((r.d || "").trim())); newQ(r.disc, { ...(x ? fromTpl(x) : { g: "", ev: [] }), name: r.d || "–", u: r.u || (x ? x.u : ""), boq: String(num(r.q)), rate: num(r.r) ? String(TT.r2(num(r.r) * (1 + num(c.mk) / 100))) : "" }); }); c.moved = today(); log(c, u("tMoved", R.length)); toast(u("tMoved", R.length)); return true; }
  const evOpen = c => TT.EV.filter((_, i) => !(c.ev || {})[i]).length, dwTotal = c => (c.dw || []).reduce((a, r) => a + num(r.q) * num(r.r), 0);
  const ltState = c => { const L = (c.lt || []).filter(x => x.t); if (!L.length) return ""; const l = L.slice().sort((a, b) => (a.date || "").localeCompare(b.date || "")).pop(); return tl((TT.LT.find(x => x[0] === l.t) || [0, ["", ""]])[1]); };
  const perCalc = c => { const p = c.pc; if (!p || !(p.rows || []).length || !num(p.m)) return null; return TT.periods(p, x => ixVal(x, c.disc), num((db.project.terms || {}).adjK) || C.adjustK); };
  function moreHTML(c, s) { const t = s.t; let h = "";
    if (t.id === "exec") h += `<details class="fold2" ${(c.dw || []).length ? "open" : ""}><summary>${u("dwT")}${(c.dw || []).length ? ` <span class="muted">· ${money(dwTotal(c))}</span>` : ""}</summary><p class="muted">${u("dwH")}</p><div style="overflow-x:auto"><table class="sum est"><tr><th>${u("paType")}</th><th>${u("desc")}</th><th>${u("qty")}</th><th>${u("rate")}</th><th>${u("amount")}</th><th></th></tr>${(c.dw || []).map((r, k) => `<tr><td><select data-dw="${k}" data-k="s">${["l", "e", "m"].map(y => opt(y, ptName(y), (r.s || "l") === y)).join("")}</select></td><td><input data-dw="${k}" data-k="d" value="${esc(r.d || "")}"></td><td><input inputmode="decimal" data-dw="${k}" data-k="q" value="${esc(r.q || "")}"></td><td><input inputmode="decimal" data-dw="${k}" data-k="r" value="${esc(r.r || "")}"></td><td>${money(num(r.q) * num(r.r))}</td><td><a data-dwdel="${k}">✕</a></td></tr>`).join("")}</table></div><div class="row"><button class="btn small sec" data-dwadd>${u("addRow")}</button><span class="sp"></span><b>${u("dwTot", money(dwTotal(c)))}</b></div></details>`;
    if (t.smaj) { h += `<div class="amts"><label>${u("cuPrev")}</label><input inputmode="decimal" data-n="prev" value="${esc(c.prev || "")}"><label>${u("cuTot")}</label><input value="${qty(num(c.prev) + num(c.qty))}" disabled><label>${u("siT")}</label><select data-x="si" style="margin:0">${opt("", u("siB"), !c.si)}${opt("s", u("siS"), c.si === "s")}${opt("i", u("siI"), c.si === "i")}</select></div>`;
      if (c.kind === "final") h += `<details class="fold2"><summary>${u("evT", TT.EV.length - evOpen(c), TT.EV.length)}</summary>${TT.EV.map((e, i) => `<div class="chk"><span class="sp">${tl(e)}</span><select data-ev="${i}" style="width:auto;margin:0">${opt("", "–", !(c.ev || {})[i])}${opt("ok", u("evOk"), (c.ev || {})[i] === "ok")}${opt("na", u("evNa"), (c.ev || {})[i] === "na")}</select></div>`).join("")}</details>`; }
    if (t.id === "var") { const st = ltState(c), p = c.pc || {}, r = perCalc(c);
      h += `<details class="fold2" ${(c.lt || []).length ? "open" : ""}><summary>${u("leT")}${st ? ` <span class="muted">· ${st}</span>` : ""}</summary>${(c.lt || []).map((x, k) => `<div class="row lt"><select data-lt="${k}" data-k="t">${opt("", "–", !x.t)}${TT.LT.map(([v, n]) => opt(v, tl(n), x.t === v)).join("")}</select><input data-lt="${k}" data-k="no" aria-label="${u("leNo")}" value="${esc(x.no || "")}"><input type="date" data-lt="${k}" data-k="date" value="${esc(x.date || "")}"><a data-ltdel="${k}">✕</a></div>`).join("")}<button class="btn small sec" data-ltadd>${u("leAdd")}</button>${st ? `<div class="muted">${u("leSt", st)}</div>` : ""}${num(c.claimed) && num(c.approved) ? `<div class="muted">${u("lePc", (100 * num(c.approved) / num(c.claimed)).toFixed(1))}</div>` : ""}</details>`;
      const I = (k, l) => `<label>${u(l)}</label><input inputmode="decimal" data-pc="${k}" value="${esc(p[k] || "")}">`;
      h += `<details class="fold2" ${(p.rows || []).length ? "open" : ""}><summary>${u("pcT")}</summary><p class="muted">${u("pcH")}</p><div class="amts">${I("m", "pcM")}${I("i0", "i0")}${I("f", "paF")}</div><label class="chk"><input type="checkbox" data-pck ${p.kb ? "checked" : ""}><span>${u("pcKb")}</span></label><div style="overflow-x:auto"><table class="sum est"><tr><th>${u("period")}</th><th>${u("pcMo")}</th><th>${u("ixV")}</th><th>${u("pcCo")}</th><th>${u("amount")}</th><th></th></tr>${(p.rows || []).map((x, k) => `<tr>${["p", "mo", "idx"].map(f => `<td><input ${f === "p" ? 'list="ixp"' : 'inputmode="decimal"'} data-pcr="${k}" data-k="${f}" value="${esc(x[f] || "")}">${f === "idx" && !num(x.idx) && ixVal(x.p, c.disc) ? `<div class="muted">= ${ixVal(x.p, c.disc)}</div>` : ""}</td>`).join("")}<td>${r ? r.rows[k].co.toFixed(4) : "–"}</td><td>${r ? two(r.rows[k].a) : "–"}</td><td><a data-pcdel="${k}">✕</a></td></tr>`).join("")}</table></div><datalist id="ixp">${(db.project.idx || []).map(x => `<option value="${esc(x.p || "")}">`).join("")}</datalist><button class="btn small sec" data-pcadd>${u("addRow")}</button>${r ? `<div class="next"><b>${u("pcTot", r.months, two(r.total))}</b>${r.miss ? `<div>${u("pcMiss", r.miss)}</div>` : ""}<div><button class="btn small sec" data-pcuse style="margin-top:6px">${u("paUse")}</button></div></div>` : ""}</details>`; }
    return h; }
  function extraHTML(c, s) {
    const t = s.t; let h = "";
    if (c.reqDocs && c.reqDocs.length) h += `<h4>${u("reqDocs")}</h4>` + c.reqDocs.map((d, k) =>
      `<label class="chk"><input type="checkbox" data-req="${k}" ${d.ok ? "checked" : ""}><span>${esc(d.t)} <span class="muted">(rev ${d.rev})</span></span></label>`).join("");
    if (t.disciplineField) h += `<label style="display:block;margin-top:8px">${u("discipline")}</label><select data-x="disc">${opt("", "—", !c.disc)}${allDiscs().map(d => opt(d, d, c.disc === d)).join("")}</select>`;
    if (t.woLink) h += `<label style="display:block;margin-top:8px">${u("wo")}</label><select data-x="wo">${opt("", u("woNone"))}${opt("?", u("woUnk"), c.wo === "?")}${cardsOf("wo").map(w => opt(w.id, w.title, c.wo === w.id)).join("")}</select>${c.wo === "?" ? `<div class="badge warn" style="margin-bottom:8px">${u("woFill")}</div>` : ""}`;
    if (t.workQC) h += `<div class="row" style="margin-top:8px"><div class="sp"><label>${u("wqc")}</label><select data-x="wqc">${opt("", u("wqcNone"), !wqcOf(c))}${opt("ok", u("wqcOk"), wqcOf(c) === "ok")}${opt("no", u("wqcNo"), wqcOf(c) === "no")}</select></div><div class="sp"><label>${u("wqcRef")}</label><input data-txt="wqcRef" value="${esc(c.wqcRef || (byId(c.linkedFrom) || {}).wqcRef || "")}"></div></div><div class="muted">${!c.wqc && wqcOf(c) ? u("wqcFrom") : u("wqcHint")}</div>`;
    if (t.id === "wo") { const li = woLinked(c);
      h += `<h4>${u("linkedItems")}</h4>` + (li.length ? li.map(x => `<div class="chk" data-go="${x.id}"><div class="sp">${ic(x.track)} ${esc(x.title)} <span class="muted">· ${esc(cardState(x).label)}</span></div></div>`).join("") : `<div class="muted" style="color:var(--r)">${u("notIncluded")}</div>`); }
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
        <label>${u("floorK")}</label><input inputmode="decimal" data-n="floorK" value="${esc(c.floorK ?? "")}"><label>${u("amount")}</label><input value="${money(smajAmt(c))}" disabled></div><div class="muted">${u("floorHint")}</div>`;
    }
    h += moreHTML(c, s);
    if (t.smaj || t.matQty) {
      h += `<div class="row"><div class="sp"><label>${u("material")}</label><select data-x="mat">${opt("", u("matNone"))}${db.mat.map(m => opt(m.id, m.name + (m.unit ? " (" + m.unit + ")" : ""), c.mat === m.id)).join("")}</select></div>` +
        (t.matQty ? `<div class="sp"><label>${u("qty")}</label><input inputmode="decimal" data-n="qty" value="${esc(c.qty || "")}"></div>` : "") + `</div>`;
    }
    if (t.estimate) { const rows = c.rows || [];
      h += `<h4>${u("items")}</h4><div style="overflow-x:auto"><table class="sum est"><tr>${t.tender ? `<th>${u("discipline")}</th>` : ""}<th>${u("desc")}</th><th>${u("unit")}</th><th>${u("qty")}</th><th>${u("rate")}</th><th>${u("amount")}</th><th></th></tr>` +
        rows.map((r, k) => `<tr>${t.tender ? `<td><select data-row="${k}" data-k="disc" style="min-width:110px">${opt("", "–", !r.disc)}${allDiscs().map(d => opt(d, d, r.disc === d)).join("")}</select></td>` : ""}<td><input data-row="${k}" data-k="d" value="${esc(r.d || "")}"></td><td><input data-row="${k}" data-k="u" value="${esc(r.u || "")}"></td><td><input inputmode="decimal" data-row="${k}" data-k="q" value="${esc(r.q || "")}"></td><td><input inputmode="decimal" data-row="${k}" data-k="r" value="${esc(r.r || "")}"></td><td>${money(num(r.q) * num(r.r))}</td><td><a data-rdel="${k}">✕</a></td></tr>`).join("") +
        `</table></div><div class="row"><button class="btn small sec" data-radd>${u("addRow")}</button><button class="btn small sec" data-rpaste>${u("ptIn")}</button><span class="sp"></span><b>${u("estTotal", money(estTotal(c)))}</b></div>`; }
    if (t.tender) h = tndTop(c) + h + tndEnd(c);
    if (t.adjust) { const a = c.adj || {}, r = adjCalc(c);
      h += `<details class="fold2" ${a.i0 || a.in || a.p ? "open" : ""}><summary>${u("adj")}</summary><div class="amts"><label>${u("period")}</label><input data-a="p" value="${esc(a.p || "")}">
        <label>${u("i0")}</label><input inputmode="decimal" data-a="i0" value="${esc(a.i0 || "")}"><label>${u("in")}</label><input inputmode="decimal" data-a="in" value="${esc(a.in || "")}">
        <label>${u("kCoef")} (${u("emptyIs", C.adjustK)})</label><input inputmode="decimal" data-a="k" value="${esc(a.k ?? "")}"></div><div class="muted">${u("adjFormula")}</div>${r ? `<div class="muted" dir="ltr" style="text-align:start"><bdi>${money(r.base)} × [ ( ${r.i1} − ${r.i0} ) ÷ ${r.i0} ] × ${r.k} = ${money(r.v)}</bdi></div>` : ""}` +
        (r ? `<div class="badge ${r.v >= 0 ? "" : "warn"}">${u("adjRes", money(r.v), r.v >= 0 ? u("adjDir") : u("adjInv"), money(r.total))}</div>${r.prov ? ` <div class="badge warn">${u("ixPv")}</div>` : ""}` : "") + `</details>`; }
    if (c.closed) h += `<div class="next" style="background:#eee;color:#333">${u(c.closed.type === "merged" ? "rmMerged" : "rmRemoved")}${c.closed.reason ? ": " + esc(c.closed.reason) : ""}${c.closed.to ? "<br>" + u("mergedInto", esc((byId(c.closed.to) || {}).title || "")) : ""}</div>`;
    return h;
  }
  let paOpen = "", paMore = new Set();
  function paRow(c, x, k, r) { const own = !x.s || x.s === "l" || x.s === "e", I = (f, l, t) => `<div><label>${u(l)}</label><input ${t ? "" : 'inputmode="decimal"'} data-pr="${k}" data-k="${f}" value="${esc(x[f] ?? "")}"${f === "per" ? ' list="ixs"' : ""}></div>`, b = r && r.qs[k].b;
    return `<div class="pxw"><div class="pxg"><div><label>${u("pxSrc")}</label><select data-pr="${k}" data-k="src">${opt("list", u("pxList"), (x.src || (own ? "list" : "inv")) === "list")}${opt("inv", u("pxInv"), (x.src || (own ? "list" : "inv")) === "inv")}</select></div>${I("per", "pxPer", 1)}${I("idx", "pxIdx")}${I("stg", "pxStg", 1)}</div><b>${u("pxB")}</b><div class="pxg">${I("bd", "pxD")}${I("bn", "pxN")}${I("bh", "pxH")}${I("bo", "pxO")}${I("nper", "pxP")}${I("rem", "qRem", 1)}</div>${b ? `<div class="muted">${u("pxCalc", two(b))}</div>` : ""}<datalist id="ixs">${(db.project.idx || []).map(t => `<option value="${esc(t.p || "")}">`).join("")}</datalist></div>`; }
  function paHTML(c) {
    const a = c.pa || {}, r = paCalc(c), P = (k, l, x) => `<label>${u(l)}</label><input ${x ? "" : `inputmode="decimal" `}data-p="${k}" value="${esc(a[k] ?? "")}">`;
      return `<details class="pa" ${paOpen === c.id ? "open" : ""}><summary><b>${u("pa")}</b>${r ? ` <span class="muted">· ${u("paUnit", two(r.price))}</span>` : ""}</summary><div class="muted">${u("paHint")}</div><div class="amts">${P("unit", "unit", 1)}${P("qty", "qty")}${P("i0", "i0")}${P("in", "paIn")}${P("f", "paF")}</div>
        <div style="overflow-x:auto"><table class="sum est"><tr><th>${u("paType")}</th><th>${u("desc")}</th><th>${u("qty")}</th><th>${u("paPct")}</th><th>${u("paEff")}</th><th>${u("rate")}</th><th>${u("amount")}</th><th></th></tr>` +
        (a.rows || []).map((x, k) => { const own = !x.s || x.s === "l" || x.s === "e", I = (f, w, txt) => `<td><input ${txt ? "" : `inputmode="decimal" `}style="min-width:${w}px" data-pr="${k}" data-k="${f}" value="${esc(x[f] ?? "")}">${f === "q" && r && !TT.has(x.q) && r.qs[k].b ? `<div class="muted"><bdi>= ${two(r.qs[k].b)}</bdi></div>` : ""}</td>`;
          return `<tr><td><select data-pr="${k}" data-k="s" style="margin:0;padding:4px;min-width:118px">${PT.map(y => opt(y, ptName(y), (x.s || "l") === y)).join("")}</select></td>${I("d", 130, 1)}${I("q", 58)}${I("p", 58)}${own ? I("e", 58) : "<td>–</td>"}${I("r", 70)}<td data-pamt="${k}">${two(r ? r.rows[k] : 0)}</td><td style="white-space:nowrap"><button class="btn small sec icb" data-pmore="${k}" aria-label="${u("pxMore")}" aria-expanded="${paMore.has(c.id + k)}">${ic("gear")}</button> <a data-pdel="${k}">✕</a></td></tr>${paMore.has(c.id + k) ? `<tr><td colspan="8" style="white-space:normal">${paRow(c, x, k, r)}</td></tr>` : ""}`; }).join("") +
        `</table></div><div class="row" style="flex-wrap:wrap">${PT.map(y => `<button class="btn small sec" data-padd="${y}">+ ${ptName(y)}</button>`).join("")}</div>` +
        `<div data-pares>${paRes(c)}</div>` +
        `<div class="amts">${P("cons", "paCons")}${P("sub", "paSub")}${[2, 3].map(n => `<label>${u("sbN", n)}</label><input inputmode="decimal" data-p="sub${n}" value="${esc(a["sub" + n] ?? "")}">`).join("")}${P("subIdx", "sbIdx")}${P("sent", "paSent", 1)}${P("got", "paGot", 1)}</div></details>`;
  }
  function paRes(c) { const a = c.pa || {}, r = paCalc(c); return (r ? `<div class="next" style="margin-top:8px"><b>${u("paUnit", two(r.price))}</b> · ${u("paFac", two(r.withF))}<div class="muted">${u("paSum", two(r.o.l), two(r.o.e), two(r.o.m), two(r.o.t))}</div>${num(a.qty) ? `<div>${u("paTot", two(r.total))}</div><button class="btn small sec" data-puse style="margin-top:6px">${u("paUse")}</button>` : ""}</div><div class="muted">${u("paRule", r.D.toFixed(4))}</div>${Object.keys(r.stg).length ? `<div class="muted">${u("pxStgs")}: ${Object.entries(r.stg).map(([n, v]) => `${esc(n)} <b>${two(v)}</b>`).join(" · ")}</div>` : ""}` + r.w.map(([q, x]) => `<div class="badge ${q}" style="display:block;margin-top:4px;white-space:normal">${x}</div>`).join("") : ""); }
  function bindExtra(root, c, s, id) {
    const re = () => { const m = $("#modal"), q = m && (m.querySelector(".sheet") || m), y = q ? q.scrollTop : 0; save(); render(); openCard(id); const m2 = $("#modal"), q2 = m2 && (m2.querySelector(".sheet") || m2); if (q2) q2.scrollTop = y; };
    const dec = v => v.replace(/[۰-۹]/g, x => "۰۱۲۳۴۵۶۷۸۹".indexOf(x)).replace(/٫/g, ".").replace(/[^\d.]/g, ""), PA = () => (c.pa = c.pa || { rows: [] });
    // numbers are updated in place, so the next field keeps the focus
    const upd = () => { save(); render(); const r = paCalc(c); root.querySelectorAll("[data-pamt]").forEach(d => { d.textContent = two(r ? r.rows[d.dataset.pamt] : 0); }); root.querySelector("[data-pares]").innerHTML = paRes(c); const m = root.querySelector("details.pa summary .muted"); if (m && r) m.textContent = "· " + u("paUnit", two(r.price)); use(); };
    root.querySelectorAll("[data-p]").forEach(b => b.onchange = () => { const k = b.dataset.p; b.value = PA()[k] = ["unit", "sent", "got"].includes(k) ? b.value.trim() : dec(b.value); upd(); });
    root.querySelectorAll("[data-pr]").forEach(b => b.onchange = () => { const k = b.dataset.k; if (!["s", "d", "src", "per", "stg", "rem"].includes(k)) b.value = dec(b.value); const pr = c.pa.rows[b.dataset.pr]; if (b.value === "" && !["s", "d", "q", "p", "e", "r"].includes(k)) delete pr[k]; else pr[k] = b.value; if (["s", "src", "bd", "bn", "bh", "bo", "nper"].includes(k)) re(); else upd(); });
    root.querySelectorAll("[data-pmore]").forEach(b => b.onclick = () => { const z = c.id + b.dataset.pmore; paMore.has(z) ? paMore.delete(z) : paMore.add(z); re(); });
    root.querySelectorAll("[data-pdel]").forEach(b => b.onclick = () => { c.pa.rows.splice(Number(b.dataset.pdel), 1); paMore.clear(); re(); });
    root.querySelectorAll("[data-padd]").forEach(b => b.onclick = () => { const a = PA(); (a.rows = a.rows || []).push({ s: b.dataset.padd }); a.rows.sort((x, y) => PT.indexOf(x.s || "l") - PT.indexOf(y.s || "l")); paMore.clear(); re(); });
    const use = () => { const pu = root.querySelector("[data-puse]"); if (pu) pu.onclick = () => { c.claimed = String(Math.round(paCalc(c).total * 100) / 100); log(c, u("claimedAmt") + ": " + two(num(c.claimed)) + " (" + u("pa") + ")"); re(); }; }; use();
    root.querySelectorAll("details.pa").forEach(b => b.ontoggle = () => { paOpen = b.open ? c.id : ""; });
    root.querySelectorAll("[data-req]").forEach(b => b.onchange = () => { c.reqDocs[b.dataset.req].ok = b.checked; save(); });
    root.querySelectorAll("[data-x]").forEach(b => b.onchange = () => { const k = b.dataset.x; c[k] = b.value; if (k === "kind" && b.value === "final") c.parent = "";
      log(c, k + ": " + (b.options[b.selectedIndex] || {}).text); if (k === "parent" && b.value && c.stage === "signed") { c.stage = "inipc"; c.stageDate = today(); delete c.with; } re(); });
    root.querySelectorAll("[data-txt]").forEach(b => b.onchange = () => { c[b.dataset.txt] = b.value.trim(); re(); });
    root.querySelectorAll("[data-n]").forEach(b => b.onchange = () => { c[b.dataset.n] = b.value.replace(/[^\d.]/g, ""); re(); });
    root.querySelectorAll("[data-a]").forEach(b => b.onchange = () => { (c.adj = c.adj || {})[b.dataset.a] = b.dataset.a === "p" ? b.value : b.value.replace(/[^\d.]/g, ""); re(); });
    root.querySelectorAll("[data-row]").forEach(b => b.onchange = () => { c.rows[b.dataset.row][b.dataset.k] = b.dataset.k === "q" || b.dataset.k === "r" ? b.value.replace(/[^\d.]/g, "") : b.value; re(); });
    root.querySelectorAll("[data-rdel]").forEach(b => b.onclick = () => { c.rows.splice(Number(b.dataset.rdel), 1); re(); });
    const lst = (attr, get, nums) => { root.querySelectorAll(`[data-${attr}]`).forEach(b => b.onchange = () => { const k = b.dataset.k, v = nums.includes(k) ? (b.value.trim() ? String(TT.num(b.value)) : "") : b.value.trim(); get()[b.dataset[attr]][k] = v; re(); }); root.querySelectorAll(`[data-${attr}del]`).forEach(b => b.onclick = () => { get().splice(Number(b.dataset[attr + "del"]), 1); re(); }); };
    lst("dw", () => c.dw, ["q", "r"]); lst("lt", () => c.lt, []); root.querySelectorAll("[data-pcr]").forEach(b => b.onchange = () => { c.pc.rows[b.dataset.pcr][b.dataset.k] = b.dataset.k === "p" ? b.value.trim() : b.value.trim() ? String(TT.num(b.value)) : ""; re(); }); root.querySelectorAll("[data-pcdel]").forEach(b => b.onclick = () => { c.pc.rows.splice(Number(b.dataset.pcdel), 1); re(); });
    const on = (a, f) => { const b = root.querySelector(`[data-${a}]`); if (b) b.onclick = f; }, PC = () => (c.pc = c.pc || { rows: [] });
    on("dwadd", () => { (c.dw = c.dw || []).push({ s: "l" }); re(); }); on("ltadd", () => { (c.lt = c.lt || []).push({ date: today() }); re(); }); on("pcadd", () => { const p = PC(); (p.rows = p.rows || []).push({}); re(); }); on("pcuse", () => { c.claimed = String(TT.r2(perCalc(c).total)); log(c, u("claimedAmt") + ": " + two(num(c.claimed)) + " (" + u("pcT") + ")"); re(); });
    root.querySelectorAll("[data-pc]").forEach(b => b.onchange = () => { PC()[b.dataset.pc] = b.value.trim() ? String(TT.num(b.value)) : ""; re(); }); const pk = root.querySelector("[data-pck]"); if (pk) pk.onchange = () => { PC().kb = pk.checked ? 1 : 0; re(); };
    root.querySelectorAll("[data-ev]").forEach(b => b.onchange = () => { const e = c.ev = c.ev || {}; if (b.value) e[b.dataset.ev] = b.value; else delete e[b.dataset.ev]; save(); const sm = b.closest("details").querySelector("summary"); sm.textContent = u("evT", TT.EV.length - evOpen(c), TT.EV.length); });
    root.querySelectorAll("[data-t]").forEach(b => b.onchange = () => { const k = b.dataset.t, v = b.inputMode === "decimal" ? (b.value.trim() ? String(TT.num(b.value)) : "") : b.value; if (v) c[k] = v; else delete c[k]; re(); });
    const tm = root.querySelector("[data-tmove]"); if (tm) tm.onclick = () => { if (tndMove(c)) re(); };
    const rp = root.querySelector("[data-rpaste]"); if (rp) rp.onclick = () => pasteSheet([...(c.track === "tnd" ? [{ k: "disc", names: U.discipline }] : []), { k: "d", names: U.desc }, { k: "u", names: U.unit }, { k: "q", names: [...U.qty, "Qty"], get: numIn }, { k: "r", names: [...U.rate, "Rate", "Price", "قیمت", "قیمت واحد"], get: numIn }], async X => { c.rows = (c.rows || []).concat(X); save(); setTimeout(() => openCard(id), 0); });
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
    sheet(`<div class="sh"><h3>${u("rmQ")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div>
      <label class="chk"><input type="radio" name="rt" value="removed" checked><span>${u("rmRemoved")}</span></label><label class="chk"><input type="radio" name="rt" value="merged"><span>${u("rmMerged")}</span></label>
      <label>${u("rmReason")}</label><textarea rows="2" data-r></textarea>
      <label>${u("rmInto")}</label><select data-to>${opt("", u("rmNone"))}${others.map(x => opt(x.id, x.title)).join("")}</select>
      <div class="row"><span class="sp"></span><button class="btn" data-ok>${u("rmSave")}</button></div>`, root => {
      root.querySelector("[data-ok]").onclick = () => { const type = root.querySelector("input[name=rt]:checked").value;
        c.closed = { type, reason: root.querySelector("[data-r]").value.trim(), to: root.querySelector("[data-to]").value, date: today() };
        log(c, u(type === "merged" ? "rmMerged" : "rmRemoved") + (c.closed.reason ? ": " + c.closed.reason : "")); save(); render(); openCard(c.id); }; });
  }
  function paText(c) { const r = paCalc(c); if (!r) return []; const a = c.pa, strip = x => x.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    return [`- ${u("pa")}: ${u("paUnit", two(r.price))}${a.unit ? " / " + a.unit : ""} (${u("paSum", two(r.o.l), two(r.o.e), two(r.o.m), two(r.o.t))})`, ...a.rows.map((x, k) => `  · ${ptName(x.s || "l")}: ${x.d || "–"} · ${r.qs[k].q || 0} × ${x.r || 0} → ${two(r.rows[k])}`), num(a.cons) ? `- ${u("paCons")}: ${two(num(a.cons))}` : "", ...r.w.map(x => "- ⚠ " + strip(x[1]))].filter(Boolean); }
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
    if (d > 0 && t.smaj && c.kind === "final" && c.stage === t.stages[0].id && evOpen(c) && !window.confirm(u("evAsk", evOpen(c)))) return;
    c.stage = t.stages[i].id; c.stageDate = today(); c.returned = false; delete c.with; log(c, "→ " + tr(t.stages[i].name)); save(); render(); openCard(c.id);
  }
  function copy(txt) {
    const done = () => toast(u("tCopied"));
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, () => fallback()); else fallback();
    function fallback() { const a = document.createElement("textarea"); a.value = txt; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); done(); } catch (e) { prompt(u("copyThis"), txt); } a.remove(); }
  }

  // ---------- new card ----------
  function nextRef(tid) { const L = cardsOf(tid).map(c => /^(.*?)(\d+)$/.exec((c.ref || "").trim())).filter(Boolean); if (!L.length) return ""; const p = L[L.length - 1][1], S = L.filter(m => m[1] === p), n = Math.max(...S.map(m => Number(m[2]))) + 1; return p + String(n).padStart(L[L.length - 1][2].length, "0"); }
  function newCard(tid) {
    const t = track(tid);
    let h = `<div class="sh"><h3>${u("newT", esc(tr(t.name)))}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div>
      <label>${u("title")}</label><input data-f="title">
      <label>${u("refOpt")}</label><input data-f="ref">${nextRef(tid) ? `<button class="btn small sec" data-nref style="margin:-6px 0 12px">${u("rfNext", `<bdi>${esc(nextRef(tid))}</bdi>`)}</button>` : ""}
      <label>${u("descOpt")}</label><textarea rows="2" data-f="desc"></textarea>
      <div class="row"><div class="sp"><label>${u("date")}</label><input type="date" data-f="date" value="${today()}"></div><div class="sp"><label>${u("locOpt")}</label><input data-f="loc"></div></div>
      <label>${u("filesOpt")}</label><input type="file" multiple data-f="files">`;
    if (t.disciplineField) h += `<div class="row"><div class="sp"><label>${u("discipline")}</label><select data-f="disc">${discs().length ? "" : opt("", "—", true)}${discs().map(d => opt(d, d)).join("")}${opt("+", u("qAddD"))}</select><input data-f="ndisc" hidden aria-label="${u("qDname")}"></div>
      <div class="sp"><label>${u("preparedBy")}</label><input data-f="resp" value="${esc(db.lastResp || "")}"></div></div>`;
    if (t.smaj) h += `<label>${u("kind")}</label><select data-f="kind">${opt("temp", u("kTemp"), true)}${opt("final", u("kFinal"))}</select>`;
    if (t.woLink) h += `<label>${u("wo")}</label><select data-f="wo">${opt("", u("woNone"))}${opt("?", u("woUnk"))}${cardsOf("wo").map(w => opt(w.id, w.title)).join("")}</select>`;
    if (t.askExtraWork) h += `<label class="chk"><input type="checkbox" data-f="extra"><span>${u("extraWork")}</span></label>`;
    h += `<div class="row" style="margin-top:10px"><span class="sp"></span><button class="btn" data-ok>${u("add")}</button></div><div class="muted" data-err style="color:var(--r)"></div>`;
    sheet(h, root => {
      const ds = root.querySelector("[data-f=disc]"); if (ds) ds.onchange = () => { const i = root.querySelector("[data-f=ndisc]"); i.hidden = ds.value !== "+"; if (!i.hidden) i.focus(); };
      const nr = root.querySelector("[data-nref]"); if (nr) nr.onclick = () => { root.querySelector("[data-f=ref]").value = nextRef(tid); };
      root.querySelector("[data-ok]").onclick = async () => {
        const g = k => root.querySelector(`[data-f="${k}"]`);
        const title = g("title").value.trim(); if (!title) { root.querySelector("[data-err]").textContent = u("needTitle"); return; }
        const c = mk(tid, title, g("ref").value.trim());
        c.desc = g("desc").value.trim(); c.date = g("date").value; c.loc = g("loc").value.trim();
        if (g("disc")) { c.disc = g("disc").value === "+" ? g("ndisc").value.trim() : g("disc").value; if (c.disc && !discs().includes(c.disc)) db.disciplines = [...discs(), c.disc]; c.resp = g("resp").value.trim(); db.lastResp = c.resp; }
        if (g("kind")) c.kind = g("kind").value;
        if (g("wo")) c.wo = g("wo").value;
        if (t.askExtraWork && g("extra").checked) {
          const v = mk("var", u("extraPrefix") + title, c.ref); v.linkedFrom = c.id; v.asbuiltPending = true; c.hasVariation = v.id; v.desc = c.desc; v.loc = c.loc; v.date = c.date;
          log(v, u("createdFromReport")); toast(u("varCreated"));
        }
        save(); const fl = g("files").files; if (fl.length) await addFiles(c, fl); closeSheet(); render(); if (tid === "var") { paOpen = c.id; openCard(c.id); } if (t.tender) openCard(c.id);
      };
    });
  }
  function mk(tid, title, ref) {
    const t = track(tid), c = { id: "c" + (db.seq++), track: tid, title, ref, stage: t.stages[0].id, stageDate: today(), checks: {}, hist: [] };
    log(c, u("created")); db.cards.push(c); return c;
  }

  // ---------- settings ----------
  function settings() {
    const h = `<div class="sh"><h3>${u("settings")}</h3><button class="xb" data-close aria-label="${u("close")}">${ic("x")}</button></div>
      <p class="muted">${u("dataNote")}</p>
      <div class="row"><button class="btn" data-exp>${u("dl")}</button><label class="btn sec" style="margin:0">${u("restore")}<input type="file" accept=".json" data-imp style="display:none"></label></div>
      <div class="row" style="margin-top:10px"><button class="btn sec" data-agent>${u("agBtn")}</button></div><p class="muted">${u("agNote")}</p>
      ${SY.html()}
      <label style="display:block;margin-top:14px">${u("language")}</label><select data-lang><option value="en" ${L === "en" ? "selected" : ""}>English</option><option value="fa" ${L === "fa" ? "selected" : ""}>فارسی</option></select>
      <p class="muted" style="margin-top:14px">Contract Compass v3.3 · by Omid Eghbali</p>`;
    sheet(h, root => {
      root.querySelector("[data-lang]").onchange = e => { setLang(e.target.value); settings(); };
      root.querySelector("[data-exp]").onclick = async () => {
        const out = JSON.parse(JSON.stringify(db)); out.fileData = {}; out.tables = RG;
        for (const c of db.cards.concat([db.project])) for (const f of c.files || []) { const b = await FS.get(f.id).catch(() => null); if (b) out.fileData[f.id] = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }); }
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: "application/json" }));
        a.download = "contract-compass-backup-" + today() + ".json"; a.click();
      };
      root.querySelector("[data-agent]").onclick = agentExport;
      const yc = root.querySelector("[data-syc]"), yx = root.querySelector("[data-syx]"); if (yc) yc.onclick = () => SY.pick(); if (yx) yx.onclick = () => SY.off();
      root.querySelector("[data-imp]").onchange = e => {
        const f = e.target.files[0]; if (!f) return; const r = new FileReader();
        r.onload = async () => { try { const d = JSON.parse(r.result); if (d.format === "contract-compass-agent") { toast(u("agNoRestore")); return; } if (!d.cards) throw 0; d.mat = d.mat || []; d.project = d.project || newProject(); keepDiscs(d); const fd = d.fileData || {}, tb = d.tables; delete d.fileData; delete d.tables; if (tb) for (const id of [...TT.list.map(x => x.id), "qrows"]) { RG[id] = tb[id] || []; await TS.save(id); }
          for (const k in fd) { const blob = await (await fetch(fd[k])).blob(); await FS.put(k, blob); } db = d; repDisc = db.repDisc || ""; L = db.lang || L; applyWords(); applyLang(); save(); closeSheet(); render(); toast(u("tRestored")); } catch (x) { toast(u("tBadBackup")); } };
        r.readAsText(f);
      };
    });
  }

  // ---------- sheet helpers ----------
  function need(root, sel, k) { const i = root.querySelector(sel); let m = root.querySelector("[data-need]"); if (!m) { m = document.createElement("div"); m.className = "tw"; m.dataset.need = ""; m.setAttribute("role", "alert"); i.after(m); } m.textContent = u(k); i.focus(); i.addEventListener("input", () => m.remove(), { once: true }); }
  function sheet(html, bind) {
    closeSheet(); const m = document.createElement("div"); m.className = "modal"; m.id = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); document.body.classList.add("lock");
    m.innerHTML = `<div class="sheet">${html}</div>`; document.body.appendChild(m);
    m.onclick = e => { if (e.target === m || e.target.closest("[data-close]")) closeSheet(); };
    bind(m); m.addEventListener("click", e => { if (!e.target.closest("[data-ok]")) return; let n = 0; const w = () => { if (!m.isConnected) { if (!document.querySelector(".toast")) toast(u("savedT")); } else if (n++ < 40) setTimeout(w, 50); }; setTimeout(w, 0); });
  }
  function closeSheet() { const m = $("#modal"); if (m) m.remove(); document.body.classList.remove("lock"); }

  // ---------- events ----------
  document.addEventListener("click", e => {
    if (e.target.closest(".modal")) return;
    if (trackClick(e)) return;
    if (e.target.closest("[data-menu]")) { menuSheet(); return; } if (e.target.closest("[data-new]")) { newCard(view); return; } { const y = e.target.closest("[data-ya]"); if (y) { db.project.adj = y.dataset.ya; save(); render(); if (y.dataset.ya === "y") $("[data-plset]").click(); return; } }
    const v = e.target.closest("[data-v]"); const o = e.target.closest("[data-open]");
    if (o) { openCard(o.dataset.open); return; }
    if (v) { view = v.dataset.v; render(); window.scrollTo(0, 0); }
  });
  document.addEventListener("input", e => { if (e.target.matches("[data-tq],[data-qq]")) { const a = e.target.matches("[data-qq]") ? "[data-qq]" : "[data-tq]"; (a === "[data-qq]" ? QF : TF).q = e.target.value; clearTimeout(qT); qT = setTimeout(() => { if (!$(a)) return; const p = $(a).selectionStart; render(); const i = $(a); i.focus(); i.setSelectionRange(p, p); }, 250); } });
  document.addEventListener("change", e => { if (e.target.matches("[data-tg]")) { TF.g = e.target.value; render(); } if (e.target.matches("[data-acc]")) { const v = e.target.value.trim() ? String(TT.num(e.target.value)) : ""; if (e.target.dataset.acc === "acc") db.subAcc = v; else (db.project.terms = db.project.terms || {}).ohp = v; save(); render(); } if (e.target.matches("[data-tbad]")) { TF.bad = e.target.checked; render(); } if (e.target.matches("[data-qbad]")) { QF.bad = e.target.checked; render(); } if (e.target.matches("[data-ff]")) { const f = flt(view); f[e.target.dataset.ff] = e.target.value; f.n = PAGE; listOnly(); } });
  document.addEventListener("input", e => { if (e.target.matches("[data-q]")) { const f = flt(view); f.q = e.target.value; f.n = PAGE; clearTimeout(qT); qT = setTimeout(listOnly, 150); } });
  document.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.fold; if (k) homeOpen[k] = e.target.open; }, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#modal")) closeSheet(); if ((e.key === "Enter" || e.key === " ") && e.target.matches("[role=button]")) { e.preventDefault(); e.target.click(); } });
  window.addEventListener("popstate", e => { const st = e.state; if (document.querySelector(".modal")) { closeSheet(); document.querySelectorAll(".modal").forEach(x => x.remove()); history.pushState({ cc: "", view, QI, TB }, ""); render(); return; } if (!st || !st.cc) return; view = st.view; QI = st.QI; TB = st.TB; render(); window.scrollTo(0, 0); });
  $("#fab").onclick = () => view === "mat" ? newMat() : newCard(view);
  $("#setBtn").innerHTML = ic("gear");
  $("#setBtn").onclick = settings;
  function setLang(l) { L = l; db.lang = l; save(); applyLang(); render(); }
  const lb = $("#langBtn"); if (lb) lb.onclick = () => { closeSheet(); setLang(L === "fa" ? "en" : "fa"); };
  keepDiscs(db); applyWords(); applyLang();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  render();
  TS.load(); if (db.cards.length && !db.v3) (async () => { try { const old = localStorage.getItem(KEY), d = await TS.db(); await new Promise((ok, no) => { const t = d.transaction("t", "readwrite"); t.objectStore("t").put({ date: today(), data: old }, "backup_before_v3"); t.oncomplete = ok; t.onerror = no; }); db.v3 = 1; save(); } catch (e) {} })();
  SY.start();
})();
