export const PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Disposable Mail</title>
<meta name="description" content="Instant temporary email inbox. No sign-up. Get a disposable address and read incoming mail.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%2338bdf8'/%3E%3Cstop offset='1' stop-color='%232563eb'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='4' y='4' width='56' height='56' rx='13' fill='%230a2a52' stroke='url(%23g)' stroke-width='4'/%3E%3Ctext x='32' y='42' font-family='Arial,sans-serif' font-size='24' font-weight='bold' fill='%23ffffff' text-anchor='middle'%3EKC%3C/text%3E%3C/svg%3E">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bgimg: url(data:image/webp;base64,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);
    --text: #F4FAFF; --muted: rgba(230,244,255,.78); --danger: #FF9A9A;
    --accent: #38BDF8; --accent2: #2563EB; --accent-dark: #06233F;
    --card-tint: rgba(7,32,64,.42); --card-border: rgba(255,255,255,.34);
    --field: rgba(255,255,255,.92); --field-text: #0B2A4A;
    --btn-bg: rgba(255,255,255,.14); --btn-hover: rgba(255,255,255,.24);
    --overlay: rgba(4,22,48,.30);
    --shadow: 0 18px 44px rgba(2,16,40,.35);
  }
  html.light {
    --text: #0B2A4A; --muted: rgba(11,42,74,.72); --danger: #D64545;
    --card-tint: rgba(255,255,255,.42); --card-border: rgba(255,255,255,.65);
    --field: rgba(255,255,255,.94); --field-text: #0B2A4A;
    --btn-bg: rgba(255,255,255,.5); --btn-hover: rgba(255,255,255,.75);
    --overlay: rgba(235,248,255,.38);
    --shadow: 0 18px 44px rgba(10,50,90,.18);
  }
  body { color: var(--text); font-family: Inter, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; min-height: 100vh; }
  body::before { content: ""; position: fixed; inset: 0; background-image: var(--bgimg); background-size: cover; background-position: center; z-index: -2; }
  html.light body::before { filter: brightness(1.22) saturate(.82); }
  body::after { content: ""; position: fixed; inset: 0; background: var(--overlay); z-index: -1; }
  a { color: var(--accent); }
  .wrap { max-width: 1000px; margin: 0 auto; padding: 0 16px 48px; position: relative; }

  /* glass window card: fixed background clipped by the card = seamless window effect */
  .glass { position: relative; overflow: hidden; border-radius: 18px; border: 1px solid var(--card-border); box-shadow: var(--shadow); }
  .glass::before { content: ""; position: fixed; inset: 0; background-image: var(--bgimg); background-size: cover; background-position: center; z-index: 0; }
  html.light .glass::before { filter: brightness(1.22) saturate(.82); }
  .glass::after { content: ""; position: absolute; inset: 0; background: var(--card-tint); z-index: 1; }
  .glass-in { position: relative; z-index: 2; }

  header { position: sticky; top: 0; z-index: 20; }
  .header-in { max-width: 1000px; margin: 0 auto; padding: 12px 16px; display: flex; align-items: center; gap: 12px; }
  .header-bar { position: relative; overflow: hidden; border-bottom: 1px solid var(--card-border); }
  .header-bar::before { content: ""; position: fixed; inset: 0; background-image: var(--bgimg); background-size: cover; background-position: center; z-index: 0; }
  html.light .header-bar::before { filter: brightness(1.22) saturate(.82); }
  .header-bar::after { content: ""; position: absolute; inset: 0; background: var(--card-tint); z-index: 1; }
  .header-in { position: relative; z-index: 2; }
  .logo-kc { width: 40px; height: 40px; flex: none; }
  .brand { font-size: 16px; font-weight: 700; }
  .brand small { display: block; font-size: 11px; color: var(--muted); font-weight: 500; }
  .header-spacer { flex: 1; }
  .theme-btn { border: 1px solid var(--card-border); background: var(--btn-bg); color: var(--text); border-radius: 999px; width: 38px; height: 38px; font-size: 16px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
  .theme-btn:hover { background: var(--btn-hover); }

  .hero { text-align: center; padding: 42px 0 26px; }
  @property --rainbow-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
  .env-wrap { width: 78px; height: 78px; margin: 0 auto 16px; border-radius: 20px; padding: 3px; background: conic-gradient(from var(--rainbow-a), #ff004c, #ff8a00, #ffee00, #00e676, #00b0ff, #7c4dff, #ff004c); animation: rainbow-spin 5s linear infinite; box-shadow: 0 10px 30px rgba(2,16,40,.35); }
  @keyframes rainbow-spin { to { --rainbow-a: 360deg; } }
  .env-tile { width: 100%; height: 100%; border-radius: 17px; background: rgba(7,32,64,.72); display: flex; align-items: center; justify-content: center; }
  html.light .env-tile { background: rgba(255,255,255,.78); }
  .env-tile svg { width: 38px; height: 38px; }
  .hero h1 { font-size: 34px; letter-spacing: -0.5px; text-shadow: 0 2px 14px rgba(2,16,40,.35); }
  html.light .hero h1 { text-shadow: 0 2px 14px rgba(255,255,255,.5); }
  .hero h1 .accent { color: var(--accent); }
  .hero p { color: var(--muted); margin-top: 10px; font-size: 15px; }

  .card { margin-bottom: 18px; }
  .card-pad { padding: 20px; }
  .card h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 1.2px; color: var(--muted); margin-bottom: 12px; font-weight: 600; }
  .domain-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; }
  .domain-row label { font-size: 13px; color: var(--muted); font-weight: 600; }
  .domain-select { appearance: none; -webkit-appearance: none; background: var(--btn-bg); color: var(--text); border: 1px solid var(--card-border); border-radius: 10px; padding: 9px 34px 9px 13px; font-size: 14px; font-family: ui-monospace, Menlo, Consolas, monospace; cursor: pointer; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2338bdf8' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 12px center; }
  .domain-select option { color: #0B2A4A; }
  .addr-row { display: flex; gap: 10px; flex-wrap: wrap; }
  .addr-field { flex: 1 1 260px; background: var(--field); border: 1px solid var(--card-border); border-radius: 10px; padding: 13px 14px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 15px; color: var(--field-text); font-weight: 600; word-break: break-all; display: flex; align-items: center; }
  .btn { border: 1px solid var(--card-border); background: var(--btn-bg); color: var(--text); border-radius: 10px; padding: 11px 16px; font-size: 14px; font-weight: 600; cursor: pointer; }
  .btn:hover { background: var(--btn-hover); }
  .btn-primary { background: linear-gradient(120deg, var(--accent), var(--accent2)); color: #fff; border-color: rgba(255,255,255,.4); }
  .btn-primary:hover { filter: brightness(1.1); }
  .btn-danger { color: var(--danger); }
  .toolbar { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
  .toolbar .btn { padding: 9px 13px; font-size: 13px; }
  .status-line { margin-top: 12px; font-size: 13px; color: var(--muted); }
  .status-line .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); margin-right: 6px; vertical-align: 1px; box-shadow: 0 0 8px var(--accent); }
  .save-box { display: none; margin-top: 14px; background: rgba(255,255,255,.1); border: 1px solid var(--card-border); border-radius: 10px; padding: 12px; }
  html.light .save-box { background: rgba(255,255,255,.55); }
  .save-box.show { display: block; }
  .save-box p { font-size: 13px; color: var(--muted); margin-bottom: 8px; }
  .save-row { display: flex; gap: 8px; flex-wrap: wrap; }
  .save-row input { flex: 1 1 240px; background: var(--field); border: 1px solid var(--card-border); border-radius: 8px; color: var(--field-text); padding: 9px 10px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; }
  .inbox-head { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
  .inbox-head h2 { margin: 0; }
  .count-chip { background: linear-gradient(120deg, var(--accent), var(--accent2)); color: #fff; font-size: 12px; padding: 2px 10px; border-radius: 999px; font-weight: 700; }
  .inbox-head .spacer { flex: 1; }
  .msg-list { list-style: none; }
  .msg-item { padding: 14px 8px; border-bottom: 1px solid var(--card-border); cursor: pointer; border-radius: 8px; }
  .msg-item:last-child { border-bottom: none; }
  .msg-item:hover { background: var(--btn-bg); }
  .msg-top { display: flex; gap: 8px; align-items: baseline; }
  .msg-from { font-weight: 700; font-size: 14px; flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .msg-time { font-size: 12px; color: var(--muted); white-space: nowrap; }
  .msg-subject { font-size: 14px; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .msg-snippet { font-size: 13px; color: var(--muted); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .empty { text-align: center; padding: 44px 12px; color: var(--muted); }
  .empty .big { font-size: 34px; color: var(--accent); margin-bottom: 10px; }
  .empty p { font-size: 14px; }
  .reader { display: none; }
  .reader.show { display: block; }
  .reader-meta { border-bottom: 1px solid var(--card-border); padding-bottom: 14px; margin-bottom: 14px; }
  .reader-subject { font-size: 19px; font-weight: 700; margin-bottom: 8px; word-break: break-word; }
  .reader-from { font-size: 13px; color: var(--muted); word-break: break-all; }
  .reader-body pre { white-space: pre-wrap; word-break: break-word; font-family: inherit; font-size: 14px; line-height: 1.6; }
  .reader-body iframe { width: 100%; min-height: 320px; border: 1px solid var(--card-border); border-radius: 10px; background: #fff; }
  .att-list { margin-top: 14px; }
  .att-list a { display: inline-block; margin: 0 8px 8px 0; border: 1px solid var(--card-border); background: var(--btn-bg); color: var(--text); padding: 8px 12px; border-radius: 10px; font-size: 13px; text-decoration: none; }
  .toast { position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); background: linear-gradient(120deg, var(--accent), var(--accent2)); color: #fff; font-weight: 700; font-size: 14px; padding: 11px 18px; border-radius: 10px; opacity: 0; pointer-events: none; transition: opacity .25s; z-index: 50; box-shadow: var(--shadow); }
  .toast.show { opacity: 1; }
  .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-top: 6px; }
  .feature .glass-in { padding: 18px; }
  .feature h3 { font-size: 15px; margin-bottom: 6px; }
  .feature p { font-size: 13px; color: var(--muted); line-height: 1.55; }
  footer { text-align: center; color: var(--muted); font-size: 12px; padding: 26px 0 10px; }
  @media (max-width: 560px) { .hero h1 { font-size: 27px; } .card-pad { padding: 16px; } }
</style>
</head>
<body>
<header>
  <div class="header-bar">
    <div class="header-in">
      <svg class="logo-kc" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="kcgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs><rect x="4" y="4" width="56" height="56" rx="13" fill="rgba(7,32,64,.55)" stroke="url(#kcgrad)" stroke-width="3.5"/><text x="32" y="42" font-family="Arial,sans-serif" font-size="24" font-weight="bold" fill="#ffffff" text-anchor="middle">KC</text></svg>
      <div class="brand">Disposable Mail<small>instant temp inbox</small></div>
      <div class="header-spacer"></div>
      <button class="theme-btn" id="themeBtn" type="button" title="Switch theme" aria-label="Switch theme">&#9728;</button>
    </div>
  </div>
</header>
<div class="wrap">
  <section class="hero">
    <div class="env-wrap"><div class="env-tile"><svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg></div></div>
    <h1>Disposable <span class="accent">Mail</span></h1>
    <p>Instant temp inbox — no sign-up, no password. Your address is ready below.</p>
  </section>

  <section class="card glass">
    <div class="glass-in card-pad">
      <h2>Your temporary email address</h2>
      <div class="domain-row">
        <label for="domainSelect">Domain</label>
        <select class="domain-select" id="domainSelect"></select>
      </div>
      <div class="addr-row">
        <div class="addr-field" id="addrField">Generating…</div>
        <button class="btn btn-primary" id="copyBtn" type="button">Copy</button>
      </div>
      <div class="toolbar">
        <button class="btn" id="newBtn" type="button">&#8635; New email</button>
        <button class="btn" id="refreshBtn" type="button">&#8635; Refresh inbox</button>
        <button class="btn" id="saveBtn" type="button">&#128279; Save mailbox</button>
        <button class="btn btn-danger" id="deleteBoxBtn" type="button">&#128465; Delete mailbox</button>
      </div>
      <div class="status-line"><span class="dot"></span><span id="statusText">Waiting for incoming mail…</span></div>
      <div class="save-box" id="saveBox">
        <p>Save this link to reopen this exact inbox later, on any device. Anyone with the link can read this inbox — keep it private.</p>
        <div class="save-row">
          <input id="saveLink" readonly value="">
          <button class="btn btn-primary" id="copyLinkBtn" type="button">Copy link</button>
        </div>
      </div>
    </div>
  </section>

  <section class="card glass" id="inboxCard">
    <div class="glass-in card-pad">
      <div class="inbox-head">
        <h2>Inbox</h2>
        <span class="count-chip" id="countChip">0</span>
        <span class="spacer"></span>
        <span class="status-line" style="margin:0" id="refreshNote">Auto-refresh in 10s</span>
      </div>
      <div id="listView">
        <ul class="msg-list" id="msgList"></ul>
        <div class="empty" id="emptyState">
          <div class="big">&#9993;</div>
          <p>Your inbox is empty</p>
          <p style="margin-top:6px">Send mail to your address above — it will appear here automatically.</p>
        </div>
      </div>
      <div class="reader" id="reader">
        <div class="toolbar" style="margin:0 0 14px">
          <button class="btn" id="backBtn" type="button">&#8592; Back to inbox</button>
          <button class="btn btn-danger" id="deleteMsgBtn" type="button">&#128465; Delete message</button>
        </div>
        <div class="reader-meta">
          <div class="reader-subject" id="readerSubject"></div>
          <div class="reader-from" id="readerFrom"></div>
        </div>
        <div class="reader-body" id="readerBody"></div>
        <div class="att-list" id="attList"></div>
      </div>
    </div>
  </section>

  <section class="features">
    <div class="feature glass"><div class="glass-in"><h3>No sign-up</h3><p>Your disposable address is generated instantly. Use it for verification codes and one-time sign-ups without exposing your real inbox.</p></div></div>
    <div class="feature glass"><div class="glass-in"><h3>Save your mailbox</h3><p>Copy your mailbox link to reopen the same inbox later from any device. Messages stay until you delete them.</p></div></div>
    <div class="feature glass"><div class="glass-in"><h3>Auto-refresh</h3><p>The inbox checks for new mail every 10 seconds, so verification codes show up without reloading the page.</p></div></div>
  </section>

  <footer>Disposable Mail — receive-only temp inbox. Messages are kept until you delete them.</footer>
</div>
<div class="toast" id="toast">Copied</div>

<script>
(function () {
  var themeBtn = document.getElementById('themeBtn');
  function applyTheme(t) {
    document.documentElement.classList.toggle('light', t === 'light');
    themeBtn.innerHTML = t === 'light' ? '&#9790;' : '&#9728;';
    try { localStorage.setItem('tempmail-theme', t); } catch (e) {}
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('tempmail-theme'); } catch (e) {}
  applyTheme(savedTheme || 'dark');
  themeBtn.addEventListener('click', function () {
    applyTheme(document.documentElement.classList.contains('light') ? 'dark' : 'light');
  });

  var box = null; // {address, token}
  var DOMAINS = ['smartcreatortool.loc.cc', 'smartcreatortool.cv'];
  var selectedDomain = DOMAINS[0];

  function renderDomains() {
    var sel = $('domainSelect');
    sel.innerHTML = '';
    DOMAINS.forEach(function (d) {
      var o = document.createElement('option');
      o.value = d;
      o.textContent = '@' + d;
      if (d === selectedDomain) o.selected = true;
      sel.appendChild(o);
    });
  }
  var currentMsgId = null;
  var countdown = 10;
  var timer = null;

  var $ = function (id) { return document.getElementById(id); };

  $('domainSelect').addEventListener('change', function () {
    var d = this.value;
    if (d === selectedDomain) return;
    selectedDomain = d;
    newBox();
  });

  function toast(text) {
    var t = $('toast');
    t.textContent = text;
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 1800);
  }

  function copyText(text, label) {
    function done() { toast(label || 'Copied'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('Copy failed — select and copy manually'); }
      document.body.removeChild(ta);
    }
  }

  function saveLink() {
    return location.origin + location.pathname + '#box=' + encodeURIComponent(box.address) + '&key=' + encodeURIComponent(box.token);
  }

  function storeBox() {
    try { localStorage.setItem('tempmail-box', JSON.stringify(box)); } catch (e) {}
  }

  function loadBox() {
    var hash = location.hash.replace(/^#/, '');
    var params = new URLSearchParams(hash);
    var a = params.get('box'), k = params.get('key');
    if (a && k) return { address: a, token: k };
    try {
      var saved = JSON.parse(localStorage.getItem('tempmail-box') || 'null');
      if (saved && saved.address && saved.token) return saved;
    } catch (e) {}
    return null;
  }

  function api(path, opts) {
    opts = opts || {};
    opts.headers = opts.headers || {};
    if (box) opts.headers['x-box-key'] = box.token;
    return fetch(path, opts).then(function (r) {
      return r.json().catch(function () { return { error: 'Bad response' }; }).then(function (data) {
        if (!r.ok) throw new Error(data.error || ('HTTP ' + r.status));
        return data;
      });
    });
  }

  function fmtTime(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    var now = new Date();
    var sameDay = d.toDateString() === now.toDateString();
    if (sameDay) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderList(messages) {
    $('countChip').textContent = messages.length;
    $('emptyState').style.display = messages.length ? 'none' : 'block';
    var html = '';
    messages.forEach(function (m) {
      var from = m.from_name ? (m.from_name + ' <' + (m.from_addr || '') + '>') : (m.from_addr || '(unknown sender)');
      html += '<li class="msg-item" data-id="' + escapeHtml(m.id) + '">' +
        '<div class="msg-top"><span class="msg-from">' + escapeHtml(from) + '</span><span class="msg-time">' + escapeHtml(fmtTime(m.date || m.created_at)) + '</span></div>' +
        '<div class="msg-subject">' + escapeHtml(m.subject || '(no subject)') + '</div>' +
        (m.snippet ? '<div class="msg-snippet">' + escapeHtml(m.snippet) + '</div>' : '') +
        '</li>';
    });
    $('msgList').innerHTML = html;
    Array.prototype.forEach.call(document.querySelectorAll('.msg-item'), function (el) {
      el.addEventListener('click', function () { openMessage(el.getAttribute('data-id')); });
    });
    $('statusText').textContent = messages.length ? (messages.length + ' message' + (messages.length === 1 ? '' : 's') + ' in inbox') : 'Waiting for incoming mail…';
  }

  function refresh() {
    if (!box) return Promise.resolve();
    return api('/api/messages?address=' + encodeURIComponent(box.address))
      .then(function (data) { renderList(data.messages || []); })
      .catch(function (e) { $('statusText').textContent = 'Could not load inbox: ' + e.message; });
  }

  function startTimer() {
    stopTimer();
    countdown = 10;
    timer = setInterval(function () {
      countdown -= 1;
      if (countdown <= 0) { countdown = 10; refresh(); }
      $('refreshNote').textContent = 'Auto-refresh in ' + countdown + 's';
    }, 1000);
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  function showBox() {
    $('addrField').textContent = box.address;
    $('saveLink').value = saveLink();
    storeBox();
    history.replaceState(null, '', '#box=' + encodeURIComponent(box.address) + '&key=' + encodeURIComponent(box.token));
  }

  function newBox() {
    $('addrField').textContent = 'Generating…';
    return fetch('/api/new', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ domain: selectedDomain }) })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.error) throw new Error(data.error);
        box = { address: data.address, token: data.token };
        if (data.domains && data.domains.length) { DOMAINS = data.domains; }
        if (data.domain) selectedDomain = data.domain;
        renderDomains();
        showBox();
        closeReader();
        return refresh();
      })
      .catch(function (e) { $('addrField').textContent = 'Could not generate address: ' + e.message; });
  }

  function openMessage(id) {
    currentMsgId = id;
    api('/api/messages/' + encodeURIComponent(id) + '?address=' + encodeURIComponent(box.address))
      .then(function (m) {
        $('readerSubject').textContent = m.subject || '(no subject)';
        var from = m.from.name ? (m.from.name + ' <' + m.from.address + '>') : m.from.address;
        $('readerFrom').textContent = 'From: ' + from + '  ·  ' + fmtTime(m.date);
        var body = $('readerBody');
        body.innerHTML = '';
        if (m.html) {
          var iframe = document.createElement('iframe');
          iframe.setAttribute('sandbox', 'allow-popups allow-popups-to-escape-sandbox');
          var html = m.html;
          if (/<head[\\s>]/i.test(html)) html = html.replace(/<head([^>]*)>/i, '<head$1><base target="_blank">');
          else html = '<base target="_blank">' + html;
          iframe.srcdoc = html;
          body.appendChild(iframe);
        } else {
          var pre = document.createElement('pre');
          pre.textContent = m.text || '(empty message)';
          body.appendChild(pre);
        }
        var att = $('attList');
        att.innerHTML = '';
        (m.attachments || []).forEach(function (a) {
          var link = document.createElement('a');
          link.textContent = '⬇ ' + a.filename + (a.size ? ' (' + Math.max(1, Math.round(a.size / 1024)) + ' KB)' : '');
          link.href = '#';
          link.addEventListener('click', function (ev) {
            ev.preventDefault();
            fetch('/api/messages/' + encodeURIComponent(id) + '/att/' + a.index + '?address=' + encodeURIComponent(box.address), { headers: { 'x-box-key': box.token } })
              .then(function (r) { return r.blob(); })
              .then(function (blob) {
                var u = URL.createObjectURL(blob);
                var tmp = document.createElement('a');
                tmp.href = u; tmp.download = a.filename; tmp.click();
                setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
              })
              .catch(function () { toast('Download failed'); });
          });
          att.appendChild(link);
        });
        $('listView').style.display = 'none';
        $('reader').classList.add('show');
        $('inboxCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
      })
      .catch(function (e) { toast('Could not open message: ' + e.message); });
  }

  function closeReader() {
    currentMsgId = null;
    $('reader').classList.remove('show');
    $('listView').style.display = 'block';
  }

  $('copyBtn').addEventListener('click', function () { if (box) copyText(box.address, 'Address copied'); });
  $('newBtn').addEventListener('click', function () {
    if (confirm('Generate a new address? Your current inbox stays reachable through its saved link.')) newBox();
  });
  $('refreshBtn').addEventListener('click', function () { countdown = 10; refresh().then(function () { toast('Inbox refreshed'); }); });
  $('saveBtn').addEventListener('click', function () {
    $('saveBox').classList.toggle('show');
    if (box) $('saveLink').value = saveLink();
  });
  $('copyLinkBtn').addEventListener('click', function () { copyText($('saveLink').value, 'Mailbox link copied'); });
  $('deleteBoxBtn').addEventListener('click', function () {
    if (!box) return;
    if (!confirm('Delete this mailbox and all its messages permanently?')) return;
    api('/api/mailbox?address=' + encodeURIComponent(box.address), { method: 'DELETE' })
      .then(function () { toast('Mailbox deleted'); return newBox(); })
      .catch(function (e) { toast('Delete failed: ' + e.message); });
  });
  $('backBtn').addEventListener('click', function () { closeReader(); refresh(); });
  $('deleteMsgBtn').addEventListener('click', function () {
    if (!currentMsgId) return;
    if (!confirm('Delete this message?')) return;
    api('/api/messages/' + encodeURIComponent(currentMsgId) + '?address=' + encodeURIComponent(box.address), { method: 'DELETE' })
      .then(function () { toast('Message deleted'); closeReader(); return refresh(); })
      .catch(function (e) { toast('Delete failed: ' + e.message); });
  });

  renderDomains();
  var existing = loadBox();
  if (existing) {
    box = existing;
    showBox();
    refresh().catch(function () {});
    // verify the saved box still exists; if not, create a fresh one
    api('/api/messages?address=' + encodeURIComponent(box.address)).catch(function () { newBox(); });
  } else {
    newBox();
  }
  startTimer();
})();
</script>
</body>
</html>
`;
