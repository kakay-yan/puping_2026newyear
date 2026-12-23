/* ===== 闖關網站共用功能 =====
 * 1. 工作人員面板：連點畫面左上角 5 下（或電腦按 Ctrl + Shift + S）
 * 2. 螢幕保持亮著（遊戲開著時不會自動變暗上鎖）
 * 3. 紀錄：每台平板自己記一份，有設定的話也送到 Google 試算表（斷網時先存著，有網路再補送）
 * 4. 開局的「手指這樣滑」示範
 * 5. 離線也能玩（service worker）
 */
(function(){
  const CFG = window.PP_CONFIG || {};
  const SCRIPT_URL = (document.currentScript && document.currentScript.src) || location.href;
  const ROOT = new URL("../", SCRIPT_URL).href;          // 網站根目錄
  const STAGE_NAMES = { sound: "尋聲救苦", treasure: "精舍尋寶", lamp: "黑夜點燈" };
  let opts = { stage: "menu", onReset: null, coordMode: null };
  let coordOn = false;

  const today = () => new Date().toLocaleDateString("sv");
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch(e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) {} };
  const device = () => load("pp_device", "") || "未命名";

  /* ---------- 紀錄 ---------- */
  function log(event, extra = {}){
    if (opts.stage === "menu") return;
    const s = load("pp_stats", {}), d = today();
    s[d] = s[d] || {}; s[d][opts.stage] = s[d][opts.stage] || {start: 0, done: 0, gold: 0};
    s[d][opts.stage][event] = (s[d][opts.stage][event] || 0) + 1;
    save("pp_stats", s);
    if (CFG.SHEET_URL) {
      const q = load("pp_queue", []);
      q.push({ ts: new Date().toLocaleString("sv"), date: d, device: device(), stage: STAGE_NAMES[opts.stage] || opts.stage, event, seconds: extra.seconds ?? "" });
      save("pp_queue", q.slice(-500));
      flush();
    }
  }
  let flushing = false;
  async function flush(){
    if (!CFG.SHEET_URL || flushing || !navigator.onLine) return;
    const q = load("pp_queue", []); if (!q.length) return;
    flushing = true;
    try {
      await fetch(CFG.SHEET_URL, { method: "POST", mode: "no-cors", headers: {"Content-Type": "text/plain"}, body: JSON.stringify(q) });
      const now = load("pp_queue", []); save("pp_queue", now.slice(q.length));
    } catch(e) {} finally { flushing = false; }
  }
  addEventListener("online", flush);
  setInterval(flush, 60000);

  /* ---------- 螢幕保持亮著 ---------- */
  let wake = null;
  async function keepAwake(){
    try {
      if (!("wakeLock" in navigator) || wake || document.visibilityState !== "visible") return;
      wake = await navigator.wakeLock.request("screen");
      wake.addEventListener("release", () => { wake = null; });
    } catch(e) {}
  }
  document.addEventListener("pointerdown", keepAwake, { passive: true });
  document.addEventListener("visibilitychange", keepAwake);

  /* ---------- 工作人員面板 ---------- */
  const css = `
  .pp-corner{position:fixed;left:0;top:0;width:90px;height:90px;z-index:9998;-webkit-tap-highlight-color:transparent}
  .pp-panel{position:fixed;inset:0;z-index:9999;background:rgba(20,16,12,.55);display:none;align-items:center;justify-content:center;font-family:inherit}
  .pp-panel.show{display:flex}
  .pp-box{background:#fbf6ea;color:#2b241e;border:none;border-radius:10px;box-shadow:0 20px 50px rgba(20,16,12,.3);
    width:min(92vw,560px);max-height:90vh;overflow:auto;padding:22px 24px;text-align:left;font-size:20px;line-height:1.6}
  .pp-box h3{font-size:26px;margin-bottom:8px}
  .pp-box table{width:100%;border-collapse:collapse;margin:8px 0 4px;font-size:19px}
  .pp-box td,.pp-box th{border-bottom:1px solid #cdbb98;padding:4px 6px;text-align:left}
  .pp-box th{color:#5b4b3c;font-weight:400}
  .pp-box .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
  .pp-box button{font-family:inherit;font-size:19px;font-weight:700;padding:.4em 1em;border:none;border-radius:6px;background:rgba(43,36,30,.08);color:#2b241e;cursor:pointer}
  .pp-box button.red{background:#b5372b;color:#fbf1e0}
  .pp-box input{font-family:inherit;font-size:19px;padding:4px 8px;border:1.5px solid #cdbb98;border-radius:6px;width:9em;background:#fff}
  .pp-note{color:#5b4b3c;font-size:16px;margin-top:6px}
  .pp-hand{position:fixed;left:50%;top:58%;transform:translate(-50%,-50%);z-index:50;pointer-events:none;text-align:center;transition:opacity .4s}
  .pp-hand.hide{opacity:0}
  .pp-hand svg{width:110px;height:110px;animation:pp-swipe 1.6s ease-in-out infinite}
  .pp-hand div{margin-top:6px;background:rgba(251,246,234,.96);color:#2b241e;border:none;border-radius:8px;padding:.25em .9em;font-size:22px;font-weight:700;white-space:nowrap;box-shadow:0 6px 18px rgba(40,30,20,.18)}
  @keyframes pp-swipe{0%,100%{transform:translateX(-60px) rotate(-8deg)}50%{transform:translateX(60px) rotate(8deg)}}`;
  function build(){
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const corner = document.createElement("div"); corner.className = "pp-corner"; document.body.appendChild(corner);
    let taps = [];
    corner.addEventListener("pointerdown", e => {
      e.stopPropagation();
      const t = Date.now(); taps = taps.filter(x => t - x < 3000); taps.push(t);
      if (taps.length >= 5) { taps = []; openPanel(); }
    });
    const p = document.createElement("div"); p.className = "pp-panel"; p.id = "ppPanel";
    p.innerHTML = `<div class="pp-box">
      <h3>工作人員</h3>
      <div>這台平板叫 <input id="ppDev" placeholder="例如 A 台"></div>
      <div id="ppStats"></div>
      <div class="pp-note" id="ppSheet"></div>
      <div class="row">
        <button class="red" id="ppReset">回到開頭</button>
        <button id="ppCoord">標座標</button>
        <button id="ppMenu">回首頁</button>
        <button id="ppUpdate">更新網站</button>
        <button id="ppClose">關閉</button>
      </div>
      <div class="pp-note">開啟方法：連點畫面左上角 5 下（電腦按 Ctrl + Shift + S）</div>
    </div>`;
    document.body.appendChild(p);
    p.addEventListener("pointerdown", e => { if (e.target === p) closePanel(); });
    const $ = s => p.querySelector(s);
    $("#ppDev").addEventListener("input", e => save("pp_device", e.target.value.trim()));
    $("#ppClose").onclick = closePanel;
    $("#ppReset").onclick = () => { closePanel(); if (opts.onReset) opts.onReset(); else location.reload(); };
    $("#ppMenu").onclick = () => { location.href = ROOT; };
    $("#ppCoord").onclick = () => { coordOn = !coordOn; if (opts.coordMode) opts.coordMode(coordOn); closePanel(); };
    $("#ppUpdate").onclick = async () => {
      $("#ppUpdate").textContent = "更新中…";
      try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch(e) {}
      try { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.update())); } catch(e) {}
      location.reload();
    };
    document.addEventListener("keydown", e => { if (e.ctrlKey && e.shiftKey && (e.key === "s" || e.key === "S")) { e.preventDefault(); openPanel(); } });
  }
  function openPanel(){
    const p = document.getElementById("ppPanel"), $ = s => p.querySelector(s);
    $("#ppDev").value = load("pp_device", "");
    $("#ppCoord").style.display = opts.coordMode ? "" : "none";
    $("#ppCoord").textContent = coordOn ? "關閉標座標" : "標座標";
    $("#ppReset").style.display = opts.stage === "menu" ? "none" : "";
    const local = location.protocol === "file:";    // 單機版：沒有首頁和網站更新
    $("#ppMenu").style.display = local ? "none" : ""; $("#ppUpdate").style.display = local ? "none" : "";
    const s = load("pp_stats", {}), days = Object.keys(s).sort().reverse().slice(0, 5);
    let html = days.length ? `<table><tr><th>日期</th><th>關卡</th><th>開始</th><th>過關</th><th>金福袋</th></tr>` : `<p class="pp-note">這台平板還沒有紀錄。</p>`;
    days.forEach(d => Object.keys(s[d]).forEach(k => {
      const r = s[d][k]; html += `<tr><td>${d.slice(5)}</td><td>${STAGE_NAMES[k] || k}</td><td>${r.start || 0}</td><td>${r.done || 0}</td><td>${k === "treasure" ? (r.gold || 0) : "—"}</td></tr>`;
    }));
    if (days.length) html += `</table>`;
    $("#ppStats").innerHTML = html;
    const q = load("pp_queue", []).length;
    $("#ppSheet").textContent = CFG.SHEET_URL ? (q ? `Google 試算表：還有 ${q} 筆等網路恢復再送` : "Google 試算表：全部都送出了") : "Google 試算表：還沒設定（只記在這台平板）";
    p.classList.add("show");
  }
  function closePanel(){ document.getElementById("ppPanel").classList.remove("show"); }

  /* ---------- 「手指這樣滑」示範 ---------- */
  let hand = null, handTimer = null;
  function demo(text = "手指這樣滑，或拿著平板轉身"){
    if (!hand) {
      hand = document.createElement("div"); hand.className = "pp-hand hide";
      hand.innerHTML = `<svg viewBox="0 0 100 100"><path d="M38 92 C30 78 22 66 24 58 C26 52 33 53 37 59 L42 66 L42 20 C42 14 50 14 50 20 L50 50 C50 44 58 44 58 50 L58 54 C58 48 66 48 66 54 L66 58 C66 52 74 52 74 58 L74 74 C74 84 68 92 62 92Z" fill="#fbf6ea" stroke="#2b241e" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 22 Q30 10 46 8 M86 22 Q70 10 54 8" stroke="#b5372b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14 22 l2 -9 M14 22 l9 1 M86 22 l-2 -9 M86 22 l-9 1" stroke="#b5372b" stroke-width="3" stroke-linecap="round"/></svg><div></div>`;
      document.body.appendChild(hand);
      document.addEventListener("pointerdown", () => hideDemo(), true);
    }
    hand.querySelector("div").textContent = text;
    hand.classList.remove("hide");
    clearTimeout(handTimer); handTimer = setTimeout(hideDemo, 5000);
  }
  function hideDemo(){ if (hand) hand.classList.add("hide"); }

  /* ---------- 離線也能玩 ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    addEventListener("load", () => navigator.serviceWorker.register(ROOT + "sw.js").catch(() => {}));
  }

  window.PP = {
    init(o){ opts = Object.assign(opts, o || {}); if (document.body) build(); else addEventListener("DOMContentLoaded", build); },
    log, demo, hideDemo, openPanel, flush
  };
})();
