// =====================================================================
// Contract Compass – CONFIG
// Edit this file to add / change tracks, stages, checklists and AI prompts.
// Each text has a Persian (fa) and English (en) version.
// {title} in a prompt is replaced with the card title.
// =====================================================================
window.CC_CONFIG = {
  staleDays: 10, // a card waiting longer than this in one stage gets a warning
  owners: { us: "Us", site: "Site engineer", sub: "Subcontractor", consultant: "Consultant", pm: "Project manager", client: "Client", done: "Done" },

  tracks: [
    // ------------------------------------------------------------------
    {
      id: "tnd",
      okFrom: "result",
      name: { fa: "مناقصه", en: "Tenders" },
      hint: { fa: "دعوت‌نامه ← تصمیم ← اسناد ← قیمت ← ارسال ← مذاکره ← نتیجه", en: "Invitation → decision → documents → price → submission → negotiation → result" },
      canRemove: true, estimate: true, tender: true,
      stages: [
        { id: "invited", owner: "us", name: { fa: "دعوت‌نامه رسید", en: "Invitation received" }, next: { fa: "دعوت‌نامه را بخوان و مهلت ارسال را وارد کن.", en: "Read the invitation and enter the deadline." }, checklist: [{ fa: "اسناد مناقصه دریافت شد", en: "Tender documents received" }, { fa: "مهلت و محل ارسال", en: "Deadline and place of submission" }, { fa: "نوع قرارداد", en: "Contract form" }, { fa: "ضمانت‌نامه لازم است؟", en: "Bid security needed?" }] },
        { id: "decide", owner: "pm", name: { fa: "شرکت کنیم یا نه؟", en: "Take part or not?" }, next: { fa: "تصمیم را بگیر: شرکت می‌کنیم یا نه.", en: "Get the decision: take part or decline." }, checklist: [{ fa: "کار به ما می‌خورد", en: "Scope fits us" }, { fa: "نیرو و زمان داریم", en: "Capacity and time" }, { fa: "ریسک‌های اصلی قرارداد", en: "Main contract risks" }] },
        { id: "docs", owner: "us", name: { fa: "اسناد و سؤال‌ها", en: "Documents and questions" }, next: { fa: "اسناد را بررسی کن، سایت را ببین و سؤال‌ها را به‌موقع بفرست.", en: "Study the documents, visit the site and send the questions in time." }, checklist: [{ fa: "همه‌ی نقشه‌ها و مشخصات", en: "All drawings and specifications" }, { fa: "بازدید از سایت", en: "Site visit" }, { fa: "سؤال‌ها ارسال شد", en: "Questions sent" }, { fa: "جواب‌ها و الحاقیه‌ها رسید", en: "Answers and addenda received" }] },
        { id: "price", owner: "us", name: { fa: "متره و قیمت", en: "Take-off and price" }, next: { fa: "مقدارها و قیمت‌ها را کامل کن و بده چک کنند.", en: "Finish the quantities and rates, then have them checked." }, checklist: [{ fa: "مقدارها چک شد", en: "Quantities checked" }, { fa: "قیمت پیمانکار جزء و تأمین‌کننده", en: "Subcontractor and supplier prices" }, { fa: "هزینه‌ی تجهیز و بالاسری", en: "Site overheads" }, { fa: "ریسک، بالاسری و سود", en: "Risk, overhead and profit" }, { fa: "نفر دوم قیمت را چک کرد", en: "Second person checked the price" }] },
        { id: "sent", owner: "client", name: { fa: "ارسال شد", en: "Submitted" }, next: { fa: "بازگشایی پیشنهادها را پیگیری کن.", en: "Follow up the opening of the tenders." }, checklist: [{ fa: "فرم پیشنهاد امضا شد", en: "Tender form signed" }, { fa: "جدول قیمت", en: "Price schedule" }, { fa: "ضمانت‌نامه", en: "Bid security" }, { fa: "مدارک شرکت", en: "Company documents" }, { fa: "رسید ارسال به‌موقع", en: "Proof of submission in time" }] },
        { id: "nego", owner: "client", name: { fa: "توضیح و مذاکره", en: "Clarification and negotiation" }, next: { fa: "به سؤال‌ها جواب بده و هر توافقی را بنویس.", en: "Answer the questions and write down every agreed change." }, checklist: [{ fa: "جواب‌های کتبی", en: "Written answers" }, { fa: "تغییرهای توافق‌شده در قیمت", en: "Agreed changes in the price" }] },
        { id: "result", owner: "done", name: { fa: "نتیجه", en: "Result" }, next: { fa: "تمام. اگر برنده شدیم، مقدارها را به پروژه ببر.", en: "Done. If won, move the quantities to the project." }, checklist: [{ fa: "نامه‌ی نتیجه", en: "Result letter" }] }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "wo",
      okFrom: "measured", // from this stage on, an item counts as "approved" in the management report
      icon: "📋",
      name: { fa: "دستور کار", en: "Work orders" },
      hint: { fa: "دستور کار ← صورت‌جلسه اجرایی ← صورت‌مجلس", en: "Work order → site work report → measurement record" },
      disciplineField: true, canRemove: true,
      stages: [
        { id: "issued", owner: "site", name: { fa: "ابلاغ‌شده", en: "Issued" },
          next: { fa: "کار را اجرا کن و صورت‌جلسه اجرایی آن را بزن.", en: "Carry out the work and prepare its site work report." },
          checklist: [
            { fa: "شماره و تاریخ دستور کار", en: "Work order number and date" },
            { fa: "صادرکننده (مشاور / کارفرما)", en: "Issued by (consultant / client)" },
            { fa: "شرح کار و محل", en: "Work description and location" } ] },
        { id: "executing", owner: "site", name: { fa: "در حال اجرا", en: "In progress" },
          next: { fa: "صورت‌جلسه اجرایی را بزن و به این دستور کار لینک کن.", en: "Prepare the site work report and link it to this work order." }, checklist: [] },
        { id: "reported", owner: "us", name: { fa: "صورت‌جلسه شد", en: "Site report done" },
          next: { fa: "صورت‌مجلس آن را بزن.", en: "Prepare the measurement record." }, checklist: [] },
        { id: "measured", owner: "done", name: { fa: "داخل صورت‌مجلس", en: "In measurement record" },
          next: { fa: "تمام.", en: "Done." }, checklist: [] }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "prm",
      okFrom: "ok", // from this stage on, an item counts as "approved" in the management report
      icon: "✅",
      name: { fa: "پرمیت‌ها (مجوز شروع مرحله)", en: "Permits / inspection requests" },
      hint: { fa: "درخواست بازدید ← جواب ناظر ← شروع کار", en: "Inspection request → supervisor's answer → work starts" },
      disciplineField: true, canRemove: true, permit: true,
      stages: [
        { id: "draft", owner: "us", name: { fa: "آماده‌ی درخواست", en: "Ready to request" },
          next: { fa: "کنترل داخلی را انجام بده و درخواست بازدید را بفرست.", en: "Finish the internal check and send the inspection request." },
          checklist: [ { fa: "کنترل داخلی انجام شد", en: "Internal check done" }, { fa: "مطابق آخرین نقشه", en: "According to the latest drawing" } ] },
        { id: "asked", owner: "consultant", canReturn: true, name: { fa: "در انتظار جواب ناظر", en: "Waiting for the supervisor" },
          next: { fa: "جواب ناظر را پیگیری کن. قبل از جواب، کار را شروع نکن.", en: "Follow up the supervisor. Do not start the work before the answer." },
          checklist: [ { fa: "بازدید انجام شد", en: "Inspection done" }, { fa: "پرمیت امضاشده پیوست شد", en: "Signed permit attached" } ] },
        { id: "ok", owner: "done", name: { fa: "تأیید شد", en: "Approved" },
          next: { fa: "تمام. کار می‌تواند شروع شود. این پرمیت مدرک صورت‌مجلس است.", en: "Done. The work can start. This permit is evidence for the measurement record." }, checklist: [] }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "exec",
      okFrom: "signed", // from this stage on, an item counts as "approved" in the management report
      icon: "📝",
      name: { fa: "صورت‌جلسه اجرایی", en: "Site work reports" },
      hint: { fa: "صورت‌جلسه‌ای که مهندس اجرا می‌آورد ← صورت‌مجلس", en: "Report from the site engineer → measurement record" },
      askExtraWork: true, disciplineField: true, canRemove: true, woLink: true, makeSmaj: true, workQC: true,
      stages: [
        { id: "onsite", owner: "site", name: { fa: "در اجرا", en: "With site engineer" },
          next: { fa: "مهندس اجرا صورت‌جلسه را تکمیل و امضای مشاور را بگیرد.", en: "The site engineer completes the report and gets the consultant's signature." },
          checklist: [
            { fa: "شماره و تاریخ صورت‌جلسه", en: "Report number and date" },
            { fa: "شرح کار و محل اجرا", en: "Work description and location" },
            { fa: "نیروی انسانی (نفر-ساعت)", en: "Labour (man-hours)" },
            { fa: "ماشین‌آلات (ساعت)", en: "Equipment (hours)" },
            { fa: "مصالح مصرفی", en: "Materials used" },
            { fa: "کروکی / نقشه پیوست", en: "Sketch / drawing attached" } ] },
        { id: "signed", owner: "us", name: { fa: "امضاشده، تحویل ما", en: "Signed – received by us" },
          next: { fa: "امضاها را چک کن و از روی آن صورت‌مجلس بزن.", en: "Check the signatures and prepare the measurement record." },
          checklist: [
            { fa: "امضای پیمانکار", en: "Contractor signature" },
            { fa: "امضای مشاور / ناظر", en: "Consultant / supervisor signature" },
            { fa: "امضای مدیر طرح (اگر لازم است)", en: "Project manager signature (if required)" },
            { fa: "کار خارج از نقشه بررسی شد", en: "Checked for work outside the drawings" },
            { fa: "گزارش QC بعد از اجرا (پیوست)", en: "QC report after execution (attached)" } ] },
        { id: "measured", owner: "us", name: { fa: "صورت‌مجلس زده شد", en: "Measurement record prepared" },
          next: { fa: "صورت‌مجلس را به صورت‌وضعیت این دوره اضافه کن.", en: "Add the record to this period's payment application." },
          checklist: [
            { fa: "شماره‌ی صورت‌مجلس + شماره‌ی قبلی", en: "Record number + previous record number" },
            { fa: "مقدار قبلی / این دوره / تجمعی", en: "Previous / this period / cumulative quantity" },
            { fa: "ردیف فهرست‌بها یا قیمت جدید", en: "Price-list item or new rate" },
            { fa: "ریزمتره پیوست", en: "Detailed take-off attached" },
            { fa: "نقشه‌های اجرایی پیوست", en: "Execution drawings attached" },
            { fa: "امضای طرفین صورت‌مجلس", en: "Record signed by the parties" } ],
          prompt: { fa: "از صورت‌جلسه‌ی اجرایی «{title}» صورت‌مجلس بساز.", en: "From the attached site work report \"{title}\", prepare a measurement record table: item no., description, unit, previous quantity, this period, cumulative, price-list item or new rate. Flag any work that is not in the drawings or the price list." } },
        { id: "inipc", owner: "done", name: { fa: "داخل صورت‌وضعیت", en: "In payment application" },
          next: { fa: "تمام.", en: "Done. Follow the payment in the payment applications track." }, checklist: [] }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "smaj",
      okFrom: "signed", // from this stage on, an item counts as "approved" in the management report
      icon: "📐",
      name: { fa: "صورت‌مجلس", en: "Measurement records" },
      hint: { fa: "موقت ← قطعی ← صورت‌وضعیت", en: "Temporary → final → payment application" },
      disciplineField: true, canRemove: true, woLink: true, smaj: true, workQC: true,
      stages: [
        { id: "draft", owner: "us", name: { fa: "در دست تهیه", en: "In preparation" },
          next: { fa: "ریزمتره و نقشه را کامل کن و برای امضا بفرست.", en: "Complete the take-off and drawings, then send for signature." },
          checklist: [
            { fa: "ریزمتره", en: "Detailed take-off" },
            { fa: "نقشه اجرایی / ازبیلت", en: "Execution / as-built drawing" },
            { fa: "ردیف فهرست‌بها یا قیمت جدید", en: "Price-list item or new rate" },
            { fa: "گزارش QC بعد از اجرا (پیوست)", en: "QC report after execution (attached)" } ],
          prompt: { fa: "برای صورت‌مجلس «{title}» جدول متره بساز: ردیف، شرح، واحد، مقدار قبلی، این دوره، تجمعی، ردیف فهرست‌بها.", en: "For the measurement record \"{title}\" build a take-off table: item, description, unit, previous, this period, cumulative, price-list item." } },
        { id: "signing", owner: "consultant", name: { fa: "در دست امضا", en: "Out for signature" },
          next: { fa: "امضای مشاور و پیمانکار را بگیر.", en: "Get the consultant's and contractor's signatures." },
          checklist: [
            { fa: "امضای پیمانکار", en: "Contractor signature" },
            { fa: "امضای مشاور", en: "Consultant signature" } ] },
        { id: "signed", owner: "us", name: { fa: "امضاشده", en: "Signed" },
          next: { fa: "موقت: در یک صورت‌مجلس قطعی قرار بده. قطعی: به صورت‌وضعیت اضافه کن.", en: "Temporary: put it into a final record. Final: add it to the payment application." }, checklist: [] },
        { id: "inipc", owner: "done", name: { fa: "داخل صورت‌وضعیت / قطعی", en: "In payment app / final record" },
          next: { fa: "تمام.", en: "Done." }, checklist: [] }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "mos",
      okFrom: "claimed", // from this stage on, an item counts as "approved" in the management report
      icon: "📦",
      name: { fa: "ورود کالا / مصالح پای کار", en: "Materials on site" },
      hint: { fa: "کالا رسید ← زود ادعایش کن", en: "Item delivered → claim it early" },
      disciplineField: true, canRemove: false,
      matQty: true, // material + quantity → feeds the material balance
      stages: [
        { id: "delivered", owner: "us", name: { fa: "رسید به سایت", en: "Delivered" },
          next: { fa: "رسید انبار و فاکتور تأییدشده را بگیر.", en: "Get the warehouse receipt and the approved invoice." },
          checklist: [
            { fa: "شرح کالا و مقدار", en: "Item and quantity" },
            { fa: "تاریخ ورود", en: "Delivery date" } ] },
        { id: "docs", owner: "us", name: { fa: "مدارک ورود", en: "Delivery documents" },
          next: { fa: "بازرسی/QC کالا را بگیر.", en: "Get the inspection / QC record." },
          checklist: [
            { fa: "رسید انبار", en: "Warehouse receipt" },
            { fa: "فاکتور تأییدشده", en: "Approved invoice" },
            { fa: "بارنامه / packing list", en: "Delivery note / packing list" } ] },
        { id: "qc", owner: "consultant", name: { fa: "بازرسی QC", en: "QC inspection" },
          next: { fa: "ادعای مصالح پای کار را آماده کن.", en: "Prepare the materials-on-site claim." },
          checklist: [
            { fa: "گزارش بازرسی (MIR)", en: "Material inspection report (MIR)" },
            { fa: "تأیید ناظر", en: "Supervisor approval" } ] },
        { id: "claimed", owner: "us", name: { fa: "ادعای مصالح پای کار", en: "Claim prepared" },
          next: { fa: "به صورت‌وضعیت این ماه اضافه کن.", en: "Add it to this month's payment application." },
          checklist: [
            { fa: "مبلغ ادعا با ضریب قرارداد", en: "Claim amount with contract factor" } ],
          prompt: { fa: "برای کالای «{title}» یک جدول ادعای مصالح پای کار بساز: شرح، مقدار، فاکتور، ضریب قرارداد، مبلغ ادعا. مدارک لازم را هم فهرست کن.",
                    en: "For the item \"{title}\" build a materials-on-site claim table: description, quantity, invoice value, contract factor, claim amount. Also list the supporting documents needed." } },
        { id: "inipc", owner: "done", name: { fa: "داخل صورت‌وضعیت", en: "In payment application" },
          next: { fa: "تمام.", en: "Done." }, checklist: [] }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "var",
      okFrom: "notified", // from this stage on, an item counts as "approved" in the management report
      icon: "💰",
      name: { fa: "قیمت جدید / کار اضافه", en: "New rates / variations" },
      hint: { fa: "از تهیه تا ابلاغ کارفرما", en: "From draft to client notification" },
      amounts: true, adjust: true, canRemove: true, woLink: true,
      disciplineField: true, // asks discipline + responsible person
      stages: [
        { id: "draft", owner: "us", name: { fa: "در دست تهیه", en: "In preparation" },
          next: { fa: "مدارک و آنالیز قیمت را کامل کن و برای مشاور بفرست.", en: "Complete the evidence and rate analysis, then submit to the consultant." },
          checklist: [
            { fa: "شرح کار اضافه / قیمت جدید", en: "Description of the new item / extra work" },
            { fa: "بند قرارداد و اعلام به‌موقع", en: "Contract clause and notice checked" },
            { fa: "صورت‌جلسه اجرایی امضاشده", en: "Signed site work report" },
            { fa: "نقشه / کروکی و مقادیر", en: "Drawing / sketch and quantities" },
            { fa: "آنالیز قیمت (فایل پیوست)", en: "Rate analysis (attached file)" },
            { fa: "فاکتورهای تأمین‌کننده", en: "Supplier invoices" },
            { fa: "دستور کار", en: "Work order" },
            { fa: "کنترل داخلی", en: "Internal check" } ],
          prompt: { fa: "برای قیمت جدید «{title}» کمک کن آنالیز قیمت را آماده کنم. فاکتورها و مقادیر را می‌دهم.",
                    en: "Help me prepare the rate analysis for the new item \"{title}\". I will provide the supplier invoices and quantities." } },
        { id: "submitted", owner: "consultant", canReturn: true, name: { fa: "ارسال‌شده", en: "Submitted" },
          next: { fa: "پاسخ مشاور را پیگیری کن. اگر با نظر برگشت، «برگشت با نظر» را بزن.", en: "Follow up the consultant. If it comes back with comments, press “Returned”." },
          checklist: [
            { fa: "نامه‌ی پوشش", en: "Cover letter" },
            { fa: "شماره و تاریخ ارسال", en: "Transmittal number and date" } ],
          prompt: { fa: "یک نامه‌ی پوشش رسمی و کوتاه برای ارسال قیمت جدید «{title}» به مشاور بنویس.",
                    en: "Write a short formal cover letter submitting the new rate \"{title}\" to the consultant, with a list of attachments." },
          returnPrompt: { fa: "مشاور این نظرات را روی «{title}» داده است. کمک کن پاسخ مستدل بنویسم.",
                    en: "The consultant returned \"{title}\" with these comments. Help me write a reasoned reply and the revised calculation." } },
        { id: "siteok", owner: "pm", name: { fa: "تأیید در سایت", en: "Approved on site" },
          next: { fa: "امضاها را کامل کن و برای ابلاغ به کارفرما برسان.", en: "Complete the signatures and send for client notification." },
          checklist: [
            { fa: "امضای پیمانکار", en: "Contractor signature" },
            { fa: "امضای مشاور", en: "Consultant signature" },
            { fa: "امضای مدیر طرح (MC)", en: "Project manager (MC) signature" },
            { fa: "امضای کارفرما", en: "Client signature" } ] },
        { id: "awaiting", owner: "client", name: { fa: "در انتظار ابلاغ", en: "Awaiting notification" },
          next: { fa: "ابلاغ کتبی کارفرما را پیگیری کن.", en: "Follow up the client's written notification." },
          checklist: [] },
        { id: "notified", owner: "done", name: { fa: "ابلاغ‌شده", en: "Notified by client" },
          next: { fa: "تمام. در صورت‌وضعیت بعدی ادعایش کن.", en: "Done. Claim it in the next payment application." },
          checklist: [ { fa: "نامه‌ی ابلاغ پیوست شد", en: "Notification letter attached" } ] }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "ipc",
      okFrom: "paid", // from this stage on, an item counts as "approved" in the management report
      icon: "🧾",
      name: { fa: "صورت‌وضعیت و پرداخت", en: "Payment applications" },
      hint: { fa: "ادعا ← مشاور ← مدیر طرح ← کارفرما ← پرداخت", en: "Claimed → consultant → project manager → client → paid" },
      ipc: true,
      stages: [
        { id: "draft", owner: "us", name: { fa: "در دست تهیه", en: "In preparation" },
          next: { fa: "صورت‌مجلس‌ها، مصالح پای کار و قیمت‌های جدید ابلاغ‌شده را جمع کن.", en: "Collect the measurement records, materials on site and notified new rates." },
          checklist: [
            { fa: "صورت‌مجلس‌های این دوره", en: "This period's measurement records" },
            { fa: "مصالح پای کار", en: "Materials on site" },
            { fa: "قیمت‌های جدید ابلاغ‌شده", en: "Notified new rates" },
            { fa: "اقلام فاکتوری", en: "Invoiced items" },
            { fa: "آیتم‌های کسرشده‌ی دوره‌ی قبل", en: "Items reduced last period (re-claim)" } ] },
        { id: "support", owner: "us", name: { fa: "مدارک پشتیبان", en: "Supporting documents" },
          next: { fa: "صورت‌وضعیت (خروجی نرم‌افزار) را پیوست و ارسال کن.", en: "Attach the payment application (software output) and submit." },
          checklist: [
            { fa: "خروجی PDF صورت‌وضعیت", en: "Payment application PDF" },
            { fa: "نقشه‌های ازبیلت", en: "As-built drawings" },
            { fa: "گزارش‌های QC (ورود کالا + بعد از اجرا)", en: "QC records (materials + executed work)" },
            { fa: "رسیدها و فاکتورها", en: "Receipts and invoices" } ] },
        { id: "consultant", owner: "consultant", name: { fa: "بررسی مشاور", en: "Consultant review" },
          next: { fa: "مبلغ تأییدشده‌ی مشاور را ثبت کن.", en: "Record the consultant's certified amount." },
          checklist: [ { fa: "نامه‌ی ارسال", en: "Transmittal letter" } ] },
        { id: "pm", owner: "pm", name: { fa: "بررسی مدیر طرح", en: "Project manager review" },
          next: { fa: "مبلغ تأییدشده‌ی مدیر طرح را ثبت کن.", en: "Record the project manager's amount." }, checklist: [] },
        { id: "client", owner: "client", name: { fa: "تأیید کارفرما", en: "Client approval" },
          next: { fa: "مبلغ کارفرما را ثبت و پرداخت را پیگیری کن.", en: "Record the client's amount and follow up the payment." },
          checklist: [ { fa: "آیتم‌های کسرشده مشخص شد", en: "Reduced items identified" } ],
          prompt: { fa: "اختلاف ادعا و تأیید را ردیف‌به‌ردیف جدول کن.", en: "Compare our claim with the approved amounts in the attached payment application, item by item. Tabulate the reductions and tell me which items to re-claim next period and what evidence is needed." } },
        { id: "paid", owner: "done", name: { fa: "پرداخت‌شده", en: "Paid" },
          next: { fa: "تمام.", en: "Done." }, checklist: [ { fa: "تاریخ و مبلغ پرداخت", en: "Payment date and amount" } ] }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "est",
      okFrom: "agreed", // from this stage on, an item counts as "approved" in the management report
      icon: "🧮",
      name: { fa: "قیمت کار پیمانکار جزء", en: "Subcontractor prices" },
      hint: { fa: "حجم کار، آیتم‌ها و قیمت برای پیمانکار جزء", en: "Scope, items and price for a subcontract" },
      disciplineField: true, canRemove: true, estimate: true, adjust: true,
      stages: [
        { id: "draft", owner: "us", name: { fa: "در دست تهیه", en: "In preparation" },
          next: { fa: "آیتم‌ها، مقادیر و قیمت‌ها را وارد کن.", en: "Enter the items, quantities and rates." },
          checklist: [
            { fa: "محدوده کار (Scope)", en: "Scope of work" },
            { fa: "نقشه و مقادیر", en: "Drawings and quantities" },
            { fa: "ردیف‌های فهرست‌بها", en: "Price-list items" },
            { fa: "دوره تعدیل مشخص شد", en: "Adjustment period selected" } ],
          prompt: { fa: "برای قیمت کار پیمانکار جزء «{title}» جدول آیتم‌ها را بررسی کن و قیمت‌ها و ریسک‌ها را بگو.", en: "Review the item table of the subcontractor price \"{title}\" and comment on the rates and risks." } },
        { id: "review", owner: "pm", name: { fa: "بررسی داخلی", en: "Internal review" },
          next: { fa: "تأیید مدیر پروژه را بگیر.", en: "Get the project manager's approval." }, checklist: [] },
        { id: "agreed", owner: "done", name: { fa: "توافق‌شده", en: "Agreed" },
          next: { fa: "تمام.", en: "Done." }, checklist: [] }
      ]
    },
    // ------------------------------------------------------------------
    {
      id: "dly",
      okFrom: "closed", // from this stage on, an item counts as "approved" in the management report
      icon: "⏳",
      name: { fa: "تأخیرها و لایحه‌ی تأخیرات", en: "Delays / extension of time" },
      hint: { fa: "ثبت تأخیر ← نامه‌ی اعلام ← لایحه ← تصمیم کارفرما", en: "Delay recorded → notice → claim → client's decision" },
      disciplineField: true, canRemove: true, delay: true, amounts: true,
      stages: [
        { id: "rec", owner: "us", name: { fa: "ثبت شد", en: "Recorded" },
          next: { fa: "در مهلت قرارداد، نامه‌ی اعلام را بفرست.", en: "Send the notice within the time in the contract." },
          checklist: [ { fa: "علت و تاریخ شروع", en: "Cause and start date" }, { fa: "مدارک (نامه، گزارش، پرمیت، عکس)", en: "Evidence (letters, reports, permits, photos)" } ] },
        { id: "notice", owner: "us", name: { fa: "نامه‌ی اعلام فرستاده شد", en: "Notice sent" },
          next: { fa: "تاریخ پایان و اثر روی برنامه را وارد کن و لایحه را بفرست.", en: "Enter the end date and the effect on the schedule, then send the claim." },
          checklist: [ { fa: "شماره و تاریخ نامه", en: "Letter number and date" }, { fa: "نظر کنترل پروژه", en: "Opinion of project control" } ] },
        { id: "claim", owner: "consultant", canReturn: true, name: { fa: "لایحه در دست بررسی", en: "Claim under review" },
          next: { fa: "جواب مشاور را پیگیری کن.", en: "Follow up the consultant's answer." }, checklist: [ { fa: "لایحه و پیوست‌ها ارسال شد", en: "Claim and attachments sent" } ] },
        { id: "dec", owner: "client", name: { fa: "در انتظار تصمیم کارفرما", en: "Waiting for the client's decision" },
          next: { fa: "تصمیم کارفرما را پیگیری کن و روز و مبلغ تأییدشده را وارد کن.", en: "Follow up the client's decision and enter the approved days and amount." }, checklist: [] },
        { id: "closed", owner: "done", name: { fa: "تعیین تکلیف شد", en: "Settled" }, next: { fa: "تمام.", en: "Done." }, checklist: [] }
      ]
    }
  ],
  // Price adjustment: default coefficient (e.g. 0.95). Change if your contract uses another value.
  adjustK: 0.95
};
