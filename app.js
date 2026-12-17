// Contract Compass – app logic. Content lives in config.js.
(function () {
  const C = window.CC_CONFIG, L = "en", KEY = "cc_data_v1";
  const $ = s => document.querySelector(s);
  const tr = o => (o && (o[L] || o.en)) || "";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const today = () => new Date().toISOString().slice(0, 10);
  const days = d => Math.floor((Date.now() - new Date(d).getTime()) / 864e5);
  const short = n => (n === "" || n == null || isNaN(n)) ? "–" : Number(n).toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 2 });
  const money = n => (n === "" || n == null || isNaN(n)) ? "–" : Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

  let db = load(), view = "home";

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
      try { await FS.put(id, f); } catch (e) { toast("Could not store " + f.name); continue; }
      c.files.push({ id, name: f.name, type: f.type, size: f.size, date: today(), stage: stage || null, item: item ?? null });
      log(c, "📎 " + f.name);
    }
    if (stage != null && item != null) (c.checks[stage] = c.checks[stage] || [])[item] = true;
    save();
  }
  async function openFile(fid) {
    const b = await FS.get(fid); if (!b) { toast("File not found on this device"); return; }
    const u = URL.createObjectURL(b); const w = window.open(u, "_blank"); if (!w) location.href = u;
  }
  const fileChip = f => `<span class="chip"><a data-fopen="${f.id}">${/^image/.test(f.type) ? "🖼" : /pdf/.test(f.type) ? "📄" : "📎"} ${esc(f.name)}</a> <span class="muted">${kb(f.size)}</span> <a data-fdel="${f.id}" aria-label="Remove">✕</a></span>`;

  function load() {
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.cards) return d; } catch (e) {}
    return { cards: [], seq: 1 };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast("Could not save on this device"); } }
  function toast(t) { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
  const track = id => C.tracks.find(t => t.id === id);
  const discs = () => db.disciplines || C.disciplines || [];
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
    const label = c.returned ? "Returned with comments" : tr(st.name);
    const nextTxt = c.returned ? "Fix the consultant's comments and resubmit." : tr(st.next);
    return { t, i, st, list, ticks, missing, last, age, stale, owner, label, nextTxt };
  }

  // ---------- rendering ----------
  function render() {
    $("#nav").innerHTML = [`<button data-v="home" class="${view === "home" ? "on" : ""}">Overview</button>`]
      .concat(C.tracks.map(t => `<button data-v="${t.id}" class="${view === t.id ? "on" : ""}">${t.icon} ${esc(tr(t.name))}</button>`)).join("");
    $("#fab").style.display = view === "home" ? "none" : "block";
    $("#main").innerHTML = view === "home" ? homeHTML() : trackHTML(track(view));
  }

  function homeHTML() {
    const open = db.cards.filter(c => !cardState(c).last);
    const alerts = open.map(c => ({ c, s: cardState(c) })).filter(x => x.s.stale || x.c.asbuiltPending)
      .sort((a, b) => b.s.age - a.s.age);
    let h = `<div class="card"><h3>Next steps</h3><div class="muted">Every open item and what to do next.</div></div>`;
    if (alerts.length) h += `<div class="card"><h3>⚠️ Needs attention</h3>` + alerts.map(({ c, s }) =>
      `<div class="chk" data-open="${c.id}"><div class="sp"><b>${esc(c.title)}</b><div class="muted">${s.stale ? `${s.age} days in “${esc(tr(s.st.name))}”` : ""}${c.asbuiltPending ? " · add to as-built drawings" : ""}</div></div></div>`).join("") + `</div>`;
    C.tracks.forEach(t => {
      const cs = db.cards.filter(c => c.track === t.id), op = cs.filter(c => !cardState(c).last);
      h += `<div class="card" data-v="${t.id}"><div class="row"><h3 class="sp">${t.icon} ${esc(tr(t.name))}</h3><span class="badge">${op.length} open</span></div><div class="muted">${esc(tr(t.hint))}</div>`;
      if (t.ipc && cs.length) {
        const sum = k => cs.reduce((a, c) => a + (Number(c[k]) || 0), 0);
        h += `<div class="grid3" style="margin-top:8px"><div><span class="muted">Claimed</span><b>${short(sum("claimed"))}</b></div><div><span class="muted">Client approved</span><b>${short(sum("client"))}</b></div><div><span class="muted">Paid</span><b>${short(sum("paid"))}</b></div></div>`;
      }
      h += op.slice(0, 3).map(c => { const s = cardState(c); return `<div class="chk" data-open="${c.id}"><div class="sp">${esc(c.title)}<div class="muted">→ ${esc(s.nextTxt)}</div></div></div>`; }).join("") + `</div>`;
    });
    if (!db.cards.length) h += `<div class="empty">No items yet. Open a track and press + to add the first one.</div>`;
    return h;
  }

  function summaryHTML(t) {
    const cs = db.cards.filter(c => c.track === t.id); if (!cs.length) return "";
    const cols = t.stages.map(s => s.id), ds = [...new Set(cs.map(c => c.disc || "—"))];
    const cell = (d, sid) => cs.filter(c => (c.disc || "—") === d && (sid === "ret" ? c.returned : (!c.returned && c.stage === sid))).length || "";
    const head = t.stages.map((s, k) => `<th title="${esc(tr(s.name))}">${esc(tr(s.name))}</th>`).join("");
    return `<div class="card" style="overflow-x:auto"><b>Summary by discipline</b><table class="sum"><tr><th></th>${head}<th>Returned</th><th>Total</th></tr>` +
      ds.map(d => `<tr><td>${esc(d)}</td>${cols.map(x => `<td>${cell(d, x)}</td>`).join("")}<td class="r">${cell(d, "ret")}</td><td><b>${cs.filter(c => (c.disc || "—") === d).length}</b></td></tr>`).join("") + `</table></div>`;
  }

  function trackHTML(t) {
    let cs = db.cards.filter(c => c.track === t.id);
    const summary = t.disciplineField ? summaryHTML(t) : "";
    const filt = t.disciplineField && cs.length ? `<select data-dfilter style="margin:0 0 10px"><option value="">All disciplines</option>${discs().map(d => `<option ${discFilter === d ? "selected" : ""}>${esc(d)}</option>`).join("")}</select>` : "";
    if (t.disciplineField && discFilter) cs = cs.filter(c => c.disc === discFilter);
    let h = `<div class="card"><h3>${t.icon} ${esc(tr(t.name))}</h3><div class="muted">${esc(tr(t.hint))}</div>
      <div class="muted" style="margin-top:6px">Stages: ${t.stages.map(s => esc(tr(s.name))).join(" → ")}</div></div>${summary}${filt}`;
    if (!cs.length) return h + `<div class="empty">No items. Press + to add one.</div>`;
    return h + cs.map(c => {
      const s = cardState(c), pct = Math.round(100 * s.i / (t.stages.length - 1));
      return `<div class="card" data-open="${c.id}"><div class="row"><b class="sp">${esc(c.title)}</b>
        <span class="badge ${c.returned ? "red" : s.last ? "" : s.stale ? "red" : s.missing ? "warn" : ""}">${esc(s.label)}</span></div>
        ${(c.disc || c.resp || s.owner) ? `<div class="muted">${c.disc ? esc(c.disc) : ""}${c.resp ? " · 👤 " + esc(c.resp) : ""}${s.owner && !s.last ? ` · Ball: <b>${esc(C.owners[s.owner] || s.owner)}</b>` : ""}</div>` : ""}
        <div class="prog"><div style="width:${pct}%"></div></div>
        <div class="muted">${s.last ? "✓ Completed" : `→ ${esc(s.nextTxt)}`}${s.missing && !s.last ? ` · ${s.missing} document(s) missing` : ""}${s.stale ? ` · ${s.age} days waiting` : ""}</div>
        ${c.linkedFrom ? `<div class="muted">🔗 from site report: ${esc((db.cards.find(x => x.id === c.linkedFrom) || {}).title || "")}</div>` : ""}</div>`;
    }).join("");
  }

  // ---------- card sheet ----------
  function openCard(id) {
    const c = db.cards.find(x => x.id === id); if (!c) return;
    const s = cardState(c), t = s.t;
    const steps = t.stages.map((st, k) => `<span class="${k < s.i ? "done" : k === s.i ? "cur" : ""}" title="${esc(tr(st.name))}"></span>`).join("");
    let h = `<div class="row"><h3 class="sp" style="margin:0">${esc(c.title)}</h3><button class="btn small sec" data-close>Close</button></div>
      <div class="muted">${t.icon} ${esc(tr(t.name))}${c.ref ? " · Ref: " + esc(c.ref) : ""} · since ${esc(c.stageDate)}</div>
      ${(c.disc || c.resp) ? `<div class="muted">${c.disc ? "Discipline: " + esc(c.disc) : ""}${c.resp ? " · Prepared by: " + esc(c.resp) : ""}</div>` : ""}
      ${c.desc ? `<div style="margin-top:6px">${esc(c.desc)}</div>` : ""}
      ${(c.date || c.loc) ? `<div class="muted">${c.date ? "📅 " + esc(c.date) : ""}${c.loc ? "  📍 " + esc(c.loc) : ""}</div>` : ""}
      <div class="steps">${steps}</div><div><b>Stage ${s.i + 1}/${t.stages.length}: ${esc(tr(s.st.name))}</b></div>
      ${s.owner && !s.last ? `<div class="muted">Ball in court: <b>${esc(C.owners[s.owner] || s.owner)}</b></div>` : ""}
      ${c.returned ? `<div class="next" style="background:var(--rl);color:var(--r)">↩ Returned with comments (revision ${c.rev || 1}). Fix the comments and resubmit.
        <div class="row" style="margin-top:8px">${s.st.returnPrompt ? `<button class="btn small sec" data-aiR>🤖 Copy AI prompt for the reply</button>` : ""}<span class="sp"></span><button class="btn small" data-resub>Resubmitted</button></div></div>`
        : `<div class="next">→ ${esc(tr(s.st.next))}</div>${s.st.canReturn ? `<button class="btn small danger" data-ret style="margin-bottom:8px">↩ Returned with comments</button>` : ""}`}`;
    if (s.list.length) h += `<div><b>Checklist</b></div>` + s.list.map((it, k) =>
      `<div class="chk"><input type="checkbox" data-chk="${k}" ${s.ticks[k] ? "checked" : ""}><div class="sp"><span>${esc(tr(it))}</span>
        <div>${(c.files || []).filter(f => f.stage === s.st.id && f.item == k).map(fileChip).join("")}</div></div>
        <label class="btn small sec" style="margin:0" title="Attach a file to this document">📎<input type="file" multiple data-fitem="${k}" style="display:none"></label></div>`).join("");
    h += `<div style="margin:12px 0"><button class="btn" data-share>🤖 Send to AI (text + files)</button> <button class="btn small sec" data-ai>Copy text only</button>
      <div class="muted">Opens the share menu: choose Claude or ChatGPT. The card details and all attached files go together.</div></div>`;
    if (t.amounts || t.ipc) {
      const f = t.ipc ? [["claimed", "Claimed (us)"], ["consultant", "Consultant"], ["pm", "Project manager"], ["client", "Client"], ["paid", "Paid"]] : [["claimed", "Claimed amount"], ["approved", "Approved amount"]];
      h += `<div class="amts">` + f.map(([k, n]) => `<label>${n}</label><input inputmode="decimal" data-amt="${k}" value="${esc(c[k] ? money(c[k]) : "")}">`).join("") + `</div>`;
      if (t.ipc && c.claimed) {
        const lv = [["consultant", "Consultant"], ["pm", "Project manager"], ["client", "Client"]].filter(([k]) => c[k] !== undefined && c[k] !== "");
        if (lv.length) { const [k, n] = lv[lv.length - 1], d = Number(c.claimed) - Number(c[k]);
          if (d > 0) h += `<div class="badge warn">${n} reduced it by ${money(d)} (${(100 * d / c.claimed).toFixed(1)}%) → find the items and re-claim next period</div>`; }
        if (c.client && c.paid !== undefined && c.paid !== "" && Number(c.paid) < Number(c.client)) h += ` <div class="badge red">Unpaid: ${money(c.client - c.paid)}</div>`;
      }
    }
    if (c.asbuiltPending) h += `<label class="chk"><input type="checkbox" data-asb><span>Added to as-built drawings</span></label>`;
    const fl = c.files || [];
    h += `<div style="margin-top:12px" class="row"><b class="sp">Attachments (${fl.length})</b><label class="btn small sec" style="margin:0">📎 Attach files<input type="file" multiple data-fall style="display:none"></label></div>
      <div>${fl.length ? fl.map(fileChip).join("") : `<span class="muted">PDF, photos, drawings, Excel… stored on this device.</span>`}</div>`;
    h += `<label style="display:block;margin-top:10px">Notes</label><textarea rows="3" data-notes>${esc(c.notes || "")}</textarea>
      <div class="row" style="margin-top:6px">${s.i > 0 ? `<button class="btn sec" data-back>← Back</button>` : ""}<span class="sp"></span>
      ${!s.last ? `<button class="btn" data-adv>${s.missing ? "Next stage (documents missing)" : "Next stage →"}</button>` : ""}</div>
      <div style="margin-top:14px"><b>History</b>${(c.hist || []).slice().reverse().map(x => `<div class="hist">${esc(x)}</div>`).join("")}</div>
      <div style="margin-top:14px"><button class="btn small danger" data-del>Delete item</button></div>`;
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
      root.querySelectorAll("[data-fdel]").forEach(a => a.onclick = async () => { const f = c.files.find(x => x.id === a.dataset.fdel); if (!f || !window.confirm("Remove " + f.name + "?")) return; await FS.del(f.id).catch(() => {}); c.files = c.files.filter(x => x !== f); log(c, "Removed " + f.name); save(); render(); openCard(id); });
      root.querySelector("[data-del]").onclick = async () => { if (confirmDel()) { for (const f of c.files || []) await FS.del(f.id).catch(() => {}); db.cards = db.cards.filter(x => x.id !== id); save(); closeSheet(); render(); } };
    });
  }
  function buildPrompt(c, s, task) {
    const t = s.t, nxt = t.stages[s.i + 1];
    const done = s.list.filter((_, k) => s.ticks[k]).map(x => "- " + tr(x));
    const miss = s.list.filter((_, k) => !s.ticks[k]).map(x => "- " + tr(x));
    const files = (c.files || []).map(f => "- " + f.name);
    const job = task || (s.st.prompt ? tr(s.st.prompt).replace(/\{title\}/g, c.title) : "Review this item and tell me exactly what is still needed to move it to the next stage.");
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
    copy(text); if (files.length) toast("Text copied – this browser can't share files, attach them manually");
  }
  function confirmDel() { return window.confirm("Delete this item? This cannot be undone."); }
  function log(c, t) { (c.hist = c.hist || []).push(today() + " · " + t); }
  function move(c, d) {
    const t = track(c.track), i = stageIdx(c) + d; if (i < 0 || i >= t.stages.length) return;
    c.stage = t.stages[i].id; c.stageDate = today(); c.returned = false; log(c, "→ " + tr(t.stages[i].name)); save(); render(); openCard(c.id);
  }
  function copy(txt) {
    const done = () => toast("Prompt copied");
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, () => fallback()); else fallback();
    function fallback() { const a = document.createElement("textarea"); a.value = txt; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); done(); } catch (e) { prompt("Copy this prompt:", txt); } a.remove(); }
  }

  // ---------- new card ----------
  function newCard(tid) {
    const t = track(tid);
    let h = `<div class="row"><h3 class="sp" style="margin:0">New: ${esc(tr(t.name))}</h3><button class="btn small sec" data-close>Close</button></div>
      <label>Title</label><input data-f="title" placeholder="${t.id === "var" ? "e.g. New rate – cable tray tee 300 mm" : t.id === "mos" ? "e.g. LV panel MDB-01" : t.id === "ipc" ? "e.g. Payment application No. 69" : "e.g. KCC-03-IN&EL-0500 – lighting, building B"}">
      <label>Reference (optional)</label><input data-f="ref" placeholder="No. / letter / drawing">
      <label>Description (optional)</label><textarea rows="2" data-f="desc" placeholder="What, where, why"></textarea>
      <div class="row"><div class="sp"><label>Date</label><input type="date" data-f="date" value="${today()}"></div><div class="sp"><label>Location (optional)</label><input data-f="loc" placeholder="Area / building"></div></div>
      <label>Attach files (optional)</label><input type="file" multiple data-f="files">`;
    if (t.disciplineField) h += `<div class="row"><div class="sp"><label>Discipline</label><select data-f="disc">${discs().map(d => `<option>${esc(d)}</option>`).join("")}</select></div>
      <div class="sp"><label>Prepared by</label><input data-f="resp" placeholder="Name" value="${esc(db.lastResp || "")}"></div></div>`;
    if (t.askExtraWork) h += `<label class="chk"><input type="checkbox" data-f="extra"><span>Contains work outside the drawings or contract (creates a variation item automatically)</span></label>`;
    h += `<div class="row" style="margin-top:10px"><span class="sp"></span><button class="btn" data-ok>Add</button></div><div class="muted" data-err style="color:var(--r)"></div>`;
    sheet(h, root => {
      root.querySelector("[data-ok]").onclick = async () => {
        const g = k => root.querySelector(`[data-f="${k}"]`);
        const title = g("title").value.trim(); if (!title) { root.querySelector("[data-err]").textContent = "Enter a title first."; return; }
        const c = mk(tid, title, g("ref").value.trim());
        c.desc = g("desc").value.trim(); c.date = g("date").value; c.loc = g("loc").value.trim();
        if (g("disc")) { c.disc = g("disc").value; c.resp = g("resp").value.trim(); db.lastResp = c.resp; }
        if (t.askExtraWork && g("extra").checked) {
          const v = mk("var", "Extra work – " + title, c.ref); v.linkedFrom = c.id; v.asbuiltPending = true; c.hasVariation = v.id; v.desc = c.desc; v.loc = c.loc; v.date = c.date;
          log(v, "Created from site work report"); toast("Variation item created");
        }
        save(); const fl = g("files").files; if (fl.length) await addFiles(c, fl); closeSheet(); render();
      };
    });
  }
  function mk(tid, title, ref) {
    const t = track(tid), c = { id: "c" + (db.seq++), track: tid, title, ref, stage: t.stages[0].id, stageDate: today(), checks: {}, hist: [] };
    log(c, "Created"); db.cards.push(c); return c;
  }

  // ---------- settings ----------
  function settings() {
    const h = `<div class="row"><h3 class="sp" style="margin:0">Settings & backup</h3><button class="btn small sec" data-close>Close</button></div>
      <p class="muted">Your data and attached files are stored only on this device. Download a backup regularly (it includes the files).</p>
      <div class="row"><button class="btn" data-exp>⬇ Download backup</button><label class="btn sec" style="margin:0">⬆ Restore backup<input type="file" accept=".json" data-imp style="display:none"></label></div>
      <label style="display:block;margin-top:14px">Disciplines (one per line)</label><textarea rows="5" data-discs>${esc(discs().join("\n"))}</textarea>
      <button class="btn small" data-savediscs>Save disciplines</button>
      <p class="muted" style="margin-top:14px">Tracks, stages, checklists and AI prompts are defined in <b>config.js</b> and can be edited without changing the app.</p>
      <p class="muted">Contract Compass v1 · by Omid Eghbali</p>`;
    sheet(h, root => {
      root.querySelector("[data-savediscs]").onclick = () => { db.disciplines = root.querySelector("[data-discs]").value.split("\n").map(x => x.trim()).filter(Boolean); save(); toast("Disciplines saved"); render(); };
      root.querySelector("[data-exp]").onclick = async () => {
        const out = JSON.parse(JSON.stringify(db)); out.fileData = {};
        for (const c of db.cards) for (const f of c.files || []) { const b = await FS.get(f.id).catch(() => null); if (b) out.fileData[f.id] = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }); }
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: "application/json" }));
        a.download = "contract-compass-backup-" + today() + ".json"; a.click();
      };
      root.querySelector("[data-imp]").onchange = e => {
        const f = e.target.files[0]; if (!f) return; const r = new FileReader();
        r.onload = async () => { try { const d = JSON.parse(r.result); if (!d.cards) throw 0; const fd = d.fileData || {}; delete d.fileData;
          for (const k in fd) { const blob = await (await fetch(fd[k])).blob(); await FS.put(k, blob); } db = d; save(); closeSheet(); render(); toast("Backup restored"); } catch (x) { toast("Not a valid backup file"); } };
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
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  render();
})();
