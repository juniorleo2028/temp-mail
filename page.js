export const PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Disposable Mail — smartcreatortool.loc.cc</title>
<meta name="description" content="Instant temporary email inbox on smartcreatortool.loc.cc. No sign-up. Get a disposable address and read incoming mail.">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #03080A; --card: #0B1316; --field: #03080A; --border: #222D32;
    --accent: #13DCF6; --accent-dark: #04222B; --hover: #172428; --tile: #051D22;
    --text: #F2F7F9; --muted: #8FA3AD; --danger: #FF7A7A;
  }
  body { background: var(--bg); color: var(--text); font-family: Inter, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; min-height: 100vh; }
  a { color: var(--accent); }
  .wrap { max-width: 1000px; margin: 0 auto; padding: 0 16px 48px; }
  header { border-bottom: 1px solid var(--border); background: #030809; }
  .header-in { max-width: 1000px; margin: 0 auto; padding: 12px 16px; display: flex; align-items: center; gap: 12px; }
  .logo-tile { width: 36px; height: 36px; border-radius: 8px; background: var(--tile); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; color: var(--accent); font-size: 19px; }
  .brand { font-size: 16px; font-weight: 700; }
  .brand small { display: block; font-size: 11px; color: var(--muted); font-weight: 500; }
  .domain-chip { margin-left: auto; font-size: 12px; color: var(--accent); border: 1px solid var(--border); background: var(--card); padding: 5px 10px; border-radius: 999px; font-family: ui-monospace, Menlo, Consolas, monospace; }
  .hero { text-align: center; padding: 44px 0 28px; }
  .hero-tile { width: 64px; height: 64px; margin: 0 auto 16px; border-radius: 14px; background: var(--tile); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; color: var(--accent); font-size: 30px; }
  .hero h1 { font-size: 34px; letter-spacing: -0.5px; }
  .hero h1 .accent { color: var(--accent); }
  .hero p { color: var(--muted); margin-top: 10px; font-size: 15px; }
  .card { background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 20px; margin-bottom: 18px; }
  .card h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 1.2px; color: var(--muted); margin-bottom: 12px; font-weight: 600; }
  .addr-row { display: flex; gap: 10px; flex-wrap: wrap; }
  .addr-field { flex: 1 1 260px; background: var(--field); border: 1px solid var(--border); border-radius: 8px; padding: 13px 14px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 15px; color: var(--text); word-break: break-all; display: flex; align-items: center; }
  .btn { border: 1px solid var(--border); background: var(--card); color: var(--text); border-radius: 8px; padding: 11px 16px; font-size: 14px; font-weight: 600; cursor: pointer; }
  .btn:hover { background: var(--hover); }
  .btn-primary { background: var(--accent); color: var(--accent-dark); border-color: var(--accent); }
  .btn-primary:hover { background: #4ae6f9; }
  .btn-danger { color: var(--danger); }
  .toolbar { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
  .toolbar .btn { padding: 9px 13px; font-size: 13px; }
  .status-line { margin-top: 12px; font-size: 13px; color: var(--muted); }
  .status-line .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); margin-right: 6px; vertical-align: 1px; }
  .domain-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
  .domain-opt { border: 1px solid var(--border); background: var(--field); color: var(--muted); border-radius: 999px; padding: 7px 13px; font-size: 13px; font-family: ui-monospace, Menlo, Consolas, monospace; cursor: pointer; }
  .domain-opt.active { color: var(--accent); border-color: var(--accent); background: var(--tile); font-weight: 700; }
  .save-box { display: none; margin-top: 14px; background: var(--field); border: 1px solid var(--border); border-radius: 8px; padding: 12px; }
  .save-box.show { display: block; }
  .save-box p { font-size: 13px; color: var(--muted); margin-bottom: 8px; }
  .save-row { display: flex; gap: 8px; flex-wrap: wrap; }
  .save-row input { flex: 1 1 240px; background: var(--card); border: 1px solid var(--border); border-radius: 6px; color: var(--text); padding: 9px 10px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; }
  .inbox-head { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
  .inbox-head h2 { margin: 0; }
  .count-chip { background: var(--tile); color: var(--accent); border: 1px solid var(--border); font-size: 12px; padding: 2px 9px; border-radius: 999px; font-weight: 700; }
  .inbox-head .spacer { flex: 1; }
  .msg-list { list-style: none; }
  .msg-item { padding: 14px 6px; border-bottom: 1px solid var(--border); cursor: pointer; }
  .msg-item:last-child { border-bottom: none; }
  .msg-item:hover { background: var(--hover); }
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
  .reader-meta { border-bottom: 1px solid var(--border); padding-bottom: 14px; margin-bottom: 14px; }
  .reader-subject { font-size: 19px; font-weight: 700; margin-bottom: 8px; word-break: break-word; }
  .reader-from { font-size: 13px; color: var(--muted); word-break: break-all; }
  .reader-body pre { white-space: pre-wrap; word-break: break-word; font-family: inherit; font-size: 14px; line-height: 1.6; }
  .reader-body iframe { width: 100%; min-height: 320px; border: 1px solid var(--border); border-radius: 8px; background: #fff; }
  .att-list { margin-top: 14px; }
  .att-list a { display: inline-block; margin: 0 8px 8px 0; border: 1px solid var(--border); background: var(--field); padding: 8px 12px; border-radius: 8px; font-size: 13px; text-decoration: none; }
  .toast { position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); background: var(--accent); color: var(--accent-dark); font-weight: 700; font-size: 14px; padding: 11px 18px; border-radius: 8px; opacity: 0; pointer-events: none; transition: opacity .25s; z-index: 50; }
  .toast.show { opacity: 1; }
  .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-top: 6px; }
  .feature { background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 18px; }
  .feature h3 { font-size: 15px; margin-bottom: 6px; }
  .feature p { font-size: 13px; color: var(--muted); line-height: 1.55; }
  footer { text-align: center; color: var(--muted); font-size: 12px; padding: 26px 0 10px; }
  @media (max-width: 560px) { .hero h1 { font-size: 27px; } .card { padding: 16px; } }
  html.light { --bg: #F4F8F9; --card: #FFFFFF; --field: #EEF4F6; --border: #D7E2E7; --accent: #0BB5CF; --accent-dark: #04222B; --hover: #E4EEF1; --tile: #E0F7FC; --text: #0B1C22; --muted: #5A707A; --danger: #D64545; }
  html.light header { background: #FFFFFF; }
  html.light .btn-primary { background: #13DCF6; border-color: #13DCF6; }
  html.light .btn-primary:hover { background: #4AE6F9; }
  html.light .save-row input { background: #FFFFFF; }
  .theme-btn { border: 1px solid var(--border); background: var(--card); color: var(--text); border-radius: 999px; width: 36px; height: 36px; font-size: 16px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
  .theme-btn:hover { background: var(--hover); }
</style>
</head>
<body>
<header>
  <div class="header-in">
    <div class="logo-tile">&#9993;</div>
    <div class="brand">Disposable Mail<small>instant temp inbox</small></div>
    <div class="domain-chip">smartcreatortool.loc.cc</div>
    <button class="theme-btn" id="themeBtn" type="button" title="Switch theme" aria-label="Switch theme">&#9728;</button>
  </div>
</header>
<div class="wrap">
  <section class="hero">
    <div class="hero-tile">&#9993;</div>
    <h1>Disposable <span class="accent">Mail</span></h1>
    <p>Instant temp inbox on smartcreatortool.loc.cc — no sign-up, no password. Your address is ready below.</p>
  </section>

  <section class="card">
    <h2>Your temporary email address</h2>
    <div class="domain-row" id="domainRow"></div>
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
  </section>

  <section class="card" id="inboxCard">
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
  </section>

  <section class="features">
    <div class="feature"><h3>No sign-up</h3><p>Your disposable address is generated instantly. Use it for verification codes and one-time sign-ups without exposing your real inbox.</p></div>
    <div class="feature"><h3>Save your mailbox</h3><p>Copy your mailbox link to reopen the same inbox later from any device. Messages stay until you delete them.</p></div>
    <div class="feature"><h3>Auto-refresh</h3><p>The inbox checks for new mail every 10 seconds, so verification codes show up without reloading the page.</p></div>
  </section>

  <footer>Disposable Mail on smartcreatortool.loc.cc — receive-only temp inbox. Messages are kept until you delete them.</footer>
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
    var row = $('domainRow');
    row.innerHTML = '';
    DOMAINS.forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'domain-opt' + (d === selectedDomain ? ' active' : '');
      b.textContent = '@' + d;
      b.addEventListener('click', function () {
        if (d === selectedDomain) return;
        selectedDomain = d;
        renderDomains();
        newBox();
      });
      row.appendChild(b);
    });
  }
  var currentMsgId = null;
  var countdown = 10;
  var timer = null;

  var $ = function (id) { return document.getElementById(id); };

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
