import PostalMime from 'postal-mime';
import { PAGE } from './page.js';

const WORDS_A = ['amber','anchor','apple','arch','arrow','aspen','atlas','autumn','azure','bamboo','basalt','beacon','birch','breeze','brook','cactus','canyon','cedar','cherry','cliff','cloud','clover','cobalt','comet','coral','crane','creek','crystal','dawn','delta','desert','dune','eagle','echo','elder','ember','emerald','falcon','fern','flint','forest','frost','garnet','glacier','grove','harbor','hazel','heron','hollow','horizon','indigo','iris','island','ivory','jade','jasper','juniper','lagoon','lake','larch','laurel','lava','lilac','linden','lotus','lunar','magnolia','maple','marble','meadow','mesa','mist','moss','nectar','oasis','ocean','olive','onyx','opal','orchid','otter','palm','pebble','pine','plum','pond','prairie','quartz','quill','rain','raven','reef','ridge','river','robin','rowan','ruby','saffron','sage','sand','sapphire','sequoia','shadow','shore','sierra','silver','sky','slate','snow','solar','sparrow','spruce','stone','storm','stream','summit','sunset','tamarind','teak','thistle','tide','topaz','tulip','tundra','twilight','umber','urban','vale','valley','velvet','violet','walnut','wave','willow','winter','wren','zephyr'];
const WORDS_B = ['acorn','alder','almond','anvil','apricot','aster','badger','basil','bay','beech','bell','berry','blaze','blossom','boulder','branch','briar','bridge','brook','bud','cabin','cactus','candle','canyon','carnation','cavern','cedar','chestnut','cinder','citrus','clover','cobble','compass','copper','coral','cove','cricket','crown','cypress','dahlia','daisy','dandelion','delta','dew','diamond','dove','drift','dusk','eagle','elm','ember','fern','fig','finch','fir','flame','flax','flint','flora','fossil','foxglove','frost','garden','garnet','gem','ginger','glade','glen','glow','gold','gorge','granite','grape','grove','harbor','harvest','hawk','hazel','heather','hedge','heron','hill','holly','honey','horizon','iris','iron','island','ivy','jade','jasmine','jewel','juniper','kestrel','lagoon','lake','lark','laurel','lavender','leaf','lemon','lilac','lily','lime','linden','lion','lotus','lunar','magnolia','maple','marigold','marsh','meadow','melon','mesa','mint','mist','moon','moss','moth','nectar','night','oak','oasis','ocean','olive','onyx','opal','orange','orchid','otter','owl','palm','pansy','papaya','peach','pearl','pebble','pecan','pepper','petal','pine','plum','pond','poplar','poppy','prairie','primrose','quartz','quill','rain','raven','reed','reef','ridge','river','robin','rock','rose','rowan','ruby','sage','sand','sapphire','seed','sequoia','shade','shell','shore','sierra','silver','sky','slate','snow','solar','sparrow','spice','spruce','star','stone','storm','stream','summit','sun','sunset','swan','tamarind','tansy','teak','thistle','thorn','tide','tiger','topaz','trail','tulip','tundra','twilight','umber','vale','valley','vanilla','velvet','vine','violet','walnut','wave','willow','winter','wisteria','wren','zephyr','zinnia'];

function randInt(max) {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] % max;
}

function randToken() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function sha256hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const CORS_HEADERS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, DELETE, OPTIONS',
  'access-control-allow-headers': 'content-type, x-box-key',
  'access-control-max-age': '86400',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...CORS_HEADERS },
  });
}

let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS mailboxes (address TEXT PRIMARY KEY, token_hash TEXT NOT NULL, created_at INTEGER NOT NULL)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS messages (id TEXT PRIMARY KEY, address TEXT NOT NULL, from_addr TEXT, from_name TEXT, subject TEXT, date INTEGER, snippet TEXT, size INTEGER, created_at INTEGER NOT NULL)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_messages_address ON messages (address, created_at DESC)'),
  ]);
  schemaReady = true;
}

async function authMailbox(env, request, address) {
  const key = request.headers.get('x-box-key') || '';
  if (!address || !key) return false;
  const row = await env.DB.prepare('SELECT token_hash FROM mailboxes WHERE address = ?').bind(address).first();
  if (!row) return false;
  return (await sha256hex(key)) === row.token_hash;
}

function domainList(env) {
  const raw = env.DOMAINS || env.DOMAIN || 'smartcreatortool.loc.cc';
  return raw.split(',').map((d) => d.trim().toLowerCase()).filter(Boolean);
}

async function handleNew(env, request) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const hour = Math.floor(Date.now() / 3600000);
  const rlKey = `rl:${ip}:${hour}`;
  const count = parseInt((await env.KV.get(rlKey)) || '0', 10);
  if (count >= 30) return json({ error: 'Too many mailboxes created. Try again later.' }, 429);
  await env.KV.put(rlKey, String(count + 1), { expirationTtl: 3600 });

  const domains = domainList(env);
  let domain = domains[0];
  try {
    const body = await request.json();
    if (body && body.domain && domains.includes(String(body.domain).toLowerCase())) {
      domain = String(body.domain).toLowerCase();
    }
  } catch (e) { /* no body: use default domain */ }
  for (let attempt = 0; attempt < 12; attempt++) {
    const local = `${WORDS_A[randInt(WORDS_A.length)]}.${WORDS_B[randInt(WORDS_B.length)]}${1000 + randInt(9000)}`;
    const address = `${local}@${domain}`;
    const token = randToken();
    try {
      await env.DB.prepare('INSERT INTO mailboxes (address, token_hash, created_at) VALUES (?, ?, ?)')
        .bind(address, await sha256hex(token), Date.now())
        .run();
      return json({ address, token, domain, domains });
    } catch (e) {
      if (!String(e).includes('UNIQUE')) throw e;
    }
  }
  return json({ error: 'Could not generate an address. Try again.' }, 500);
}

async function handleList(env, request, url) {
  const address = (url.searchParams.get('address') || '').toLowerCase();
  if (!(await authMailbox(env, request, address))) return json({ error: 'Mailbox not found or wrong key.' }, 403);
  const { results } = await env.DB.prepare(
    'SELECT id, from_addr, from_name, subject, date, snippet, size, created_at FROM messages WHERE address = ? ORDER BY created_at DESC LIMIT 100'
  ).bind(address).all();
  return json({ address, messages: results });
}

async function loadParsed(env, id) {
  const raw = await env.KV.get(`msg:${id}`, 'arrayBuffer');
  if (!raw) return null;
  return PostalMime.parse(raw);
}

async function handleGet(env, request, url, id) {
  const address = (url.searchParams.get('address') || '').toLowerCase();
  if (!(await authMailbox(env, request, address))) return json({ error: 'Mailbox not found or wrong key.' }, 403);
  const row = await env.DB.prepare('SELECT * FROM messages WHERE id = ? AND address = ?').bind(id, address).first();
  if (!row) return json({ error: 'Message not found.' }, 404);
  const parsed = await loadParsed(env, id);
  if (!parsed) return json({ error: 'Message content missing.' }, 404);
  return json({
    id: row.id,
    from: parsed.from ? { address: parsed.from.address || '', name: parsed.from.name || '' } : { address: row.from_addr || '', name: row.from_name || '' },
    subject: parsed.subject || row.subject || '(no subject)',
    date: parsed.date || row.date || row.created_at,
    text: parsed.text || '',
    html: parsed.html || '',
    attachments: (parsed.attachments || []).map((a, i) => ({
      index: i,
      filename: a.filename || `attachment-${i + 1}`,
      mimeType: a.mimeType || 'application/octet-stream',
      size: a.content ? a.content.byteLength : 0,
    })),
  });
}

async function handleAttachment(env, request, url, id, index) {
  const address = (url.searchParams.get('address') || '').toLowerCase();
  if (!(await authMailbox(env, request, address))) return json({ error: 'Mailbox not found or wrong key.' }, 403);
  const row = await env.DB.prepare('SELECT id FROM messages WHERE id = ? AND address = ?').bind(id, address).first();
  if (!row) return json({ error: 'Message not found.' }, 404);
  const parsed = await loadParsed(env, id);
  const att = parsed && parsed.attachments && parsed.attachments[index];
  if (!att) return json({ error: 'Attachment not found.' }, 404);
  const filename = (att.filename || `attachment-${index + 1}`).replace(/[^\w.\- ]/g, '_');
  return new Response(att.content, {
    headers: {
      'content-type': att.mimeType || 'application/octet-stream',
      'content-disposition': `attachment; filename="${filename}"`,
      'cache-control': 'no-store',
      ...CORS_HEADERS,
    },
  });
}

async function handleDeleteMessage(env, request, url, id) {
  const address = (url.searchParams.get('address') || '').toLowerCase();
  if (!(await authMailbox(env, request, address))) return json({ error: 'Mailbox not found or wrong key.' }, 403);
  const row = await env.DB.prepare('SELECT id FROM messages WHERE id = ? AND address = ?').bind(id, address).first();
  if (!row) return json({ error: 'Message not found.' }, 404);
  await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(id).run();
  await env.KV.delete(`msg:${id}`);
  return json({ ok: true });
}

async function handleDeleteMailbox(env, request, url) {
  const address = (url.searchParams.get('address') || '').toLowerCase();
  if (!(await authMailbox(env, request, address))) return json({ error: 'Mailbox not found or wrong key.' }, 403);
  const { results } = await env.DB.prepare('SELECT id FROM messages WHERE address = ?').bind(address).all();
  for (const r of results) await env.KV.delete(`msg:${r.id}`);
  await env.DB.prepare('DELETE FROM messages WHERE address = ?').bind(address).run();
  await env.DB.prepare('DELETE FROM mailboxes WHERE address = ?').bind(address).run();
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    try {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }
      if (path.startsWith('/api/')) {
        await ensureSchema(env);
        if (path === '/api/new' && request.method === 'POST') return handleNew(env, request);
        if (path === '/api/messages' && request.method === 'GET') return handleList(env, request, url);
        if (path === '/api/mailbox' && request.method === 'DELETE') return handleDeleteMailbox(env, request, url);
        const attMatch = path.match(/^\/api\/messages\/([\w-]+)\/att\/(\d+)$/);
        if (attMatch && request.method === 'GET') return handleAttachment(env, request, url, attMatch[1], parseInt(attMatch[2], 10));
        const msgMatch = path.match(/^\/api\/messages\/([\w-]+)$/);
        if (msgMatch && request.method === 'GET') return handleGet(env, request, url, msgMatch[1]);
        if (msgMatch && request.method === 'DELETE') return handleDeleteMessage(env, request, url, msgMatch[1]);
        return json({ error: 'Not found.' }, 404);
      }
      return new Response(PAGE, {
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' },
      });
    } catch (e) {
      return json({ error: 'Server error: ' + String(e && e.message ? e.message : e) }, 500);
    }
  },

  async email(message, env) {
    await ensureSchema(env);
    const to = (message.to || '').toLowerCase().trim();
    const box = await env.DB.prepare('SELECT address FROM mailboxes WHERE address = ?').bind(to).first();
    if (!box) return; // unknown mailbox: drop quietly
    const raw = await new Response(message.raw).arrayBuffer();
    let fromAddr = message.from || '';
    let fromName = '';
    let subject = '(no subject)';
    let snippet = '';
    let date = Date.now();
    try {
      const parsed = await PostalMime.parse(raw);
      if (parsed.from) {
        fromAddr = parsed.from.address || fromAddr;
        fromName = parsed.from.name || '';
      }
      subject = parsed.subject || subject;
      snippet = (parsed.text || '').replace(/\s+/g, ' ').trim().slice(0, 140);
      if (parsed.date) date = new Date(parsed.date).getTime() || date;
    } catch (e) {
      // keep header-level defaults; raw is still stored
    }
    const id = crypto.randomUUID();
    await env.KV.put(`msg:${id}`, raw);
    await env.DB.prepare(
      'INSERT INTO messages (id, address, from_addr, from_name, subject, date, snippet, size, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    ).bind(id, to, fromAddr, fromName, subject, date, snippet, raw.byteLength, Date.now()).run();
  },
};
